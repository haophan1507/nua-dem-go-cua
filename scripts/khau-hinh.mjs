// node scripts/khau-hinh.mjs <mã> [--chuong=1-3] [--chi]
// Miệng nhân vật khớp tiếng: đọc giọng sạch public/<mã>/giong.wav và chữ trong cau.json, ghi public/<mã>/khau.json (mieng-noi.tsx đọc).
// Chữ quyết định HÌNH miệng (a há to, o tròn, u chúm, i ê hé ngang). Âm thanh quyết định LÚC NÀO và HÁ BAO NHIÊU:
// độ to (RMS) → độ há; tỉ lệ dải 1,6–3,5 kHz so với 250–1000 Hz → bè hay chúm; F0 → đầu, mày.
// Mỗi hình giữ một, hai âm tiết, ít nhất GIU khung. Cụm dẫn lời ("tôi đáp", "ông hỏi") thì không mở miệng.
// Chạy lại sau mỗi lần moc-cau --giong-that. --chuong chỉ làm lại chương đó, giữ chương khác. --chi in từng cụm.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const args = process.argv.slice(2), ma = args.find((a) => !a.startsWith('--'));
const opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => { const [k, v = ''] = a.slice(2).split('='); return [k, v]; }));
if (!ma) { console.error('Cách dùng: node scripts/khau-hinh.mjs <mã> [--chuong=1-3] [--chi]'); process.exit(1); }
const FPS = 30, SR = 24000, BUOC = SR / 200, GIU = 5; // BUOC: 5 ms
const TAT = JSON.parse(fs.readFileSync(`public/${ma}/cau.json`, 'utf8')), FILE = `public/${ma}/khau.json`;
const DAN_LOI = /^(ông|cậu|tôi|cô|bà|hắn|anh|chị|[A-ZĐ]\S+|một cô)( \S+){0,2} (nói|hỏi|đáp|bảo|kêu|gọi|trêu|mắng|quát|nhắc lại|thều thào|thì thầm)( (thêm|lại|khẽ|với)){0,2}$|^(tôi đếm|giọng \S+( \S+)?|chậm rãi)$/i;

const lamChuong = (ch) => {
const cau = TAT.filter((c) => c.ch === ch), T0 = Math.max(0, cau[0].start - 0.3), T1 = cau.at(-1).end + 0.3;
const raw = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(T0), '-t', String(T1 - T0), '-i', `public/${ma}/giong.wav`, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], {maxBuffer: 1 << 28});
const x = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));

// ---- phổ mỗi 5 ms, cửa sổ 1024 mẫu
const N = 1024, cua = Float64Array.from({length: N}, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N));
const fft = (re, im) => {
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let l = 2; l <= N; l <<= 1) { const a = (-2 * Math.PI) / l; for (let i = 0; i < N; i += l) for (let k = 0; k < l / 2; k++) { const c = Math.cos(a * k), s = Math.sin(a * k), p = i + k, q = p + l / 2; const r = re[q] * c - im[q] * s, m = re[q] * s + im[q] * c; re[q] = re[p] - r; im[q] = im[p] - m; re[p] += r; im[p] += m; } }
};
const K = Math.floor(x.length / BUOC), rms = [], be = [], f0 = [], flux = [];
const dai = (P, a, b) => { let s = 0; for (let k = Math.round((a * N) / SR); k < (b * N) / SR; k++) s += P[k]; return s; };
let truoc = null;
for (let n = 0; n < K; n++) {
  const c = n * BUOC, re = new Float64Array(N), im = new Float64Array(N); let e = 0, ne = 0;
  for (let i = 0; i < N; i++) re[i] = (x[c + i - N / 2] ?? 0) * cua[i];
  for (let i = -240; i < 240; i++) { const v = x[c + i] ?? 0; e += v * v; ne++; }
  fft(re, im); const P = re.map((r, i) => r * r + im[i] * im[i]);
  rms.push(10 * Math.log10(e / ne + 1e-9));
  be.push(10 * Math.log10((dai(P, 1600, 3500) + 1e-6) / (dai(P, 250, 1000) + 1e-6)));
  const L = []; for (let b = 200; b < 8000; b *= 1.25) L.push(Math.log10(dai(P, b, b * 1.25) + 1e-5));
  flux.push(truoc ? Math.hypot(...L.map((v, i) => v - truoc[i])) : 0); truoc = L;
  let best = 0, lag = 0; // F0 bằng tự tương quan, 75–350 Hz
  if (n % 2 === 0 && rms[n] > -38) { let e0 = 1e-9; for (let i = -400; i < 400; i++) e0 += (x[c + i] ?? 0) ** 2; for (let l = 68; l < 320; l++) { let s = 0; for (let i = -400; i < 400 - l; i += 2) s += (x[c + i] ?? 0) * (x[c + i + l] ?? 0); s = (2 * s) / e0; if (s > best) { best = s; lag = l; } } }
  f0.push(n % 2 ? f0[n - 1] : best > 0.35 ? SR / lag : 0);
}
const pct = (a, p) => [...a].sort((u, v) => u - v)[Math.floor(p * (a.length - 1))];
const tiengNoi = rms.map((r) => r > -38), beNoi = be.filter((_, i) => rms[i] > -30), beLo = pct(beNoi, 0.12), beHi = pct(beNoi, 0.88), f0m = pct(f0.filter(Boolean), 0.5);

