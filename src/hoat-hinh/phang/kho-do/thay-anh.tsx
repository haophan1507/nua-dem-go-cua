// Đạo cụ cầm tay vẽ lại bằng code thay cho ảnh public/kho/dc/ (2026-12-11).
// Quy ước như ../dao-cu.tsx: gốc (0,0) ở điểm cầm (đồ đặt thì ở giữa đáy), cỡ người lớn s = 1, viền VIEN dày 5, màu phẳng.
// KHÔNG import từ '../dao-cu' (vòng import): các nét dùng chung được xuất ở đây cho tam-linh.tsx và do-dung.tsx.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {VIEN} from '../toc';
import type {MonDo} from './kieu';

export {VIEN};
export const W = 5;
export const GIAY = '#efe3c2';
export const GIAY_TOI = '#d9c996';
export const DO = '#b3262b';
export const DO_TOI = '#7f1b1f';
export const VANG = '#e3b43c';
export const GO = '#8a5a34';
export const GO_TOI = '#5b3a22';
export const KIM = '#a9adb4';
export const DONG = '#b08a3e';
export const DONG_TOI = '#7d5f2a';
export const TRE = '#c79a5a';
export const TRE_TOI = '#9a7338';
export const SU = '#ece8de';

export type Ch = {children?: React.ReactNode; lat?: boolean};

export const Cn: React.FC<{d: string; f: string; w?: number; o?: number}> = ({d, f, w = W, o = 1}) => (
  <path d={d} fill={f} stroke={VIEN} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity={o} />
);
// Mảng sáng hoặc tối mờ duy nhất cho khối
export const Mang: React.FC<{d: string; sang?: boolean}> = ({d, sang = true}) => (
  <path d={d} fill={sang ? '#fff' : '#000'} opacity={0.14} />
);
// Hình elip có viền
export const Eli: React.FC<{cx: number; cy: number; rx: number; ry: number; f: string; w?: number}> = ({cx, cy, rx, ry, f, w = W}) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={f} stroke={VIEN} strokeWidth={w} />
);
// Vòng khoét lỗ (nhẫn, quai)
export const Vong: React.FC<{cx: number; cy: number; rx: number; ry: number; day: number; f: string}> = ({cx, cy, rx, ry, day, f}) => {
  const ell = (a: number, b: number) => `M ${cx - a} ${cy} A ${a} ${b} 0 1 0 ${cx + a} ${cy} A ${a} ${b} 0 1 0 ${cx - a} ${cy} Z`;
  return <path d={`${ell(rx, ry)} ${ell(rx - day, ry - day)}`} fillRule="evenodd" fill={f} stroke={VIEN} strokeWidth={W} strokeLinejoin="round" />;
};
// Đoạn thẳng dày có viền (nan tre, cán gỗ, đũa): vẽ nét viền dày trước, nét màu mỏng hơn đè lên
export const Que: React.FC<{d: string; f: string; day: number}> = ({d, f, day}) => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d={d} stroke={VIEN} strokeWidth={day + 2 * 3.5} />
    <path d={d} stroke={f} strokeWidth={day} />
  </g>
);
export const Vung: React.FC<{cx: number; cy: number; lat?: boolean; children?: React.ReactNode}> = ({cx, cy, lat, children}) => (
  <g transform={`translate(${cx} ${cy}) scale(${lat ? -1 : 1} 1) translate(${-cx} ${-cy})`}>{children}</g>
);
// Ngọn lửa nhỏ nhảy nhẹ. (x, y) là chân lửa, k là cỡ (1 = cao khoảng 34).
export const Lua: React.FC<{x?: number; y?: number; k?: number; seed?: string}> = ({x = 0, y = 0, k = 1, seed = 'lua'}) => {
  const frame = useCurrentFrame();
  const nhay = random(`${seed}-${Math.floor(frame / 2)}`);
  const lech = Math.sin(frame * 0.33) * 2.4 + (nhay - 0.5) * 2.4;
  const co = 0.9 + nhay * 0.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d={`M -9 0 Q -13 -18 ${lech * 0.4} ${-34 * co} Q ${lech * 0.6 + 13} -18 9 0 Z`} fill="#ffa63a" />
      <path d={`M -4.5 0 Q -6 -10 ${lech * 0.25} ${-20 * co} Q 6 -10 4.5 0 Z`} fill="#fff1a8" />
    </g>
  );
};
// Khói nhang, khói nến mảnh
export const Khoi: React.FC<{x: number; y: number; cao?: number; pha?: number}> = ({x, y, cao = 70, pha = 0}) => {
  const frame = useCurrentFrame();
  const ph = frame / 11 + pha;
  const a = cao / 3;
  return (
    <path d={`M ${x} ${y} q ${Math.sin(ph) * 10} ${-a} ${Math.sin(ph + 1) * 5} ${-a * 2} q ${-Math.sin(ph) * 10} ${-a} ${Math.sin(ph + 2) * 6} ${-a * 2}`}
      fill="none" stroke="#d6d9de" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
  );
};

