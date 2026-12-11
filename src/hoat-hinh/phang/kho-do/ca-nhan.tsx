// Đạo cụ cầm tay lô 2: đồ dùng cá nhân, trang sức, kỷ vật (2026-12-12). Quy ước như thay-anh.tsx (gốc ở điểm cầm, cỡ người lớn s = 1, viền VIEN dày 5). Không import '../dao-cu'.
import React from 'react';
import {Cn, Mang, Eli, Vong, Que, Vung, VIEN, GO, GO_TOI, KIM, DO, DO_TOI, VANG, DONG, DONG_TOI} from './thay-anh';
import type {MonDo} from './kieu';

const NGA = '#efe6cc';
const NGA_TOI = '#d2c59e';
const BAC = '#d6dade';
const BAC_TOI = '#9aa2aa';
const DEN = '#1d1719';

// Lược có răng: thân cong trên, `n` răng xuống. Gốc: giữa sống lược.
const Luoc: React.FC<{rong: number; cao: number; n: number; f: string; sh: number}> = ({rong, cao, n, f, sh}) => {
  const pitch = (2 * rong - 20) / n;
  const tw = pitch * 0.46;
  let d = `M ${-rong} 4 Q ${-rong} ${-sh} 0 ${-sh} Q ${rong} ${-sh} ${rong} 4 L ${rong} 10`;
  for (let k = 0; k < n; k++) {
    const c = rong - 10 - pitch / 2 - k * pitch;
    const ye = cao - (Math.abs(c) / rong) * 8;
    d += ` L ${c + tw} 10 L ${c + tw} ${ye - 5} Q ${c} ${ye + 3} ${c - tw} ${ye - 5} L ${c - tw} 10`;
  }
  d += ` L ${-rong} 10 Z`;
  return (
    <g>
      <Cn d={d} f={f} />
      <Mang d={`M ${-rong} 4 Q ${-rong} ${-sh} 0 ${-sh} L 0 ${-sh + 10} Q ${-rong + 14} ${-sh + 10} ${-rong + 12} 4 Z`} />
    </g>
  );
};

// ---------------------------------------------------------------- lược gỗ
// Gốc: giữa sống lược. Lược bán nguyệt rộng 124, răng xuống tới y = 56.
const LuocGo: React.FC = () => (
  <g>
    <Luoc rong={62} cao={56} n={8} f={GO} sh={34} />
    <circle cx={0} cy={-16} r={5} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.6} />
  </g>
);

// ---------------------------------------------------------------- lược ngà
// Gốc: giữa sống lược. Lược ngà hình chữ nhật rộng 108, khắc hoa và khảm vàng, răng dài tới y = 96.
const LuocNga: React.FC = () => {
  const n = 7, pitch = 15, x0 = -45;
  let d = 'M -54 -22 Q -54 -30 -46 -30 L 46 -30 Q 54 -30 54 -22 L 54 10';
  for (let k = 0; k < n; k++) {
    const c = 45 - k * pitch - 0 * x0;
    d += ` L ${c + 4} 10 L ${c + 4} 90 Q ${c} 98 ${c - 4} 90 L ${c - 4} 10`;
  }
  d += ' L -54 10 Z';
  return (
    <g>
      <Cn d={d} f={NGA} />
      <Mang d="M -54 -22 Q -54 -30 -46 -30 L -30 -30 L -30 10 L -54 10 Z" />
      <circle cx={0} cy={-10} r={11} fill={VANG} stroke={VIEN} strokeWidth={3.5} />
      <path d="M -36 -14 Q -28 -22 -20 -14 M 20 -14 Q 28 -22 36 -14" stroke={NGA_TOI} strokeWidth={3} fill="none" />
      <circle cx={-36} cy={-6} r={3} fill={DO} />
      <circle cx={36} cy={-6} r={3} fill={DO} />
    </g>
  );
};

