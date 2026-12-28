// Đồ và động tác riêng của chương 1 hm001. Máy quay đứng yên nên mọi chuyển động nằm ở đây và ở nhân vật.
// Thời gian trong file này là khung hình tính từ đầu nhịp.
import React from 'react';
import {AbsoluteFill, Easing, Freeze, interpolate, random, useCurrentFrame} from 'remotion';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import type {BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import type {Tg, ThemCtx, Them} from '../../../hoat-hinh/phang/nhip';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import {BinhCuuHoa, DuiCuiTem, TiaDien} from './do-hm001';

const V = {stroke: VIEN, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const PHONT = 'Arial, "Segoe UI", sans-serif';
type Pr<T> = React.ComponentProps<React.FC<T>>;
export type PropsNguoi = Pr<React.ComponentProps<typeof NguoiPhang>>;

export const Svg: React.FC<{children: React.ReactNode; o?: number}> = ({children, o}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>{children}</svg>
);
export const Dat: React.FC<{x: number; y: number; s?: number; xoay?: number; lat?: boolean; children: React.ReactNode}> = ({x, y, s = 1, xoay = 0, lat, children}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${lat ? -s : s} ${s})`}>{children}</g></Svg>
);
export const ChuT: React.FC<{x: number; y: number; s: number; f?: string; vien?: string; children: React.ReactNode; dam?: number}> = ({x, y, s, f = VIEN, vien, children, dam = 900}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={PHONT} fontWeight={dam} fontSize={s} fill={f} stroke={vien} strokeWidth={vien ? s / 6 : 0} paintOrder="stroke" strokeLinejoin="round">{children}</text>
);
// nảy ra khi xuất hiện
export const nay = (f: number, tu: number) => interpolate(f, [tu, tu + 5, tu + 10], [0, 1.15, 1], {...clamp, easing: ease});
export const Nay: React.FC<{tu: number; den?: number; x: number; y: number; children: React.ReactNode}> = ({tu, den = 1e9, x, y, children}) => {
  const f = useCurrentFrame();
  if (f < tu || f >= den) return null;
  return <Svg><g transform={`translate(${x} ${y}) scale(${nay(f, tu)})`}>{children}</g></Svg>;
};

// ---------------------------------------------------------------- lớp chữ, bộ đếm (dùng trong `them`)
type Muc = [Tg, string];
const HienTai: React.FC<ThemCtx & {ds: Muc[]; ve: (chu: string, f: number, tu: number) => React.ReactNode; giu?: number}> = ({at, ds, ve, giu = 1e9}) => {
  const f = useCurrentFrame();
  const k = ds.map(([t]) => at(t)).reduce((a, m, i) => (f >= m ? i : a), -1);
  if (k < 0) return null;
  const tu = at(ds[k][0]);
  return f - tu > giu ? null : <>{ve(ds[k][1], f, tu)}</>;
};
// số đếm to ở góc phải trên
export const dem = (ds: Muc[], giu?: number, x = 1690, y = 210): Them => ({loai: 'C', lop: 'man', C: (c) => (
  <HienTai {...c} ds={ds} giu={giu} ve={(chu, f, tu) => <Svg><g transform={`translate(${x} ${y}) scale(${nay(f, tu)})`}><circle r={104} fill="#fff6d8" {...V} strokeWidth={9} /><ChuT x={0} y={chu.length > 1 ? 40 : 46} s={chu.length > 1 ? 112 : 132} f="#c22a22">{chu}</ChuT></g></Svg>} />
)});
// bảng đếm số lần chích: dùi cui nhỏ và con số
export const demChich = (n: number, tu: Tg = 0): Them => ({loai: 'C', lop: 'man', C: (c) => {
  const f = useCurrentFrame(), a = c.at(tu);
  if (f < a) return null;
  return (
    <Svg><g transform={`translate(1660 150) scale(${tu === 0 ? 1 : nay(f, a)})`}>
      <rect x={-190} y={-74} width={380} height={148} rx={26} fill="#ffd93b" {...V} strokeWidth={8} />
      <path d="M -128 -52 L -164 10 H -138 L -152 54 L -104 -10 H -130 L -112 -52 Z" fill="#fff" {...V} />
      <ChuT x={-20} y={18} s={48}>CHÍCH</ChuT><ChuT x={126} y={34} s={96} f="#c22a22">{n}</ChuT>
    </g></Svg>
  );
}});
// lời thoại, tiếng động nhỏ: chữ tay trong bong bóng
export const thoai = (chu: string, tu: Tg, den: Tg, x: number, y: number, o: {w?: number; co?: number; duoi?: number} = {}): Them => ({loai: 'C', lop: 'man', C: (c) => {
  const f = useCurrentFrame(), a = c.at(tu), b = c.at(den);
  if (f < a || f >= b) return null;
  const dong = chu.split('|'), co = o.co ?? 54, w = o.w ?? Math.max(...dong.map((d) => d.length)) * co * 0.52 + 90, h = dong.length * co * 1.2 + 56, d = o.duoi ?? 0;
  return (
    <Svg><g transform={`translate(${x} ${y}) scale(${nay(f, a)})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={40} fill="#fffdf4" {...V} strokeWidth={6} />
      {d ? <path d={`M ${d * w * 0.18 - 24} ${h / 2 - 4} L ${d * w * 0.3} ${h / 2 + 54} L ${d * w * 0.18 + 28} ${h / 2 - 4}`} fill="#fffdf4" {...V} strokeWidth={6} /> : null}
      {dong.map((t, i) => <text key={i} y={(i - (dong.length - 1) / 2) * co * 1.2 + co * 0.33} textAnchor="middle" fontFamily={chuTay} fontWeight={700} fontSize={co} fill={VIEN}>{t}</text>)}
    </g></Svg>
  );
}});
export const chuTo = (chu: string, tu: Tg, den: Tg, x = 960, y = 180, co = 84, xoay = -3, mau?: string): Them => ({loai: 'chu', chu, tu, den, x, y, co, xoay, mau});
export const lop = (C: React.FC<ThemCtx>, l: 'may' | 'man' = 'may'): Them => ({loai: 'C', C, lop: l});
// phủ màu cả khung: tối dần hoặc nhuộm nâu hồi ức
export const phuToi = (moc: [Tg, number][], mau = '#07060c'): Them => lop(({at}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: mau, opacity: theoMoc(f, moc.map(([t, o]) => [at(t), o]))}} />;
}, 'man');
export const NAU: Them = lop(() => <><AbsoluteFill style={{background: '#b98a50', mixBlendMode: 'color', opacity: 0.72}} /><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(246,226,180,0.16) 40%, rgba(70,40,16,0.55) 100%)'}} /></>, 'man');

