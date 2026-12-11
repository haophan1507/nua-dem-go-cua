// Đạo cụ cầm tay lô 2: y tế, công an, trường học, văn phòng, giấy tờ, máy móc (2026-12-12).
// Quy ước như thay-anh.tsx: gốc (0,0) ở điểm cầm (đồ đặt thì giữa đáy), cỡ người lớn s = 1, viền VIEN dày 5, màu phẳng. Không import '../dao-cu'.
import React from 'react';
import {Cn, DO, DO_TOI, DONG, Eli, GIAY, GIAY_TOI, GO, GO_TOI, KIM, Mang, Que, VANG, VIEN, Vong, W} from './thay-anh';
import type {MonDo} from './kieu';

const Hop: React.FC<{x: number; y: number; w: number; h: number; f: string; r?: number; sw?: number}> = ({x, y, w, h, f, r = 4, sw = W}) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={VIEN} strokeWidth={sw} strokeLinejoin="round" />
);
const Net: React.FC<{d: string; c?: string; w?: number; o?: number}> = ({d, c = '#000', w = 3, o = 0.28}) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} />
);
const sao = (cx: number, cy: number, R: number, r: number) =>
  Array.from({length: 10}, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const k = i % 2 ? r : R;
    return `${i ? 'L' : 'M'} ${(cx + Math.cos(a) * k).toFixed(1)} ${(cy + Math.sin(a) * k).toFixed(1)}`;
  }).join(' ') + ' Z';
const MUC = '#2a2620';

// ---------------------------------------------------------------- ống nghe
// Gốc: giữa đầu nghe tròn; hai dây chĩa lên. Cao khoảng 125.
export const OngNghe: React.FC = () => (
  <g>
    <Que d="M 0 -16 L 0 -62 Q -2 -84 -26 -110" f="#2b2f3a" day={7} />
    <Que d="M 0 -62 Q 2 -84 26 -110" f="#2b2f3a" day={7} />
    <circle cx={-28} cy={-114} r={7} fill={KIM} stroke={VIEN} strokeWidth={4} />
    <circle cx={28} cy={-114} r={7} fill={KIM} stroke={VIEN} strokeWidth={4} />
    <Cn d="M -4 -16 L 4 -16 L 4 -24 L -4 -24 Z" f="#6b6e75" w={4} />
    <Eli cx={0} cy={0} rx={19} ry={19} f={KIM} />
    <circle cx={0} cy={0} r={11} fill="#6d727b" stroke={VIEN} strokeWidth={3} />
    <Mang d="M -19 0 Q -19 -19 0 -19 L 0 -12 Q -12 -12 -12 0 Z" />
  </g>
);

// ---------------------------------------------------------------- kim tiêm
// Gốc: giữa thân ống. Kim chĩa lên, cao 190: từ kim -122 tới đĩa ấn ngón cái 78.
export const KimTiem: React.FC<{thuoc?: string; day?: number}> = ({thuoc = '#9fd6c9', day = 0.6}) => {
  const cao = 78 * day;
  return (
    <g>
      <Cn d="M -2 -64 L 2 -64 L 0 -124 Z" f={KIM} w={3.5} />
      <Cn d="M -7 -50 L 7 -50 L 4 -66 L -4 -66 Z" f="#3a7fc1" w={4} />
      <Cn d="M -10 -50 L 10 -50 L 10 32 L -10 32 Z" f="#e8eef2" />
      <rect x={-8} y={30 - cao} width={16} height={cao} fill={thuoc} />
      <Net d="M 10 -36 L 4 -36 M 10 -20 L 2 -20 M 10 -4 L 4 -4 M 10 12 L 2 12" c={VIEN} w={2.5} o={0.6} />
      <Cn d="M -24 28 L 24 28 L 24 38 L -24 38 Z" f="#e8eef2" />
      <Hop x={-3} y={38} w={6} h={32} f="#c8d0d6" r={1} sw={3.5} />
      <Hop x={-17} y={68} w={34} h={9} f="#e8eef2" r={4} />
      <Mang d="M -10 -50 L -5 -50 L -5 30 L -10 30 Z" />
    </g>
  );
};

// ---------------------------------------------------------------- lọ thuốc nâu nắp trắng
// Gốc: giữa thân lọ, cao 90.
export const LoThuoc: React.FC = () => (
  <g>
    <Cn d="M -22 -24 Q -22 -32 -14 -34 L -14 -40 L 14 -40 L 14 -34 Q 22 -32 22 -24 L 22 28 Q 22 34 16 34 L -16 34 Q -22 34 -22 28 Z" f="#8a4f1e" />
    <Mang d="M -22 -24 Q -22 -32 -14 -34 L -10 -34 Q -16 -28 -16 -22 L -16 28 Q -22 28 -22 28 Z" />
    <Cn d="M -16 -40 L 16 -40 L 16 -58 L -16 -58 Z" f="#f2f2f2" w={4.5} />
    <Net d="M -9 -56 L -9 -42 M 0 -56 L 0 -42 M 9 -56 L 9 -42" c={VIEN} w={2} o={0.35} />
    <rect x={-22} y={-14} width={44} height={34} fill={GIAY} stroke={VIEN} strokeWidth={3.5} />
    <Net d="M -15 -4 L 15 -4 M -15 4 L 8 4 M -15 12 L 12 12" c={VIEN} w={2.5} o={0.55} />
    <path d="M -3 -10 L 3 -10 L 3 -7 L 6 -7 L 6 -2 L -6 -2 L -6 -7 L -3 -7 Z" fill={DO} transform="translate(14 -2) scale(0.5)" />
  </g>
);

