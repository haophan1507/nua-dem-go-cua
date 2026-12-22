// Đạo cụ cầm tay lô 2: đồ ma quỷ, bùa ngải, đồ cúng (2026-12-12). Quy ước như thay-anh.tsx (gốc ở điểm cầm, cỡ người lớn s = 1, viền VIEN dày 5). Tông rùng rợn, không ghê tởm.
import React from 'react';
import {Cn, Mang, Eli, Vong, Que, Lua, Khoi, VIEN, GO, GO_TOI, KIM, DO, DO_TOI, VANG, TRE, TRE_TOI, DONG, DONG_TOI, SU} from './thay-anh';
import type {MonDo} from './kieu';

const XUONG = '#e4dcc6';
const DEN = '#1d1719';
const MAU = '#8a1c1c';
const VANG_GIAY = '#e0c46a';

// ---------------------------------------------------------------- đầu lâu
// Gốc: giữa sọ (bàn tay đỡ từ sau). Cao 118, rộng 96.
const DauLau: React.FC = () => (
  <g>
    <Cn d="M -44 -6 Q -50 -64 0 -64 Q 50 -64 44 -6 Q 44 16 28 24 L 28 52 L -28 52 L -28 24 Q -44 16 -44 -6 Z" f={XUONG} />
    <Mang d="M -44 -6 Q -50 -64 0 -64 L 4 -54 Q -34 -52 -34 -6 Q -34 16 -26 26 L -28 24 Q -44 16 -44 -6 Z" />
    <Eli cx={-18} cy={-8} rx={12} ry={14} f={DEN} />
    <Eli cx={18} cy={-8} rx={12} ry={14} f={DEN} />
    <path d="M 0 12 L -7 28 L 7 28 Z" fill={DEN} stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
    <path d="M -28 36 L 28 36" stroke={VIEN} strokeWidth={4} />
    {[-18, -9, 0, 9, 18].map((x) => <path key={x} d={`M ${x} 36 L ${x} 52`} stroke={VIEN} strokeWidth={3.5} />)}
    <path d="M 10 -62 L 4 -46 L 14 -36 L 8 -26" stroke={VIEN} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

// ---------------------------------------------------------------- khúc xương
// Gốc: giữa thân xương đùi, dài 208, chĩa dọc.
const KhucXuong: React.FC = () => (
  <g>
    <Cn d="M -9 -66 C -28 -70 -30 -96 -12 -100 C -6 -102 -2 -98 0 -96 C 2 -98 6 -102 12 -100 C 30 -96 28 -70 9 -66 L 8 66 C 28 70 30 96 12 100 C 6 102 2 98 0 96 C -2 98 -6 102 -12 100 C -30 96 -28 70 -8 66 Z" f={XUONG} />
    <Mang d="M -9 -66 C -28 -70 -30 -96 -12 -100 L -14 -84 L -6 -66 L -6 66 L -14 84 L -12 100 C -30 96 -28 70 -8 66 Z" />
    <path d="M 2 -30 L -2 -12 L 3 4" stroke={VIEN} strokeWidth={2.4} fill="none" strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- nắm tóc rối
// Gốc: chỗ nắm trên cùng. Tóc đen rối rủ xuống tới y = 164.
const NamToc: React.FC = () => (
  <g>
    <Cn d="M -14 0 Q -40 40 -34 90 Q -32 146 -16 164 Q -8 142 0 164 Q 8 142 18 160 Q 36 140 34 90 Q 40 40 14 0 Z" f="#2b2125" />
    <g fill="none" stroke="#5a4a50" strokeWidth={3} strokeLinecap="round" opacity={0.8}>
      <path d="M -6 6 Q -22 50 -14 100 Q -10 130 -12 154" />
      <path d="M 4 6 Q 18 46 8 96 Q 4 126 6 154" />
      <path d="M -2 14 Q -26 60 -22 110 M 8 20 Q 26 60 24 110" />
      <path d="M -22 120 q -10 10 -4 22 q 8 6 10 -4" />
    </g>
    <path d="M 30 100 q 22 6 18 28 q -4 14 -18 10" stroke="#2b2125" strokeWidth={4} fill="none" strokeLinecap="round" />
    <Cn d="M -16 -2 L 16 -2 L 12 16 L -12 16 Z" f={DO_TOI} w={4} />
  </g>
);

// ---------------------------------------------------------------- búp bê ma mắt trắng
// Gốc: giữa thân (tay nắm eo). Cao 176: tóc đen dài, mắt trắng, váy rách.
const BupBeMa: React.FC = () => (
  <g>
    <Que d="M -22 -26 Q -52 -6 -48 22" f="#d8d4c8" day={13} />
    <Que d="M 22 -26 Q 44 -14 40 8" f="#d8d4c8" day={13} />
    <Que d="M -10 34 L -12 70" f="#d8d4c8" day={13} />
    <Que d="M 12 34 L 14 70" f="#d8d4c8" day={13} />
    <Cn d="M -24 -30 L 24 -30 L 42 52 L 34 46 L 26 56 L 16 46 L 6 58 L -4 46 L -14 56 L -24 46 L -34 54 L -42 52 Z" f="#46303c" />
    <Mang d="M -24 -30 L -10 -30 L -20 52 L -42 52 Z" sang={false} />
    <Cn d="M -36 -60 Q -42 -110 0 -108 Q 42 -110 36 -60 Q 40 -20 34 20 L 24 20 Q 28 -30 24 -60 L -24 -60 Q -28 -30 -24 20 L -34 20 Q -40 -20 -36 -60 Z" f={DEN} />
    <circle cx={0} cy={-68} r={32} fill="#d8d4c8" stroke={VIEN} strokeWidth={5} />
    <Cn d="M -34 -72 Q -32 -104 0 -102 Q 32 -104 34 -72 Q 20 -92 0 -90 Q -20 -92 -34 -72 Z" f={DEN} w={4} />
    {[-13, 13].map((x) => (
      <g key={x}>
        <Eli cx={x} cy={-66} rx={9} ry={11} f="#f6f6f2" w={3.5} />
        <circle cx={x + (x < 0 ? 2 : -2)} cy={-64} r={2.4} fill={DEN} />
      </g>
    ))}
    <path d="M -14 -44 Q 0 -38 14 -44" stroke={VIEN} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M 18 -96 L 12 -80 L 18 -70" stroke={VIEN} strokeWidth={2.4} fill="none" strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- bùa viết máu
// Gốc: giữa mép dưới. Giấy vàng 56 x 130, chữ nâu đỏ có vệt chảy, một vết loang ở góc.
const BuaMau: React.FC = () => (
  <g>
    <Cn d="M -28 0 L 28 0 L 28 -126 L 18 -132 L 8 -124 L -2 -132 L -14 -124 L -28 -130 Z" f={VANG_GIAY} />
    <Mang d="M -28 0 L -28 -130 L -18 -125 L -18 0 Z" sang={false} />
    <g fill="none" stroke={MAU} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M -16 -112 L 16 -112 M 0 -118 L 0 -80" />
      <path d="M -14 -86 Q 14 -90 12 -68 Q 8 -56 -8 -62 Q -14 -70 -4 -74" />
      <path d="M -16 -42 L 16 -44 M -10 -42 L -14 -22 M 8 -43 L 12 -24" />
      <path d="M -10 -80 L -10 -64 M 12 -62 L 12 -48 M 0 -44 L 0 -32 M -14 -20 L -14 -10" strokeWidth={3} />
    </g>
    {[[-10, -64], [12, -48], [0, -32], [-14, -10]].map(([x, y], i) => <circle key={i} cx={x} cy={y + 3} r={3.2} fill={MAU} />)}
    <ellipse cx={14} cy={-12} rx={11} ry={8} fill={MAU} opacity={0.75} />
  </g>
);

// ---------------------------------------------------------------- nến đen
// Gốc: giữa thân nến. Cao 110, thân đen có vệt sáp chảy. `chay`: có lửa ở y = -64.
const NenDen: React.FC<{chay?: boolean}> = ({chay = true}) => (
  <g>
    <Cn d="M -15 44 L 15 44 L 15 -58 Q 0 -66 -15 -58 Z" f="#2e2832" />
    <Mang d="M -15 44 L -6 44 L -6 -62 L -15 -58 Z" />
    <path d="M -15 -52 Q -22 -38 -16 -22 Q -9 -18 -8 -34 L -8 -56 Z" fill="#2e2832" stroke={VIEN} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M 15 -40 Q 22 -22 15 -8" stroke={VIEN} strokeWidth={3} fill="none" />
    <path d="M 0 -62 L 0 -68" stroke={VIEN} strokeWidth={3} />
    {chay ? <Lua x={0} y={-66} k={1.1} seed="nenden" /> : null}
  </g>
);

// ---------------------------------------------------------------- dao găm nghi lễ
// Gốc: giữa cán. Lưỡi lượn sóng chĩa lên tới y = -176, đuôi cán có đá đỏ.
const DaoGam: React.FC = () => (
  <g>
    <Cn d="M -12 -16 Q -26 -50 -10 -82 Q 2 -112 -8 -142 L 0 -180 L 9 -142 Q 18 -112 7 -82 Q -4 -52 12 -16 Z" f={KIM} />
    <Mang d="M -12 -16 Q -26 -50 -10 -82 Q 2 -112 -8 -142 L 0 -180 L 0 -100 Q -14 -50 -2 -16 Z" />
    <path d="M -4 -150 Q 2 -130 -2 -110 L 6 -150 Z" fill={MAU} opacity={0.85} />
    <Cn d="M -26 -18 Q 0 -30 26 -18 L 22 -8 Q 0 -18 -22 -8 Z" f={DONG_TOI} w={4.5} />
    <Cn d="M -9 -8 L 9 -8 L 8 56 L -8 56 Z" f={DO_TOI} w={4.5} />
    {[6, 22, 38].map((y) => <path key={y} d={`M -9 ${y} L 9 ${y + 6}`} stroke={VIEN} strokeWidth={2.4} opacity={0.6} />)}
    <circle cx={0} cy={64} r={10} fill={DO} stroke={VIEN} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- hình nhân rơm cắm kim
// Gốc: giữa thân. Cao 170, buộc chỉ đỏ ở cổ, eo, cổ tay; ba mũi kim cắm ở ngực.
const HinhNhanRom: React.FC = () => {
  const rom = '#d1b05a';
  return (
    <g>
      <Que d="M -8 28 L -18 84" f={rom} day={13} />
      <Que d="M 8 28 L 18 84" f={rom} day={13} />
      <Que d="M -16 -34 L -50 -8" f={rom} day={11} />
      <Que d="M 16 -34 L 50 -8" f={rom} day={11} />
      <Cn d="M -20 -42 Q -26 0 -16 32 L 16 32 Q 26 0 20 -42 Z" f={rom} />
      <Mang d="M -20 -42 Q -26 0 -16 32 L -8 32 Q -16 0 -10 -42 Z" />
      <Eli cx={0} cy={-62} rx={16} ry={17} f={rom} />
      <path d="M -17 -44 L 17 -44 M -19 22 L 19 22 M -52 -10 l 8 -6 M 52 -10 l -8 -6" stroke={DO} strokeWidth={5} strokeLinecap="round" />
      <path d="M -6 -8 L 6 6 M 4 -14 L -4 10" stroke={VIEN} strokeWidth={2.4} opacity={0.4} />
      {[[-24, -36, -6, -16], [-26, -14, -8, -6], [24, -30, 6, -12]].map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <path d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke={VIEN} strokeWidth={6.5} strokeLinecap="round" />
          <path d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke={KIM} strokeWidth={2.4} strokeLinecap="round" />
          <circle cx={x1} cy={y1} r={4.5} fill={DO} stroke={VIEN} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- hũ ngải bịt vải đỏ
// Gốc: giữa hũ. Hũ đất nung rộng 112, miệng bịt vải đỏ buộc dây, dán một lá bùa nhỏ.
const HuNgai: React.FC = () => (
  <g>
    <Cn d="M -40 -50 Q -66 0 -40 50 Q 0 64 40 50 Q 66 0 40 -50 Z" f="#6b4a38" />
    <Mang d="M -40 -50 Q -66 0 -40 50 L -30 52 Q -52 0 -30 -50 Z" />
    <Cn d="M -30 -56 Q -36 -40 -32 -30 L -24 -38 L -16 -28 L -8 -38 L 0 -28 L 8 -38 L 16 -28 L 24 -38 L 32 -30 Q 36 -40 30 -56 Z" f={DO} />
    <Eli cx={0} cy={-58} rx={30} ry={7} f={DO_TOI} w={4} />
    <path d="M -32 -42 Q 0 -32 32 -42" stroke="#e9dcb5" strokeWidth={5} fill="none" />
    <Cn d="M 8 -2 L 30 -4 L 32 30 L 10 32 Z" f={VANG_GIAY} w={3.5} />
    <path d="M 14 6 L 26 5 M 20 5 L 20 24 M 14 20 L 26 18" stroke={MAU} strokeWidth={2.6} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- kim châm
// Gốc: giữa kim. Kim dài 190, lỗ kim ở trên xỏ chỉ đỏ lòng thòng, mũi có giọt máu.
const KimCham: React.FC = () => (
  <g>
    <path d="M 0 -94 Q 40 -40 14 20 Q -6 60 16 96" stroke={VIEN} strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M 0 -94 Q 40 -40 14 20 Q -6 60 16 96" stroke={DO} strokeWidth={3} fill="none" strokeLinecap="round" />
    <Que d="M 0 -78 L 0 88" f={KIM} day={4.5} />
    <Eli cx={0} cy={-86} rx={5.5} ry={11} f={KIM} w={4} />
    <ellipse cx={0} cy={-87} rx={1.8} ry={6} fill={DEN} />
    <path d="M -3.4 94 Q 0 106 3.4 94 Q 5 102 0 112 Q -5 102 -3.4 94 Z" fill={MAU} stroke={VIEN} strokeWidth={2.4} strokeLinejoin="round" />
  </g>
);

// ---------------------------------------------------------------- quả trứng vẽ bùa
// Gốc: giữa quả trứng. Cao 96, vẽ vòng và nét bùa đỏ đen.
const TrungBua: React.FC = () => (
  <g>
    <Eli cx={0} cy={0} rx={37} ry={48} f="#efe5cf" />
    <Mang d="M -37 0 Q -37 -48 0 -48 L 4 -40 Q -28 -36 -28 0 Q -28 24 -20 36 Q -37 24 -37 0 Z" />
    <path d="M -36 -14 Q 0 -4 36 -14 M -36 14 Q 0 24 36 14" stroke={DO} strokeWidth={4} fill="none" />
    <path d="M -12 -30 L 12 -30 M -8 -24 L 8 -24 M -12 -36 L 12 -36" stroke={DEN} strokeWidth={3.5} strokeLinecap="round" />
    <circle cx={0} cy={0} r={9} fill="none" stroke={DEN} strokeWidth={4} />
    <circle cx={0} cy={0} r={3} fill={DO} />
    <path d="M -12 28 L 12 28 M -8 34 L 8 34 M -12 40 L 12 40" stroke={DEN} strokeWidth={3.5} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- sợi xích trói hồn
// Gốc: giữa chỗ hai dây xích gặp nhau (hai ngón nắm). Hai nhánh xích rủ xuống vòng khóa có dán bùa, đáy tới y = 190.
const XichTroiHon: React.FC = () => {
  const mat = (x1: number, y1: number, x2: number, y2: number, n: number) =>
    Array.from({length: n}, (_, k) => {
      const t = (k + 0.5) / n;
      const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
      const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI - 90;
      return k % 2 === 0
        ? <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}><Vong cx={0} cy={0} rx={9} ry={15} day={6} f="#7a808a" /></g>
        : <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}><Eli cx={0} cy={0} rx={5} ry={14} f="#575c66" w={4} /></g>;
    });
  return (
    <g>
      {mat(0, 0, -30, 132, 5)}
      {mat(0, 0, 30, 132, 5)}
      <Vong cx={0} cy={162} rx={30} ry={30} day={11} f="#6a7078" />
      <Cn d="M -12 120 L 12 120 L 10 188 L -10 188 Z" f={VANG_GIAY} w={4} />
      <path d="M -6 132 L 6 132 M 0 130 L 0 150 M -6 160 L 6 158 M 0 166 L 0 180" stroke={MAU} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- gương đồng nứt (có cán), thấy bóng mờ trong gương
// Gốc: giữa cán. Mặt gương tâm (0,-64) bán kính 56.
const GuongDongNut: React.FC = () => (
  <g>
    <Cn d="M -8 60 L 8 60 L 6 -6 L -6 -6 Z" f={DONG_TOI} w={4.5} />
    <circle cx={0} cy={-64} r={58} fill={DONG} stroke={VIEN} strokeWidth={5} />
    <circle cx={0} cy={-64} r={47} fill="#aab3b2" stroke={VIEN} strokeWidth={3.5} />
    <ellipse cx={0} cy={-60} rx={20} ry={28} fill="#e6ecec" opacity={0.3} />
    <circle cx={-7} cy={-66} r={3.2} fill={DEN} opacity={0.6} />
    <circle cx={7} cy={-66} r={3.2} fill={DEN} opacity={0.6} />
    <g fill="none" stroke={VIEN} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M 14 -108 L 6 -84 L -10 -70 L -30 -62 M 6 -84 L 22 -66 L 34 -50 M -10 -70 L -6 -48 L -18 -28" />
      <path d="M 22 -66 L 36 -70 M -6 -48 L 8 -34" />
    </g>
    <Mang d="M -47 -64 A 47 47 0 0 1 0 -111 L 6 -96 Q -30 -90 -40 -56 Z" />
    <path d="M 18 -104 L 40 -92 L 32 -78 Z" fill={DONG_TOI} opacity={0.6} />
  </g>
);

// ---------------------------------------------------------------- bát nước có tóc
// Gốc: giữa đáy bát. Bát sứ rộng 116, nước đục, tóc đen nổi và vắt qua miệng bát.
const BatNuocToc: React.FC = () => (
  <g>
    <Cn d="M -24 -2 L 24 -2 L 20 4 L -20 4 Z" f={SU} w={4} />
    <Cn d="M -58 -54 Q -56 -8 -28 -3 L 28 -3 Q 56 -8 58 -54 Z" f={SU} />
    <Mang d="M -58 -54 Q -56 -8 -28 -3 L -20 -3 Q -46 -12 -46 -54 Z" />
    <path d="M -54 -30 Q 0 -20 54 -30" stroke="#3f6a9a" strokeWidth={4} fill="none" />
    <Eli cx={0} cy={-54} rx={58} ry={12} f={SU} />
    <ellipse cx={0} cy={-53} rx={49} ry={8} fill="#5a7a80" />
    <path d="M -34 -54 q 10 -8 22 -2 q 10 6 20 -2 q 12 -6 22 2 M -20 -50 q 8 4 16 0" stroke={DEN} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    <path d="M 44 -56 Q 62 -50 60 -26 Q 58 -10 64 6" stroke={DEN} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M 10 -52 Q 46 -66 56 -44" stroke={DEN} strokeWidth={2.6} fill="none" strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- tờ giấy vàng cháy dở
// Gốc: giữa mép trên (hai ngón kẹp). Giấy 68 x 100, góc dưới bên phải cháy sém, viền cháy còn đỏ. `chay`: còn than hồng và khói.
const GiayVangChay: React.FC<{chay?: boolean}> = ({chay = true}) => (
  <g>
    <Cn d="M -34 0 L 34 0 L 36 40 L 26 52 L 30 66 L 14 72 L 8 90 L -6 80 L -16 98 L -30 86 L -34 100 Z" f="#2b1c16" />
    <path d="M -34 0 L 34 0 L 32 36 L 22 46 L 24 60 L 10 64 L 4 82 L -8 72 L -18 90 L -30 80 L -34 92 Z" fill={VANG_GIAY} />
    <path d="M -34 0 L -34 100 L -30 86 L -34 92 Z" fill="#000" opacity={0.1} />
    <g fill="none" stroke={MAU} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M -16 14 L 16 14 M 0 8 L 0 36" />
      <path d="M -14 44 Q 8 40 6 54 Q 0 64 -12 60" />
    </g>
    {chay ? <path d="M 26 52 L 30 66 L 14 72 L 8 90" stroke="#ff7a1a" strokeWidth={3} fill="none" strokeLinejoin="round" /> : null}
    {chay ? [0, 1].map((k) => <Khoi key={k} x={12 + k * 6} y={80} cao={70} pha={k * 2.5} />) : null}
  </g>
);

// ---------------------------------------------------------------- chuông nhạc ma
// Gốc: giữa cán. Chuông đồng xanh gỉ, nứt, đuôi chuông buộc dây đỏ treo mảnh giấy vàng. Miệng chuông ở y = 94.
const ChuongNhacMa: React.FC = () => (
  <g>
    <Cn d="M -9 22 L 9 22 L 7 -34 Q 0 -42 -7 -34 Z" f="#2a2020" />
    <Cn d="M -12 20 Q -16 44 -32 70 L -42 94 L 42 94 L 32 70 Q 16 44 12 20 Z" f="#6b7f72" />
    <Mang d="M -12 20 Q -16 44 -32 70 L -42 94 L -30 94 Q -26 60 -6 22 Z" />
    <path d="M 14 52 L 6 62 L 16 72 L 8 90" stroke={VIEN} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -36 72 Q 0 82 36 72" stroke={VIEN} strokeWidth={3.5} fill="none" opacity={0.6} />
    <Eli cx={0} cy={94} rx={42} ry={8} f="#4c5c52" />
    <path d="M 0 98 L 0 124" stroke={DO} strokeWidth={4} strokeLinecap="round" />
    <Cn d="M -9 122 L 9 122 L 8 150 L 0 146 L -8 150 Z" f={VANG_GIAY} w={3.5} />
    <circle cx={0} cy={100} r={6} fill="#3a2a22" stroke={VIEN} strokeWidth={3.5} />
  </g>
);

// ---------------------------------------------------------------- mặt nạ gỗ
// Gốc: cằm mặt nạ (hai tay nắm hai bên). Cao 134, mắt xếch, miệng cười toác, vạch đỏ.
const MatNaGo: React.FC = () => (
  <g>
    <Cn d="M -46 -112 Q -52 -60 -30 -22 Q -14 0 0 0 Q 14 0 30 -22 Q 52 -60 46 -112 Q 0 -138 -46 -112 Z" f="#8a5a34" />
    <Mang d="M -46 -112 Q -52 -60 -30 -22 L -22 -20 Q -40 -60 -36 -110 Z" />
    <path d="M -34 -96 Q -22 -108 -8 -100 M 34 -96 Q 22 -108 8 -100" stroke={DO} strokeWidth={5} fill="none" strokeLinecap="round" />
    <Cn d="M -34 -84 Q -20 -96 -6 -78 Q -20 -70 -34 -84 Z" f={DEN} w={4} />
    <Cn d="M 34 -84 Q 20 -96 6 -78 Q 20 -70 34 -84 Z" f={DEN} w={4} />
    <path d="M 0 -76 L -6 -52 L 6 -52 Z" fill={GO_TOI} stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
    <Cn d="M -28 -38 Q 0 -18 28 -38 Q 0 -30 -28 -38 Z" f={DEN} w={4} />
    {[-16, -6, 6, 16].map((x) => <path key={x} d={`M ${x} -32 L ${x} -24`} stroke={SU} strokeWidth={3} />)}
    <path d="M -44 -64 L -34 -60 M 44 -64 L 34 -60 M -40 -50 L -30 -48 M 40 -50 L 30 -48" stroke={DO} strokeWidth={4} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- bài vị
// Gốc: giữa đế (hai tay nâng). Bài vị sơn đen chữ vàng, đỉnh bo tròn có dải đỏ; cao 150.
const BaiVi: React.FC = () => (
  <g>
    <Cn d="M -40 0 L 40 0 L 40 -22 L -40 -22 Z" f={GO_TOI} />
    <Cn d="M -26 -22 L -26 -134 Q 0 -152 26 -134 L 26 -22 Z" f="#2a1c18" />
    <Cn d="M -26 -134 Q 0 -152 26 -134 L 26 -120 Q 0 -134 -26 -120 Z" f={DO} w={4} />
    <Mang d="M -26 -22 L -26 -134 L -18 -138 L -18 -22 Z" />
    <g stroke={VANG} strokeWidth={3.5} strokeLinecap="round" fill="none">
      <path d="M 0 -108 L 0 -40 M -8 -96 L 8 -96 M -8 -78 L 8 -78 M -6 -60 L 6 -60" />
      <path d="M -16 -100 L -16 -58 M 16 -100 L 16 -58" strokeWidth={2.6} />
    </g>
    <path d="M -40 -11 L 40 -11" stroke={VIEN} strokeWidth={2.4} opacity={0.4} />
  </g>
);

// ---------------------------------------------------------------- bát cơm cúng úp
// Gốc: giữa đáy đĩa. Bát úp ngược trên đĩa, đế bát chĩa lên, vài hạt cơm vãi quanh.
const BatComUp: React.FC = () => (
  <g>
    {/* bát dưới: bát sứ trắng viền xanh, đầy cơm */}
    <Cn d="M -22 0 L 22 0 L 20 -8 L -20 -8 Z" f={SU} w={4.5} />
    <Cn d="M -56 -52 Q -54 -10 -20 -8 L 20 -8 Q 54 -10 56 -52 Z" f={SU} />
    <Mang d="M -56 -52 Q -54 -10 -20 -8 L -12 -8 Q -42 -14 -44 -52 Z" />
    <path d="M -56 -42 L 56 -42" stroke="#3f6a9a" strokeWidth={4} fill="none" />
    <path d="M -55 -20 Q 0 -12 55 -20" stroke="#3f6a9a" strokeWidth={3} fill="none" opacity={0.7} />
    {/* cơm trắng phồng lên khỏi miệng bát */}
    <Cn d="M -52 -52 Q -50 -88 0 -92 Q 50 -88 52 -52 Z" f="#f7f5ee" />
    {[[-30, -62], [-14, -76], [6, -68], [24, -78], [34, -62], [-2, -58], [-38, -56]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={4} ry={1.8} fill="#cfc9b8" transform={`rotate(${i * 40} ${x} ${y})`} />)}
    {/* bát úp: miệng xuống, đáy có chân đế hướng lên, ôm lên phần cơm */}
    <Cn d="M -46 -84 Q -48 -132 -16 -142 L 16 -142 Q 48 -132 46 -84 Z" f={SU} />
    <Mang d="M -46 -84 Q -48 -132 -16 -142 L -8 -142 Q -34 -130 -32 -84 Z" />
    <path d="M -46 -98 L 46 -98" stroke="#3f6a9a" strokeWidth={4} fill="none" />
    <Cn d="M -16 -142 L 16 -142 L 13 -150 L -13 -150 Z" f={SU} w={4.5} />
    {/* đôi đũa gác ngang miệng bát dưới, chĩa ra trước */}
    <Que d="M -64 -26 L 70 -40" f={TRE} day={5} />
    <Que d="M -64 -16 L 70 -30" f={TRE_TOI} day={5} />
  </g>
);

// ---------------------------------------------------------------- nhúm gạo muối
// Gốc: giữa đáy. Hai nhúm trắng đặt trên lá chuối, vài hạt vãi.
const NhumGaoMuoi: React.FC = () => (
  <g>
    <Cn d="M -72 6 Q 0 28 72 6 L 56 -6 L -56 -6 Z" f="#4f8a5a" />
    <Cn d="M -52 -4 Q -42 -38 -16 -40 Q 6 -38 12 -4 Z" f="#f2efe6" />
    <Cn d="M 4 -4 Q 14 -26 34 -28 Q 52 -24 56 -4 Z" f="#e3dfd6" />
    <path d="M -50 -4 Q -40 -34 -16 -36" stroke="#fff" strokeWidth={2} fill="none" opacity={0.0} />
    {[[-34, -20], [-22, -26], [-10, -14], [-28, -8], [18, -12], [32, -16], [42, -8], [-4, -28]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.8} fill={VIEN} opacity={0.5} />)}
    {[[-62, 2], [62, 0], [-6, 14]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={4} ry={2.2} fill="#fff" stroke={VIEN} strokeWidth={1.8} />)}
    <path d="M -50 4 L 50 4" stroke={VIEN} strokeWidth={2.4} opacity={0.4} />
  </g>
);

// ---------------------------------------------------------------- thẻ tre khắc chú
// Gốc: giữa hai thẻ. Hai thẻ tre buộc dây đỏ, thẻ sau nghiêng, khắc nét chú nâu.
const TheTre: React.FC = () => {
  const The: React.FC<{khac?: boolean}> = ({khac}) => (
    <g>
      <Cn d="M -15 -82 L 15 -82 L 15 78 L 8 92 L -8 92 L -15 78 Z" f={TRE} />
      <Mang d="M -15 -82 L -8 -82 L -8 80 L -15 78 Z" />
      {khac ? (
        <g stroke={GO_TOI} strokeWidth={3} strokeLinecap="round" fill="none">
          <path d="M -6 -66 L 6 -66 M 0 -70 L 0 -46 M -6 -34 Q 6 -36 6 -24 Q 0 -16 -6 -22 M -6 0 L 6 0 M 0 -4 L 0 24 M -6 40 L 6 44 M -6 54 L 6 58" />
        </g>
      ) : null}
    </g>
  );
  return (
    <g>
      <g transform="rotate(9 0 0)"><The /></g>
      <g transform="rotate(-3 0 0)"><The khac /></g>
      <path d="M -17 -66 L 17 -66" stroke={DO} strokeWidth={5} strokeLinecap="round" />
      <path d="M 0 -66 q 10 8 6 22" stroke={DO} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- bàn tay khô (cách điệu)
// Gốc: cổ tay. Bàn tay nâu sậm gầy guộc, năm ngón quắp, móng nhọn; cổ tay quấn vải trắng. Cao tới y = -132.
const BanTayKho: React.FC = () => {
  const da = '#a8896a';
  const Ngon: React.FC<{d: string; mong: [number, number]}> = ({d, mong}) => (
    <g>
      <Que d={d} f={da} day={9} />
      <Cn d={`M ${mong[0] - 3} ${mong[1]} L ${mong[0] + 3} ${mong[1]} L ${mong[0] + 1} ${mong[1] - 10} Z`} f={XUONG} w={2.5} />
    </g>
  );
  return (
    <g>
      <Ngon d="M -24 -46 L -30 -88 L -24 -114" mong={[-24, -114]} />
      <Ngon d="M -9 -50 L -10 -98 L -4 -128" mong={[-4, -128]} />
      <Ngon d="M 7 -50 L 10 -94 L 16 -120" mong={[16, -120]} />
      <Ngon d="M 21 -46 L 30 -82 L 38 -100" mong={[38, -100]} />
      <Que d="M 26 -22 L 46 -36 L 56 -26" f={da} day={10} />
      <Cn d="M -28 2 L 28 2 L 30 -48 Q 0 -58 -30 -48 Z" f={da} />
      <Mang d="M -28 2 L -30 -48 L -18 -50 L -16 0 Z" />
      <path d="M -14 -44 L -14 -34 M 0 -46 L 0 -36 M 14 -44 L 14 -34" stroke={VIEN} strokeWidth={2.4} opacity={0.6} />
      <Cn d="M -24 0 L 24 0 L 26 24 L -26 24 Z" f="#d8cfb8" w={4.5} />
      <path d="M -22 8 L 22 4 M -22 16 L 22 12" stroke={VIEN} strokeWidth={2.4} opacity={0.5} />
    </g>
  );
};

// ---------------------------------------------------------------- con rối gỗ
// Gốc: thanh điều khiển (tay cầm). Bốn dây rủ xuống con rối gỗ mắt trắng nụ cười hẹp, chân tới y = 218.
const ConRoiGo: React.FC = () => {
  const go = '#c9a06a';
  return (
    <g>
      <path d="M -26 0 L -12 98 M -26 0 L -34 140 M 26 0 L 12 98 M 26 0 L 34 140" stroke={VIEN} strokeWidth={2.2} />
      <Que d="M -8 144 L -10 190 L -12 214" f={go} day={9} />
      <Que d="M 8 144 L 12 188 L 14 214" f={go} day={9} />
      <Que d="M -16 116 L -34 140 L -36 160" f={go} day={8} />
      <Que d="M 16 116 L 34 140 L 36 160" f={go} day={8} />
      <Cn d="M -18 112 L 18 112 L 14 150 L -14 150 Z" f="#7f1b1f" />
      <Eli cx={0} cy={92} rx={19} ry={21} f={go} />
      <Eli cx={-7} cy={90} rx={4.5} ry={5.5} f="#f6f6f2" w={2.5} />
      <Eli cx={7} cy={90} rx={4.5} ry={5.5} f="#f6f6f2" w={2.5} />
      <path d="M -9 102 Q 0 108 9 102" stroke={VIEN} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <circle cx={-12} cy={98} r={3} fill={DO} opacity={0.7} />
      <circle cx={12} cy={98} r={3} fill={DO} opacity={0.7} />
      {[[-16, 116], [16, 116], [-34, 140], [34, 140], [-8, 146], [8, 146]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill={GO_TOI} stroke={VIEN} strokeWidth={2.4} />)}
      <Que d="M -30 0 L 30 0" f={GO} day={8} />
      <Que d="M 0 0 L 0 -16" f={GO} day={6} />
    </g>
  );
};

// ---------------------------------------------------------------- vòng tay xương
// Gốc: tâm vòng (nhìn nghiêng). Chuỗi đốt xương xâu chỉ đen, một hạt đỏ.
const VongTayXuong: React.FC = () => {
  const n = 11;
  return (
    <g>
      <ellipse cx={0} cy={0} rx={52} ry={40} fill="none" stroke={VIEN} strokeWidth={5} />
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.3;
        const x = Math.cos(a) * 52, y = Math.sin(a) * 40;
        const rot = (Math.atan2(Math.cos(a) * 40, -Math.sin(a) * 52) * 180) / Math.PI;
        const dac = i === 3;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
            {dac ? <circle cx={0} cy={0} r={11} fill={DO} stroke={VIEN} strokeWidth={4} /> : <Eli cx={0} cy={0} rx={15} ry={9} f={XUONG} w={4.5} />}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- hũ tro cốt nhỏ
// Gốc: giữa hũ. Hũ sứ trắng có nắp, dán nhãn trắng ở giữa, hai vòng đỏ. Cao 134.
export const HuTroCot: React.FC = () => (
  <g>
    <Cn d="M -34 48 L 34 48 L 36 58 L -36 58 Z" f="#c9c3b4" w={4.5} />
    <Cn d="M -30 -44 Q -52 0 -34 48 L 34 48 Q 52 0 30 -44 Z" f="#dcd6c6" />
    <Mang d="M -30 -44 Q -52 0 -34 48 L -24 48 Q -40 0 -22 -44 Z" />
    <Cn d="M -26 -44 Q 0 -80 26 -44 Z" f="#c9c3b4" />
    <Eli cx={0} cy={-76} rx={7} ry={5} f="#c9c3b4" w={4} />
    <path d="M -38 -24 Q 0 -14 38 -24 M -40 30 Q 0 40 40 30" stroke={DO} strokeWidth={4} fill="none" />
    <Cn d="M -16 -10 L 16 -10 L 16 24 L -16 24 Z" f="#f1f1ee" w={3.5} />
    <path d="M -9 -2 L 9 -2 M -9 6 L 9 6 M -9 14 L 3 14" stroke={DEN} strokeWidth={2.4} strokeLinecap="round" />
  </g>
);

export const DO_MA_QUY = {
  dauLau: {C: () => <DauLau />, nhan: 'đầu lâu', khung: [-50, 50, -68, 56], nhom: 'ma-quy'},
  khucXuong: {C: () => <KhucXuong />, nhan: 'khúc xương', khung: [-32, 32, -106, 106], nhom: 'ma-quy'},
  namToc: {C: () => <NamToc />, nhan: 'nắm tóc rối', khung: [-42, 46, -6, 168], nhom: 'ma-quy'},
  bupBeMa: {C: () => <BupBeMa />, nhan: 'búp bê ma mắt trắng', khung: [-56, 56, -112, 76], nhom: 'ma-quy'},
  buaMau: {C: () => <BuaMau />, nhan: 'bùa viết máu', khung: [-30, 30, -136, 4], nhom: 'ma-quy'},
  nenDen: {C: () => <NenDen />, nhan: 'nến đen', khung: [-20, 20, -104, 48], nhom: 'ma-quy'},
  daoGam: {C: () => <DaoGam />, nhan: 'dao găm nghi lễ', khung: [-30, 30, -184, 76], nhom: 'ma-quy'},
  hinhNhanRom: {C: () => <HinhNhanRom />, nhan: 'hình nhân rơm cắm kim', khung: [-60, 60, -82, 92], nhom: 'ma-quy'},
  huNgai: {C: () => <HuNgai />, nhan: 'hũ ngải bịt vải đỏ', khung: [-66, 66, -66, 64], nhom: 'ma-quy'},
  kimCham: {C: () => <KimCham />, nhan: 'kim châm chỉ đỏ', khung: [-18, 50, -100, 116], nhom: 'ma-quy'},
  trungBua: {C: () => <TrungBua />, nhan: 'quả trứng vẽ bùa', khung: [-40, 40, -51, 51], nhom: 'ma-quy'},
  xichTroiHon: {C: () => <XichTroiHon />, nhan: 'xích trói hồn', khung: [-42, 42, -12, 194], nhom: 'ma-quy'},
  guongDongNut: {C: () => <GuongDongNut />, nhan: 'gương đồng nứt', khung: [-62, 62, -124, 64], nhom: 'ma-quy'},
  batNuocToc: {C: () => <BatNuocToc />, nhan: 'bát nước có tóc', khung: [-62, 68, -70, 6], nhom: 'ma-quy'},
  giayVangChay: {C: () => <GiayVangChay />, nhan: 'giấy vàng cháy dở', khung: [-38, 40, -64, 104], nhom: 'ma-quy'},
  chuongNhacMa: {C: () => <ChuongNhacMa />, nhan: 'chuông nhạc ma', khung: [-46, 46, -44, 154], nhom: 'ma-quy'},
  matNaGo: {C: () => <MatNaGo />, nhan: 'mặt nạ gỗ', khung: [-52, 52, -140, 4], nhom: 'ma-quy'},
  baiVi: {C: () => <BaiVi />, nhan: 'bài vị', khung: [-42, 42, -154, 2], nhom: 'ma-quy'},
  batComUp: {C: () => <BatComUp />, nhan: 'bát cơm cúng úp', khung: [-70, 74, -156, 4], nhom: 'ma-quy'},
  nhumGaoMuoi: {C: () => <NhumGaoMuoi />, nhan: 'nhúm gạo muối', khung: [-74, 74, -44, 18], nhom: 'ma-quy'},
  theTre: {C: () => <TheTre />, nhan: 'thẻ tre khắc chú', khung: [-40, 40, -92, 100], nhom: 'ma-quy'},
  banTayKho: {C: () => <BanTayKho />, nhan: 'bàn tay khô', khung: [-48, 60, -134, 28], nhom: 'ma-quy'},
  conRoiGo: {C: () => <ConRoiGo />, nhan: 'con rối gỗ', khung: [-44, 44, -18, 220], nhom: 'ma-quy'},
  vongTayXuong: {C: () => <VongTayXuong />, nhan: 'vòng tay xương', khung: [-68, 68, -52, 52], nhom: 'ma-quy'},
  huTroCot: {C: () => <HuTroCot />, nhan: 'hũ tro cốt nhỏ', khung: [-54, 54, -84, 60], nhom: 'ma-quy'},
} satisfies Record<string, MonDo>;
