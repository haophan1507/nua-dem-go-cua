// Đạo cụ cầm tay nét phẳng vẽ bằng SVG, dùng lại mọi truyện (tên chung, không gắn tên nhân vật).
// Quy ước: mỗi đạo cụ là một <g> không bọc <svg>, GỐC (0,0) Ở ĐIỂM CẦM, vẽ theo cỡ người lớn ở s = 1
// (người cao khoảng 430, đầu rộng 200, bàn tay bán kính khoảng 16). Hướng mặc định: đồ dài chĩa lên (y âm).
// Phong cách như nhân vật: màu phẳng, viền VIEN dày 5, tối đa một mảng sáng/tối mờ (opacity <= 0.15), không vân.
// Đồ có chữ: nhận children vẽ trong chính hệ tọa độ của đồ, vùng chữ ghi ở chú thích từng món; `lat` giữ chiều đọc
// khi bên ngoài lật cả đồ (scale(-1,1)).
import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {VIEN} from './toc';
import {DO_MOI, type TenDoMoi} from './kho-do';

const W = 5; // nét viền chuẩn
const GIAY = '#efe3c2';
const GIAY_TOI = '#d9c996';
const DO = '#b3262b';
const VANG = '#e3b43c';
const GO = '#8a5a34';
const GO_TOI = '#5b3a22';
const KIM = '#a9adb4';

type Ch = {children?: React.ReactNode; lat?: boolean};

const Cn: React.FC<{d: string; f: string; w?: number; o?: number}> = ({d, f, w = W, o = 1}) => (
  <path d={d} fill={f} stroke={VIEN} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity={o} />
);
// Mảng sáng hoặc tối mờ duy nhất cho khối
const Mang: React.FC<{d: string; sang?: boolean}> = ({d, sang = true}) => (
  <path d={d} fill={sang ? '#fff' : '#000'} opacity={0.14} />
);
// Vùng chữ: đặt children ở tâm (cx, cy); lật ngược nếu `lat` để chữ vẫn đọc được
const Vung: React.FC<{cx: number; cy: number; lat?: boolean; children?: React.ReactNode}> = ({cx, cy, lat, children}) => (
  <g transform={`translate(${cx} ${cy}) scale(${lat ? -1 : 1} 1) translate(${-cx} ${-cy})`}>{children}</g>
);
const Thanh: React.FC<{x: number; y: number; w: number; h?: number; f?: string}> = ({x, y, w, h = 7, f = '#8a8272'}) => (
  <rect x={x} y={y} width={w} height={h} rx={3} fill={f} />
);
// Vòng (nhẫn): hình ellipse khoét lỗ
const Vong: React.FC<{cx: number; cy: number; rx: number; ry: number; day: number; f: string}> = ({cx, cy, rx, ry, day, f}) => {
  const ell = (a: number, b: number) => `M ${cx - a} ${cy} A ${a} ${b} 0 1 0 ${cx + a} ${cy} A ${a} ${b} 0 1 0 ${cx - a} ${cy} Z`;
  return <path d={`${ell(rx, ry)} ${ell(rx - day, ry - day)}`} fillRule="evenodd" fill={f} stroke={VIEN} strokeWidth={W} strokeLinejoin="round" />;
};