// ---------------------------------------------------------------- đèn dầu thân đồng đặt bàn (bang-01-1)
// Gốc: giữa đáy đế. Cao 160: đế 0..-20, bình dầu -20..-54, ống thủy tinh -66..-158; ngọn lửa tại (0, -72).
export const DenDauBan: React.FC<{bat?: boolean; seed?: string}> = ({bat = true, seed = 'denban'}) => (
  <g>
    <Cn d="M -40 0 Q -40 -12 -24 -20 L 24 -20 Q 40 -12 40 0 Z" f={DONG_TOI} />
    <Cn d="M -34 -20 Q -42 -48 -12 -54 L 12 -54 Q 42 -48 34 -20 Z" f={DONG} />
    <Mang d="M -34 -20 Q -42 -48 -12 -54 L -4 -54 Q -28 -46 -22 -20 Z" />
    <path d="M 36 -40 L 54 -40" stroke={VIEN} strokeWidth={11} strokeLinecap="round" />
    <path d="M 36 -40 L 54 -40" stroke={DONG_TOI} strokeWidth={5} strokeLinecap="round" />
    <circle cx={58} cy={-40} r={8} fill={DONG_TOI} stroke={VIEN} strokeWidth={4} />
    <Cn d="M -16 -54 L 16 -54 L 12 -66 L -12 -66 Z" f={DONG_TOI} w={4} />
    <Cn d="M -12 -66 Q -32 -88 -19 -114 Q -11 -136 -8 -158 L 8 -158 Q 11 -136 19 -114 Q 32 -88 12 -66 Z" f="#d2e4e8" />
    <Mang d="M -12 -66 Q -32 -88 -19 -114 L -12 -112 Q -22 -88 -6 -68 Z" />
    {bat ? <Lua x={0} y={-72} k={1.25} seed={seed} /> : null}
  </g>
);

// ---------------------------------------------------------------- bát hương đồng cắm nhang (bang-01-2)
// Gốc: giữa đáy bát. Bát rộng 112, cao 54; ba cây nhang cao tới y = -140, đầu đỏ.
export const BatHuong: React.FC<{chay?: boolean}> = ({chay = true}) => (
  <g>
    <Cn d="M -22 -2 L 22 -2 L 26 4 L -26 4 Z" f={DONG_TOI} w={4} />
    {[-9, 0, 9].map((a, k) => (
      <g key={k} transform={`rotate(${a} ${a * 1.2} -52)`}>
        <Cn d={`M ${a * 1.2 - 2.5} -52 L ${a * 1.2 + 2.5} -52 L ${a * 1.2 + 2.5} -138 L ${a * 1.2 - 2.5} -138 Z`} f="#8a6a44" w={3.5} />
        <rect x={a * 1.2 - 2.5} y={-138} width={5} height={14} fill={DO} stroke={VIEN} strokeWidth={3.5} />
        {chay ? <circle cx={a * 1.2} cy={-140} r={4.2} fill="#ff7a1a" /> : null}
      </g>
    ))}
    <Cn d="M -54 -52 Q -60 -10 -28 -2 L 28 -2 Q 60 -10 54 -52 Z" f={DONG} />
    <Mang d="M -54 -52 Q -60 -10 -28 -2 L -20 -2 Q -46 -12 -42 -52 Z" />
    <path d="M -50 -34 Q 0 -24 50 -34" stroke={VIEN} strokeWidth={3.5} fill="none" opacity={0.6} />
    <Eli cx={0} cy={-52} rx={55} ry={11} f={DONG_TOI} />
    <ellipse cx={0} cy={-52} rx={46} ry={7} fill="#8d8a84" />
    {chay ? [-1, 1].map((d, k) => <Khoi key={k} x={d * 6} y={-146} cao={60} pha={k * 2} />) : null}
  </g>
);

// ---------------------------------------------------------------- mâm cỗ cúng (bang-01-3)
// Gốc: giữa đáy mâm (hai tay bưng dưới đáy). Mâm tre rộng 184: xôi, gà luộc, hoa quả, chén nước.
export const MamCo: React.FC = () => (
  <g>
    <Cn d="M -92 -16 Q -90 0 0 0 Q 90 0 92 -16 Z" f={TRE_TOI} />
    <Eli cx={0} cy={-16} rx={92} ry={17} f={TRE} />
    <ellipse cx={0} cy={-16} rx={78} ry={11} fill="#dcb67a" />
    {/* hoa quả phía sau */}
    <circle cx={-52} cy={-46} r={13} fill="#e08a2e" stroke={VIEN} strokeWidth={4} />
    <circle cx={-30} cy={-54} r={11} fill={DO} stroke={VIEN} strokeWidth={4} />
    <Cn d="M -26 -40 Q -6 -72 20 -64 Q 4 -56 -12 -38 Z" f={VANG} w={4} />
    {/* gà luộc trên đĩa */}
    <Eli cx={42} cy={-20} rx={46} ry={10} f={SU} w={4} />
    <Cn d="M 74 -44 L 92 -64 L 88 -34 Z" f="#e5b94a" w={4} />
    <Cn d="M 6 -26 Q 4 -50 34 -56 Q 64 -58 78 -42 Q 82 -30 70 -24 Q 40 -14 6 -26 Z" f="#e5b94a" />
    <Mang d="M 6 -26 Q 4 -50 34 -56 L 36 -48 Q 16 -44 14 -26 Z" />
    <path d="M 40 -46 Q 58 -44 62 -32" stroke={VIEN} strokeWidth={3} fill="none" opacity={0.55} />
    <Cn d="M 8 -42 Q -2 -60 8 -74 L 21 -72 Q 17 -58 23 -46 Z" f="#e5b94a" w={4.5} />
    <circle cx={13} cy={-79} r={9} fill="#e5b94a" stroke={VIEN} strokeWidth={4} />
    <Cn d="M 5 -80 L -6 -76 L 5 -73 Z" f="#c4741e" w={3} />
    <Cn d="M 10 -88 Q 13 -97 18 -88 Z" f={DO} w={3} />
    <circle cx={13} cy={-80} r={1.8} fill={VIEN} />
    {/* bát xôi */}
    <Cn d="M -66 -34 Q -64 -10 -46 -8 L -28 -8 Q -10 -10 -8 -34 Z" f="#8c6a4a" />
    <Eli cx={-37} cy={-34} rx={29} ry={7} f="#8c6a4a" w={4} />
    <path d="M -58 -34 Q -37 -56 -16 -34 Z" fill="#f4efe0" stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
    {/* chén nước phía trước */}
    <Cn d="M 54 -14 L 80 -14 L 76 2 L 58 2 Z" f="#8a4a2a" w={4} />
    <Eli cx={67} cy={-14} rx={13} ry={4} f="#3a2418" w={3.5} />
  </g>
);

