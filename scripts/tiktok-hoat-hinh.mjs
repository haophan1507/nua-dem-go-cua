// node scripts/tiktok-hoat-hinh.mjs ld001 [--parts=1,3] [--limit=giây] [--encoder=hw|sw]
// TikTok bản hoạt hình (chốt 2026-12-09): giữ khung ngang, đặt ô 1080×608 giữa khung dọc 1080×1920,
// viền trên dưới là nền tối âm dương của kênh, logo + nhãn "Phần n/N", lời chuyển phần bằng giọng.
// Nguồn: out/<mã>/hoat-hinh-<từ>-<đến>.mp4 theo thứ tự phần (khai báo ở PHAN bên dưới hoặc --nguon=a.mp4,b.mp4,c.mp4).
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const [, , code, ...rest] = process.argv;
if (!code) { console.error('Cách dùng: node scripts/tiktok-hoat-hinh.mjs ld001 [--parts=1,3] [--limit=giây] [--encoder=hw|sw] [--nguon=a.mp4,b.mp4,c.mp4]'); process.exit(1); }
const opt = (k) => rest.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const limit = Number(opt('limit') || 0);
const sw = opt('encoder') === 'sw';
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
const sh = (cmd, args) => { const r = spawnSync(cmd, args, {stdio: ['ignore', 'inherit', 'inherit']}); if (r.status) { console.error('Lỗi:', cmd, args.join(' ').slice(0, 300)); process.exit(1); } };
const dur = (f) => Number(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], {encoding: 'utf8'}).stdout);

const ep = JSON.parse(fs.readFileSync(path.join(epDir, 'episode.json'), 'utf8'));
const tenTruyen = ep.thumbText || ep.title;
const BOX_W = 1080, BOX_H = 608, BOX_Y = (1920 - BOX_H) / 2;
const PAUSE = 0.5;
// tiếng gõ cửa chuyển phần (edit-yeu-cau.md): sau lời "Tiếp tục với phần n", trước lời "Mời bạn sang phần n+1"
const GO = path.join(ROOT, 'public', 'sfx', 'go-cua-mot', 'go-cua-mot.mp3');
const GO_CACH = 0.25; // giây giữa tiếng gõ và lời chuyển
for (const n of want) {
  const video = src[n - 1];
  const bd = path.join(tmp, `khung-${n}.png`);
  sh('npx', ['remotion', 'still', 'TikTokKhung', bd, `--props=${JSON.stringify({text: tenTruyen, part: n, total: N})}`]);
  const inF = n >= 2 ? path.join(ROOT, 'public', code, 'bridge', `part-in-${String(n).padStart(2, '0')}.mp3`) : null;
  const outF = path.join(ROOT, 'public', code, 'bridge', n < N ? `part-out-${String(n + 1).padStart(2, '0')}.mp3` : 'part-end.mp3');
  const go = fs.existsSync(GO) ? dur(GO) : 0;
  const lead = inF ? dur(inF) + (go ? GO_CACH + go : 0) + PAUSE : 0;
  const tail = PAUSE + (go ? go + GO_CACH : 0) + dur(outF);
  const main = limit ? Math.min(limit, dur(video)) : dur(video);
  const total = lead + main + (limit ? 0 : tail);
  const args = ['-y', '-v', 'error', '-stats', '-loop', '1', '-framerate', '30', '-i', bd];
  args.push('-t', String(main), '-i', video);
  let ai = 2;
  if (inF) args.push('-i', inF);
  const inIdx = inF ? ai++ : -1;
  if (!limit) args.push('-i', outF);
  const outIdx = limit ? -1 : ai++;
  if (go && (inF || !limit)) args.push('-i', GO);
  const goIdx = go && (inF || !limit) ? ai++ : -1;
  const goVao = goIdx >= 0 && inF && !limit ? 2 : goIdx >= 0 ? 1 : 0; // số lần dùng tiếng gõ
  const fa = [];
  const seg = [];
  const goNhan = goIdx >= 0 ? (goVao === 2 ? ['[g1]', '[g2]'] : ['[g1]']) : [];
  if (goNhan.length) fa.push(`[${goIdx}:a]aresample=48000,aformat=channel_layouts=stereo${goNhan.length === 2 ? ',asplit=2[g1][g2]' : '[g1]'}`);
  let goDung = 0;
  const layGo = () => goNhan[goDung++];
  if (inF) {
    fa.push(`[${inIdx}:a]aresample=48000,aformat=channel_layouts=stereo${go ? `,apad=pad_dur=${GO_CACH}` : `,apad=pad_dur=${PAUSE}`}[ai]`); seg.push('[ai]');
    if (go) { fa.push(`${layGo()}apad=pad_dur=${PAUSE}[gi]`); seg.push('[gi]'); }
  }
  fa.push('[1:a]aresample=48000,aformat=channel_layouts=stereo[am]'); seg.push('[am]');
  if (!limit) {
    if (go) { fa.push(`${layGo()}adelay=${Math.round(PAUSE * 1000)}:all=1,apad=pad_dur=${GO_CACH}[go]`); seg.push('[go]'); }
    fa.push(`[${outIdx}:a]aresample=48000,aformat=channel_layouts=stereo${go ? '' : `,adelay=${Math.round(PAUSE * 1000)}:all=1`}[ao]`); seg.push('[ao]');
  }
  fa.push(`${seg.join('')}concat=n=${seg.length}:v=0:a=1[a]`);
  const fv = `[1:v]scale=${BOX_W}:${BOX_H},setsar=1,tpad=start_mode=clone:start_duration=${lead}:stop_mode=clone:stop_duration=${limit ? 0 : tail}[v0];` +
    `[0:v]scale=1080:1920[bg];[bg][v0]overlay=0:${BOX_Y}:shortest=0,format=yuv420p[v]`;
  const enc = sw ? ['-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-profile:v', 'high', '-level:v', '4.2']
    : ['-c:v', 'h264_videotoolbox', '-b:v', '6M', '-profile:v', 'high', '-allow_sw', '1'];
  const outFile = path.join(outDir, limit ? `tiktok-${String(n).padStart(2, '0')}-thu.mp4` : `tiktok-${String(n).padStart(2, '0')}.mp4`);
  args.push('-filter_complex', [...fa, fv].join(';'), '-map', '[v]', '-map', '[a]', ...enc, '-r', '30', '-g', '60', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
    '-t', String(total), '-movflags', '+faststart', outFile);
  console.log(`Phần ${n}/${N}: ${path.basename(video)} → ${path.basename(outFile)} (${total.toFixed(0)} giây, lời vào ${lead.toFixed(1)}s, lời ra ${limit ? 0 : tail.toFixed(1)}s)`);
  sh('ffmpeg', args);
}
