// Nhân vật nét phẳng vẽ bằng SVG: đầu to, thân ngắn, viền đậm, bộ phận rời cử động mềm.
// Một khung người chung cho cả đoàn (vai.ts); mỗi vai chỉ là bản mô tả tóc, mũ, râu, áo, dáng, da.
// Gốc tọa độ ở giữa hai bàn chân; người lớn chuẩn cao khoảng 430 đơn vị ở s = 1 (vai -222, hông -92, tâm mặt -292).
// Mọi giá trị là hàm của frame.
import React, {useContext} from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease, giatMinh, theoMoc, type Moc} from '../dong';
import {ChanGap, ChanQuy, ChanThang, ChiTietAo, TayAo, doDaiTay, goiVai, laNam, thanPath, tinhHinh, toaDoTay, tuTheTS, type TuThe} from './ao';
import {KhauCtx, MiengNoi, mauKhau} from './mieng-noi';
import {KIEU_MU, KIEU_RAU, KIEU_TOC, Kinh, NepNhan, VIEN} from './toc';
import {DOAN, type VaiPhang} from './vai';
import {BongMat, MatLong, MatTai, Mieng, MoHoiLanh, NuocMat, theoBieuCam, type BieuCam, type ThongSo} from './bieu-cam';
import {ChanMoi, VatAo, VayQuan} from './tu-the';
import {phuThanLop} from './phu-than';
import {PhuDau} from './phu-dau';
import {AnhSangCanh, LocSang, theoNguon, type AnhSang} from './anh-sang';

export type {BieuCam} from './bieu-cam';

const so = (v: number | Moc, frame: number) => (typeof v === 'number' ? v : theoMoc(frame, v));


// ---- Tư thế nằm: cả thân xoay -90 độ quanh gốc (đầu về bên trái màn hình; `lat` thì về bên phải), rồi nâng lên để lưng tựa mặt phẳng ở y.
// Đầu xoay bù lại, còn nghiêng NGHIENG_NAM độ so với phương thẳng đứng, mặt hướng về người xem như nằm gối đầu.
const NGHIENG_NAM = 45;
const nangNam = (g: ReturnType<typeof tinhHinh>) => Math.max(g.hw, 56 * g.w + 17) * (g.dai ? 1.12 : 1) + 3;

// Tọa độ trong hệ thân đứng sang hệ người, bù các biến đổi cả người của tư thế: nằm (xoay -90 rồi nâng), nép (thu hẹp, nghiêng), treo (nhấc lên).
// Chưa tính lật `lat` và tỉ lệ s; sangNguoi và tuNguoi ngược nhau.
const sangNguoi = (g: ReturnType<typeof tinhHinh>, [bx, by]: [number, number]): [number, number] => {
  const ts = tuTheTS(g);
  if (laNam(g.tu)) return sangNam(bx, by, nangNam(g));
  if (ts.xoay) {
    const x = bx * ts.sx, r = (ts.xoay * Math.PI) / 180;
    return [x * Math.cos(r) - by * Math.sin(r), x * Math.sin(r) + by * Math.cos(r)];
  }
  return [bx, by - ts.nhac];
};
const tuNguoi = (g: ReturnType<typeof tinhHinh>, [dx, dy]: [number, number]): [number, number] => {
  const ts = tuTheTS(g);
  if (laNam(g.tu)) return [-dy - nangNam(g), dx];
  if (ts.xoay) {
    const r = (ts.xoay * Math.PI) / 180;
    return [(dx * Math.cos(r) + dy * Math.sin(r)) / ts.sx, -dx * Math.sin(r) + dy * Math.cos(r)];
  }
  return [dx, dy + ts.nhac];
};

type ToaVai = {vai: string | VaiPhang; tu?: TuThe; x: number; y: number; s?: number; lat?: boolean};
const layVai = (vai: string | VaiPhang): VaiPhang => {
  const V = typeof vai === 'string' ? DOAN[vai] : vai;
  if (!V) throw new Error(`NguoiPhang: không có vai "${String(vai)}" trong DOAN`);
  return V;
};
// (x, y) trong hệ thân (đứng) sang hệ thân đã nằm: xoay -90 rồi nâng lên
const sangNam = (x: number, y: number, nang: number): [number, number] => [y, -x - nang];

// Tọa độ màn hình (px, khung 1920x1080) của tâm bàn tay, cùng công thức với lúc vẽ.
// Không tính nhún bước đi, thở và ngả khi chạy (vài px): dùng cho người đứng yên hoặc nằm. ben: 'T' tay trái màn hình, 'P' tay phải.
export const viTriTay = (o: ToaVai, ben: 'T' | 'P', goc: number): [number, number] => {
  const g = tinhHinh(layVai(o.vai), o.tu ?? 'dung'), s = o.s ?? 1;
  const [bx, by] = sangNguoi(g, toaDoTay(g, ben === 'T' ? -1 : 1, goc));
  return [o.x + (o.lat ? -bx : bx) * s, o.y + by * s];
};