// ---------------------------------------------------------------- người đi theo đường gấp khúc (bậc thang, chạy, rơi)
export const Di: React.FC<{duong: [number, number, number][]; xoay?: Moc; quanh?: number; deu?: boolean} & Omit<PropsNguoi, 'x' | 'y'>> = ({duong, xoay, quanh = 0, deu, ...p}) => {
  const f = useCurrentFrame();
  const e = deu ? Easing.linear : ease;
  const y0 = duong[0][2];
  const x = theoMoc(f, duong.map(([t, a]) => [t, a]), e), dy = theoMoc(f, duong.map(([t, , b]) => [t, b]), e) - y0;
  const xTruoc = theoMoc(f - 1, duong.map(([t, a]) => [t, a]), e), xSau = theoMoc(f + 1, duong.map(([t, a]) => [t, a]), e);
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${x}px ${y0 + quanh}px`, transform: `translateY(${dy}px) rotate(${xoay ? theoMoc(f, xoay) : 0}deg)`}}>
      <NguoiPhang {...p} x={xSau === xTruoc ? x : [[f - 1, xTruoc], [f, x], [f + 1, xSau]]} y={y0} />
    </div>
  );
};

// Khang khiêu vũ với bình: mỗi vòng xoay T khung, hết vòng thì bước lên một bậc
export const KhangNhay: React.FC<{cho: [number, number][]; T?: number; tu0?: number; s?: number; vai?: string; ao?: boolean; dau?: number}> = ({cho, T = 62, s = 1, vai = 'hm001-khang', ao = false, dau = 0}) => {
  const f = useCurrentFrame() + dau * T;
  const vong = Math.min(cho.length - 1, Math.floor(f / T)), p = vong >= cho.length - 1 ? ((f % T) / T) : (f % T) / T;
  const buoc = interpolate(p, [0.72, 1], [0, 1], {...clamp, easing: ease});
  const [xa, ya] = cho[vong], [xb, yb] = cho[Math.min(cho.length - 1, vong + 1)];
  const x = xa + (xb - xa) * buoc, y = ya + (yb - ya) * buoc - Math.sin(Math.PI * buoc) * 22 - Math.abs(Math.sin(p * Math.PI * 4)) * 7;
  const g = p * Math.PI * 2, c = Math.cos(g), sn = Math.sin(g);
  const bx = Math.sin(g + 0.8) * 104 * s, truoc = Math.cos(g + 0.8) > -0.15;
  const binh = <Dat x={x + bx} y={y - 26 * s} s={0.94 * s} xoay={sn * 7} lat={bx < 0}><BinhCuuHoa mac={ao ? 'ao' : 'khong'} /></Dat>;
  return (
    <>
      {truoc ? null : binh}
      <NguoiPhang x={x} y={y} s={s} vai={vai} seed="khang" quay={sn * 0.95} nhin={sn} lung={c < -0.35} tayT={bx < 0 ? 62 : 34} tayP={bx < 0 ? 34 : 62} bieu={[[0, 'cuoiTuoi']]} />
      {truoc ? binh : null}
    </>
  );
};
// Tim bay lên từ chỗ hôn
export const Tim: React.FC<{x: number; y: number; tu: number}> = ({x, y, tu}) => {
  const f = useCurrentFrame() - tu;
  if (f < 0 || f > 45) return null;
  return <Svg o={interpolate(f, [30, 45], [1, 0], clamp)}><g transform={`translate(${x + Math.sin(f / 7) * 14} ${y - f * 3.2}) scale(${nay(f, 0) * 1.1})`}><path d="M 0 30 C -60 -6 -40 -48 0 -20 C 40 -48 60 -6 0 30 Z" fill="#ff5d86" {...V} /></g></Svg>;
};
export const NotNhac: React.FC<{x: number; y: number; n?: number; mau?: string}> = ({x, y, n = 4, mau = '#ffd0ea'}) => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: n}, (_, i) => { const t = ((f + i * 23) % 92) / 92; return <text key={i} x={x + i * 46 - n * 23 + Math.sin(t * 7 + i) * 26} y={y - t * 210} fontSize={64} fontWeight={900} fill={mau} stroke={VIEN} strokeWidth={5} paintOrder="stroke" opacity={Math.sin(Math.PI * t)}>{i % 2 ? '♪' : '♫'}</text>; })}</Svg>;
};

// ---------------------------------------------------------------- cầu thang: đèn, cửa, tầng
const den = (bat: boolean): React.FC => () => {
  const id = React.useId().replace(/:/g, '');
  return (
    <g>
      {bat ? <><defs><radialGradient id={id}><stop offset={0} stopColor="#ffeebb" stopOpacity={0.85} /><stop offset={1} stopColor="#ffdf9a" stopOpacity={0} /></radialGradient></defs><circle cx={0} cy={30} r={330} fill={`url(#${id})`} /></> : null}
      <rect x={-52} y={-24} width={104} height={24} rx={8} fill="#4b5157" {...V} />
      <path d="M -40 0 H 40 Q 40 46 0 48 Q -40 46 -40 0 Z" fill={bat ? '#fff3c4' : '#4a4f58'} {...V} />
      <path d="M -14 0 V 44 M 14 0 V 44" stroke={VIEN} strokeWidth={3} />
    </g>
  );
};
export const DenSang = den(true), DenTat = den(false);
// cánh cửa thoát hiểm trong khung (120..390, 430..1000); mo: 0 đóng, 1 mở toang, thấy ánh hồng của quán
export const CuaThoat: React.FC<{mo: Moc; nhac?: boolean}> = ({mo, nhac = true}) => {
  const f = useCurrentFrame(), k = theoMoc(f, mo, Easing.linear);
  return (
    <Svg>
      <rect x={136} y={446} width={238} height={554} fill={nhac ? '#e2489a' : '#191320'} />
      {nhac ? <path d="M 136 446 L 250 446 L 170 1000 H 136 Z M 300 446 H 374 V 800 Z" fill="#8a5cff" opacity={0.6} /> : null}
      {nhac && k > 0.05 ? <path d="M 150 1000 L 374 1000 L 620 1075 L 200 1075 Z" fill="#ff7ac0" opacity={0.4 * k} /> : null}
      <g transform={`translate(136 446) scale(${1 - 0.86 * k} 1) skewY(${7 * k})`}>
        <rect width={238} height={554} fill="#9aa0a8" {...V} />
        <rect x={24} y={270} width={190} height={24} rx={8} fill="#c2362e" {...V} />
        <rect x={64} y={60} width={110} height={130} rx={8} fill="#5d7078" {...V} />
      </g>
    </Svg>
  );
};
export const SoTang: React.FC<{n: number}> = ({n}) => <g><rect x={-215} y={-70} width={430} height={140} rx={14} fill="#f1eee6" {...V} /><ChuT x={0} y={30} s={84} f="#c2362e">{`TẦNG ${n}`}</ChuT></g>;
// bóng tối dâng từ mép trái dưới lên theo bậc thang; k: 0..1
export const ToiDang: React.FC<{k: Moc}> = ({k}) => {
  const f = useCurrentFrame(), t = theoMoc(f, k), song = (i: number) => Math.sin(f / 13 + i * 1.7) * 16;
  const x = -300 + t * 1900;
  return (
    <Svg>
      <defs><linearGradient id="toi-dang" x1="0" y1="0" x2="1" y2="0"><stop offset={0.72} stopColor="#07060c" stopOpacity={0.93} /><stop offset={1} stopColor="#07060c" stopOpacity={0} /></linearGradient></defs>
      <path d={`M -700 -100 H ${x - 40} ${Array.from({length: 9}, (_, i) => `Q ${x + 60 + song(i)} ${-40 + i * 134} ${x + song(i + 3)} ${34 + i * 134}`).join(' ')} V 1200 H -700 Z`} fill="url(#toi-dang)" />
    </Svg>
  );
};

