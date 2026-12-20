// node scripts/render-canh.mjs <mã> [--canh=1-7] [--giong=<file trong public/>] [--lai] [--chi-noi] [--gl=vulkan|angle|swangle] [--concurrency=N] [--encoder=sw|hw] [--bitrate=10M]
// gl và số luồng mặc định theo máy: scripts/lib/may.mjs
// Tập hoạt hình: Remotion render từng cảnh (không tiếng) ra out/<mã>/canh/canh-NN.mp4, rồi ffmpeg nối các cảnh
// và ghép audio cắt đúng đoạn, ra out/<mã>/hoat-hinh[-<từ>-<đến>].mp4. Cảnh đã có clip thì bỏ qua (--lai: render lại).
// Render cả tập (không --canh) thì chèn màn hình miễn trừ ở đầu: file cố định public/brand/mien-tru.mp4 (scripts/mien-tru.mjs, thiếu thì tự xuất)
// và ghi lại chapters.txt cộng thêm độ dài màn hình đó; tắt bằng "mienTru": false trong episode.json hoặc --khong-mien-tru.
// Bản từng đoạn (--canh, nguồn của TikTok) không có màn hình này.
// Mốc cảnh lấy từ public/<mã>/cau.json (scripts/moc-cau.mjs). Audio mặc định: public/<mã>/tron.wav (tron-am), rồi giong.wav (moc-cau --giong-that), rồi giong-tam.wav.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import {epPaths, CHANNEL} from './lib/paths.mjs';
import {GL_MAC_DINH, LUONG_MAC_DINH} from './lib/may.mjs';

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

// nén hình: mặc định x264 crf 18. --encoder=hw: NVENC (Windows) hoặc VideoToolbox (Mac), không nhận crf nên đặt bitrate.
// Đo 2026-12-12 (Windows, vulkan, 6 luồng): NVENC 26 khung/giây so với x264 24, nhưng file nặng gấp đôi ở 10M, nên không để mặc định.
const nen = opt.encoder === 'hw' ? {hardwareAcceleration: 'if-possible', videoBitrate: opt.bitrate ?? '10M'} : {crf: 18};
for (const {id, comp} of ds) {
  const file = path.join(ra, `canh-${String(id).padStart(2, '0')}.mp4`);
  if (!('lai' in opt) && !('chi-noi' in opt) && fs.existsSync(file)) { console.log(`cảnh ${id}: đã có, bỏ qua`); continue; }
  if ('chi-noi' in opt) continue;
  const t0 = Date.now();
  // GPU (angle) nhanh gấp 2,5–4 lần với nét phẳng; đo 2026-12-08: 1000 khung ThuKhuon 155 giây xuống 24 giây, hình khác không thấy được (PSNR 45 dB)
  // chờ 2 phút thay cho 30 giây: mỗi tab tải lại font Google, mạng chậm thì quá hạn (ld001 2026-12-12, cảnh 9)
  await renderMedia({serveUrl, composition: comp, codec: 'h264', muted: true, outputLocation: file, inputProps: comp.props, ...nen, timeoutInMilliseconds: 120000,
    chromiumOptions: {gl: opt.gl ?? GL_MAC_DINH}, concurrency: Number(opt.concurrency) || LUONG_MAC_DINH,
    onProgress: ({progress}) => process.stdout.write(`\rcảnh ${id}: ${Math.round(progress * 100)}%  `)});
  const s = (Date.now() - t0) / 1000;
  console.log(`\rcảnh ${id}: ${(comp.durationInFrames / fps).toFixed(0)} giây phim, render ${s.toFixed(0)} giây (${(comp.durationInFrames / s).toFixed(1)} khung/giây)`);
}

