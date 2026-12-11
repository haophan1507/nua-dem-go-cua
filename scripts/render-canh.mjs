// node scripts/render-canh.mjs <mã> [--canh=1-7] [--giong=<file trong public/>] [--lai] [--chi-noi] [--gl=angle|swangle] [--concurrency=N]
// Tập hoạt hình: Remotion render từng cảnh (không tiếng) ra out/<mã>/canh/canh-NN.mp4, rồi ffmpeg nối các cảnh
// và ghép audio cắt đúng đoạn, ra out/<mã>/hoat-hinh[-<từ>-<đến>].mp4. Cảnh đã có clip thì bỏ qua (--lai: render lại).
// Mốc cảnh lấy từ public/<mã>/cau.json (scripts/moc-cau.mjs). Audio mặc định: public/<mã>/tron.wav (tron-am), rồi giong.wav (moc-cau --giong-that), rồi giong-tam.wav.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';

const args = process.argv.slice(2);
const ma = args.find((a) => !a.startsWith('--'));
const opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
if (!ma) { console.error('Cách dùng: node scripts/render-canh.mjs <mã> [--canh=1-7] [--giong=ld001/giong-tam.wav] [--lai]'); process.exit(1); }
// audio: bản đã trộn hiệu ứng (tron-am) > giọng thật (moc-cau --giong-that) > giọng tạm
const giong = opt.giong ?? [`${ma}/tron.wav`, `${ma}/giong.wav`, `${ma}/giong-tam.wav`].find((f) => fs.existsSync(path.join('public', f)));
const ra = path.join('out', ma, 'canh');
fs.mkdirSync(ra, {recursive: true});

// public/ chỉ trỏ tới (không chép, mỗi lần chép tốn khoảng 300 MB), bundle xoá khi script thoát
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), symlinkPublicDir: true});
process.on('exit', () => { try { fs.rmSync(serveUrl, {recursive: true, force: true}); } catch {} });
// lấy danh sách cảnh và mốc từ chính composition (calculateMetadata đọc cau.json)
const tatCa = await selectComposition({serveUrl, id: 'HoatHinh', inputProps: {ma, canh: [], giong, amThanh: false}});
const {cau} = tatCa.props;
const fps = tatCa.fps;
let ds = [];
for (let id = 1; ; id++) {
  try {
    const c = await selectComposition({serveUrl, id: 'HoatHinh', inputProps: {ma, canh: [id], giong, amThanh: false}});
    if (c.durationInFrames <= 1) break;
    ds.push({id, comp: c});
  } catch { break; }
}
if (opt.canh) { const [a, b = a] = opt.canh.split('-').map(Number); ds = ds.filter((d) => d.id >= a && d.id <= b); }
if (!ds.length) { console.error('Không có cảnh nào để render'); process.exit(1); }

// giây bắt đầu của cảnh đầu tiên được chọn = tổng độ dài các cảnh trước nó
let batDau = 0;
for (let id = 1; id < ds[0].id; id++) batDau += (await selectComposition({serveUrl, id: 'HoatHinh', inputProps: {ma, canh: [id], giong, amThanh: false}})).durationInFrames;

for (const {id, comp} of ds) {
  const file = path.join(ra, `canh-${String(id).padStart(2, '0')}.mp4`);
  if (!('lai' in opt) && !('chi-noi' in opt) && fs.existsSync(file)) { console.log(`cảnh ${id}: đã có, bỏ qua`); continue; }
  if ('chi-noi' in opt) continue;
  const t0 = Date.now();
  // GPU (angle) nhanh gấp 2,5–4 lần với nét phẳng; đo 2026-12-08: 1000 khung ThuKhuon 155 giây xuống 24 giây, hình khác không thấy được (PSNR 45 dB)
  await renderMedia({serveUrl, composition: comp, codec: 'h264', crf: 18, muted: true, outputLocation: file, inputProps: comp.props,
    chromiumOptions: {gl: opt.gl ?? 'angle'}, concurrency: Number(opt.concurrency) || os.cpus().length,
    onProgress: ({progress}) => process.stdout.write(`\rcảnh ${id}: ${Math.round(progress * 100)}%  `)});
  const s = (Date.now() - t0) / 1000;
  console.log(`\rcảnh ${id}: ${(comp.durationInFrames / fps).toFixed(0)} giây phim, render ${s.toFixed(0)} giây (${(comp.durationInFrames / s).toFixed(1)} khung/giây)`);
}

// nối và ghép audio
const danhSach = path.join(ra, 'noi.txt');
fs.writeFileSync(danhSach, ds.map(({id}) => `file 'canh-${String(id).padStart(2, '0')}.mp4'`).join('\n'));
const dai = ds.reduce((a, d) => a + d.comp.durationInFrames, 0) / fps;
const ten = opt.canh ? `hoat-hinh-${ds[0].id}-${ds.at(-1).id}.mp4` : 'hoat-hinh.mp4';
const out = path.join('out', ma, ten);
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', danhSach, '-ss', String(batDau / fps), '-t', String(dai), '-i', path.join('public', giong),
  '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', out], {stdio: 'inherit'});
if (r.status !== 0) process.exit(r.status ?? 1);
console.log(`đã ghi ${out} (${(dai / 60).toFixed(1)} phút, ${cau.length} câu trong cau.json)`);
