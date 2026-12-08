// node scripts/anh/cat-hang-loat.mjs [nhóm...] [--chay-thu] [--lai]
// Cắt và làm sạch toàn bộ ảnh Gemini trong raw/art/ một lượt, ghi WebP vào public/. Nhóm (mặc định: tất cả):
//   dc       raw/art/kho-chung/dc-bang-<nn>.png           ->  public/kho/dc/bang-<nn>-<k>.webp       (cat-nen.mjs)
//   nen      raw/art/kho-chung/nen-*.png                  ->  public/kho/nen/nen-*.webp              (bo-sao.mjs)
//   ld001    raw/art/ld001/*.png (cận cảnh, đạo cụ, bìa)  ->  public/ld001/*.webp                    (bo-sao.mjs)
//   dc: thêm đạo cụ lẻ raw/art/kho-chung/dc-<tên>.png -> public/kho/dc/<tên>-<k>.webp
// Nhân vật vẽ bằng code (src/hoat-hinh/phang/), không còn cắt ảnh nhân vật từ 2026-12-08.
// Mặc định bỏ qua ảnh đã có kết quả; --lai làm lại tất cả. --chay-thu chỉ in việc sẽ làm.
// raw/ chỉ là chỗ tạm: cắt xong, xem bằng mắt rồi xóa ảnh trong raw/ (kho dùng ở public/kho/).
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const args = process.argv.slice(2);
const thu = args.includes('--chay-thu'), lai = args.includes('--lai');
const nhom = args.filter((a) => !a.startsWith('--'));
const dung = (n) => !nhom.length || nhom.includes(n);
const here = path.dirname(new URL(import.meta.url).pathname);
const ls = (d, re) => fs.existsSync(d) ? fs.readdirSync(d).filter((n) => re.test(n)).sort() : [];

const viec = [];
if (dung('dc')) for (const f of ls('raw/art/kho-chung', /^dc-bang-\d+\.png$/)) {
  const n = f.match(/(\d+)/)[1];
  viec.push({nhom: 'dc', lenh: 'cat-nen', vao: `raw/art/kho-chung/${f}`, ra: 'public/kho/dc', tienTo: `bang-${n}`, daCo: `public/kho/dc/bang-${n}-1.webp`});
}
if (dung('dc')) for (const f of ls('raw/art/kho-chung', /^dc-(?!bang-).*\.png$/)) {
  const ten = f.replace(/^dc-/, '').replace(/\.png$/, '');
  viec.push({nhom: 'dc', lenh: 'cat-nen', vao: `raw/art/kho-chung/${f}`, ra: 'public/kho/dc', tienTo: ten, daCo: `public/kho/dc/${ten}-1.webp`});
}
if (dung('nen')) for (const f of ls('raw/art/kho-chung', /^nen-.*\.png$/)) {
  const ra = `public/kho/nen/${f.replace(/\.png$/, '.webp')}`;
  viec.push({nhom: 'nen', lenh: 'bo-sao', vao: `raw/art/kho-chung/${f}`, ra, daCo: ra});
}
if (dung('ld001')) for (const f of ls('raw/art/ld001', /\.png$/)) {
  const ra = `public/ld001/${f.replace(/\.png$/, '.webp')}`;
  viec.push({nhom: 'ld001', lenh: 'bo-sao', vao: `raw/art/ld001/${f}`, ra, daCo: ra});
}

let lam = 0, qua = 0, loi = 0;
for (const v of viec) {
  if (!lai && fs.existsSync(v.daCo)) { qua++; continue; }
  console.log(`[${v.nhom}] ${v.vao} -> ${v.ra}${v.tienTo ? '/' + v.tienTo + '-*' : ''}`);
  if (thu) { lam++; continue; }
  const a = v.lenh === 'cat-nen' ? [path.join(here, 'cat-nen.mjs'), v.vao, v.ra, v.tienTo] : [path.join(here, 'bo-sao.mjs'), v.vao, v.ra];
  const r = spawnSync('node', a, {encoding: 'utf8'});
  if (r.status !== 0) { loi++; console.log('  LỖI:', (r.stderr || r.stdout).trim().split('\n').slice(-2).join(' | ')); continue; }
  const dong = r.stdout.trim().split('\n');
  console.log('  ' + (v.lenh === 'cat-nen' ? `${dong.length} hình` : dong[dong.length - 1]));
  lam++;
}
console.log(`\n${thu ? 'Sẽ làm' : 'Đã làm'} ${lam}, bỏ qua ${qua} (đã có), lỗi ${loi}.`);
