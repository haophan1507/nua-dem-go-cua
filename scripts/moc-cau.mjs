// node scripts/moc-cau.mjs <mã> [--chuong=1-2] [--giong-tam] [--toc=260]
// Ghi mốc từng câu kể vào public/<mã>/cau.json: [{ch, i, text, start, end}], giây tính từ đầu tập (hoặc đầu chương đầu tiên được chọn).
// Cảnh hoạt hình neo vào câu bằng mấy chữ đầu câu (src/tap/<mã>/canh.ts), nên đổi giọng chỉ cần chạy lại lệnh này.
//   mặc định     ước theo số chữ: 266 chữ/phút cộng khoảng nghỉ (chạy được mọi máy)
//   --giong-tam  đọc từng câu bằng giọng macOS "Linh" (say), ghép thành public/<mã>/giong-tam.wav, lấy mốc thật của giọng tạm
// Giọng thật (gen-voice) chưa có mốc câu: điểm còn bỏ ngỏ, xem art/ban-giao-hoat-hinh.md.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';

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
if ('giong-tam' in opt) {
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
  for (const c of cau) { c.start = +t.toFixed(3); t += (c.text.split(/\s+/).length / 266) * 60; c.end = +t.toFixed(3); t += c.nghi; }
  console.log(`ước theo 266 chữ/phút: ${(t / 60).toFixed(1)} phút`);
}
const ra = cau.map(({ch, i, text, start, end}) => ({ch, i, text, start, end}));
fs.writeFileSync(path.join(out, 'cau.json'), JSON.stringify(ra, null, 0).replace(/},{/g, '},\n{'));
console.log(`đã ghi ${out}/cau.json: ${ra.length} câu, chương ${chuong.join(', ')}`);
