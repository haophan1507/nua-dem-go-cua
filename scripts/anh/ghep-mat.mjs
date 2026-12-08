// node scripts/anh/ghep-mat.mjs <hình gốc> <ảnh sửa> <ảnh ra.webp|png> <x0,y0,x1,y1> [--tile=0.74 --dich=4,4] [--sang] [--hep]
// Ghép biểu cảm mới vào hình tư thế liền khối: chỉ lấy vùng mặt của ảnh Gemini đã sửa, giữ nguyên tóc, áo, thân của hình gốc.
// - Hai ảnh đầu là kết quả của cat-nen.mjs (nền trong suốt).
// - Ô x0,y0,x1,y1: hình elip bao quanh mày, mắt, miệng, tính theo điểm ảnh của hình gốc.
// Làm gì: tìm tỉ lệ và độ dịch để ảnh sửa khớp hình gốc, so theo nét viền đậm quanh vùng đầu (--sang: so độ sáng như cũ;
// --hep: dò hẹp). Lấy vùng mặt trong elip (mỗi hàng tô kín giữa hai mép da, để mắt sát viền tóc không bị sót), hòa mép mềm,
// cân độ sáng theo vành ngoài (chặn ±15 mức). Đặt tay --tile, --dich nếu tự dò sai.
// Không dùng được khi Gemini xoay hoặc cúi đầu: khi đó dùng cả hình Gemini thay hình gốc (.tmp/mat/ca-hinh.mjs) hoặc tạo lại.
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
const NOI = 'sang' in opt ? 40 : 70;
const X0 = Math.max(0, box[0] - NOI), Y0 = Math.max(0, box[1] - NOI), X1 = Math.min(w, box[2] + NOI), Y1 = Math.min(h, box[3] + NOI);
// Mặc định so theo nét viền đậm (đã làm nhòe 3 px) thay vì độ sáng. Gemini hay đổi má hồng, bóng đổ, nên so độ sáng
// dễ trượt ở góc nghiêng; nét viền đầu, tai, chân tóc thì giữ ổn định hơn.
const net = !('sang' in opt);
function truong(img) { // ảnh xám hoặc trường nét của cả ảnh
  const n = img.w * img.h, g = new Float32Array(n);
  for (let i = 0; i < n; i++) { const v = gray(img.data, i); g[i] = net ? (img.data[i * 4 + 3] > 128 && v < 110 ? 255 : 0) : v; }
  if (!net) return g;
  const t = new Float32Array(n), R = 3, D = 2 * R + 1;
  for (let y = 0; y < img.h; y++) { let a = 0; for (let x = -R; x < img.w + R; x++) { if (x + R < img.w) a += g[y * img.w + x + R]; if (x - R - 1 >= 0) a -= g[y * img.w + x - R - 1]; if (x >= 0 && x < img.w) t[y * img.w + x] = a / D; } }
  for (let x = 0; x < img.w; x++) { let a = 0; for (let y = -R; y < img.h + R; y++) { if (y + R < img.h) a += t[(y + R) * img.w + x]; if (y - R - 1 >= 0) a -= t[(y - R - 1) * img.w + x]; if (y >= 0 && y < img.h) g[y * img.w + x] = a / D; } }
  return g;
}
const tb = truong(base), bl = new Float32Array((Y1 - Y0) * (X1 - X0));
for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) bl[(y - Y0) * (X1 - X0) + x - X0] = tb[y * w + x];