// ---------------------------------------------------------------- gương soi nhỏ tròn
// Gốc: giữa bản lề. Hộp gương mở: nắp có mặt gương ở trên (tâm y = -78), đáy có phấn ở dưới (tâm y = 36).
const GuongTron: React.FC = () => (
  <g>
    <circle cx={0} cy={36} r={46} fill={BAC} stroke={VIEN} strokeWidth={5} />
    <circle cx={0} cy={36} r={36} fill="#e8cdb8" stroke={VIEN} strokeWidth={3} />
    <ellipse cx={-10} cy={28} rx={12} ry={8} fill="#fff" opacity={0.3} />
    <circle cx={0} cy={-78} r={46} fill={BAC} stroke={VIEN} strokeWidth={5} />
    <circle cx={0} cy={-78} r={36} fill="#cfe0e8" stroke={VIEN} strokeWidth={3} />
    <path d="M -24 -98 Q -14 -112 2 -112 L -4 -102 Q -14 -100 -20 -86 Z" fill="#fff" opacity={0.5} />
    <Cn d="M -12 -8 L 12 -8 L 12 8 L -12 8 Z" f={BAC_TOI} w={4} />
    <Mang d="M -46 -78 A 46 46 0 0 1 0 -124 L 0 -114 A 38 38 0 0 0 -38 -78 Z" />
  </g>
);

// ---------------------------------------------------------------- thỏi son
// Gốc: giữa thân thỏi. Vỏ vàng, thỏi son đỏ vát chéo chĩa lên tới y = -66.
const ThoiSon: React.FC = () => (
  <g>
    <Cn d="M -13 62 L 13 62 L 13 0 L -13 0 Z" f={DONG} />
    <Mang d="M -13 62 L -6 62 L -6 0 L -13 0 Z" />
    <Cn d="M -15 0 L 15 0 L 15 -14 L -15 -14 Z" f={DONG_TOI} w={4.5} />
    <Cn d="M -11 -14 L 11 -14 L 11 -48 L -11 -64 Z" f="#b3162e" />
    <Mang d="M -11 -14 L -4 -14 L -4 -56 L -11 -64 Z" />
    <path d="M -13 30 L 13 30" stroke={VIEN} strokeWidth={2.4} opacity={0.5} />
  </g>
);

// ---------------------------------------------------------------- nhẫn cưới
// Gốc: giữa hai chiếc nhẫn. Một nhẫn trơn, một nhẫn gắn hạt đá.
const NhanCuoi: React.FC = () => (
  <g>
    <Vong cx={-20} cy={4} rx={30} ry={36} day={10} f={VANG} />
    <Vong cx={20} cy={4} rx={30} ry={36} day={10} f={DONG} />
    <Cn d="M 20 -34 L 12 -50 L 20 -62 L 28 -50 Z" f="#dff2fa" w={4} />
    <path d="M 20 -62 L 20 -36 M 12 -50 L 28 -50" stroke={VIEN} strokeWidth={1.8} opacity={0.4} />
    <Mang d="M -50 4 Q -50 -32 -20 -32 L -20 -24 Q -40 -22 -40 4 Z" />
  </g>
);

// ---------------------------------------------------------------- vòng ngọc
// Gốc: tâm vòng. Vòng ngọc bích rộng 104, nhìn nghiêng.
const VongNgoc: React.FC = () => (
  <g>
    <Vong cx={0} cy={0} rx={52} ry={48} day={18} f="#5fae88" />
    <path d="M -46 -8 Q -40 -34 -14 -42" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.35} />
    <path d="M 30 36 Q 40 20 42 6" stroke="#2f6e52" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
  </g>
);

