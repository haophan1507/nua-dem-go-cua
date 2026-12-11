// Đạo cụ cầm tay nhóm 'tam-linh': đồ trừ tà, cúng bái, bói toán hay gặp trong truyện linh dị Việt Nam (2026-12-11).
// Quy ước như thay-anh.tsx: gốc ở điểm cầm (đồ đặt thì giữa đáy), cỡ người lớn s = 1, viền VIEN dày 5, màu phẳng.
import React from 'react';
import {Cn, DO, DO_TOI, DONG, DONG_TOI, Eli, GIAY, GO, GO_TOI, KIM, Mang, Que, SU, TRE, TRE_TOI, VANG, VIEN, W, Vong} from './thay-anh';
import type {MonDo} from './kieu';

// ---------------------------------------------------------------- kiếm gỗ đào
// Gốc: giữa chuôi (bàn tay nắm). Lưỡi gỗ hồng chĩa lên tới y = -214, chắn tay đồng, chuôi quấn chỉ đỏ, tua đỏ ở đuôi.
export const KiemGoDao: React.FC = () => (
  <g>
    <Cn d="M -9 -12 L 9 -12 L 7 -192 L 0 -216 L -7 -192 Z" f="#c9724a" />
    <Mang d="M -9 -12 L -2 -12 L -1 -200 L -7 -192 Z" sang={false} />
    <path d="M 0 -20 L 0 -190" stroke={VIEN} strokeWidth={2.5} opacity={0.4} />
    <Cn d="M -24 -14 Q 0 -22 24 -14 L 22 -4 Q 0 -10 -22 -4 Z" f={DONG} />
    <Cn d="M -8 -6 L 8 -6 L 8 44 L -8 44 Z" f={GO_TOI} w={4.5} />
    {[2, 14, 26, 38].map((y) => <path key={y} d={`M -8 ${y} L 8 ${y + 6}`} stroke={DO} strokeWidth={4} />)}
    <circle cx={0} cy={48} r={8} fill={DONG} stroke={VIEN} strokeWidth={4} />
    <path d="M 0 56 l -5 24 M 0 56 l 0 28 M 0 56 l 5 24" stroke={DO} strokeWidth={4} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- gương bát quái
// Gốc: tâm gương. Khung đỏ tám cạnh rộng 112, ruột gương xám, tám quẻ vàng quanh viền.
export const GuongBatQuai: React.FC = () => {
  const dinh = Array.from({length: 8}, (_, i) => {
    const a = ((i + 0.5) / 8) * Math.PI * 2;
    return `${(Math.sin(a) * 58).toFixed(1)} ${(-Math.cos(a) * 58).toFixed(1)}`;
  });
  return (
    <g>
      <path d={`M ${dinh.join(' L ')} Z`} fill={DO} stroke={VIEN} strokeWidth={W} strokeLinejoin="round" />
      {Array.from({length: 8}, (_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          {[0, 1, 2].map((j) => <rect key={j} x={-8} y={-50 + j * 5} width={16} height={3} fill={VANG} opacity={(i + j) % 3 === 0 ? 0.3 : 1} />)}
        </g>
      ))}
      <circle r={29} fill="#c9ced3" stroke={VIEN} strokeWidth={4} />
      <circle r={29} fill="none" stroke={VANG} strokeWidth={3} opacity={0.0} />
      <path d="M -20 -10 Q -10 -26 6 -24 L 0 -16 Q -10 -14 -14 -4 Z" fill="#fff" opacity={0.3} />
      <Mang d="M -58 0 L -50 -24 L -42 -42 L -22 -52 L -34 -22 L -34 0 Z" />
    </g>
  );
};

// ---------------------------------------------------------------- lá bùa gấp tam giác
// Gốc: giữa mép dưới. Bùa gấp thành tam giác vàng rộng 72, cao 72, dấu son đỏ giữa mặt, dây đỏ buộc ở đỉnh.
export const BuaTamGiac: React.FC = () => (
  <g>
    <Cn d="M -36 0 L 36 0 L 0 -72 Z" f="#e8cd5a" />
    <Cn d="M -36 0 L 0 -30 L 36 0 Z" f="#d6b13e" w={4} />
    <Mang d="M -36 0 L 0 -72 L 0 -30 Z" sang={false} />
    <circle cx={0} cy={-14} r={7} fill={DO} stroke={VIEN} strokeWidth={3} />
    <path d="M -8 -46 L 8 -46 M -5 -36 L 5 -36" stroke={DO} strokeWidth={4} strokeLinecap="round" />
    <path d="M 0 -72 Q -14 -86 -6 -98 M 0 -72 Q 12 -84 6 -98" stroke={VIEN} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M 0 -72 Q -14 -86 -6 -98 M 0 -72 Q 12 -84 6 -98" stroke={DO} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- mõ gỗ và dùi
// Gốc: tâm mõ (bàn tay đỡ dưới mõ). Mõ tròn rộng 92, khe miệng cong, dùi gỗ đầu bọc nâu đặt chéo bên phải.
export const MoGo: React.FC = () => (
  <g>
    <Eli cx={0} cy={0} rx={46} ry={42} f={GO} />
    <Mang d="M -46 0 Q -46 -42 0 -42 L 4 -30 Q -30 -26 -34 4 Z" />
    <path d="M -34 8 Q 0 30 34 8" fill="none" stroke={VIEN} strokeWidth={9} strokeLinecap="round" />
    <path d="M -22 -22 Q 0 -30 22 -22" fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
    <Cn d="M -10 -42 L 10 -42 L 8 -50 L -8 -50 Z" f={GO_TOI} w={4} />
    <Que d="M 32 -30 L 74 -76" f={GO_TOI} day={8} />
    <circle cx={78} cy={-80} r={12} fill="#7a4a26" stroke={VIEN} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- chuông gió
// Gốc: điểm móc trên đỉnh (ngón tay móc). Vòng gỗ trên cùng, năm ống đồng dài ngắn khác nhau treo dưới, miếng gió ở giữa. `lac`: độ lắc.
export const ChuongGio: React.FC<{lac?: number}> = ({lac = 0}) => (
  <g>
    <path d="M 0 0 L 0 14" stroke={VIEN} strokeWidth={4} />
    <Cn d="M -46 14 Q 0 0 46 14 L 40 26 Q 0 16 -40 26 Z" f={GO} w={4.5} />
    {[[-34, 96], [-17, 122], [0, 140], [17, 114], [34, 88]].map(([x, h]) => (
      <g key={x}>
        <path d={`M ${x} 24 L ${x} 40`} stroke={VIEN} strokeWidth={2.5} />
        <Cn d={`M ${x - 7} 40 L ${x + 7} 40 L ${x + 7} ${h} L ${x - 7} ${h} Z`} f="#cfd3d8" w={4} />
        <path d={`M ${x - 7} ${h - 6} L ${x + 7} ${h - 6}`} stroke={VIEN} strokeWidth={2} opacity={0.5} />
      </g>
    ))}
    <g transform={`rotate(${lac} 0 52)`}>
      <path d="M 0 40 L 0 86" stroke={VIEN} strokeWidth={2.5} />
      <Cn d="M -10 86 L 10 86 L 0 112 Z" f={DO} w={4} />
    </g>
  </g>
);

// ---------------------------------------------------------------- ống quẻ (xin xăm)
// Gốc: giữa đáy ống. Ống tre cao 96, rộng 52, bảy thẻ tre đầu đỏ chìa lên tới y = -160.
export const OngQue: React.FC = () => (
  <g>
    {[-14, -9, -4, 1, 6, 11, 16].map((a, k) => (
      <g key={k} transform={`rotate(${a * 0.5} ${a} -92)`}>
        <Cn d={`M ${a - 3} -92 L ${a + 3} -92 L ${a + 3} ${-132 - (k % 3) * 12} L ${a - 3} ${-132 - (k % 3) * 12} Z`} f={TRE} w={3} />
        <rect x={a - 3} y={-132 - (k % 3) * 12} width={6} height={12} fill={DO} stroke={VIEN} strokeWidth={2.5} />
      </g>
    ))}
    <Cn d="M -26 0 L 26 0 L 24 -94 L -24 -94 Z" f={TRE} />
    <Mang d="M -26 0 L -14 0 L -12 -94 L -24 -94 Z" />
    <path d="M -25 -30 L 25 -30 M -24.5 -62 L 24.5 -62" stroke={VIEN} strokeWidth={4} />
    <Eli cx={0} cy={-94} rx={24} ry={6} f={TRE_TOI} w={4} />
    <Cn d="M -26 0 L 26 0 L 26 8 L -26 8 Z" f={TRE_TOI} w={4} />
  </g>
);

// ---------------------------------------------------------------- đồng xu cổ
// Gốc: tâm đồng xu. Đồng tròn rộng 60, lỗ vuông giữa, gờ nổi bốn nét chữ quanh lỗ.
export const DongXuCo: React.FC = () => (
  <g>
    <circle r={30} fill={DONG} stroke={VIEN} strokeWidth={W} />
    <circle r={25} fill="none" stroke={DONG_TOI} strokeWidth={3} />
    <rect x={-9} y={-9} width={18} height={18} fill="#1d1a16" stroke={VIEN} strokeWidth={4} />
    <path d="M -3 -20 h 6 M -3 19 h 6 M -21 -3 v 6 M 18 -3 v 6" stroke={DONG_TOI} strokeWidth={4} strokeLinecap="round" />
    <Mang d="M -30 0 A 30 30 0 0 1 0 -30 L 6 -22 Q -20 -18 -24 6 Z" />
  </g>
);

// ---------------------------------------------------------------- bùa hộ mệnh túi đỏ
// Gốc: đầu dây (ngón tay móc dây). Túi đỏ vuông 50 x 62 treo dưới dây vàng, miệng buộc, chữ vàng ở giữa.
export const BuaHoMenh: React.FC = () => (
  <g>
    <path d="M -18 0 Q 0 -10 18 0 L 8 22 L -8 22 Z" fill="none" stroke={VIEN} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -18 0 Q 0 -10 18 0 L 8 22 L -8 22" fill="none" stroke={VANG} strokeWidth={4} strokeLinejoin="round" />
    <Cn d="M -26 28 L 26 28 L 30 90 Q 0 98 -30 90 Z" f="#b8262d" />
    <Mang d="M -26 28 L -14 28 L -18 94 L -30 90 Z" sang={false} />
    <Cn d="M -12 22 L 12 22 L 16 34 L -16 34 Z" f={DO_TOI} w={4} />
    <path d="M -16 34 L 16 34" stroke={VANG} strokeWidth={4} />
    <path d="M -10 52 h 20 M 0 46 v 28 M -8 66 l 16 0" stroke={VANG} strokeWidth={4} strokeLinecap="round" />
    <path d="M -4 90 L -8 112 M 4 90 L 8 112" stroke={VANG} strokeWidth={3.5} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- tượng nhỏ (Phật ngồi trên đài sen)
// Gốc: giữa đáy đài sen. Tượng đồng cao 120, đầu tròn có búi tóc, hai tay đặt lòng, đài sen ba cánh.
export const TuongNho: React.FC = () => (
  <g>
    <Cn d="M -44 0 L 44 0 L 38 -14 L -38 -14 Z" f={DONG_TOI} />
    {[[-26, 0], [0, 0], [26, 0]].map(([x], k) => <Cn key={k} d={`M ${x - 16} -14 Q ${x} -34 ${x + 16} -14 Z`} f={DONG} w={4} />)}
    <Cn d="M -40 -20 Q -48 -52 -24 -58 L 24 -58 Q 48 -52 40 -20 Z" f={DONG} />
    <Cn d="M -22 -58 Q -26 -88 -12 -92 L 12 -92 Q 26 -88 22 -58 Z" f={DONG} />
    <circle cx={0} cy={-108} r={18} fill={DONG} stroke={VIEN} strokeWidth={W} />
    <circle cx={0} cy={-130} r={7} fill={DONG} stroke={VIEN} strokeWidth={4} />
    <path d="M -8 -108 q 4 4 8 0 M 0 -108 q 4 4 8 0" stroke={VIEN} strokeWidth={0} />
    <path d="M -9 -110 h 5 M 4 -110 h 5 M -4 -100 q 4 3 8 0" stroke={VIEN} strokeWidth={2.5} fill="none" strokeLinecap="round" />
    <Eli cx={0} cy={-46} rx={14} ry={7} f={DONG_TOI} w={4} />
    <Mang d="M -40 -20 Q -48 -52 -24 -58 L -14 -56 Q -32 -50 -30 -20 Z" />
  </g>
);

// ---------------------------------------------------------------- chén rượu cúng
// Gốc: giữa đáy chén. Chén sứ trắng viền xanh, cao 44, rộng 52, rượu trong veo.
export const ChenRuou: React.FC = () => (
  <g>
    <Cn d="M -12 -2 L 12 -2 L 10 -12 L -10 -12 Z" f={SU} w={4} />
    <Cn d="M -26 -44 Q -26 -16 -8 -12 L 8 -12 Q 26 -16 26 -44 Z" f={SU} />
    <Mang d="M -26 -44 Q -26 -16 -8 -12 L -2 -12 Q -18 -20 -18 -44 Z" />
    <Eli cx={0} cy={-44} rx={26} ry={6.5} f={SU} w={4} />
    <ellipse cx={0} cy={-43} rx={20} ry={4} fill="#d9c896" />
    <path d="M -25 -34 Q 0 -28 25 -34" fill="none" stroke="#3f5f9a" strokeWidth={3.5} />
  </g>
);

// ---------------------------------------------------------------- lệnh bài gỗ
// Gốc: đầu dây đỏ (ngón tay móc). Thẻ gỗ cao 112 treo dưới dây, nửa trên vát nhọn, nét đỏ trấn lệnh ở giữa, tua đỏ ở đuôi.
export const LenhBai: React.FC = () => (
  <g>
    <path d="M 0 0 L 0 34" stroke={VIEN} strokeWidth={9} strokeLinecap="round" />
    <path d="M 0 0 L 0 34" stroke={DO} strokeWidth={4} strokeLinecap="round" />
    <Cn d="M -28 62 L -28 40 L 0 30 L 28 40 L 28 62 L 28 140 L -28 140 Z" f={GO} />
    <Mang d="M -28 40 L 0 30 L 0 140 L -28 140 Z" sang={false} />
    <circle cx={0} cy={48} r={4.5} fill="#1d1a16" stroke={VIEN} strokeWidth={2.5} />
    <path d="M -12 68 L 12 68 M 0 68 L 0 108 M -12 86 L 12 86 M -10 108 L 10 108" stroke={DO} strokeWidth={5} strokeLinecap="round" />
    <path d="M 0 140 L 0 148 M 0 148 l -6 24 M 0 148 l 0 28 M 0 148 l 6 24" stroke={DO} strokeWidth={4} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- cờ lệnh nhỏ
// Gốc: chỗ nắm cán (cách đầu dưới 40). Cán tre cao tới y = -200, cờ đỏ tam giác viền vàng treo đầu cán, bay sang phải.
export const CoLenh: React.FC = () => (
  <g>
    <Cn d="M -5 44 L 5 44 L 5 -198 L -5 -198 Z" f={TRE} w={4.5} />
    {[-70, -130].map((y) => <path key={y} d={`M -5 ${y} L 5 ${y}`} stroke={VIEN} strokeWidth={3} />)}
    <Cn d="M 5 -196 Q 50 -196 92 -174 L 70 -152 L 92 -128 Q 50 -112 5 -114 Z" f={DO} />
    <path d="M 12 -188 Q 50 -186 82 -172 M 12 -122 Q 50 -122 82 -130" fill="none" stroke={VANG} strokeWidth={4} />
    <path d="M 26 -172 l 14 0 M 26 -158 l 22 0 M 26 -144 l 14 0" stroke={VANG} strokeWidth={4} strokeLinecap="round" />
    <Mang d="M 5 -196 Q 50 -196 92 -174 L 70 -152 L 5 -156 Z" />
    <circle cx={0} cy={-202} r={6} fill={DONG} stroke={VIEN} strokeWidth={3.5} />
  </g>
);

// Tránh cảnh báo biến không dùng
void GIAY; void KIM; void Vong; void GO;

export const DO_TAM_LINH = {
  kiemGoDao: {C: () => <KiemGoDao />, nhan: 'kiếm gỗ đào', khung: [-26, 26, -218, 90], nhom: 'tam-linh'},
  guongBatQuai: {C: () => <GuongBatQuai />, nhan: 'gương bát quái', khung: [-60, 60, -60, 60], nhom: 'tam-linh'},
  buaTamGiac: {C: () => <BuaTamGiac />, nhan: 'bùa gấp tam giác', khung: [-38, 38, -102, 2], nhom: 'tam-linh'},
  moGo: {C: () => <MoGo />, nhan: 'mõ gỗ và dùi', khung: [-48, 92, -94, 44], nhom: 'tam-linh'},
  chuongGio: {C: () => <ChuongGio lac={4} />, nhan: 'chuông gió', khung: [-50, 50, -4, 144], nhom: 'tam-linh'},
  ongQue: {C: () => <OngQue />, nhan: 'ống quẻ', khung: [-30, 30, -160, 10], nhom: 'tam-linh'},
  dongXuCo: {C: () => <DongXuCo />, nhan: 'đồng xu cổ', khung: [-32, 32, -32, 32], nhom: 'tam-linh'},
  buaHoMenh: {C: () => <BuaHoMenh />, nhan: 'bùa hộ mệnh túi đỏ', khung: [-32, 32, -12, 114], nhom: 'tam-linh'},
  tuongNho: {C: () => <TuongNho />, nhan: 'tượng nhỏ trên đài sen', khung: [-46, 46, -138, 2], nhom: 'tam-linh'},
  chenRuou: {C: () => <ChenRuou />, nhan: 'chén rượu cúng', khung: [-28, 28, -50, 4], nhom: 'tam-linh'},
  lenhBai: {C: () => <LenhBai />, nhan: 'lệnh bài gỗ', khung: [-30, 30, -4, 176], nhom: 'tam-linh'},
  coLenh: {C: () => <CoLenh />, nhan: 'cờ lệnh nhỏ', khung: [-8, 96, -210, 46], nhom: 'tam-linh'},
} satisfies Record<string, MonDo>;
