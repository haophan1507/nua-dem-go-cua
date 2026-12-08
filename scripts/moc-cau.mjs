// node scripts/moc-cau.mjs <mã> [--chuong=1-2] [--giong-tam | --giong-that] [--toc=260]
// Ghi mốc từng câu kể vào public/<mã>/cau.json: [{ch, i, text, start, end}], giây tính từ đầu tập (hoặc đầu chương đầu tiên được chọn).
// Cảnh hoạt hình neo vào câu bằng mấy chữ đầu câu (src/tap/<mã>/canh.ts), nên đổi giọng chỉ cần chạy lại lệnh này.
//   mặc định     ước theo số chữ: WORDS_PER_MIN (normalize-vi.mjs) cộng khoảng nghỉ (chạy được mọi máy)
//   --giong-tam  đọc từng câu bằng giọng macOS "Linh" (say), ghép thành public/<mã>/giong-tam.wav, lấy mốc thật của giọng tạm
//   --giong-that chương có audio/chNN.mp3 (gen-voice) thì dùng giọng thật, tăng tempo theo episode.json, dò khoảng lặng
//                (ffmpeg silencedetect) rồi khớp với ranh giới câu; chương chưa có thì đọc bằng giọng tạm. Ghi public/<mã>/giong.wav.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {WORDS_PER_MIN} from './normalize-vi.mjs';

const run = promisify(execFile);
const args = process.argv.slice(2);
const ma = args.find((a) => !a.startsWith('--'));
const opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
if (!ma) { console.error('Cách dùng: node scripts/moc-cau.mjs <mã> [--chuong=1-2] [--giong-tam] [--toc=260]'); process.exit(1); }

const goc = fs.readdirSync('episodes', {recursive: true}).find((p) => path.basename(p).startsWith(ma + '-') && fs.existsSync(path.join('episodes', p, 'script')));
if (!goc) { console.error(`Không tìm thấy tập ${ma} trong episodes/`); process.exit(1); }
const dir = path.join('episodes', goc, 'script');
let chuong = fs.readdirSync(dir).map((f) => f.match(/^ch(\d+)\.tts\.txt$/)).filter(Boolean).map((m) => Number(m[1])).sort((a, b) => a - b);
if (opt.chuong) { const [a, b = a] = opt.chuong.split('-').map(Number); chuong = chuong.filter((c) => c >= a && c <= b); }

