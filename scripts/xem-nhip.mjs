// node scripts/xem-nhip.mjs <mã> <cảnh,...|a-b> [--nhip=1,3|2-5] [--tai=0.5] [--ra=.tmp/xem-nhip/<mã>] [--thong-ke] [--gon]
//   --gon  bảng 4 cột, 16 nhịp một ảnh, xem nhanh.
// Soát cảnh hoạt hình nét phẳng: render một ảnh tĩnh ở giữa mỗi nhịp (tai=0.5) rồi ghép bảng 3 cột, mỗi ô ghi số nhịp, độ dài, tên nhịp.
//   --thong-ke  chỉ in độ dài nhịp (trung bình, ngắn nhất, dài nhất) từng cảnh, không render.
// Đọc nhịp từ src/tap/<mã>/phang/*.tsx: mỗi cảnh mở bằng dòng `// @@canh N`, mỗi nhịp viết `neo: '...', [lech: n,] ten: '...'`.
// Mốc câu lấy từ public/<mã>/cau.json; chạy lại moc-cau khi đổi kịch bản hoặc giọng.
import fs from 'node:fs';
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import sharp from 'sharp';
import {GL_MAC_DINH} from './lib/may.mjs';

const args = process.argv.slice(2);
const [ma, dsCanh] = args.filter((a) => !a.startsWith('--'));
const opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => { const [k, v = ''] = a.slice(2).split('='); return [k, v]; }));
if (!ma || !dsCanh) { console.error('Cách dùng: node scripts/xem-nhip.mjs <mã> <cảnh,...|a-b> [--nhip=1-5] [--tai=0.5] [--thong-ke]'); process.exit(1); }
const khoang = (s) => new Set(s.split(',').flatMap((x) => { const [a, b = a] = x.split('-').map(Number); return Array.from({length: b - a + 1}, (_, q) => a + q); }));
const chon = khoang(dsCanh);
const tai = Number(opt.tai || 0.5);
const ra = opt.ra || path.join('.tmp', 'xem-nhip', ma);
const FPS = 30;

const cau = JSON.parse(fs.readFileSync(path.join('public', ma, 'cau.json'), 'utf8'));
const chuan = (s) => s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
const timCau = (neo, tu) => {
  const [chu, lan = '1'] = neo.split('#');
  const c = chuan(chu); let gap = 0;
  for (let k = tu; k < cau.length; k++) if (chuan(cau[k].text).startsWith(c) && ++gap === Number(lan)) return k;
  throw new Error(`không thấy neo "${neo}" từ câu ${tu}`);
};