// ---- cụm: tách ở dấu câu, khớp với các quãng nghỉ dài nhất trong câu
const lang = []; for (let i = 0, a = -1; i <= K; i++) { if (i < K && !tiengNoi[i]) { if (a < 0) a = i; } else if (a >= 0) { lang.push([a, i]); a = -1; } }
const cum = [];
for (const c of cau) {
  const ph = c.text.split(/[,.:;?!]+/).map((s) => s.trim()).filter(Boolean);
  let a = Math.max(0, Math.round((c.start - T0) * 200) - 10), b = Math.min(K, Math.round((c.end - T0) * 200) + 10);
  while (a < b && !tiengNoi[a]) a++; while (b > a && !tiengNoi[b - 1]) b--;
  const cat = lang.filter(([u, v]) => u > a && v < b).sort((p, q) => q[1] - q[0] - (p[1] - p[0])).slice(0, ph.length - 1).sort((p, q) => p[0] - q[0]);
  if (cat.length < ph.length - 1) console.log('thiếu quãng nghỉ, chia không chắc:', c.text);
  let u = a; ph.forEach((s, i) => { const v = cat[i] ? cat[i][0] : b; cum.push({text: s, a: u, b: v, im: ph.length > 1 && DAN_LOI.test(s)}); if (cat[i]) u = cat[i][1]; });
}

