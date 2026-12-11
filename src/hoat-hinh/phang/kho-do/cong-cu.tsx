// Đạo cụ cầm tay lô 2: công cụ, nông cụ, dây xích khóa (2026-12-12). Quy ước như thay-anh.tsx (gốc ở điểm cầm, cỡ người lớn s = 1, viền VIEN dày 5). Không import '../dao-cu'.
import React from 'react';
import {Cn, Mang, Eli, Vong, Que, VIEN, GO, GO_TOI, KIM, DO, DO_TOI, VANG, TRE, TRE_TOI, DONG, DONG_TOI} from './thay-anh';
import type {MonDo} from './kieu';

const SAT = '#8a919b';
const SAT_TOI = '#5d636c';
const GIA = '#a9693f'; // gỉ sắt

// ---------------------------------------------------------------- cuốc
// Gốc: giữa cán. Cán chĩa lên y = -170, lưỡi cuốc bản rộng chìa sang phải, đuôi cán y = 70.
const Cuoc: React.FC = () => (
  <g>
    <Que d="M 0 74 L 0 -146" f={GO} day={12} />
    {/* bản lưỡi: tấm sắt rộng gắn gần vuông góc với cán, chĩa ra trước và hơi chúc xuống, mép sắc ở dưới */}
    <Cn d="M 14 -168 L 46 -178 L 96 -108 L 80 -86 L 50 -116 Z" f={SAT} />
    <Mang d="M 14 -168 L 46 -178 L 96 -108 L 74 -122 Z" />
    <path d="M 80 -86 L 96 -108" stroke="#d6dae0" strokeWidth={3.5} opacity={0.8} />
    {/* ống tra cán: cổ sắt ôm đầu cán, nối vào bản lưỡi */}
    <Cn d="M -12 -176 L 16 -184 L 40 -160 L 22 -136 L -12 -136 Z" f={SAT_TOI} w={4.5} />
    <path d="M -10 -152 L 22 -152" stroke={VIEN} strokeWidth={2.5} opacity={0.4} />
  </g>
);

// ---------------------------------------------------------------- xẻng
// Gốc: giữa cán. Tay nắm chữ D ở y = -130, lá xẻng xuống tới y = 164.
const Xeng: React.FC = () => (
  <g>
    <Que d="M 0 -122 L 0 60" f={GO} day={11} />
    <Que d="M -22 -130 L 22 -130" f={GO_TOI} day={10} />
    <Cn d="M -9 50 L 9 50 L 13 80 L -13 80 Z" f={SAT_TOI} w={4.5} />
    <Cn d="M -32 76 Q -36 126 0 166 Q 36 126 32 76 Z" f={SAT} />
    <Mang d="M -32 76 Q -36 126 0 166 L -2 112 Z" />
    <path d="M 0 84 L 0 150" stroke={VIEN} strokeWidth={3} opacity={0.4} />
  </g>
);

// ---------------------------------------------------------------- liềm
// Gốc: giữa cán ngắn. Lưỡi cong hình trăng khuyết vươn lên rồi quặp sang phải tới y = -160.
const Liem: React.FC = () => (
  <g>
    <Cn d="M -3 -34 Q -12 -130 56 -164 Q 8 -122 20 -34 Z" f={SAT} />
    <Mang d="M -3 -34 Q -12 -130 56 -164 L 40 -140 Q 4 -112 4 -34 Z" />
    <Que d="M 0 52 L 0 -26" f={GO} day={13} />
    <Cn d="M -8 -40 L 8 -40 L 8 -24 L -8 -24 Z" f={SAT_TOI} w={4} />
  </g>
);