const thuMuc = path.join('src', 'tap', ma, 'phang');
const idx = fs.readFileSync(path.join(thuMuc, 'index.ts'), 'utf8');
const neoCanh = [...idx.matchAll(/id: (\d+), ten: '[^']*', neo: '([^']+)'/g)].map((m) => ({id: Number(m[1]), neo: m[2]}));
const khoi = {};
for (const f of fs.readdirSync(thuMuc).filter((f) => f.endsWith('.tsx'))) {
  for (const p of fs.readFileSync(path.join(thuMuc, f), 'utf8').split(/^\/\/ @@canh (?=\d)/m).slice(1)) khoi[Number(p.match(/^\d+/)[0])] = p;
}
let t = 0;
for (const c of neoCanh) c.i0 = t = timCau(c.neo, t);
const nhipCanh = (k) => {
  const c = neoCanh[k];
  const sau = neoCanh[k + 1];
  const cuoi = sau ? cau[sau.i0].start : (cau.find((x, j) => j > c.i0 && x.ch !== cau[c.i0].ch) ?? cau.at(-1)).start;
  if (!khoi[c.id]) throw new Error(`cảnh ${c.id}: không thấy dòng "// @@canh ${c.id}" trong ${thuMuc}`);
  const ds = []; let tu = c.i0;
  // hai lối viết: {neo: '..', lech: n, ten: '..'} và lối gọn D('neo', 'tên', ..., {lech: n}) trên cùng một dòng (gon.tsx)
  const gon = [...khoi[c.id].matchAll(/^.*?\b(?:[DMCHG]|noc|nocLon)\('([^']+)', '([^']+)'(.*)$/gm)].map((m) => [m[0], m[1], m[3].match(/\blech: ([\d.]+)/)?.[1], m[2]]);
  for (const m of gon.length ? gon : khoi[c.id].matchAll(/neo: '([^']+)'(?:, lech: ([\d.]+))?, ten: '([^']+)'/g)) {
    tu = timCau(m[1], tu);
    ds.push({neo: m[1], ten: m[3], t: cau[tu].start + Number(m[2] ?? 0)});
  }
  ds.forEach((n, j) => { n.t1 = j + 1 < ds.length ? ds[j + 1].t : cuoi; n.so = j + 1; });
  return ds;
};

const viec = neoCanh.map((c, k) => ({c, k})).filter(({c}) => chon.has(c.id));
if ('thong-ke' in opt) {
  const tat = [];
  for (const {c, k} of viec) {
    const d = nhipCanh(k).map((n) => n.t1 - n.t); tat.push(...d);
    const xau = d.map((x, j) => [j + 1, x]).filter(([, x]) => x > 6 || x < 1).map(([j, x]) => `#${j} ${x.toFixed(1)}s`);
    console.log(`cảnh ${c.id}: ${d.length} nhịp, trung bình ${(d.reduce((a, b) => a + b, 0) / d.length).toFixed(1)}s, ngắn nhất ${Math.min(...d).toFixed(1)}s, dài nhất ${Math.max(...d).toFixed(1)}s${xau.length ? `; cần xem: ${xau.join(', ')}` : ''}`);
  }
  if (tat.length) console.log(`tổng ${tat.length} nhịp, trung bình ${(tat.reduce((a, b) => a + b, 0) / tat.length).toFixed(1)}s`);
  process.exit(0);
}

// public/ chỉ trỏ tới (không chép, mỗi lần chép tốn khoảng 300 MB), bundle xoá khi script thoát
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), symlinkPublicDir: true});
process.on('exit', () => { try { fs.rmSync(serveUrl, {recursive: true, force: true}); } catch {} });
const giong = fs.existsSync(path.join('public', ma, 'giong.wav')) ? `${ma}/giong.wav` : `${ma}/giong-tam.wav`;
const chromiumOptions = {gl: opt.gl ?? GL_MAC_DINH};
const browser = await openBrowser('chrome', {chromiumOptions});
let loi = 0;
for (const {c, k} of viec) {
  const props = {ma, canh: [c.id], giong, amThanh: false, cau: []};
  const comp = await selectComposition({serveUrl, id: 'HoatHinh', inputProps: props, puppeteerInstance: browser, chromiumOptions});
  const t0 = cau[c.i0].start;
  let ds = nhipCanh(k);
  if (opt.nhip) { const s = khoang(opt.nhip); ds = ds.filter((n) => s.has(n.so)); }
  const tmp = path.join(ra, `canh-${c.id}`); fs.mkdirSync(tmp, {recursive: true});
  const hang = [...ds];
  await Promise.all(Array.from({length: 6}, async () => {
    while (hang.length) {
      const n = hang.shift();
      const f = Math.max(0, Math.min(comp.durationInFrames - 1, Math.round((n.t + (n.t1 - n.t) * tai - t0) * FPS)));
      const file = path.join(tmp, `${String(n.so).padStart(2, '0')}.png`);
      const chup = () => renderStill({composition: comp, serveUrl, output: file, frame: f, scale: 0.5, inputProps: props, puppeteerInstance: browser, chromiumOptions, overwrite: true});
      try { await chup().catch((e) => { if (/ERR_|Timeout/i.test(String(e.message))) return chup(); throw e; }); }
      catch (e) { loi++; console.error(`LỖI cảnh ${c.id} nhịp ${n.so} (${n.ten}): ${String(e.message).split('\n')[0]}`); }
    }
  }));
  const gonAnh = 'gon' in opt, cot = gonAnh ? 4 : 3, W = gonAnh ? 640 : 960, H = gonAnh ? 360 : 540, per = gonAnh ? 16 : 6;
  for (let s = 0; s < ds.length; s += per) {
    const grp = ds.slice(s, s + per), comps = [];
    for (let j = 0; j < grp.length; j++) {
      const n = grp[j], file = path.join(tmp, `${String(n.so).padStart(2, '0')}.png`);
      if (!fs.existsSync(file)) continue;
      const nhan = Buffer.from(`<svg width="${W}" height="46"><rect width="${W}" height="46" fill="rgba(0,0,0,0.72)"/><text x="12" y="32" font-size="${gonAnh ? 24 : 28}" fill="#ffe27a" font-family="Helvetica, Arial, sans-serif">#${n.so}  ${(n.t1 - n.t).toFixed(1)}s  ${n.ten.replace(/[&<>]/g, ' ')}</text></svg>`);
      comps.push({input: await sharp(file).resize(W, H).composite([{input: nhan, top: 0, left: 0}]).png().toBuffer(), left: (j % cot) * W, top: Math.floor(j / cot) * H});
    }
    const ten = path.join(ra, `canh-${c.id}-${String(s / per + 1).padStart(2, '0')}.jpg`);
    await sharp({create: {width: cot * W, height: Math.ceil(grp.length / cot) * H, channels: 3, background: '#000'}}).composite(comps).jpeg({quality: 82}).toFile(ten);
    console.log('bảng', ten, `nhịp ${grp[0].so}–${grp.at(-1).so}`);
  }
}
await browser.close({silent: true});
console.log(loi ? `xong, ${loi} lỗi` : 'xong, không lỗi');
