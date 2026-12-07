// node scripts/anh/ghep-mat.mjs <hình gốc.png> <ảnh sửa.png> <ảnh ra.webp|png> [x0,y0,x1,y1] [--tile=0.74 --dich=4,4]
// Ghép biểu cảm mới vào hình tư thế liền khối: chỉ lấy vùng da mặt của ảnh Gemini đã sửa.
// - Hai ảnh đầu là kết quả của cat-nen.mjs (nền trong suốt).
// - Ô cuối là hình elip bao quanh mày, mắt, miệng, tính theo điểm ảnh của hình gốc (mặc định: bản đứng của dv-co-gai-tre).
// - Bản đứng của dv-co-gai-tre khớp tốt nhất ở --tile=0.74 --dich=4,4. Tìm tự động có thể lệch nửa điểm ảnh,
//   nên xem ảnh ra rồi đặt tay.
// Làm gì: tìm tỉ lệ và độ dịch để ảnh sửa khớp hình gốc (so vùng đầu), lấy vùng da mặt trong elip, hòa mép mềm,
// cân độ sáng theo vành ngoài để không có quầng ở viền tóc.
import {readRGBA, writeRGBA, resizeRGBA, alphaBox, blurMask, closing, morph, fillHoles} from '../lib/anh.mjs';

const argv = process.argv.slice(2);
const pos = argv.filter((a) => !a.startsWith('--'));
const opt = Object.fromEntries(argv.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
const [basePath, varPath, outPath, boxArg] = pos;
if (!basePath || !varPath || !outPath) { console.error('Cách dùng: node scripts/anh/ghep-mat.mjs <gốc.png> <ảnh sửa.png> <ra.webp|png> [x0,y0,x1,y1] [--tile=0.74 --dich=4,4]'); process.exit(1); }
const box = boxArg ? boxArg.split(',').map(Number) : [128, 100, 322, 270];

const base = await readRGBA(basePath), vr = await readRGBA(varPath);
const {w, h} = base;
const bb = alphaBox(base), vb = alphaBox(vr);
const s0 = (bb[3] - bb[1]) / (vb[3] - vb[1]);
const gray = (d, i) => (d[i * 4] * 299 + d[i * 4 + 1] * 587 + d[i * 4 + 2] * 114) / 1000; // như PIL convert('L'), bỏ qua alpha
// vùng so khớp: ô mặt nới thêm 40 px mỗi phía (gồm viền tóc, tai để khớp chính xác)
const X0 = Math.max(0, box[0] - 40), Y0 = Math.max(0, box[1] - 40), X1 = Math.min(w, box[2] + 40), Y1 = Math.min(h, box[3] + 40);
const bl = new Float32Array((Y1 - Y0) * (X1 - X0));
for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) bl[(y - Y0) * (X1 - X0) + x - X0] = gray(base.data, y * w + x);

let s, dx, dy;
if (opt.tile) {
  s = Number(opt.tile); [dx, dy] = opt.dich.split(',').map(Number);
} else {
  let best = [Infinity, 0, 0, 0];
  for (let s1 = s0 * 0.96; s1 < s0 * 1.04; s1 += s0 * 0.004) {
    const v = await resizeRGBA(vr, Math.round(vr.w * s1), Math.round(vr.h * s1));
    const vg = new Float32Array(v.w * v.h); for (let i = 0; i < vg.length; i++) vg[i] = gray(v.data, i);
    const err = (ox, oy) => {
      let sum = 0;
      for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) {
        const vy = y - oy, vx = x - ox;
        const p = vy >= 0 && vy < v.h && vx >= 0 && vx < v.w ? vg[vy * v.w + vx] : 255;
        sum += Math.abs(p - bl[(y - Y0) * (X1 - X0) + x - X0]);
      }
      return sum / bl.length;
    };
    // điểm xuất phát: khớp góc trên trái khung hình, rồi dò quanh đó
    const bx = Math.round(bb[0] - vb[0] * s1), by = Math.round(bb[1] - vb[1] * s1);
    let cur = [Infinity, 0, 0];
    for (let oy = by - 16; oy <= by + 16; oy += 2) for (let ox = bx - 16; ox <= bx + 16; ox += 2) { const e = err(ox, oy); if (e < cur[0]) cur = [e, ox, oy]; }
    const [, cx, cy] = cur;
    for (let oy = cy - 1; oy <= cy + 1; oy++) for (let ox = cx - 1; ox <= cx + 1; ox++) { const e = err(ox, oy); if (e < cur[0]) cur = [e, ox, oy]; }
    if (cur[0] < best[0]) best = [cur[0], s1, cur[1], cur[2]];
  }
  [, s, dx, dy] = best;
  console.log(`sai số ${best[0].toFixed(1)}`);
}
console.log(`khớp: tỉ lệ ${s.toFixed(3)}, dịch (${dx},${dy})`);

// ảnh sửa đã co giãn, đặt lên khung cùng cỡ hình gốc (rgb nhân alpha như bản Python cũ)
const v = await resizeRGBA(vr, Math.round(vr.w * s), Math.round(vr.h * s));
const C = new Float32Array(w * h * 3);
for (let y = 0; y < v.h; y++) for (let x = 0; x < v.w; x++) {
  const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
  const a = v.data[(y * v.w + x) * 4 + 3] / 255;
  for (let k = 0; k < 3; k++) C[(Y * w + X) * 3 + k] = v.data[(y * v.w + x) * 4 + k] * a;
}
// vùng da mặt của hình gốc
let skin = new Uint8Array(w * h);
for (let i = 0; i < skin.length; i++) {
  const r = base.data[i * 4], b = base.data[i * 4 + 2], a = base.data[i * 4 + 3];
  skin[i] = r > 170 && r > b + 8 && a > 200 ? 1 : 0;
}
skin = closing(skin, w, h, 14); skin = fillHoles(skin, w, h); skin = morph(skin, w, h, 3, false);
const [ex0, ey0, ex1, ey1] = box, cx = (ex0 + ex1) / 2, cy = (ey0 + ey1) / 2, rx = (ex1 - ex0) / 2, ry = (ey1 - ey0) / 2;
const m = new Float32Array(w * h);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const u = (x + 0.5 - cx) / rx, t = (y + 0.5 - cy) / ry;
  m[y * w + x] = u * u + t * t <= 1 && skin[y * w + x] ? 1 : 0;
}
const M = await blurMask(m, w, h, 5);
// cân độ sáng theo vành ngoài của vùng ghép
const diff = [0, 0, 0]; let n = 0;
for (let i = 0; i < M.length; i++) if (M[i] > 0.02 && M[i] < 0.4) { n++; for (let k = 0; k < 3; k++) diff[k] += base.data[i * 4 + k] - C[i * 3 + k]; }
for (let k = 0; k < 3; k++) diff[k] /= n || 1;
const out = {w, h, data: Buffer.from(base.data)};
for (let i = 0; i < M.length; i++) for (let k = 0; k < 3; k++) {
  const val = base.data[i * 4 + k] * (1 - M[i]) + (C[i * 3 + k] + diff[k]) * M[i];
  out.data[i * 4 + k] = Math.max(0, Math.min(255, Math.round(val)));
}
await writeRGBA(out, outPath);
console.log('đã ghi', outPath);
