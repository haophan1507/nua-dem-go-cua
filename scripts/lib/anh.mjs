// Xử lý ảnh cho hoạt hình 2D, chỉ dùng sharp và JavaScript thuần (chạy được trên macOS, Windows, Linux).
// Ảnh là mảng RGBA {w, h, data}. Mặt nạ là Uint8Array 0/1 dài w*h. Cấu trúc "chữ thập" (4 hướng) như scipy mặc định.
import sharp from 'sharp';

export async function readRGBA(file) {
  const {data, info} = await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject: true});
  return {w: info.width, h: info.height, data};
}

export async function writeRGBA(img, file) {
  const s = sharp(img.data, {raw: {width: img.w, height: img.h, channels: 4}});
  // .webp: near-lossless 90 (lệch tối đa 1 mức trên thang 255, nhẹ hơn PNG khoảng 3,4 lần); .png: giữ nguyên không mất
  if (file.toLowerCase().endsWith('.webp')) await s.webp({nearLossless: true, quality: 90, effort: 6}).toFile(file);
  else await s.png().toFile(file);
}

export async function resizeRGBA(img, w, h) {
  const {data, info} = await sharp(img.data, {raw: {width: img.w, height: img.h, channels: 4}})
    .resize(w, h, {kernel: 'lanczos3', fit: 'fill'}).raw().toBuffer({resolveWithObject: true});
  return {w: info.width, h: info.height, data};
}

// Làm mờ Gauss một kênh: nhận mặt nạ 0..1, trả Float32Array 0..1.
export async function blurMask(mask, w, h, sigma) {
  const u8 = Buffer.alloc(w * h);
  for (let i = 0; i < u8.length; i++) u8[i] = Math.round(Math.min(1, mask[i]) * 255);
  const out = await sharp(u8, {raw: {width: w, height: h, channels: 1}}).blur(sigma).extractChannel(0).raw().toBuffer();
  const f = new Float32Array(w * h);
  for (let i = 0; i < f.length; i++) f[i] = out[i] / 255;
  return f;
}

// Dãn (dilate=true) hoặc co (dilate=false) mặt nạ `iter` lần; ngoài ảnh tính là 0.
export function morph(mask, w, h, iter, dilate) {
  let cur = mask;
  for (let k = 0; k < iter; k++) {
    const nxt = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        const u = y > 0 ? cur[i - w] : 0, d = y < h - 1 ? cur[i + w] : 0;
        const l = x > 0 ? cur[i - 1] : 0, r = x < w - 1 ? cur[i + 1] : 0;
        nxt[i] = dilate ? (cur[i] | u | d | l | r) : (cur[i] & u & d & l & r);
      }
    }
    cur = nxt;
  }
  return cur;
}
export const opening = (m, w, h, n) => morph(morph(m, w, h, n, false), w, h, n, true);
export const closing = (m, w, h, n) => morph(morph(m, w, h, n, true), w, h, n, false);

// Gán nhãn các mảng liền nhau (4 hướng). Trả {lab: Int32Array, n}; nhãn từ 1.
export function label(mask, w, h) {
  const lab = new Int32Array(w * h);
  const stack = new Int32Array(w * h);
  let n = 0;
  for (let s = 0; s < w * h; s++) {
    if (!mask[s] || lab[s]) continue;
    n++; let sp = 0; stack[sp++] = s; lab[s] = n;
    while (sp) {
      const i = stack[--sp], x = i % w, y = (i - x) / w;
      if (x > 0 && mask[i - 1] && !lab[i - 1]) { lab[i - 1] = n; stack[sp++] = i - 1; }
      if (x < w - 1 && mask[i + 1] && !lab[i + 1]) { lab[i + 1] = n; stack[sp++] = i + 1; }
      if (y > 0 && mask[i - w] && !lab[i - w]) { lab[i - w] = n; stack[sp++] = i - w; }
      if (y < h - 1 && mask[i + w] && !lab[i + w]) { lab[i + w] = n; stack[sp++] = i + w; }
    }
  }
  return {lab, n};
}

// Lấp các lỗ: phần không thuộc mặt nạ mà không nối được ra mép ảnh.
export function fillHoles(mask, w, h) {
  const inv = new Uint8Array(w * h);
  for (let i = 0; i < inv.length; i++) inv[i] = mask[i] ? 0 : 1;
  const {lab} = label(inv, w, h);
  const edge = new Set();
  for (let x = 0; x < w; x++) { edge.add(lab[x]); edge.add(lab[(h - 1) * w + x]); }
  for (let y = 0; y < h; y++) { edge.add(lab[y * w]); edge.add(lab[y * w + w - 1]); }
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = mask[i] || (lab[i] && !edge.has(lab[i])) ? 1 : 0;
  return out;
}

// Hộp bao của phần có alpha > 0: [x0, y0, x1, y1) .
export function alphaBox(img) {
  let x0 = img.w, y0 = img.h, x1 = 0, y1 = 0;
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) {
    if (img.data[(y * img.w + x) * 4 + 3] > 0) { if (x < x0) x0 = x; if (x >= x1) x1 = x + 1; if (y < y0) y0 = y; if (y >= y1) y1 = y + 1; }
  }
  return [x0, y0, x1, y1];
}