// Tọa độ màn hình của gốc vai `ben` và độ dài tay (px): để đặt người kia vừa tầm với (hai người nắm tay)
export const viTriVai = (o: ToaVai, ben: 'T' | 'P'): [number, number] => {
  const g = tinhHinh(layVai(o.vai), o.tu ?? 'dung'), s = o.s ?? 1;
  const [bx, by] = sangNguoi(g, goiVai(g, ben === 'T' ? -1 : 1));
  return [o.x + (o.lat ? -bx : bx) * s, o.y + by * s];
};
export const tamVoi = (o: ToaVai): number => doDaiTay(tinhHinh(layVai(o.vai), o.tu ?? 'dung')) * (o.s ?? 1);

// Góc `goc` để tay `ben` chĩa về điểm `dich` (px màn hình). Độ dài tay cố định nên bàn tay chỉ chạm điểm đó nếu người kia đứng trong tầm với.
export const gocToi = (o: ToaVai, ben: 'T' | 'P', dich: [number, number]): number => {
  const g = tinhHinh(layVai(o.vai), o.tu ?? 'dung'), s = o.s ?? 1, b = ben === 'T' ? -1 : 1;
  let dx = (dich[0] - o.x) / s, dy = (dich[1] - o.y) / s;
  if (o.lat) dx = -dx;
  [dx, dy] = tuNguoi(g, [dx, dy]); // ngược của sangNguoi
  const [sx, sy] = goiVai(g, b);
  const th = (Math.atan2(-(dx - sx), dy - sy) * 180) / Math.PI; // góc xoay của tay
  let goc = -th / b - 4 - tuTheTS(g).dGoc;
  while (goc > 200) goc -= 360;
  while (goc < -160) goc += 360;
  return goc;
};

// Hạt tro xám nhạt bay lên từ vùng chân hồn ma: 10 hạt, mỗi hạt một chu kỳ riêng, mờ dần khi lên cao
const TroMa: React.FC<{k: number; frame: number; seed: string; y0: number}> = ({k, frame, seed, y0}) => (
  <g>
    {Array.from({length: 10}, (_, i) => {
      const r = (n: number) => random(`${seed}-tro-${i}-${n}`);
      const T = 70 + r(1) * 50, t = ((frame + r(2) * T) % T) / T;
      const px = (r(3) - 0.5) * 100 + Math.sin(frame / 22 + r(4) * 6) * 7;
      const py = y0 - 8 - t * (90 + r(5) * 70);
      return <circle key={i} cx={px} cy={py} r={2.5 + r(6) * 3.5 * (1 - 0.4 * t)} fill="#aeb6bd" opacity={Math.sin(Math.PI * t) * 0.75 * k} />;
    })}
  </g>
);

export type DoCam = {T?: React.ReactNode; P?: React.ReactNode; xoayTheoTay?: boolean};

// Sau đầu khi quay lưng: mảng tóc phủ kín mặt, chừa gáy; tóc dài thì phủ xuống lưng. Nam cắt ngắn hở gáy nhiều hơn.
const LungDau: React.FC<{toc: string; dai?: React.ReactNode; nam: boolean}> = ({toc, dai, nam}) => (
  <g>
    {dai}
    <path d={nam ? 'M -103 6 Q -112 -106 0 -110 Q 112 -106 103 6 Q 98 44 72 52 Q 0 70 -72 52 Q -98 44 -103 6 Z' : 'M -106 10 Q -116 -108 0 -112 Q 116 -108 106 10 Q 102 70 66 82 Q 0 98 -66 82 Q -102 70 -106 10 Z'} fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -58 -64 Q -20 -88 26 -84" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.14} />
    <path d="M -34 10 Q -30 40 -22 56 M 4 14 Q 4 44 4 62 M 40 8 Q 36 38 28 56" fill="none" stroke="#000" strokeWidth={4} strokeLinecap="round" opacity={0.25} />
  </g>
);

// Tay gập khuỷu đưa lên má, vẽ đè trên mặt. k: 0 (bàn tay ở chỗ buông) .. 1 (bàn tay áp má)
const TayGap: React.FC<{ben: 1 | -1; k: number; goc: number; vai: VaiPhang; g: ReturnType<typeof tinhHinh>; fx: number; dauTo: number}> = ({ben, k, goc, vai, g, fx, dauTo}) => {
  const [sx, sy] = goiVai(g, ben), [ax, ay] = toaDoTay(g, ben, goc);
  const mx = ben * 60 * dauTo + fx * 0.5, my = g.face + 46 * dauTo;
  // bàn tay đi vòng ra ngoài rồi áp vào má, không xuyên thẳng qua ngực
  const hx = ax + (mx - ax) * k + ben * 46 * Math.sin(Math.PI * k), hy = ay + (my - ay) * k;
  // khuỷu: từ giữa cánh tay buông tới chỗ thấp hơn vai, hơi chìa ra ngoài thân
  const ex = (sx + ax) / 2 + (sx + ben * 36 - (sx + ax) / 2) * k, ey = (sy + ay) / 2 + (sy + 56 - (sy + ay) / 2) * k;
  const tran = vai.ao.kieu === 'aoThunBaLo' || vai.ao.kieu === 'yemDao', ngan = vai.ao.tayNgan;
  const ong = (p: string, w: number, c: string) => <path d={p} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
  const ca = `M ${sx} ${sy} L ${ex} ${ey} L ${hx} ${hy}`, tren = `M ${sx} ${sy} L ${sx + (ex - sx) * 0.8} ${sy + (ey - sy) * 0.8}`;
  return (
    <g>
      {ong(ca, tran || ngan ? 29 : 35, VIEN)}{ong(ca, tran || ngan ? 19 : 25, tran || ngan ? vai.da : vai.ao.mau)}
      {ngan && !tran ? <>{ong(tren, 35, VIEN)}{ong(tren, 25, vai.ao.mau)}</> : null}
      <circle cx={hx} cy={hy} r={12 + 4 * Math.min(1, g.cao)} fill={vai.da} stroke={VIEN} strokeWidth={5} />
    </g>
  );
};