// màn hình miễn trừ: chỉ bản cả tập (YouTube), lấy từ file cố định; đưa hình về đúng chuẩn clip cảnh để nối không mã hóa lại
const E = epPaths(ma);
const ep = JSON.parse(fs.readFileSync(E.json, 'utf8'));
const coMienTru = !opt.canh && !('khong-mien-tru' in opt) && ep.mienTru !== false;
const fileMienTru = path.join('public', 'brand', 'mien-tru.mp4');
let mienTru = 0;
if (coMienTru) {
  if (!fs.existsSync(fileMienTru)) {
    console.log(`chưa có ${fileMienTru}, xuất bằng scripts/mien-tru.mjs`);
    const x = spawnSync('node', ['scripts/mien-tru.mjs'], {stdio: 'inherit'});
    if (x.status !== 0) process.exit(x.status ?? 1);
  } else if (fs.statSync(path.join(CHANNEL, 'channel.json')).mtimeMs > fs.statSync(fileMienTru).mtimeMs) {
    console.warn(`chú ý: channel.json sửa sau ${fileMienTru}; nếu đã đổi chữ miễn trừ thì chạy lại node scripts/mien-tru.mjs`);
  }
  const x = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', fileMienTru, '-an', '-vf', `scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=${fps},format=yuv420p`,
    '-c:v', 'libx264', '-profile:v', 'high', '-crf', '18', '-video_track_timescale', '90000', path.join(ra, 'mien-tru.mp4')], {stdio: 'inherit'});
  if (x.status !== 0) process.exit(x.status ?? 1);
  mienTru = Number(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(ra, 'mien-tru.mp4')]).stdout.toString());
  console.log(`màn hình miễn trừ: ${mienTru.toFixed(2)} giây`);
}

// nối và ghép audio
const danhSach = path.join(ra, 'noi.txt');
fs.writeFileSync(danhSach, [...(coMienTru ? ['mien-tru.mp4'] : []), ...ds.map(({id}) => `canh-${String(id).padStart(2, '0')}.mp4`)].map((f) => `file '${f}'`).join('\n'));
const dai = ds.reduce((a, d) => a + d.comp.durationInFrames, 0) / fps;
const ten = opt.canh ? `hoat-hinh-${ds[0].id}-${ds.at(-1).id}.mp4` : 'hoat-hinh.mp4';
const out = path.join('out', ma, ten);
// có màn hình miễn trừ: audio = tiếng gõ (đệm im lặng cho đủ độ dài màn hình) nối với giọng kể
const am = coMienTru
  ? ['-i', fileMienTru, '-filter_complex',
    `[2:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:${mienTru},apad=whole_dur=${mienTru}[a0];[1:a]aresample=48000,aformat=channel_layouts=stereo[a1];[a0][a1]concat=n=2:v=0:a=1[a]`,
    '-map', '0:v', '-map', '[a]']
  : ['-map', '0:v', '-map', '1:a'];
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', danhSach, '-ss', String(batDau / fps), '-t', String(dai), '-i', path.join('public', giong),
  ...am, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', out], {stdio: 'inherit'});
if (r.status !== 0) process.exit(r.status ?? 1);
console.log(`đã ghi ${out} (${((dai + mienTru) / 60).toFixed(1)} phút, ${cau.length} câu trong cau.json)`);
// mốc chương cho mô tả YouTube: giây câu đầu mỗi chương trong cau.json (đúng dòng thời gian của bản hoạt hình),
// cộng độ dài màn hình miễn trừ; tên chương lấy từ episode.json. Ghi đè chapters.txt của build-audio (mốc audio cũ).
if (coMienTru && ep.chapters?.length) {
  const dau = {};
  for (const c of cau) if (!(c.ch in dau)) dau[c.ch] = c.start;
  const ts = (s) => { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = String(s % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${String(m).padStart(2, '0')}:${x}`; };
  fs.mkdirSync(E.out, {recursive: true});
  fs.writeFileSync(path.join(E.out, 'chapters.txt'), ep.chapters.map((c, i) => `${ts(i === 0 ? 0 : (dau[i + 1] ?? c.startSec) + mienTru)} ${c.title}`).join('\n') + '\n');
  console.log(`mốc chương (đã cộng ${mienTru.toFixed(1)} giây miễn trừ): ${path.join(E.out, 'chapters.txt')}`);
}
