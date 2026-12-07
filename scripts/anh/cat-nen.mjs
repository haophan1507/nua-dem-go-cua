// node scripts/anh/cat-nen.mjs <bảng.png> <thư-mục-ra> <tiền-tố>
// Tách nền xám khỏi bảng nhân vật/đạo cụ Gemini và cắt rời từng hình (WebP near-lossless, nền trong suốt).
// Chỉ nhận ảnh PNG do chính mình tạo (tải từ tài khoản Gemini của mình).
import fs from 'node:fs';
import path from 'node:path';
import {readRGBA, writeRGBA, label, opening, morph, blurMask} from '../lib/anh.mjs';

const [src, outdir, prefix] = process.argv.slice(2);
if (!src || !outdir || !prefix) { console.error('Cách dùng: node scripts/anh/cat-nen.mjs <bảng.png> <thư-mục-ra> <tiền-tố>'); process.exit(1); }
fs.mkdirSync(outdir, {recursive: true});

const img = await readRGBA(src);
const {w, h, data} = img, N = w * h;
// Cách tách (2026-12-07): nhân vật phong cách A luôn có viền nâu sẫm khép kín.
// 1. Màu nền = trung vị dải mép ảnh (bảng Gemini nền xám phẳng, lệch 1–2 mức).
// 2. Tô loang từ mép, dừng ở nét viền sẫm (dãn 2 px để bịt khe hở). Ngoài viền là nền: bỏ luôn bóng đổ,
//    quầng sáng, vụn trắng. Trong viền giữ hết, nên áo trắng, quần be không bị ăn mất như cách cũ.
// 3. Khoảng trống khép kín trong hình (giữa tay và thân) chỉ bỏ khi trùng màu nền và đủ rộng.
const lumOf = (i) => (data[i * 4] + data[i * 4 + 1] + data[i * 4 + 2]) / 3;
const vien = [];
for (let x = 0; x < w; x += 2) for (const y of [0, 3, h - 4, h - 1]) vien.push(y * w + x);
for (let y = 0; y < h; y += 2) for (const x of [0, 3, w - 4, w - 1]) vien.push(y * w + x);
const trungVi = (c) => { const v = vien.map((i) => data[i * 4 + c]).sort((p, q) => p - q); return v[v.length >> 1]; };
const nen = [trungVi(0), trungVi(1), trungVi(2)], nenLum = (nen[0] + nen[1] + nen[2]) / 3;
const DAM = Math.min(130, nenLum - 75); // nét viền: tối hơn nền nhiều
const dark = new Uint8Array(N);
for (let i = 0; i < N; i++) dark[i] = lumOf(i) < DAM ? 1 : 0;
const tuong = morph(dark, w, h, 2, true);
// tô loang từ mép qua các điểm không phải tường
const ngoai = new Uint8Array(N), hang = new Int32Array(N);
let dau = 0, cuoi = 0;
// chỉ loang qua: màu nền, bóng đổ (xám tối hơn nền, ánh xanh), quầng sáng ấm quanh đèn.
// Áo trắng (sáng hơn nền, không sắc) và vải be (ngả ấm, không sáng hơn nền) chặn đường loang dù viền có khe.
const diQua = (i) => {
  const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2], l = (r + g + b) / 3, sac = Math.max(r, g, b) - Math.min(r, g, b);
  if (Math.abs(r - nen[0]) <= 10 && Math.abs(g - nen[1]) <= 10 && Math.abs(b - nen[2]) <= 10) return true;
  if (l < nenLum - 2 && l > nenLum - 95 && b >= r - 3 && sac < 45) return true; // bóng đổ
  if (l > nenLum + 3 && r >= b + 10 && sac < 70) return true; // quầng sáng ấm
  if (w === 2752 && h === 1536) { const x = i % w, y = (i - x) / w; // ngôi sao Gemini góc dưới phải
    if (x > 2575 && x < 2705 && y > 1360 && y < 1490 && l > nenLum - 3 && sac < 14) return true; }
  return false;
};
const day = (i) => { if (!ngoai[i] && !tuong[i] && diQua(i)) { ngoai[i] = 1; hang[cuoi++] = i; } };
for (let x = 0; x < w; x++) { day(x); day((h - 1) * w + x); }
for (let y = 0; y < h; y++) { day(y * w); day(y * w + w - 1); }
while (dau < cuoi) { const i = hang[dau++], x = i % w;
  if (x > 0) day(i - 1); if (x < w - 1) day(i + 1); if (i >= w) day(i - w); if (i < N - w) day(i + w); }
