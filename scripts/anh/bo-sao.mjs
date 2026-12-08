// node scripts/anh/bo-sao.mjs <ảnh vào | thư-mục-vào> <ảnh ra | thư-mục-ra>
// Bỏ ngôi sao Gemini ở góc dưới phải của ảnh toàn khung 2752×1536 (nền, cận cảnh, đạo cụ, bìa).
// Ngôi sao là lớp trắng mờ đè lên tranh. Độ mờ khác nhau theo ảnh, nên:
//   1. Đo độ mờ a từ chênh lệch sáng giữa mép trong và mép ngoài của sao.
//   2. Trừ ngược lớp phủ: gốc = (điểm ảnh - a·T·255) / (1 - a·T), T là hình sao mẫu (sao-gemini-mau.png).
// Cách này giữ lại nét vẽ nằm dưới sao (rèm, vân giấy) thay vì tô che. Báo "NGHI" khi độ mờ đo được bất thường.
// Ảnh ra là .webp (near-lossless) nếu đặt đuôi .webp hoặc ra thư mục; đuôi .png thì ghi PNG.
// Chỉ nhận ảnh do chính mình tạo bằng Gemini.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {readRGBA, writeRGBA} from '../lib/anh.mjs';

const X0 = 2570, Y0 = 1360, W = 140, H = 130;
const [src, dst] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!src || !dst) { console.error('Cách dùng: node scripts/anh/bo-sao.mjs <ảnh vào | thư-mục-vào> <ảnh ra | thư-mục-ra>'); process.exit(1); }

const T = new Float32Array(W * H);
{ const m = await sharp(new URL('./sao-gemini-mau.png', import.meta.url).pathname).extractChannel(0).raw().toBuffer();
  for (let i = 0; i < W * H; i++) T[i] = m[i] < 15 ? 0 : m[i] / 255; } // bỏ nhiễu nhỏ ngoài hình sao

// dải mép: trong = T>0.98 cách điểm T<0.02 không quá 3 px; ngoài = ngược lại
const near = (pred, x, y) => { for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
  const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H && pred(T[yy * W + xx])) return true; } return false; };
const inner = [], outer = [], trong = [];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const t = T[y * W + x];
  if (t > 0.98) trong.push(y * W + x);
  if (t > 0.98 && near((v) => v < 0.02, x, y)) inner.push(y * W + x);
  else if (t < 0.02 && near((v) => v > 0.98, x, y)) outer.push(y * W + x);
}

// tô che: lấp vùng sao (đã nới 7 px) bằng trung bình các điểm lân cận, lặp nhiều lần, thêm hạt nhiễu theo nền quanh đó
function toChe(img, goc) {
  const bit = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (T[y * W + x] > 0.03) bit[y * W + x] = 1;
  const un = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let on = 0;
    for (let dy = -7; dy <= 7 && !on; dy++) for (let dx = -7; dx <= 7; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H && bit[yy * W + xx]) { on = 1; break; } }
    un[y * W + x] = on; }
  const px = (x, y, c) => ((Y0 + y) * img.w + X0 + x) * 4 + c;
  for (let c = 0; c < 3; c++) {
    let v = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) v[i] = img.data[px(i % W, Math.floor(i / W), c)];
    // khởi tạo bằng trung bình vùng ngoài sát mép, rồi khuếch tán
    let s = 0, n = 0; for (let i = 0; i < W * H; i++) if (!un[i]) { s += v[i]; n++; }
    for (let i = 0; i < W * H; i++) if (un[i]) v[i] = s / n;
    for (let it = 0; it < 600; it++) { const nv = Float32Array.from(v);
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (un[i]) nv[i] = (v[i - 1] + v[i + 1] + v[i - W] + v[i + W]) / 4; }
      v = nv; }
    for (let i = 0; i < W * H; i++) if (un[i]) img.data[px(i % W, Math.floor(i / W), c)] = Math.max(0, Math.min(255, Math.round(v[i] + (Math.random() - 0.5) * 3)));
  }
}

async function xuLy(inFile, outFile) {
  const img = await readRGBA(inFile);
  if (img.w !== 2752 || img.h !== 1536) { // vị trí sao chỉ biết ở cỡ này: chép nguyên, còn sao
    fs.mkdirSync(path.dirname(outFile), {recursive: true}); await writeRGBA(img, outFile);
    console.log(`${path.basename(inFile)}: cỡ ${img.w}×${img.h} khác 2752×1536, chép nguyên (còn sao)`); return; }
  const lum = (idx) => { const p = ((Y0 + Math.floor(idx / W)) * img.w + X0 + (idx % W)) * 4; return (img.data[p] + img.data[p + 1] + img.data[p + 2]) / 3; };
  const mean = (a) => a.reduce((s, i) => s + lum(i), 0) / a.length;
  const lo = mean(outer), li = mean(inner);
  const a = Math.max(0, Math.min(0.9, (li - lo) / (255 - lo)));
  const nghi = a < 0.3 || a > 0.85 ? ' NGHI: độ mờ ngoài khoảng 0,3–0,85' : '';
  const goc = Buffer.from(img.data);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const t = T[y * W + x] * a; if (t < 0.002) continue;
    const p = ((Y0 + y) * img.w + X0 + x) * 4;
    for (let c = 0; c < 3; c++) img.data[p + c] = Math.max(0, Math.min(255, Math.round((goc[p + c] - t * 255) / (1 - t))));
  }
  // kiểm: sau khi trừ, vùng trong sao phải sáng gần bằng vùng ngoài; lệch nhiều thì tô che từ viền ngoài
  const lech = Math.max(Math.abs(mean(inner) - lo), Math.abs(mean(trong) - lo));
  let cach = '';
  if (lech > 5) { toChe(img, goc); cach = ` (trừ ngược lệch ${lech.toFixed(0)} mức, đã tô che)`; }
  fs.mkdirSync(path.dirname(outFile), {recursive: true});
  await writeRGBA(img, outFile);
  console.log(`${path.basename(inFile)}: độ mờ ${a.toFixed(2)}${cach}${nghi}`);
}

const doiDuoi = (f) => f.replace(/\.\w+$/, '.webp');
if (fs.statSync(src).isDirectory()) {
  for (const f of fs.readdirSync(src).filter((n) => /\.(png|webp)$/i.test(n))) await xuLy(path.join(src, f), path.join(dst, doiDuoi(f)));
} else await xuLy(src, /\.\w+$/.test(dst) ? dst : path.join(dst, doiDuoi(path.basename(src))));
