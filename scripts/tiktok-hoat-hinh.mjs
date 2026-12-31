// node scripts/tiktok-hoat-hinh.mjs ld001 [--parts=1,3] [--limit=giây] [--encoder=hw|sw]   (hw: VideoToolbox trên Mac, NVENC trên Windows)
// TikTok bản hoạt hình (chốt 2026-12-09): giữ khung ngang, đặt ô 1080×608 giữa khung dọc 1080×1920,
// viền trên dưới là nền tối âm dương của kênh, logo + nhãn "Phần n/N", lời chuyển phần bằng giọng.
// --khong-loi-ket: phần cuối không đọc thêm part-end.mp3, dùng khi chương cuối đã có lời kết riêng.
// Nguồn: out/<mã>/hoat-hinh-<từ>-<đến>.mp4 theo thứ tự phần (khai báo ở PHAN bên dưới hoặc --nguon=a.mp4,b.mp4,c.mp4).
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const [, , code, ...rest] = process.argv;
if (!code) { console.error('Cách dùng: node scripts/tiktok-hoat-hinh.mjs ld001 [--parts=1,3] [--limit=giây] [--encoder=hw|sw] [--nguon=a.mp4,b.mp4,c.mp4]'); process.exit(1); }
const opt = (k) => rest.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const limit = Number(opt('limit') || 0);
const sw = opt('encoder') === 'sw';
const khongLoiKet = rest.includes('--khong-loi-ket');
const ROOT = process.cwd();
const dirs = (p) => fs.readdirSync(p, {withFileTypes: true}).filter((e) => e.isDirectory()).map((e) => path.join(p, e.name));
const epDir = dirs(path.join(ROOT, 'episodes')).flatMap(dirs).find((d) => path.basename(d).startsWith(code + '-'));
if (!epDir) { console.error(`Không thấy tập ${code}`); process.exit(1); }
const outDir = path.join(epDir, 'out');
const nguon = (opt('nguon') || '').split(',').filter(Boolean);
const files = nguon.length ? nguon : fs.readdirSync(path.join(ROOT, 'out', code)).filter((f) => /^hoat-hinh-(\d+)-(\d+)\.mp4$/.test(f))
  .sort((a, b) => Number(a.match(/-(\d+)-/)[1]) - Number(b.match(/-(\d+)-/)[1])).map((f) => path.join(ROOT, 'out', code, f));
const N = Number(opt('tong') || 3);
// Mặc định dùng ba file ghép thành 3 phần theo ranh giới chương: cần đúng N file tương ứng phần 1..N
const PHAN = (opt('files') || '').split(',').filter(Boolean);
const src = PHAN.length ? PHAN : [files.find((f) => /hoat-hinh-1-10/.test(f)), files.find((f) => /hoat-hinh-11-21/.test(f)), files.find((f) => /hoat-hinh-22-37/.test(f))];
if (src.some((f) => !f || !fs.existsSync(f))) { console.error('Thiếu file nguồn:', src); process.exit(1); }
const want = (opt('parts') || '1,2,3').split(',').map(Number);
const tmp = path.join(ROOT, '.tmp', 'tiktok'); fs.mkdirSync(tmp, {recursive: true});
// r.error: lệnh không chạy được (không có mã thoát), cũng phải dừng
const sh = (cmd, args) => { const r = spawnSync(cmd, args, {stdio: ['ignore', 'inherit', 'inherit']}); if (r.status || r.error) { console.error('Lỗi:', cmd, args.join(' ').slice(0, 300)); process.exit(1); } };
const dur = (f) => Number(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], {encoding: 'utf8'}).stdout);