// ---------------------------------------------------------------- kẹp tóc
// Gốc: giữa kẹp. Kẹp lưỡi vịt đen rộng 124, gắn hoa trắng có nhụy ngọc trai.
const KepToc: React.FC = () => (
  <g>
    <Cn d="M -62 -10 Q -62 -22 -50 -22 L 50 -22 Q 62 -22 62 -10 L 62 10 Q 62 22 50 22 L -50 22 Q -62 22 -62 10 Z" f="#3a2a2e" />
    <Mang d="M -62 -10 Q -62 -22 -50 -22 L 50 -22 Q 62 -22 62 -10 L 62 -4 L -62 -4 Z" />
    <path d="M -50 12 L 50 12" stroke={DONG} strokeWidth={4} strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => (
      <g key={a} transform={`rotate(${a} 34 0)`}><Eli cx={34} cy={-15} rx={9} ry={13} f="#f4f1e8" w={4} /></g>
    ))}
    <circle cx={34} cy={0} r={8} fill="#f6e6a8" stroke={VIEN} strokeWidth={3.5} />
  </g>
);

// ---------------------------------------------------------------- khăn tay thêu
// Gốc: góc trên (hai ngón kẹp). Khăn trắng hình thoi rủ xuống, viền chỉ vàng, hoa hồng thêu chỉ đỏ ở góc dưới.
const KhanTayTheu: React.FC = () => (
  <g>
    <Cn d="M 0 0 Q 30 30 56 56 Q 30 84 0 112 Q -30 84 -56 56 Q -30 30 0 0 Z" f="#f3ecdc" />
    <Mang d="M 0 0 Q -30 30 -56 56 L -40 62 Q -22 36 0 10 Z" sang={false} />
    <path d="M 0 14 Q 24 36 44 56 Q 24 76 0 98 Q -24 76 -44 56 Q -24 36 0 14 Z" fill="none" stroke="#c9b88a" strokeWidth={2.6} strokeDasharray="5 4" />
    <g transform="translate(0 78)">
      <circle cx={0} cy={0} r={9} fill={DO} stroke={VIEN} strokeWidth={3} />
      <circle cx={0} cy={0} r={4} fill={DO_TOI} />
      <Cn d="M 10 6 Q 24 2 26 -8 Q 14 -6 10 6 Z" f="#58975c" w={3} />
      <Cn d="M -10 6 Q -24 2 -26 -8 Q -14 -6 -10 6 Z" f="#58975c" w={3} />
    </g>
  </g>
);

// ---------------------------------------------------------------- thư tình gấp
// Gốc: giữa lá thư. Giấy hồng nhạt gấp ba, niêm bằng sáp đỏ hình trái tim, hơi nghiêng.
const ThuTinh: React.FC = () => (
  <g transform="rotate(-6)">
    <Cn d="M -46 -30 L 46 -30 L 46 30 L -46 30 Z" f="#f1dccb" />
    <Mang d="M -46 -30 L -46 30 L -34 30 L -34 -30 Z" sang={false} />
    <path d="M -46 -10 L 46 -10 M -46 10 L 46 10" stroke={VIEN} strokeWidth={2.4} opacity={0.35} />
    <path d="M -10 -14 L 10 -14 L 14 -26 L 0 -34 L -14 -26 Z" fill="none" />
    <path d="M 0 22 Q -18 6 -9 -4 Q 0 -8 0 2 Q 0 -8 9 -4 Q 18 6 0 22 Z" fill={DO} stroke={VIEN} strokeWidth={3.5} strokeLinejoin="round" />
  </g>
);

// ---------------------------------------------------------------- ảnh cũ ố vàng
// Gốc: giữa mép dưới. Ảnh 88 x 108, viền trắng ngà ố, hình nâu nhạt hai bóng người, góc trên phải quăn. Vùng hình: tâm (0,-56), 68 x 80.
export const VUNG_ANH_CU = {cx: 0, cy: -56, w: 68, h: 80};
const AnhCu: React.FC<{children?: React.ReactNode; lat?: boolean}> = ({children, lat}) => (
  <g>
    <Cn d="M -44 0 L 44 0 L 44 -108 L 22 -108 L 44 -86 L 44 -108 L -44 -108 Z" f="#e4d3a0" />
    <rect x={-34} y={-96} width={68} height={80} fill="#a88e6c" stroke={VIEN} strokeWidth={3} />
    {children ? <Vung cx={0} cy={-56} lat={lat}>{children}</Vung> : (
      <g fill="#5e4a38">
        <circle cx={-11} cy={-62} r={8} /><path d="M -24 -16 L -24 -46 Q -11 -52 2 -46 L 2 -16 Z" />
        <circle cx={13} cy={-58} r={7} /><path d="M 2 -16 L 2 -42 Q 13 -48 24 -42 L 24 -16 Z" />
      </g>
    )}
    <path d="M -34 -96 L 34 -96 L 34 -80 L -34 -52 Z" fill="#fff" opacity={0.1} />
    <path d="M 22 -108 L 44 -86 L 40 -80 L 20 -100 Z" fill="#c9b27a" stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx={-26} cy={-6} rx={9} ry={5} fill="#a88e6c" opacity={0.35} />
  </g>
);

