// node scripts/anh/ghep-mat-hang-loat.mjs <bảng.tsv> [--lai] [--chi=<vai>-<tư thế>-<biểu cảm>]
// Ghép mọi ảnh sửa mặt khai trong bảng (ví dụ art/mat-ld001.tsv) vào kho, bỏ qua ảnh đã có (--lai: làm lại).
// Mỗi ảnh: cắt viền đen Gemini hay thêm quanh khung, tách nền (cat-nen.mjs), rồi
//   ghep    : chỉ thay vùng mặt vào hình gốc (ghep-mat.mjs) — dùng được để chớp mắt, đổi mặt giữa cảnh
//   ca-hinh : dùng cả hình Gemini, co về cùng chiều cao hình gốc — khi Gemini đã xoay hay cúi đầu
// Ảnh so trước sau ghi vào <thư mục tạm>/ghep-mat/so-*.png để xem bằng mắt.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import sharp from 'sharp';

const args = process.argv.slice(2);
const bang = args.find((a) => !a.startsWith('--'));
const lai = args.includes('--lai'), chi = (args.find((a) => a.startsWith('--chi=')) || '').slice(6);
if (!bang) { console.error('Cách dùng: node scripts/anh/ghep-mat-hang-loat.mjs <bảng.tsv> [--lai] [--chi=tên]'); process.exit(1); }
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const tam = path.join(os.tmpdir(), 'ghep-mat'); fs.mkdirSync(tam, {recursive: true});

async function catVien(f, ra) { // viền đen quanh khung (Gemini thêm khi sửa ảnh): trả về file đã cắt, hoặc f nếu không có viền
  const {data, info} = await sharp(f).removeAlpha().raw().toBuffer({resolveWithObject: true});
  const W = info.width, H = info.height, L = (x, y) => { const p = (y * W + x) * 3; return (data[p] + data[p + 1] + data[p + 2]) / 3; };
  let t = 0; while (t < H / 4 && L(W >> 1, t) < 60) t++;
  let l = 0; while (l < W / 4 && L(l, H >> 1) < 60) l++;
  let b = 0; while (b < H / 4 && L(W >> 1, H - 1 - b) < 60) b++;
  let r = 0; while (r < W / 4 && L(W - 1 - r, H >> 1) < 60) r++;
  const m = Math.max(t, l, b, r); if (!m) return f;
  const k = m + 8; await sharp(f).extract({left: k, top: k, width: W - 2 * k, height: H - 2 * k}).png().toFile(ra); return ra;
}
async function soSanh(goc, moi, box, ra) {
  const [x0, y0, x1, y1] = box.split(',').map(Number), md = await sharp(goc).metadata();
  const left = Math.max(0, x0 - 70), top = Math.max(0, y0 - 70), width = Math.min(md.width - left, x1 - x0 + 140), height = Math.min(md.height - top, y1 - y0 + 140);
  const A = await sharp(goc).flatten({background: '#999'}).extract({left, top, width, height}).png().toBuffer();
  const B = await sharp(moi).flatten({background: '#999'}).extract({left, top, width, height}).png().toBuffer();
  await sharp({create: {width: width * 2 + 10, height, channels: 3, background: '#333'}}).composite([{input: A, left: 0, top: 0}, {input: B, left: width + 10, top: 0}]).png().toFile(ra);
}

let lam = 0, qua = 0, thieu = [];
for (const dong of fs.readFileSync(bang, 'utf8').split(/\r?\n/)) {
  if (!dong.trim() || dong.startsWith('#')) continue;
  const [vai, tt, bc, box, cach, tuyChon] = dong.split('\t');
  const ten = `${vai}-${tt}-${bc}`; if (chi && chi !== ten) continue;
  const raw = `raw/art/doan-dien-vien/mat/${ten}.png`, goc = `public/kho/${vai}/tu-the-${tt}.webp`, ra = `public/kho/${vai}/tu-the-${tt}-${bc}.webp`;
  if (!fs.existsSync(raw)) { thieu.push(ten); continue; }
  if (fs.existsSync(ra) && !lai) { qua++; continue; }
  const vao = await catVien(raw, path.join(tam, `vien-${ten}.png`));
  const thuMuc = path.join(tam, `cat-${ten}`); fs.rmSync(thuMuc, {recursive: true, force: true});
  const c = spawnSync('node', [path.join(here, 'cat-nen.mjs'), vao, thuMuc, 'x'], {encoding: 'utf8'});
  if (c.status !== 0) { console.log(`${ten}: LỖI tách nền`, c.stderr.trim().split('\n').pop()); continue; }
  const manh = fs.readdirSync(thuMuc).map((f) => path.join(thuMuc, f)).sort((a, b) => fs.statSync(b).size - fs.statSync(a).size)[0];
  if (cach === 'ca-hinh') {
    const h = (await sharp(goc).metadata()).height;
    await sharp(manh).resize({height: h}).webp({nearLossless: true, quality: 90, effort: 6}).toFile(ra);
    console.log(`${ten}: cả hình, cao ${h}`);
  } else {
    const g = spawnSync('node', [path.join(here, 'ghep-mat.mjs'), goc, manh, ra, box, ...(tuyChon && tuyChon !== '-' ? tuyChon.split(' ') : [])], {encoding: 'utf8'});
    if (g.status !== 0) { console.log(`${ten}: LỖI ghép`, g.stderr.trim().split('\n').pop()); continue; }
    console.log(`${ten}: ${g.stdout.trim().split('\n').slice(0, 2).join(', ')}`);
  }
  await soSanh(goc, ra, box, path.join(tam, `so-${ten}.png`)); lam++;
}
console.log(`\nĐã làm ${lam}, bỏ qua ${qua} (đã có). Chưa có ảnh Gemini: ${thieu.join(', ') || 'không'}. Ảnh so: ${tam}`);