// ---------------------------------------------------------------- điện thoại
// Gốc: giữa thân máy, chỗ bốn ngón ôm. Thân cao 100.
export const DienThoai: React.FC<{sang?: boolean}> = ({sang = false}) => (
  <g>
    <Cn d="M -26 -66 Q -26 -72 -20 -72 L 20 -72 Q 26 -72 26 -66 L 26 28 Q 26 34 20 34 L -20 34 Q -26 34 -26 28 Z" f="#2b2f3a" />
    <rect x={-20} y={-62} width={40} height={84} rx={4} fill={sang ? '#bfe6ff' : '#0f1217'} />
    {sang ? <Mang d="M -20 -62 L 20 -62 L 20 -40 L -20 -20 Z" /> : <Mang d="M -20 -62 L -4 -62 L -20 -40 Z" />}
    <rect x={-6} y={-69} width={12} height={4} rx={2} fill="#0f1217" />
    <circle cx={0} cy={28} r={2.6} fill="#0f1217" />
  </g>
);
// Cục gạch cũ có bàn phím; ăng ten ngắn
export const DienThoaiGach: React.FC<{sang?: boolean}> = ({sang = false}) => (
  <g>
    <Cn d="M 8 -92 L 18 -92 L 18 -72 L 8 -72 Z" f="#2a2d2a" />
    <Cn d="M -25 -68 Q -25 -76 -17 -76 L 17 -76 Q 25 -76 25 -68 L 25 28 Q 25 36 17 36 L -17 36 Q -25 36 -25 28 Z" f="#3a3d3a" />
    <rect x={-17} y={-66} width={34} height={36} rx={3} fill={sang ? '#a8d08a' : '#1a2018'} />
    {[-10, 6, 22].map((y) => [-13, 0, 13].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#7a7e78" />))}
    <Mang d="M -25 -68 Q -25 -76 -17 -76 L -8 -76 L -25 -50 Z" />
  </g>
);

// ---------------------------------------------------------------- kéo
// Gốc: giữa hai vòng tay cầm. Mũi kéo chĩa lên, dài khoảng 100.
export const Keo: React.FC<{mo?: number}> = ({mo = 0.15}) => {
  const a = mo * 20; // độ mở lưỡi
  return (
    <g>
      <Vong cx={-16} cy={6} rx={14} ry={18} day={10} f={DO} />
      <Vong cx={16} cy={6} rx={14} ry={18} day={10} f={DO} />
      <g transform={`rotate(${-a} 0 -14)`}><Cn d="M -12 -6 L 3 -14 L -3 -104 L -9 -96 Z" f={KIM} /></g>
      <g transform={`rotate(${a} 0 -14)`}><Cn d="M 12 -6 L -3 -14 L 3 -104 L 9 -96 Z" f="#c6c9cf" /></g>
      <circle cx={0} cy={-12} r={5} fill="#6b6e75" stroke={VIEN} strokeWidth={4} />
    </g>
  );
};

// ---------------------------------------------------------------- tờ giấy cắt hàng mã
// Gốc: giữa mép dưới tờ giấy (ngón cái và ngón trỏ kẹp mép). Giấy 84 x 104, hoa văn khoét là hình người giấy.
export const ToCatHangMa: React.FC<{mau?: string}> = ({mau = DO}) => {
  // sáu ô khoét hình thoi (cắt kiểu tiền giấy) xếp hai cột ba hàng, mép trên răng cưa
  const thoi = (cx: number, cy: number) => `M ${cx} ${cy - 11} L ${cx + 9} ${cy} L ${cx} ${cy + 11} L ${cx - 9} ${cy} Z`;
  const o = [-16, 16].flatMap((x) => [-78, -50, -22].map((y) => thoi(x, y))).join(' ');
  return (
    <g>
      <path fillRule="evenodd" fill={mau} stroke={VIEN} strokeWidth={W} strokeLinejoin="round"
        d={`M -42 0 L 42 0 L 42 -100 L 32 -92 L 22 -100 L 12 -92 L 2 -100 L -8 -92 L -18 -100 L -28 -92 L -42 -100 Z ${o}`} />
      <Mang d="M -42 0 L -42 -100 L -28 -92 L -26 0 Z" sang={false} />
    </g>
  );
};

// ---------------------------------------------------------------- xô gỗ có quai
// Gốc: giữa quai, chỗ bàn tay xách. Quai nhô lên, xô treo bên dưới (miệng ở y = 50, đáy ở y = 128).
export const XoGo: React.FC<{nuoc?: boolean}> = ({nuoc = true}) => (
  <g>
    <path d="M -44 52 Q -44 4 0 4 Q 44 4 44 52" fill="none" stroke={VIEN} strokeWidth={13} strokeLinecap="round" />
    <path d="M -44 52 Q -44 4 0 4 Q 44 4 44 52" fill="none" stroke={KIM} strokeWidth={4} strokeLinecap="round" />
    <Cn d="M -48 50 L 48 50 L 40 126 Q 40 130 36 130 L -36 130 Q -40 130 -40 126 Z" f={GO} />
    <path d="M -22 52 L -19 128 M 0 52 L 0 130 M 22 52 L 19 128" stroke={GO_TOI} strokeWidth={4} fill="none" opacity={0.0} />
    <path d="M -45 78 L 45 78" stroke={VIEN} strokeWidth={5} />
    <path d="M -42 106 L 42 106" stroke={VIEN} strokeWidth={5} />
    <Mang d="M -48 50 L -22 50 L -18 130 L -36 130 L -40 126 Z" sang={false} />
    <ellipse cx={0} cy={50} rx={48} ry={9} fill={nuoc ? '#1e2630' : GO_TOI} stroke={VIEN} strokeWidth={W} />
    <circle cx={-44} cy={52} r={6} fill={KIM} stroke={VIEN} strokeWidth={4} />
    <circle cx={44} cy={52} r={6} fill={KIM} stroke={VIEN} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- phong bì
// Gốc: giữa mép dưới. Phong bì 100 x 66, nắp gập có dấu sáp đỏ.
export const PhongBi: React.FC = () => (
  <g>
    <Cn d="M -50 0 L 50 0 L 50 -66 L -50 -66 Z" f={GIAY} />
    <Cn d="M -50 -66 L 0 -26 L 50 -66 Z" f={GIAY_TOI} />
    <path d="M -50 0 L -12 -34 M 50 0 L 12 -34" stroke={VIEN} strokeWidth={4} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={-26} r={8} fill={DO} stroke={VIEN} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- tờ đơn đặt hàng
// Gốc: giữa mép dưới. Giấy 92 x 128. Vùng chữ cho code: x -36..36, y -96..-14 (tâm 0,-55).
export const VUNG_DON = {cx: 0, cy: -55, w: 72, h: 82};
export const DonDatHang: React.FC<Ch> = ({children, lat}) => (
  <g>
    <Cn d="M -46 0 L 46 0 L 46 -128 L -46 -128 Z" f={GIAY} />
    <Thanh x={-28} y={-118} w={56} h={9} f="#6e5f44" />
    <rect x={-36} y={-96} width={72} height={82} fill="none" stroke={VIEN} strokeWidth={4} />
    <path d="M -36 -68 L 36 -68 M -36 -40 L 36 -40" stroke={VIEN} strokeWidth={4} />
    {children ? <Vung cx={0} cy={-55} lat={lat}>{children}</Vung> : (
      <g>
        <Thanh x={-30} y={-88} w={40} /><Thanh x={-30} y={-60} w={52} /><Thanh x={-30} y={-32} w={30} />
      </g>
    )}
    <Mang d="M -46 0 L -46 -128 L -34 -128 L -34 0 Z" sang={false} />
  </g>
);

// ---------------------------------------------------------------- đèn dầu cầm tay
// Gốc: vòng xách trên đỉnh (bàn tay xách). Đèn treo bên dưới: nắp y 10..28, bóng thủy tinh 28..96, đế 96..124.
// Ngọn lửa tại (0, 76). Quầng sáng là phần riêng (QuangDenDau), đặt phủ lên trên cảnh.
export const TAM_LUA = {x: 0, y: 76};
const lua = (frame: number, seed: string) => {
  const nhay = random(`${seed}-${Math.floor(frame / 2)}`);
  return {lech: Math.sin(frame * 0.33) * 2.4 + (nhay - 0.5) * 2.4, co: 0.9 + nhay * 0.2};
};
export const DenDau: React.FC<{tat?: boolean; seed?: string}> = ({tat = false, seed = 'den'}) => {
  const frame = useCurrentFrame();
  const {lech, co} = lua(frame, seed);
  return (
    <g>
      <Vong cx={0} cy={0} rx={14} ry={14} day={9} f={KIM} />
      <Cn d="M -22 28 L -14 10 L 14 10 L 22 28 Z" f="#5a5a5e" />
      <Cn d="M -23 28 Q -27 62 -20 96 L 20 96 Q 27 62 23 28 Z" f="#f4e1a8" w={W} />
      <Mang d="M -23 28 Q -27 62 -20 96 L -10 96 Q -16 62 -12 28 Z" />
      {!tat ? (
        <g transform={`translate(${lech * 0.5} 0)`}>
          <path d={`M -9 94 Q -14 76 ${lech * 0.3} ${52 - co * 14} Q ${lech * 0.6 + 6} 70 9 94 Z`} fill="#ffa63a" />
          <path d={`M -4 94 Q -6 80 ${lech * 0.25} ${64 - co * 8} Q 5 80 4 94 Z`} fill="#fff1a8" />
        </g>
      ) : null}
      <Cn d="M -27 96 L 27 96 L 31 118 Q 31 124 25 124 L -25 124 Q -31 124 -31 118 Z" f="#a8823a" />
      <path d="M -23 28 L -23 96 M 23 28 L 23 96" stroke={VIEN} strokeWidth={W} fill="none" />
    </g>
  );
};
export const QuangDenDau: React.FC<{r?: number; seed?: string; tat?: boolean}> = ({r = 260, seed = 'den', tat = false}) => {
  const frame = useCurrentFrame();
  const {co} = lua(frame, seed);
  const id = `qd-${seed}`;
  if (tat) return null;
  return (
    <g style={{pointerEvents: 'none'}}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#ffc46a" stopOpacity={0.55} />
          <stop offset="0.45" stopColor="#ff9a3c" stopOpacity={0.22} />
          <stop offset="1" stopColor="#ff8a2a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={TAM_LUA.x} cy={TAM_LUA.y} r={r * (0.96 + co * 0.08)} fill={`url(#${id})`} />
    </g>
  );
};

// ---------------------------------------------------------------- chùm chìa khóa
// Gốc: tâm vòng khóa (ngón tay móc vào vòng). Chìa treo xuống dài khoảng 90. `lac` là biên độ lắc (độ).
export const ChumChiaKhoa: React.FC<{lac?: number}> = ({lac = 0}) => {
  const frame = useCurrentFrame();
  const g = Math.sin(frame * 0.22) * lac;
  const chia = (goc: number, mau: string, dai: number, k: number) => (
    <g transform={`rotate(${goc} 0 0)`} key={k}>
      <Cn d={`M -4 28 L 4 28 L 4 ${28 + dai} L -4 ${28 + dai} Z`} f={mau} />
      <Cn d={`M 4 ${28 + dai - 20} L 14 ${28 + dai - 20} L 14 ${28 + dai - 12} L 4 ${28 + dai - 12} Z`} f={mau} w={4} />
      <Cn d={`M 4 ${28 + dai - 8} L 12 ${28 + dai - 8} L 12 ${28 + dai} L 4 ${28 + dai} Z`} f={mau} w={4} />
      <Vong cx={0} cy={22} rx={14} ry={14} day={9} f={mau} />
    </g>
  );
  return (
    <g transform={`rotate(${g})`}>
      {chia(-22, '#a8823a', 58, 0)}
      {chia(0, '#c6c9cf', 70, 1)}
      {chia(22, '#6b6e75', 52, 2)}
      <Vong cx={0} cy={0} rx={20} ry={20} day={10} f={KIM} />
    </g>
  );
};

// ---------------------------------------------------------------- gậy khều
// Gốc: chỗ nắm, quấn vải đỏ. Gậy dài từ y = +50 tới y = -230, đầu móc cong sang phải.
export const GayKheu: React.FC = () => (
  <g>
    <path d="M 0 52 L 0 -214 Q 0 -240 24 -240 Q 40 -240 40 -224" fill="none" stroke={VIEN} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 0 52 L 0 -214 Q 0 -240 24 -240 Q 40 -240 40 -224" fill="none" stroke={GO} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    <Cn d="M -9 -18 L 9 -18 L 9 18 L -9 18 Z" f={DO} />
  </g>
);

// ---------------------------------------------------------------- bát thuốc
// Gốc: giữa đáy bát (bàn tay nâng đáy). Bát rộng 108, cao 56. `hoi`: hơi bốc lên theo frame.
export const BatThuoc: React.FC<{hoi?: boolean}> = ({hoi = true}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <Cn d="M -54 -58 Q -52 -6 -22 -4 L 22 -4 Q 52 -6 54 -58 Z" f="#d8d0bc" />
      <Mang d="M -54 -58 Q -52 -6 -22 -4 L -14 -4 Q -40 -10 -40 -58 Z" sang={false} />
      <path d="M -52 -34 Q 0 -26 52 -34" fill="none" stroke="#4a6c8a" strokeWidth={7} />
      <Cn d="M -24 -4 L 24 -4 L 20 0 L -20 0 Z" f="#c4baa0" w={4} />
      <ellipse cx={0} cy={-58} rx={54} ry={10} fill="#d8d0bc" stroke={VIEN} strokeWidth={W} />
      <ellipse cx={0} cy={-58} rx={45} ry={6.5} fill="#2a1b13" />
      {hoi ? [-22, 0, 22].map((x, k) => {
        const ph = frame / 14 + k * 2.1;
        const up = ((frame / 70 + k * 0.33) % 1);
        const o = interpolate(up, [0, 0.2, 0.8, 1], [0, 0.5, 0.35, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const y0 = -70 - up * 30;
        return <path key={k} d={`M ${x} ${y0} q ${Math.sin(ph) * 9} -16 0 -30 q ${-Math.sin(ph) * 9} -16 0 -30`} fill="none" stroke="#e6e8ec" strokeWidth={7} strokeLinecap="round" opacity={o} />;
      }) : null}
    </g>
  );
};

// ---------------------------------------------------------------- tờ biên lai
// Gốc: giữa mép dưới. Giấy 72 x 120, có dấu đỏ tròn. Vùng chữ: x -28..28, y -100..-40.
export const BienLai: React.FC<Ch> = ({children, lat}) => (
  <g>
    <Cn d="M -36 0 L 36 0 L 36 -120 L -36 -120 Z" f="#f1ead6" />
    {children ? <Vung cx={0} cy={-70} lat={lat}>{children}</Vung> : (
      <g>
        <Thanh x={-26} y={-108} w={52} h={8} f="#6e5f44" />
        <Thanh x={-26} y={-88} w={40} /><Thanh x={-26} y={-72} w={48} /><Thanh x={-26} y={-56} w={34} />
      </g>
    )}
    <circle cx={14} cy={-26} r={15} fill="none" stroke={DO} strokeWidth={5} />
    <circle cx={14} cy={-26} r={5} fill={DO} />
    <path d="M -26 -26 L -2 -26" stroke={VIEN} strokeWidth={4} strokeLinecap="round" />
    <Mang d="M -36 0 L -36 -120 L -24 -120 L -24 0 Z" sang={false} />
  </g>
);

// ---------------------------------------------------------------- tờ canh thiếp đỏ gấp tư
// Gốc: giữa mép dưới. `mo` 0 = gấp tư (56 x 70), 1 = mở hết (112 x 140), có thể nội suy theo frame.
// Vùng chữ khi mở: x -44..44, y -118..-22 (tâm 0,-70).
export const CanhThiep: React.FC<{mo?: number} & Ch> = ({mo = 0, children, lat}) => {
  const w = 28 + 28 * mo, h = 70 + 70 * mo;
  return (
    <g>
      <Cn d={`M ${-w} 0 L ${w} 0 L ${w} ${-h} L ${-w} ${-h} Z`} f={DO} />
      <rect x={-w + 7} y={-h + 7} width={2 * w - 14} height={h - 14} fill="none" stroke={VANG} strokeWidth={4} />
      {mo > 0.45 ? <path d={`M 0 ${-h + 7} L 0 -7 M ${-w + 7} ${-h / 2} L ${w - 7} ${-h / 2}`} stroke={VIEN} strokeWidth={4} opacity={0.5} /> : null}
      {mo < 0.45 ? <circle cx={0} cy={-h / 2} r={10} fill={VANG} stroke={VIEN} strokeWidth={4} /> : (
        children ? <Vung cx={0} cy={-70} lat={lat}>{children}</Vung> : (
          <g><Thanh x={-30} y={-102} w={60} f={VANG} /><Thanh x={-30} y={-78} w={44} f={VANG} /><Thanh x={-30} y={-54} w={52} f={VANG} /></g>
        )
      )}
      <Mang d={`M ${-w} 0 L ${-w} ${-h} L ${-w + 10} ${-h} L ${-w + 10} 0 Z`} sang={false} />
    </g>
  );
};

// ---------------------------------------------------------------- xấp giấy vàng mã
// Gốc: giữa mép dưới xấp giấy. Xấp 84 x 96, bốn tờ so le, tờ trên cùng có ô bạc.
export const XapGiayVang: React.FC = () => (
  <g>
    {[3, 2, 1, 0].map((k) => (
      <g key={k} transform={`translate(${-k * 4} ${k * 4})`}>
        <Cn d="M -40 0 L 40 0 L 40 -88 L -40 -88 Z" f={k % 2 ? '#d6b13e' : '#e6c34a'} />
      </g>
    ))}
    {/* ba tờ lệch nhau, mép chìa ra ở cạnh phải và cạnh trên */}
    <Cn d="M 40 -70 L 49 -73 L 49 -4 L 40 -2 Z" f="#f0d466" w={4} />
    <Cn d="M 40 -52 L 46 -50 L 46 -10 L 40 -8 Z" f="#d6b13e" w={4} />
    <Cn d="M -30 -88 L -22 -96 L 18 -97 L 24 -88 Z" f="#f0d466" w={4} />
    <rect x={-20} y={-62} width={40} height={36} fill="#f2ecd6" stroke={VIEN} strokeWidth={4} />
    <circle cx={0} cy={-44} r={9} fill={DO} />
    <Mang d="M -40 0 L -40 -88 L -28 -88 L -28 0 Z" sang={false} />
  </g>
);

// ---------------------------------------------------------------- bó nhang
// Gốc: chỗ nắm dưới dây buộc. Bảy cây nhang xòe nhẹ lên tới y = -150, đầu đỏ cháy, khói mảnh bốc lên. `chay` tắt đầu lửa khi false.
export const BoNhang: React.FC<{chay?: boolean}> = ({chay = true}) => {
  const frame = useCurrentFrame();
  const goc = [-9, -6, -3, 0, 3, 6, 9];
  return (
    <g>
      {goc.map((a, k) => (
        <g key={k} transform={`rotate(${a} 0 12)`}>
          <Cn d="M -4.5 12 L 4.5 12 L 4.5 -144 L -4.5 -144 Z" f="#c9a46a" w={4} />
          <rect x={-4.5} y={-144} width={9} height={22} fill={DO} stroke={VIEN} strokeWidth={4} />
          {chay ? <circle cx={0} cy={-146} r={5.5} fill={k % 2 ? '#ff7a1a' : '#ffb23a'} /> : null}
        </g>
      ))}
      <Cn d="M -17 -26 L 17 -26 L 17 -8 L -17 -8 Z" f={DO} w={4} />
      {chay ? [-1, 1].map((d, k) => {
        const ph = frame / 11 + k * 2;
        return <path key={k} d={`M ${d * 9} -160 q ${Math.sin(ph) * 14} -22 ${Math.sin(ph + 1) * 6} -44 q ${-Math.sin(ph) * 14} -22 ${Math.sin(ph + 2) * 8} -44`} fill="none" stroke="#d6d9de" strokeWidth={5} strokeLinecap="round" opacity={0.5} />;
      }) : null}
    </g>
  );
};

// ---------------------------------------------------------------- hộp bánh trà
// Gốc: giữa đáy hộp (bàn tay nâng đáy). Hộp 112 x 78 kể cả nắp, dây ruy băng vàng.
export const HopBanhTra: React.FC = () => (
  <g>
    <Cn d="M -54 -60 L 54 -60 L 54 0 L -54 0 Z" f="#7a1f24" />
    <Mang d="M -54 -60 L -34 -60 L -34 0 L -54 0 Z" sang={false} />
    <path d="M -54 -14 L 54 -14" stroke={VANG} strokeWidth={5} />
    <Cn d="M -60 -84 L 60 -84 L 60 -58 L -60 -58 Z" f="#8e262b" />
    <rect x={-52} y={-77} width={104} height={12} fill="none" stroke={VANG} strokeWidth={4} />
    <circle cx={0} cy={-71} r={14} fill={VANG} stroke={VIEN} strokeWidth={4} />
    <circle cx={0} cy={-71} r={5.5} fill="#7a1f24" />
  </g>
);

// ---------------------------------------------------------------- cuộn chỉ đỏ
// Gốc: tâm cuộn chỉ (ngón tay kẹp giữa hai đầu). `keo`: độ dài đoạn chỉ kéo ra bên phải (0 = không kéo, tới 400+).
export const CuonChiDo: React.FC<{keo?: number}> = ({keo = 0}) => {
  const pts: string[] = [];
  const n = Math.max(2, Math.round(keo / 12));
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * keo;
    pts.push(`${i ? 'L' : 'M'} ${(14 + t).toFixed(1)} ${(6 + Math.sin(t / 34) * 11 + t * 0.12).toFixed(1)}`);
  }
  return (
    <g>
      {keo > 0 ? (
        <g>
          <path d={pts.join(' ')} fill="none" stroke={VIEN} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          <path d={pts.join(' ')} fill="none" stroke="#c0282d" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
      <Cn d="M -16 -26 L 16 -26 L 16 26 L -16 26 Z" f="#c0282d" />
      <Mang d="M -16 -26 L -6 -26 L -6 26 L -16 26 Z" sang={false} />
      <Cn d="M -24 -36 L 24 -36 L 24 -26 L -24 -26 Z" f="#c79a5a" w={4} />
      <Cn d="M -24 26 L 24 26 L 24 36 L -24 36 Z" f="#c79a5a" w={4} />
    </g>
  );
};

// ---------------------------------------------------------------- giày giấy thêu
// Gốc: giữa mũi giày, chỗ hai ngón kẹp phần mu giày. Giày dài 118, mũi cong lên bên phải. `doi`: thêm chiếc thứ hai phía sau.
const Giay: React.FC<{mau: string}> = ({mau}) => (
  <g transform="translate(0 14)">
    {/* hài: thân thấp, miệng khoét rộng, mũi nhọn vếch lên, đế mỏng, không dây */}
    <Cn d="M -50 2 L 54 2 L 54 10 L -50 10 Z" f="#f3ecd8" />
    <Cn d="M -50 2 Q -52 -14 -44 -22 L 8 -22 Q 34 -18 48 -8 Q 62 -20 70 -34 Q 72 -10 56 2 Z" f={mau} />
    <path d="M -44 -22 Q -20 -12 8 -22 Q -20 -30 -44 -22 Z" fill="#3a1a16" stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
    <Mang d="M -48 -4 Q -48 -14 -42 -18 L 6 -18 Q 30 -14 44 -6 Z" />
    {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={30} cy={-24} rx={6} ry={10} transform={`rotate(${r} 30 -14) translate(0 -2)`} fill={VANG} stroke={VIEN} strokeWidth={3} />)}
    <circle cx={30} cy={-14} r={5} fill={DO} stroke={VIEN} strokeWidth={3} />
  </g>
);
export const GiayGiayTheu: React.FC<{doi?: boolean; mau?: string}> = ({doi = false, mau = '#d8453a'}) => (
  <g>
    {doi ? <g transform="translate(-10 -40)"><Giay mau={mau} /></g> : null}
    <Giay mau={mau} />
  </g>
);

// ---------------------------------------------------------------- dải lụa đỏ
// Gốc: giữa mép trên (hai ngón kẹp), lụa rủ xuống dài 230, rộng 68, đuôi xẻ chữ V, lượn nhẹ theo frame. `song`: độ lượn.
// Vùng chữ (chữ dọc): x -22..22, y 26..186 (tâm 0,106).
export const DaiLuaDo: React.FC<{song?: number} & Ch> = ({song = 1, children, lat}) => {
  const frame = useCurrentFrame();
  const dx = (y: number) => Math.sin(frame / 12 + y / 40) * 3.5 * song * (y / 230);
  const trai: string[] = [], phai: string[] = [];
  for (let y = 0; y <= 230; y += 23) { trai.push(`${(-34 + dx(y)).toFixed(1)} ${y}`); phai.push(`${(34 + dx(y)).toFixed(1)} ${y}`); }
  const d = `M ${trai.join(' L ')} L ${dx(200).toFixed(1)} 202 L ${phai.reverse().join(' L ')} Z`;
  return (
    <g>
      <path d={d} fill="#c4262e" stroke={VIEN} strokeWidth={W} strokeLinejoin="round" />
      <path d={`M ${(-27 + dx(0)).toFixed(1)} 6 L ${(-27 + dx(190)).toFixed(1)} 190 M ${(27 + dx(0)).toFixed(1)} 6 L ${(27 + dx(190)).toFixed(1)} 190`} stroke={VANG} strokeWidth={4} fill="none" strokeLinecap="round" />
      {children ? <Vung cx={0} cy={106} lat={lat}>{children}</Vung> : (
        <g><Thanh x={-6} y={34} w={12} h={30} f={VANG} /><Thanh x={-6} y={76} w={12} h={30} f={VANG} /><Thanh x={-6} y={118} w={12} h={30} f={VANG} /></g>
      )}
      <Cn d="M -36 -4 L 36 -4 L 36 8 L -36 8 Z" f="#8a1a20" w={4} />
    </g>
  );
};

// ---------------------------------------------------------------- bát gỗ nước đen
// Gốc: giữa đáy bát. Bát rộng 124, cao 54, nước đen lăn tăn một vòng sóng chậm.
export const BatGoNuocDen: React.FC = () => {
  const frame = useCurrentFrame();
  const r = ((frame / 80) % 1);
  return (
    <g>
      <Cn d="M -28 -6 L 28 -6 L 24 0 L -24 0 Z" f={GO_TOI} w={4} />
      <Cn d="M -62 -52 Q -58 -8 -30 -5 L 30 -5 Q 58 -8 62 -52 Z" f={GO} />
      <Mang d="M -62 -52 Q -58 -8 -30 -5 L -22 -5 Q -48 -12 -48 -52 Z" sang={false} />
      <ellipse cx={0} cy={-52} rx={62} ry={11} fill="#6a4326" stroke={VIEN} strokeWidth={W} />
      <ellipse cx={0} cy={-52} rx={53} ry={7.5} fill="#0e1014" />
      <ellipse cx={0} cy={-52} rx={10 + r * 38} ry={2 + r * 4} fill="none" stroke="#5a6270" strokeWidth={3} opacity={1 - r} />
    </g>
  );
};

// ---------------------------------------------------------------- quyển sổ
// Gốc: giữa mép dưới (hai ngón kẹp gáy dưới). `mo` 0 = đóng (76 x 100), 1 = mở (152 x 100). Vùng chữ khi mở: hai trang, tâm (-38,-52) và (38,-52).
export const QuyenSo: React.FC<{mo?: number} & Ch> = ({mo = 0, children, lat}) => {
  const w = 38 + 38 * mo;
  return (
    <g>
      <Cn d={`M ${-w - 2} 2 L ${w + 2} 2 L ${w + 2} -102 L ${-w - 2} -102 Z`} f={GO_TOI} />
      {mo > 0.5 ? (
        <g>
          <Cn d={`M ${-w} 0 L 0 0 L 0 -100 L ${-w} -100 Z`} f={GIAY} w={4} />
          <Cn d={`M 0 0 L ${w} 0 L ${w} -100 L 0 -100 Z`} f={GIAY} w={4} />
          <Mang d={`M -6 0 L 6 0 L 6 -100 L -6 -100 Z`} sang={false} />
          {children ? <Vung cx={0} cy={-52} lat={lat}>{children}</Vung> : (
            <g>{[-50, -30, -10].map((y) => <Thanh key={y} x={-62} y={y - 40} w={48} />)}{[-50, -30, -10].map((y) => <Thanh key={`r${y}`} x={14} y={y - 40} w={48} />)}</g>
          )}
        </g>
      ) : (
        <g>
          <Cn d="M -38 0 L -26 0 L -26 -100 L -38 -100 Z" f="#3d2614" w={4} />
          <rect x={-14} y={-76} width={40} height={26} rx={3} fill={GIAY} stroke={VIEN} strokeWidth={4} />
          <Thanh x={-8} y={-68} w={28} h={5} />
          <Mang d="M -38 0 L 38 0 L 38 -100 L 20 -100 Z" sang={false} />
        </g>
      )}
    </g>
  );
};

// ---------------------------------------------------------------- mảnh giấy nhỏ cháy mép
// Gốc: giữa mép dưới (hai ngón kẹp). Mảnh 56 x 46, mép trên cháy răng cưa, than đen rồi đốm lửa đỏ. `chay`: 0 lành, 1 cháy nhiều.
export const ManhGiayChay: React.FC<{chay?: number; lua?: boolean}> = ({chay = 1, lua = false}) => {
  const k = 0.4 + 0.6 * chay; // mức cháy ăn vào giấy
  const muc = (y: number) => -46 * (1 - 0.3 * (1 - k)) + y * k;
  const diem: [number, number][] = [[28, -22], [20, -30], [22, -38], [10, -33], [4, -46], [-6, -37], [-16, -42], [-28, -28]];
  const d = `M -28 0 L 28 0 ${diem.map(([x, y]) => `L ${x} ${(y * k + (-14) * (1 - k)).toFixed(1)}`).join(' ')} Z`;
  void muc;
  return (
    <g>
      <path d={d} fill="#3a2a1c" stroke={VIEN} strokeWidth={W} strokeLinejoin="round" />
      <path d={d} fill={GIAY} transform="translate(0 -1) scale(0.84 0.86) translate(0 0)" />
      <Thanh x={-14} y={-18} w={26} h={5} f="#6e5f44" />
      {lua ? [[20, -30], [-6, -37], [10, -33]].map(([x, y], i) => <circle key={i} cx={x * 1} cy={y * k - 14 * (1 - k)} r={3.2} fill="#ff7a1a" />) : null}
    </g>
  );
};

// ---------------------------------------------------------------- ghế gỗ
// Gốc: giữa đáy (sàn). Vẽ ở cỡ người s = 1 (mặt ghế cao 46: hông người `tu: 'ngoi'` ngồi đúng lên mặt ghế, cỡ chuẩn 52).
// `lung` là bên có lưng ghế (trên màn hình). Phóng bằng s của người (1,2 thì s={1.2}).
export const GheGo: React.FC<{lung?: 'T' | 'P'; s?: number}> = ({lung = 'P', s = 1}) => {
  const d = lung === 'P' ? 1 : -1;
  return (
    <g transform={`scale(${s})`}>
      <Cn d={`M ${d * 54 - 8} 0 L ${d * 54 + 8} 0 L ${d * 54 + 8} -176 L ${d * 54 - 8} -176 Z`} f={GO} />
      <Cn d={`M ${d * 50 - 5} -168 L ${d * 50 + 5} -168 L ${d * 50 + 5} -104 L ${d * 50 - 5} -104 Z`} f={GO_TOI} />
      <Cn d={`M ${-d * 54 - 7} 0 L ${-d * 54 + 7} 0 L ${-d * 54 + 7} -34 L ${-d * 54 - 7} -34 Z`} f={GO} />
      <Cn d="M -70 -60 L 70 -60 L 70 -44 L -70 -44 Z" f={GO} />
      <Cn d={`M ${-d * 50 - 6} -44 L ${-d * 50 + 6} -44 L ${-d * 50 + 6} 0 L ${-d * 50 - 6} 0 Z`} f={GO_TOI} />
      <Mang d="M -70 -60 L 70 -60 L 70 -52 L -70 -52 Z" />
    </g>
  );
};

// ---------------------------------------------------------------- chuỗi hạt gỗ trầm cầm tay
// Gốc: bàn tay nắm đầu chuỗi, chuỗi buông xuống đến y = 72, tua đỏ cuối.
export const ChuoiHat: React.FC = () => {
  // Gốc: tâm lòng bàn tay (bàn tay tròn bán kính 16). Vòng hạt khép kín thòng xuống từ trong nắm tay;
  // bỏ các hạt nằm trong bàn tay để dù vẽ trước hay sau tay đều trông như hạt nằm trong lòng tay. Tua đỏ ở đáy vòng.
  const R = 24, cy = 8 + R, n = 18;
  const hat = Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return {x: Math.sin(a) * R * 0.8, y: cy - Math.cos(a) * R};
  }).filter((h) => Math.hypot(h.x, h.y) > 17);
  return (
    <g>
      {hat.map((h, i) => <circle key={i} cx={h.x} cy={h.y} r={5.2} fill={GO_TOI} stroke={VIEN} strokeWidth={2.5} />)}
      <circle cx={0} cy={cy + R + 5} r={6.5} fill={GO_TOI} stroke={VIEN} strokeWidth={2.5} />
      <path d={`M 0 ${cy + R + 11} l -5 15 M 0 ${cy + R + 11} l 0 17 M 0 ${cy + R + 11} l 5 15`} stroke={DO} strokeWidth={3.5} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- phong bì nằm trên nền
// Gốc: giữa đáy, có bóng dưới.
export const PhongBiNen: React.FC = () => (
  <g>
    <ellipse cx={0} cy={4} rx={70} ry={9} fill="rgba(0,0,0,0.35)" />
    <g transform="rotate(-5) scale(1.15)"><PhongBi /></g>
  </g>
);

// ---------------------------------------------------------------- đặt đạo cụ đứng riêng trên khung 1920 x 1080
export const DatDaoCu: React.FC<{x: number; y: number; s?: number; xoay?: number; children: React.ReactNode}> = ({x, y, s = 1, xoay = 0, children}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
    <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${s})`}>{children}</g>
  </svg>
);

// ---------------------------------------------------------------- bảng tra
type TenCu =
  | 'dienThoai' | 'dienThoaiGach' | 'keo' | 'toCatHangMa' | 'xoGo' | 'phongBi' | 'donDatHang' | 'denDau' | 'chumChiaKhoa'
  | 'gayKheu' | 'batThuoc' | 'bienLai' | 'canhThiepDong' | 'canhThiepMo' | 'xapGiayVang' | 'boNhang' | 'hopBanhTra'
  | 'cuonChiDo' | 'cuonChiDoKeo' | 'giayGiayMot' | 'giayGiayDoi' | 'daiLuaDo' | 'batGoNuocDen' | 'quyenSoDong'
  | 'quyenSoMo' | 'manhGiayChay' | 'gheGo' | 'chuoiHat' | 'phongBiNen';

export type TenDaoCu = TenCu | TenDoMoi;
const moi = <K extends 'C' | 'nhan' | 'khung'>(k: K) => Object.fromEntries(Object.entries(DO_MOI).map(([t, d]) => [t, (d as Record<K, unknown>)[k]])) as Record<TenDoMoi, any>;

const DAO_CU_CU: Record<TenCu, React.FC> = {
  dienThoai: () => <DienThoai sang />,
  dienThoaiGach: () => <DienThoaiGach sang />,
  keo: () => <Keo />,
  toCatHangMa: () => <ToCatHangMa />,
  xoGo: () => <XoGo />,
  phongBi: () => <PhongBi />,
  donDatHang: () => <DonDatHang />,
  denDau: () => <DenDau />,
  chumChiaKhoa: () => <ChumChiaKhoa lac={6} />,
  gayKheu: () => <GayKheu />,
  batThuoc: () => <BatThuoc />,
  bienLai: () => <BienLai />,
  canhThiepDong: () => <CanhThiep mo={0} />,
  canhThiepMo: () => <CanhThiep mo={1} />,
  xapGiayVang: () => <XapGiayVang />,
  boNhang: () => <BoNhang />,
  hopBanhTra: () => <HopBanhTra />,
  cuonChiDo: () => <CuonChiDo />,
  cuonChiDoKeo: () => <CuonChiDo keo={150} />,
  giayGiayMot: () => <GiayGiayTheu />,
  giayGiayDoi: () => <GiayGiayTheu doi />,
  daiLuaDo: () => <DaiLuaDo />,
  batGoNuocDen: () => <BatGoNuocDen />,
  quyenSoDong: () => <QuyenSo mo={0} />,
  quyenSoMo: () => <QuyenSo mo={1} />,
  manhGiayChay: () => <ManhGiayChay lua />,
  gheGo: () => <GheGo />,
  chuoiHat: () => <ChuoiHat />,
  phongBiNen: () => <PhongBiNen />,
};
export const DAO_CU: Record<TenDaoCu, React.FC> = {...DAO_CU_CU, ...moi('C')};
// Phần phủ lên trên cảnh (quầng sáng), cùng gốc với đạo cụ cùng tên
export const DAO_CU_QUANG: Partial<Record<TenDaoCu, React.FC>> = {denDau: () => <QuangDenDau r={200} />};

const NHAN_CU: Record<TenCu, string> = {
  dienThoai: 'điện thoại thông minh', dienThoaiGach: 'điện thoại cục gạch', keo: 'kéo', toCatHangMa: 'giấy cắt hàng mã', xoGo: 'xô gỗ có quai',
  phongBi: 'phong bì', donDatHang: 'tờ đơn đặt hàng', denDau: 'đèn dầu cầm tay', chumChiaKhoa: 'chùm chìa khóa', gayKheu: 'gậy khều',
  batThuoc: 'bát thuốc', bienLai: 'tờ biên lai', canhThiepDong: 'canh thiếp gấp tư', canhThiepMo: 'canh thiếp mở', xapGiayVang: 'xấp giấy vàng mã',
  boNhang: 'bó nhang', hopBanhTra: 'hộp bánh trà', cuonChiDo: 'cuộn chỉ đỏ', cuonChiDoKeo: 'cuộn chỉ đỏ kéo dài', giayGiayMot: 'giày giấy thêu',
  giayGiayDoi: 'đôi giày giấy thêu', daiLuaDo: 'dải lụa đỏ', batGoNuocDen: 'bát gỗ nước đen', quyenSoDong: 'quyển sổ đóng',
  quyenSoMo: 'quyển sổ mở', manhGiayChay: 'mảnh giấy cháy mép', gheGo: 'ghế gỗ (gốc ở sàn)', chuoiHat: 'chuỗi hạt gỗ trầm', phongBiNen: 'phong bì nằm trên nền',
};
// Khung bao gần đúng ở s = 1 để bảng duyệt căn giữa: [trái, phải, trên, dưới] so với gốc cầm
export const NHAN_DAO_CU: Record<TenDaoCu, string> = {...NHAN_CU, ...moi('nhan')};
// Khung bao gần đúng (đồ mới khai trong kho-do)
const KHUNG_CU: Record<TenCu, [number, number, number, number]> = {
  dienThoai: [-26, 26, -72, 34], dienThoaiGach: [-25, 25, -92, 36], keo: [-29, 29, -104, 23], toCatHangMa: [-42, 42, -100, 0],
  xoGo: [-50, 50, 0, 130], phongBi: [-50, 50, -66, 0], donDatHang: [-46, 46, -128, 0], denDau: [-31, 31, -10, 124],
  chumChiaKhoa: [-30, 30, -16, 100], gayKheu: [-10, 42, -246, 52], batThuoc: [-54, 54, -160, 0], bienLai: [-36, 36, -120, 0],
  canhThiepDong: [-28, 28, -70, 0], canhThiepMo: [-56, 56, -140, 0], xapGiayVang: [-52, 40, -90, 12], boNhang: [-26, 26, -250, 14],
  hopBanhTra: [-60, 60, -106, 0], cuonChiDo: [-24, 24, -36, 36], cuonChiDoKeo: [-24, 170, -36, 56], giayGiayMot: [-52, 68, -20, 30],
  giayGiayDoi: [-62, 68, -62, 30], daiLuaDo: [-38, 38, -4, 230], batGoNuocDen: [-62, 62, -64, 0], quyenSoDong: [-42, 42, -104, 4],
  quyenSoMo: [-80, 80, -104, 4], manhGiayChay: [-28, 28, -46, 0], gheGo: [-70, 70, -176, 0], chuoiHat: [-20, 20, -6, 78], phongBiNen: [-78, 78, -80, 14],
};
export const KHUNG_DAO_CU: Record<TenDaoCu, [number, number, number, number]> = {...KHUNG_CU, ...moi('khung')};