// ---------------------------------------------------------------- vỉ thuốc
// Gốc: giữa vỉ. `rong`: số viên đã bấm lấy ra (tính từ cuối vỉ), tối đa 8.
export const ViThuoc: React.FC<{rong?: number}> = ({rong = 3}) => {
  const o = [] as {x: number; y: number; i: number}[];
  [-32, -11, 10, 31].forEach((y, r) => [-18, 18].forEach((x, c) => o.push({x, y, i: r * 2 + c})));
  return (
    <g>
      <Cn d="M -36 -44 Q -36 -50 -30 -50 L 30 -50 Q 36 -50 36 -44 L 36 44 Q 36 50 30 50 L -30 50 Q -36 50 -36 44 Z" f="#c9ced6" />
      <Mang d="M -36 -44 Q -36 -50 -30 -50 L -16 -50 L -36 -20 Z" />
      {o.map(({x, y, i}) => i >= 8 - rong ? (
        <g key={i}><Eli cx={x} cy={y} rx={13} ry={9} f="#7d828b" w={3} /><path d={`M ${x - 9} ${y - 3} L ${x + 8} ${y + 4}`} stroke="#e8ebef" strokeWidth={2} /></g>
      ) : (
        <g key={i}><Eli cx={x} cy={y} rx={13} ry={9} f="#eaf0f4" w={3} /><Eli cx={x} cy={y} rx={8} ry={5} f="#d9a43a" w={2} /></g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- nhiệt kế
// Gốc: chỗ ngón cầm, thân chĩa lên cao 128.
export const NhietKe: React.FC = () => (
  <g>
    <Cn d="M -7 -108 Q 0 -116 7 -108 L 7 14 Q 7 22 0 22 Q -7 22 -7 14 Z" f="#dfeef3" />
    <rect x={-2} y={-62} width={4} height={76} fill="#c8332e" />
    <circle cx={0} cy={15} r={4} fill="#c8332e" />
    <Net d="M 7 -96 L 1 -96 M 7 -84 L 3 -84 M 7 -72 L 1 -72 M 7 -60 L 3 -60 M 7 -48 L 1 -48 M 7 -36 L 3 -36" c={VIEN} w={2} o={0.6} />
    <Mang d="M -7 -108 Q 0 -116 3 -112 L 3 14 L -7 14 Z" />
  </g>
);

// ---------------------------------------------------------------- khẩu trang cầm tay
// Gốc: giữa miếng khẩu trang. Quai tai móc hai bên; rộng 160.
export const KhauTrangCam: React.FC<{mau?: boolean}> = ({mau = false}) => (
  <g>
    <Que d="M -48 -14 Q -84 -14 -82 8 Q -80 30 -50 18" f="#e8eef0" day={3.5} />
    <Que d="M 48 -14 Q 84 -14 82 8 Q 80 30 50 18" f="#e8eef0" day={3.5} />
    <Cn d="M -48 -26 Q 0 -40 48 -26 L 52 22 Q 0 36 -52 22 Z" f="#cfe7ee" />
    <Net d="M -50 -8 Q 0 2 50 -8 M -51 6 Q 0 16 51 6" c={VIEN} w={3} o={0.3} />
    <path d="M -40 -30 Q 0 -40 40 -30" fill="none" stroke="#9aa5ab" strokeWidth={5} strokeLinecap="round" />
    <Mang d="M -48 -26 Q 0 -40 48 -26 L 48 -18 Q 0 -30 -48 -18 Z" />
    {mau ? <g fill="#8a1c1c"><circle cx={-12} cy={6} r={5} /><circle cx={4} cy={14} r={3} /><circle cx={-4} cy={-6} r={2.5} /></g> : null}
  </g>
);

// ---------------------------------------------------------------- cuộn băng gạc
// Gốc: giữa cuộn. `mau`: dải gạc thấm máu. Cao 130 tính cả đuôi băng.
export const BangGac: React.FC<{mau?: boolean}> = ({mau = false}) => (
  <g>
    <Cn d="M 4 24 Q 10 60 2 94 L 30 98 Q 36 60 28 22 Z" f="#f4efe6" />
    <Net d="M 8 40 L 30 42 M 8 54 L 32 56 M 6 68 L 31 70 M 4 82 L 31 84" c={VIEN} w={2} o={0.3} />
    {mau ? <path d="M 8 62 Q 12 54 22 58 Q 30 64 24 76 Q 14 82 8 72 Z" fill="#8a1c1c" opacity={0.85} /> : null}
    <circle cx={0} cy={0} r={31} fill="#f4efe6" stroke={VIEN} strokeWidth={W} />
    <circle cx={0} cy={0} r={23} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.35} />
    <circle cx={0} cy={0} r={15} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.35} />
    <circle cx={0} cy={0} r={8} fill="#c9c2b2" stroke={VIEN} strokeWidth={3} />
    <Mang d="M -31 0 Q -31 -31 0 -31 L 0 -24 Q -24 -24 -24 0 Z" />
  </g>
);

// ---------------------------------------------------------------- bệnh án kẹp bảng
// Gốc: giữa cạnh dưới bảng, tay nắm chân bảng. Cao 128, rộng 92.
export const BenhAnKep: React.FC = () => (
  <g>
    <Hop x={-44} y={-126} w={88} h={128} f={GO} r={6} />
    <Cn d="M -36 -108 L 36 -108 L 36 -8 L -36 -8 Z" f="#f4f1e6" w={3.5} />
    <Net d="M -28 -92 L 28 -92 M -28 -80 L 28 -80 M -28 -68 L 20 -68 M -28 -56 L 28 -56 M -28 -44 L 28 -44 M -28 -32 L 14 -32 M -28 -20 L 28 -20" c={VIEN} w={2.5} o={0.4} />
    <path d="M -28 -104 L 6 -104" stroke={DO_TOI} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    <Cn d="M -24 -132 L 24 -132 L 24 -112 L -24 -112 Z" f={KIM} w={4.5} />
    <rect x={-8} y={-126} width={16} height={6} rx={3} fill="#6b6e75" />
    <Mang d="M -44 -126 L -38 -126 L -38 2 L -44 2 Z" />
  </g>
);

// ---------------------------------------------------------------- còng số tám
// Gốc: giữa dây xích; hai vòng còng thõng xuống. Cao 76.
export const CongSoTam: React.FC = () => (
  <g>
    <Vong cx={-9} cy={0} rx={12} ry={7} day={4} f="#8e939c" />
    <Vong cx={9} cy={0} rx={12} ry={7} day={4} f="#8e939c" />
    {[-32, 32].map((x) => (
      <g key={x}>
        <Vong cx={x} cy={36} rx={23} ry={28} day={9} f={KIM} />
        <Cn d={`M ${x - 11} -10 L ${x + 11} -10 L ${x + 11} 10 L ${x - 11} 10 Z`} f="#8e939c" />
        <circle cx={x} cy={0} r={3} fill={VIEN} />
        <Mang d={`M ${x - 23} 36 Q ${x - 23} 12 ${x} 8 L ${x} 14 Q ${x - 14} 16 ${x - 14} 36 Z`} />
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------- dùi cui
// Gốc: giữa cán cầm. Thân chĩa lên, cao 185; quai đeo cổ tay.
export const DuiCui: React.FC = () => (
  <g>
    <Vong cx={14} cy={30} rx={11} ry={16} day={4} f="#2f2f35" />
    <Cn d="M -9 -128 Q -9 -136 0 -136 Q 9 -136 9 -128 L 9 -12 L -9 -12 Z" f="#2a2d33" />
    <Mang d="M -9 -128 Q -9 -136 0 -136 L 0 -12 L -9 -12 Z" />
    <Cn d="M -13 -20 L 13 -20 L 13 -10 L -13 -10 Z" f="#46494f" w={4} />
    <Cn d="M -8 -10 L 8 -10 L 8 44 Q 8 50 0 50 Q -8 50 -8 44 Z" f="#16181d" />
    <Net d="M -8 4 L 8 4 M -8 14 L 8 14 M -8 24 L 8 24 M -8 34 L 8 34" c="#ffffff" w={2.5} o={0.25} />
  </g>
);

// ---------------------------------------------------------------- bộ đàm
// Gốc: giữa thân máy. Ăng ten chĩa lên; cao 160.
export const BoDam: React.FC = () => (
  <g>
    <Que d="M 12 -46 L 12 -104" f="#1b1d22" day={7} />
    <Cn d="M -22 -40 Q -22 -48 -14 -48 L 22 -48 L 22 44 Q 22 52 14 52 L -14 52 Q -22 52 -22 44 Z" f="#2a2d33" />
    <Cn d="M -28 -22 L -22 -22 L -22 4 L -28 4 Z" f={DO} w={3.5} />
    <circle cx={-8} cy={-54} r={7} fill="#3d4048" stroke={VIEN} strokeWidth={3.5} />
    <rect x={-14} y={-38} width={30} height={26} rx={3} fill="#15171b" />
    <Net d="M -10 -32 L 12 -32 M -10 -26 L 12 -26 M -10 -20 L 12 -20 M -10 -14 L 12 -14" c="#8a8f9b" w={2} o={0.8} />
    <rect x={-13} y={-2} width={26} height={14} rx={2} fill="#7fb08a" stroke={VIEN} strokeWidth={3} />
    {[-9, 0, 9].map((x) => [24, 38].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={4} fill="#5a5e68" />))}
    <Mang d="M -22 -40 Q -22 -48 -14 -48 L -8 -48 L -22 -20 Z" />
  </g>
);

// ---------------------------------------------------------------- sổ tay công an
// Gốc: giữa bìa. Bìa xanh lục, sao vàng, dây thun đen; cao 96.
export const SoTayCongAn: React.FC = () => (
  <g>
    <Hop x={-34} y={-46} w={68} h={92} f="#2f5a3c" r={5} />
    <rect x={-34} y={-46} width={9} height={92} fill="#000" opacity={0.18} />
    <rect x={-25} y={-38} width={52} height={76} rx={3} fill="none" stroke={VANG} strokeWidth={2.5} opacity={0.8} />
    <path d={sao(2, -4, 17, 7)} fill={VANG} stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
    <rect x={18} y={-47} width={7} height={94} fill="#1b1d22" stroke={VIEN} strokeWidth={2} />
    <Mang d="M -34 -46 L 0 -46 L -34 -10 Z" />
  </g>
);

// ---------------------------------------------------------------- thẻ ngành đeo cổ
// Gốc: giữa thẻ. Dây đeo chĩa lên; cao 170.
export const TheNganh: React.FC = () => (
  <g>
    <Que d="M -2 -58 L -28 -116" f="#2e5aa8" day={8} />
    <Que d="M 2 -58 L 28 -116" f="#2e5aa8" day={8} />
    <Cn d="M -8 -64 L 8 -64 L 8 -50 L -8 -50 Z" f={KIM} w={4} />
    <Cn d="M -34 -46 Q -34 -52 -28 -52 L 28 -52 Q 34 -52 34 -46 L 34 46 Q 34 52 28 52 L -28 52 Q -34 52 -34 46 Z" f="#f6f1e3" />
    <path d="M -34 -46 Q -34 -52 -28 -52 L 28 -52 Q 34 -52 34 -46 L 34 -28 L -34 -28 Z" fill={DO} />
    <path d={sao(-18, -40, 8, 3.4)} fill={VANG} />
    <Net d="M -4 -40 L 24 -40 M -4 -34 L 18 -34" c="#fff" w={3} o={0.9} />
    <rect x={-27} y={-20} width={24} height={32} fill="#9fb4c6" stroke={VIEN} strokeWidth={3} />
    <circle cx={-15} cy={-8} r={6} fill="#4a5360" />
    <path d="M -26 12 Q -26 -1 -15 -1 Q -4 -1 -4 12 Z" fill="#4a5360" />
    <Net d="M 4 -14 L 26 -14 M 4 -4 L 26 -4 M 4 6 L 20 6 M -26 26 L 26 26 M -26 36 L 14 36" c={VIEN} w={3} o={0.5} />
    <rect x={-34} y={-52} width={68} height={104} rx={6} fill="none" stroke={VIEN} strokeWidth={W} />
  </g>
);

// ---------------------------------------------------------------- bút bi
// Gốc: giữa chỗ cầm. Ngòi chĩa lên; dài 150.
export const ButBi: React.FC = () => (
  <g>
    <Cn d="M -6 -82 L 6 -82 L 3 -108 L -3 -108 Z" f="#cfd3d8" w={4} />
    <Cn d="M -6.5 -82 L 6.5 -82 L 6.5 38 L -6.5 38 Z" f="#2f6bb3" w={4.5} />
    <rect x={-6} y={-66} width={12} height={36} fill="#1f2630" opacity={0.85} />
    <Cn d="M 6 6 L 13 10 L 13 38 L 6 38 Z" f={KIM} w={3.5} />
    <Cn d="M -4 38 L 4 38 L 4 50 L -4 50 Z" f="#cfd3d8" w={3.5} />
    <Mang d="M -6 -80 L -2 -80 L -2 38 L -6 38 Z" />
  </g>
);

// ---------------------------------------------------------------- cặp sách học sinh
// Gốc: giữa quai xách trên cùng, cặp thõng xuống; cao 150.
export const CapSach: React.FC = () => (
  <g>
    <Que d="M -20 12 Q 0 -22 20 12" f="#2a2d33" day={6} />
    <Cn d="M -50 24 Q -50 10 -38 10 L 38 10 Q 50 10 50 24 L 50 122 Q 50 132 40 132 L -40 132 Q -50 132 -50 122 Z" f="#2f66a8" />
    <Cn d="M -50 24 Q -50 10 -38 10 L 38 10 Q 50 10 50 24 L 50 54 Q 0 78 -50 54 Z" f="#2a5a96" />
    <Cn d="M -6 62 L 6 62 L 6 74 L -6 74 Z" f={VANG} w={3.5} />
    <Cn d="M -36 88 Q -36 84 -32 84 L 32 84 Q 36 84 36 88 L 36 120 Q 36 124 32 124 L -32 124 Q -36 124 -36 120 Z" f="#e8b53a" w={4} />
    <Net d="M -32 94 L 32 94" c={VIEN} w={3} o={0.5} />
    <Mang d="M -50 24 Q -50 10 -38 10 L -30 10 L -42 132 L -40 132 Q -50 132 -50 122 Z" />
  </g>
);

// ---------------------------------------------------------------- thước kẻ
// Gốc: gần chân thước, chỗ ngón cầm. Thước gỗ dài 165 chĩa lên.
export const ThuocKe: React.FC = () => (
  <g>
    <Cn d="M -13 -150 L 13 -150 L 13 14 L -13 14 Z" f="#dcb972" w={4.5} />
    <Net d={Array.from({length: 15}, (_, i) => `M 13 ${-140 + i * 10} L ${i % 5 === 0 ? 0 : 6} ${-140 + i * 10}`).join(' ')} c={VIEN} w={2} o={0.65} />
    <circle cx={-3} cy={-136} r={4} fill="#3a2a1a" opacity={0.7} />
    <Mang d="M -13 -150 L -7 -150 L -7 14 L -13 14 Z" />
  </g>
);

// ---------------------------------------------------------------- viên phấn
// Gốc: giữa viên phấn; cao 66, nhỏ.
export const Phan: React.FC = () => (
  <g>
    <Cn d="M -6 -44 L 6 -48 L 6 18 L -6 18 Z" f="#f3f1ea" w={4} />
    <Net d="M -6 2 L 6 2 M -6 12 L 6 12" c="#8a8575" w={2} o={0.5} />
    <path d="M 14 -44 Q 20 -52 26 -46 M 20 -36 Q 26 -42 30 -36" fill="none" stroke="#f3f1ea" strokeWidth={3} strokeLinecap="round" opacity={0.6} />
    <circle cx={14} cy={-34} r={2.6} fill="#f3f1ea" opacity={0.8} />
    <Mang d="M -6 -44 L -2 -45 L -2 18 L -6 18 Z" />
  </g>
);

// ---------------------------------------------------------------- sách giáo khoa
// Gốc: giữa bìa. Bìa xanh có mặt trời và đồi, mép giấy ló bên phải; cao 110.
export const SachGiaoKhoa: React.FC = () => (
  <g>
    <Hop x={-36} y={-46} w={78} h={102} f={GIAY} r={3} sw={4} />
    <Net d="M 42 -38 L 42 48 M -28 56 L 36 56" c={VIEN} w={2} o={0.35} />
    <Hop x={-38} y={-52} w={76} h={104} f="#2a6fb0" r={4} />
    <rect x={-38} y={-52} width={9} height={104} fill="#000" opacity={0.2} />
    <rect x={-22} y={-40} width={48} height={22} rx={2} fill="#f3ead0" />
    <Net d="M -14 -33 L 18 -33 M -14 -25 L 8 -25" c={VIEN} w={3} o={0.7} />
    <path d="M -22 40 Q -6 10 8 28 Q 18 18 26 40 Z" fill="#4a9a58" stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={10} cy={4} r={11} fill={VANG} stroke={VIEN} strokeWidth={3} />
    <Mang d="M -38 -52 L 0 -52 L -38 -14 Z" />
  </g>
);

// ---------------------------------------------------------------- vở ô ly
// Gốc: giữa vở. `mo`: vở mở có kẻ ô và nét chữ; không mở thì là bìa vở. Mở: rộng 152, cao 112.
export const VoOLy: React.FC<{mo?: boolean}> = ({mo = true}) => {
  if (!mo) {
    return (
      <g>
        <Hop x={-36} y={-50} w={72} h={100} f="#2d8c6a" r={4} />
        <rect x={-36} y={-50} width={7} height={100} fill="#000" opacity={0.2} />
        <rect x={-22} y={-24} width={48} height={32} fill="#f3ead0" stroke={VIEN} strokeWidth={3} />
        <Net d="M -14 -14 L 18 -14 M -14 -4 L 18 -4" c={VIEN} w={3} o={0.6} />
        <Net d="M -32 -36 L -32 -30 M -32 30 L -32 36" c="#fff" w={3} o={0.7} />
        <Mang d="M -36 -50 L 0 -50 L -36 -14 Z" />
      </g>
    );
  }
  const luoi = (x0: number, x1: number) => {
    let d = '';
    for (let x = x0 + 9; x < x1 - 4; x += 12) d += `M ${x} -44 L ${x} 42 `;
    for (let y = -44; y < 44; y += 12) d += `M ${x0 + 3} ${y + 6} L ${x1 - 3} ${y + 6} `;
    return d;
  };
  return (
    <g>
      <Hop x={-76} y={-58} w={152} h={116} f="#2d8c6a" r={5} />
      <Cn d="M -70 -52 L -2 -48 L -2 52 L -70 54 Z" f="#f5f2e6" w={3.5} />
      <Cn d="M 70 -52 L 2 -48 L 2 52 L 70 54 Z" f="#f5f2e6" w={3.5} />
      <Net d={luoi(-70, -2)} c="#4a86c8" w={1.6} o={0.45} />
      <Net d={luoi(2, 70)} c="#4a86c8" w={1.6} o={0.45} />
      <Net d="M -56 -48 L -56 52 M 16 -46 L 16 52" c={DO} w={2.5} o={0.7} />
      <Net d="M -48 -30 Q -40 -36 -34 -30 Q -28 -24 -20 -30 Q -14 -36 -8 -30 M -48 -14 Q -42 -20 -34 -14 Q -26 -8 -16 -14 M -48 2 Q -40 -4 -30 2 Q -22 8 -12 2" c="#1f3a8a" w={3} o={0.85} />
      <circle cx={40} cy={20} r={7} fill="#1f3a8a" opacity={0.6} />
      <path d="M 0 -50 L 0 54" stroke={VIEN} strokeWidth={3} opacity={0.5} />
    </g>
  );
};

// ---------------------------------------------------------------- hồ sơ bìa giấy
// Gốc: giữa bìa hồ sơ. Bìa nâu, nhãn trắng, dây buộc đỏ; cao 148.
export const HoSoBiaGiay: React.FC = () => (
  <g>
    <Cn d="M -46 -62 L -46 -74 Q -46 -80 -40 -80 L -14 -80 L -6 -62 L 46 -62 L 46 66 L -46 66 Z" f="#b68c4f" />
    <Cn d="M -40 -70 L 40 -70 L 40 -54 L -40 -54 Z" f="#f4f1e6" w={3.5} />
    <Hop x={-46} y={-56} w={92} h={122} f="#cfa466" r={3} />
    <Mang d="M -46 -56 L -40 -56 L -40 66 L -46 66 Z" />
    <rect x={-26} y={-38} width={52} height={26} fill="#f4f1e6" stroke={VIEN} strokeWidth={3} />
    <Net d="M -18 -30 L 18 -30 M -18 -21 L 8 -21" c={VIEN} w={3} o={0.6} />
    <Que d="M -46 30 L 46 30" f={DO} day={3} />
    <circle cx={0} cy={30} r={6} fill={DO} stroke={VIEN} strokeWidth={3.5} />
  </g>
);

// ---------------------------------------------------------------- con dấu
// Gốc: giữa cán. Núm gỗ ở trên, đế gỗ rồi mặt cao su đỏ; cao 100.
export const ConDau: React.FC = () => (
  <g transform="translate(0 20)">
    <Cn d="M -22 -52 Q -22 -70 0 -70 Q 22 -70 22 -52 Q 22 -36 8 -32 L -8 -32 Q -22 -36 -22 -52 Z" f={GO_TOI} />
    <Cn d="M -7 -32 L 7 -32 L 7 -6 L -7 -6 Z" f={GO} w={4.5} />
    <Cn d="M -36 -6 L 36 -6 L 36 14 L -36 14 Z" f={GO_TOI} />
    <Cn d="M -32 14 L 32 14 L 32 24 L -32 24 Z" f={DO} w={4} />
    <Mang d="M -22 -52 Q -22 -70 0 -70 L -2 -70 Q -14 -66 -14 -52 Q -14 -38 -4 -32 L -8 -32 Q -22 -36 -22 -52 Z" />
  </g>
);

// ---------------------------------------------------------------- điện thoại bàn quay số
// Gốc: giữa đáy máy. `nhac`: ống nghe nhấc khỏi giá, dây rủ xuống. Rộng 134, cao 66.
export const DienThoaiBan: React.FC<{nhac?: boolean}> = ({nhac = false}) => (
  <g>
    {nhac ? <Net d="M -46 -30 Q -70 -10 -52 6 Q -40 16 -60 24" c={VIEN} w={5} o={0.9} /> : null}
    <Cn d="M -62 2 L -50 -34 Q -46 -40 -38 -40 L 38 -40 Q 46 -40 50 -34 L 62 2 Z" f="#8a1f24" />
    <Mang d="M -62 2 L -50 -34 Q -46 -40 -38 -40 L -30 -40 L -48 2 Z" />
    <Eli cx={0} cy={-18} rx={24} ry={13} f="#e8e0cf" />
    <Eli cx={0} cy={-18} rx={7} ry={4} f="#8a8272" w={3} />
    {Array.from({length: 7}, (_, i) => {
      const a = Math.PI * (0.15 + i * 0.12) + Math.PI * 0.15;
      return <circle key={i} cx={Math.cos(a + Math.PI) * 16} cy={-18 + Math.sin(a + Math.PI) * 8} r={2.8} fill="#1b1414" />;
    })}
    <g transform={nhac ? 'translate(22 -34) rotate(-22)' : undefined}>
      <Cn d="M -54 -42 Q -54 -52 -44 -52 L -34 -52 L -34 -42 Q -34 -46 -30 -46 L 30 -46 Q 34 -46 34 -42 L 34 -52 L 44 -52 Q 54 -52 54 -42 L 54 -38 L -54 -38 Z" f="#26282e" />
      <Mang d="M -54 -42 Q -54 -52 -44 -52 L -40 -52 L -54 -38 Z" />
    </g>
  </g>
);

// ---------------------------------------------------------------- kính lúp
// Gốc: giữa cán. Mặt kính chĩa lên; cao 170.
export const KinhLup: React.FC = () => (
  <g>
    <Cn d="M -9 -24 L 9 -24 L 7 38 Q 0 44 -7 38 Z" f={GO_TOI} />
    <Cn d="M -7 -36 L 7 -36 L 9 -24 L -9 -24 Z" f={DONG} w={4} />
    <circle cx={0} cy={-80} r={40} fill="#cfe9f0" opacity={0.6} />
    <Vong cx={0} cy={-80} rx={44} ry={44} day={8} f={DONG} />
    <path d="M -24 -94 Q -18 -108 -4 -112" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
);

// ---------------------------------------------------------------- máy tính bỏ túi
// Gốc: giữa thân máy; cao 92.
export const MayTinhBoTui: React.FC = () => (
  <g>
    <Hop x={-30} y={-44} w={60} h={88} f="#3b3f48" r={7} />
    <rect x={-22} y={-36} width={44} height={20} rx={2} fill="#a6cf9a" stroke={VIEN} strokeWidth={3} />
    <Net d="M 6 -30 L 10 -30 L 10 -24 L 6 -24 Z M 14 -30 L 18 -30 L 18 -24 L 14 -24 Z" c={VIEN} w={2.5} o={0.8} />
    {[-14, 0, 14].map((x) => [-4, 10, 24].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={5.2} fill="#8e939c" stroke={VIEN} strokeWidth={2} />))}
    {[-14, 0].map((x) => <circle key={x} cx={x} cy={37} r={5.2} fill="#8e939c" stroke={VIEN} strokeWidth={2} />)}
    <circle cx={14} cy={37} r={5.2} fill={DO} stroke={VIEN} strokeWidth={2} />
    <Mang d="M -30 -37 Q -30 -44 -23 -44 L -8 -44 L -30 -14 Z" />
  </g>
);

// ---------------------------------------------------------------- chìa khóa xe máy
// Gốc: giữa đầu chìa. Thân chìa chĩa lên, vòng móc ở dưới; cao 145.
export const ChiaKhoaXe: React.FC = () => (
  <g>
    <Vong cx={0} cy={62} rx={13} ry={13} day={4} f={KIM} />
    <Cn d="M -7 -72 L 7 -72 L 7 -12 L -7 -12 Z" f={KIM} w={4.5} />
    <Net d="M 7 -62 L 3 -62 M 7 -50 L 3 -50 M 7 -38 L 3 -38 M 7 -26 L 3 -26 M -1 -66 L -1 -16" c={VIEN} w={2.5} o={0.5} />
    <Cn d="M -22 -10 Q -22 -16 -16 -16 L 16 -16 Q 22 -16 22 -10 L 22 40 Q 22 48 14 48 L -14 48 Q -22 48 -22 40 Z" f="#25282e" />
    <circle cx={0} cy={36} r={5.5} fill="#0e0e12" stroke={VIEN} strokeWidth={2.5} />
    <circle cx={-8} cy={-2} r={4.5} fill={DO} />
    <Mang d="M -22 -10 Q -22 -16 -16 -16 L -6 -16 L -22 12 Z" />
  </g>
);

// Khung giấy tờ đứng: gốc giữa cạnh dưới, rộng 88, cao 112.
const TrangGiay: React.FC<{f: string; vien: string; children?: React.ReactNode}> = ({f, vien, children}) => (
  <g>
    <Cn d="M -42 -110 L 42 -110 L 42 0 L -42 0 Z" f={f} />
    <rect x={-35} y={-103} width={70} height={96} fill="none" stroke={vien} strokeWidth={3} opacity={0.9} />
    {children}
    <Mang d="M -42 -110 L -34 -110 L -34 0 L -42 0 Z" />
  </g>
);

// ---------------------------------------------------------------- giấy chứng tử
// Gốc: giữa cạnh dưới giấy. Viền đen, dải tang góc trái, dấu đỏ tròn.
export const GiayChungTu: React.FC = () => (
  <TrangGiay f="#f1ecdc" vien="#1f1f1f">
    <path d="M -42 -110 L -14 -110 L -42 -82 Z" fill="#1b1b1b" />
    <Net d="M -22 -88 L 22 -88 M -14 -80 L 14 -80" c={MUC} w={4} o={0.85} />
    <Net d="M -26 -62 L 26 -62 M -26 -50 L 26 -50 M -26 -38 L 12 -38 M -26 -26 L 20 -26" c={VIEN} w={2.5} o={0.4} />
    <circle cx={20} cy={-20} r={14} fill="none" stroke={DO} strokeWidth={3.5} opacity={0.85} />
    <path d={sao(20, -20, 7, 3)} fill={DO} opacity={0.85} />
  </TrangGiay>
);

// ---------------------------------------------------------------- giấy khai sinh
// Gốc: giữa cạnh dưới giấy. Dải đỏ phía trên có huy hiệu vàng, dấu chân trẻ ở dưới.
export const GiayKhaiSinh: React.FC = () => (
  <TrangGiay f="#f6efd9" vien={DO_TOI}>
    <rect x={-35} y={-103} width={70} height={22} fill={DO} />
    <circle cx={0} cy={-92} r={8} fill={VANG} stroke={VIEN} strokeWidth={2.5} />
    <path d={sao(0, -92, 5.5, 2.4)} fill={DO} />
    <Net d="M -26 -70 L 26 -70 M -26 -58 L 26 -58 M -26 -46 L 12 -46" c={VIEN} w={2.5} o={0.4} />
    {[[-22, -22], [-6, -16]].map(([x, y], i) => (
      <g key={i} fill="#4a3a30" opacity={0.75}>
        <ellipse cx={x} cy={y + 4} rx={4.5} ry={7} />
        {[-6, -2, 2, 6].map((dx) => <circle key={dx} cx={x + dx * 0.8} cy={y - 6} r={1.8} />)}
      </g>
    ))}
    <circle cx={24} cy={-18} r={10} fill="none" stroke={DO} strokeWidth={3} opacity={0.8} />
  </TrangGiay>
);

// ---------------------------------------------------------------- báo cũ
// Gốc: giữa cạnh dưới tờ báo. Giấy ố vàng, tên báo đen, ảnh xám, góc gập; cao 120.
export const BaoCu: React.FC = () => (
  <g>
    <Cn d="M -48 -118 L 48 -118 L 48 -16 L 30 0 L -48 0 Z" f="#d9cfae" />
    <Cn d="M 48 -16 L 30 0 L 30 -16 Z" f="#bdb08a" w={3.5} />
    <ellipse cx={-14} cy={-30} rx={22} ry={14} fill="#7a5a2a" opacity={0.12} />
    <rect x={-40} y={-110} width={80} height={18} fill={MUC} />
    <Net d="M -30 -101 L 30 -101" c="#d9cfae" w={4} o={0.8} />
    <Net d="M -40 -84 L -4 -84 M -40 -76 L -10 -76 M -40 -68 L -4 -68" c={MUC} w={6} o={0.75} />
    <rect x={4} y={-86} width={36} height={32} fill="#8b8574" stroke={VIEN} strokeWidth={2.5} />
    <circle cx={22} cy={-72} r={7} fill="#c9c2b2" />
    <Net d="M -40 -52 L 40 -52 M -40 -44 L 40 -44 M -40 -36 L 40 -36 M -40 -28 L 22 -28 M -40 -20 L 12 -20 M -40 -12 L 12 -12" c={MUC} w={3} o={0.5} />
    <Net d="M -48 -58 L 48 -62" c={VIEN} w={2.5} o={0.22} />
    <Mang d="M -48 -118 L -42 -118 L -42 0 L -48 0 Z" />
  </g>
);

// ---------------------------------------------------------------- ảnh chân dung cũ đen trắng
// Gốc: giữa cạnh dưới ảnh. Khung giấy trắng ngà, người áo tối, hai hốc mắt đen; cao 90.
export const AnhChanDungCu: React.FC = () => (
  <g>
    <Cn d="M -38 -88 L 38 -88 L 38 -16 L 20 0 L -38 0 Z" f="#efece4" />
    <rect x={-30} y={-80} width={60} height={68} fill="#8d8f93" />
    <path d="M -30 -12 Q -30 -34 -12 -38 L 12 -38 Q 30 -34 30 -12 Z" fill="#3c3c40" />
    <path d="M -6 -40 L 6 -40 L 5 -34 L -5 -34 Z" fill="#bdbdbd" />
    <ellipse cx={0} cy={-56} rx={14} ry={18} fill="#c9c9c9" />
    <path d="M -15 -58 Q -17 -76 0 -76 Q 17 -76 15 -58 Q 10 -66 0 -66 Q -10 -66 -15 -58 Z" fill="#2a2a2e" />
    <ellipse cx={-5.5} cy={-56} rx={3.6} ry={4.6} fill="#101010" />
    <ellipse cx={5.5} cy={-56} rx={3.6} ry={4.6} fill="#101010" />
    <path d="M -4 -45 Q 0 -43 4 -45" fill="none" stroke="#555" strokeWidth={2} />
    <rect x={-30} y={-80} width={60} height={68} fill="none" stroke="#000" strokeWidth={5} opacity={0.18} />
    <Cn d="M 38 -16 L 20 0 L 20 -16 Z" f="#cfcac0" w={3.5} />
  </g>
);

// ---------------------------------------------------------------- phong thư có tem
// Gốc: giữa phong thư. Viền hàng không đỏ xanh, tem xanh góc phải, dấu bưu điện; rộng 108, cao 68.
export const ThuCoTem: React.FC = () => (
  <g>
    <Hop x={-52} y={-34} w={104} h={68} f="#efe6cd" r={3} />
    <rect x={-46} y={-28} width={92} height={56} fill="none" stroke="#c0392b" strokeWidth={4} strokeDasharray="10 10" />
    <rect x={-46} y={-28} width={92} height={56} fill="none" stroke="#2e5aa8" strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={10} />
    <rect x={18} y={-26} width={28} height={34} fill="#3a7fc1" stroke="#fff" strokeWidth={3} strokeDasharray="3 3" />
    <rect x={18} y={-26} width={28} height={34} fill="none" stroke={VIEN} strokeWidth={2.5} />
    <circle cx={32} cy={-14} r={7} fill={VANG} />
    <path d="M 22 4 L 42 4" stroke="#fff" strokeWidth={3} opacity={0.8} />
    <circle cx={8} cy={-8} r={14} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
    <Net d="M -10 -8 L 26 -8 M -10 -2 L 26 -2 M -10 4 L 26 4" c={VIEN} w={2.5} o={0.5} />
    <Net d="M -38 -4 L -6 -4 M -38 6 L -14 6 M -38 16 L -8 16" c={VIEN} w={3.5} o={0.6} />
  </g>
);

// ---------------------------------------------------------------- cuốn lịch treo (lịch bloc)
// Gốc: giữa móc treo. `so`: số ngày hiện trên tờ. Rộng 92, cao 140.
export const CuonLich: React.FC<{so?: string}> = ({so = '13'}) => (
  <g>
    <Vong cx={0} cy={-2} rx={9} ry={9} day={3.5} f={KIM} />
    <Hop x={-44} y={6} w={88} h={34} f={DO} r={3} />
    <Net d="M -34 14 L 34 14 M -34 22 L 20 22" c="#fff" w={3.5} o={0.55} />
    <path d="M -44 40 L 44 40 L 44 118 L -44 118 Z" fill="#fff8e6" stroke={VIEN} strokeWidth={W} strokeLinejoin="round" />
    <Net d="M -40 122 L 40 122" c={VIEN} w={3} o={0.4} />
    <text x={0} y={90} textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize={46} fontWeight={900} fill={DO_TOI}>{so}</text>
    <Net d="M -34 102 L 34 102" c={VIEN} w={2.5} o={0.3} />
    <Net d="M -34 108 L 10 108" c={VIEN} w={2.5} o={0.3} />
    <Mang d="M -44 6 L -36 6 L -36 118 L -44 118 Z" />
  </g>
);

// ---------------------------------------------------------------- băng cassette
// Gốc: giữa băng. Nhãn kem, hai cuộn băng trong cửa sổ; rộng 120, cao 80.
export const BangCassette: React.FC = () => (
  <g>
    <Hop x={-58} y={-38} w={116} h={76} f="#2b2e36" r={6} />
    <rect x={-48} y={-30} width={96} height={36} rx={3} fill="#e8dfc8" stroke={VIEN} strokeWidth={3} />
    <rect x={-48} y={-30} width={96} height={9} fill={DO} />
    <Net d="M -38 -12 L 20 -12 M -38 -4 L 4 -4" c={VIEN} w={3} o={0.55} />
    <rect x={-32} y={6} width={64} height={18} rx={9} fill="#161820" stroke={VIEN} strokeWidth={3} />
    <circle cx={-18} cy={15} r={7} fill="#d8d8d8" stroke={VIEN} strokeWidth={2.5} />
    <circle cx={18} cy={15} r={7} fill="#d8d8d8" stroke={VIEN} strokeWidth={2.5} />
    <circle cx={-18} cy={15} r={2.5} fill={VIEN} /><circle cx={18} cy={15} r={2.5} fill={VIEN} />
    <Cn d="M -40 38 L -32 26 L 32 26 L 40 38 Z" f="#3a3d46" w={3.5} />
    <circle cx={-14} cy={32} r={3} fill={VIEN} /><circle cx={14} cy={32} r={3} fill={VIEN} />
    {[[-52, -32], [52, -32], [-52, 32], [52, 32]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={2.5} fill="#8e939c" />)}
    <Mang d="M -58 -32 Q -58 -38 -52 -38 L -30 -38 L -58 -6 Z" />
  </g>
);

// ---------------------------------------------------------------- máy ghi âm cassette
// Gốc: giữa tay xách trên máy, thân máy ở dưới; rộng 132, cao 118.
export const MayGhiAm: React.FC = () => (
  <g transform="translate(0 14)">
    <Que d="M -34 8 L -30 -14 L 30 -14 L 34 8" f="#2a2d33" day={7} />
    <Hop x={-62} y={8} w={124} h={86} f="#9a9ea6" r={8} />
    <Hop x={-54} y={16} w={48} h={48} f="#25272d" r={4} sw={4} />
    <Net d="M -46 22 L -46 58 M -38 22 L -38 58 M -30 22 L -30 58 M -22 22 L -22 58 M -14 22 L -14 58" c="#7a7e88" w={3} o={0.8} />
    <Hop x={0} y={16} w={56} h={36} f="#1b1d22" r={3} sw={4} />
    <rect x={6} y={21} width={44} height={26} rx={3} fill="#2a2c33" />
    <circle cx={19} cy={34} r={8} fill="#d8d8d8" stroke={VIEN} strokeWidth={2.5} />
    <circle cx={37} cy={34} r={8} fill="#d8d8d8" stroke={VIEN} strokeWidth={2.5} />
    <circle cx={19} cy={34} r={2.5} fill={VIEN} /><circle cx={37} cy={34} r={2.5} fill={VIEN} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={2 + i * 11} y={62} width={10} height={24} rx={1.5} fill={i === 1 ? DO : '#3a3d46'} stroke={VIEN} strokeWidth={2.5} />)}
    <Mang d="M -62 16 Q -62 8 -54 8 L -30 8 L -62 40 Z" />
  </g>
);

// ---------------------------------------------------------------- laptop
// Gốc: giữa đáy máy, mặt trước. `sang`: màn hình đang sáng. Rộng 160, cao 110.
export const Laptop: React.FC<{sang?: boolean}> = ({sang = false}) => (
  <g>
    <Cn d="M -66 -98 L 66 -98 L 66 -6 L -66 -6 Z" f="#2e3138" />
    <rect x={-58} y={-90} width={116} height={76} fill={sang ? '#7fc4ff' : '#161c26'} />
    {sang ? <g fill="#f4fbff" opacity={0.85}><rect x={-48} y={-80} width={44} height={6} rx={2} /><rect x={-48} y={-68} width={70} height={5} rx={2} /><rect x={-48} y={-58} width={56} height={5} rx={2} /><rect x={-48} y={-48} width={34} height={5} rx={2} /></g> : null}
    <Mang d="M -58 -90 L -20 -90 L -58 -42 Z" />
    <Cn d="M -78 -2 L 78 -2 L 70 8 L -70 8 Z" f="#9ea3ab" />
    <Cn d="M -14 -2 L 14 -2 L 12 3 L -12 3 Z" f="#6b6e75" w={3} />
  </g>
);

// ---------------------------------------------------------------- máy quay phim cầm tay
// Gốc: giữa thân máy, nhìn ngang, ống kính chĩa sang trái. `ghi`: đèn đỏ đang quay. Rộng 150, cao 96.
export const MayQuayCamTay: React.FC<{ghi?: boolean}> = ({ghi = true}) => (
  <g>
    <Cn d="M 22 -44 L 54 -44 L 54 -56 L 22 -56 Z" f="#1b1d22" w={4} />
    <Cn d="M -34 -30 Q -34 -42 -22 -42 L 44 -42 Q 56 -42 56 -30 L 56 20 Q 56 32 44 32 L -22 32 Q -34 32 -34 20 Z" f="#25282e" />
    <Cn d="M -80 -22 L -34 -26 L -34 14 L -80 18 Z" f="#2f333b" />
    <Net d="M -62 -24 L -62 16 M -48 -25 L -48 15" c="#8e939c" w={3} o={0.7} />
    <Eli cx={-80} cy={-2} rx={7} ry={21} f="#3a6a8f" />
    <path d="M -82 -14 Q -80 -20 -76 -18" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
    <Hop x={4} y={-30} w={40} h={30} f="#101218" r={3} sw={3.5} />
    <Net d="M 10 -22 L 36 -22" c="#8a8f9b" w={3} o={0.6} />
    <Cn d="M 56 -18 L 68 -18 L 68 26 L 56 26 Z" f={GO_TOI} w={4} />
    <circle cx={32} cy={-38} r={3.5} fill={ghi ? '#ff2a2a' : '#4a2a2a'} />
    <Mang d="M -34 -30 Q -34 -42 -22 -42 L -6 -42 L -34 -6 Z" />
  </g>
);

void GIAY_TOI; void GO; void DONG;

export const DO_CONG_VIEC = {
  ongNghe: {C: () => <OngNghe />, nhan: 'ống nghe y tế', khung: [-38, 38, -124, 22], nhom: 'cong-viec'},
  kimTiem: {C: () => <KimTiem />, nhan: 'kim tiêm', khung: [-26, 26, -126, 80], nhom: 'cong-viec'},
  loThuoc: {C: () => <LoThuoc />, nhan: 'lọ thuốc nâu nắp trắng', khung: [-25, 25, -60, 37], nhom: 'cong-viec'},
  viThuoc: {C: () => <ViThuoc />, nhan: 'vỉ thuốc (đã bấm vài viên)', khung: [-38, 38, -52, 52], nhom: 'cong-viec'},
  nhietKe: {C: () => <NhietKe />, nhan: 'nhiệt kế thủy tinh', khung: [-10, 10, -118, 24], nhom: 'cong-viec'},
  khauTrangCam: {C: () => <KhauTrangCam />, nhan: 'khẩu trang cầm tay', khung: [-88, 88, -42, 38], nhom: 'cong-viec'},
  bangGac: {C: () => <BangGac />, nhan: 'cuộn băng gạc', khung: [-34, 34, -34, 100], nhom: 'cong-viec'},
  benhAnKep: {C: () => <BenhAnKep />, nhan: 'bệnh án kẹp bảng', khung: [-46, 46, -134, 3], nhom: 'cong-viec'},
  congSoTam: {C: () => <CongSoTam />, nhan: 'còng số tám', khung: [-58, 58, -12, 68], nhom: 'cong-viec'},
  duiCui: {C: () => <DuiCui />, nhan: 'dùi cui', khung: [-26, 28, -138, 52], nhom: 'cong-viec'},
  boDam: {C: () => <BoDam />, nhan: 'bộ đàm', khung: [-30, 26, -108, 55], nhom: 'cong-viec'},
  soTayCongAn: {C: () => <SoTayCongAn />, nhan: 'sổ tay công an', khung: [-37, 37, -49, 49], nhom: 'cong-viec'},
  theNganh: {C: () => <TheNganh />, nhan: 'thẻ ngành đeo cổ', khung: [-38, 38, -118, 55], nhom: 'cong-viec'},
  butBi: {C: () => <ButBi />, nhan: 'bút bi', khung: [-14, 16, -110, 52], nhom: 'cong-viec'},
  capSach: {C: () => <CapSach />, nhan: 'cặp sách học sinh', khung: [-53, 53, -24, 134], nhom: 'cong-viec'},
  thuocKe: {C: () => <ThuocKe />, nhan: 'thước kẻ gỗ', khung: [-15, 15, -152, 16], nhom: 'cong-viec'},
  phan: {C: () => <Phan />, nhan: 'viên phấn', khung: [-9, 32, -52, 20], nhom: 'cong-viec'},
  sachGiaoKhoa: {C: () => <SachGiaoKhoa />, nhan: 'sách giáo khoa', khung: [-40, 44, -54, 58], nhom: 'cong-viec'},
  voOLy: {C: () => <VoOLy />, nhan: 'vở ô ly (mở)', khung: [-78, 78, -60, 60], nhom: 'cong-viec'},
  hoSoBiaGiay: {C: () => <HoSoBiaGiay />, nhan: 'hồ sơ bìa giấy buộc dây', khung: [-48, 48, -82, 68], nhom: 'cong-viec'},
  conDau: {C: () => <ConDau />, nhan: 'con dấu', khung: [-38, 38, -52, 46], nhom: 'cong-viec'},
  dienThoaiBan: {C: () => <DienThoaiBan />, nhan: 'điện thoại bàn quay số', khung: [-66, 66, -56, 4], nhom: 'cong-viec'},
  kinhLup: {C: () => <KinhLup />, nhan: 'kính lúp', khung: [-48, 48, -126, 44], nhom: 'cong-viec'},
  mayTinhBoTui: {C: () => <MayTinhBoTui />, nhan: 'máy tính bỏ túi', khung: [-32, 32, -46, 46], nhom: 'cong-viec'},
  chiaKhoaXe: {C: () => <ChiaKhoaXe />, nhan: 'chìa khóa xe máy', khung: [-24, 24, -74, 76], nhom: 'cong-viec'},
  giayChungTu: {C: () => <GiayChungTu />, nhan: 'giấy chứng tử', khung: [-44, 44, -112, 2], nhom: 'cong-viec'},
  giayKhaiSinh: {C: () => <GiayKhaiSinh />, nhan: 'giấy khai sinh', khung: [-44, 44, -112, 2], nhom: 'cong-viec'},
  baoCu: {C: () => <BaoCu />, nhan: 'tờ báo cũ ố vàng', khung: [-50, 50, -120, 2], nhom: 'cong-viec'},
  anhChanDungCu: {C: () => <AnhChanDungCu />, nhan: 'ảnh chân dung cũ đen trắng', khung: [-40, 40, -90, 2], nhom: 'cong-viec'},
  thuCoTem: {C: () => <ThuCoTem />, nhan: 'phong thư có tem', khung: [-54, 54, -36, 36], nhom: 'cong-viec'},
  cuonLich: {C: () => <CuonLich />, nhan: 'cuốn lịch treo (ngày 13)', khung: [-46, 46, -14, 124], nhom: 'cong-viec'},
  bangCassette: {C: () => <BangCassette />, nhan: 'băng cassette', khung: [-60, 60, -40, 40], nhom: 'cong-viec'},
  mayGhiAm: {C: () => <MayGhiAm />, nhan: 'máy ghi âm cassette', khung: [-64, 64, -7, 110], nhom: 'cong-viec'},
  laptop: {C: () => <Laptop />, nhan: 'laptop (tắt màn)', khung: [-80, 80, -100, 10], nhom: 'cong-viec'},
  mayQuayCamTay: {C: () => <MayQuayCamTay />, nhan: 'máy quay phim cầm tay', khung: [-84, 70, -60, 34], nhom: 'cong-viec'},
} satisfies Record<string, MonDo>;