let s, dx, dy;
if (opt.tile) {
  s = Number(opt.tile); [dx, dy] = opt.dich.split(',').map(Number);
} else {
  let best = [Infinity, 0, 0, 0];
  // Mặc định dò rộng (--hep: dò hẹp như cũ): Gemini vẽ đầu to/nhỏ hơn thân nên tỉ lệ đầu lệch xa tỉ lệ cả hình; dò rộng hơn (chậm hơn)
  const rong = !('hep' in opt), SR = rong ? 0.14 : 0.04, SS = rong ? 0.007 : 0.004, OR = rong ? 48 : 16, OS = rong ? 4 : 2, BUOC = rong ? 2 : 1;
  for (let s1 = s0 * (1 - SR); s1 < s0 * (1 + SR); s1 += s0 * SS) {
    const v = await resizeRGBA(vr, Math.round(vr.w * s1), Math.round(vr.h * s1));
    const vg = truong(v);
    const err = (ox, oy, b = 1) => {
      let sum = 0, n = 0;
      for (let y = Y0; y < Y1; y += b) for (let x = X0; x < X1; x += b) { n++;
        const vy = y - oy, vx = x - ox;
        const p = vy >= 0 && vy < v.h && vx >= 0 && vx < v.w ? vg[vy * v.w + vx] : (net ? 0 : 255);
        sum += Math.abs(p - bl[(y - Y0) * (X1 - X0) + x - X0]);
      }
      return sum / n;
    };
    // điểm xuất phát: khớp góc trên trái khung hình, rồi dò quanh đó
    const bx = Math.round(bb[0] - vb[0] * s1), by = Math.round(bb[1] - vb[1] * s1);
    let cur = [Infinity, 0, 0];
    for (let oy = by - OR; oy <= by + OR; oy += OS) for (let ox = bx - OR; ox <= bx + OR; ox += OS) { const e = err(ox, oy, BUOC); if (e < cur[0]) cur = [e, ox, oy]; }
    const [, cx, cy] = cur;
    cur[0] = err(cx, cy);
    for (let oy = cy - OS / 2; oy <= cy + OS / 2; oy++) for (let ox = cx - OS / 2; ox <= cx + OS / 2; ox++) { const e = err(ox, oy); if (e < cur[0]) cur = [e, ox, oy]; }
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
  skin[i] = r > 140 && r > b + 12 && r >= base.data[i * 4 + 1] && a > 200 ? 1 : 0; // 140: da phía khuất sáng vẫn nhận là da
}
skin = closing(skin, w, h, 14); skin = fillHoles(skin, w, h); skin = morph(skin, w, h, 3, false);
const [ex0, ey0, ex1, ey1] = box, cx = (ex0 + ex1) / 2, cy = (ey0 + ey1) / 2, rx = (ex1 - ex0) / 2, ry = (ey1 - ey0) / 2;
const inE = (x, y) => { const u = (x + 0.5 - cx) / rx, t = (y + 0.5 - cy) / ry; return u * u + t * t <= 1; };
// mắt sát viền tóc hay mép mặt (góc nghiêng) không nằm gọn trong da nên fillHoles bỏ sót:
// mỗi hàng trong elip tô kín từ điểm da trái nhất tới điểm da phải nhất (chỉ trên hình, alpha > 200)
const m = new Float32Array(w * h);
for (let y = 0; y < h; y++) {
  let a = -1, b = -1;
  for (let x = 0; x < w; x++) if (inE(x, y) && ('elip' in opt || skin[y * w + x])) { if (a < 0) a = x; b = x; } // --elip: lấy trọn elip (mắt xa sát tóc)
  if (a < 0) continue;
  for (let x = a; x <= b; x++) if (inE(x, y) && base.data[(y * w + x) * 4 + 3] > 200) m[y * w + x] = 1;
}
const M = await blurMask(m, w, h, 5);
// cân độ sáng theo vành ngoài của vùng ghép
const diff = [0, 0, 0]; let n = 0;
for (let i = 0; i < M.length; i++) if (M[i] > 0.02 && M[i] < 0.4) { n++; for (let k = 0; k < 3; k++) diff[k] += base.data[i * 4 + k] - C[i * 3 + k]; }
for (let k = 0; k < 3; k++) diff[k] = Math.max(-15, Math.min(15, diff[k] / (n || 1))); // chặn: lệch nhiều là do khớp trượt, không bù
const out = {w, h, data: Buffer.from(base.data)};
for (let i = 0; i < M.length; i++) for (let k = 0; k < 3; k++) {
  const val = base.data[i * 4 + k] * (1 - M[i]) + (C[i * 3 + k] + diff[k]) * M[i];
  out.data[i * 4 + k] = Math.max(0, Math.min(255, Math.round(val)));
}
await writeRGBA(out, outPath);
console.log('đã ghi', outPath);
