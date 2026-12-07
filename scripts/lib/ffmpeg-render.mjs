// Đường render nhanh: ffmpeg ghép footage + lớp tối + lớp phủ PNG (logo, nhãn) + audio, không qua Chrome.
// Cho cùng kết quả với composition Episode/Clip khi phụ đề tắt (src/Story.tsx, src/FootageTrack.tsx):
// kế hoạch footage lấy từ src/footagePlan.ts (cùng file với FootageTrack) nên hai đường không lệch nhau.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawn, spawnSync} from 'node:child_process';
import {ROOT, FOOTAGE} from './paths.mjs';
import {FADE_SEC, FPS, VIDEO_RADIUS, planFootage, videoBox} from '../../src/footagePlan.ts';

export {FPS};

const probeSec = (file) => {
  const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {encoding: 'utf8'});
  const sec = Number(r.stdout.trim());
  if (r.status !== 0 || !sec) throw new Error(`ffprobe không đọc được độ dài ${file}: ${r.stderr}`);
  return sec;
};

// Giống loadEpisode trong src/Root.tsx: audioSec, footage theo tag (choices.json thắng footageTag)
export function loadFootage(props) {
  const manifest = JSON.parse(fs.readFileSync(path.join(FOOTAGE, 'manifest.json'), 'utf8'));
  const choicesFile = path.join(FOOTAGE, 'choices.json');
  const choices = fs.existsSync(choicesFile) ? JSON.parse(fs.readFileSync(choicesFile, 'utf8')) : {};
  const tag = choices[props.audioSrc.split('/')[0]] ?? props.footageTag;
  const tagsFile = path.join(FOOTAGE, 'tags.json');
  const tagInfo = (fs.existsSync(tagsFile) ? JSON.parse(fs.readFileSync(tagsFile, 'utf8'))[tag] : undefined) ?? {};
  const speed = tagInfo.speed ?? 1, start = tagInfo.start ?? 0;
  const footage = manifest.filter((f) => f.tag === tag).map((f) => ({...f, speed, start}));
  if (!footage.length) throw new Error(`Không có footage cho tag "${tag}" trên máy này. Chạy node scripts/footage-pick.mjs <mã tập> <tag>`);
  const audioSec = probeSec(path.join(ROOT, 'public', props.audioSrc));
  const lastStart = props.chapters?.at(-1)?.startSec ?? 0;
  if (audioSec < lastStart) throw new Error(`audio.mp3 dài ${audioSec.toFixed(1)}s nhưng chương cuối bắt đầu ở ${lastStart.toFixed(1)}s: file audio cụt, chạy lại node scripts/build-audio.mjs`);
  return {tag, speed, start, footage, audioSec};
}

// Kế hoạch footage cả tập theo khung hình: lấy từ src/footagePlan.ts (dùng chung với FootageTrack)
const fullPlan = (footage, totalFrames, width, height, offset = 0) =>
  planFootage({footage, totalFrames, width, height, fps: FPS, offset});

// Cắt kế hoạch theo cửa sổ [f0, f1) khung (bản TikTok bắt đầu giữa tập). Bỏ đoạn chỉ còn dính phần mờ chéo
// ở hai mép cửa sổ để xfade luôn đủ 1 giây.
const windowPlan = (plan, f0, f1) => {
  const fade = Math.round(FADE_SEC * FPS);
  const segs = [];
  for (const s of plan) {
    const end = s.from + s.dur;
    if (end <= f0 || s.from >= f1) continue;
    if (segs.length === 0 && end <= f0 + fade && plan.some((t) => t.from > s.from && t.from <= f0 + fade)) continue;
    if (segs.length > 0 && s.from > f1 - fade) continue;
    const a = Math.max(s.from, f0);
    segs.push({...s, seek: (a - s.from) / FPS, at: (a - f0) / FPS, len: (Math.min(end, f1) - a) / FPS});
  }
  return segs;
};

// Bộ mã hóa: Mac VideoToolbox; Windows/Linux dò NVENC, QSV, AMF bằng một lần mã hóa thử; không có thì libx264.
// Bitrate: YouTube khuyến nghị 8 Mbps cho 1080p 30 fps (khuyến nghị tải lên, đọc 2026-11-27); 5 Mbps trước đây
// làm YouTube mã hóa lại thấy mờ ở vùng chuyển động. GOP 2 giây (60 khung) giúp YouTube tua và mã hóa lại ổn định.
const HW_ARGS = ['-b:v', '8M', '-maxrate', '12M', '-bufsize', '16M', '-g', '60', '-profile:v', 'high', '-level:v', '4.2'];
const tryEncoder = (name) => spawnSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'color=s=256x256:d=0.2',
  '-c:v', name, ...HW_ARGS, '-f', 'null', '-'], {encoding: 'utf8'}).status === 0;