export const NguoiPhang: React.FC<{
  x: number | Moc; y: number; s?: number | Moc; lat?: boolean; seed?: string;
  vai?: string | VaiPhang; // mã vai trong DOAN hoặc một bản mô tả; mặc định Đồng
  tu?: TuThe; // dáng: đứng, ngồi, quỳ, ngồi xổm, nằm ngửa (đầu về trái màn hình, lat thì về phải; y là mặt phẳng nằm); thêm: bet, boGoi, ghe (y là mặt ghế), sap, co, lay, bo, nga, khom, treo (chân cách đất), nep (nghiêng người). Tư thế thêm bỏ qua `cui`
  ma?: number; // 0..1 hồn ma: xám xanh, viền sáng lạnh, mờ, chân tan dần
  lung?: boolean; // quay lưng về phía người xem: không mặt, thấy gáy và tóc sau, lưng áo trơn. tayT vẫn là tay bên trái màn hình, và đó là tay trái thật
  vet?: number | Moc; // 0..1 vết trắng nhẵn từ thái dương trái (bên phải màn hình) vào đuôi lông mày (ld002)
  tron?: number | Moc; // 0..1 mặt trơn (ld002): mắt, mày, mũi, miệng nhạt dần thành mặt da trắng căng bóng, chỗ mũi lõm phồng theo hơi thở
  quay?: number | Moc; // -1..1: mặt xoay sang trái, phải (mắt miệng dời theo)
  bieu?: [number, BieuCam][];
  nhin?: number | Moc; nhinY?: number | Moc; // con ngươi lệch -1..1
  tayT?: number | Moc; tayP?: number | Moc; // độ giơ tay trái, phải (0 buông, 90 ngang, 160 giơ cao)
  anTay?: {T?: number; P?: number}; // khung bắt đầu ẩn tay (khi cánh tay khác được vẽ đè: khách cầm đũa)
  tayMat?: {T?: number | Moc; P?: number | Moc}; // 0..1 tay gập khuỷu đưa lên má
  noi?: [number, number][]; // khoảng miệng mấp máy: tập có khau.json thì khớp tiếng (mieng-noi.tsx), không thì đóng mở đều
  run?: [number, number][]; // khoảng run
  moHoi?: [number, number][];
  giat?: number[];
  cam?: DoCam; // đồ cầm: <g> gốc (0,0) ở điểm cầm, cỡ người lớn ở s = 1; T trái, P phải màn hình. Mặc định thẳng đứng, xoayTheoTay thì xoay cùng tay
  chay?: [number, number][]; // khoảng đang chạy: khi x đổi thì sải gấp đôi, tay vung, ngả 8 độ về hướng chạy
  cui?: number | Moc; // 0..1 cúi chào: gập thân trên và đầu về phía trước quanh hông, tối đa 35 độ
  hien?: [number, number];
  ngui?: [number, number][]; // khoảng hít hít (mũi, đầu nhích lên)
  anhSang?: AnhSang | null; // thắng ánh sáng của cảnh; null thì người này không ăn theo
  vienSang?: string; // màu viền sáng hắt từ nguồn sáng của cảnh
  matRieng?: React.ReactNode; // nét mặt vẽ riêng thay cho mắt, mũi, miệng (gốc ở tâm mặt, mặt rộng 200 cao 188): quái nhiều mắt, miệng nhe nanh
  coDai?: number; coLech?: number; // cổ kéo dài thêm bao nhiêu px, đầu lệch ngang bao nhiêu (cỡ s = 1)
}> = ({x, y, s = 1, lat, seed = 'nv', vai = 'dv-co-gai-tre', tu = 'dung', lung = false, ma = 0, tron = 0, vet = 0, quay = 0, bieu = [], nhin = [[0, 0]], nhinY = [[0, 0]], tayT = 8, tayP = 8, anTay, tayMat, noi = [], run = [], moHoi = [], giat = [], hien, ngui = [], cam, chay = [], cui = 0, anhSang, vienSang: vienRieng, matRieng, coDai = 0, coLech = 0}) => {
  const frame = useCurrentFrame();
  const khauTap = useContext(KhauCtx);
  const sangCanh = useContext(AnhSangCanh);
  const sangGoc = anhSang === undefined ? sangCanh : anhSang;
  const vienSang = vienRieng ?? (sangGoc ? 'rgba(0,0,0,0)' : 'rgba(255,170,90,0.45)');
  if (hien && (frame < hien[0] || frame >= hien[1])) return null;
  const V = layVai(vai);
  const maVai = typeof vai === 'string' ? vai : V.ten;
  const X = so(x, frame), S = so(s, frame), Q = so(quay, frame);
  const g = tinhHinh(V, tu);
  const ts = tuTheTS(g);
  const dauTo = V.dang?.dauTo ?? 1;
  // đi: chân bước khi x đang đổi; chạy thì sải gấp đôi, nhịp nhanh hơn, tay vung ngược pha chân, ngả về hướng chạy
  const dx = so(x, frame + 1) - so(x, frame - 1);
  const buoc = tu === 'dung' ? Math.min(1, Math.abs(dx) / 4) : 0;
  const he = tu === 'dung' && chay.some(([a, b]) => frame >= a && frame < b) ? buoc : 0;
  const pha = frame * (0.42 + 0.18 * he);
  const chanT = Math.sin(pha) * 16 * (1 + he) * buoc, chanP = -chanT;
  const vungT = he * (20 - 45 * Math.sin(pha)), vungP = he * (20 + 45 * Math.sin(pha));
  const nga = he * 8 * (dx >= 0 ? 1 : -1);
  const matTho = Math.max(0, Math.min(1, ma));
  const tr = Math.max(0, Math.min(1, so(tron, frame))), conMat = lung ? 0 : 1 - tr;
  const vt = Math.max(0, Math.min(1, so(vet, frame)));
  const hon = matTho > 0.4; // hồn ma thật sự: tro, phập phồng như trong nước
  const troi = hon ? Math.sin(frame / 38 + random(seed) * 6) * 3 * matTho : 0;
  const nhun = -Math.abs(Math.sin(pha)) * (10 + 8 * he) * buoc + troi;
  // thở, đung đưa
  const tho = Math.sin((frame / 30) * Math.PI * 0.55 + random(seed) * 6);
  const gm = giatMinh(frame, giat);
  const dangRun = run.some(([a, b]) => frame >= a && frame < b);
  const jit = dangRun ? (random(`${seed}-r-${frame}`) - 0.5) * 6 : 0;
  // chớp mắt 3–6 giây
  let chop = 0;
  for (let t = 20 + Math.floor(random(seed + 'c') * 60); t < frame + 10; t += 95 + Math.floor(random(`${seed}-${t}`) * 80)) {
    const d = frame - t; if (d >= 0 && d < 6) chop = Math.max(chop, interpolate(d, [0, 2, 5], [0, 1, 0], clamp));
  }
  const p = (k: keyof ThongSo) => theoBieuCam(frame, bieu, k);
  if (bieu && bieu.filter(([f]) => f <= frame).slice(-1)[0]?.[1] === 'dai') chop = 0; // mắt dại không chớp
  const nham = Math.max(p('nham'), chop);
  const to = p('to');
  const trang = p('trang'), tw = Math.max(to, trang); // tw: độ trắng dã của mắt (to: sợ, trang: mắt ma)
  const dn = so(nhin, frame) * 6, dnY = so(nhinY, frame) * 5 + 5 * Math.max(0, Math.min(1, Math.max(so(cui, frame), ts.cui)));
  const runMat = to > 0.6 ? (random(`${seed}-m-${frame}`) - 0.5) * 2.5 * to : 0;
  const dangNoi = noi.some(([a, b]) => frame >= a && frame < b);
  const khau = dangNoi && khauTap ? mauKhau(khauTap, frame) : null;
  const moMieng = Math.max(p('o'), dangNoi && !khau ? 0.15 + 0.45 * Math.abs(Math.sin(frame * 0.9)) * (0.6 + 0.4 * Math.sin(frame * 0.37)) : 0);
  const dangNgui = ngui.some(([a, b]) => frame >= a && frame < b);
  const hit = dangNgui ? Math.max(0, Math.sin(frame * 0.8)) : 0;
  const fx = Q * 18; // mặt dời theo hướng xoay
  const may = p('may'), mayY = p('mayY') + (khau?.may ?? 0), w = p('w'), c = p('c');
  const dau = -3 * gm + hit * -3 + tho * 1.2 + (khau?.gat ?? 0);
  const tT = so(tayT, frame) + vungT + (dangRun ? jit * 2 : 0) + ts.dGoc, tP = so(tayP, frame) + vungP + (dangRun ? -jit * 2 : 0) + ts.dGoc;
  const gap = {T: tayMat?.T === undefined ? 0 : so(tayMat.T, frame), P: tayMat?.P === undefined ? 0 : so(tayMat.P, frame)};
  const veTay = {T: gap.T <= 0.01 && !(anTay?.T !== undefined && frame >= anTay.T), P: gap.P <= 0.01 && !(anTay?.P !== undefined && frame >= anTay.P)};
  const phapPhong = hon ? Math.sin(frame / 34 + 1) * matTho : 0; // -1..1, chậm: tóc, tà áo
  const duoiToc = Math.sin(frame / 18) * 5 + Math.sin(pha) * 6 * buoc - gm * 8 + phapPhong * 6;
  const mohoi = moHoi.find(([a, b]) => frame >= a && frame < b);

  const toc = KIEU_TOC[V.kieuToc]({fx, toc: V.toc, da: V.da, duoi: duoiToc, mau: V.mauMu ?? V.toc});
  const mu = V.mu ? KIEU_MU[V.mu]({fx, toc: V.toc, da: V.da, duoi: 0, mau: V.mauMu ?? '#333'}) : null;
  const mauRau = V.mauRau ?? V.toc;
  const mat = V.mat ?? 'cham';
  const maHong = V.maHong ?? false;
  const faceRx = V.maHop ? 92 : 100;
  const dayMay = V.nam ? 8 : 6;

  const id = `np-${seed}-${maVai}`.replace(/[^\w-]/g, '-');
  const neck = g.sY + 2;
  const nam = laNam(tu);
  const nang = nangNam(g);
  const phu = phuThanLop(lung ? {...V, phuThan: V.phuThan?.filter((k) => !['huyHieu', 'chiaDeoCo', 'butTui', 'chuHieu', 'khoacMo'].includes(k))} : V, g, lat); // đồ đeo trước ngực không hiện ở lưng
  const kieuDung = tu === 'dung' || tu === 'nam' || tu === 'sap' || tu === 'treo' || tu === 'nep' || tu === 'khom'; // chân thẳng
  // cúi chào nhìn thẳng: thân trên hạ xuống và co dọc quanh hông (phối cảnh gập về phía người xem), mắt nhìn xuống.
  // Không xoay trong mặt phẳng ảnh: xoay như vậy là nghiêng sang bên, trông như ngửa ra sau.
  const cuiP = Math.max(0, Math.min(1, so(cui, frame)));
  const cuiC = Math.max(cuiP, ts.cui); // độ cúi của nét mặt
  const cuiT = cuiP > 0 ? `translate(0 ${32 * cuiP}) translate(0 ${g.hip}) scale(1 ${1 - 0.22 * cuiP}) translate(0 ${-g.hip})` : undefined;
  const ngh = nam ? ts.nghieng || NGHIENG_NAM : ts.nghieng;
  const dauT = `translate(${coLech} ${dau - coDai}) rotate(${Q * 3 + (dangRun ? jit * 0.4 : 0)} 0 ${neck})${ngh ? ` rotate(${ngh} 0 ${neck})` : ''}`;
  // tư thế thêm: thân co dọc quanh hông, tay và đầu chỉ dời (bàn tay, đầu giữ nguyên hình); tư thế gốc: cả ba theo `cui`
  const thanG = ts.moi ? `translate(0 ${ts.dyThan}) translate(0 ${g.hip}) scale(1 ${ts.sy}) translate(0 ${-g.hip})` : cuiT;
  const tayG = ts.moi ? `translate(0 ${ts.dyTay})` : cuiT;
  const dauG = ts.moi ? `translate(${ts.dxDau} ${ts.dyDau})` : cuiT;
  const thanhNguoi = nam ? `translate(0 ${-nang}) rotate(-90)` : ts.xoay ? `rotate(${ts.xoay}) scale(${ts.sx} 1)` : ts.nhac ? `translate(0 ${-ts.nhac + Math.sin(frame / 40) * 4})` : undefined;
  const dauO = `translate(0 ${g.face})${dauTo !== 1 ? ` scale(${dauTo})` : ''}`;
  const thanD = thanPath(g, phapPhong * 7);
  const quyTruoc = (tu === 'quy' || tu === 'lay') && !g.dai;
  const sang = sangGoc && theoNguon(sangGoc, X, y - 250 * S);
  // đỉnh đầu và nửa bề ngang theo tư thế, để bóng rơi đúng chỗ với trẻ em, người nằm, người quỳ
  const dinh = nam ? -nang - 100 : ts.nhac ? g.face - 100 * dauTo - ts.nhac : g.face - 100 * dauTo + (ts.dyDau ?? 0) - coDai;
  const rimLanh = matTho > 0 ? `rgba(170,210,255,${0.3 + 0.45 * matTho})` : vienSang;

  return (
    <div style={{position: 'absolute', left: X + jit, top: y, width: 0, height: 0}}>
      <svg width={600} height={640} viewBox="-300 -560 600 640" style={{position: 'absolute', left: -300 * S, top: -560 * S, width: 600 * S, height: 640 * S, overflow: 'visible', filter: `drop-shadow(0 0 ${5 * S}px ${rimLanh})`}}>
        <defs>
          {sang ? <LocSang id={`${id}-sang`} a={sang} cao={dinh} thap={ts.nhac ? -ts.nhac : 0} rong={nam ? 260 : 110} /> : null}
          <clipPath id={`${id}-mat`}><ellipse cx={fx * 0.4} cy={0} rx={faceRx} ry={94} /></clipPath>
          <clipPath id={`${id}-than`}><path d={thanD} /></clipPath>
          {matTho > 0 ? (
            <>
              <filter id={`${id}-ma`} x="-50%" y="-50%" width="200%" height="200%">
                <feColorMatrix type="saturate" values={String(1 - 0.8 * matTho)} />
                <feComponentTransfer>
                  <feFuncR type="linear" slope={1 - 0.2 * matTho} />
                  <feFuncG type="linear" slope={1 - 0.04 * matTho} />
                  <feFuncB type="linear" slope={1 + 0.14 * matTho} />
                </feComponentTransfer>
              </filter>
              <linearGradient id={`${id}-tan`} gradientUnits="userSpaceOnUse" x1={0} y1={-220} x2={0} y2={6}>
                <stop offset={0} stopColor="#fff" />
                <stop offset={0.45} stopColor="#fff" />
                <stop offset={1} stopColor="#fff" stopOpacity={1 - 0.95 * matTho} />
              </linearGradient>
              <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x={-400} y={-640} width={800} height={760}>
                <rect x={-400} y={-640} width={800} height={760} fill={`url(#${id}-tan)`} />
              </mask>
            </>
          ) : null}
        </defs>
        {tu === 'ghe' ? null : <ellipse cx={nam ? (lat ? 1 : -1) * 130 : 0} cy={4} rx={nam ? 200 : tu === 'treo' ? 64 : tu === 'bo' ? 140 : 100} ry={15} fill="rgba(0,0,0,0.35)" opacity={(1 - 0.6 * matTho) * (tu === 'treo' ? 0.6 : 1)} />}
        <g opacity={1 - 0.38 * matTho} filter={matTho > 0 ? `url(#${id}-ma)` : undefined} mask={matTho > 0 ? `url(#${id}-m)` : undefined}>
        <g filter={sang ? `url(#${id}-sang)` : undefined}>
        <g transform={`${nga ? `rotate(${nga}) ` : ''}${lat ? 'scale(-1 1) ' : ''}translate(0 ${nhun + 4 * gm}) scale(1 ${1 + tho * 0.008 - 0.04 * Math.max(gm, 0)})`}>
        <g transform={thanhNguoi}>
          {/* tóc sau lưng (đuôi ngựa, tóc dài) */}
          {phu.sau}
          {toc.sauThan && !lung ? <g transform={dauG}><g transform={dauT}><g transform={dauO}>{toc.sauThan}</g></g></g> : null}
          {/* mũ trùm áo hoodie, phần sau: túi vải phồng sau vai, lòi ra hai bên cằm (phần trước vẽ sau thân) */}
          {V.ao.kieu === 'aoHoodie' ? (
            <g transform={thanG}>
              <ellipse cx={0} cy={g.sY + 8} rx={g.sw * 1.55} ry={34} fill={V.ao.mau} stroke={VIEN} strokeWidth={5} />
              <ellipse cx={0} cy={g.sY + 8} rx={g.sw * 1.55} ry={34} fill="#000" opacity={0.16} />
            </g>
          ) : null}
          {/* chân */}
          {kieuDung ? (
            <>
              <ChanThang ben={-1} ang={tu === 'treo' ? -4 : chanT} vai={V} g={g} />
              <ChanThang ben={1} ang={tu === 'treo' ? 4 : chanP} vai={V} g={g} />
              <VayQuan vai={V} g={g} />
            </>
          ) : tu === 'quy' || tu === 'lay' ? (
            <ChanQuy vai={V} g={g} />
          ) : tu === 'ngoi' || tu === 'xom' ? (
            <>
              <ChanGap ben={-1} vai={V} g={g} />
              <ChanGap ben={1} vai={V} g={g} />
            </>
          ) : (
            <ChanMoi vai={V} g={g} lop="sau" />
          )}
          <g transform={tayG}>
            {ts.tayTruoc || V.dang?.tayTruoc || !veTay.T ? null : <TayAo ben={-1} goc={tT} vai={V} g={g} cam={cam?.T} xoayTheoTay={cam?.xoayTheoTay} lat={lat} />}
          </g>
          <g transform={thanG}>
          {/* thân, chi tiết áo, viền thân */}
          <path d={thanD} fill={V.ao.mau} />
          <g clipPath={`url(#${id}-than)`}>
            <ChiTietAo vai={V} g={lung ? {...g, tu: 'sap'} : g} />
            {phu.trong}
            {/* bóng nửa thân phía xa nguồn sáng */}
            <g transform={`translate(0 ${g.sY}) scale(${g.w} ${g.k})`}><ellipse cx={90} cy={72} rx={60} ry={110} fill="#000" opacity={0.14} /></g>
          </g>
          <path d={thanD} fill="none" stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
          {phu.tren}
          {V.ao.kieu === 'aoHoodie' ? (
            <g>
              <path d={`M ${-g.sw * 1.2} ${g.sY + 2} Q ${-g.sw * 0.7} ${g.sY + 40} 0 ${g.sY + 42} Q ${g.sw * 0.7} ${g.sY + 40} ${g.sw * 1.2} ${g.sY + 2}`} fill="none" stroke={VIEN} strokeWidth={26} strokeLinecap="round" />
              <path d={`M ${-g.sw * 1.2} ${g.sY + 2} Q ${-g.sw * 0.7} ${g.sY + 40} 0 ${g.sY + 42} Q ${g.sw * 0.7} ${g.sY + 40} ${g.sw * 1.2} ${g.sY + 2}`} fill="none" stroke={V.ao.mau} strokeWidth={17} strokeLinecap="round" />
              <path d={`M ${-g.sw * 1.1} ${g.sY + 8} Q ${-g.sw * 0.7} ${g.sY + 44} 0 ${g.sY + 46} Q ${g.sw * 0.7} ${g.sY + 44} ${g.sw * 1.1} ${g.sY + 8}`} fill="none" stroke="#000" strokeWidth={5} opacity={0.14} />
            </g>
          ) : null}
          {quyTruoc ? <ChanQuy vai={V} g={g} truoc /> : null}
          <ChanMoi vai={V} g={g} lop="truoc" />
          <VatAo vai={V} g={g} />
          </g>
          <g transform={tayG}>
            {(ts.tayTruoc || V.dang?.tayTruoc) && veTay.T ? <TayAo ben={-1} goc={tT} vai={V} g={g} cam={cam?.T} xoayTheoTay={cam?.xoayTheoTay} lat={lat} /> : null}
            {veTay.P ? <TayAo ben={1} goc={tP} vai={V} g={g} cam={cam?.P} xoayTheoTay={cam?.xoayTheoTay} lat={lat} /> : null}
          </g>
          <g transform={dauG}>
          {coDai > 1 ? [44, 34].map((w, i) => <path key={w} d={`M 0 ${g.sY + 10} C ${-coLech * 0.5 - 26} ${g.sY - coDai * 0.35} ${coLech * 1.4 + 26} ${g.sY - coDai * 0.65} ${coLech} ${g.face - coDai + 84}`} fill="none" stroke={i ? V.da : VIEN} strokeWidth={w} strokeLinecap="round" />) : null}
          {/* đầu: gốc ở tâm mặt */}
          <g transform={dauT}>
            <g transform={dauO}>
              <g transform={hon ? `skewX(${phapPhong * 2.2})` : undefined}>{toc.sauMat}</g>
              <rect x={-14} y={80} width={28} height={16} fill={V.da} />
              <ellipse cx={fx * 0.4} cy={0} rx={faceRx} ry={94} fill={V.da} stroke={VIEN} strokeWidth={5} />
              <g clipPath={`url(#${id}-mat)`}>
                <ellipse cx={fx * 0.4 + 92} cy={30} rx={46} ry={96} fill="#7a3b2a" opacity={0.12} />
                {V.maHop ? (
                  <>
                    <ellipse cx={-62 + fx} cy={44} rx={18} ry={32} fill="#7a3b2a" opacity={0.16} />
                    <ellipse cx={62 + fx} cy={44} rx={18} ry={32} fill="#7a3b2a" opacity={0.16} />
                  </>
                ) : null}
              </g>
              {tr > 0 ? (
                <g clipPath={`url(#${id}-mat)`} opacity={tr}>
                  <ellipse cx={fx * 0.4} cy={0} rx={faceRx} ry={94} fill="#eee8df" opacity={0.78} />
                  <ellipse cx={fx * 0.4 - 26} cy={-34} rx={34} ry={18} fill="#fff" opacity={0.55} transform={`rotate(-18 ${fx * 0.4 - 26} -34)`} />
                  <ellipse cx={fx * 0.6} cy={22} rx={7 + 3 * tho} ry={4 + 1.5 * tho} fill="#b9ad9f" opacity={0.45} />
                </g>
              ) : null}
              {vt > 0 ? (
                <g clipPath={`url(#${id}-mat)`} opacity={vt}>
                  <path d={`M ${fx + 40} -34 Q ${fx + 70} -46 ${fx + 96} -26 Q ${fx + 100} 0 ${fx + 86} 10 Q ${fx + 66} -6 ${fx + 44} -22 Z`} fill="#eee8df" />
                  <ellipse cx={fx + 78} cy={-24} rx={10} ry={5} fill="#fff" opacity={0.6} />
                </g>
              ) : null}
              <g opacity={conMat}><NepNhan fx={fx} tuoi={V.tuoi ?? 0} /></g>
              {p('vach') > 0 && conMat > 0 ? <g clipPath={`url(#${id}-mat)`} opacity={conMat}><MatTai k={p('vach')} fx={fx} /></g> : null}
              {/* má */}
              {maHong && conMat > 0 ? (
                <g opacity={conMat}>
                  <ellipse cx={-62 + fx} cy={34} rx={18} ry={10} fill="#ef8f8f" opacity={0.35} />
                  <ellipse cx={62 + fx} cy={34} rx={18} ry={10} fill="#ef8f8f" opacity={0.35} />
                </g>
              ) : null}
              {p('hong') > 0.02 && conMat > 0 ? (
                <g opacity={conMat * p('hong') * 0.6}>
                  <ellipse cx={-62 + fx} cy={34} rx={18} ry={10} fill="#f0786a" />
                  <ellipse cx={62 + fx} cy={34} rx={18} ry={10} fill="#f0786a" />
                </g>
              ) : null}
              {/* nét mặt dời xuống khi cúi: đầu gập về phía người xem */}
              {matRieng && !lung ? <g transform={`translate(${fx} ${16 * cuiC})`}>{matRieng}</g> : null}
              <g transform={cuiC > 0 ? `translate(0 ${16 * cuiC})` : undefined} opacity={matRieng ? 0 : conMat}>
              {/* mắt */}
              {[-1, 1].map((b) => (
                <g key={b} transform={`translate(${b * 38 + fx} 4)`}>
                  {p('cong') > 0.6 ? (
                    <path d="M -19 6 Q 0 -19 19 6" fill="none" stroke={VIEN} strokeWidth={7} strokeLinecap="round" />
                  ) : nham > 0.85 ? (
                    <path d="M -12 2 Q 0 10 12 2" fill="none" stroke={VIEN} strokeWidth={5} strokeLinecap="round" />
                  ) : (
                    <g transform={`scale(1 ${1 - nham})`}>
                      {V.matDuc === b ? (
                        <g>
                          <ellipse cx={0} cy={0} rx={12.5} ry={13} fill="#d8ccb4" stroke={VIEN} strokeWidth={2} strokeOpacity={0.55} />
                          <ellipse cx={0} cy={1} rx={9} ry={10.5} fill="#6f5643" />
                          <ellipse cx={0} cy={1} rx={9} ry={10.5} fill="#cfcabd" opacity={0.42} />
                          <ellipse cx={-1} cy={0} rx={4.2} ry={4.8} fill="#e9e6dc" opacity={0.7} />
                          <path d="M -17 -8 Q 0 -19 17 -7 L 17 -20 L -17 -20 Z" fill={V.da} /><path d="M -17 -7 Q 0 -16 17 -6" fill="none" stroke={VIEN} strokeWidth={4} strokeLinecap="round" />
                        </g>
                      ) : <>
                      <ellipse cx={0} cy={0} rx={9 + 9 * tw} ry={13 + 7 * tw} fill="#fff" opacity={tw} stroke={VIEN} strokeWidth={tw > 0.05 ? 3 : 0} />
                      <ellipse cx={dn + runMat} cy={dnY} rx={(mat === 'cong' ? 8 : 9) - 3 * to} ry={(mat === 'cong' ? 10.5 : 13) - 6 * to} fill={VIEN} opacity={1 - trang} />
                      <circle cx={dn - 3 + runMat} cy={dnY - 5 + 2 * to} r={3 - to} fill="#fff" opacity={1 - trang} />
                      {mat === 'him' ? (
                        <g opacity={Math.max(0, 1 - to * 1.6)}>
                          <path d="M -18 -20 L 18 -20 L 18 -2 L -18 -2 Z" fill={V.da} />
                          <path d="M -16 -2 L 16 -2" stroke={VIEN} strokeWidth={5} strokeLinecap="round" />
                        </g>
                      ) : null}
                      {mat === 'cong' ? <path d="M -13 16 Q 0 23 13 16" fill="none" stroke={VIEN} strokeWidth={3} strokeLinecap="round" opacity={0.5} /> : null}
                      <MatLong k={p('long')} frame={frame} dx={dn} dy={dnY} />
                      </>}
                    </g>
                  )}
                  <NuocMat b={b} k={p('khoc')} frame={frame} />
                  <BongMat k={p('bong')} />
                  {/* lông mày: may > 0 đầu trong nhướn (lo), < 0 đầu trong cụp (giận) */}
                  <g transform={`translate(0 ${-30 + mayY - 4 * to + (b < 0 ? p('dy1') : p('dy2'))}) rotate(${b * may * 14 + (b < 0 ? p('r1') : p('r2'))})`}>
                    <rect x={-13 - (dayMay - 6) / 2} y={-dayMay / 2} width={26 + (dayMay - 6)} height={dayMay} rx={dayMay / 2} fill={V.toc} />
                  </g>
                </g>
              ))}
              {/* mũi, miệng */}
              <path d={`M ${fx - 3} 26 q 3 ${4 - hit * 2} 6 0`} fill="none" stroke="#c78f74" strokeWidth={3} strokeLinecap="round" />
              {khau?.n ? <MiengNoi id={`mieng-${seed}-${maVai}`} fx={fx} n={khau.n} f={khau.f} /> : <Mieng fx={fx} w={w} c={c} mo={moMieng} lech={p('lech')} rang={p('rang')} run={p('run')} frame={frame} meo={p('meo')} ha={p('ha')} cuoi={p('cuoi')} />}
              {/* râu, tóc trước, mũ, kính */}
              {(V.rau ?? []).map((r) => <g key={r}>{KIEU_RAU[r]({fx, mau: mauRau})}</g>)}
              </g>
              {lung ? <LungDau toc={V.toc} dai={toc.sauThan} nam={!!V.nam} /> : <g transform={hon ? `skewX(${phapPhong * 2.2})` : undefined}>{toc.truoc}</g>}
              {mu}
              {V.kinh && !lung ? <Kinh fx={fx} /> : null}
              {lung ? null : <PhuDau fx={fx} da={V.da} toc={V.toc} ds={V.phuDau} />}
              {lung || p('giot') <= 0 ? null : <MoHoiLanh k={p('giot') * conMat} fx={fx} frame={frame} />}
              {mohoi ? (
                <path transform={`translate(${-96 + fx} ${-38 + interpolate(frame, [mohoi[0], mohoi[1]], [0, 40], clamp)})`} d="M 0 -16 Q 10 0 6 8 Q 0 14 -6 8 Q -10 0 0 -16 Z" fill="#9fd4f5" stroke={VIEN} strokeWidth={3}
                  opacity={interpolate(frame, [mohoi[0], mohoi[0] + 6, mohoi[1] - 6, mohoi[1]], [0, 1, 1, 0], {...clamp, easing: ease})} />
              ) : null}
            </g>
          </g>
          </g>
          {gap.T > 0.01 ? <TayGap ben={-1} k={gap.T} goc={tT - ts.dGoc} vai={V} g={g} fx={fx} dauTo={dauTo} /> : null}
          {gap.P > 0.01 ? <TayGap ben={1} k={gap.P} goc={tP - ts.dGoc} vai={V} g={g} fx={fx} dauTo={dauTo} /> : null}
        </g>
        </g>
        </g>
        </g>
        {hon ? <TroMa k={Math.min(1, (matTho - 0.4) / 0.4)} frame={frame} seed={seed} y0={nam ? -nang * 0.6 : 0} /> : null}
      </svg>
    </div>
  );
};
