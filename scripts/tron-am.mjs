// node scripts/tron-am.mjs <mã> [--giong=<file trong public/>] [--do] [--liet-ke]
// Trộn hiệu ứng vào giọng kể, ghi public/<mã>/tron.wav (48 kHz stereo). render-canh dùng file này trước giong.wav.
// Nguồn:
//   giọng      public/<mã>/giong.wav (moc-cau --giong-that), không có thì giong-tam.wav
//   mốc câu    public/<mã>/cau.json (moc-cau)
//   hiệu ứng   public/sfx/<tên>/<tên>.mp3 (đã chuẩn hóa mức âm, xem sfx.md của tập)
//   khai báo   episodes/<thể-loại>/<tập>/sfx-moc.json:
//     {
//       "giongDb": 0,                                   // chỉnh cả giọng kể
//       "giongTram": 90,                                // cắt trầm giọng kể dưới chừng ấy Hz (giọng nam trầm làm rung loa nhỏ)
//       "tatGiong": [{"tu": "Cộc", "den": "Hắn quay"}],  // tắt lời kể từ đầu câu tu tới đầu câu den (để tiếng thật thay chữ tượng thanh)
//       "moc": {"ho-khan": {"db": -2, "lech": 0.1}},    // chỉnh mốc [tên] viết trong kịch bản (mặc định phát ở đầu mốc, 0 dB)
//       "cues": [
//         {"am": "gio-rit-cua-so", "tu": "Giữa kho là", "den": "Sáng hôm sau", "db": -2, "vao": 2, "ra": 3},  // nền: lặp tới "den"
//         {"am": "giat-minh", "tu": "Tôi quay lại.", "lech": -0.2, "dai": 3, "db": -3}                       // nhấn: phát một lần
//       ]
//     }
//     tu, den: neo câu như trong cảnh (mấy chữ đầu câu, "#2" cho lần thứ hai, "[tên]" cho mốc hiệu ứng);
//       "ch": số chương để tìm neo từ đầu chương đó; "cuoi": true thì tính từ lúc câu "tu" kết thúc.
//     db: cộng vào mức đã chuẩn hóa. lech: giây cộng thêm. dai: cắt tiếng nhấn sau chừng ấy giây (có fade).
//     bo: bỏ chừng ấy giây đầu file tiếng nhấn (lấy đoạn giữa file). vao, ra: giây fade của tiếng nền (mặc định 1,5 và 2). file: đường dẫn trong public/ nếu khác mặc định.
//     giam: [giây, dB]: tiếng nhấn giữ đủ to trong chừng ấy giây đầu rồi hạ dần thêm chừng ấy dB (tiếng kéo dài nằm dưới lời kể).
//     tram, cao: nền lọc bỏ dưới/trên chừng ấy Hz (mặc định 150 và 9000). toiDa: nền chạy tối đa chừng ấy giây rồi nhỏ dần tắt (mặc định 100).
//     Cấp tập: nenDb (mặc định -6) hạ mọi tiếng nền, nenTram đổi mức lọc trầm, nenToiDa đổi mức tối đa.
//     nhanTran: trần đỉnh (dB) của từng tiếng nhấn trước khi trộn, để tiếng to không làm giọng tụt theo (mặc định không chặn).
//     nhanDb (mặc định -6) hạ mọi tiếng nhấn; nhuongGiong (mặc định bật) cho tiếng nhấn nhỏ thêm khi chồng lên lời kể.
// Tiếng nền bị nén xuống khi có tiếng nhấn (sidechain); cả bài nâng hạ đều rồi qua limiter, đưa về -14 LUFS, đỉnh -1,5 dBTP (edit-yeu-cau.md).
// --do: đo độ lớn (LUFS) bản trộn. --liet-ke: chỉ in danh sách hiệu ứng và thời điểm, không trộn.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const args = process.argv.slice(2);
const ma = args.find((a) => !a.startsWith('--'));
const opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => { const [k, ...v] = a.slice(2).split('='); return [k, v.join('=') || true]; }));
if (!ma) { console.error('Cách dùng: node scripts/tron-am.mjs <mã> [--giong=ld001/giong.wav] [--do] [--liet-ke]'); process.exit(1); }

const goc = fs.readdirSync('episodes', {recursive: true}).find((p) => path.basename(p).startsWith(ma + '-') && fs.existsSync(path.join('episodes', p, 'script')));
if (!goc) { console.error(`Không tìm thấy tập ${ma} trong episodes/`); process.exit(1); }
const giong = opt.giong ?? (fs.existsSync(path.join('public', ma, 'giong.wav')) ? `${ma}/giong.wav` : `${ma}/giong-tam.wav`);
if (!fs.existsSync(path.join('public', giong))) { console.error(`Không có public/${giong}: chạy node scripts/moc-cau.mjs ${ma} --giong-that`); process.exit(1); }
const cau = JSON.parse(fs.readFileSync(path.join('public', ma, 'cau.json'), 'utf8'));
const fKhai = path.join('episodes', goc, 'sfx-moc.json');
const khai = fs.existsSync(fKhai) ? JSON.parse(fs.readFileSync(fKhai, 'utf8')) : {};