// ---------------------------------------------------------------- dao rựa
// Gốc: giữa cán. Lưỡi bản to, sống thẳng bên trái, mũi vát, cao tới y = -186.
const DaoRua: React.FC = () => (
  <g>
    <Cn d="M -10 -14 L -10 -170 L 8 -190 Q 34 -150 30 -96 L 18 -14 Z" f={KIM} />
    <Mang d="M -10 -14 L -10 -170 L -2 -180 L -2 -14 Z" sang={false} />
    <path d="M 6 -150 L 24 -100 L 16 -30" stroke={VIEN} strokeWidth={3} fill="none" opacity={0.35} />
    <Cn d="M -13 -18 L 22 -18 L 22 -8 L -13 -8 Z" f={DONG_TOI} w={4} />
    <Cn d="M -9 -8 Q -12 24 -9 58 L 9 58 Q 12 24 9 -8 Z" f={GO_TOI} />
    <circle cx={0} cy={6} r={2.6} fill={KIM} />
    <circle cx={0} cy={38} r={2.6} fill={KIM} />
  </g>
);

// ---------------------------------------------------------------- búa sắt
// Gốc: giữa cán. Đầu búa ngang ở y -150..-116.
const BuaSat: React.FC = () => (
  <g>
    <Que d="M 0 64 L 0 -120" f={GO} day={12} />
    <Cn d="M -36 -150 L 40 -150 L 40 -114 L -36 -114 Z" f={SAT} />
    <Cn d="M -36 -150 L -24 -150 L -24 -114 L -36 -114 Z" f={SAT_TOI} w={4} />
    <Cn d="M 28 -150 L 40 -150 L 40 -114 L 28 -114 Z" f={SAT_TOI} w={4} />
    <Mang d="M -24 -150 L 28 -150 L 28 -140 L -24 -140 Z" />
  </g>
);