// ---------------------------------------------------------------- lá bùa vàng chữ đỏ (bang-03-1)
// Gốc: giữa mép dưới (hai ngón kẹp). Giấy 60 x 140, mép trên rách, nét chữ phù đỏ uốn lượn.
export const BuaVang: React.FC = () => (
  <g>
    <Cn d="M -30 0 L 30 0 L 30 -134 L 22 -140 L 14 -133 L 6 -141 L -4 -134 L -14 -140 L -22 -133 L -30 -138 Z" f="#e8cd5a" />
    <Mang d="M -30 0 L -30 -138 L -20 -133 L -20 0 Z" sang={false} />
    <g fill="none" stroke={DO} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M -16 -122 L 16 -122 M -12 -112 L 12 -112 M 0 -122 L 0 -96" />
      <path d="M -14 -92 Q 14 -94 14 -78 Q 14 -64 -2 -68 Q -16 -72 -8 -80 Q 0 -84 4 -76" />
      <path d="M -16 -50 L 16 -50 M 0 -56 L 0 -22 M -14 -36 Q -4 -30 -12 -22 M 14 -36 Q 4 -30 12 -22" />
      <circle cx={0} cy={-14} r={5} />
    </g>
  </g>
);

// ---------------------------------------------------------------- chuông đồng cầm tay (bang-03-2)
// Gốc: giữa cán gỗ (bàn tay nắm). Cán đen chĩa lên tới y = -46, chuông đồng treo dưới, miệng chuông ở y = 84. `lac`: độ lắc (độ).
export const ChuongDong: React.FC<{lac?: number}> = ({lac = 0}) => (
  <g transform={`rotate(${lac})`}>
    <Cn d="M -9 22 L 9 22 L 7 -44 Q 0 -52 -7 -44 Z" f="#2a2020" />
    <Cn d="M -12 20 Q -16 44 -32 70 L -36 82 Q 0 94 36 82 L 32 70 Q 16 44 12 20 Z" f={DONG} />
    <Mang d="M -12 20 Q -16 44 -32 70 L -36 82 L -24 84 Q -26 60 -6 22 Z" />
    <Eli cx={0} cy={82} rx={36} ry={8} f={DONG_TOI} />
    <path d="M -24 52 Q 0 60 24 52" stroke={VIEN} strokeWidth={4} fill="none" />
    <circle cx={6} cy={90} r={7} fill={DONG_TOI} stroke={VIEN} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- la bàn phong thủy tròn (bang-03-3)
// Gốc: tâm la bàn. Đường kính 120, nhìn thẳng từ trên xuống.
export const LaBan: React.FC<{kim?: number}> = ({kim = 35}) => (
  <g>
    <circle r={60} fill={GO_TOI} stroke={VIEN} strokeWidth={W} />
    <circle r={50} fill="#c9b27a" stroke={VIEN} strokeWidth={3.5} />
    <circle r={36} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.7} />
    <circle r={22} fill="#dcc68c" stroke={VIEN} strokeWidth={3.5} />
    {Array.from({length: 8}, (_, i) => (
      <g key={i} transform={`rotate(${i * 45})`}>
        {[0, 1, 2].map((j) => <rect key={j} x={-7} y={-47 + j * 4.2} width={14} height={2.6} fill={VIEN} opacity={j === 1 && i % 2 ? 0.0 : 0.9} />)}
        <path d="M 0 -22 L 0 -36" stroke={VIEN} strokeWidth={2} opacity={0.6} />
      </g>
    ))}
    <g transform={`rotate(${kim})`}>
      <path d="M 0 -26 L 5 0 L -5 0 Z" fill={DO} stroke={VIEN} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M 0 26 L 5 0 L -5 0 Z" fill="#dcdcd8" stroke={VIEN} strokeWidth={2.5} strokeLinejoin="round" />
    </g>
    <circle r={3.4} fill={VIEN} />
    <Mang d="M -60 0 A 60 60 0 0 1 0 -60 L 0 -50 A 50 50 0 0 0 -50 0 Z" />
  </g>
);