let cachedEncoder;
export function pickEncoder(mode) {
  if (mode === 'sw') return {name: 'libx264', args: ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18',
    '-g', '60', '-keyint_min', '60', '-sc_threshold', '0', '-profile:v', 'high', '-level:v', '4.2']};
  if (cachedEncoder) return cachedEncoder;
  const hw = process.platform === 'darwin' ? ['h264_videotoolbox'] : ['h264_nvenc', 'h264_qsv', 'h264_amf'];
  const name = hw.find(tryEncoder);
  cachedEncoder = name ? {name, args: ['-c:v', name, ...HW_ARGS]} : pickEncoder('sw');
  return cachedEncoder;
}

// Đọc chuỗi bộ lọc từ file: ffmpeg ≥ 7 dùng "-/filter_complex <file>", bản cũ dùng -filter_complex_script (ffmpeg 8 đã bỏ)
let newSyntax;
const filterFileArgs = (file) => {
  newSyntax ??= !spawnSync('ffmpeg', ['-hide_banner', '-h', 'full'], {encoding: 'utf8', maxBuffer: 64 << 20}).stdout.includes('filter_complex_script');
  return newSyntax ? ['-/filter_complex', file] : ['-filter_complex_script', file];
};

// props: episode đã có audioSec, footage; part 0 = YouTube 1920×1080, part n = TikTok 1080×1920.
// overlayPng: ảnh trong suốt cùng khung (logo, nhãn). tmpDir: nơi ghi script bộ lọc.
// bridge: {in, out, pause} lời chuyển phần TikTok (đường dẫn mp3 hoặc null): đọc "in" trước truyện, "out" sau truyện,
// cách truyện pause giây. Footage chạy liền qua cả lời chuyển (kéo dài cửa sổ của phần).
export async function renderFfmpeg({props, startSec, endSec, overlayPng, backdropPng, output, encoder, tmpDir, onProgress, bridge = {}}) {
  const portrait = props.part > 0;
  const [W, H] = portrait ? [1080, 1920] : [1920, 1080];
  const tail = props.part ? 0 : FPS;
  const pause = bridge.pause ?? 0.5;
  const storyLen = endSec - startSec;
  const leadSec = bridge.in ? probeSec(bridge.in) + pause : 0;
  const tailSec = bridge.out ? pause + probeSec(bridge.out) : 0;
  const outFrames = Math.ceil((leadSec + storyLen + tailSec) * FPS) + tail; // = durationInFrames của composition (khi không có lời chuyển)
  const f0 = Math.round(startSec * FPS);
  // = totalFrames của Story; phần cuối có lời kết thì kế hoạch footage kéo dài cho đủ khung
  const storyFrames = Math.max(Math.ceil(props.audioSec * FPS) + FPS, f0 + outFrames);
  const segs = windowPlan(fullPlan(props.footage, storyFrames, W, H, props.footageOffset), f0, f0 + outFrames);
  const outSec = outFrames / FPS;

  // Luồng lọc: máy 8 GB RAM hết bộ nhớ (ENOMEM) khi nhiều luồng nên giữ 1; từ 12 GB dùng 4 (đặt FILTER_THREADS để ép)
  const threads = Number(process.env.FILTER_THREADS) || (os.totalmem() >= 12 * 2 ** 30 ? 4 : 1);
  const args = ['-v', 'error', '-stats_period', '1', '-progress', 'pipe:1', '-y', '-filter_complex_threads', String(threads)];
  // seek, len tính theo thời gian ra; nhân speed để ra thời gian trong clip nguồn
  for (const s of segs) args.push('-ss', (s.skip + s.seek * s.speed).toFixed(3), '-t', (s.len * s.speed).toFixed(3), '-i', path.join(ROOT, 'public', s.src));
  // Clip không lấp đầy cả khung (nằm trong ô giữa, hoặc contain) cần nền tối phía sau
  const needsBackdrop = (s) => s.fit !== 'cover' || s.area.width !== W || s.area.height !== H;
  // Khung ngang: logo nằm trọn trên nền tối, ngoài mọi ô footage (videoBox, placeFor, LANDSCAPE trong src/ui.tsx), nên vẽ
  // sẵn vào ảnh nền một lần thay vì chồng lên từng khung: đoạn có hai clip render từ 3,7 lên 6,6 lần thời gian thực
  // (2026-12-01). Lớp phủ nào đè lên footage thì phải chồng theo từng khung như khung dọc.
  const bake = !portrait && segs.every(needsBackdrop);
  fs.mkdirSync(tmpDir, {recursive: true});
  let backdrop = backdropPng;
  if (bake) {
    backdrop = path.join(tmpDir, `${path.basename(output)}.backdrop.png`);
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', backdropPng, '-i', overlayPng,
      '-filter_complex', 'overlay=0:0:format=auto', '-frames:v', '1', '-update', '1', backdrop], {encoding: 'utf8'});
    if (r.status !== 0) throw new Error(`ffmpeg không ghép được logo vào nền:\n${r.stderr}`);
  } else args.push('-loop', '1', '-i', overlayPng);
  args.push('-ss', startSec.toFixed(3), '-i', path.join(ROOT, 'public', props.audioSrc));
  const bridgeFiles = [bridge.in, bridge.out].filter(Boolean);
  for (const b of bridgeFiles) args.push('-i', b);
  const ov = segs.length, au = bake ? segs.length : segs.length + 1, bdBase = au + 1 + bridgeFiles.length;
  const auIn = bridge.in ? au + 1 : -1, auOut = bridge.out ? au + 1 + (bridge.in ? 1 : 0) : -1;
  // Mỗi clip cần nền có một đầu vào nền riêng, dài bằng clip. Không dùng một đầu vào + split: các nhánh của clip chưa tới lượt
  // chất khung nền vào bộ nhớ (~90 MB/giây ở 1920×1080), render tràn RAM ở ~100 giây.
  for (const s of segs) if (needsBackdrop(s)) args.push('-framerate', String(FPS), '-i', backdrop);

  // Bo góc ô video (khung ngang): dán lại 4 mảnh góc cắt từ chính ảnh nền lên trên footage. Mảnh nhỏ, giải mã một lần,
  // rẻ hơn nhiều so với mặt nạ toàn khung. Chỗ không có footage thì mảnh trùng khít nền nên không thấy.
  const corners = bake;
  const cornerIn = bdBase + segs.filter(needsBackdrop).length;
  if (corners) args.push('-i', backdrop);

  // Lớp tối chỉ phủ footage (không phủ nền tối): nhân RGB với k = 1 - dim; trong YUV là co Y về 16 và U, V về 128 cùng hệ số.
  // (drawbox có alpha làm mất màu gần hết, không dùng.)
  const k = (1 - props.dim).toFixed(4);
  const dim = props.dim > 0 ? `,lutyuv=y=16+(val-16)*${k}:u=128+(val-128)*${k}:v=128+(val-128)*${k}` : '';
  // Clip không lấp đầy khung đặt lên nền tối bát quái (src/Thumbnail.tsx Backdrop) đúng vùng s.area, không còn viền đen.
  // Mỗi đoạn thành khung trọn trước khi xfade, nên chuyển giữa clip ngang và clip dọc vẫn mờ chéo đúng.
  const f = [];
  // PNG nền giải mã và đổi màu một lần rồi lặp lại khung đó. Dùng -loop 1 ở đầu vào thì giải mã lại mỗi khung:
  // 60 giây clip ngang render mất 23,7 giây thay vì ~16 (2026-12-01).
  segs.filter(needsBackdrop).forEach((s, c) => f.push(
    `[${bdBase + c}:v]format=yuv420p,loop=loop=${Math.ceil((s.len + 1) * FPS)}:size=1,setpts=N/(${FPS}*TB)[bd${c}]`));
  let ci = 0;
  segs.forEach((s, i) => {
    const pre = `[${i}:v]setpts=(PTS-STARTPTS)/${s.speed},fps=${FPS}`;
    // flags=lanczos: footage 720p phóng lên 1080p, lấy mẫu lanczos giữ cạnh nét hơn mặc định bicubic
    const {left, top, width, height} = s.area;
    // Khung ngang, clip contain: ép cạnh chia hết cho 4 để lề hai bên là số chẵn bằng nhau (yuv420p làm tròn vị trí lẻ)
    const even = !portrait && s.fit !== 'cover' ? ':force_divisible_by=4' : '';
    const scaled = `${pre},scale=${width}:${height}:force_original_aspect_ratio=${s.fit === 'cover' ? 'increase' : 'decrease'}${even}:flags=lanczos`
      + `${s.fit === 'cover' ? `,crop=${width}:${height}` : ''},setsar=1,format=yuv420p${dim}`;
    if (!needsBackdrop(s)) f.push(`${scaled},settb=AVTB[s${i}]`);
    else {
      f.push(`${scaled}[c${i}]`);
      f.push(`[bd${ci++}][c${i}]overlay=${left}+(${width}-overlay_w)/2:${top}+(${height}-overlay_h)/2:shortest=1,format=yuv420p,settb=AVTB[s${i}]`);
    }
  });
  let last = 's0';
  for (let i = 1; i < segs.length; i++) {
    f.push(`[${last}][s${i}]xfade=transition=fade:duration=${FADE_SEC}:offset=${segs[i].at.toFixed(3)}[x${i}]`);
    last = `x${i}`;
  }
  f.push(`[${last}]trim=duration=${outSec.toFixed(3)}[${corners ? 'sq' : 'bg'}]`);
  if (corners) {
    const R = VIDEO_RADIUS, b = videoBox(W, H);
    // [x, y của mảnh trong khung, tâm cung tròn trong mảnh]
    const spots = [[b.left, b.top, R, R], [b.left + b.width - R, b.top, 0, R],
      [b.left, b.top + b.height - R, R, 0], [b.left + b.width - R, b.top + b.height - R, 0, 0]];
    f.push(`[${cornerIn}:v]format=rgba,split=4${spots.map((_, i) => `[q${i}]`).join('')}`);
    spots.forEach(([x, y, cx, cy], i) => f.push(`[q${i}]crop=${R}:${R}:${x}:${y},geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)'`
      + `:a='255*clip(hypot(X+0.5-${cx},Y+0.5-${cy})-${R}+0.5,0,1)',format=yuva420p,loop=loop=-1:size=1,setpts=N/(${FPS}*TB)[k${i}]`));
    let cur = 'sq';
    spots.forEach(([x, y], i) => {
      const next = i === spots.length - 1 ? 'bg' : `r${i}`;
      f.push(`[${cur}][k${i}]overlay=${x}:${y}:shortest=1:format=yuv420[${next}]`);
      cur = next;
    });
  }
  f.push(bake ? `[bg]format=yuv420p[v]` : `[bg][${ov}:v]overlay=0:0:shortest=1:format=auto,format=yuv420p[v]`);
  if (!bridgeFiles.length) f.push(`[${au}:a]atrim=duration=${storyLen.toFixed(3)},apad=whole_dur=${outSec.toFixed(3)}[a]`);
  else {
    // Ghép: [lời vào + nghỉ] [truyện] [nghỉ + lời ra]; cùng 48 kHz mono để concat được
    const fmt = 'aresample=48000,aformat=sample_fmts=fltp:channel_layouts=mono';
    const pieces = [];
    if (auIn >= 0) { f.push(`[${auIn}:a]${fmt},apad=whole_dur=${leadSec.toFixed(3)}[ain]`); pieces.push('[ain]'); }
    f.push(`[${au}:a]atrim=duration=${storyLen.toFixed(3)},asetpts=PTS-STARTPTS,${fmt},apad=whole_dur=${storyLen.toFixed(3)}[ast]`);
    pieces.push('[ast]');
    if (auOut >= 0) { f.push(`[${auOut}:a]${fmt},adelay=${Math.round(pause * 1000)}:all=1[aout]`); pieces.push('[aout]'); }
    f.push(`${pieces.join('')}concat=n=${pieces.length}:v=0:a=1,apad=whole_dur=${outSec.toFixed(3)}[a]`);
  }
  const script = path.join(tmpDir, `${path.basename(output)}.filter.txt`); // tránh giới hạn độ dài dòng lệnh Windows
  fs.writeFileSync(script, f.join(';\n'));

  args.push(...filterFileArgs(script), '-map', '[v]', '-map', '[a]', '-t', outSec.toFixed(3), '-r', String(FPS),
    ...encoder.args, ...(encoder.name === 'libx264' ? ['-threads', '3'] : []), '-pix_fmt', 'yuv420p',
    // Ghi rõ hệ màu BT.709: thiếu metadata, trình phát/YouTube có thể hiểu sai và màu bị nhạt
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', output);

  await new Promise((resolve, reject) => {
    const p = spawn('ffmpeg', args, {stdio: ['ignore', 'pipe', 'pipe']});
    let err = '';
    p.stderr.on('data', (d) => { err += d; });
    p.stdout.on('data', (d) => {
      const m = String(d).match(/out_time_us=(\d+)/g)?.pop();
      if (m) onProgress?.(Math.min(1, Number(m.split('=')[1]) / 1e6 / outSec));
    });
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg lỗi (mã ${code}):\n${err.slice(-2000)}`))));
  });
}