// Neo câu: giống src/hoat-hinh/cau.ts (so mấy chữ đầu, bỏ dấu câu, không phân biệt hoa thường)
const chuan = (s) => s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
const timCau = (neo, tu = 0) => {
  const [chu, lan = '1'] = neo.split('#');
  const c = chuan(chu);
  let gap = 0;
  for (let k = tu; k < cau.length; k++) if (chuan(cau[k].text).startsWith(c) && ++gap === Number(lan)) return k;
  throw new Error(`sfx-moc.json: không tìm thấy câu bắt đầu bằng "${neo}"${tu ? ` (từ câu số ${tu})` : ''}`);
};
const dauChuong = (ch) => { const k = cau.findIndex((c) => c.ch === ch); if (k < 0) throw new Error(`cau.json không có chương ${ch}`); return k; };

// Mốc [tên] trong kịch bản: tự thành tiếng nhấn
const ds = [];
const dem = {};
for (const [k, c] of cau.entries()) {
  const m = c.text.match(/^\[([a-z0-9-]+)\]$/);
  if (!m) continue;
  dem[m[1]] = (dem[m[1]] ?? 0) + 1;
  const chinh = khai.moc?.[m[1]] ?? {};
  ds.push({am: m[1], ...chinh, t: c.start + (chinh.lech ?? 0), tu: `[${m[1]}]${dem[m[1]] > 1 ? '#' + dem[m[1]] : ''}`, k});
}
for (const q of khai.cues ?? []) {
  const tu0 = q.ch ? dauChuong(q.ch) : 0;
  const k = timCau(q.tu, tu0);
  const t = (q.cuoi ? cau[k].end : cau[k].start) + (q.lech ?? 0);
  const het = q.den ? cau[timCau(q.den, k)].start + (q.denLech ?? 0) : null;
  ds.push({...q, t, het, k});
}
ds.sort((a, b) => a.t - b.t);

const fileAm = (q) => path.join('public', q.file ?? path.join('sfx', q.am, `${q.am}.mp3`));
const thieu = [...new Set(ds.filter((q) => !fs.existsSync(fileAm(q))).map(fileAm))];
if (thieu.length) { console.error(`Thiếu file hiệu ứng:\n  ${thieu.join('\n  ')}`); process.exit(1); }

const gio = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
for (const q of ds) console.log(`${gio(q.t).padStart(7)}${q.het != null ? `–${gio(q.het)}` : ''.padEnd(8)}  ch${cau[q.k].ch}  ${q.het != null ? 'nền ' : 'nhấn'}  ${q.am}${q.db ? ` ${q.db > 0 ? '+' : ''}${q.db} dB` : ''}  «${cau[q.k].text.slice(0, 40)}»`);
console.log(`${ds.length} hiệu ứng: ${ds.filter((q) => q.het == null).length} nhấn, ${ds.filter((q) => q.het != null).length} nền`);
if (opt['liet-ke']) process.exit(0);

// Khoảng tắt lời kể
const tat = (khai.tatGiong ?? []).map((q) => {
  const a = timCau(q.tu, q.ch ? dauChuong(q.ch) : 0), b = timCau(q.den, a);
  return `,volume=0:enable='between(t,${(cau[a].start - 0.08).toFixed(3)},${(cau[b].start - 0.08).toFixed(3)})'`;
}).join('');
const catTram = khai.giongTram ? `,highpass=f=${khai.giongTram},highpass=f=${khai.giongTram}` : '';

