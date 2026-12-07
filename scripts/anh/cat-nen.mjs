// node scripts/anh/cat-nen.mjs <bảng.png> <thư-mục-ra> <tiền-tố>
// Tách nền xám khỏi bảng nhân vật/đạo cụ Gemini và cắt rời từng hình (WebP near-lossless, nền trong suốt).
// Nền = điểm ít màu, sáng, nối liền với mép ảnh (tô loang từ mép), nên vùng sáng nằm trong nét viền được giữ.
// Chỉ nhận ảnh PNG do chính mình tạo (tải từ tài khoản Gemini của mình).
import fs from 'node:fs';
import path from 'node:path';
import {readRGBA, writeRGBA, label, opening, morph, fillHoles, blurMask} from '../lib/anh.mjs';

const [src, outdir, prefix] = process.argv.slice(2);
if (!src || !outdir || !prefix) { console.error('Cách dùng: node scripts/anh/cat-nen.mjs <bảng.png> <thư-mục-ra> <tiền-tố>'); process.exit(1); }
fs.mkdirSync(outdir, {recursive: true});

const img = await readRGBA(src);
const {w, h, data} = img, N = w * h;
// ứng viên nền: xám ít sắc (kể cả bóng đổ ánh xanh dưới chân) và ngôi sao trắng
const cand = new Uint8Array(N);
for (let i = 0; i < N; i++) {
  const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), lum = (r + g + b) / 3;
  cand[i] = ((mx - mn) < 26 && lum > 150) || ((mx - mn) < 40 && lum > 120 && b >= r) ? 1 : 0;
}
const {lab: cl} = label(cand, w, h);
const border = new Set();
for (let x = 0; x < w; x++) { border.add(cl[x]); border.add(cl[(h - 1) * w + x]); }
for (let y = 0; y < h; y++) { border.add(cl[y * w]); border.add(cl[y * w + w - 1]); }
border.delete(0);
let fg = new Uint8Array(N);
for (let i = 0; i < N; i++) fg[i] = border.has(cl[i]) ? 0 : 1;
fg = opening(fg, w, h, 2);
const filled = fillHoles(fg, w, h);
for (let i = 0; i < N; i++) fg[i] = filled[i] && (fg[i] || !cand[i]) ? 1 : 0; // lấp lỗ không phải nền

// cắt từng hình: mảng liền nhau đủ lớn sau khi dãn 6 lần
const {lab: comp, n} = label(morph(fg, w, h, 6, true), w, h);
const boxes = Array.from({length: n}, () => ({x0: w, y0: h, x1: 0, y1: 0}));
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const l = comp[y * w + x]; if (!l) continue;
  const b = boxes[l - 1]; if (x < b.x0) b.x0 = x; if (x >= b.x1) b.x1 = x + 1; if (y < b.y0) b.y0 = y; if (y >= b.y1) b.y1 = y + 1;
}
const keep = boxes.map((b, i) => ({...b, id: i + 1})).filter((b) => (b.x1 - b.x0) * (b.y1 - b.y0) >= w * h * 0.004);
keep.sort((a, b) => Math.round(a.y0 / (h / 3)) - Math.round(b.y0 / (h / 3)) || a.x0 - b.x0);

const alpha = await blurMask(fg, w, h, 1.2);
const pad = 8;
for (const [k, b] of keep.entries()) {
  const x0 = Math.max(b.x0 - pad, 0), y0 = Math.max(b.y0 - pad, 0), x1 = Math.min(b.x1 + pad, w), y1 = Math.min(b.y1 + pad, h);
  const pw = x1 - x0, ph = y1 - y0, out = {w: pw, h: ph, data: Buffer.alloc(pw * ph * 4)};
  for (let y = 0; y < ph; y++) for (let x = 0; x < pw; x++) {
    const si = (y + y0) * w + (x + x0), di = y * pw + x;
    out.data[di * 4] = data[si * 4]; out.data[di * 4 + 1] = data[si * 4 + 1]; out.data[di * 4 + 2] = data[si * 4 + 2];
    out.data[di * 4 + 3] = comp[si] === b.id ? Math.round(alpha[si] * 255) : 0;
  }
  const file = path.join(outdir, `${prefix}-${k + 1}.webp`);
  await writeRGBA(out, file);
  console.log(file, `${pw}x${ph}`);
}