// ---------------------------------------------------------------- khung ảnh thờ nơ đen (bang-04-1)
// Gốc: giữa mép dưới. Khung 96 x 128. Vùng ảnh: tâm (0,-63), rộng 68, cao 90; children vẽ trong vùng đó (lat giữ chiều đọc).
export const VUNG_ANH_THO = {cx: 0, cy: -63, w: 68, h: 90};
export const KhungAnhTho: React.FC<Ch> = ({children, lat}) => (
  <g>
    <Cn d="M -48 0 L 48 0 L 48 -128 L -48 -128 Z" f={GO_TOI} />
    <path d="M -42 -6 L 42 -6 L 42 -122 L -42 -122 Z" fill="none" stroke={GO} strokeWidth={5} />
    {[[-48, 0], [48, 0], [-48, -128], [48, -128]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={5} fill={GO} stroke={VIEN} strokeWidth={3} />)}
    <rect x={-34} y={-108} width={68} height={90} fill="#1f1a22" stroke={VIEN} strokeWidth={4} />
    {children ? <Vung cx={0} cy={-63} lat={lat}>{children}</Vung> : <path d="M -34 -108 L 34 -108 L 34 -86 L -34 -50 Z" fill="#fff" opacity={0.08} />}
    {/* dải đen chéo hai góc trên và nơ */}
    <Cn d="M -48 -68 L -48 -100 L -22 -128 L 4 -128 Z" f="#16151a" w={4} />
    <Cn d="M 48 -68 L 48 -100 L 22 -128 L -4 -128 Z" f="#16151a" w={4} />
    <Cn d="M 0 -122 L -22 -138 L -22 -112 Z" f="#2a2830" w={4} />
    <Cn d="M 0 -122 L 22 -138 L 22 -112 Z" f="#2a2830" w={4} />
    <circle cx={0} cy={-124} r={7} fill="#16151a" stroke={VIEN} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- gương cầm tay (bang-04-2 và bang-06-2)
// Gốc: giữa cán (bàn tay nắm). Mặt gương bầu dục phía trên, tâm (0,-64), rộng 80, cao 96. `vo`: mặt gương nứt, mất một mảnh.
export const GuongCam: React.FC<{vo?: boolean; vien?: string; kinh?: string}> = ({vo = false, vien = DONG, kinh}) => (
  <g>
    <Cn d="M -7 34 Q -7 40 0 40 Q 7 40 7 34 L 5 -20 L -5 -20 Z" f={GO} />
    <Eli cx={0} cy={-64} rx={40} ry={48} f={vien} />
    <ellipse cx={0} cy={-64} rx={31} ry={39} fill={kinh ?? (vo ? '#cfd5da' : '#3a3e46')} stroke={VIEN} strokeWidth={3.5} />
    {vo ? (
      <g fill="none" stroke={VIEN} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M -10 -100 L -2 -78 L -16 -60 M -2 -78 L 14 -70 L 22 -50 M 14 -70 L 20 -88 M -16 -60 L -22 -44" />
        <path d="M 14 -26 L 4 -34 L 8 -44" />
      </g>
    ) : null}
    {vo ? <path d="M 16 -36 L 31 -50 L 28 -30 Z" fill={GO_TOI} stroke={VIEN} strokeWidth={3} strokeLinejoin="round" /> : <path d="M -22 -80 Q -10 -96 6 -98 L -2 -86 Q -14 -84 -20 -70 Z" fill="#fff" opacity={0.14} />}
  </g>
);

// ---------------------------------------------------------------- búp bê vải mắt cúc váy đỏ (bang-04-3)
// Gốc: giữa thân búp bê (bàn tay nắm eo). Búp bê cao khoảng 150, đầu tròn, mắt cúc, miệng khâu.
export const BupBeVai: React.FC = () => (
  <g>
    <Que d="M -22 -22 Q -52 -4 -46 18" f="#e8d9b4" day={15} />
    <Que d="M 22 -22 Q 48 -8 52 14" f="#e8d9b4" day={15} />
    <Cn d="M -22 30 L -22 62 Q -22 70 -14 70 L -4 70 L -4 30 Z" f="#e8d9b4" w={4} />
    <Cn d="M 4 30 L 4 62 Q 4 70 12 70 L 22 70 L 22 30 Z" f="#e8d9b4" w={4} />
    <Cn d="M -24 -30 L 24 -30 L 36 36 Q 0 44 -36 36 Z" f="#b8322e" />
    <Mang d="M -24 -30 L -10 -30 L -18 38 L -36 36 Z" sang={false} />
    <circle cx={0} cy={-64} r={34} fill="#e8d9b4" stroke={VIEN} strokeWidth={W} />
    <path d="M 8 -86 L 30 -80 L 26 -60 L 6 -66 Z" fill="#c9b48a" stroke={VIEN} strokeWidth={2.5} strokeDasharray="4 3" />
    {[-13, 13].map((x) => (
      <g key={x}>
        <circle cx={x} cy={-68} r={9} fill="#6b4a32" stroke={VIEN} strokeWidth={3.5} />
        <path d={`M ${x - 4} -72 L ${x + 4} -64 M ${x + 4} -72 L ${x - 4} -64`} stroke={VIEN} strokeWidth={2.2} />
      </g>
    ))}
    <path d="M -14 -46 Q 0 -38 14 -46" stroke={VIEN} strokeWidth={3} fill="none" strokeLinecap="round" />
    {[-10, -3, 4, 11].map((x) => <path key={x} d={`M ${x} -46 l 0 -6`} stroke={VIEN} strokeWidth={2} />)}
  </g>
);

// ---------------------------------------------------------------- đèn lồng đỏ (bang-04-4)
// Gốc: điểm xách trên đỉnh (ngón tay móc vào dây). Đèn treo dưới: thân bầu y 28..100, tua rủ tới y = 152. `bat`: sáng đèn bên trong.
export const DenLongDo: React.FC<{bat?: boolean}> = ({bat = false}) => (
  <g>
    <path d="M 0 0 L 0 22" stroke={VIEN} strokeWidth={4} />
    <Cn d="M -9 22 L 9 22 L 7 -2 L -7 -2 Z" f={DONG} w={4} />
    <Cn d="M -16 22 L 16 22 L 16 32 L -16 32 Z" f="#5a3a22" w={4} />
    <ellipse cx={0} cy={66} rx={44} ry={36} fill={bat ? '#e0502e' : '#b8322e'} stroke={VIEN} strokeWidth={W} />
    {bat ? <ellipse cx={0} cy={66} rx={26} ry={24} fill="#ffb56a" opacity={0.6} /> : <Mang d="M -34 44 Q -44 66 -34 90 Q -20 66 -14 36 Z" />}
    <path d="M 0 30 Q -18 66 0 102 M 0 30 Q 18 66 0 102 M 0 30 Q -34 66 0 102 M 0 30 Q 34 66 0 102" stroke={VIEN} strokeWidth={2.5} fill="none" opacity={0.55} />
    <Cn d="M -16 98 L 16 98 L 16 108 L -16 108 Z" f="#5a3a22" w={4} />
    <path d="M 0 108 L 0 118" stroke={DO} strokeWidth={4} />
    <path d="M 0 118 l -7 34 M 0 118 l 0 38 M 0 118 l 7 34" stroke={DO} strokeWidth={4} strokeLinecap="round" />
    <circle cx={0} cy={118} r={6} fill={VANG} stroke={VIEN} strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- ô đen cụp (bang-05-1)
// Gốc: chỗ tay nắm ngay dưới tay cong. Tay cong ở y -52, ô cụp buông xuống tới y = 236.
export const ODenCup: React.FC = () => (
  <g>
    <path d="M 0 30 L 0 -30 Q 0 -54 -20 -54 Q -34 -54 -34 -40" fill="none" stroke={VIEN} strokeWidth={15} strokeLinecap="round" />
    <path d="M 0 30 L 0 -30 Q 0 -54 -20 -54 Q -34 -54 -34 -40" fill="none" stroke={GO_TOI} strokeWidth={8} strokeLinecap="round" />
    <Cn d="M -9 34 L 9 34 Q 26 110 22 200 L 8 238 L -8 238 L -22 200 Q -26 110 -9 34 Z" f="#2b2b34" />
    <path d="M -3 38 Q -10 120 -8 220 M 5 38 Q 8 120 8 226" stroke={VIEN} strokeWidth={3} fill="none" opacity={0.7} />
    <Mang d="M -9 34 Q -26 110 -22 200 L -14 214 Q -16 110 -2 36 Z" />
    <Cn d="M -13 78 L 13 78 L 13 90 L -13 90 Z" f="#16161c" w={4} />
    <path d="M -8 238 L 0 252 L 8 238" fill="#8a8272" stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// ---------------------------------------------------------------- đèn pin (bang-05-2)
// Gốc: giữa thân (bàn tay nắm). Đèn chĩa lên, đầu đèn y -92..-50, đuôi y = 56. `bat`: bật, có chùm sáng hắt lên (nằm ngoài khung bao).
export const DenPin: React.FC<{bat?: boolean}> = ({bat = true}) => (
  <g>
    {bat ? <path d="M -24 -98 L 24 -98 L 90 -250 L -90 -250 Z" fill="#fff6c8" opacity={0.15} /> : null}
    <Cn d="M -14 56 Q -14 60 -10 60 L 10 60 Q 14 60 14 56 L 14 -50 L -14 -50 Z" f="#2f3138" />
    {[-30, -16, -2, 12, 26].map((y) => <path key={y} d={`M -14 ${y} L 14 ${y}`} stroke={VIEN} strokeWidth={3} opacity={0.7} />)}
    <Cn d="M -22 -50 L 22 -50 L 22 -84 L -22 -84 Z" f="#3a3d46" />
    <Mang d="M -22 -50 L -12 -50 L -12 -84 L -22 -84 Z" />
    <Cn d="M -27 -84 L 27 -84 L 24 -96 L -24 -96 Z" f="#25272d" w={4} />
    <Eli cx={0} cy={-96} rx={24} ry={7} f={bat ? '#fff3b0' : '#6a707a'} w={4} />
    <Cn d="M -9 -4 L 9 -4 L 9 8 L -9 8 Z" f="#8a2a2a" w={3.5} />
  </g>
);

// ---------------------------------------------------------------- điện thoại vỡ màn (bang-05-3)
// Gốc: giữa thân máy, chỗ bốn ngón ôm. Thân cao 106, rộng 54, màn đen nứt hình mạng nhện từ góc phải trên.
export const DienThoaiVo: React.FC<{sang?: boolean}> = ({sang = false}) => (
  <g>
    <Cn d="M -27 -66 Q -27 -73 -20 -73 L 20 -73 Q 27 -73 27 -66 L 27 28 Q 27 35 20 35 L -20 35 Q -27 35 -27 28 Z" f="#2d2e34" />
    <rect x={-21} y={-62} width={42} height={84} rx={4} fill={sang ? '#2a3a4a' : '#101218'} />
    <Mang d="M -21 -62 L -4 -62 L -21 -38 Z" />
    <g fill="none" stroke="#e6edf2" strokeWidth={1.8} strokeLinecap="round" opacity={0.85}>
      <path d="M 12 -42 L -16 -30 M 12 -42 L -6 -58 M 12 -42 L 21 -22 M 12 -42 L 20 -60 M 12 -42 L -4 -6 M 12 -42 L 8 -62 M 12 -42 L -21 -48" />
      <path d="M 4 -42 L 10 -34 L 20 -36 M 0 -50 L 6 -52 L 10 -58 M 2 -34 L 12 -28" />
    </g>
    <circle cx={12} cy={-42} r={3} fill="#e6edf2" opacity={0.9} />
    <rect x={-6} y={-70} width={12} height={4} rx={2} fill="#101218" />
    <circle cx={0} cy={29} r={3} fill="#101218" />
  </g>
);

// ---------------------------------------------------------------- dép tổ ong (bang-05-4 một chiếc, bang-05-5 một đôi)
// Gốc: chỗ quai chữ V (hai ngón kẹp). Chiếc dép nằm dọc, mũi chĩa lên, dài 132, rộng 54.
const DepMot: React.FC<{mau?: string}> = ({mau = '#5f6f8c'}) => (
  <g>
    <Cn d="M 0 -30 Q 28 -30 28 0 Q 28 34 22 62 Q 16 100 0 102 Q -16 100 -22 62 Q -28 34 -28 0 Q -28 -30 0 -30 Z" f={mau} />
    <Mang d="M -28 0 Q -28 -30 0 -30 L 4 -22 Q -18 -16 -18 8 L -22 62 Q -28 34 -28 0 Z" />
    {[[-10, 30], [10, 30], [0, 46], [-10, 62], [10, 62], [0, 78], [-12, 12], [12, 12]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.5} fill="none" stroke={VIEN} strokeWidth={2} opacity={0.5} />)}
    <path d="M -20 6 L 0 -20 L 20 6" fill="none" stroke={VIEN} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -20 6 L 0 -20 L 20 6" fill="none" stroke="#b9c6dc" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={0} cy={-20} r={4} fill={VIEN} />
  </g>
);
export const DepToOng: React.FC = () => <DepMot />;
export const DoiDepToOng: React.FC = () => (
  <g>
    <g transform="translate(-32 18) rotate(-6)"><DepMot mau="#566682" /></g>
    <g transform="translate(34 0) rotate(5)"><DepMot /></g>
  </g>
);

// ---------------------------------------------------------------- gương đồng tròn (bang-06-1)
// Gốc: tâm gương. Đường kính 124, mặt bạc đục, viền đồng; nhìn thẳng.
export const GuongDong: React.FC = () => (
  <g>
    <circle r={62} fill={DONG} stroke={VIEN} strokeWidth={W} />
    <circle r={51} fill="#b3b9b8" stroke={VIEN} strokeWidth={3.5} />
    <Mang d="M -51 0 A 51 51 0 0 1 0 -51 L 8 -34 Q -26 -30 -34 8 Z" />
    <circle cx={-14} cy={10} r={14} fill="#8d9494" opacity={0.28} />
    <circle cx={22} cy={-18} r={8} fill="#8d9494" opacity={0.28} />
  </g>
);

// ---------------------------------------------------------------- mái chèo (bang-06-4)
// Gốc: giữa cán (hai tay nắm). Dài 372: tay nắm chữ T ở y = -180, lá chèo ở đáy y 84..184.
export const MaiCheo: React.FC = () => (
  <g>
    <Cn d="M -6 90 L 6 90 L 6 -176 L -6 -176 Z" f={GO} w={4.5} />
    <Cn d="M -17 -188 L 17 -188 L 17 -176 L -17 -176 Z" f={GO_TOI} w={4.5} />
    <Cn d="M -7 84 L 7 84 L 24 108 L 22 172 Q 0 192 -22 172 L -24 108 Z" f={GO} />
    <Mang d="M -7 84 L -24 108 L -22 172 L -12 176 L -12 100 Z" sang={false} />
    <path d="M 0 90 L 0 182" stroke={VIEN} strokeWidth={3} opacity={0.5} />
  </g>
);

// ---------------------------------------------------------------- nón lá (bang-07-2)
// Gốc: tâm vành nón (đặt lên đỉnh đầu thì đỉnh nón ở y = -84). Vành rộng 220.
export const NonLa: React.FC = () => (
  <g>
    <Cn d="M 0 -86 L 110 -4 Q 0 24 -110 -4 Z" f="#d8c58a" />
    <Mang d="M 0 -86 L -110 -4 Q -80 4 -54 8 Z" />
    <path d="M 0 -86 L -60 4 M 0 -86 L -30 10 M 0 -86 L 0 14 M 0 -86 L 30 10 M 0 -86 L 60 4" stroke={VIEN} strokeWidth={2.2} opacity={0.4} fill="none" />
    <path d="M -76 -28 Q 0 -10 76 -28" stroke={VIEN} strokeWidth={2.5} fill="none" opacity={0.45} />
    <path d="M -108 0 Q 0 26 108 0" stroke={VIEN} strokeWidth={4} fill="none" />
    <path d="M -76 8 Q -80 46 -58 76 M 76 8 Q 80 46 58 76" stroke="#7a4a32" strokeWidth={5} fill="none" strokeLinecap="round" />
    <circle cx={-72} cy={6} r={7} fill={DO_TOI} stroke={VIEN} strokeWidth={3.5} />
    <circle cx={72} cy={6} r={7} fill={DO_TOI} stroke={VIEN} strokeWidth={3.5} />
  </g>
);

// ---------------------------------------------------------------- bát cháo có thìa (bang-07-3)
// Gốc: giữa đáy bát. Bát rộng 116 cao 54, cháo trắng, thìa gỗ cắm nghiêng. `hoi`: khói bay.
export const BatChao: React.FC<{hoi?: boolean}> = ({hoi = false}) => (
  <g>
    <Cn d="M -26 -4 L 26 -4 L 22 2 L -22 2 Z" f="#2a1c16" w={4} />
    <Cn d="M -58 -54 Q -56 -8 -28 -3 L 28 -3 Q 56 -8 58 -54 Z" f="#4a3228" />
    <Mang d="M -58 -54 Q -56 -8 -28 -3 L -20 -3 Q -46 -12 -46 -54 Z" />
    <Que d="M 8 -58 L 48 -112" f={GO} day={7} />
    <Eli cx={0} cy={-54} rx={58} ry={11} f="#4a3228" />
    <ellipse cx={0} cy={-54} rx={49} ry={7.5} fill="#f0ead8" />
    <path d="M -30 -55 q 6 -3 12 0 M 4 -52 q 6 -3 12 0 M -10 -58 q 6 -2 10 0" stroke="#cfc6ac" strokeWidth={2} fill="none" />
    <Eli cx={52} cy={-117} rx={9} ry={13} f={GO} w={4} />
    {hoi ? [-16, 14].map((x, k) => <Khoi key={k} x={x} y={-62} cao={56} pha={k * 3} />) : null}
  </g>
);

// ---------------------------------------------------------------- nến trên đế (bang-07-4)
// Gốc: giữa đáy đế nến. Đế đồng có quai tròn bên phải, nến cao 78. `chay`: có ngọn lửa. Ngọn lửa tại (0, -94).
export const NenDe: React.FC<{chay?: boolean; seed?: string}> = ({chay = true, seed = 'nen'}) => (
  <g>
    <Vong cx={62} cy={-20} rx={15} ry={13} day={6} f={DONG_TOI} />
    <Cn d="M -56 -6 Q -54 4 0 4 Q 54 4 56 -6 L 48 -14 L -48 -14 Z" f={DONG_TOI} />
    <Eli cx={0} cy={-12} rx={50} ry={9} f={DONG} w={4} />
    <Cn d="M -12 -14 L 12 -14 L 10 -20 L -10 -20 Z" f={DONG_TOI} w={4} />
    <Cn d="M -15 -18 L 15 -18 L 15 -90 Q 0 -96 -15 -90 Z" f="#efe6cc" />
    <Mang d="M -15 -18 L -6 -18 L -6 -92 Q -12 -92 -15 -90 Z" sang={false} />
    <path d="M -15 -78 Q -22 -68 -17 -56 Q -10 -52 -9 -66 Z" fill="#efe6cc" stroke={VIEN} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M 0 -92 L 0 -98" stroke={VIEN} strokeWidth={3} />
    {chay ? <Lua x={0} y={-96} k={1.1} seed={seed} /> : null}
  </g>
);

// ---------------------------------------------------------------- khăn tang trắng (bang-08-1)
// Gốc: giữa mép trên (hai tay nắm hai đầu). Dải vải trắng rộng 64 rủ xuống dài 170, nút thắt ở y 0..28, hai đuôi lệch.
export const KhanTang: React.FC = () => (
  <g>
    <Cn d="M -22 24 L 6 14 L -4 160 L -42 150 Z" f="#f1f1ee" />
    <Cn d="M 22 24 L -4 14 L 18 172 L 48 160 Z" f="#f1f1ee" />
    <Mang d="M 22 24 L -4 14 L 6 70 L 22 40 Z" sang={false} />
    <path d="M -14 50 L -26 136 M 14 56 L 30 148" stroke={VIEN} strokeWidth={2.5} opacity={0.4} fill="none" />
    <Cn d="M -34 0 Q 0 -12 34 0 L 30 22 Q 0 34 -30 22 Z" f="#f1f1ee" />
    <path d="M -20 8 Q 0 2 20 8" stroke={VIEN} strokeWidth={2.5} opacity={0.4} fill="none" />
  </g>
);

// ---------------------------------------------------------------- sách cổ bìa da (bang-10-4)
// Gốc: giữa mép dưới (hai tay đỡ). Quyển dày 100 x 128, gáy trái, khóa sắt bên phải, mép giấy ố ở dưới.
export const SachCo: React.FC = () => (
  <g>
    <Cn d="M -50 0 L 50 0 L 50 10 L -50 10 Z" f="#d2b27a" w={4} />
    <path d="M -44 5 L 44 5" stroke={VIEN} strokeWidth={2} opacity={0.5} />
    <Cn d="M -50 0 L 50 0 L 50 -128 L -50 -128 Z" f="#5a3a24" />
    <Cn d="M -50 0 L -36 0 L -36 -128 L -50 -128 Z" f="#3d2616" w={4} />
    <rect x={-28} y={-120} width={70} height={112} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.55} />
    <Cn d="M 50 0 L 30 0 L 50 -20 Z" f="#6b6e75" w={4} />
    <Cn d="M 50 -128 L 30 -128 L 50 -108 Z" f="#6b6e75" w={4} />
    <Cn d="M 28 -70 L 58 -70 L 58 -52 L 28 -52 Z" f="#6b6e75" w={4} />
    <circle cx={44} cy={-61} r={3} fill={VIEN} />
    <Mang d="M -36 0 L -20 0 L -20 -128 L -36 -128 Z" />
    <Cn d="M -12 -86 L 12 -86 L 12 -62 L -12 -62 Z" f="#7a5a38" w={3.5} />
  </g>
);

// ---------------------------------------------------------------- thiệp đỏ gấp (bang-11-2)
// Gốc: giữa mép dưới. Thiệp 88 x 116 gập đôi, viền chỉ vàng, hoa văn vàng ở giữa bìa; mép bìa sau chìa ra bên phải.
export const ThiepDo: React.FC = () => (
  <g>
    <Cn d="M -40 0 L 52 -4 L 52 -112 L -40 -116 Z" f={DO_TOI} />
    <Cn d="M -44 0 L 44 0 L 44 -116 L -44 -116 Z" f="#b8262d" />
    <Mang d="M -44 0 L -44 -116 L -32 -116 L -32 0 Z" sang={false} />
    <rect x={-35} y={-107} width={70} height={98} fill="none" stroke={VANG} strokeWidth={3} />
    <circle cx={0} cy={-58} r={17} fill="none" stroke={VANG} strokeWidth={3.5} />
    <path d="M -10 -58 L 0 -68 L 10 -58 L 0 -48 Z" fill={VANG} />
    <path d="M -26 -92 h 18 M 8 -92 h 18 M -26 -24 h 18 M 8 -24 h 18" stroke={VANG} strokeWidth={3} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- cuộn vải đỏ (bang-11-4)
// Gốc: giữa cuộn (bàn tay nắm). Cuộn đứng cao 124, rộng 64, mặt cắt xoắn ốc ở đầu trên, buộc dây gai thắt nơ ở giữa.
export const CuonVaiDo: React.FC = () => (
  <g>
    <Cn d="M -32 -56 L 32 -56 L 32 58 Q 0 72 -32 58 Z" f="#a82229" />
    <Mang d="M -32 -56 L -18 -56 L -18 64 L -32 58 Z" sang={false} />
    <Eli cx={0} cy={-56} rx={32} ry={11} f="#c4303a" />
    <ellipse cx={0} cy={-56} rx={21} ry={7} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.7} />
    <ellipse cx={0} cy={-56} rx={10} ry={3.5} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.7} />
    <path d="M -33 -4 Q 0 8 33 -4 M -33 6 Q 0 18 33 6" stroke="#e9dcb5" strokeWidth={6} fill="none" />
    <path d="M -33 -4 Q 0 8 33 -4 M -33 6 Q 0 18 33 6" stroke={VIEN} strokeWidth={1.6} fill="none" opacity={0.6} />
    <path d="M 4 6 Q 22 -14 28 4 Q 14 8 4 6 Z M 4 6 Q -4 -12 -14 -6 Q -8 6 4 6 Z" fill="#e9dcb5" stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
    <path d="M 4 8 l 6 26 M 4 8 l -6 22" stroke="#e9dcb5" strokeWidth={4} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- bút lông (bang-11-5)
// Gốc: chỗ nắm giữa cán. Cán tre đỏ nâu từ y -102 xuống 22, đầu lông chĩa xuống tới y = 100 (đang đề chữ), đỉnh cán có lỗ treo.
export const ButLong: React.FC = () => (
  <g>
    <Cn d="M -5.5 22 L 5.5 22 L 5.5 -96 L -5.5 -96 Z" f="#7a2a22" w={4.5} />
    <Cn d="M -7 -98 L 7 -98 L 7 -106 Q 0 -112 -7 -106 Z" f={GO_TOI} w={4} />
    <circle cx={0} cy={-104} r={2.2} fill={VIEN} />
    <Cn d="M -6.5 22 L 6.5 22 L 7 40 L -7 40 Z" f="#1e1618" w={4} />
    <Cn d="M -7 40 Q -13 62 -4 98 L 0 104 L 4 98 Q 13 62 7 40 Z" f="#8a6a4a" />
    <Mang d="M -7 40 Q -13 62 -4 98 L -2 70 Z" sang={false} />
  </g>
);

export const DO_THAY_ANH = {
  denDauBan: {C: () => <DenDauBan />, nhan: 'đèn dầu thân đồng (bàn)', khung: [-40, 66, -160, 2], nhom: 'thay-anh'},
  batHuong: {C: () => <BatHuong />, nhan: 'bát hương đồng cắm nhang', khung: [-56, 56, -146, 4], nhom: 'thay-anh'},
  mamCo: {C: () => <MamCo />, nhan: 'mâm cỗ cúng', khung: [-92, 92, -80, 2], nhom: 'thay-anh'},
  buaVang: {C: () => <BuaVang />, nhan: 'lá bùa vàng chữ đỏ', khung: [-30, 30, -142, 0], nhom: 'thay-anh'},
  chuongDong: {C: () => <ChuongDong />, nhan: 'chuông đồng cầm tay', khung: [-36, 36, -52, 98], nhom: 'thay-anh'},
  laBan: {C: () => <LaBan />, nhan: 'la bàn phong thủy', khung: [-62, 62, -62, 62], nhom: 'thay-anh'},
  khungAnhTho: {C: () => <KhungAnhTho />, nhan: 'khung ảnh thờ nơ đen', khung: [-50, 50, -140, 4], nhom: 'thay-anh'},
  guongCamTay: {C: () => <GuongCam />, nhan: 'gương cầm tay', khung: [-42, 42, -114, 42], nhom: 'thay-anh'},
  guongCamVo: {C: () => <GuongCam vo vien={GO} />, nhan: 'gương cầm tay vỡ', khung: [-42, 42, -114, 42], nhom: 'thay-anh'},
  bupBeVai: {C: () => <BupBeVai />, nhan: 'búp bê vải mắt cúc', khung: [-66, 66, -100, 74], nhom: 'thay-anh'},
  denLongDo: {C: () => <DenLongDo />, nhan: 'đèn lồng đỏ', khung: [-46, 46, -4, 158], nhom: 'thay-anh'},
  oDenCup: {C: () => <ODenCup />, nhan: 'ô đen cụp', khung: [-40, 26, -62, 254], nhom: 'thay-anh'},
  denPin: {C: () => <DenPin />, nhan: 'đèn pin (bật)', khung: [-28, 28, -98, 62], nhom: 'thay-anh'},
  dienThoaiVo: {C: () => <DienThoaiVo />, nhan: 'điện thoại vỡ màn', khung: [-28, 28, -74, 36], nhom: 'thay-anh'},
  depToOng: {C: () => <DepToOng />, nhan: 'dép tổ ong (một chiếc)', khung: [-30, 30, -32, 104], nhom: 'thay-anh'},
  doiDepToOng: {C: () => <DoiDepToOng />, nhan: 'dép tổ ong (một đôi)', khung: [-70, 70, -34, 122], nhom: 'thay-anh'},
  guongDong: {C: () => <GuongDong />, nhan: 'gương đồng tròn', khung: [-64, 64, -64, 64], nhom: 'thay-anh'},
  maiCheo: {C: () => <MaiCheo />, nhan: 'mái chèo', khung: [-26, 26, -190, 190], nhom: 'thay-anh'},
  nonLa: {C: () => <NonLa />, nhan: 'nón lá', khung: [-112, 112, -88, 80], nhom: 'thay-anh'},
  batChao: {C: () => <BatChao hoi />, nhan: 'bát cháo có thìa', khung: [-60, 62, -134, 4], nhom: 'thay-anh'},
  nenDe: {C: () => <NenDe />, nhan: 'nến trên đế', khung: [-78, 78, -122, 6], nhom: 'thay-anh'},
  khanTang: {C: () => <KhanTang />, nhan: 'khăn tang trắng', khung: [-44, 50, -14, 174], nhom: 'thay-anh'},
  sachCo: {C: () => <SachCo />, nhan: 'sách cổ bìa da', khung: [-52, 60, -130, 12], nhom: 'thay-anh'},
  thiepDo: {C: () => <ThiepDo />, nhan: 'thiệp đỏ gấp', khung: [-46, 54, -118, 2], nhom: 'thay-anh'},
  cuonVaiDo: {C: () => <CuonVaiDo />, nhan: 'cuộn vải đỏ', khung: [-34, 34, -70, 70], nhom: 'thay-anh'},
  butLong: {C: () => <ButLong />, nhan: 'bút lông', khung: [-14, 14, -114, 106], nhom: 'thay-anh'},
} satisfies Record<string, MonDo>;