// Dựng filter ffmpeg
const vao = ['-i', path.join('public', giong)];
const loc = ['[0:a]aresample=48000,aformat=channel_layouts=stereo' + catTram + tat + (khai.giongDb ? `,volume=${khai.giongDb}dB` : '') + '[giong]'];
const nen = [], nhan = [];
ds.forEach((q, i) => {
  const n = i + 1, t = Math.max(0, q.t), ms = Math.round(t * 1000);
  const chuoi = ['aresample=48000', 'aformat=channel_layouts=stereo'];
  if (q.het != null) {
    // nền dựng không khí rồi lui: quá toiDa giây (mặc định 100) thì nhỏ dần và tắt, khỏi mệt tai
    const toiDa = q.toiDa ?? khai.nenToiDa ?? 100, dai = Math.max(0.5, Math.min(q.het - t, toiDa));
    const fi = q.vao ?? 1.5, fo = q.het - t > toiDa ? Math.max(q.ra ?? 2, 6) : Math.min(q.ra ?? 2, dai / 2);
    vao.push('-stream_loop', '-1', '-i', fileAm(q));
    chuoi.push(`atrim=0:${dai.toFixed(3)}`, 'asetpts=PTS-STARTPTS', `afade=t=in:d=${Math.min(fi, dai / 2)}`, `afade=t=out:st=${(dai - fo).toFixed(3)}:d=${fo}`);
    // nền: bỏ dải trầm (ù, đục, đè giọng) và dải chói, hạ chung theo nenDb
    chuoi.push(`highpass=f=${q.tram ?? khai.nenTram ?? 150}:poles=2`, `lowpass=f=${q.cao ?? 9000}`, `volume=${khai.nenDb ?? -6}dB`);
    nen.push(`[a${n}]`);
  } else {
    vao.push('-i', fileAm(q));
    if (q.bo) chuoi.push(`atrim=start=${q.bo}`, 'asetpts=PTS-STARTPTS');
    if (q.dai) chuoi.push(`atrim=0:${q.dai}`, 'asetpts=PTS-STARTPTS', `afade=t=out:st=${Math.max(0, q.dai - 0.4)}:d=0.4`);
    nhan.push(`[a${n}]`);
  }
  if (q.db) chuoi.push(`volume=${q.db}dB`);
  if (q.het == null) {
    if (khai.nhanTran != null) chuoi.push(`alimiter=limit=${(10 ** ((khai.nhanTran - (khai.nhanDb ?? -6)) / 20)).toFixed(4)}:level=false:attack=2:release=60`);
    if (q.giam) chuoi.push(`volume='pow(10,${q.giam[1]}/20*clip(t-${q.giam[0]},0,1))':eval=frame`);
  }
  chuoi.push(`adelay=${ms}:all=1`);
  loc.push(`[${n}:a]${chuoi.join(',')}[a${n}]`);
});
const bus = (ten, ds) => ds.length === 1 ? loc.push(`${ds[0]}anull[${ten}]`) : loc.push(`${ds.join('')}amix=inputs=${ds.length}:normalize=0:duration=longest[${ten}]`);
const tron = ['[giong]'];
if (nhan.length) {
  // tiếng nhấn: hạ chung theo nhanDb (mặc định -6, tức thấp hơn giọng khoảng 8–10 dB), rồi nhường lời kể:
  // giọng làm khóa nén, đang có chữ thì tiếng nhấn nhỏ thêm khoảng 8 dB, khoảng nghỉ thì hồi lại sau chừng 0,25 giây.
  // Tắt nhường: "nhuongGiong": false trong sfx-moc.json.
  bus('nhanGoc', nhan);
  loc.push(`[nhanGoc]volume=${khai.nhanDb ?? -6}dB[nhanH]`);
  if (khai.nhuongGiong !== false) {
    loc[0] = loc[0].replace(/\[giong\]$/, '[giongV]');
    loc.push('[giongV]asplit=2[giong][giongK]', '[nhanH][giongK]sidechaincompress=threshold=0.03:ratio=3:attack=10:release=250:knee=4[nhan]');
  } else loc.push('[nhanH]anull[nhan]');
}
if (nen.length) {
  bus('nen0', nen);
  if (nhan.length) { loc.push('[nhan]asplit=2[nhan1][nhanK]', '[nen0][nhanK]sidechaincompress=threshold=0.1:ratio=2:attack=60:release=1500:knee=6[nen]'); tron.push('[nhan1]', '[nen]'); }
  else { loc.push('[nen0]anull[nen]'); tron.push('[nen]'); }
} else if (nhan.length) tron.push('[nhan]');
loc.push(`${tron.join('')}amix=inputs=${tron.length}:normalize=0:duration=first[ra]`);

const ra = path.join('public', ma, 'tron.wav');
const tam = path.join('.tmp', `tron-${ma}.wav`);
fs.mkdirSync('.tmp', {recursive: true});
// trộn ra số thực (không vỡ tiếng khi cộng lớp), đo độ to, rồi nâng hạ đều cả bài về -14 LUFS và chặn đỉnh -1,5 dB
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-stats', ...vao, '-filter_complex', loc.join(';'), '-map', '[ra]', '-c:a', 'pcm_f32le', '-ar', '48000', tam], {stdio: 'inherit'});
if (r.status !== 0) process.exit(r.status ?? 1);
const doLuong = (f, dinh = true) => { // dinh: đo cả đỉnh thật (chậm gấp nhiều lần); chỉ cần độ to thì bỏ
  const d = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', dinh ? 'ebur128=peak=true' : 'ebur128', '-f', 'null', '-'], {encoding: 'utf8', maxBuffer: 1 << 30}).stderr;
  const tom = d.slice(d.lastIndexOf('Summary:'));
  return {I: Number(tom.match(/I:\s+(-?[\d.]+) LUFS/)[1]), TP: Number(tom.match(/Peak:\s+(-?[\d.]+) dBFS/)?.[1])};
};
const truoc = doLuong(tam, false);
const tang = -14 - truoc.I;
const r2 = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', tam, '-af', `volume=${tang.toFixed(2)}dB,alimiter=limit=0.76:level=false:attack=2:release=60`,
  '-c:a', 'pcm_s16le', '-ar', '48000', ra], {stdio: 'inherit'});
if (r2.status !== 0) process.exit(r2.status ?? 1);
fs.rmSync(tam, {force: true});
console.log(`đã ghi ${ra} (bản trộn ${truoc.I} LUFS, nâng ${tang.toFixed(1)} dB)`);
if (opt.do) for (const f of [path.join('public', giong), ra]) { const m = doLuong(f); console.log(`${path.basename(f)}: ${m.I} LUFS, đỉnh thật ${m.TP} dBTP`); }