// ---------------------------------------------------------------- khung vẽ riêng (toàn cảnh nhỏ, trò đùa)
// mặt cắt mười hai tầng cầu thang, chữ Chụt nảy ra từ dưới lên
export const LatCatThang: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#141a30'}}><svg width={1920} height={1080}>
      <rect x={560} y={24} width={800} height={1032} fill="#8fa0a3" {...V} strokeWidth={9} />
      {Array.from({length: 12}, (_, t) => {
        const y = 1056 - t * 86, l = t % 2 ? -1 : 1;
        return (
          <g key={t}>
            <path d={`M 560 ${y} H 1360`} stroke={VIEN} strokeWidth={7} />
            <path d={`M ${960 - l * 280} ${y} ${Array.from({length: 8}, () => `v -10.75 h ${l * 70}`).join(' ')} V ${y} Z`} fill="#7d807e" {...V} strokeWidth={4} />
            <ChuT x={l > 0 ? 620 : 1300} y={y - 24} s={34} f="#40565a">{t + 1}</ChuT>
            <circle cx={960} cy={y - 74} r={8} fill="#fff0b8" />
          </g>
        );
      })}
      {Array.from({length: 12}, (_, t) => { const a = 4 + t * 5, s = nay(f, a); return f < a ? null : <g key={t} transform={`translate(${t % 2 ? 760 + (t * 37) % 90 : 1130 - (t * 41) % 90} ${1012 - t * 86}) rotate(${t % 2 ? -8 : 8}) scale(${s * (1 + 0.07 * Math.sin(f / 5 + t))})`}><ChuT x={0} y={18} s={56} f="#ff7fa6" vien="#1b1414">Chụt</ChuT></g>; })}
    </svg>
      <NguoiPhang x={650} y={1052} s={0.19} vai="hm001-quy" quay={0.7} bieu={[[0, 'buon']]} />
    </AbsoluteFill>
  );
};
// máy bay bay ngang, phi công đọc được chữ trên áo
export const MayBay: React.FC = () => {
  const f = useCurrentFrame(), x = -300 + f * 17;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#141d3c, #33467c)'}}><svg width={1920} height={1080}>
      {Array.from({length: 24}, (_, i) => <circle key={i} cx={random(`s${i}`) * 1920} cy={random(`t${i}`) * 700} r={2 + random(`r${i}`) * 3} fill="#fff4cf" />)}
      {[[300, 260], [820, 340], [1300, 300], [1640, 230]].map(([a, h], i) => <g key={a}><rect x={a - 130} y={1080 - h} width={260} height={h} fill={['#26304f', '#1f2844'][i % 2]} {...V} />{[0, 1, 2, 3].map((j) => <rect key={j} x={a - 90 + (j % 2) * 110} y={1120 - h + Math.floor(j / 2) * 80} width={60} height={42} fill={j % 3 ? '#e9b866' : '#111729'} />)}</g>)}
      {/* cái áo dưới phố: sáng đỏ một góc */}
      <g transform="translate(1080 940)"><circle r={120} fill="#ff5a4a" opacity={0.28} /><rect x={-88} y={-46} width={176} height={92} rx={26} fill="#d8413c" {...V} /><ChuT x={0} y={24} s={66} f="#fff">VIP</ChuT></g>
      <g transform={`translate(${x} ${330 + Math.sin(f / 12) * 12})`}>
        <path d="M -60 20 L -170 130 H -90 L 60 24 Z" fill="#c3cad6" {...V} /><path d="M -270 -30 L -330 -130 H -270 L -200 -30 Z" fill="#d8413c" {...V} />
        <path d="M -300 -30 Q -280 -66 -120 -66 H 170 Q 270 -58 290 0 Q 262 44 150 44 H -140 Q -270 30 -300 -30 Z" fill="#f1eee6" {...V} />
        <path d="M 176 -58 Q 238 -50 262 -20 H 180 Z" fill="#8fc4dc" {...V} />
        {[-150, -90, -30, 30, 90].map((a) => <circle key={a} cx={a} cy={-20} r={17} fill="#ffe7a8" {...V} strokeWidth={4} />)}
        <g transform="translate(120 -190)"><rect x={-88} y={-58} width={176} height={108} rx={34} fill="#fffdf4" {...V} /><path d="M 20 46 L 60 96 L 58 44" fill="#fffdf4" {...V} /><ChuT x={0} y={20} s={64} f="#c22a22">VIP?</ChuT></g>
      </g>
    </svg></AbsoluteFill>
  );
};
// cả tòa nhà mười hai tầng nhìn ngang, Khang tí hon trên nóc
export const ToaNha: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#0f1730, #2b3a68)'}}><svg width={1920} height={1080}>
      <circle cx={1480} cy={190} r={70} fill="#f1e8c8" />
      {[[180, 300], [430, 220], [1420, 260], [1700, 340]].map(([a, h]) => <rect key={a} x={a - 140} y={1040 - h} width={270} height={h} fill="#1b2442" {...V} />)}
      <rect x={-20} y={1036} width={1960} height={60} fill="#3a3d49" {...V} />
      <rect x={700} y={190} width={520} height={850} fill="#4a3a63" {...V} strokeWidth={8} /><rect x={684} y={172} width={552} height={24} fill="#7a6a94" {...V} />
      {Array.from({length: 12}, (_, t) => <g key={t}>{Array.from({length: 5}, (_, i) => <rect key={i} x={738 + i * 94} y={214 + t * 68} width={62} height={40} rx={4} fill={random(`c${t}${i}`) < 0.42 ? '#ffcf6a' : '#2a2140'} {...V} strokeWidth={3.5} />)}<ChuT x={1290} y={246 + t * 68} s={34} f="#aab4dc">{12 - t}</ChuT></g>)}
      <rect x={820} y={960} width={280} height={80} fill="#ff4fa8" {...V} /><ChuT x={960} y={1014} s={46} f="#fff">KIM ĐỈNH</ChuT>
      {[0, 1, 2].map((i) => <path key={i} d={`M ${1130 + i * 60} ${120 + i * 14} q 30 -18 60 0 t 60 0`} fill="none" stroke="#cfdcff" strokeWidth={5} strokeLinecap="round" opacity={0.35 + 0.35 * Math.sin(f / 8 + i)} strokeDasharray="60 40" strokeDashoffset={-f * 4} />)}
    </svg>
      <NguoiPhang x={1180} y={176} s={0.26} vai="hm001-khang" quay={0.6} bieu={[[0, 'vui']]} tayT={60} tayP={60} />
      <Dat x={1186} y={150} s={0.22} xoay={-78}><BinhCuuHoa mac="ao" /></Dat>
    </AbsoluteFill>
  );
};

