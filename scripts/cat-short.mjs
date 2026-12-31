// node scripts/cat-short.mjs ld008 --ten=1-tieng-da --doan=0-2.8,44.5-52 --nguon=out/ld008/hoat-hinh-1-30.mp4 [--lech=0] [--nhan="Nghe trọn truyện trên kênh"]
// Cắt YouTube Short từ bản hoạt hình đã render: nối các đoạn, đặt khung ngang giữa khung dọc như TikTok, ra episodes/<tập>/out/short/<tên>.mp4.
// --doan: giây trong public/<mã>/cau.json (dòng thời gian của truyện), cắt ở khoảng lặng giữa hai câu.
// --giu-dau: số giây đầu của Short thay bằng khung hình ngay sau đó, dùng khi đoạn mở đầu bằng khung tối.
// --lech: giây trong truyện ứng với đầu file nguồn (file bắt đầu từ cảnh 1 thì để 0). Đừng dùng hoat-hinh.mp4: đầu file có màn hình miễn trừ.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {epPaths, ROOT} from './lib/paths.mjs';

const [, , code, ...rest] = process.argv;
const opt = (k) => rest.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const nguon = opt('nguon'), ten = opt('ten');
const lech = Number(opt('lech') ?? 0);
const giuDau = Number(opt('giu-dau') ?? 0);
const doan = (opt('doan') ?? '').split(',').filter(Boolean).map((d) => d.split('-').map((x) => Number(x) - lech));
if (!code || !ten || !nguon || !doan.length || doan.some(([a, b]) => !(a >= 0 && b > a))) {
  console.error('Cách dùng: node scripts/cat-short.mjs <mã> --ten=<tên file> --doan=<từ>-<đến>,... --nguon=<mp4> [--lech=giây] [--giu-dau=giây] [--nhan=chữ]');
  process.exit(1);
}
const E = epPaths(code);
const ep = JSON.parse(fs.readFileSync(E.json, 'utf8'));
const sh = (cmd, args) => { const r = spawnSync(cmd, args, {stdio: ['ignore', 'ignore', 'inherit']}); if (r.status || r.error) { console.error('Lỗi:', cmd); process.exit(1); } };

const khung = path.join(E.tmp, `short-${ten}.png`);
const ra = path.join(E.out, 'short', `${ten}.mp4`);
for (const f of [khung, ra]) fs.mkdirSync(path.dirname(f), {recursive: true});
sh(process.execPath, [path.join(ROOT, 'node_modules', '@remotion', 'cli', 'remotion-cli.js'), 'still', 'TikTokKhung', khung,
  `--props=${JSON.stringify({text: ep.thumbText || ep.title, part: 1, total: 1, nhan: opt('nhan') ?? 'Nghe trọn truyện trên kênh', theLoai: code.slice(0, 2), thumbMau: ep.thumbMau, thumbDuoi: ep.thumbDuoi, thumbVat: ep.thumbVat})}`]);

const MO_VAO = 0.7; // đầu tập mờ từ màn đen: giữ khung sáng thay vào, để Short không mở bằng màn đen
const fc = [];
doan.forEach(([a, b], i) => {
  const mo = Math.max(a < MO_VAO ? MO_VAO - a : 0, i === 0 ? giuDau : 0);
  fc.push(`[${i + 1}:v]trim=start=${mo},setpts=PTS-STARTPTS,scale=1080:608,setsar=1,fps=30${mo ? `,tpad=start_mode=clone:start_duration=${mo}` : ''}[v${i}]`);
  const d = b - a;
  fc.push(`[${i + 1}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.02,afade=t=out:st=${(d - 0.04).toFixed(3)}:d=0.04[a${i}]`);
});
fc.push(`${doan.map((_, i) => `[v${i}][a${i}]`).join('')}concat=n=${doan.length}:v=1:a=1[v][a]`);
fc.push('[0:v]scale=1080:1920[bg];[bg][v]overlay=0:656:shortest=1,format=yuv420p[ra]');
const dai = doan.reduce((t, [a, b]) => t + b - a, 0);
sh('ffmpeg', ['-y', '-v', 'error', '-loop', '1', '-framerate', '30', '-i', khung,
  ...doan.flatMap(([a, b]) => ['-ss', String(a), '-t', String(b - a), '-i', nguon]),
  '-filter_complex', fc.join(';'), '-map', '[ra]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-profile:v', 'high',
  '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-t', String(dai), '-movflags', '+faststart', ra]);
console.log(`đã ghi ${path.relative(ROOT, ra)} (${dai.toFixed(1)} giây)`);