// nới vùng ngoài thêm 3 px để lấy lại dải 2 px bị tường che và lớp khử răng cưa, nhưng không ăn vào nét viền
const ngoaiNoi = morph(ngoai, w, h, 3, true);
const giongNen = (i, tol) => Math.abs(data[i * 4] - nen[0]) <= tol && Math.abs(data[i * 4 + 1] - nen[1]) <= tol && Math.abs(data[i * 4 + 2] - nen[2]) <= tol;
let fg = new Uint8Array(N);
for (let i = 0; i < N; i++) fg[i] = ngoaiNoi[i] && !dark[i] ? 0 : 1;
// Lỗ trong hình (giữa tay và thân, lòng vòng hoa...): hạt là mảng trùng màu nền từ 300 điểm ảnh, loang ra như
// vùng ngoài (lấy cả bóng đổ trong lỗ). Chỉ bỏ khi ít nhất một nửa mép vùng loang là nét viền, vì mảng áo bóng
// xám trùng màu nền thì chuyển dần sang vải sáng chứ không có viền bao.
{ const hat = new Uint8Array(N);
  for (let i = 0; i < N; i++) hat[i] = fg[i] && giongNen(i, 4) ? 1 : 0;
  const {lab, n} = label(hat, w, h); const dem = new Int32Array(n + 1);
  for (let i = 0; i < N; i++) dem[lab[i]]++;
  const vung = new Int32Array(N); // id lỗ của từng điểm
  let d0 = 0, d1 = 0;
  for (let i = 0; i < N; i++) if (lab[i] && dem[lab[i]] >= 300) { vung[i] = lab[i]; hang[d1++] = i; }
  const lan = (i, id) => { if (!vung[i] && fg[i] && !tuong[i] && diQua(i)) { vung[i] = id; hang[d1++] = i; } };
  while (d0 < d1) { const i = hang[d0++], id = vung[i], x = i % w;
    if (x > 0) lan(i - 1, id); if (x < w - 1) lan(i + 1, id); if (i >= w) lan(i - w, id); if (i < N - w) lan(i + w, id); }
  const mep = new Int32Array(n + 1), mepVien = new Int32Array(n + 1);
  for (let i = 0; i < N; i++) { const id = vung[i]; if (!id) continue; const x = i % w;
    for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
      if (j < 0 || j >= N || vung[j] === id) continue; mep[id]++; if (tuong[j]) mepVien[id]++; } }
  const bo = new Uint8Array(N);
  for (let i = 0; i < N; i++) if (vung[i] && mepVien[vung[i]] >= 0.5 * mep[vung[i]]) bo[i] = 1;
  const boNoi = morph(bo, w, h, 3, true);
  for (let i = 0; i < N; i++) if (boNoi[i] && !dark[i]) fg[i] = 0; }
fg = opening(fg, w, h, 2);

// cắt từng hình: mảng liền nhau đủ lớn sau khi dãn 6 lần
const {lab: comp, n} = label(morph(fg, w, h, 6, true), w, h);
const boxes = Array.from({length: n}, () => ({x0: w, y0: h, x1: 0, y1: 0}));
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const l = comp[y * w + x]; if (!l) continue;
  const b = boxes[l - 1]; if (x < b.x0) b.x0 = x; if (x >= b.x1) b.x1 = x + 1; if (y < b.y0) b.y0 = y; if (y >= b.y1) b.y1 = y + 1;
}
// mảng không có nét viền sẫm (khói, quầng sáng tách rời) thì bỏ: hình thật nào cũng có viền
const soVien = new Int32Array(n + 1), soDiem = new Int32Array(n + 1);
for (let i = 0; i < N; i++) if (fg[i] && comp[i]) { soDiem[comp[i]]++; if (dark[i]) soVien[comp[i]]++; }
const keep = boxes.map((b, i) => ({...b, id: i + 1})).filter((b) => (b.x1 - b.x0) * (b.y1 - b.y0) >= w * h * 0.004 && soVien[b.id] >= 0.005 * soDiem[b.id]);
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