// ---- tách âm tiết tiếng Việt
const boDau = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC');
const NA = { // [há 0..1, bè -1..1]
  a: [1, 0.1], ă: [0.85, 0.15], â: [0.5, 0], e: [0.75, 0.55], ê: [0.5, 0.75], i: [0.28, 1], y: [0.28, 1], o: [0.75, -0.55], ô: [0.55, -0.85], ơ: [0.5, -0.05], u: [0.28, -1], ư: [0.25, 0.3],
};
const tach = (tu) => {
  let s = boDau(tu), dau = '';
  for (const o of ['ngh', 'ng', 'gh', 'gi', 'qu', 'nh', 'kh', 'ch', 'th', 'tr', 'ph']) if (s.startsWith(o) && s.length > o.length) { dau = o; break; }
  if (!dau && !NA[s[0]]) dau = s[0];
  s = s.slice(dau.length); let cuoi = '';
  for (const o of ['ng', 'nh', 'ch', 'm', 'p', 'n', 't', 'c']) if (s.endsWith(o)) { cuoi = o; break; }
  const van = [...s.slice(0, s.length - cuoi.length)]; if (dau === 'qu') van.unshift('u');
  return {tu, dau, van, cuoi, tac: ['p', 't', 'c', 'ch'].includes(cuoi)};
};
// ---- chia cụm ra âm tiết: quy hoạch động, ranh giới rơi vào chỗ tiếng nhỏ hoặc phổ đổi mạnh
const amTiet = [];
for (const c of cum) {
  const w = c.text.split(/\s+/).map(tach), n = w.length, L = c.b - c.a;
  const tr = w.map((q, i) => (q.tac ? 0.85 : 1) * (q.van.length > 1 ? 1.1 : 1) * (i === n - 1 ? 1.3 : 1)), tong = tr.reduce((p, q) => p + q, 0);
  const to = Math.max(...rms.slice(c.a, c.b)), fmax = pct(flux.slice(c.a, c.b), 0.95) || 1;
  const gia = (t) => 1.1 * Math.max(0, (rms[t] - (to - 24)) / 24) - 0.9 * Math.min(1, flux[t] / fmax);
  const best = Array.from({length: n + 1}, () => new Map()); best[0].set(0, [0, -1]);
  for (let i = 0; i < n; i++) { const mong = (tr[i] / tong) * L; for (const [u, [g]] of best[i]) for (let d = Math.max(8, Math.round(mong * 0.45)); d <= mong * 2; d++) {
    const v = u + d; if (v > L || (i === n - 1 && v !== L)) continue; const cost = g + 2.2 * Math.log(d / mong) ** 2 + (i < n - 1 ? gia(c.a + v) : 0); const cu = best[i + 1].get(v); if (!cu || cost < cu[0]) best[i + 1].set(v, [cost, u]); } }
  let v = L; const cat = [L]; if (!best[n].has(L)) { console.log('chia đều:', c.text); w.forEach((q, i) => amTiet.push({...q, im: c.im, a: c.a + Math.round((L * i) / n), b: c.a + Math.round((L * (i + 1)) / n), to})); continue; } for (let i = n; i > 0; i--) { v = best[i].get(v)[1]; cat.unshift(v); }
  w.forEach((q, i) => amTiet.push({...q, im: c.im, a: c.a + cat[i], b: c.a + cat[i + 1], to}));
}
// ---- từng khung hình: âm tiết nào, há bao nhiêu
const F = Math.ceil((T1 - T0) * FPS), F0 = Math.round(T0 * FPS), khung = Array(F).fill(null), DAN = 0.03; // miệng đi trước tiếng 30 ms
const lay = (d, t) => d[Math.max(0, Math.min(K - 1, Math.round(t * 200)))];
for (let f = 0; f < F; f++) {
  const t = (f + F0) / FPS - T0 + DAN, n = t * 200, i = amTiet.findIndex((s) => n >= s.a && n < s.b), q = amTiet[i];
  if (!q || q.im) continue;
  const v = q.van.filter((c) => NA[c]); if (!v.length) v.push('ơ');
  const kv = Math.max(0, Math.min(0.999, ((n - q.a) / (q.b - q.a) - 0.14) / 0.7)), [ha, bn] = NA[v[Math.floor(kv * v.length)]];
  const am = Math.max(0, Math.min(1, (lay(rms, t) - (q.to - 22)) / 18)); // độ to so với cụm
  const doBe = Math.max(-1, Math.min(1, ((lay(be, t) - beLo) / (beHi - beLo)) * 2 - 1)), p = lay(f0, t);
  khung[f] = {i, mo: Math.min(1, ha * (0.45 + 0.6 * am)), ngang: 0.75 * bn + 0.25 * doBe, am, cao: p ? Math.max(-1, Math.min(1, Math.log2(p / f0m) * 2)) : 0};
}
// ---- gộp thành nhịp miệng
const ra = [];
for (let a = 0; a < F; a++) {
  if (!khung[a]) continue;
  let b = a; while (b < F && khung[b]) b++;
  const moc = [a]; for (let f = a + 1; f < b; f++) if (khung[f].i !== khung[f - 1].i && f - moc.at(-1) >= GIU && b - f >= GIU - 1) moc.push(f);
  let truoc = null;
  moc.forEach((u, j) => {
    const v = moc[j + 1] ?? b, ds = khung.slice(u, v), q = ds.reduce((s, y) => (y.mo > s.mo ? y : s));
    const h = q.ngang < -0.3 ? (q.mo > 0.4 ? 'O' : 'U') : q.mo > 0.6 ? 'A' : 'I', nho = truoc?.h === h && !truoc.nho ? 1 : 0;
    ra.push([u + F0, v + F0, h, nho, +Math.max(...ds.map((s) => s.am)).toFixed(2), +(ds.reduce((s, y) => s + y.cao, 0) / ds.length).toFixed(2)]);
    truoc = {h, nho};
  });
  a = b;
}
const giay = khung.filter(Boolean).length / FPS;
console.log(`chương ${ch}: ${amTiet.length} âm tiết, ${ra.length} hình miệng, ${(ra.length / giay).toFixed(1)} hình mỗi giây nói`);
if ('chi' in opt) console.log(cum.map((c) => `  ${(c.a / 200 + T0).toFixed(2)}–${(c.b / 200 + T0).toFixed(2)} ${c.im ? '[im] ' : ''}${c.text}`).join('\n'));
return {ra, tu: F0, den: F0 + F};
};

const [c0, c1 = c0] = (opt.chuong ?? '').split('-').map(Number), dsCh = [...new Set(TAT.map((c) => c.ch))].filter((c) => !opt.chuong || (c >= c0 && c <= c1));
let kq = opt.chuong && fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : [];
for (const ch of dsCh) { const {ra, tu, den} = lamChuong(ch); kq = [...kq.filter((n) => n[1] <= tu || n[0] >= den), ...ra]; }
kq.sort((p, q) => p[0] - q[0]);
for (let i = 1; i < kq.length; i++) if (kq[i][0] < kq[i - 1][1]) throw new Error(`nhịp miệng chồng nhau ở khung ${kq[i][0]}`);
fs.writeFileSync(FILE, JSON.stringify(kq));