const ep = JSON.parse(fs.readFileSync(path.join(epDir, 'episode.json'), 'utf8'));
const tenTruyen = ep.thumbText || ep.title;
const BOX_W = 1080, BOX_H = 608, BOX_Y = (1920 - BOX_H) / 2;
const PAUSE = 0.5;
// Cảnh đầu và cuối chương mờ từ màn đen, về màn đen. Bỏ đoạn mờ ở hai đầu phần (giây) và giữ đứng khung sáng thay vào,
// để lời "Tiếp tục với phần n", "Mời bạn sang phần n" không đọc trên ô đen. Tiếng không đổi. Đo trên ld003 ngày 2026-12-19: mờ vào tối đa 0,7 giây, mờ ra tối đa 0,9 giây.
const MO_VAO = 0.7, MO_RA = 0.9;
// Nhạc nền (edit-yeu-cau.md): episode.json "nhacTiktok" là đường dẫn trong public/. Bỏ NHAC_BO giây đầu file và đoạn tắt dần cuối file,
// hai bản nối chồng NHAC_CHONG giây cho đủ phần dài. Mức dB tính trên file gốc: đầu phần to hơn, rồi hạ dần.
const NHAC_BO = 60, NHAC_HET = 715, NHAC_CHONG = 8;
const DAU_DB = 3, NEN_DB = -1, DAU_GIAY = 12, HA_GIAY = 6;
const nhac = ep.nhacTiktok ? path.join(ROOT, 'public', ep.nhacTiktok) : null;
if (nhac && !fs.existsSync(nhac)) { console.error('Thiếu file nhạc:', nhac); process.exit(1); }
for (const n of want) {
  const video = src[n - 1];
  const bd = path.join(tmp, `khung-${n}.png`);
  // gọi thẳng CLI bằng node: trên Windows npx là file .cmd, spawnSync không chạy được nếu không qua shell
  sh(process.execPath, [path.join(ROOT, 'node_modules', '@remotion', 'cli', 'remotion-cli.js'), 'still','TikTokKhung', bd, `--props=${JSON.stringify({text: tenTruyen, part: n, total: N, theLoai: code.slice(0, 2).toLowerCase(), thumbMau: ep.thumbMau, thumbDuoi: ep.thumbDuoi, thumbVat: ep.thumbVat})}`]);
  const inF = n >= 2 ? path.join(ROOT, 'public', code, 'bridge', `part-in-${String(n).padStart(2, '0')}.mp3`) : null;
  const outF = limit || (khongLoiKet && n === N) ? null : path.join(ROOT, 'public', code, 'bridge', n < N ? `part-out-${String(n + 1).padStart(2, '0')}.mp3` : 'part-end.mp3');
  const lead = inF ? dur(inF) + PAUSE : 0;
  const tail = outF ? PAUSE + dur(outF) : 0;
  const main = limit ? Math.min(limit, dur(video)) : dur(video);
  const total = lead + main + tail;
  const cuoi = limit || n === N ? 0 : MO_RA; // phần cuối kết ở màn hình đăng ký, không mờ ra
  const args = ['-y', '-v', 'error', '-stats', '-framerate', '30', '-i', bd];
  args.push('-t', String(main), '-i', video);
  let ai = 2;
  if (inF) args.push('-i', inF);
  const inIdx = inF ? ai++ : -1;
  if (outF) args.push('-i', outF);
  const outIdx = outF ? ai++ : -1;
  const fa = [];
  const seg = [];
  if (inF) { fa.push(`[${inIdx}:a]aresample=48000,aformat=channel_layouts=stereo,apad=pad_dur=${PAUSE}[ai]`); seg.push('[ai]'); }
  fa.push('[1:a]aresample=48000,aformat=channel_layouts=stereo[am]'); seg.push('[am]');
  if (outF) { fa.push(`[${outIdx}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(PAUSE * 1000)}:all=1[ao]`); seg.push('[ao]'); }
  fa.push(`${seg.join('')}concat=n=${seg.length}:v=0:a=1[${nhac ? 'k' : 'a'}]`);
  if (nhac) {
    args.push('-i', nhac, '-i', nhac); // hai input nhạc đứng ngay sau các input trên, bắt đầu từ số ai
    const cat = `atrim=${NHAC_BO}:${NHAC_HET},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo`;
    const to = 10 ** (DAU_DB / 20), nho = 10 ** (NEN_DB / 20);
    fa.push(`[${ai}:a]${cat}[n1]`, `[${ai + 1}:a]${cat}[n2]`,
      `[n1][n2]acrossfade=d=${NHAC_CHONG},atrim=0:${total.toFixed(3)},highpass=f=60,` +
      `volume=eval=frame:volume='clip(${to.toFixed(4)}-(t-${DAU_GIAY})*${((to - nho) / HA_GIAY).toFixed(5)},${nho.toFixed(4)},${to.toFixed(4)})',` +
      `afade=t=in:d=0.5,afade=t=out:st=${(total - 2).toFixed(3)}:d=2[n]`,
      '[k][n]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.84:level=false,aresample=48000[a]');
  }
  // Phần kết bằng đoạn tắt đèn hay mờ dài hơn MO_RA: episode.json "tiktokGiuKhung": {"2": 4} giữ khung cách cuối nguồn chừng ấy giây
  // trong lúc đọc lời kết. Đoạn đang kể vẫn giữ nguyên hình.
  const giu = !outF ? 0 : Number(ep.tiktokGiuKhung?.[n] || 0);
  let fvGiu = '';
  if (giu) {
    const anh = path.join(tmp, `giu-${n}.png`);
    sh('ffmpeg', ['-y', '-v', 'error', '-ss', String(main - giu), '-i', video, '-frames:v', '1', anh]);
    const k = args.filter((a) => a === '-i').length;
    args.push('-i', anh);
    fvGiu = `;[${k}:v]scale=${BOX_W}:${BOX_H},setsar=1[g];[v1][g]overlay=0:${BOX_Y}:enable='gte(t,${(lead + main).toFixed(3)})'`;
  }
  const fv = `[1:v]trim=start=${MO_VAO}:end=${(main - cuoi).toFixed(3)},setpts=PTS-STARTPTS,scale=${BOX_W}:${BOX_H},setsar=1,tpad=start_mode=clone:start_duration=${lead + MO_VAO}:stop_mode=clone:stop_duration=${tail + cuoi}[v0];` +
    `[0:v]scale=1080:1920,format=yuv420p,loop=loop=-1:size=1:start=0,setpts=N/30/TB[bg];[bg][v0]overlay=0:${BOX_Y}:shortest=0` +
    (giu ? `[v1]${fvGiu},format=yuv420p[v]` : ',format=yuv420p[v]');
  const enc = sw ? ['-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-profile:v', 'high', '-level:v', '4.2']
    : process.platform === 'darwin' ? ['-c:v', 'h264_videotoolbox', '-b:v', '6M', '-profile:v', 'high', '-allow_sw', '1']
      // Windows, Linux: bộ nén phần cứng của card NVIDIA
      : ['-c:v', 'h264_nvenc', '-preset', 'p5', '-b:v', '6M', '-maxrate', '9M', '-bufsize', '12M', '-profile:v', 'high'];
  const outFile = path.join(outDir, limit ? `tiktok-${String(n).padStart(2, '0')}-thu.mp4` : `tiktok-${String(n).padStart(2, '0')}.mp4`);
  args.push('-filter_complex', [...fa, fv].join(';'), '-map', '[v]', '-map', '[a]', ...enc, '-r', '30', '-g', '60', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
    '-t', String(total), '-movflags', '+faststart', outFile);
  console.log(`Phần ${n}/${N}: ${path.basename(video)} → ${path.basename(outFile)} (${total.toFixed(0)} giây, lời vào ${lead.toFixed(1)}s, lời ra ${tail.toFixed(1)}s)`);
  sh('ffmpeg', args);
}