// Khang bế bình như bế cô dâu, đứng im như tượng (Freeze: không thở, không chớp mắt)
export const KhangBe: React.FC<{x: number; y: number; s?: number; im?: boolean; bieu?: BieuCam; quay?: number; nhac?: Moc}> = ({x, y, s = 1, im = true, bieu = 'cuoiTuoi', quay = 0.2, nhac}) => {
  const f = useCurrentFrame(), k = nhac ? theoMoc(f, nhac) : 0;
  const hinh = (
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${x}px ${y}px`, rotate: `${k * 7}deg`}}>
      <NguoiPhang x={x} y={y} s={s} vai="hm001-khang" seed="khang" quay={quay} nhin={0} nhinY={-0.6} bieu={[[0, bieu]]} anTay={{T: 0, P: 0}} />
      {[-1, 1].map((b) => <Svg key={b}>{[[42, VIEN], [32, '#d8413c']].map(([w, c]) => <path key={c} d={`M ${x + b * 84 * s} ${y - 158 * s} Q ${x + b * 140 * s} ${y - 108 * s} ${x + b * 80 * s} ${y - 62 * s}`} fill="none" stroke={String(c)} strokeWidth={Number(w) * s} strokeLinecap="round" />)}</Svg>)}
      <Dat x={x - 104 * s} y={y - 50 * s} s={0.72 * s} xoay={88}><BinhCuuHoa mac="ao" /></Dat>
      {[-1, 1].map((b) => <Svg key={b}><circle cx={x + b * 74 * s} cy={y - 40 * s} r={17 * s} fill="#fbe0c8" {...V} /></Svg>)}
    </div>
  );
  return im ? <Freeze frame={30}>{hinh}</Freeze> : hinh;
};
export const BinhLan: React.FC<{duong: [number, number, number][]; vong: number; s?: number; tu: number; den: number}> = ({duong, vong, s = 0.95, tu, den}) => {
  const f = useCurrentFrame();
  const x = theoMoc(f, duong.map(([t, a]) => [t, a])), y = theoMoc(f, duong.map(([t, , b]) => [t, b]));
  const g = interpolate(f, [tu, den], [0, 1], {...clamp, easing: Easing.out(Easing.quad)}) * vong * 360 + 90;
  return <Svg><g transform={`translate(${x} ${y}) rotate(${g}) scale(${s}) translate(0 125)`}><BinhCuuHoa mac="ao" /></g></Svg>;
};
export const BinhDung: React.FC<{x: number; y: number; s?: number; xoay?: number; ao?: boolean}> = ({x, y, s = 0.95, xoay = 0, ao = true}) => <Dat x={x} y={y} s={s} xoay={xoay}><BinhCuuHoa mac={ao ? 'ao' : 'khong'} /></Dat>;

// chớp điện: tia ở chỗ dí, cả khung lóe trắng hai nhịp
export const Chich: React.FC<{x: number; y: number; tu: number; den: number}> = ({x, y, tu, den}) => {
  const f = useCurrentFrame();
  if (f < tu || f >= den) return null;
  return <><AbsoluteFill style={{background: '#dff2ff', opacity: Math.floor((f - tu) / 3) % 2 ? 0.08 : 0.42}} /><Svg><TiaDien x={x} y={y} r={130} seed="ch" /><TiaDien x={x} y={y} r={74} seed="ch2" /></Svg></>;
};
export const DuiTo: React.FC<{x: number; y: number; s: number; xoay?: number; bat?: boolean}> = ({x, y, s, xoay = 0, bat}) => <Dat x={x} y={y} s={s} xoay={xoay}><DuiCuiTem bat={bat} /></Dat>;
export const GiotNuoc: React.FC<{x: number; y: number; n?: number}> = ({x, y, n = 3}) => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: n}, (_, i) => { const t = ((f + i * 11) % 32) / 32; return <path key={i} transform={`translate(${x + (i - 1) * 13} ${y + t * t * 90})`} d="M 0 -14 Q 11 4 0 10 Q -11 4 0 -14 Z" fill="#8fd0ea" {...V} strokeWidth={3} opacity={t < 0.9 ? 1 : 0} />; })}</Svg>;
};

// ---------------------------------------------------------------- cảnh 1, 2: giấy đòi nợ, bàn ăn, máy xem camera
const TO: [string, string][] = [['TRẢ TIỀN', '#ffd0c4'], ['TIỀN NHÀ', '#fff3b8'], ['TIỀN ĐIỆN', '#d6ecff'], ['LẦN CUỐI', '#ffb3a8'], ['QUÁ HẠN', '#ffe1b0'], ['NỢ MÌ GÓI', '#e6f4c8']];
export const GiayNo: React.FC<{x: number; y: number; cot: number; hang: number; tu?: number; cach?: number}> = ({x, y, cot, hang, tu = 0, cach = 3}) => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: cot * hang}, (_, i) => {
    const [c, m] = TO[(i * 5 + Math.floor(i / cot)) % TO.length], a = tu + ((i * 7) % (cot * hang)) * cach;
    if (f < a) return null;
    return <g key={i} transform={`translate(${x + (i % cot) * 118 + random(`gx${i}`) * 18} ${y + Math.floor(i / cot) * 104 + random(`gy${i}`) * 16}) rotate(${(random(`gr${i}`) - 0.5) * 18}) scale(${nay(f, a)})`}><rect x={-56} y={-46} width={112} height={92} fill={m} {...V} strokeWidth={3.5} /><ChuT x={0} y={-10} s={19} f="#b3262b">{c}</ChuT><path d="M -40 8 H 40 M -40 24 H 22" stroke="#8a8478" strokeWidth={4} /></g>;
  })}</Svg>;
};
// bàn ăn nhìn ngang, che chân người ngồi. Gốc giữa đáy, cao 230
export const BanAn: React.FC = () => (
  <g>
    <path d="M -520 -214 H 520 L 548 -178 H -548 Z" fill="#fff8ea" {...V} /><path d="M -548 -178 H 548 V -60 Q 500 -34 450 -60 T 350 -60 T 250 -60 T 150 -60 T 50 -60 T -50 -60 T -150 -60 T -250 -60 T -350 -60 T -450 -60 T -548 -60 Z" fill="#f1e6cf" {...V} />
    {[-470, 470].map((x) => <rect key={x} x={x - 16} y={-56} width={32} height={56} fill="#5e3d24" {...V} />)}
  </g>
);
export const DiaCom: React.FC<{x: number; k?: 'com' | 'ca' | 'rau'}> = ({x, k = 'com'}) => (
  <g transform={`translate(${x} -200)`}>
    {k === 'com' ? <><path d="M -40 -34 Q 0 -78 40 -34 Z" fill="#fff" {...V} strokeWidth={4} /><path d="M -46 -36 H 46 Q 40 6 0 8 Q -40 6 -46 -36 Z" fill="#7fb3d0" {...V} strokeWidth={4} /></>
      : <><ellipse cx={0} cy={0} rx={82} ry={13} fill="#fdfdfa" {...V} strokeWidth={4} />{k === 'ca' ? <path d="M -58 -8 Q -10 -44 44 -10 L 70 -28 V 6 L 44 -6 Q -10 14 -58 -8 Z" fill="#d98a4a" {...V} strokeWidth={4} /> : <path d="M -54 -4 Q -40 -44 -14 -24 Q 4 -54 22 -24 Q 48 -40 54 -4 Z" fill="#5fa04c" {...V} strokeWidth={4} />}</>}
  </g>
);
// máy tính bảng ông Tiêu xem lại camera: hình Quý chích Khang lặp lại
export const ManCamera: React.FC<{to?: boolean}> = () => {
  const f = useCurrentFrame(), k = f % 34, giat = k > 8 && k < 18;
  return (
    <AbsoluteFill style={{background: '#20242c'}}>
      <Svg><rect x={210} y={70} width={1500} height={900} rx={46} fill="#14161b" {...V} strokeWidth={10} /><rect x={270} y={126} width={1380} height={788} rx={8} fill="#5d7276" /><rect x={270} y={690} width={1380} height={224} fill="#46565a" /></Svg>
      <div style={{position: 'absolute', left: 270, top: 126, width: 1380, height: 788, overflow: 'hidden'}}><div style={{position: 'absolute', left: -270, top: -126, width: 1920, height: 1080}}>
        <Dat x={giat ? 860 : 820} y={820} s={1}><g /></Dat>
        <NguoiPhang x={760} y={850} s={1} vai="hm001-quy" quay={0.8} tayP={giat ? 82 : 60} cam={{P: <g transform="rotate(82)"><DuiCuiTem /></g>}} bieu={[[0, 'dutKhoat']]} />
        <NguoiPhang x={1130} y={giat ? 800 : 850} s={1} vai={giat ? 'hm001-khang-dung-toc' : 'hm001-khang'} quay={giat ? 0 : 0.5} tayT={giat ? 100 : 8} tayP={giat ? 100 : 8} bieu={[[0, giat ? 'kinhHai' : 'dai']]} />
        {giat ? <Svg><TiaDien x={1010} y={690} r={90} /></Svg> : null}
      </div></div>
      <Svg>
        {Array.from({length: 26}, (_, i) => <path key={i} d={`M 270 ${140 + i * 30} H 1650`} stroke="#000" strokeWidth={3} opacity={0.13} />)}
        <circle cx={330} cy={180} r={15} fill={f % 30 < 16 ? '#ff3b30' : '#5a2020'} /><text x={360} y={196} fontFamily={PHONT} fontWeight={800} fontSize={44} fill="#fff">CAM 03  02:17</text>
        <rect x={840} y={926} width={240} height={14} rx={7} fill="#3a3f4a" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- cảnh 7: tấm giới thiệu, chó, dép, tóc
export const TiaNang: React.FC<{a?: string; b?: string}> = ({a = '#f4c531', b = '#ffdf73'}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: b}}><svg width={1920} height={1080}><g transform={`translate(960 620) rotate(${f * 0.25})`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M 0 0 L -190 -1500 H 190 Z" fill={a} />)}</g></svg></AbsoluteFill>;
};
export const Cho: React.FC<{sua?: boolean}> = ({sua = true}) => {
  const f = useCurrentFrame(), h = sua && f % 14 < 8 ? 1 : 0;
  return (
    <g transform={`translate(0 ${-h * 6})`}>
      <path d="M 70 -92 Q 118 -130 104 -168" fill="none" stroke={VIEN} strokeWidth={26} strokeLinecap="round" /><path d="M 70 -92 Q 118 -130 104 -168" fill="none" stroke="#c98a4a" strokeWidth={16} strokeLinecap="round" />
      {[-52, -26, 40, 64].map((x) => <rect key={x} x={x - 11} y={-46} width={22} height={48 + h * 6} rx={9} fill="#c98a4a" {...V} />)}
      <rect x={-72} y={-116} width={152} height={82} rx={38} fill="#d99a56" {...V} />
      <g transform={`translate(-78 -140) rotate(${-h * 14})`}><path d="M 26 -40 Q 60 -34 50 20 Q 34 24 24 0 Z" fill="#8a5a34" {...V} /><circle r={48} fill="#d99a56" {...V} /><path d="M -20 -6 H -78 Q -92 6 -74 16 H -20 Z" fill="#f0d0a0" {...V} />{h ? <path d="M -72 18 L -20 14 L -34 48 Q -58 50 -72 18 Z" fill="#a3242f" {...V} /> : null}<circle cx={-82} cy={0} r={9} fill={VIEN} /><circle cx={-14} cy={-14} r={7} fill={VIEN} /></g>
    </g>
  );
};
export const TatTieng: React.FC = () => <g><path d="M -46 -18 H -18 L 14 -46 V 46 L -18 18 H -46 Z" fill="#fff" {...V} /><path d="M -58 -54 L 62 54" stroke={VIEN} strokeWidth={22} strokeLinecap="round" /><path d="M -58 -54 L 62 54" stroke="#d0262e" strokeWidth={12} strokeLinecap="round" /></g>;
export const Dep: React.FC = () => <g><ellipse cx={0} cy={-10} rx={62} ry={18} fill="#4f7fb0" {...V} /><ellipse cx={0} cy={-16} rx={54} ry={13} fill="#8fb8dc" /><path d="M -8 -18 Q 14 -58 44 -20" fill="none" stroke={VIEN} strokeWidth={20} /><path d="M -8 -18 Q 14 -58 44 -20" fill="none" stroke="#3a5f8a" strokeWidth={11} /></g>;
// lọn tóc dài bay vào từ mép phải, sát tai
export const TocBay: React.FC<{x?: number; y?: number; s?: number; vao?: number}> = ({x = 1920, y = 260, s = 1, vao = 18}) => {
  const f = useCurrentFrame(), k = interpolate(f, [0, vao], [420, 0], {...clamp, easing: ease});
  return <Svg><g transform={`translate(${x + k} ${y}) scale(${s})`} fill="none" strokeLinecap="round">{Array.from({length: 7}, (_, i) => { const w = Math.sin(f / 12 + i * 0.8) * 26, d = `M 60 ${-160 + i * 34} C -140 ${-200 + i * 44 + w} -240 ${40 + i * 40 - w} ${-440 + i * 34} ${60 + i * 46 + w}`; return <g key={i}><path d={d} stroke={VIEN} strokeWidth={34} /><path d={d} stroke="#2b2432" strokeWidth={24} /></g>; })}</g></Svg>;
};

// ---------------------------------------------------------------- cảnh 9, 10: bàn giấy, bài thi, chữ ký, phong bì
export const BanGiay: React.FC = () => <g><rect x={-470} y={-236} width={940} height={36} rx={8} fill="#8a4a2c" {...V} /><rect x={-440} y={-200} width={880} height={200} fill="#6b3620" {...V} /><rect x={-400} y={-172} width={250} height={140} rx={6} fill="#7d4227" {...V} strokeWidth={4} /><rect x={150} y={-172} width={250} height={140} rx={6} fill="#7d4227" {...V} strokeWidth={4} /></g>;
export const Cuong: React.FC = () => <g><path d="M -34 0 Q -34 -58 0 -58 Q 34 -58 34 0 Z" fill="#e3b43c" {...V} /></g>;
export const BaiThi: React.FC<{dong: [number, string, string][]; children?: React.ReactNode}> = ({dong, children}) => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <rect x={390} y={50} width={1140} height={1100} rx={10} fill="#fbf8ee" {...V} strokeWidth={8} /><ChuT x={960} y={150} s={66}>BÀI THI TUYỂN</ChuT><path d="M 470 184 H 1450" {...V} />
      {dong.map(([tu, hoi, dap], i) => { const p = interpolate(f, [tu, tu + 40], [0, 1], clamp); return (
        <g key={i}><text x={480} y={270 + i * 210} fontFamily={PHONT} fontWeight={700} fontSize={44} fill={VIEN}>{hoi}</text><path d={`M 480 ${370 + i * 210} H 1440`} stroke="#b9b3a4" strokeWidth={4} />
          <clipPath id={`bt${i}`}><rect x={470} y={280 + i * 210} width={980 * p} height={100} /></clipPath><text clipPath={`url(#bt${i})`} x={500} y={352 + i * 210} fontFamily={chuTay} fontWeight={700} fontSize={64} fill="#1f3f8a">{dap}</text></g>
      ); })}
      {children}
    </Svg>
  );
};
// cận ô ký tên: khung dùng lại ở chương 6. ky: khung bắt đầu và kết thúc nét ký (âm: đã ký sẵn)
export const OKyTen: React.FC<{ky: [number, number]; sinh?: boolean}> = ({ky, sinh = true}) => {
  const f = useCurrentFrame(), p = interpolate(f, ky, [0, 1], clamp);
  const pts = Array.from({length: 61}, (_, i) => { const t = i / 60; return [720 + t * 660, 742 + Math.sin(t * 24) * (46 - 18 * t) + Math.sin(t * 9) * 16] as [number, number]; });
  const n = Math.max(1, Math.round(p * 60)), [bx, by] = pts[Math.min(60, n)];
  return (
    <AbsoluteFill style={{background: '#7d4227'}}><Svg>
      <path d="M 0 60 H 1920 M 0 1010 H 1920" stroke="#5e2e1a" strokeWidth={8} />
      <g transform="rotate(-1.5 960 540)">
        <rect x={300} y={-60} width={1320} height={1060} fill="#fbf8ee" {...V} strokeWidth={8} />
        <path d="M 400 60 H 1500 M 400 120 H 1340" stroke="#b9b3a4" strokeWidth={14} strokeLinecap="round" />
        <text x={400} y={270} fontFamily={PHONT} fontWeight={800} fontSize={58} fill={VIEN}>Ngày giờ sinh:</text>
        <path d="M 850 282 H 1500" stroke={VIEN} strokeWidth={4} strokeDasharray="14 10" />
        {sinh ? <path d="M 880 262 q 20 -50 34 0 m 26 -4 q 26 -46 44 -4 m 40 6 l 30 -54 m 30 50 q 18 -50 40 -2 m 40 2 l 34 -52 m 30 50 q 30 -50 50 -4 m 34 0 q 20 -46 44 0" fill="none" stroke="#1f3f8a" strokeWidth={9} strokeLinecap="round" /> : null}
        <rect x={620} y={420} width={860} height={470} rx={10} fill="#fffdf4" {...V} /><text x={660} y={500} fontFamily={PHONT} fontWeight={800} fontSize={54} fill={VIEN}>Ký tên</text>
        {p > 0 ? <path d={`M ${pts.slice(0, n + 1).map((q) => q.join(' ')).join(' L ')}`} fill="none" stroke="#1f3f8a" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /> : null}
        {f >= ky[0] - 10 && f < ky[1] + 14 && ky[0] >= 0 ? <g transform={`translate(${bx} ${by})`}><path d="M 0 0 L 30 -46 L 210 -260 L 246 -232 L 62 -22 Z" fill="#e3b43c" {...V} /><circle cx={150} cy={-150} r={62} fill="#f3d2b2" {...V} /><path d="M 190 -110 Q 330 0 470 60" stroke={VIEN} strokeWidth={104} strokeLinecap="round" /><path d="M 190 -110 Q 330 0 470 60" stroke="#262833" strokeWidth={90} strokeLinecap="round" /><circle cx={150} cy={-150} r={58} fill="#f3d2b2" /></g> : null}
      </g>
    </Svg></AbsoluteFill>
  );
};
// tờ giấy gấp trượt vào phong bì đỏ, bàn tay vuốt mép. Khung dùng lại ở chương 7
export const PhongBiTo: React.FC<{vao: [number, number]; vuot: [number, number]}> = ({vao, vuot}) => {
  const f = useCurrentFrame(), a = interpolate(f, vao, [0, 1], {...clamp, easing: ease}), b = interpolate(f, vuot, [0, 1], {...clamp, easing: ease}), dong = f >= vuot[0] - 6;
  const hx = 560 + b * 800;
  return (
    <AbsoluteFill style={{background: '#7d4227'}}><Svg>
      <path d="M 0 60 H 1920 M 0 1010 H 1920" stroke="#5e2e1a" strokeWidth={8} />
      <rect x={520} y={380} width={880} height={520} rx={14} fill="#8f0c20" {...V} strokeWidth={8} />
      {dong ? null : <><path d="M 520 390 L 960 130 L 1400 390 Z" fill="#a80f28" {...V} strokeWidth={8} /><g transform={`translate(0 ${-330 + a * 400})`}><rect x={600} y={330} width={720} height={420} fill="#fbf8ee" {...V} strokeWidth={6} /><path d="M 660 400 H 1240 M 660 450 H 1120" stroke="#b9b3a4" strokeWidth={12} strokeLinecap="round" /></g></>}
      <path d="M 520 400 L 960 640 L 1400 400 V 886 Q 1400 900 1386 900 H 534 Q 520 900 520 886 Z" fill="#c8102e" {...V} strokeWidth={8} />
      {dong ? <><path d="M 520 384 H 1400 L 960 690 Z" fill="#d81a38" {...V} strokeWidth={8} /><circle cx={960} cy={660} r={56} fill="#e9c25a" {...V} strokeWidth={7} /></> : null}
      {f >= vuot[0] - 6 ? <g transform={`translate(${hx} 384)`}><path d="M 20 30 Q 190 240 330 420" stroke={VIEN} strokeWidth={124} strokeLinecap="round" fill="none" /><path d="M 20 30 Q 190 240 330 420" stroke="#1b1b22" strokeWidth={108} strokeLinecap="round" fill="none" /><path d="M 50 70 L 84 112" stroke="#f4f1ea" strokeWidth={116} /><circle r={66} fill="#f0d2b4" {...V} strokeWidth={7} /></g> : null}
    </Svg></AbsoluteFill>
  );
};