// ---------------------------------------------------------------- giày cao gót đỏ
// Gốc: giữa đế giày. Giày nhìn nghiêng, mũi chĩa trái, gót nhọn bên phải; dài 170.
const GiayCaoGotDo: React.FC = () => (
  <g>
    <Cn d="M 50 4 L 76 -2 L 66 72 L 56 72 Z" f={DO_TOI} w={4.5} />
    <Cn d="M -96 44 Q -98 30 -78 24 L -30 -4 Q -6 -20 20 -22 L 54 -50 Q 68 -56 72 -40 L 70 -4 Q 62 6 48 8 Q 10 16 -20 32 Q -50 52 -80 54 Q -94 54 -96 44 Z" f={DO} />
    <Mang d="M -96 44 Q -98 30 -78 24 L -30 -4 L -26 4 Q -60 26 -84 40 Z" />
    <path d="M -26 -2 Q -2 -22 20 -20 L 52 -46 L 58 -30 Q 40 -8 14 -2 Q -10 6 -26 -2 Z" fill="#4a1014" stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
    <path d="M -94 47 Q -50 58 -20 36 Q 10 18 50 12" stroke={DO_TOI} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- đôi guốc mộc
// Gốc: giữa hai chiếc (hai ngón móc quai). Nhìn từ trên xuống, đế gỗ, quai vải đỏ sẫm đóng đinh.
const Guoc: React.FC<{mau?: string}> = ({mau = '#b98c5c'}) => (
  <g>
    <Cn d="M 0 -62 Q 24 -62 24 -32 Q 24 14 19 48 Q 15 66 0 66 Q -15 66 -19 48 Q -24 14 -24 -32 Q -24 -62 0 -62 Z" f={mau} />
    <Mang d="M -24 -32 Q -24 -62 0 -62 L 2 -54 Q -14 -50 -14 -28 L -17 48 Q -24 14 -24 -32 Z" />
    <Cn d="M -24 -26 Q 0 -44 24 -26 L 24 -8 Q 0 -26 -24 -8 Z" f={DO_TOI} w={4.5} />
    <circle cx={-17} cy={-17} r={2.6} fill={KIM} />
    <circle cx={17} cy={-17} r={2.6} fill={KIM} />
  </g>
);
const DoiGuocMoc: React.FC = () => (
  <g>
    <g transform="translate(-30 6) rotate(-5)"><Guoc mau="#a97d4e" /></g>
    <g transform="translate(30 0) rotate(4)"><Guoc /></g>
  </g>
);

// ---------------------------------------------------------------- khăn quàng len
// Gốc: chỗ cuộn nút phía trên. Khăn len xám xanh sọc kem rủ hai đuôi, tua rua ở đầu, đuôi dài tới y = 190.
const KhanLen: React.FC = () => {
  const mau = '#6a7a9a';
  return (
    <g>
      <Cn d="M -2 10 Q 22 0 38 12 L 42 164 L 2 166 Z" f={mau} />
      <path d="M 2 166 L 2 182 M 10 166 L 10 184 M 18 166 L 18 182 M 26 166 L 26 184 M 34 166 L 34 182 M 41 165 L 41 181" stroke={mau} strokeWidth={4} strokeLinecap="round" />
      <path d="M 2 120 L 42 118 M 2 130 L 42 128" stroke="#efe3c2" strokeWidth={6} />
      <Cn d="M -34 6 Q -8 -6 14 8 L 8 140 L -38 134 Z" f="#7d8cac" />
      <path d="M -38 134 L -40 152 M -30 135 L -31 154 M -22 136 L -22 154 M -14 137 L -14 155 M -6 138 L -6 154 M 2 139 L 2 153" stroke="#7d8cac" strokeWidth={4} strokeLinecap="round" />
      <path d="M -37 94 L 10 98 M -37 104 L 9 108" stroke="#efe3c2" strokeWidth={6} />
      <Mang d="M -34 6 Q -8 -6 14 8 L 8 20 Q -8 8 -30 20 Z" sang={false} />
      <Cn d="M -22 -8 Q 0 -20 24 -8 L 20 22 Q 0 32 -18 22 Z" f={mau} />
      <path d="M -14 4 Q 0 -2 14 4 M -14 12 Q 0 6 14 12" stroke="#efe3c2" strokeWidth={3} fill="none" />
    </g>
  );
};

// ---------------------------------------------------------------- hộp nhạc
// Gốc: giữa đáy hộp. Hộp gỗ rộng 108, cao 58; `mo`: mở nắp có gương, trong có cô gái xoay váy trắng; tay quay bên phải.
const HopNhac: React.FC<{mo?: boolean}> = ({mo = true}) => (
  <g>
    {mo ? (
      <>
        <Cn d="M -52 -58 L 52 -58 L 46 -134 L -46 -134 Z" f={GO_TOI} />
        <path d="M -38 -66 L 38 -66 L 34 -124 L -34 -124 Z" fill="#c9d4d8" stroke={VIEN} strokeWidth={3} />
        <path d="M -30 -112 L -12 -112 L -26 -80 Z" fill="#fff" opacity={0.4} />
        <Cn d="M -6 -64 L 6 -64 L 4 -90 L -4 -90 Z" f="#f1ecdf" w={3} />
        <circle cx={0} cy={-96} r={7} fill="#e8d9b4" stroke={VIEN} strokeWidth={3} />
        <Cn d="M 0 -88 L -24 -66 L 24 -66 Z" f="#f4f1e8" w={3.5} />
      </>
    ) : (
      <Cn d="M -54 -58 L 54 -58 L 54 -84 L -54 -84 Z" f={GO_TOI} />
    )}
    <Cn d="M -54 0 L 54 0 L 54 -58 L -54 -58 Z" f={GO} />
    <Mang d="M -54 0 L -54 -58 L -42 -58 L -42 0 Z" />
    <rect x={-42} y={-48} width={84} height={38} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
    <Que d="M 54 -28 L 76 -28" f={DONG} day={5} />
    <circle cx={80} cy={-28} r={7} fill={DONG} stroke={VIEN} strokeWidth={3.5} />
    {mo ? null : <Cn d="M -6 -84 L 6 -84 L 6 -92 L -6 -92 Z" f={DONG} w={3.5} />}
  </g>
);

// ---------------------------------------------------------------- đồng hồ đeo tay
// Gốc: tâm mặt đồng hồ. Dây da nâu rủ dọc hai bên, kim dừng ở 3 giờ kém 15 phút.
const DongHoDeo: React.FC = () => (
  <g>
    <Cn d="M -17 -30 L -22 -96 Q 0 -106 22 -96 L 17 -30 Z" f="#5a3a22" />
    <Cn d="M -17 30 L -22 96 Q 0 106 22 96 L 17 30 Z" f="#5a3a22" />
    <circle cx={0} cy={74} r={2.4} fill={VIEN} /><circle cx={0} cy={58} r={2.4} fill={VIEN} /><circle cx={0} cy={90} r={2.4} fill={VIEN} />
    <circle r={36} fill={DONG} stroke={VIEN} strokeWidth={5} />
    <circle r={28} fill="#efe9d8" stroke={VIEN} strokeWidth={3} />
    {Array.from({length: 12}, (_, i) => <path key={i} d="M 0 -26 L 0 -21" stroke={VIEN} strokeWidth={2.4} transform={`rotate(${i * 30})`} />)}
    <path d="M 0 0 L 0 -17" stroke={VIEN} strokeWidth={3} strokeLinecap="round" transform="rotate(-80)" />
    <path d="M 0 0 L 0 -23" stroke={VIEN} strokeWidth={2.2} strokeLinecap="round" transform="rotate(90)" />
    <circle r={2.6} fill={DO} />
    <Mang d="M -28 0 A 28 28 0 0 1 0 -28 L 4 -20 Q -20 -14 -22 4 Z" />
  </g>
);

// ---------------------------------------------------------------- lắc bạc
// Gốc: tâm vòng. Lắc bạc kiểu dây xích tròn, ba chiếc chuông nhỏ rủ phía dưới.
const LacBac: React.FC = () => {
  const n = 18;
  return (
    <g>
      <ellipse cx={0} cy={0} rx={54} ry={42} fill="none" stroke={VIEN} strokeWidth={4} />
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const x = Math.cos(a) * 54, y = Math.sin(a) * 42;
        const rot = (Math.atan2(Math.cos(a) * 42, -Math.sin(a) * 54) * 180) / Math.PI;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${rot + (i % 2 ? 90 : 0)})`}><Eli cx={0} cy={0} rx={i % 2 ? 6 : 10} ry={6} f={BAC} w={3.5} /></g>;
      })}
      {[-22, 0, 22].map((x) => {
        const y = Math.sqrt(1 - (x / 54) ** 2) * 42;
        return (
          <g key={x}>
            <path d={`M ${x} ${y} L ${x} ${y + 10}`} stroke={VIEN} strokeWidth={3} />
            <circle cx={x} cy={y + 20} r={10} fill={BAC} stroke={VIEN} strokeWidth={4} />
            <path d={`M ${x - 6} ${y + 24} L ${x + 6} ${y + 24}`} stroke={VIEN} strokeWidth={2.4} />
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- trâm cài
// Gốc: giữa thân trâm. Trâm vàng dài 190: đầu hoa năm cánh có ngọc đỏ, hai chuỗi hạt rủ, thân nhọn xuống y = 112.
const TramCai: React.FC = () => (
  <g>
    <path d="M -22 -46 L -22 -14 M 22 -46 L 22 -14" stroke={VIEN} strokeWidth={3} />
    <circle cx={-22} cy={-8} r={6} fill="#f4f1e8" stroke={VIEN} strokeWidth={3} />
    <circle cx={22} cy={-8} r={6} fill="#f4f1e8" stroke={VIEN} strokeWidth={3} />
    <Cn d="M -4 -44 L 4 -44 L 3 108 L 0 116 L -3 108 Z" f={VANG} w={4.5} />
    {[0, 72, 144, 216, 288].map((a) => (
      <g key={a} transform={`rotate(${a} 0 -82)`}><Eli cx={0} cy={-102} rx={10} ry={15} f={VANG} w={4} /></g>
    ))}
    <circle cx={0} cy={-82} r={10} fill={DO} stroke={VIEN} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- hộp trang sức gỗ
// Gốc: giữa đáy hộp. Hộp gỗ rộng 124, cao 50, lót nhung đỏ; `mo`: mở nắp, chuỗi ngọc trai vắt ra trước.
const HopTrangSuc: React.FC<{mo?: boolean}> = ({mo = true}) => (
  <g>
    {mo ? (
      <Cn d="M -62 -50 L 62 -50 L 54 -122 L -54 -122 Z" f={GO_TOI} />
    ) : null}
    {mo ? <path d="M -48 -58 L 48 -58 L 42 -112 L -42 -112 Z" fill="#8a1c24" stroke={VIEN} strokeWidth={3} /> : null}
    <Cn d="M -62 0 L 62 0 L 62 -50 L -62 -50 Z" f={GO} />
    <Mang d="M -62 0 L -62 -50 L -50 -50 L -50 0 Z" />
    <rect x={-50} y={-40} width={100} height={30} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
    <Cn d="M -9 -50 L 9 -50 L 9 -38 L -9 -38 Z" f={DONG} w={3.5} />
    {mo ? <Cn d="M -58 -50 L 58 -50 L 54 -62 L -54 -62 Z" f="#8a1c24" w={4} /> : <Cn d="M -64 -50 L 64 -50 L 64 -74 L -64 -74 Z" f={GO_TOI} />}
    {mo ? (
      <g>
        <path d="M -36 -56 Q -12 -18 10 -24 Q 32 -30 36 -56" stroke={VIEN} strokeWidth={9} fill="none" strokeLinecap="round" />
        {Array.from({length: 9}, (_, i) => {
          const t = i / 8;
          const x = -36 + 72 * t;
          const y = -56 + Math.sin(Math.PI * t) * 30;
          return <circle key={i} cx={x} cy={y} r={5} fill="#f4f1e8" stroke={VIEN} strokeWidth={2.4} />;
        })}
      </g>
    ) : null}
  </g>
);

// ---------------------------------------------------------------- gấu bông cũ
// Gốc: giữa bụng gấu. Gấu nâu bạc màu ngồi, mất một mắt (khâu chéo), vá miếng ở bụng, cao khoảng 170.
const GauBong: React.FC = () => {
  const mau = '#a98262', sang = '#d3b48c';
  return (
    <g>
      <Eli cx={-26} cy={52} rx={16} ry={14} f={mau} w={4.5} />
      <Eli cx={26} cy={52} rx={16} ry={14} f={mau} w={4.5} />
      <Eli cx={-46} cy={4} rx={13} ry={26} f={mau} w={4.5} />
      <Eli cx={46} cy={10} rx={13} ry={26} f={mau} w={4.5} />
      <Eli cx={0} cy={14} rx={40} ry={46} f={mau} />
      <Cn d="M -14 6 L 16 4 L 18 34 L -12 36 Z" f="#6a8a6a" w={3.5} />
      <path d="M -10 10 L 12 8 M -9 30 L 14 28" stroke={VIEN} strokeWidth={2} strokeDasharray="3 3" />
      <Eli cx={-26} cy={-92} rx={13} ry={13} f={mau} w={4.5} />
      <Eli cx={26} cy={-92} rx={13} ry={13} f={mau} w={4.5} />
      <circle cx={0} cy={-64} r={36} fill={mau} stroke={VIEN} strokeWidth={5} />
      <Mang d="M -36 -64 A 36 36 0 0 1 0 -100 L 4 -92 Q -26 -88 -28 -62 Z" />
      <Eli cx={0} cy={-54} rx={17} ry={13} f={sang} w={4} />
      <path d="M -5 -60 L 5 -60 L 0 -54 Z" fill={DEN} stroke={VIEN} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M 0 -54 L 0 -46 M -8 -45 Q 0 -40 8 -45" stroke={VIEN} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <circle cx={-14} cy={-72} r={5} fill={DEN} />
      <path d="M 8 -80 L 20 -68 M 20 -80 L 8 -68" stroke={VIEN} strokeWidth={3.5} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- chiếc nơ đỏ
// Gốc: giữa nút thắt. Nơ rộng 164, hai tai và hai đuôi lệch.
const NoDo: React.FC = () => (
  <g>
    <Cn d="M -4 6 L -34 66 L -16 62 L -8 78 L 8 14 Z" f={DO_TOI} />
    <Cn d="M 4 6 L 36 60 L 18 58 L 12 74 L -6 14 Z" f={DO_TOI} />
    <Cn d="M 0 0 Q -30 -44 -68 -32 Q -84 0 -68 32 Q -30 44 0 0 Z" f={DO} />
    <Cn d="M 0 0 Q 30 -44 68 -32 Q 84 0 68 32 Q 30 44 0 0 Z" f={DO} />
    <path d="M -10 -4 Q -40 -22 -62 -16 M -10 4 Q -40 22 -62 16 M 10 -4 Q 40 -22 62 -16 M 10 4 Q 40 22 62 16" stroke={VIEN} strokeWidth={2.4} fill="none" opacity={0.35} />
    <Mang d="M 0 0 Q -30 -44 -68 -32 L -60 -22 Q -30 -26 -6 -4 Z" />
    <Cn d="M -13 -16 L 13 -16 L 11 16 L -11 16 Z" f={DO_TOI} w={4.5} />
  </g>
);

export const DO_CA_NHAN = {
  luocGo: {C: () => <LuocGo />, nhan: 'lược gỗ', khung: [-64, 64, -38, 60], nhom: 'ca-nhan'},
  luocNga: {C: () => <LuocNga />, nhan: 'lược ngà', khung: [-56, 56, -34, 102], nhom: 'ca-nhan'},
  guongTron: {C: () => <GuongTron />, nhan: 'gương soi nhỏ tròn (hộp phấn)', khung: [-48, 48, -126, 84], nhom: 'ca-nhan'},
  thoiSon: {C: () => <ThoiSon />, nhan: 'thỏi son', khung: [-16, 16, -68, 66], nhom: 'ca-nhan'},
  nhanCuoi: {C: () => <NhanCuoi />, nhan: 'nhẫn cưới', khung: [-52, 52, -66, 44], nhom: 'ca-nhan'},
  vongNgoc: {C: () => <VongNgoc />, nhan: 'vòng ngọc', khung: [-54, 54, -52, 52], nhom: 'ca-nhan'},
  kepToc: {C: () => <KepToc />, nhan: 'kẹp tóc', khung: [-64, 64, -28, 24], nhom: 'ca-nhan'},
  khanTayTheu: {C: () => <KhanTayTheu />, nhan: 'khăn tay thêu', khung: [-58, 58, -4, 114], nhom: 'ca-nhan'},
  thuTinh: {C: () => <ThuTinh />, nhan: 'thư tình gấp', khung: [-52, 52, -40, 40], nhom: 'ca-nhan'},
  anhCu: {C: () => <AnhCu />, nhan: 'ảnh cũ ố vàng', khung: [-46, 46, -110, 2], nhom: 'ca-nhan'},
  giayCaoGotDo: {C: () => <GiayCaoGotDo />, nhan: 'giày cao gót đỏ', khung: [-100, 80, -60, 74], nhom: 'ca-nhan'},
  doiGuocMoc: {C: () => <DoiGuocMoc />, nhan: 'đôi guốc mộc', khung: [-60, 60, -66, 70], nhom: 'ca-nhan'},
  khanLen: {C: () => <KhanLen />, nhan: 'khăn quàng len', khung: [-44, 46, -22, 190], nhom: 'ca-nhan'},
  hopNhac: {C: () => <HopNhac />, nhan: 'hộp nhạc', khung: [-56, 88, -136, 4], nhom: 'ca-nhan'},
  dongHoDeo: {C: () => <DongHoDeo />, nhan: 'đồng hồ đeo tay', khung: [-38, 38, -108, 108], nhom: 'ca-nhan'},
  lacBac: {C: () => <LacBac />, nhan: 'lắc bạc có chuông', khung: [-60, 60, -46, 74], nhom: 'ca-nhan'},
  tramCai: {C: () => <TramCai />, nhan: 'trâm cài', khung: [-32, 32, -122, 118], nhom: 'ca-nhan'},
  hopTrangSuc: {C: () => <HopTrangSuc />, nhan: 'hộp trang sức gỗ', khung: [-66, 66, -124, 4], nhom: 'ca-nhan'},
  gauBong: {C: () => <GauBong />, nhan: 'gấu bông cũ', khung: [-62, 62, -108, 68], nhom: 'ca-nhan'},
  noDo: {C: () => <NoDo />, nhan: 'chiếc nơ đỏ', khung: [-86, 86, -48, 80], nhom: 'ca-nhan'},
} satisfies Record<string, MonDo>;
