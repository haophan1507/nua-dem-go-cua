// Đồ riêng chương 5 hm001: đội nhảy hai mươi dì, người thứ hai mươi mốt, bánh bao, tai nghe. Thời gian là khung hình tính từ đầu nhịp.
// DoiNhay dùng lại ở chương 9, 10. Bốn hàng năm dì; hàng đầu là NguoiPhang (dì Loa đứng giữa, số 2), ba hàng sau là DiNho (nhẹ, không lọc màu).
//   Số thứ tự: hàng * 5 + cột, hàng 0 ở trước. an: bỏ trống những số này (thay bằng người trong dàn cảnh, chỗ đứng lấy ở CHO(i)).
import React, {useContext} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {AnhSangCanh} from '../../../hoat-hinh/phang/anh-sang';
import {KhauCtx} from '../../../hoat-hinh/phang/mieng-noi';
import {NguoiPhang, type BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import {DOAN, MA_VAI, NHOM_VAI, type VaiPhang} from '../../../hoat-hinh/phang/vai';
import './vai-hm001';
import {ChuT, Svg} from './do-ch01';

const V = {stroke: VIEN, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ---- hai dì thêm cho hàng đầu khỏi trùng mặt
const themDi = (ma: string, goc: string, ten: string, mau: string, doi: Partial<VaiPhang>) => {
  if (DOAN[ma]) return;
  DOAN[ma] = {...DOAN[goc], ten, ao: {kieu: 'aoKhoacGio', mau, phu: '#f4f1ea'}, ...doi};
  MA_VAI.push(ma); NHOM_VAI[ma] = 'hm001';
};
themDi('hm001-di-4', 'hm001-di-loa', 'Dì áo hồng, tóc xoăn nâu', '#d9628f', {toc: '#5a3a2a', da: '#eec4a0', dang: {rong: 1.05, cao: 0.96}, phuThan: undefined});
themDi('hm001-di-5', 'hm001-di-1', 'Dì áo xanh lá', '#5b9a4a', {toc: '#74747c', da: '#f5d5b8', dang: {rong: 1.18, cao: 0.98}});

// ---- quạt đỏ, k: 0 khép .. 1 mở hết; gốc ở tay cầm, hướng lên trên
export const QuatK: React.FC<{k?: number; so?: number; toi?: boolean}> = ({k = 1, so, toi}) => {
  const g = 0.1 + 0.88 * Math.max(0, Math.min(1, k)), R = 138, n = 6;
  const p = (a: number, r: number) => `${Math.sin(a) * r} ${-Math.cos(a) * r}`;
  const mau = toi ? '#5e1019' : '#d0262e';
  return (
    <g>
      <path d={`M 0 0 L ${p(-g, R)} A ${R} ${R} 0 0 1 ${p(g, R)} Z`} fill={mau} {...V} />
      {k > 0.3 ? Array.from({length: n}, (_, i) => { const a = -g + ((i + 0.5) * 2 * g) / n; return <path key={i} d={`M 0 0 L ${p(a, R - 6)}`} stroke={toi ? '#35090f' : '#8a121a'} strokeWidth={3.5} />; }) : null}
      <path d={`M ${p(-g * 0.94, R - 16)} A ${R - 16} ${R - 16} 0 0 1 ${p(g * 0.94, R - 16)}`} fill="none" stroke={toi ? '#6d5426' : '#e9c25a'} strokeWidth={7} />
      {so && k > 0.7 ? <ChuT x={0} y={-60} s={50} f="#fff6d8" vien="#8a121a">{so}</ChuT> : null}
      <circle r={8} fill="#e9c25a" {...V} strokeWidth={3} />
    </g>
  );
};
export const quatTay = (goc: number, k: number, co = 0.62, so?: number) => <g transform={`rotate(${(180 - goc) * 0.62}) scale(${co})`}><QuatK k={k} so={so} /></g>;

// ---- bài nhảy tám nhịp, cả đội cùng một động tác
export const PHACH_NHAY = 16;
export type DangNhay = {dx: number; nh: number; tT: number; tP: number; q: number; k: number; chan: number};
const BAI: [number, number, number, number][] = [[128, 28, 0.55, 1], [150, 60, 0.55, 1], [92, 92, 0, 1], [40, 40, 0, 0], [60, 140, -0.55, 0], [84, 150, -0.55, 1], [152, 152, 0, 1], [60, 40, 0, 0]]; // [tay cầm quạt, tay kia, hướng mặt, quạt]
export const dangNhay = (f: number, nhay = true, quat = true): DangNhay => {
  if (!nhay) return {dx: 0, nh: 0, tT: 10, tP: 24, q: 0, k: 0, chan: 0};
  const t = f / PHACH_NHAY + 800, i = Math.floor(t), e = interpolate(t - i, [0, 0.55], [0, 1], {...clamp, easing: ease});
  const a = BAI[(i + 7) % 8], b = BAI[i % 8], m = (j: number) => a[j] + (b[j] - a[j]) * e;
  return {dx: Math.sin((t * Math.PI) / 2) * 20, nh: Math.abs(Math.sin(t * Math.PI)) * 12, tP: m(0), tT: m(1), q: m(2), k: quat ? m(3) : 0, chan: Math.sin((t * Math.PI) / 2) * 13};
};

// ---- dì ở hàng sau: cùng dáng với NguoiPhang nhưng vẽ gọn
const AO = ['#7a58a8', '#d99a26', '#2f9c93', '#d9628f', '#5b9a4a', '#3f78b8', '#d0354a', '#e07b3a'], TOC = ['#1d1b24', '#4a332a', '#77777f', '#2a242a', '#8b8b93'], DA = ['#f5d5b8', '#eec4a0', '#d9a77f', '#f0ceb0'];
const Toc: React.FC<{kieu: number; c: string; lung?: boolean}> = ({kieu, c, lung}) => {
  const mat = lung ? 'M -106 14 Q -114 -106 0 -110 Q 114 -106 106 14 Q 96 78 0 86 Q -96 78 -106 14 Z' : 'M -106 4 Q -112 -108 0 -110 Q 112 -108 106 4 Q 88 -40 40 -56 Q -10 -34 -62 -46 Q -92 -30 -106 4 Z';
  if (kieu === 1) return <g>{Array.from({length: lung ? 14 : 9}, (_, i) => { const a = lung ? (i / 14) * Math.PI * 2 : Math.PI * (0.98 + (i / 8) * 1.04); return <circle key={i} cx={Math.cos(a) * 94} cy={Math.sin(a) * 88 - 8} r={31} fill={c} {...V} />; })}<path d={mat} fill={c} />{lung ? null : [-58, -20, 20, 58].map((x) => <circle key={x} cx={x} cy={-62} r={25} fill={c} />)}</g>;
  return <g>{kieu === 2 ? <circle cx={0} cy={-120} r={34} fill={c} {...V} /> : null}<path d={mat} fill={c} {...V} /><path d="M -50 -84 Q -16 -100 30 -92" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.18} /></g>;
};
export const DiNho: React.FC<{i: number; x: number; y: number; s: number; d: DangNhay; lung?: boolean; mieng?: number; so?: number; coQuat?: boolean; buoc?: number; nhin?: number}> = ({i, x, y, s, d, lung, mieng = 0, so, coQuat = true, buoc = 0, nhin}) => {
  const ao = AO[(i * 5 + 1) % AO.length], toc = TOC[(i * 3) % TOC.length], da = DA[i % DA.length], kieu = [0, 1, 2, 1, 0, 2, 1][i % 7], w = 0.96 + ((i * 7) % 5) * 0.06;
  const tay = (b: 1 | -1, g: number) => { const a = (g * Math.PI) / 180; return [b * 54 * w + b * Math.sin(a) * 106, -206 + Math.cos(a) * 106] as [number, number]; };
  const ve = (b: 1 | -1, g: number) => { const [hx, hy] = tay(b, g), p = `M ${b * 52 * w} -206 L ${hx} ${hy}`; return <g key={b}><path d={p} stroke={VIEN} strokeWidth={37} strokeLinecap="round" /><path d={p} stroke={ao} strokeWidth={27} strokeLinecap="round" /><circle cx={hx} cy={hy} r={16} fill={da} {...V} /></g>; };
  const chan = d.chan + buoc, fx = (nhin ?? d.q) * 20, [qx, qy] = tay(1, d.tP);
  return (
    <g transform={`translate(${x + d.dx * s} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={92} ry={14} fill="#000" opacity={0.3} />
      {([-1, 1] as const).map((b) => { const l = Math.max(0, b * chan); return <g key={b}><path d={`M ${b * 26} -100 V ${-14 - l}`} stroke={VIEN} strokeWidth={39} /><path d={`M ${b * 26} -100 V ${-14 - l}`} stroke="#25262f" strokeWidth={29} /><ellipse cx={b * 28} cy={-8 - l} rx={26} ry={12} fill="#f1eee6" {...V} /></g>; })}
      <g transform={`translate(0 ${-d.nh})`}>
        {ve(-1, d.tT)}
        <path d={`M ${-56 * w} -222 Q 0 -236 ${56 * w} -222 L ${70 * w} -98 Q 0 -82 ${-70 * w} -98 Z`} fill={ao} {...V} />
        {lung ? null : <path d={`M ${-52 * w} -216 H ${52 * w} L ${57 * w} -178 H ${-57 * w} Z`} fill="#f4f1ea" />}
        <path d="M 0 -224 V -92" stroke={VIEN} strokeWidth={3} opacity={0.5} />
        {ve(1, d.tP)}
        <g transform="translate(0 -292)">
          <ellipse cx={fx * 0.4} cy={0} rx={99} ry={93} fill={da} {...V} />
          {lung ? null : <g transform={`translate(${fx} 0)`}>
            <path d="M -48 -26 h 22 M 26 -26 h 22" stroke={toc} strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={-37} cy={4} rx={9} ry={12} fill={VIEN} /><ellipse cx={37} cy={4} rx={9} ry={12} fill={VIEN} /><circle cx={-40} cy={-1} r={3} fill="#fff" /><circle cx={34} cy={-1} r={3} fill="#fff" />
            <ellipse cx={-62} cy={34} rx={17} ry={10} fill="#ef8f8f" opacity={0.4} /><ellipse cx={62} cy={34} rx={17} ry={10} fill="#ef8f8f" opacity={0.4} />
            {mieng > 0.05 ? <ellipse cx={0} cy={48} rx={15} ry={5 + 15 * mieng} fill="#7a1f22" stroke={VIEN} strokeWidth={4} /> : <path d="M -19 42 Q 0 58 19 42" fill="none" stroke={VIEN} strokeWidth={5} strokeLinecap="round" />}
          </g>}
          <Toc kieu={kieu} c={toc} lung={lung} />
        </g>
        {coQuat ? <g transform={`translate(${qx} ${qy})`}>{quatTay(d.tP, d.k, 0.66, so)}</g> : null}
      </g>
    </g>
  );
};

// ---- chỗ đứng của từng dì: [x, y, cỡ]
const HANG: [number, number, number, number][] = [[1040, 0.8, 330, 0], [934, 0.62, 292, 146], [856, 0.5, 250, 0], [796, 0.4, 212, 106]]; // y, cỡ, khoảng cách, lệch so le
export const CHO = (i: number): [number, number, number] => { const h = Math.floor(i / 5), [y, s, kc, le] = HANG[h]; return [960 + ((i % 5) - 2) * kc + le - (le ? kc / 4 : 0), y, s]; };
const VAI_DAU = ['hm001-di-1', 'hm001-di-4', 'hm001-di-loa', 'hm001-di-2', 'hm001-di-3'];
export const CONG: [number, number] = [1360, 752]; // chân cổng Bích Vân quán trên nền quảng trường

export type PropsDoiNhay = {
  nhay?: boolean; // false: đứng yên, quạt khép
  quat?: boolean; // false: không cầm quạt
  ho?: boolean | [number, number][]; // cả đội há miệng hô (khung hình); mặc định đóng mở theo phách
  khop?: boolean; // hô khớp tiếng giọng đọc (chỉ hàng đầu), dùng khi câu đang đọc đúng là câu hô
  hang?: number; // số hàng, mặc định 4
  an?: number[]; // những số để trống
  bieu?: BieuCam; // nét mặt hàng đầu
  lung?: boolean; // cả đội quay lưng
  pha?: number; // lệch khung, để nhịp sau nối đúng động tác
  dung?: number; // tới khung này thì cả đội khựng lại, giữ nguyên động tác
  so?: boolean; // đánh số trên quạt (1 ở hàng đầu bên trái)
  x?: number; y?: number; s?: number; // dời và phóng cả đội quanh điểm (960, 1040)
  xen?: {hang: number; node: React.ReactNode}[]; // vẽ người khác ngay sau hàng này (che bởi hàng trước)
  ve?: [number, number]; // [khung bắt đầu, khung lệch mỗi dì]: quay lưng đi về phía cổng quán
  nhinX?: number; // khi đứng yên: hướng mặt -1..1
};
export const DoiNhay: React.FC<PropsDoiNhay> = ({nhay = true, quat = true, ho = false, khop = false, hang = 4, an = [], bieu = 'vui', lung = false, pha = 0, dung, so = false, x = 0, y = 0, s = 1, xen = [], ve, nhinX = 0}) => {
  const f = useCurrentFrame(), sang = useContext(AnhSangCanh), khau = useContext(KhauCtx);
  const g = (dung === undefined ? f : Math.min(f, dung)) + pha, d = dangNhay(g, nhay, quat);
  const dangHo = ho === true || (Array.isArray(ho) && ho.some(([a, b]) => f >= a && f < b));
  const mieng = dangHo ? 0.3 + 0.7 * Math.abs(Math.sin((f / PHACH_NHAY) * Math.PI)) : 0;
  const cho = (i: number, t = f) => {
    const [x0, y0, s0] = CHO(i);
    if (!ve) return {x: x0, y: y0, s: s0, p: 0};
    const tu = ve[0] + ((i * 7) % 20) * ve[1], p = Math.max(0, (t - tu) / 170), e = Math.min(0.94, p);
    const s1 = 0.3; const ty = y0 + (CONG[1] - y0) * e;
    return {x: x0 + (CONG[0] - x0) * e, y: ty, s: s0 + (s1 - s0) * e, p};
  };
  const hangSau = (h: number) => (
    <div key={h} style={{position: 'absolute', inset: 0, filter: sang ? `brightness(${0.84 - h * 0.09}) saturate(${0.95 - h * 0.08})` : undefined}}><Svg>
      {[0, 1, 2, 3, 4].map((c) => { const i = h * 5 + c; if (an.includes(i)) return null; const q = cho(i), di = q.p > 0 && q.p < 0.94; return <DiNho key={i} i={i} x={q.x} y={q.y} s={q.s} d={q.p > 0 ? dangNhay(0, false) : d} lung={lung || q.p > 0} mieng={mieng} so={so ? i + 1 : undefined} coQuat={quat} buoc={di ? Math.sin(f * 0.4 + i) * 16 : 0} nhin={nhay ? undefined : nhinX} />; })}
    </Svg></div>
  );
  const dau = [0, 1, 2, 3, 4].filter((i) => !an.includes(i)).map((i) => {
    const q = cho(i), q0 = cho(i, f - 1), q1 = cho(i, f + 1), di = q.p > 0, e = di ? dangNhay(0, false) : d, X = q.x + e.dx * q.s;
    return (
      <div key={i} style={{position: 'absolute', inset: 0, translate: `0 ${-e.nh * q.s * 0.8}px`}}>
        <NguoiPhang x={di ? [[f - 1, q0.x], [f, q.x], [f + 1, q1.x]] : X} y={q.y} s={q.s} vai={VAI_DAU[i]} seed={`di${i}`} lung={lung || di} quay={nhay ? e.q : nhinX * 0.75} nhin={nhay ? 0 : nhinX} bieu={[[0, bieu]]} tayT={e.tT} tayP={e.tP}
          noi={ho === true ? [[0, 1e6]] : ho || []} cam={quat ? {P: quatTay(e.tP, e.k, 0.66, so ? i + 1 : undefined)} : undefined} />
      </div>
    );
  });
  const xenO = (h: number) => xen.filter((n) => n.hang === h).map((n, k) => <React.Fragment key={k}>{n.node}</React.Fragment>);
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 1040px', transform: x || y || s !== 1 ? `translate(${x}px, ${y}px) scale(${s})` : undefined}}>
      {Array.from({length: hang - 1}, (_, k) => hang - 1 - k).map((h) => <React.Fragment key={h}>{hangSau(h)}{xenO(h)}</React.Fragment>)}
      <KhauCtx.Provider value={khop ? khau : null}>{dau}</KhauCtx.Provider>
      {xenO(0)}
    </div>
  );
};

// ---- người thứ hai mươi mốt: chỉ là bóng. mo: lúc ba chiếc quạt mở ra (phải, trái, trên đầu)
export const Bong21: React.FC<{x: number; y: number; s?: number; mo?: [number, number, number]; dam?: number}> = ({x, y, s = 1, mo = [1e9, 1e9, 1e9], dam = 1}) => {
  const f = useCurrentFrame(), troi = Math.sin(f / 19) * 14, k = mo.map((t) => interpolate(f, [t, t + 16], [0, 1], {...clamp, easing: ease}));
  const C = '#0d0b15', lac = Math.sin(f / 23) * 6;
  const tay = (gx: number, gy: number, hx: number, hy: number) => <path d={`M ${gx} -212 Q ${gx + (hx - gx) * 0.35} ${gy} ${hx} ${hy}`} fill="none" stroke={C} strokeWidth={24} strokeLinecap="round" />;
  const P: [number, number] = [40 + 118 * k[0], -120 - 116 * k[0] + lac], T: [number, number] = [-40 - 118 * k[1], -120 - 116 * k[1] - lac], U: [number, number] = [lac * 0.7, -416 - 30 * k[2]];
  return (
    <Svg o={dam}><g transform={`translate(${x + troi} ${y - 10 - Math.abs(Math.sin(f / 19)) * 6}) scale(${s})`}>
      <ellipse cx={0} cy={14} rx={56} ry={8} fill="#000" opacity={0.25} />
      {k[2] > 0 ? <g>{tay(18, -330, U[0] + 96, U[1] + 60)}<path d={`M ${U[0] + 96} ${U[1] + 60} L ${U[0]} ${U[1]}`} stroke={C} strokeWidth={22} strokeLinecap="round" /><g transform={`translate(${U[0]} ${U[1]}) scale(.72)`}><QuatK k={k[2]} toi /></g></g> : null}
      <path d="M -44 -222 Q 0 -238 44 -222 Q 40 -150 58 -20 Q 0 0 -58 -20 Q -40 -150 -44 -222 Z" fill={C} />
      <path d="M -16 -26 L -10 2 M 16 -26 L 12 -4" stroke={C} strokeWidth={16} strokeLinecap="round" />
      {tay(38, -150, ...P)}{tay(-38, -150, ...T)}
      <path d="M -80 -300 Q -84 -386 0 -390 Q 84 -386 80 -300 Q 78 -240 88 -190 Q 0 -214 -88 -190 Q -78 -240 -80 -300 Z" fill={C} />
      <g transform={`translate(${P[0]} ${P[1]}) rotate(${70 * k[0] + 20}) scale(.72)`}><QuatK k={k[0]} toi /></g>
      <g transform={`translate(${T[0]} ${T[1]}) rotate(${-70 * k[1] - 20}) scale(.72)`}><QuatK k={k[1]} toi /></g>
    </g></Svg>
  );
};
export const mocF = (f: number, m: Moc) => theoMoc(f, m);

// ---- cánh cổng quán nhỏ xíu ở cuối quảng trường (vẽ đè lên nền quảng trường). mo 0..1; nen: trong có ánh nến, không thì tối om
export const CongNho: React.FC<{mo: Moc; nen?: boolean}> = ({mo, nen = false}) => {
  const f = useCurrentFrame(), k = theoMoc(f, mo), l = 0.85 + 0.15 * Math.sin(f / 4) * Math.sin(f / 7);
  return (
    <Svg>
      {nen ? <><defs><radialGradient id="cn-am"><stop offset={0} stopColor="#ffb84a" stopOpacity={0.6} /><stop offset={1} stopColor="#ffb84a" stopOpacity={0} /></radialGradient></defs><ellipse cx={1360} cy={680} rx={200} ry={170} fill="url(#cn-am)" opacity={l * k} /></> : null}
      <rect x={1322} y={622} width={76} height={117} fill={nen ? '#f0a83c' : '#050409'} />
      {nen ? <g><path d="M 1346 739 V 690 Q 1360 664 1374 690 V 739 Z" fill="#7a4212" />{[1332, 1388].map((x) => <ellipse key={x} cx={x} cy={700} rx={4} ry={9 * l} fill="#fff3b8" />)}<path d="M 1322 739 H 1398 L 1430 772 H 1290 Z" fill="#ffc45a" opacity={0.35 * k} /></g> : null}
      {[0, 1].map((b) => <g key={b} transform={`translate(${b ? 1398 : 1322} 622) scale(${(b ? -1 : 1) * (1 - 0.8 * k)} 1)`}><rect width={38} height={117} fill="#5a211b" stroke={VIEN} strokeWidth={3} /><circle cx={31} cy={60} r={3.5} fill="#c79a3a" /></g>)}
    </Svg>
  );
};

// ======================================================================== đồ của chương 5
const E5 = {...clamp, easing: ease};
const Nen5: React.FC<{c?: string; children?: React.ReactNode}> = ({c = '#efe3c8', children}) => <div style={{position: 'absolute', inset: 0, background: c}}><Svg>{children}</Svg></div>;
const nay5 = (f: number, t: number) => interpolate(f, [t, t + 4, t + 9], [0, 1.18, 1], E5);
// phiếu công tác: có tiền đi, không có tiền về
export const PhieuXe: React.FC = () => {
  const f = useCurrentFrame(), dau = nay5(f, 48);
  return (
    <Nen5 c="#7a5436"><path d="M -20 250 H 1940 M -20 830 H 1940" stroke="#5e3f28" strokeWidth={8} />
      <g transform="translate(960 545) rotate(-3)"><rect x={-590} y={-400} width={1180} height={800} rx={12} fill="#fbf6e6" {...V} strokeWidth={9} /><rect x={-590} y={-400} width={1180} height={130} rx={12} fill="#2f4a6e" {...V} strokeWidth={9} /><ChuT x={0} y={-308} s={76} f="#fff">PHIẾU CÔNG TÁC</ChuT>
        <text x={-520} y={-130} fontFamily="Arial" fontWeight={700} fontSize={84} fill="#1b1414">Lượt đi: đưa tận nơi</text><path d="M 400 -165 l 36 38 l 74 -92" fill="none" stroke="#3f9a4a" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M -520 -70 H 520 M -520 100 H 520" stroke="#b9ad90" strokeWidth={5} strokeDasharray="20 14" /><text x={-520} y={60} fontFamily="Arial" fontWeight={700} fontSize={84} fill="#1b1414">Lượt về:</text>
        <g transform={`translate(190 200) rotate(-8) scale(${dau})`}><rect x={-300} y={-86} width={600} height={172} rx={18} fill="#fbe3dc" stroke="#c22a22" strokeWidth={14} /><ChuT x={0} y={38} s={108} f="#c22a22">TỰ TÚC</ChuT></g></g>
    </Nen5>
  );
};
// nắng trên mặt quảng trường rút dần
export const NangRut: React.FC<{den: number}> = ({den}) => {
  const f = useCurrentFrame(), k = interpolate(f, [0, den], [0, 1], clamp);
  return <Svg><path d={`M -40 1100 V ${800 + 120 * k} L ${1700 - 1500 * k} 760 L ${2000 - 1500 * k} 1100 Z`} fill="#ffd27a" opacity={0.42 * (1 - k * 0.6)} /><rect x={-40} y={-40} width={2000} height={1160} fill="#2a2050" opacity={0.34 * k} /></Svg>;
};
// nhãn chữ bật ra lần lượt: [khung, chữ, x, y]
export const Nhan5: React.FC<{ds: [number, string, number, number][]; s?: number; nen?: string; mau?: string}> = ({ds, s = 60, nen = '#fff6d8', mau = '#c22a22'}) => {
  const f = useCurrentFrame();
  return <Svg>{ds.map(([t, c, x, y]) => { const w = c.length * s * 0.7 + 60; return f < t ? null : <g key={c} transform={`translate(${x} ${y}) scale(${nay5(f, t)}) rotate(-2)`}><rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.55} rx={20} fill={nen} {...V} strokeWidth={7} /><ChuT x={0} y={s * 0.3} s={s} f={mau}>{c}</ChuT></g>; })}</Svg>;
};
// rổ bóng bỏ không: mạng nhện, quả bóng xẹp
export const RoBong: React.FC = () => {
  const f = useCurrentFrame(), xep = interpolate(f, [14, 44], [1, 0.42], E5);
  return (
    <Nen5 c="#c9925c"><rect x={-20} y={790} width={1960} height={320} fill="#a87848" /><path d="M -20 790 H 1940" {...V} />
      <rect x={620} y={300} width={34} height={560} fill="#6b5a4a" {...V} /><rect x={420} y={110} width={440} height={270} rx={10} fill="#f4ead2" {...V} strokeWidth={8} /><rect x={560} y={220} width={160} height={110} fill="none" stroke="#c2463a" strokeWidth={9} /><path d="M 540 372 H 740" stroke="#c2463a" strokeWidth={18} strokeLinecap="round" /><path d="M 552 380 L 580 500 M 728 380 L 700 500 M 590 380 L 640 500 M 690 380 L 610 490 M 566 440 H 714" stroke="#fff" strokeWidth={6} />
      <g stroke="#fff" strokeWidth={4} opacity={0.85} fill="none"><path d="M 420 380 L 540 372 M 420 380 L 600 470 M 420 380 L 480 540 M 470 377 Q 480 410 452 440 M 508 374 Q 530 440 466 500" /></g>
      <g transform={`translate(${490 + 14 * Math.sin(f / 14)} 560)`}><path d="M 0 -60 V -20" stroke="#fff" strokeWidth={3} /><circle r={20} fill="#2a2329" {...V} strokeWidth={4} /><path d="M -18 -8 L -40 -22 M -18 6 L -42 14 M 18 -8 L 40 -22 M 18 6 L 42 14" {...V} strokeWidth={5} /></g>
      <g transform={`translate(1270 870) scale(${1 + (1 - xep) * 0.35} ${xep})`}><circle cy={-120} r={120} fill="#e07b3a" {...V} strokeWidth={9} /><path d="M -120 -120 H 120 M 0 -240 V 0 M -88 -204 Q -30 -120 -88 -36 M 88 -204 Q 30 -120 88 -36" fill="none" stroke={VIEN} strokeWidth={7} /></g>
      {f > 12 && f < 50 ? [0, 1, 2].map((i) => <path key={i} d={`M ${1400 + i * 14 + (f % 9) * 4} ${800 - i * 34} q 40 -14 70 0`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />) : null}
    </Nen5>
  );
};
// túi tiền lẻ, hai cái bánh bao
export const HaiBanh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Nen5 c="#5a3d2c"><circle cx={960} cy={560} r={620} fill="#7a5436" opacity={0.7} />
      {Array.from({length: 11}, (_, i) => { const t = i * 2.4, k = interpolate(f, [t, t + 9], [0, 1], E5); return <g key={i} opacity={k} transform={`translate(${520 + ((i * 197) % 880)} ${200 + ((i * 83) % 150) - (1 - k) * 200}) rotate(${i * 37})`}>{i % 3 ? <><circle r={38} fill="#d9b43a" {...V} /><circle r={26} fill="none" stroke="#a8842a" strokeWidth={4} /></> : <rect x={-76} y={-34} width={152} height={68} rx={6} fill={i % 2 ? '#a8c48a' : '#d99aa0'} {...V} />}</g>; })}
      {([[640, 34, 'NHÂN THỊT', true], [1280, 50, 'KHÔNG NHÂN', false]] as const).map(([x, t, c, thit]) => (f < t ? null : <g key={c} transform={`translate(${x} 690) scale(${nay5(f, t)})`}>
        <path d="M -190 60 Q -210 -150 0 -170 Q 210 -150 190 60 Q 160 110 0 110 Q -160 110 -190 60 Z" fill="#fdf6e6" {...V} strokeWidth={9} /><path d="M 0 -164 Q -30 -110 -90 -104 M 0 -164 Q 6 -110 -10 -84 M 0 -164 Q 40 -116 92 -110" fill="none" stroke="#cbbf9f" strokeWidth={8} strokeLinecap="round" />
        {thit ? <ellipse cx={0} cy={10} rx={62} ry={38} fill="#9a5a38" {...V} /> : <ellipse cx={0} cy={10} rx={62} ry={38} fill="none" stroke="#8a8478" strokeWidth={6} strokeDasharray="14 12" />}
        <ChuT x={0} y={210} s={62} f="#fff6d8" vien="#1b1414">{c}</ChuT></g>))}
    </Nen5>
  );
};
// sổ nợ: ô "Bảo người khác khỏi trả" từ 0 thành 1
export const SoKhoi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Nen5 c="#4a3a30"><g transform="translate(960 560) rotate(2)"><rect x={-620} y={-400} width={1240} height={800} rx={16} fill="#f6f1e2" {...V} strokeWidth={9} /><path d="M -560 -200 H 560 M -560 0 H 560 M -560 200 H 560" stroke="#c3d0dc" strokeWidth={5} /><ChuT x={0} y={-276} s={84} f="#23304f">SỔ CẢ ĐỜI CỦA QUÝ</ChuT>
      <text x={-540} y={-60} fontFamily="Arial" fontWeight={700} fontSize={70} fill="#1b1414">Xin khất nợ</text><text x={540} y={-60} textAnchor="end" fontFamily="Arial" fontWeight={700} fontSize={70} fill="#1b1414">vô số lần</text>
      <text x={-540} y={140} fontFamily="Arial" fontWeight={700} fontSize={70} fill="#c22a22">Bảo người ta khỏi trả</text>
      <g transform={`translate(480 118) scale(${f < 34 ? 1 : nay5(f, 34)})`}><circle r={74} fill="#fff6d8" stroke="#c22a22" strokeWidth={9} /><ChuT x={0} y={38} s={106} f="#c22a22">{f < 34 ? '0' : '1'}</ChuT></g></g></Nen5>
  );
};
// bánh bẻ đôi: nửa nhiều thịt được đẩy về phía người xem (phần của Quý)
export const BanhDoi: React.FC = () => {
  const f = useCurrentFrame(), t = interpolate(f, [8, 26], [0, 1], E5), d = interpolate(f, [48, 80], [0, 1], E5);
  const tay = (dd: string, c: string) => <><path d={dd} stroke={VIEN} strokeWidth={156} fill="none" strokeLinecap="round" /><path d={dd} stroke={c} strokeWidth={138} fill="none" strokeLinecap="round" /></>;
  const nua = (b: 1 | -1, thit: number) => <g><path d={`M ${-b * 8} -200 Q ${b * 240} -210 ${b * 236} 20 Q ${b * 210} 150 ${-b * 8} 140 Q ${b * 30} 60 ${-b * 10} -30 Q ${b * 24} -120 ${-b * 8} -200 Z`} fill="#fdf6e6" {...V} strokeWidth={9} /><ellipse cx={b * 30} cy={-20} rx={36 + thit * 62} ry={48 + thit * 74} fill="#8a4a2c" {...V} strokeWidth={6} />{thit ? [[10, -70], [66, -30], [20, 20], [74, 30]].map(([x, y]) => <circle key={x} cx={b * x} cy={y} r={13} fill="#c98a5a" />) : null}</g>;
  return (
    <Nen5 c="#4a3020"><circle cx={960} cy={500} r={700} fill="#c9843a" opacity={0.4} />
      <g transform={`translate(${1010 + 90 * t} ${470})`}><g transform={`rotate(${10 * t})`}>{nua(1, 0)}</g>{tay('M 1100 420 Q 520 300 196 60', '#d8413c')}<circle cx={190} cy={56} r={82} fill="#fbe0c8" {...V} strokeWidth={8} /></g>
      <g transform={`translate(${900 - 90 * t - 230 * d} ${470 + 130 * d}) scale(${1 + 0.24 * d})`}><g transform={`rotate(${-10 * t})`}>{nua(-1, 1)}</g><g opacity={1 - d * 0}>{tay('M 1290 560 Q 500 560 -60 170', '#d8413c')}<circle cx={-70} cy={164} r={82} fill="#fbe0c8" {...V} strokeWidth={8} /></g></g>
      {[0, 1, 2].map((i) => { const u = ((f + i * 22) % 66) / 66; return <path key={i} d={`M ${760 + i * 130} ${240 - u * 130} q -30 -40 0 -80 q 30 -40 0 -80`} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.5 * Math.sin(Math.PI * u)} />; })}
    </Nen5>
  );
};
// cánh cổng nhìn gần: hé ra, đầu Trác thò ra. mo: độ hé 0..1; mat: nét mặt; ra: đầu thò ra 0..1
export const CongHe: React.FC<{mo: Moc; ra?: Moc; bieu?: [number, BieuCam][]; rung?: number}> = ({mo, ra = [[0, 0]], bieu = [[0, 'gian']], rung = 1e9}) => {
  const f = useCurrentFrame(), k = theoMoc(f, mo), r = theoMoc(f, ra), sh = f >= rung ? Math.sin(f * 2.4) * 14 * Math.max(0, 1 - (f - rung) / 20) : 0;
  const ca = (b: 1 | -1) => (
    <g transform={`translate(${960 + b * 540} 0) scale(${1 - k * 0.42} 1)`}><rect x={b > 0 ? -540 : 0} y={40} width={540} height={1080} fill="#8a2a20" {...V} strokeWidth={9} />{[0, 1, 2, 3].flatMap((i) => [0, 1, 2].map((j) => <circle key={`${i}${j}`} cx={-b * (120 + j * 140)} cy={190 + i * 220} r={22} fill="#d9b43a" {...V} />))}<g transform={`translate(${-b * 480} 620)`}><circle r={34} fill="#d9b43a" {...V} /><circle cy={48} r={44} fill="none" stroke={VIEN} strokeWidth={20} /><circle cy={48} r={44} fill="none" stroke="#d9b43a" strokeWidth={10} /></g></g>
  );
  return (
    <div style={{position: 'absolute', inset: 0, background: '#5a4048', transform: `translateX(${sh}px)`}}>
      <Svg><rect x={420} y={40} width={1080} height={1080} fill="#0a0810" /></Svg>
      {r > 0.01 ? <div style={{position: 'absolute', inset: 0, clipPath: 'inset(0 0 0 0)'}}><div style={{position: 'absolute', inset: 0, translate: `0 ${(1 - r) * 40}px`, opacity: Math.min(1, r * 2)}}><NguoiPhang x={960} y={1240} s={1.75} vai="hm001-trac" seed="trac" bieu={bieu} quay={-0.3} nhin={[[0, -0.8]]} tayT={4} tayP={4} anhSang={null} /></div></div> : null}
      <Svg>{ca(-1)}{ca(1)}<path d="M 420 1120 V 40 H 1500 V 1120" fill="none" stroke="#3a2226" strokeWidth={56} />{f >= rung && f < rung + 22 ? [-1, 1].map((b) => [0, 1, 2].map((i) => <circle key={`${b}${i}`} cx={960 + b * (70 + i * 90 + (f - rung) * 9)} cy={1000 - i * 40} r={26 + (f - rung) * 2} fill="#d8c8b0" opacity={0.6 * (1 - (f - rung) / 22)} />)) : null}</Svg>
    </div>
  );
};
// sau cánh cổng: then cài, Trác đẩy cái tủ chặn cửa
export const ChanCua: React.FC = () => {
  const f = useCurrentFrame(), th = interpolate(f, [4, 14], [0, 1], E5), x = interpolate(f, [22, 62], [1560, 1010], E5), r = f > 22 && f < 62 ? Math.sin(f * 1.7) * 3 : 0;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#3a3038'}}>
      <Svg><rect x={-20} y={920} width={1960} height={200} fill="#4a3c3a" {...V} /><rect x={380} y={110} width={700} height={820} fill="#6b2a22" {...V} strokeWidth={9} /><path d="M 730 110 V 930 M 380 330 H 1080 M 380 730 H 1080" stroke="#3a1512" strokeWidth={10} />{[470, 990].map((q) => <rect key={q} x={q - 34} y={486} width={68} height={98} rx={8} fill="#c79a3a" {...V} />)}<rect x={420 - 460 * (1 - th)} y={510} width={620} height={50} rx={10} fill="#a8794a" {...V} strokeWidth={8} /></Svg>
      <NguoiPhang x={[[22, 1900], [62, 1352]]} y={960} s={1.25} vai="hm001-trac" seed="trac" bieu={[[0, 'coNen']]} quay={-0.8} nhin={[[0, -1]]} tayT={86} tayP={-60} moHoi={[[0, 1e6]]} anhSang={null} />
      <Svg><g transform={`translate(${x} 960) rotate(${r})`}><rect x={-230} y={-620} width={460} height={620} rx={12} fill="#8a5a34" {...V} strokeWidth={9} /><path d="M 0 -590 V -30 M -200 -590 H 200" {...V} strokeWidth={6} />{[-26, 26].map((q) => <circle key={q} cx={q} cy={-300} r={13} fill="#d9b43a" {...V} />)}</g>{f > 22 && f < 66 ? [0, 1, 2].map((i) => <circle key={i} cx={x + 250 + i * 34} cy={952 - ((f * 3 + i * 12) % 34)} r={16} fill="#cdbfae" opacity={0.6} />) : null}</Svg>
    </div>
  );
};
// biển cấm mở loa sau mười giờ
export const BienCam: React.FC = () => {
  const f = useCurrentFrame(), g = Math.max(0, 1 - f / 26) * Math.sin(f / 2.4) * 7;
  return <Nen5 c="#1a2140"><rect x={930} y={640} width={60} height={500} fill="#5a5d6a" {...V} /><g transform={`rotate(${g} 960 700)`}><rect x={520} y={110} width={880} height={610} rx={36} fill="#f4f1ea" {...V} strokeWidth={11} /><g transform="translate(740 420)"><path d="M -76 -40 H -20 L 50 -100 V 100 L -20 40 H -76 Z" fill="#33353f" {...V} /><path d="M 78 -50 Q 110 0 78 50" fill="none" stroke="#33353f" strokeWidth={14} /><circle r={150} fill="none" stroke="#d0262e" strokeWidth={26} /><path d="M -106 -106 L 106 106" stroke="#d0262e" strokeWidth={26} /></g><ChuT x={1130} y={370} s={74} f="#1b1414">CẤM LOA</ChuT><ChuT x={1130} y={510} s={118} f="#d0262e">22:00</ChuT></g></Nen5>;
};
// ba dì ở hàng đầu cùng nhét tai nghe
export const DeoTai: React.FC<{tu: number}> = ({tu}) => {
  const f = useCurrentFrame(), k: Moc = [[tu - 16, 0], [tu - 4, 0.72], [tu + 8, 0.72], [tu + 20, 0]];
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#1a2140, #3a3a56)'}}>
      {([[360, 'hm001-di-1'], [960, 'hm001-di-4'], [1560, 'hm001-di-3']] as const).map(([x, v]) => <NguoiPhang key={v} x={x} y={1140} s={1.75} vai={v} seed={v} bieu={[[0, 'thuong'], [tu + 6, 'nheNhom']]} nhin={0} tayMat={{T: k, P: k}} anhSang={null} />)}
      {f >= tu ? <Svg>{[360, 960, 1560].flatMap((x) => [-1, 1].map((b) => <g key={`${x}${b}`} transform={`translate(${x + b * 172} 610)`}><circle r={27} fill="#fff" {...V} strokeWidth={6} /><rect x={-9} y={14} width={18} height={50} rx={9} fill="#fff" {...V} strokeWidth={5} /></g>))}</Svg> : null}
    </div>
  );
};
// cái loa: đèn đỏ tắt, nhạc tắt
export const LoaTat: React.FC<{tat: number}> = ({tat}) => {
  const f = useCurrentFrame(), b = f < tat, r = b ? 1 + 0.07 * Math.abs(Math.sin(f / 3)) : 1;
  return <Nen5 c="#171a30"><rect x={-20} y={900} width={1960} height={220} fill="#2a2c44" /><g transform="translate(960 960) scale(2.9)"><rect x={-96} y={-272} width={192} height={254} rx={18} fill="#2a2a33" {...V} strokeWidth={3} /><g transform={`translate(0 -185) scale(${r})`}><circle r={60} fill="#15141a" {...V} strokeWidth={3} /><circle r={24} fill="#4a4a55" /></g><g transform={`translate(0 -72) scale(${r})`}><circle r={36} fill="#15141a" {...V} strokeWidth={3} /><circle r={14} fill="#4a4a55" /></g><circle cx={76} cy={-252} r={8} fill={b ? '#ff4a4a' : '#4a2226'} />{b ? <circle cx={76} cy={-252} r={17} fill="#ff4a4a" opacity={0.3} /> : null}</g>
    {b ? [0, 1, 2, 3].map((i) => <text key={i} x={[520, 1330, 430, 1440][i]} y={[420, 380, 640, 660][i] - (f % 20) * 3} fontSize={110} fill="#ffd0ea" stroke={VIEN} strokeWidth={6} paintOrder="stroke">♪</text>) : null}</Nen5>;
};
// núm vặn dùi cui: vặn xuống nấc nhỏ nhất
export const NacNho: React.FC = () => {
  const f = useCurrentFrame(), g = interpolate(f, [8, 34], [70, -70], E5), l = Math.sin(f / 3) * 2;
  return <Nen5 c="#26304a"><g transform="translate(960 640)"><rect x={-420} y={-1000} width={840} height={2000} rx={90} fill="#33353f" {...V} strokeWidth={12} /><rect x={-420} y={-560} width={840} height={150} fill="#f4d13a" {...V} strokeWidth={9} />
    {([[-70, 'NHỎ'], [0, 'VỪA'], [70, 'TO']] as const).map(([a, c]) => { const t = (a * Math.PI) / 180, on = Math.abs(g - a) < 12; return <g key={c} transform={`translate(${Math.sin(t) * 300} ${-Math.cos(t) * 270})`}><ChuT x={0} y={20} s={on ? 86 : 60} f={on ? '#ffe27a' : '#8a8f9a'}>{c}</ChuT></g>; })}
    <circle r={176} fill="#5a5d6a" {...V} strokeWidth={11} /><g transform={`rotate(${g + l})`}><rect x={-26} y={-168} width={52} height={190} rx={22} fill="#d0262e" {...V} strokeWidth={8} /></g></g>
    <g transform={`translate(${1230 - (70 - g) * 0.4} 760) rotate(${g * 0.15})`}><path d="M 60 40 Q 400 220 900 330" stroke={VIEN} strokeWidth={200} fill="none" /><path d="M 60 40 Q 400 220 900 330" stroke="#262833" strokeWidth={180} fill="none" /><circle r={104} fill="#f3d2b2" {...V} strokeWidth={9} /></g></Nen5>;
};
// cửa sổ nhà bên: bật đèn, mở ra định mắng, thấy dì Loa thì đóng vào
export const NhaMang: React.FC = () => {
  const f = useCurrentFrame(), mo = theoMoc(f, [[12, 0], [22, 1], [92, 1], [104, 0]]), sang = f >= 4;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#4a4258'}}><Svg>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M -20 ${120 + i * 180} H 1940`} stroke="#3d364a" strokeWidth={6} />)}{[170, 1750].map((x, i) => <g key={x}><rect x={x - 130} y={300} width={260} height={420} fill={f >= 10 + i * 9 ? '#ffd873' : '#1b2038'} {...V} strokeWidth={8} /><path d={`M ${x} 300 V 720 M ${x - 130} 510 H ${x + 130}`} {...V} /></g>)}<rect x={560} y={150} width={800} height={720} fill={sang ? '#ffd873' : '#1b2038'} {...V} strokeWidth={10} /></Svg>
      {mo > 0.3 ? <div style={{position: 'absolute', left: 565, top: 155, width: 790, height: 710, overflow: 'hidden'}}><div style={{position: 'absolute', left: -565, top: -155, width: 1920, height: 1080}}><NguoiPhang x={960} y={1040} s={1.5} vai="dv-ong-cu" seed="cn" bieu={[[0, 'gian'], [58, 'soLang'], [84, 'cuoiGuong']]} nhin={[[0, 0], [50, 0], [60, 0.8]]} nhinY={[[0, 0], [50, 0], [60, 0.7]]} noi={[[26, 50]]} tayP={[[24, 40], [32, 130], [56, 130], [66, 20]]} anhSang={null} /></div></div> : null}
      <Svg>{[-1, 1].map((b) => <g key={b} transform={`translate(${960 + b * 400} 0) scale(${b * (1 - 1.5 * mo)} 1)`}><rect x={-400} y={150} width={400} height={720} fill="#6f8896" {...V} strokeWidth={9} /><path d="M -400 510 H 0 M -200 150 V 870" {...V} strokeWidth={9} /></g>)}<rect x={510} y={866} width={900} height={44} rx={8} fill="#8a7a70" {...V} strokeWidth={8} /></Svg></div>
  );
};
// chiếc quạt thứ hai mươi mốt rơi xuống mặt đá
export const QuatRoi: React.FC<{cham: number}> = ({cham}) => {
  const f = useCurrentFrame(), k = (cham <= 0 ? 1 : interpolate(f, [0, cham], [0, 1], clamp)), n = f > cham ? Math.sin((f - cham) / 2.6) * 7 * Math.max(0, 1 - (f - cham) / 26) : 0, x = 960 + Math.sin(k * 7) * 150 * (1 - k), y = -160 + 950 * k * k;
  return <Svg><ellipse cx={960} cy={830} rx={60 + 210 * k} ry={16 + 34 * k} fill="#000" opacity={0.45 * k} /><g transform={`translate(${x} ${y + (f > cham ? 50 : 0)}) scale(1.7 ${1.7 - 1.05 * interpolate(k, [0.86, 1], [0, 1], clamp)}) rotate(${interpolate(k, [0, 0.9, 1], [-50, 20, 64], clamp) + n})`}><QuatK k={1} toi={false} /></g></Svg>;
};
// đếm lần làm lại
export const DemLan: React.FC<{den: number; toi: number}> = ({den, toi}) => { const f = useCurrentFrame(), n = Math.min(toi, Math.floor(1 + (f / den) * toi)); return <Svg><g transform={`translate(960 210) scale(${1 + 0.1 * Math.max(0, 1 - (f % 3) / 3)})`}><ChuT x={0} y={40} s={150} f="#ffe27a" vien="#1b1414">{`Lần ${n}`}</ChuT></g></Svg>; };
// khe cổng: hai mép cửa tối hai bên. ho: nửa bề rộng khe
export const KheCong: React.FC<{ho: Moc}> = ({ho}) => { const f = useCurrentFrame(), h = theoMoc(f, ho); return <Svg>{[-1, 1].map((b) => <g key={b}><rect x={b < 0 ? -1100 + 960 - h : 960 + h} y={-60} width={1100} height={1200} fill="#4a1a16" {...V} strokeWidth={12} /><rect x={b < 0 ? 960 - h - 60 : 960 + h} y={-60} width={60} height={1200} fill="#6b2a22" {...V} strokeWidth={8} />{[200, 480, 760].map((y) => <circle key={y} cx={960 + b * (h + 180)} cy={y} r={30} fill="#a8842a" {...V} />)}</g>)}</Svg>; };
// pho tượng tự xoay lưng: quay 0 (mặt ra ngoài) .. 1 (lưng ra ngoài), giật từng nấc
export const TuongQuay: React.FC<{x: number; y: number; s: number; tu: number; den: number}> = ({x, y, s, tu, den}) => {
  const f = useCurrentFrame(), th = interpolate(f, [tu, den], [0, 1], clamp), n = 9, k = (Math.floor(th * n) + interpolate(th * n - Math.floor(th * n), [0, 0.45], [0, 1], E5)) / n, dang = f > tu && f < den, r = dang ? Math.sin(f * 2.3) * 1.6 : 0, a = Math.min(1, k) * Math.PI, dx = Math.sin(a) * 66, thay = Math.cos(a) > 0.02, w = Math.max(0.08, Math.abs(Math.cos(a)));
  return (
    <Svg><g transform={`translate(${x + r} ${y}) scale(${s})`}>
      <rect x={-130} y={-84} width={260} height={84} fill="#6b4630" {...V} /><rect x={-150} y={-108} width={300} height={30} rx={6} fill="#8a6040" {...V} />
      <path d="M -126 -108 Q -120 -330 -56 -372 H 56 Q 120 -330 126 -108 Z" fill="#b08a3a" {...V} /><path d={`M ${-60 + dx * 0.4} -330 Q ${-80 + dx * 0.6} -220 ${-74 + dx * 0.4} -112 M ${60 + dx * 0.4} -330 Q ${80 + dx * 0.2} -220 ${74 + dx * 0.4} -112`} fill="none" stroke="#8a6420" strokeWidth={5} />
      <circle cy={-438} r={78} fill="#c39c45" {...V} /><circle cx={0} cy={-526} r={28} fill="#8c6c2a" {...V} />
      {thay ? <g transform={`translate(${dx} 0) scale(${w} 1)`}><path d="M -44 -446 q 16 12 32 0 M 12 -446 q 16 12 32 0 M -18 -402 q 18 10 36 0 M -46 -470 h 34 M 12 -470 h 34" fill="none" stroke={VIEN} strokeWidth={6} strokeLinecap="round" /><path d="M -34 -392 Q 0 -300 34 -392" fill="#e9dcc0" {...V} strokeWidth={4} /><path d="M -46 -250 Q 0 -220 46 -250" fill="none" stroke="#8a6420" strokeWidth={8} strokeLinecap="round" /></g> : <g transform={`translate(${-dx} 0) scale(${w} 1)`}><path d="M -56 -410 Q 0 -388 56 -410" fill="none" stroke="#8a6420" strokeWidth={6} /><path d="M 0 -360 V -120" stroke="#8a6420" strokeWidth={6} /></g>}
      {dang ? [-1, 1].flatMap((b) => [0, 1, 2].map((i) => { const u = ((f + i * 7) % 21) / 21; return <circle key={`${b}${i}`} cx={b * (130 + u * 60)} cy={-92 - i * 8 + u * 30} r={8 + u * 14} fill="#d8c8b0" opacity={0.6 * (1 - u)} />; })) : null}
    </g></Svg>
  );
};
// điện chính nhìn từ khe cổng: ba pho tượng cùng tự xoay lưng
export const DienXoay: React.FC<{tu: number; den: number}> = ({tu, den}) => {
  const f = useCurrentFrame(), l = 1 + 0.12 * Math.sin(f / 4);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Nen5 c="#7a4a38"><rect x={-20} y={810} width={1960} height={300} fill="#5a3a2c" {...V} />{[80, 700, 1220, 1840].map((x) => <rect key={x} x={x - 34} y={-20} width={68} height={840} fill="#6b2f26" {...V} />)}<path d="M -20 900 H 1940 M -20 1000 H 1940" stroke="#432a20" strokeWidth={6} /></Nen5>
      <TuongQuay x={430} y={840} s={1.02} tu={tu + 5} den={den + 5} /><TuongQuay x={1490} y={840} s={1.02} tu={tu + 9} den={den + 9} /><TuongQuay x={960} y={860} s={1.3} tu={tu} den={den} />
      <Svg><defs><radialGradient id="dx-am"><stop offset={0} stopColor="#ffc45a" stopOpacity={0.55} /><stop offset={1} stopColor="#ffb84a" stopOpacity={0} /></radialGradient></defs>{[210, 690, 1230, 1710].map((x) => <g key={x}><circle cx={x} cy={800} r={230} fill="url(#dx-am)" /><rect x={x - 15} y={830} width={30} height={130} rx={6} fill="#b8362e" {...V} /><path transform={`translate(${x} 830) scale(1 ${l})`} d="M 0 0 Q -20 -18 -10 -42 Q -4 -56 0 -72 Q 4 -56 10 -42 Q 20 -18 0 0 Z" fill="#ffb03a" stroke="#c2562a" strokeWidth={3} /></g>)}</Svg>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 60%, rgba(24,20,50,0.12) 20%, rgba(12,10,30,0.72) 100%)'}} />
    </div>
  );
};