// Khoảng nghỉ sau câu, sau đoạn, sau chương (giây). Giọng thật khác, mốc chỉ dùng để dựng thử.
const NGHI = {cau: 0.3, doan: 0.7, chuong: 1.6};
const cau = [];
for (const ch of chuong) {
  const doan = fs.readFileSync(path.join(dir, `ch${String(ch).padStart(2, '0')}.tts.txt`), 'utf8').split(/\n\s*\n/).map((d) => d.replace(/\s+/g, ' ').trim()).filter(Boolean);
  let i = 0;
  doan.forEach((d, k) => {
    const cs = d.match(/[^.!?…]+[.!?…]+["”']?|[^.!?…]+$/g).map((c) => c.trim()).filter(Boolean);
    cs.forEach((text, j) => cau.push({ch, i: i++, text, nghi: j < cs.length - 1 ? NGHI.cau : k < doan.length - 1 ? NGHI.doan : NGHI.chuong}));
  });
}

const out = path.join('public', ma);
fs.mkdirSync(out, {recursive: true});
const RATE = 24000;
if ('giong-that' in opt) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'moc-cau-'));
  const ep = JSON.parse(fs.readFileSync(path.join('episodes', goc, 'episode.json'), 'utf8'));
  const tempo = Number(ep.voice?.tempo ?? 1);
  const phan = [];
  let t = 0;
  for (const ch of chuong) {
    const cs = cau.filter((c) => c.ch === ch);
    const mp3 = path.join('episodes', goc, 'audio', `ch${String(ch).padStart(2, '0')}.mp3`);
    if (!fs.existsSync(mp3)) {
      console.log(`chương ${ch}: chưa có giọng thật, đọc giọng tạm`);
      await Promise.all(cs.map(async (c, k) => {
        const f = path.join(tmp, `t${ch}-${k}.wav`);
        await run('say', ['-v', 'Linh', '-r', opt.toc ?? '260', '-o', f, `--data-format=LEI16@${RATE}`, c.text]);
        c.pcm = docWav(f);
      }));
      for (const c of cs) { c.start = +t.toFixed(3); t += c.pcm.length / 2 / RATE; c.end = +t.toFixed(3); phan.push(c.pcm, im(c.nghi)); t += c.nghi; delete c.pcm; }
      continue;
    }
    const f = path.join(tmp, `ch${ch}.wav`);
    await run('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-af', `atempo=${tempo}`, '-ar', String(RATE), '-ac', '1', '-c:a', 'pcm_s16le', f]);
    const pcm = docWav(f), dai = pcm.length / 2 / RATE;
    const {stderr} = await run('ffmpeg', ['-i', f, '-af', 'silencedetect=noise=-35dB:d=0.15', '-f', 'null', '-'], {maxBuffer: 1 << 26});
    const lang = [];
    for (const m of stderr.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)) lang.push({a: +m[1], b: +m[2]});
    const dau = lang.length && lang[0].a < 0.05 ? lang.shift().b : 0;
    const cuoi = lang.length && lang.at(-1).b > dai - 0.05 ? lang.pop().a : dai;
    const ranh = khopCau(cs, lang, dau, cuoi);
    cs.forEach((c, k) => {
      c.start = +(t + (k === 0 ? dau : ranh[k - 1].b)).toFixed(3);
      c.end = +(t + (k === cs.length - 1 ? cuoi : ranh[k].a)).toFixed(3);
    });
    const lech = cs.map((c) => (c.end - c.start) / c.text.length);
    const tb = lech.reduce((x, y) => x + y, 0) / lech.length;
    const nghi = cs.filter((c, k) => lech[k] > tb * 1.8 || lech[k] < tb * 0.5).length;
    console.log(`chương ${ch}: giọng thật ${(dai / 60).toFixed(2)} phút sau tempo ${tempo}, ${cs.length} câu, ${lang.length} khoảng lặng, ${nghi} câu tốc độ bất thường`);
    phan.push(pcm, im(NGHI.chuong)); t += dai + NGHI.chuong;
  }
  ghiWav(path.join(out, 'giong.wav'), Buffer.concat(phan));
  fs.rmSync(tmp, {recursive: true, force: true});
  console.log(`đã ghi ${out}/giong.wav (${(t / 60).toFixed(1)} phút)`);
} else if ('giong-tam' in opt) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'moc-cau-'));
  const toc = opt.toc ?? '260';
  let xong = 0;
  const lam = async (c, k) => {
    const f = path.join(tmp, `${k}.wav`);
    await run('say', ['-v', 'Linh', '-r', toc, '-o', f, `--data-format=LEI16@${RATE}`, c.text]);
    const buf = fs.readFileSync(f);
    const d = buf.indexOf('data');
    c.pcm = buf.subarray(d + 8, d + 8 + buf.readUInt32LE(d + 4));
    if (++xong % 20 === 0) console.log(`  ${xong}/${cau.length} câu`);
  };
  const hang = cau.map((c, k) => [c, k]);
  await Promise.all(Array.from({length: 8}, async () => { while (hang.length) await lam(...hang.shift()); }));
  const phan = [];
  let t = 0;
  for (const c of cau) {
    c.start = +t.toFixed(3); t += c.pcm.length / 2 / RATE; c.end = +t.toFixed(3);
    phan.push(c.pcm, Buffer.alloc(Math.round(c.nghi * RATE) * 2)); t += c.nghi; delete c.pcm;
  }
  const data = Buffer.concat(phan), h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(RATE, 24); h.writeUInt32LE(RATE * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40);
  fs.writeFileSync(path.join(out, 'giong-tam.wav'), Buffer.concat([h, data]));
  fs.rmSync(tmp, {recursive: true, force: true});
  console.log(`đã ghi ${out}/giong-tam.wav (${(t / 60).toFixed(1)} phút)`);
} else {
  let t = 0;
  for (const c of cau) { c.start = +t.toFixed(3); t += (c.text.split(/\s+/).length / WORDS_PER_MIN) * 60; c.end = +t.toFixed(3); t += c.nghi; }
  console.log(`ước theo ${WORDS_PER_MIN} chữ/phút: ${(t / 60).toFixed(1)} phút`);
}
function docWav(f) { const buf = fs.readFileSync(f); const d = buf.indexOf('data'); return buf.subarray(d + 8, d + 8 + buf.readUInt32LE(d + 4)); }
function im(giay) { return Buffer.alloc(Math.round(giay * RATE) * 2); }
function ghiWav(f, data) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(RATE, 24); h.writeUInt32LE(RATE * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40);
  fs.writeFileSync(f, Buffer.concat([h, data]));
}
// Chọn n-1 khoảng lặng làm ranh giới câu (quy hoạch động): độ dài mỗi câu gần với số chữ chia tốc độ trung bình,
// khoảng lặng dài được ưu tiên, nhất là ở chỗ hết đoạn.
function khopCau(cs, lang, dau, cuoi) {
  const n = cs.length, m = lang.length;
  if (n < 2) return [];
  if (m < n - 1) throw new Error(`chỉ có ${m} khoảng lặng cho ${n} câu`);
  const tong = cs.reduce((x, c) => x + c.text.length, 0);
  const tocDo = (cuoi - dau - lang.reduce((x, l) => x + (l.b - l.a), 0) * (n - 1) / m) / tong; // giây/chữ, ước
  const chiPhi = (c, tu, den) => { const kv = c.text.length * tocDo; return 4 * Math.log(Math.max(den - tu, 0.05) / kv) ** 2; };
  const thuong = (k, j) => { const d = lang[j].b - lang[j].a; return -(cs[k].nghi >= NGHI.doan ? 2.5 : 1.5) * Math.log(d / 0.15); };
  // f[k][j]: ranh giới thứ k (sau câu k) đặt ở khoảng lặng j
  const f = Array.from({length: n - 1}, () => new Float64Array(m).fill(Infinity));
  const tr = Array.from({length: n - 1}, () => new Int32Array(m).fill(-1));
  for (let j = 0; j < m; j++) f[0][j] = chiPhi(cs[0], dau, lang[j].a) + thuong(0, j);
  for (let k = 1; k < n - 1; k++) for (let j = k; j < m; j++) {
    let tot = Infinity, chon = -1;
    for (let i = k - 1; i < j; i++) { if (f[k - 1][i] === Infinity) continue; const v = f[k - 1][i] + chiPhi(cs[k], lang[i].b, lang[j].a); if (v < tot) { tot = v; chon = i; } }
    if (chon >= 0) { f[k][j] = tot + thuong(k, j); tr[k][j] = chon; }
  }
  let tot = Infinity, j = -1;
  for (let i = n - 2; i < m; i++) { const v = f[n - 2][i] + chiPhi(cs[n - 1], lang[i].b, cuoi); if (v < tot) { tot = v; j = i; } }
  const ra = [];
  for (let k = n - 2; k >= 0; k--) { ra.unshift(lang[j]); j = tr[k][j]; }
  return ra;
}
const ra = cau.map(({ch, i, text, start, end}) => ({ch, i, text, start, end}));
fs.writeFileSync(path.join(out, 'cau.json'), JSON.stringify(ra, null, 0).replace(/},{/g, '},\n{'));
console.log(`đã ghi ${out}/cau.json: ${ra.length} câu, chương ${chuong.join(', ')}`);