// ---------------------------------------------------------------- cảnh 12: hai cái bóng trên tường
const TAY: [number, number, number, number][] = [[150, -210, 170, -96], [150, -210, 170, -96], [220, -250, 286, -330], [220, -250, 286, -330], [190, -380, 214, -520], [190, -380, 214, -520]];
export const Bong: React.FC<{gay?: boolean; tay?: number[]; quay?: number}> = ({gay = false, tay = [], quay = 0}) => {
  const f = useCurrentFrame(), w = gay ? 0.66 : 1;
  return (
    <g fill="#14121c" stroke="#14121c" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx={0} cy={-396} rx={gay ? 94 : 100} ry={92} stroke="none" />
      <path d={gay ? 'M -92 -420 Q -86 -500 0 -504 Q 86 -500 92 -420 Q 100 -370 132 -340 L 102 -342 Q 104 -318 122 -298 Q 80 -300 60 -326 L -60 -326 Q -80 -300 -122 -298 Q -104 -318 -102 -342 L -132 -340 Q -100 -370 -92 -420 Z' : 'M -96 -430 L -92 -520 L -52 -476 L -28 -540 L 4 -480 L 40 -536 L 58 -472 L 98 -510 L 96 -430 Z'} strokeWidth={6} />
      {quay ? <path d={`M ${quay * 80} -420 L ${quay * 124} -384 L ${quay * 86} -366 Z`} strokeWidth={10} /> : null}
      <path d={`M ${-92 * w} -308 Q 0 -336 ${92 * w} -308 L ${116 * w} -90 Q 0 -60 ${-116 * w} -90 Z`} stroke="none" />
      {[-1, 1].map((b) => <path key={b} d={`M ${b * 42 * w} -100 V 0`} strokeWidth={44} />)}
      {gay ? [-1, 1].map((b) => <path key={b} d={`M ${b * 56} -290 Q ${b * 84} -210 ${b * 84} -120`} fill="none" strokeWidth={30} />) : null}
      {TAY.map(([ex, ey, hx, hy], i) => {
        const tu = tay[i] ?? 1e9, k = interpolate(f, [tu, tu + 14], [0, 1], {...clamp, easing: ease}); if (f < tu) return null;
        const b = i % 2 ? 1 : -1, l = Math.sin(f / 15 + i * 1.4) * 9 * k, px = 66 + (hx - 66) * k, py = -270 + (hy + 270) * k + l;
        return <g key={i}><path d={`M ${b * 66} -270 Q ${b * (66 + (ex - 66) * k)} ${-270 + (ey + 270) * k} ${b * px} ${py}`} fill="none" strokeWidth={36} /><circle cx={b * px} cy={py} r={26} stroke="none" /></g>;
      })}
    </g>
  );
};