// ---------------------------------------------------------------- cưa tay
// Gốc: tay nắm (trong lỗ cán). Lưỡi cưa răng bên phải chĩa lên tới y = -176.
const CuaTay: React.FC = () => {
  const rang = Array.from({length: 11}, (_, i) => {
    const y = -170 + i * 13.5;
    const x = 4 + (i * 10) / 11 + 0;
    return `L ${x + 6} ${y + 5} L ${x + 1} ${y + 13.5}`;
  }).join(' ');
  return (
    <g>
      <Cn d={`M -10 -22 L -3 -176 L 3 -174 ${rang} L 14 -22 Z`} f={KIM} />
      <Mang d="M -10 -22 L -3 -176 L 2 -174 L 0 -22 Z" />
      <path d="M -2 -150 L -6 -40" stroke={VIEN} strokeWidth={2.5} opacity={0.3} />
      <path d="M -18 -24 Q -34 14 -26 56 L 26 56 Q 34 14 18 -24 Z M 0 6 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0 Z" fillRule="evenodd" fill={GO} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

// ---------------------------------------------------------------- cuộn dây thừng
// Gốc: giữa cuộn (nhìn thẳng vào mặt cuộn). Cuộn rộng 112, đầu dây thả xuống dưới.
const CuonDay: React.FC = () => {
  const day = '#c2a26a';
  return (
    <g>
      <Que d="M 28 46 Q 36 78 24 104 Q 30 112 36 108" f={day} day={11} />
      <Vong cx={0} cy={0} rx={54} ry={54} day={24} f={day} />
      {Array.from({length: 16}, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const x1 = Math.cos(a) * 31, y1 = Math.sin(a) * 31;
        const x2 = Math.cos(a + 0.3) * 51, y2 = Math.sin(a + 0.3) * 51;
        return <path key={i} d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke={VIEN} strokeWidth={2.4} opacity={0.5} />;
      })}
      <Mang d="M -54 0 A 54 54 0 0 1 0 -54 L 0 -40 A 40 40 0 0 0 -40 0 Z" />
    </g>
  );
};

// ---------------------------------------------------------------- xích sắt
// Gốc: giữa mắt xích trên cùng (hai ngón móc vào). Xích rủ thẳng xuống tới y = 200.
const XichSat: React.FC = () => (
  <g>
    {Array.from({length: 7}, (_, k) =>
      k % 2 === 0
        ? <Vong key={k} cx={0} cy={k * 32} rx={14} ry={23} day={8} f={SAT} />
        : <Eli key={k} cx={0} cy={k * 32} rx={7} ry={22} f={SAT_TOI} w={4.5} />,
    )}
  </g>
);

// ---------------------------------------------------------------- ổ khóa cổ
// Gốc: giữa thân khóa. Thân đồng rộng 72, quai khóa cong lên tới y = -88.
const OKhoaCo: React.FC = () => (
  <g>
    <Que d="M -22 -24 L -22 -56 Q -22 -82 0 -82 Q 22 -82 22 -56 L 22 -24" f={KIM} day={10} />
    <Cn d="M -38 -24 Q -38 -30 -30 -30 L 30 -30 Q 38 -30 38 -24 L 38 38 Q 38 46 30 46 L -30 46 Q -38 46 -38 38 Z" f={DONG} />
    <Mang d="M -38 -24 Q -38 -30 -30 -30 L -20 -30 L -26 46 L -30 46 Q -38 46 -38 38 Z" />
    <rect x={-27} y={-19} width={54} height={55} rx={4} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
    <circle cx={0} cy={4} r={7} fill="#1b1414" />
    <path d="M -4 8 L 4 8 L 6 22 L -6 22 Z" fill="#1b1414" />
    {[[-31, -23], [31, -23], [-31, 40], [31, 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.5} fill={DONG_TOI} />)}
  </g>
);

// ---------------------------------------------------------------- ổ khóa có chìa
// Gốc: giữa thân khóa. Chìa cắm ở đáy, đầu chìa tròn rủ xuống tới y = 118.
const OKhoaChia: React.FC = () => (
  <g>
    <Que d="M 0 44 L 0 86" f={DONG} day={7} />
    <path d="M 4 70 L 14 70 M 4 80 L 12 80" stroke={VIEN} strokeWidth={4} strokeLinecap="round" />
    <Vong cx={0} cy={100} rx={18} ry={17} day={7} f={DONG} />
    <Que d="M -20 -22 L -20 -52 Q -20 -78 0 -78 Q 20 -78 20 -52 L 20 -22" f={KIM} day={10} />
    <Cn d="M -36 -22 Q -36 -28 -30 -28 L 30 -28 Q 36 -28 36 -22 L 36 38 Q 36 46 28 46 L -28 46 Q -36 46 -36 38 Z" f="#6a7078" />
    <Mang d="M -36 -22 Q -36 -28 -30 -28 L -22 -28 L -26 46 L -28 46 Q -36 46 -36 38 Z" />
    <path d="M -24 -4 L 24 -4 M -24 18 L 24 18" stroke={VIEN} strokeWidth={3} opacity={0.45} />
    <circle cx={0} cy={44} r={5.5} fill={DONG_TOI} stroke={VIEN} strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- xô tôn
// Gốc: đỉnh quai xách. Thùng kẽm rộng 104 treo dưới, đáy tới y = 164.
const XoTon: React.FC = () => (
  <g>
    <Que d="M -46 54 Q -46 0 0 0 Q 46 0 46 54" f={SAT_TOI} day={4.5} />
    <Cn d="M -54 52 L -44 152 Q 0 166 44 152 L 54 52 Z" f="#9aa3ac" />
    <Mang d="M -54 52 L -44 152 L -34 154 L -40 52 Z" />
    <path d="M -50 90 Q 0 102 50 90 M -47 124 Q 0 136 47 124" stroke={VIEN} strokeWidth={3.5} fill="none" opacity={0.5} />
    <Eli cx={0} cy={52} rx={54} ry={11} f={SAT_TOI} />
    <ellipse cx={0} cy={53} rx={46} ry={7} fill="#2c3036" />
    {[-52, 52].map((x) => <circle key={x} cx={x} cy={54} r={4.5} fill={SAT_TOI} stroke={VIEN} strokeWidth={3} />)}
  </g>
);

// ---------------------------------------------------------------- gậy tre
// Gốc: giữa gậy. Dài 254, ba mắt tre.
const GayTre: React.FC = () => (
  <g>
    <Cn d="M -6 -182 L 6 -182 L 8 72 L -8 72 Z" f={TRE} />
    <Mang d="M -6 -182 L -2 -182 L -3 72 L -8 72 Z" />
    {[-130, -50, 34].map((y) => <Cn key={y} d={`M -9 ${y - 4} L 9 ${y - 4} L 10 ${y + 5} L -10 ${y + 5} Z`} f={TRE_TOI} w={3.5} />)}
  </g>
);

// ---------------------------------------------------------------- cần câu
// Gốc: giữa cán cần (chỗ nắm bọc nút chai). Cần nghiêng lên phải tới y = -270; dây thả có phao và lưỡi câu.
const CanCau: React.FC = () => (
  <g>
    <path d="M 78 -266 Q 90 -190 88 -122" stroke={VIEN} strokeWidth={2.6} fill="none" />
    <path d="M 88 -100 L 88 -76 Q 96 -62 84 -58 Q 76 -62 80 -70" stroke={VIEN} strokeWidth={3} fill="none" strokeLinecap="round" />
    <Eli cx={88} cy={-112} rx={7} ry={13} f="#e8e0cc" w={3.5} />
    <path d="M 88 -125 Q 82 -112 88 -100 Q 94 -112 88 -125 Z" fill={DO} />
    <Que d="M 32 -126 Q 56 -200 78 -266" f={GO} day={5} />
    <Que d="M -6 60 Q 10 -50 32 -126" f={GO_TOI} day={11} />
    <Que d="M -6 60 Q -2 36 4 12" f="#d8c08a" day={16} />
    <circle cx={18} cy={30} r={11} fill={SAT} stroke={VIEN} strokeWidth={4} />
    <circle cx={18} cy={30} r={3.5} fill={SAT_TOI} />
  </g>
);

// ---------------------------------------------------------------- lưới quăng
// Gốc: dây thừng nắm trong tay. Lưới xòe hình chuông treo dưới, chì ở mép tới y = 120.
const LuoiQuang: React.FC = () => (
  <g>
    <Que d="M 0 -26 Q -14 -10 0 0 Q 14 -10 0 -26" f="#c2a26a" day={5} />
    <Cn d="M 0 0 Q -60 20 -104 102 Q 0 126 104 102 Q 60 20 0 0 Z" f="#8fa08a" />
    <Mang d="M 0 0 Q -60 20 -104 102 L -70 106 Q -30 40 0 0 Z" />
    <g fill="none" stroke={VIEN} strokeWidth={2.4} opacity={0.5}>
      {[-96, -72, -48, -24, 0, 24, 48, 72, 96].map((x) => <path key={x} d={`M 0 0 L ${x * 1.04} ${106 + Math.abs(x) * 0.02}`} />)}
      <path d="M -56 35 Q 0 48 56 35 M -68 50 Q 0 63 68 50 M -80 64 Q 0 78 80 64 M -88 76 Q 0 90 88 76 M -96 90 Q 0 104 96 90" />
    </g>
    {[-100, -76, -50, -25, 0, 25, 50, 76, 100].map((x) => (
      <circle key={x} cx={x} cy={102 + (1 - Math.pow(x / 100, 2)) * 18} r={6} fill={SAT_TOI} stroke={VIEN} strokeWidth={3} />
    ))}
  </g>
);

// ---------------------------------------------------------------- giỏ cá
// Gốc: giữa quai xách. Giỏ tre đan treo dưới, nắp có đuôi cá ló ra, đáy tới y = 156.
const GioCa: React.FC = () => (
  <g>
    <Que d="M -32 44 Q -32 0 0 0 Q 32 0 32 44" f={TRE_TOI} day={5} />
    <Cn d="M -52 42 Q -66 100 -32 142 Q 0 156 32 142 Q 66 100 52 42 Z" f={TRE} />
    <Mang d="M -52 42 Q -66 100 -32 142 L -22 144 Q -50 100 -42 46 Z" />
    <g stroke={VIEN} strokeWidth={2.4} opacity={0.45} fill="none">
      {[66, 86, 106, 126].map((y, i) => <path key={y} d={`M ${-46 + i * 3} ${y} Q 0 ${y + 10} ${46 - i * 3} ${y}`} />)}
      {[-30, -10, 10, 30].map((x) => <path key={x} d={`M ${x} 56 Q ${x * 1.1} 100 ${x * 0.8} 148`} />)}
    </g>
    <Cn d="M 12 40 L 30 12 L 46 -6 L 42 22 L 54 32 Z" f="#b8c4cc" w={4.5} />
    <Eli cx={0} cy={42} rx={52} ry={11} f={TRE_TOI} />
  </g>
);

// ---------------------------------------------------------------- đòn gánh có quang
// Gốc: giữa đòn gánh (chỗ đặt vai). Hai thúng treo dây dài tới y = 150; bên trái đựng rau.
const DonGanh: React.FC = () => {
  const Thung: React.FC<{x: number; rau?: boolean}> = ({x, rau}) => (
    <g>
      <path d={`M ${x} 8 L ${x - 42} 96 M ${x} 8 L ${x + 42} 96`} stroke={VIEN} strokeWidth={3.5} />
      {rau ? <path d={`M ${x - 30} 96 Q ${x - 36} 72 ${x - 12} 66 Q ${x - 6} 52 ${x + 10} 62 Q ${x + 34} 62 ${x + 30} 96 Z`} fill="#58975c" stroke={VIEN} strokeWidth={4} strokeLinejoin="round" /> : null}
      <Cn d={`M ${x - 48} 98 Q ${x - 46} 142 ${x} 148 Q ${x + 46} 142 ${x + 48} 98 Z`} f={TRE} />
      <Eli cx={x} cy={98} rx={48} ry={10} f={TRE_TOI} />
    </g>
  );
  return (
    <g>
      <Thung x={-124} rau />
      <Thung x={124} />
      <Que d="M -160 14 Q 0 -14 160 14" f={GO} day={11} />
    </g>
  );
};

// ---------------------------------------------------------------- bừa nhỏ (cào sắt cán dài)
// Gốc: giữa cán. Thanh ngang răng sắt ở y = 40, răng chĩa xuống tới y = 96.
const BuaRang: React.FC = () => (
  <g>
    <Que d="M -40 38 L 0 -8 L 40 38" f={GO_TOI} day={5} />
    <Que d="M 0 40 L 0 -172" f={GO} day={11} />
    <Que d="M -66 42 L 66 42" f={GO_TOI} day={13} />
    {[-54, -33, -11, 11, 33, 54].map((x) => <Cn key={x} d={`M ${x - 5} 50 L ${x + 5} 50 L ${x} 98 Z`} f={SAT} w={4} />)}
  </g>
);

// ---------------------------------------------------------------- đèn pin đội đầu
// Gốc: tâm đèn. Dây thun vòng ra dưới tới y = 142. `bat`: bật sáng, quầng sáng quanh đèn.
const DenDoiDau: React.FC<{bat?: boolean}> = ({bat = false}) => (
  <g>
    <Vong cx={0} cy={72} rx={56} ry={72} day={10} f="#2a2c34" />
    {bat ? <circle cx={0} cy={0} r={52} fill="#fff6c8" opacity={0.18} /> : null}
    <Cn d="M -32 -18 Q -32 -28 -22 -28 L 22 -28 Q 32 -28 32 -18 L 32 18 Q 32 28 22 28 L -22 28 Q -32 28 -32 18 Z" f="#363a42" />
    <Mang d="M -32 -18 Q -32 -28 -22 -28 L -12 -28 L -12 28 L -22 28 Q -32 28 -32 18 Z" />
    <circle cx={0} cy={0} r={17} fill="#232830" stroke={VIEN} strokeWidth={4} />
    <circle cx={0} cy={0} r={11} fill={bat ? '#fff3b0' : '#7f8a96'} />
    <rect x={-8} y={-27} width={16} height={7} fill={DO_TOI} />
  </g>
);

// ---------------------------------------------------------------- can xăng
// Gốc: giữa quai xách. Thân đỏ rộng 100 treo dưới, miệng đổ có nắp vàng bên phải.
const CanXang: React.FC = () => (
  <g>
    <path d="M -22 20 L -22 -6 Q -22 -14 -14 -14 L 14 -14 Q 22 -14 22 -6 L 22 20 L 12 20 L 12 -2 L -12 -2 L -12 20 Z" fill={DO_TOI} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
    <Cn d="M 28 8 L 46 8 L 46 20 L 28 20 Z" f={VANG} w={4} />
    <Cn d="M -50 24 Q -50 18 -44 18 L 44 18 Q 50 18 50 24 L 50 134 Q 50 140 44 140 L -44 140 Q -50 140 -50 134 Z" f={DO} />
    <Mang d="M -50 24 Q -50 18 -44 18 L -34 18 L -34 140 L -44 140 Q -50 140 -50 134 Z" />
    <rect x={-36} y={40} width={72} height={80} rx={5} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
    <path d="M -36 40 L 36 120 M 36 40 L -36 120" stroke={VIEN} strokeWidth={3} opacity={0.4} />
  </g>
);

// ---------------------------------------------------------------- mũ bảo hiểm (cầm trên tay)
// Gốc: giữa vành dưới mũ (tay đỡ từ dưới). Mũ nhìn nghiêng, lưỡi trai chìa sang phải, cao tới y = -88.
const MuBaoHiem: React.FC = () => (
  <g>
    <Que d="M -60 4 Q -56 36 -46 62" f="#2a2a30" day={5} />
    <Cn d="M 46 -4 Q 86 -6 96 6 L 46 10 Z" f="#e8a82c" w={4.5} />
    <Cn d="M -66 8 Q -68 -80 0 -88 Q 66 -80 66 8 Z" f={VANG} />
    <Mang d="M 66 8 Q 66 -80 0 -88 Q 40 -70 38 8 Z" sang={false} />
    <Cn d="M -9 -86 L 9 -86 L 11 6 L -11 6 Z" f="#f0c64e" w={4} />
    <Cn d="M -70 2 L 66 2 L 66 12 L -70 12 Z" f="#c98a1e" w={4} />
    <circle cx={-46} cy={64} r={6} fill={SAT} stroke={VIEN} strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- tua vít
// Gốc: giữa cán. Cán cam có gân, thân thép chĩa lên tới y = -144.
const TuaVit: React.FC = () => (
  <g>
    <Que d="M 0 -22 L 0 -128" f={KIM} day={6} />
    <Cn d="M -5 -130 L 5 -130 L 3 -146 L -3 -146 Z" f={KIM} w={3.5} />
    <Cn d="M -9 -36 L 9 -36 L 9 -20 L -9 -20 Z" f={SAT_TOI} w={4} />
    <Cn d="M -13 56 Q -17 18 -12 -20 L 12 -20 Q 17 18 13 56 Q 0 62 -13 56 Z" f="#e0702a" />
    <Mang d="M -13 56 Q -17 18 -12 -20 L -5 -20 Q -9 18 -6 58 Z" />
    {[-8, 6, 20, 34].map((y) => <path key={y} d={`M -13 ${y} L 13 ${y}`} stroke={VIEN} strokeWidth={3} opacity={0.5} />)}
  </g>
);

// ---------------------------------------------------------------- kìm sắt
// Gốc: chỗ tay bóp hai cán. Khớp bản lề ở y = -66, mỏ kìm chĩa lên tới y = -162, cán bọc nhựa đỏ xuống y = 40.
const KimSat: React.FC = () => (
  <g transform="translate(0 -60)">
    <Que d="M -6 -6 L -36 100" f={SAT_TOI} day={11} />
    <Que d="M 6 -6 L 36 100" f={SAT_TOI} day={11} />
    <Que d="M -21 46 L -36 100" f={DO} day={15} />
    <Que d="M 21 46 L 36 100" f={DO} day={15} />
    <Cn d="M -16 -4 L 16 -4 L 10 -100 L -10 -100 Z" f={SAT} />
    <path d="M 0 -96 L 0 -10" stroke={VIEN} strokeWidth={3} />
    <Mang d="M -16 -4 L -10 -4 L -6 -100 L -10 -100 Z" />
    <circle cx={0} cy={-2} r={9} fill={SAT_TOI} stroke={VIEN} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- đinh sắt gỉ
// Gốc: giữa thân đinh (hai ngón kẹp). Đinh dài, hơi cong, mũ tròn ở trên, mũi nhọn quặp phải.
const DinhSat: React.FC = () => (
  <g>
    <Que d="M 0 -56 L 0 16 Q 2 46 22 64" f={GIA} day={7} />
    <Eli cx={0} cy={-62} rx={15} ry={6.5} f={GIA} w={4.5} />
    <path d="M -2 -52 L -2 10" stroke="#fff" strokeWidth={2.4} opacity={0.18} />
  </g>
);

// ---------------------------------------------------------------- bình tưới
// Gốc: đỉnh quai xách. Thân kẽm xanh rộng 80 treo dưới, vòi dài chếch lên phải có đầu sen.
const BinhTuoi: React.FC = () => (
  <g>
    <Que d="M 40 110 L 106 66" f="#4f8a6a" day={13} />
    <g transform="rotate(-34 112 62)">
      <Eli cx={112} cy={62} rx={8} ry={22} f="#4f8a6a" w={4.5} />
      <circle cx={112} cy={52} r={1.8} fill={VIEN} />
      <circle cx={112} cy={62} r={1.8} fill={VIEN} />
      <circle cx={112} cy={72} r={1.8} fill={VIEN} />
    </g>
    <Que d="M -36 46 Q 0 -30 36 46" f="#3f6f56" day={7} />
    <Cn d="M -42 46 L -38 134 Q 0 146 38 134 L 42 46 Z" f="#5f9a7a" />
    <Mang d="M -42 46 L -38 134 L -28 136 L -32 46 Z" />
    <Eli cx={0} cy={46} rx={42} ry={9} f="#3f6f56" />
    <ellipse cx={0} cy={47} rx={34} ry={5.5} fill="#1c2a24" />
    <path d="M -40 88 Q 0 98 40 88" stroke={VIEN} strokeWidth={3} fill="none" opacity={0.45} />
  </g>
);

// ---------------------------------------------------------------- chổi rơm
// Gốc: giữa cán. Cán chĩa lên y = -176, bó rơm xòe ở dưới, đáy tới y = 154.
const ChoiRom: React.FC = () => (
  <g>
    <Que d="M 0 44 L 0 -170" f={GO} day={10} />
    <Cn d="M -14 36 L 14 36 Q 50 100 46 148 L 36 140 L 28 152 L 16 142 L 6 152 L -6 142 L -18 152 L -28 142 L -38 152 L -46 146 Q -50 100 -14 36 Z" f="#d6b45e" />
    <Mang d="M -14 36 Q -50 100 -46 146 L -34 148 Q -34 90 -8 40 Z" />
    <path d="M 0 56 L -10 140 M 8 56 L 8 140 M 16 54 L 28 138 M -12 54 L -26 134" stroke={VIEN} strokeWidth={2.4} opacity={0.4} />
    <Cn d="M -17 38 L 17 38 L 19 58 L -19 58 Z" f={DO_TOI} w={4} />
  </g>
);

export const DO_CONG_CU = {
  cuoc: {C: () => <Cuoc />, nhan: 'cuốc', khung: [-16, 104, -190, 74], nhom: 'cong-cu'},
  xeng: {C: () => <Xeng />, nhan: 'xẻng', khung: [-34, 34, -142, 168], nhom: 'cong-cu'},
  liem: {C: () => <Liem />, nhan: 'liềm', khung: [-14, 62, -168, 56], nhom: 'cong-cu'},
  daoRua: {C: () => <DaoRua />, nhan: 'dao rựa', khung: [-14, 34, -194, 62], nhom: 'cong-cu'},
  buaSat: {C: () => <BuaSat />, nhan: 'búa sắt', khung: [-40, 44, -154, 68], nhom: 'cong-cu'},
  cuaTay: {C: () => <CuaTay />, nhan: 'cưa tay', khung: [-34, 36, -180, 60], nhom: 'cong-cu'},
  cuonDay: {C: () => <CuonDay />, nhan: 'cuộn dây thừng', khung: [-60, 62, -60, 114], nhom: 'cong-cu'},
  xichSat: {C: () => <XichSat />, nhan: 'xích sắt', khung: [-20, 20, -28, 210], nhom: 'cong-cu'},
  oKhoaCo: {C: () => <OKhoaCo />, nhan: 'ổ khóa cổ', khung: [-42, 42, -90, 50], nhom: 'cong-cu'},
  oKhoaChia: {C: () => <OKhoaChia />, nhan: 'ổ khóa có chìa', khung: [-40, 40, -84, 122], nhom: 'cong-cu'},
  xoTon: {C: () => <XoTon />, nhan: 'xô tôn', khung: [-58, 58, -6, 168], nhom: 'cong-cu'},
  gayTre: {C: () => <GayTre />, nhan: 'gậy tre', khung: [-12, 12, -186, 76], nhom: 'cong-cu'},
  canCau: {C: () => <CanCau />, nhan: 'cần câu', khung: [-26, 104, -272, 66], nhom: 'cong-cu'},
  luoiQuang: {C: () => <LuoiQuang />, nhan: 'lưới quăng', khung: [-110, 110, -32, 128], nhom: 'cong-cu'},
  gioCa: {C: () => <GioCa />, nhan: 'giỏ cá', khung: [-68, 68, -8, 158], nhom: 'cong-cu'},
  donGanh: {C: () => <DonGanh />, nhan: 'đòn gánh có quang', khung: [-176, 176, -14, 152], nhom: 'cong-cu'},
  buaRang: {C: () => <BuaRang />, nhan: 'bừa răng (cào cán dài)', khung: [-72, 72, -178, 100], nhom: 'cong-cu'},
  denDoiDau: {C: () => <DenDoiDau />, nhan: 'đèn đội đầu', khung: [-62, 62, -32, 146], nhom: 'cong-cu'},
  canXang: {C: () => <CanXang />, nhan: 'can xăng', khung: [-54, 54, -16, 142], nhom: 'cong-cu'},
  muBaoHiem: {C: () => <MuBaoHiem />, nhan: 'mũ bảo hiểm (cầm tay)', khung: [-72, 98, -92, 70], nhom: 'cong-cu'},
  tuaVit: {C: () => <TuaVit />, nhan: 'tua vít', khung: [-18, 18, -148, 62], nhom: 'cong-cu'},
  kimSat: {C: () => <KimSat />, nhan: 'kìm sắt', khung: [-48, 48, -164, 42], nhom: 'cong-cu'},
  dinhSat: {C: () => <DinhSat />, nhan: 'đinh sắt gỉ', khung: [-20, 30, -70, 68], nhom: 'cong-cu'},
  binhTuoi: {C: () => <BinhTuoi />, nhan: 'bình tưới', khung: [-46, 126, -6, 138], nhom: 'cong-cu'},
  choiRom: {C: () => <ChoiRom />, nhan: 'chổi rơm', khung: [-52, 52, -180, 156], nhom: 'cong-cu'},
} satisfies Record<string, MonDo>;
