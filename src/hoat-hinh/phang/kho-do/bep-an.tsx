// Đạo cụ cầm tay lô 2: bếp, ăn uống, chợ, đồ cúng (2026-12-12).
// Quy ước như thay-anh.tsx: gốc (0,0) ở điểm cầm (đồ đặt thì giữa đáy), cỡ người lớn s = 1, viền VIEN dày 5, màu phẳng. Không import '../dao-cu'.
import React from 'react';
import {Cn, DO, DO_TOI, DONG, Eli, GIAY, GO, GO_TOI, KIM, Khoi, Mang, Que, SU, TRE, TRE_TOI, VANG, VIEN, Vong, W} from './thay-anh';
import type {MonDo} from './kieu';

const Net: React.FC<{d: string; c?: string; w?: number; o?: number}> = ({d, c = '#000', w = 3, o = 0.28}) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} />
);
const XANH_LA = '#3f7a3a';
const XANH_LA_TOI = '#2c5a2c';

// ---------------------------------------------------------------- dao bếp (dao phay)
// Gốc: giữa cán. Lưỡi chĩa lên, cao 170. `mau`: vệt máu trên lưỡi.
export const DaoBep: React.FC<{mau?: boolean}> = ({mau = false}) => (
  <g>
    <Cn d="M -26 -14 L -26 -120 Q -26 -128 -18 -128 L 26 -128 L 26 -14 Z" f="#c6c9cf" />
    <Cn d="M -26 -14 L 26 -14 L 26 -4 L -26 -4 Z" f="#8a8e96" w={4} />
    <circle cx={0} cy={-112} r={5} fill="#14171f" stroke={VIEN} strokeWidth={2.5} />
    <Mang d="M -26 -120 Q -26 -128 -18 -128 L -8 -128 L -8 -14 L -26 -14 Z" />
    <Net d="M 26 -26 L 14 -26" c="#fff" w={3} o={0.4} />
    {mau ? <path d="M -10 -96 Q 0 -104 12 -92 Q 22 -72 8 -60 Q 2 -74 -6 -70 Q -14 -80 -10 -96 Z" fill="#8a1c1c" opacity={0.85} /> : null}
    <Cn d="M -9 -4 L 9 -4 L 9 52 Q 9 58 0 58 Q -9 58 -9 52 Z" f={GO_TOI} />
    <circle cx={0} cy={10} r={2.8} fill={KIM} /><circle cx={0} cy={36} r={2.8} fill={KIM} />
  </g>
);

// ---------------------------------------------------------------- thớt gỗ
// Gốc: giữa thớt, nhìn từ trên xuống, vết dao chéo; rộng 150, cao 96.
export const ThotGo: React.FC = () => (
  <g>
    <Cn d="M -76 -34 Q -76 -48 -62 -48 L 62 -48 Q 76 -48 76 -34 L 76 34 Q 76 48 62 48 L -62 48 Q -76 48 -76 34 Z" f="#b98a52" />
    <Net d="M -60 -30 L -20 -34 M -10 -26 L 40 -30 M -46 -6 L 4 -10 M 14 2 L 58 -4 M -56 22 L -18 18 M 6 28 L 50 24" c={GO_TOI} w={3} o={0.45} />
    <Net d="M -66 -2 Q -30 -8 -2 4 Q 30 14 66 6" c={GO_TOI} w={2.5} o={0.22} />
    <Eli cx={-56} cy={0} rx={6} ry={6} f="#2a1a10" w={3} />
    <Mang d="M -76 -34 Q -76 -48 -62 -48 L 62 -48 Q 76 -48 76 -40 L 76 -34 L -76 -34 Z" />
  </g>
);

// ---------------------------------------------------------------- nồi nhôm
// Gốc: giữa đáy nồi. `nong`: bốc hơi từ nắp. Rộng 150, cao 96.
export const NoiNhom: React.FC<{nong?: boolean}> = ({nong = false}) => (
  <g>
    <Cn d="M -80 -50 L -62 -50 L -62 -36 L -80 -36 Q -86 -43 -80 -50 Z" f="#2a2d33" w={4.5} />
    <Cn d="M 80 -50 L 62 -50 L 62 -36 L 80 -36 Q 86 -43 80 -50 Z" f="#2a2d33" w={4.5} />
    <Cn d="M -64 -62 L 64 -62 L 60 0 L -60 0 Z" f="#b8bcc4" />
    <Cn d="M -66 -66 L 66 -66 L 64 -58 L -64 -58 Z" f="#9ea3ab" w={4} />
    <Cn d="M -60 -68 Q -58 -92 0 -92 Q 58 -92 60 -68 Z" f="#c9ccd2" />
    <Cn d="M -9 -92 L 9 -92 L 7 -102 L -7 -102 Z" f="#2a2d33" w={4} />
    <Mang d="M -64 -62 L -46 -62 L -44 0 L -60 0 Z" />
    <Net d="M -56 -34 L 56 -34" c={VIEN} w={2.5} o={0.2} />
    {nong ? [-28, 0, 28].map((x, k) => <Khoi key={k} x={x} y={-96} cao={64} pha={k * 2} />) : null}
  </g>
);

// ---------------------------------------------------------------- chảo (nhìn từ trên xuống)
// Gốc: giữa cán, cán chĩa xuống, mặt chảo ở trên; cao 175. `an`: có trứng ốp.
export const Chao: React.FC<{an?: boolean}> = ({an = false}) => (
  <g>
    <Cn d="M -7 -44 L 7 -44 L 7 36 Q 7 42 0 42 Q -7 42 -7 36 Z" f="#2a2d33" />
    <circle cx={0} cy={-100} r={58} fill="#4a4e56" stroke={VIEN} strokeWidth={W} />
    <circle cx={0} cy={-100} r={47} fill="#1f2126" stroke={VIEN} strokeWidth={3} />
    {an ? (
      <g>
        <path d="M -22 -112 Q -8 -130 14 -118 Q 34 -104 18 -86 Q -4 -76 -20 -90 Q -30 -102 -22 -112 Z" fill="#f4f0e2" />
        <circle cx={0} cy={-102} r={11} fill={VANG} />
      </g>
    ) : null}
    <Mang d="M -58 -100 Q -58 -158 0 -158 L 0 -146 Q -46 -146 -46 -100 Z" />
    <circle cx={0} cy={30} r={2.8} fill={KIM} />
  </g>
);

// ---------------------------------------------------------------- muôi (môi múc canh)
// Gốc: giữa cán. Bát múc ở trên; cao 160.
export const Muoi: React.FC = () => (
  <g>
    <Cn d="M -6 -80 L 6 -80 L 7 44 Q 7 50 0 50 Q -7 50 -7 44 Z" f={KIM} />
    <Cn d="M -36 -108 L 36 -108 Q 36 -72 0 -70 Q -36 -72 -36 -108 Z" f="#b8bcc4" />
    <Eli cx={0} cy={-108} rx={36} ry={9} f="#8a8e96" />
    <Eli cx={0} cy={-107} rx={30} ry={6} f="#6a4a2a" w={2.5} />
    <Eli cx={0} cy={36} rx={4} ry={4} f="#1b1414" w={2.5} />
    <Mang d="M -36 -108 Q -36 -72 -10 -71 Q -28 -84 -28 -108 Z" />
  </g>
);

// ---------------------------------------------------------------- rổ rau
// Gốc: giữa đáy rổ nhựa, rau muống xanh chất đầy; rộng 150, cao 84.
export const RoRau: React.FC = () => (
  <g>
    {/* rau muống nhô lên trên miệng rổ */}
    <path d="M -50 -44 Q -62 -78 -40 -92 Q -24 -100 -12 -84 Q 2 -102 20 -88 Q 34 -100 48 -78 Q 62 -60 52 -44 Z" fill={XANH_LA} stroke={VIEN} strokeWidth={W} strokeLinejoin="round" />
    <Net d="M -34 -50 Q -36 -70 -26 -86 M -8 -50 Q -6 -68 2 -84 M 18 -50 Q 22 -66 28 -80 M 40 -50 Q 44 -62 46 -72" c="#a9d68a" w={3} o={0.75} />
    <Net d="M -48 -70 L -34 -62 M 36 -86 L 28 -70" c={XANH_LA_TOI} w={3} o={0.6} />
    {/* thân rổ nhựa xanh lá, miệng rộng, đáy hẹp */}
    <Cn d="M -78 -46 L 78 -46 L 60 0 L -60 0 Z" f="#4f9a5a" />
    <Eli cx={0} cy={-46} rx={78} ry={9} f="#3d7d48" />
    {/* lỗ lưới nhạt */}
    {[0, 1, 2].flatMap((r) => {
      const y = -36 + r * 12, hw = 78 - (18 * (y + 3 + 46)) / 46 - 12, n = Math.floor((2 * hw) / 22) + 1, x0 = -((n - 1) * 22) / 2;
      return Array.from({length: n}, (_, c) => <rect key={`${r}-${c}`} x={x0 + c * 22 - 6} y={y} width={12} height={6} rx={2} fill="#bfe3c0" opacity={0.75} />);
    })}
    <Cn d="M -80 -46 L 80 -46 L 80 -38 L -80 -38 Z" f="#3d7d48" w={4.5} />
    <Mang d="M -78 -38 L -60 0 L -48 0 L -62 -38 Z" />
  </g>
);

// ---------------------------------------------------------------- đôi đũa cả
// Gốc: giữa đôi đũa nấu ăn, chĩa lên; dài 160.
export const DuaCa: React.FC = () => (
  <g>
    <Que d="M -5 -108 L -7 52" f={TRE} day={7} />
    <Que d="M 5 -108 L 8 52" f={TRE_TOI} day={7} />
    <Net d="M -6 20 L -7 40 M 6 22 L 8 42" c={VIEN} w={3} o={0.35} />
    <Net d="M -6 -104 L -6 -70" c="#fff" w={2.5} o={0.3} />
  </g>
);

// ---------------------------------------------------------------- chai rượu
// Gốc: giữa thân chai. `day`: mức rượu (0..1). Cao 175.
export const ChaiRuou: React.FC<{day?: number}> = ({day = 0.7}) => {
  const y0 = 62, cao = 100 * day;
  return (
    <g>
      <Cn d="M -22 -34 Q -22 -48 -8 -60 L -8 -96 L 8 -96 L 8 -60 Q 22 -48 22 -34 L 22 56 Q 22 64 14 64 L -14 64 Q -22 64 -22 56 Z" f="#cfe3dc" />
      <path d={`M -19 ${y0} L 19 ${y0} L 19 ${y0 - cao} L -19 ${y0 - cao} Z`} fill="#e3b56a" opacity={0.95} />
      <Cn d="M -9 -96 L 9 -96 L 9 -112 Q 0 -116 -9 -112 Z" f={DO} w={4.5} />
      <rect x={-22} y={-14} width={44} height={36} fill={GIAY} stroke={VIEN} strokeWidth={3.5} />
      <Net d="M -14 -4 L 14 -4 M -14 6 L 10 6" c={DO_TOI} w={3} o={0.7} />
      <Mang d="M -22 -34 Q -22 -48 -8 -60 L -4 -60 Q -14 -48 -14 -34 L -14 56 L -22 56 Z" />
    </g>
  );
};

// ---------------------------------------------------------------- chai nước mắm
// Gốc: giữa thân chai nhựa; cao 130.
export const ChaiNuocMam: React.FC = () => (
  <g>
    <Cn d="M -26 -30 Q -26 -46 -10 -52 L -10 -60 L 10 -60 L 10 -52 Q 26 -46 26 -30 L 26 52 Q 26 60 18 60 L -18 60 Q -26 60 -26 52 Z" f="#c0642a" />
    <Cn d="M -11 -60 L 11 -60 L 11 -74 L -11 -74 Z" f={DO} w={4.5} />
    <rect x={-26} y={-18} width={52} height={50} fill="#f4efe0" stroke={VIEN} strokeWidth={3.5} />
    <rect x={-26} y={-18} width={52} height={12} fill={DO} />
    <circle cx={0} cy={14} r={9} fill="#2e5aa8" opacity={0.85} />
    <Net d="M -18 36 L 18 36" c={VIEN} w={3} o={0.5} />
    <Mang d="M -26 -30 Q -26 -46 -10 -52 L -6 -52 Q -18 -44 -18 -30 L -18 52 L -26 52 Z" />
  </g>
);

// ---------------------------------------------------------------- ấm siêu tốc
// Gốc: giữa quai cầm bên phải, thân ấm bên trái. `soi`: đang sôi, bốc hơi. Rộng 146, cao 130.
export const AmSieuToc: React.FC<{soi?: boolean}> = ({soi = false}) => (
  <g>
    <Cn d="M -100 -20 L -84 -30 L -80 -40 L -66 -40 L -62 -30 L -62 8 L -100 8 Z" f="#cfd3da" w={4.5} />
    <Cn d="M -92 -22 L -72 -66 Q -62 -78 -42 -78 Q -22 -78 -18 -70 L -12 8 L -96 8 Z" f="#dfe6ee" />
    <Cn d="M -60 -66 L -60 -80 L -44 -80 L -44 -66 Z" f="#2e5aa8" w={4} />
    <Que d="M -14 -64 Q 16 -64 16 -34 Q 16 -10 -8 -4" f="#2a2d33" day={10} />
    <Cn d="M -104 10 L 2 10 L 2 20 L -104 20 Z" f="#2a2d33" />
    <path d="M -88 -20 L -26 -20" stroke="#2e5aa8" strokeWidth={6} opacity={0.8} />
    <circle cx={-18} cy={4} r={3.5} fill={soi ? '#ff3a3a' : '#7a2a2a'} />
    <Mang d="M -92 -22 L -72 -66 Q -62 -78 -50 -78 L -54 -66 L -78 -18 Z" />
    {soi ? [-62, -44].map((x, k) => <Khoi key={k} x={x} y={-82} cao={60} pha={k * 3} />) : null}
  </g>
);

// ---------------------------------------------------------------- gói mì tôm
// Gốc: giữa gói; rộng 116, cao 80.
export const GoiMi: React.FC = () => (
  <g>
    <Cn d="M -58 -38 L -46 -42 L -36 -36 L -26 -42 L -16 -36 L -6 -42 L 4 -36 L 14 -42 L 24 -36 L 34 -42 L 44 -36 L 58 -38 Q 52 0 58 38 L 44 36 L 34 42 L 24 36 L 14 42 L 4 36 L -6 42 L -16 36 L -26 42 L -36 36 L -46 42 L -58 38 Q -52 0 -58 -38 Z" f="#d93a2a" />
    <path d="M -30 -26 L 30 -26 Q 36 -26 36 -20 L 36 12 Q 36 18 30 18 L -30 18 Q -36 18 -36 12 L -36 -20 Q -36 -26 -30 -26 Z" fill={VANG} stroke={VIEN} strokeWidth={3} />
    <Eli cx={0} cy={4} rx={20} ry={8} f="#f4efe0" w={3} />
    <path d="M -16 2 Q -8 -10 0 2 Q 8 -10 16 2" fill="none" stroke="#c98f2c" strokeWidth={3} />
    <Net d="M -26 28 L 26 28" c="#fff" w={4} o={0.8} />
    <Mang d="M -58 -38 L -40 -39 Q -50 0 -56 30 Q -60 0 -58 -38 Z" />
  </g>
);

// ---------------------------------------------------------------- bánh chưng
// Gốc: giữa bánh, nhìn từ trên, lạt giang buộc chéo; rộng 108.
export const BanhChung: React.FC = () => (
  <g>
    <Cn d="M -48 -52 L 48 -52 Q 56 -52 56 -44 L 56 44 Q 56 52 48 52 L -48 52 Q -56 52 -56 44 L -56 -44 Q -56 -52 -48 -52 Z" f={XANH_LA} />
    <Net d="M -56 -44 L 0 -8 L 56 -44 M -56 44 L 0 8 L 56 44" c={XANH_LA_TOI} w={4} o={0.55} />
    <Net d="M -30 -50 L -30 50 M 30 -50 L 30 50 M -56 -26 L 56 -26 M -56 26 L 56 26" c="#d6e8a8" w={7} o={0.9} />
    <Net d="M -30 -50 L -30 50 M 30 -50 L 30 50 M -56 -26 L 56 -26 M -56 26 L 56 26" c={VIEN} w={1.8} o={0.4} />
    <Mang d="M -56 -44 Q -56 -52 -48 -52 L 48 -52 Q 56 -52 56 -44 L 56 -30 L -56 -30 Z" />
  </g>
);

// ---------------------------------------------------------------- nải chuối
// Gốc: giữa cuống nải chuối, nải xòe lên trên; rộng 130, cao 110.
export const NaiChuoi: React.FC = () => {
  const qua = [[-54, -86], [-30, -100], [-4, -104], [22, -100], [48, -86]] as const;
  return (
    <g>
      {qua.map(([tx, ty], i) => {
        const cx = tx * 0.55, cy = ty * 0.55;
        const l = Math.hypot(tx, ty), nx = ty / l, ny = -tx / l;
        const d = `M 0 -6 Q ${cx + nx * 20} ${cy + ny * 20} ${tx} ${ty} Q ${cx - nx * 12} ${cy - ny * 12} 0 -6 Z`;
        return (
          <g key={i}>
            <Cn d={d} f="#e8c63a" />
            <circle cx={tx} cy={ty} r={3.6} fill="#4a3a1a" />
          </g>
        );
      })}
      <Cn d="M -12 6 L 12 6 L 9 -14 L -9 -14 Z" f="#6a8a3a" w={4.5} />
      <Cn d="M -9 6 L 9 6 L 8 22 L -8 22 Z" f="#8a6a3a" w={4} />
    </g>
  );
};

// ---------------------------------------------------------------- đĩa xôi
// Gốc: giữa đáy đĩa; xôi vàng đắp gò, rộng 150, cao 70.
export const DiaXoi: React.FC = () => (
  <g>
    <Cn d="M -66 -10 Q -62 0 -40 0 L 40 0 Q 62 0 66 -10 Z" f="#e8eaee" w={4.5} />
    <Eli cx={0} cy={-10} rx={74} ry={12} f="#f4f6f8" />
    <Cn d="M -48 -12 Q -46 -66 0 -68 Q 46 -66 48 -12 Q 0 0 -48 -12 Z" f="#e8c25a" />
    {[[-22, -40], [-4, -52], [16, -36], [26, -22], [-10, -24], [-32, -20], [4, -14]].map(([x, y], i) => <Eli key={i} cx={x} cy={y} rx={4.5} ry={2.6} f="#f4d982" w={0} />)}
    <Mang d="M -48 -12 Q -46 -66 0 -68 L 0 -60 Q -34 -56 -36 -12 Z" />
  </g>
);

// ---------------------------------------------------------------- quả bưởi
// Gốc: giữa quả; cao 130, rộng 108.
export const QuaBuoi: React.FC = () => (
  <g>
    <Cn d="M -6 -58 Q -4 -72 6 -74 Q 14 -72 10 -56 Z" f="#6a8a3a" w={4} />
    <Cn d="M -52 4 Q -54 -40 -8 -56 Q 8 -58 24 -52 Q 52 -36 52 4 Q 52 50 0 54 Q -50 52 -52 4 Z" f="#c9d46a" />
    <Eli cx={0} cy={-54} rx={8} ry={3.4} f="#8a9a3a" w={3} />
    <Net d="M -30 20 Q -18 34 -4 38 M 18 -20 Q 30 -6 32 12" c="#6a7a1a" w={3} o={0.35} />
    <Mang d="M -52 4 Q -54 -40 -8 -56 Q -30 -34 -34 4 Q -36 30 -22 46 Q -50 38 -52 4 Z" />
  </g>
);

// ---------------------------------------------------------------- mâm ngũ quả nhỏ
// Gốc: giữa đáy chân mâm bồng; rộng 160, cao 125.
export const MamNguQua: React.FC = () => (
  <g>
    <Cn d="M -14 -26 L 14 -26 L 22 0 L -22 0 Z" f={GO_TOI} />
    <Cn d="M -84 -34 Q -82 -22 -40 -26 L 40 -26 Q 82 -22 84 -34 L 76 -40 L -76 -40 Z" f={DO} />
    <Eli cx={0} cy={-40} rx={78} ry={9} f={DO_TOI} />
    <Eli cx={-42} cy={-58} rx={19} ry={18} f="#e8782a" />
    <Eli cx={4} cy={-60} rx={21} ry={19} f="#c9d46a" />
    <Eli cx={48} cy={-56} rx={18} ry={17} f="#d8362a" />
    <Eli cx={-16} cy={-84} rx={17} ry={16} f="#e8782a" />
    <Eli cx={22} cy={-86} rx={17} ry={16} f="#6aa84a" />
    <Cn d="M -36 -90 Q -44 -118 -10 -116 Q 6 -112 14 -104 Q -6 -108 -28 -94 Z" f="#e8c63a" w={4.5} />
    <Mang d="M -64 -42 L 64 -42 L 64 -36 L -64 -36 Z" />
  </g>
);

// ---------------------------------------------------------------- bát cơm cúng cắm đũa
// Gốc: giữa đáy bát. Cơm đầy gò, đôi đũa cắm thẳng đứng, `trung`: quả trứng luộc đặt trên. Cao 160, rộng 100.
export const BatComCung: React.FC<{trung?: boolean}> = ({trung = true}) => (
  <g>
    <Cn d="M -22 0 L 22 0 L 20 -8 L -20 -8 Z" f="#2e5aa8" w={4} />
    <Cn d="M -48 -62 Q -46 -12 -24 -8 L 24 -8 Q 46 -12 48 -62 Z" f="#f0eee6" />
    <path d="M -46 -46 Q 0 -38 46 -46" fill="none" stroke="#2e5aa8" strokeWidth={5} opacity={0.85} />
    <Mang d="M -48 -62 Q -46 -12 -24 -8 L -16 -8 Q -38 -14 -38 -62 Z" />
    <Cn d="M -48 -62 Q -44 -102 0 -104 Q 44 -102 48 -62 Z" f="#faf8f0" />
    <Net d="M -26 -78 L -18 -80 M -6 -92 L 4 -90 M 14 -76 L 24 -78 M -10 -70 L 0 -72" c={VIEN} w={2.5} o={0.25} />
    <Que d="M -6 -80 L -7 -166" f={TRE} day={6} />
    <Que d="M 6 -80 L 7 -166" f={TRE_TOI} day={6} />
    {trung ? <Eli cx={0} cy={-114} rx={13} ry={16} f="#f6f2e4" w={4} /> : null}
  </g>
);

// ---------------------------------------------------------------- trứng luộc
// Gốc: giữa quả trứng đã bóc vỏ. `cat`: bổ đôi lộ lòng đỏ. Cao 56.
export const TrungLuoc: React.FC<{cat?: boolean}> = ({cat = false}) => (
  <g>
    <Cn d="M 0 -30 Q 24 -30 24 2 Q 24 30 0 30 Q -24 30 -24 2 Q -24 -30 0 -30 Z" f="#f6f2e4" />
    {cat ? <Eli cx={0} cy={6} rx={11} ry={12} f={VANG} w={3} /> : null}
    <Mang d="M 0 -30 Q -24 -30 -24 2 Q -24 22 -10 28 Q -16 10 -14 -6 Q -12 -22 0 -30 Z" />
  </g>
);

// ---------------------------------------------------------------- gà luộc trên đĩa
// Gốc: giữa đáy đĩa; cổ gà ngẩng, mỏ ngậm bông hoa đỏ. Rộng 210, cao 130.
export const GaLuoc: React.FC = () => (
  <g>
    <Cn d="M -92 -12 Q -86 0 -50 0 L 50 0 Q 86 0 92 -12 Z" f="#e8eaee" w={4.5} />
    <Eli cx={0} cy={-12} rx={102} ry={12} f="#f4f6f8" />
    <Cn d="M -64 -18 Q -72 -56 -22 -62 Q 38 -64 66 -40 Q 72 -22 56 -16 Q 0 -8 -64 -18 Z" f="#e8b04a" />
    <Net d="M -40 -42 Q -20 -52 4 -46 M -22 -30 Q 4 -38 28 -32" c="#a8741a" w={3} o={0.5} />
    <Cn d="M -48 -36 Q -80 -50 -66 -78 Q -54 -102 -52 -112 L -38 -112 Q -40 -86 -46 -72 Q -36 -54 -34 -40 Z" f="#e8b04a" />
    <Cn d="M -52 -112 L -52 -122 L -44 -118 L -36 -124 L -36 -112 Z" f="#d8362a" w={4} />
    <Cn d="M -52 -108 L -70 -104 L -52 -100 Z" f="#e8782a" w={3.5} />
    <circle cx={-72} cy={-100} r={4} fill="#d8362a" stroke={VIEN} strokeWidth={2.5} />
    <path d="M -46 -108 L -42 -108" stroke={VIEN} strokeWidth={3} strokeLinecap="round" />
    <Cn d="M 26 -10 L 38 -26 L 44 -8 Z" f="#c98f2c" w={4} />
    <Mang d="M -64 -18 Q -72 -56 -22 -62 L -10 -62 Q -56 -52 -52 -18 Z" />
  </g>
);

// ---------------------------------------------------------------- chén nước cúng
// Gốc: giữa đáy chén; rộng 72, cao 38. `day`: đầy nước hay không.
export const ChenNuoc: React.FC<{day?: boolean}> = ({day = true}) => (
  <g>
    <Cn d="M -18 0 L 18 0 L 16 -8 L -16 -8 Z" f="#dfe4ec" w={4} />
    <Cn d="M -36 -34 Q -34 -8 -14 -6 L 14 -6 Q 34 -8 36 -34 Z" f="#f0f2f6" />
    <path d="M -34 -22 Q 0 -14 34 -22" fill="none" stroke="#2e5aa8" strokeWidth={4} opacity={0.85} />
    <Eli cx={0} cy={-34} rx={36} ry={8} f="#f0f2f6" />
    {day ? <Eli cx={0} cy={-33} rx={30} ry={5.4} f="#a8d8ec" w={2.5} /> : <Eli cx={0} cy={-33} rx={30} ry={5.4} f="#c9ced6" w={2.5} />}
    <Mang d="M -36 -34 Q -34 -8 -14 -6 L -8 -6 Q -28 -10 -28 -34 Z" />
  </g>
);

// ---------------------------------------------------------------- phích nước hoa đỏ
// Gốc: giữa quai cầm bên phải, thân phích ở bên trái; cao 160.
export const PhichNuoc: React.FC = () => (
  <g>
    <Que d="M -10 -86 Q 24 -80 24 -34 Q 24 10 -10 18" f="#2a2d33" day={9} />
    <Cn d="M -90 -88 L -10 -88 L -10 46 Q -10 54 -18 54 L -82 54 Q -90 54 -90 46 Z" f="#c8453a" />
    <Cn d="M -86 -90 Q -86 -112 -50 -112 Q -14 -112 -14 -90 Z" f="#2e5aa8" />
    <Cn d="M -64 -112 L -36 -112 L -36 -124 L -64 -124 Z" f="#2e5aa8" w={4.5} />
    {[[-64, -60], [-34, -34], [-60, -6], [-30, 20]].map(([x, y], i) => (
      <g key={i}>
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x + Math.cos((a * Math.PI) / 180) * 7} cy={y + Math.sin((a * Math.PI) / 180) * 7} rx={5} ry={4} fill="#f4d982" />)}
        <circle cx={x} cy={y} r={3.5} fill={DO_TOI} />
      </g>
    ))}
    <Cn d="M -90 46 L -10 46 L -10 54 Q -10 54 -18 54 L -82 54 Q -90 54 -90 46 Z" f="#2e5aa8" w={4} />
    <Mang d="M -90 -88 L -76 -88 L -76 46 L -90 46 Z" />
  </g>
);

// ---------------------------------------------------------------- cốc trà đá
// Gốc: giữa thân cốc; cao 104.
export const CocTraDa: React.FC = () => (
  <g>
    <Cn d="M -27 -52 L 27 -52 L 21 46 Q 20 52 14 52 L -14 52 Q -20 52 -21 46 Z" f="#e6f0f2" />
    <path d="M -25 -28 L 25 -28 L 20 44 Q 19 48 14 48 L -14 48 Q -19 48 -20 44 Z" fill="#c98f2c" opacity={0.95} />
    {[[-12, -16, 18], [6, -22, 16], [-6, 6, 18], [12, 14, 15], [-14, 30, 14]].map(([x, y, s], i) => <rect key={i} x={x - s / 2} y={y - s / 2} width={s} height={s} rx={3} fill="#f2fafc" opacity={0.75} stroke="#fff" strokeWidth={1.5} transform={`rotate(${i * 17} ${x} ${y})`} />)}
    <Eli cx={0} cy={-52} rx={27} ry={6} f="#e6f0f2" w={4.5} />
    <Net d="M -22 -44 L -17 40" c="#fff" w={4} o={0.55} />
  </g>
);

// ---------------------------------------------------------------- bao gạo nhỏ
// Gốc: giữa đáy bao; miệng buộc dây, cao 110.
export const BaoGao: React.FC = () => (
  <g>
    <Cn d="M -42 -4 Q -48 -52 -30 -86 L -14 -92 L 14 -92 L 30 -86 Q 48 -52 42 -4 Q 0 4 -42 -4 Z" f="#e8e2d0" />
    <Net d="M -36 -26 L 38 -26 M -38 -50 L 40 -50 M -30 -72 L 32 -72" c={VIEN} w={2.5} o={0.18} />
    <Cn d="M -16 -92 L 16 -92 L 22 -112 L 8 -104 L 0 -114 L -8 -104 L -22 -112 Z" f="#e8e2d0" w={4.5} />
    <Que d="M -17 -94 L 17 -94" f={DO} day={3} />
    <rect x={-26} y={-52} width={52} height={28} fill={DO} stroke={VIEN} strokeWidth={3} />
    <Net d="M -16 -42 L 16 -42 M -16 -34 L 8 -34" c="#fff" w={3.5} o={0.85} />
    <Mang d="M -42 -4 Q -48 -52 -30 -86 L -22 -90 Q -40 -50 -34 -4 Z" />
  </g>
);

// ---------------------------------------------------------------- giỏ trứng
// Gốc: giữa đỉnh quai giỏ; giỏ thõng xuống, trứng ló miệng. Rộng 116, cao 100.
export const GioTrung: React.FC = () => (
  <g>
    <Que d="M -44 40 Q -44 -2 0 -2 Q 44 -2 44 40" f={TRE_TOI} day={6} />
    {[[-30, 40], [-10, 36], [12, 38], [32, 40]].map(([x, y], i) => <Eli key={i} cx={x} cy={y} rx={13} ry={16} f={i % 2 ? '#e8d6b0' : '#f0e4c8'} w={4} />)}
    <Cn d="M -56 44 L 56 44 L 46 100 Q 44 104 38 104 L -38 104 Q -44 104 -46 100 Z" f={TRE} />
    <Net d="M -52 58 L 52 58 M -50 72 L 50 72 M -46 86 L 46 86 M -30 46 L -34 102 M -10 46 L -12 104 M 10 46 L 12 104 M 30 46 L 34 102" c={TRE_TOI} w={3} o={0.7} />
    <Cn d="M -58 44 L 58 44 L 58 52 L -58 52 Z" f={TRE_TOI} w={4.5} />
  </g>
);

// ---------------------------------------------------------------- chùm nhãn
// Gốc: giữa cuống chùm nhãn, quả thõng xuống; rộng 124, cao 116.
export const ChumNhan: React.FC = () => {
  const qua = [[-38, 38], [-12, 28], [14, 30], [40, 40], [-46, 64], [-22, 60], [4, 56], [30, 62], [-30, 88], [-4, 84], [20, 90]] as const;
  return (
    <g>
      {qua.map(([x, y], i) => <Que key={`c${i}`} d={`M 0 4 Q ${x * 0.3} ${y * 0.4} ${x} ${y - 14}`} f="#7a5a2a" day={3} />)}
      <Cn d="M -8 -4 L 8 -4 L 5 12 L -5 12 Z" f="#6a8a3a" w={4} />
      {qua.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={15} fill="#b98b55" stroke={VIEN} strokeWidth={4} />
          <circle cx={x - 5} cy={y - 5} r={4} fill="#fff" opacity={0.14} />
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- bó hoa bưởi (hương bưởi)
// Gốc: giữa chỗ buộc chỉ đỏ, hoa chĩa lên; rộng 120, cao 130.
export const BoHuongBuoi: React.FC = () => {
  const hoa = [[-30, -76], [8, -98], [38, -70], [-4, -60], [-46, -46], [26, -38]] as const;
  return (
    <g>
      {[[-40, -64, -24], [34, -66, 24], [-2, -90, 0], [-52, -26, -58], [48, -28, 56]].map(([x, y, a], i) => (
        <path key={i} d="M 0 -3 Q -13 -20 0 -40 Q 13 -20 0 -3 Z" transform={`translate(${x} ${y}) rotate(${a}) scale(1.35)`} fill={XANH_LA} stroke={VIEN} strokeWidth={3.5} strokeLinejoin="round" />
      ))}
      {hoa.map(([x, y], i) => (
        <g key={i}>
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x + Math.cos(((a - 90) * Math.PI) / 180) * 11} cy={y + Math.sin(((a - 90) * Math.PI) / 180) * 11} rx={9} ry={6.5} transform={`rotate(${a} ${x + Math.cos(((a - 90) * Math.PI) / 180) * 11} ${y + Math.sin(((a - 90) * Math.PI) / 180) * 11})`} fill="#fbfaf2" stroke={VIEN} strokeWidth={2.5} />)}
          <circle cx={x} cy={y} r={5} fill={VANG} stroke={VIEN} strokeWidth={2} />
        </g>
      ))}
      <Que d="M -6 -20 L -3 -2 M 6 -20 L 3 -2 M 0 -22 L 0 0" f={XANH_LA_TOI} day={3} />
      <Cn d="M -10 -14 L 10 -14 L 9 -2 L -9 -2 Z" f={DO} w={4} />
      <Cn d="M -9 -2 L 9 -2 L 14 22 L -14 22 Z" f="#6a8a3a" w={4} />
    </g>
  );
};

// ---------------------------------------------------------------- hộp cơm
// Gốc: giữa đáy hộp xốp trắng. `mo`: mở nắp, thấy cơm, rau, trứng. Rộng 140, cao 50.
export const HopCom: React.FC<{mo?: boolean}> = ({mo = true}) => (
  <g>
    <Cn d="M -70 -42 L 70 -42 L 62 0 L -62 0 Z" f="#f0f0ec" />
    {mo ? (
      <g>
        <Cn d="M -58 -40 L 58 -40 L 58 -34 L -58 -34 Z" f="#dcdcd6" w={3} />
        <path d="M -56 -42 L -4 -42 L -4 -62 Q -30 -76 -56 -62 Z" fill="#faf8f0" stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 0 -42 L 56 -42 L 56 -50 L 0 -50 Z" fill="#6aa84a" stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
        <Eli cx={28} cy={-58} rx={22} ry={11} f="#f4f0e2" w={3} />
        <Eli cx={28} cy={-58} rx={8} ry={5} f={VANG} w={2} />
      </g>
    ) : (
      <g>
        <Cn d="M -70 -46 L 70 -46 L 70 -34 L -70 -34 Z" f="#e8f0f2" w={4.5} />
        <Net d="M -60 -44 L -50 -44" c="#fff" w={4} o={0.8} />
      </g>
    )}
    <Mang d="M -70 -42 L -58 -42 L -52 0 L -62 0 Z" />
  </g>
);

// ---------------------------------------------------------------- que kem
// Gốc: giữa cán que; thỏi kem chĩa lên, cao 150.
export const QueKem: React.FC = () => (
  <g>
    <Cn d="M -8 -40 L 8 -40 L 8 36 Q 8 44 0 44 Q -8 44 -8 36 Z" f="#dcb972" w={4.5} />
    <Cn d="M -28 -96 Q -28 -118 0 -118 Q 28 -118 28 -96 L 28 -46 Q 28 -38 20 -38 L -20 -38 Q -28 -38 -28 -46 Z" f="#f08aa0" />
    <path d="M 20 -118 Q 30 -118 28 -100 L 24 -104 Z" fill="#14171f" opacity={0.0} />
    <Cn d="M -28 -96 Q -28 -118 -12 -118 L -12 -106 Q -22 -100 -28 -88 Z" f="#faf8f0" w={3} />
    <Cn d="M -12 -50 Q -8 -30 -4 -44 Z" f="#f08aa0" w={3.5} />
    <Mang d="M -28 -96 Q -28 -118 -14 -118 L -14 -46 Q -14 -38 -20 -38 Q -28 -38 -28 -46 Z" />
  </g>
);

// ---------------------------------------------------------------- quạt mo cau
// Gốc: giữa cán quạt; mặt quạt rộng chĩa lên, cao 215.
export const QuatMo: React.FC = () => (
  <g>
    <Cn d="M -7 -30 L 7 -30 L 8 30 Q 8 36 0 36 Q -8 36 -8 30 Z" f={TRE_TOI} />
    <Cn d="M -7 -30 Q -50 -60 -52 -112 Q -52 -176 -14 -186 Q 0 -190 14 -186 Q 52 -176 52 -112 Q 50 -60 7 -30 Z" f="#d9b878" />
    <Net d="M 0 -34 L 0 -184 M -6 -36 Q -34 -80 -36 -170 M 6 -36 Q 34 -80 36 -170 M -10 -36 Q -48 -80 -46 -140 M 10 -36 Q 48 -80 46 -140" c={GO_TOI} w={2.5} o={0.3} />
    <Net d="M -10 -176 Q 0 -184 10 -176" c={GO_TOI} w={3} o={0.4} />
    <Mang d="M -7 -30 Q -50 -60 -52 -112 Q -52 -176 -14 -186 L -10 -180 Q -40 -170 -40 -112 Q -40 -66 -5 -34 Z" />
  </g>
);

// ---------------------------------------------------------------- ấm sắc thuốc (có quai xách)
// Gốc: giữa đỉnh quai xách, ấm đất thõng xuống. `nong`: đang sôi, bốc khói. Rộng 130, cao 120.
export const AmSacThuoc: React.FC<{nong?: boolean}> = ({nong = false}) => (
  <g>
    <Que d="M -46 36 Q -48 -6 0 -6 Q 48 -6 46 36" f="#3a2a1e" day={6} />
    <Cn d="M 44 52 L 64 36 L 70 44 L 54 66 Z" f="#6a3a22" w={4.5} />
    <Cn d="M -52 56 Q -56 34 -26 28 L 26 28 Q 56 34 52 56 Q 50 96 0 98 Q -50 96 -52 56 Z" f="#7a4a2a" />
    <Cn d="M -26 28 Q -22 10 0 10 Q 22 10 26 28 Z" f="#6a3a22" w={4.5} />
    <Cn d="M -5 10 L 5 10 L 4 -2 L -4 -2 Z" f="#2a1a10" w={3.5} />
    <Mang d="M -52 56 Q -56 34 -26 28 L -16 28 Q -42 36 -42 58 Q -42 80 -28 92 Q -50 82 -52 56 Z" />
    {nong ? [-6, 14].map((x, k) => <Khoi key={k} x={x} y={-6} cao={60} pha={k * 3} />) : null}
  </g>
);

// ---------------------------------------------------------------- siêu đất (có cán gỗ dài)
// Gốc: giữa cán gỗ; cán nằm ngang sang phải, siêu ở bên trái. Rộng 200, cao 90.
export const SieuDat: React.FC = () => (
  <g>
    <Cn d="M -92 -12 L -72 -24 L -66 -16 L -80 -2 Z" f="#6a3a22" w={4} />
    <Cn d="M -80 -4 Q -92 -38 -52 -46 L -8 -46 Q 32 -40 30 -4 Q 28 34 -26 36 Q -78 34 -80 -4 Z" f="#8a5a34" />
    <Cn d="M -52 -46 Q -46 -62 -26 -62 Q -6 -62 0 -46 Z" f="#6a3a22" w={4.5} />
    <circle cx={-26} cy={-62} r={5} fill="#2a1a10" stroke={VIEN} strokeWidth={3.5} />
    <Que d="M 20 -14 L 104 -14" f={GO} day={14} />
    <Net d="M 40 -22 L 40 -6 M 70 -22 L 70 -6" c={VIEN} w={2.5} o={0.3} />
    <Mang d="M -80 -4 Q -92 -38 -52 -46 L -36 -46 Q -70 -36 -66 -4 Q -64 22 -48 32 Q -78 28 -80 -4 Z" />
  </g>
);

// ---------------------------------------------------------------- vại dưa
// Gốc: giữa đáy vại; miệng đậy bát úp, đè hòn đá. Rộng 150, cao 175.
export const VaiDua: React.FC = () => (
  <g>
    <Cn d="M -42 -112 Q -80 -100 -76 -56 Q -72 -6 -44 -2 L 44 -2 Q 72 -6 76 -56 Q 80 -100 42 -112 Z" f="#9a5a2a" />
    <Eli cx={0} cy={-112} rx={44} ry={8} f="#7a4420" />
    <Cn d="M -36 -120 Q -34 -142 0 -142 Q 34 -142 36 -120 Q 0 -112 -36 -120 Z" f="#d9c996" />
    <Cn d="M -16 -142 Q -14 -170 0 -170 Q 14 -170 16 -142 Z" f="#8a8e96" />
    <path d="M -64 -80 Q -40 -64 -52 -30 M 52 -86 Q 66 -60 60 -34" fill="none" stroke="#d9a04a" strokeWidth={5} opacity={0.6} strokeLinecap="round" />
    <Mang d="M -76 -56 Q -80 -100 -42 -112 L -30 -112 Q -62 -96 -62 -56 Q -60 -14 -40 -4 Q -72 -8 -76 -56 Z" />
  </g>
);

// ---------------------------------------------------------------- lọ muối
// Gốc: giữa thân lọ thủy tinh; nắp nút bần, cao 100.
export const LoMuoi: React.FC = () => (
  <g>
    <Cn d="M -26 -30 Q -26 -38 -18 -38 L 18 -38 Q 26 -38 26 -30 L 26 28 Q 26 36 18 36 L -18 36 Q -26 36 -26 28 Z" f="#e6f0f2" />
    <path d="M -23 -12 L 23 -12 L 23 28 Q 23 33 18 33 L -18 33 Q -23 33 -23 28 Z" fill="#f4f6f8" />
    {[[-12, -2], [4, 4], [14, -6], [-6, 14], [10, 20], [-14, 24]].map(([x, y], i) => <rect key={i} x={x - 2.5} y={y - 2.5} width={5} height={5} fill="#cfd6de" />)}
    <Cn d="M -18 -38 L 18 -38 L 16 -56 L -16 -56 Z" f="#c99a5a" w={4.5} />
    <Net d="M -9 -52 L -9 -42 M 4 -52 L 4 -42" c={VIEN} w={2} o={0.3} />
    <Mang d="M -26 -30 Q -26 -38 -18 -38 L -14 -38 Q -20 -32 -20 -26 L -20 28 L -26 28 Z" />
  </g>
);

// ---------------------------------------------------------------- gáo dừa
// Gốc: giữa cán gỗ; gáo ở đầu trên. `nuoc`: gáo múc đầy nước. Cao 175, rộng 105.
export const GaoDua: React.FC<{nuoc?: boolean}> = ({nuoc = true}) => (
  <g>
    <Que d="M 0 46 L 0 -62" f={GO} day={9} />
    <Cn d="M -52 -104 Q -48 -50 0 -50 Q 48 -50 52 -104 Z" f="#6a4426" />
    <Eli cx={0} cy={-104} rx={52} ry={15} f="#4a2e18" />
    <Eli cx={0} cy={-103} rx={44} ry={10} f={nuoc ? '#9fd0e0' : '#e8dcc0'} w={2.5} />
    <Net d="M -40 -84 Q -34 -66 -20 -58 M 30 -80 Q 36 -66 26 -58" c="#2a1a10" w={3} o={0.4} />
    <Mang d="M -52 -104 Q -48 -50 0 -50 L -4 -50 Q -40 -56 -42 -104 Z" />
  </g>
);

// ---------------------------------------------------------------- cái mẹt
// Gốc: giữa mẹt tre đan nhìn xiên; rộng 190, cao 60.
export const CaiMet: React.FC = () => (
  <g>
    <Eli cx={0} cy={4} rx={96} ry={28} f={TRE_TOI} />
    <Eli cx={0} cy={-2} rx={88} ry={24} f={TRE} />
    <clipPath id="met-tre"><ellipse cx={0} cy={-2} rx={86} ry={22} /></clipPath>
    <g clipPath="url(#met-tre)" stroke={TRE_TOI} strokeWidth={3} opacity={0.5}>
      {Array.from({length: 17}, (_, i) => <path key={i} d={`M ${-90 + i * 12} -26 L ${-70 + i * 12} 22`} fill="none" />)}
      {Array.from({length: 17}, (_, i) => <path key={`b${i}`} d={`M ${-70 + i * 12} -26 L ${-90 + i * 12} 22`} fill="none" />)}
    </g>
    <Eli cx={0} cy={-2} rx={88} ry={24} f="none" w={4} />
    <Mang d="M -88 -2 Q -88 -26 -60 -26 L -40 -26 Q -80 -22 -82 4 Z" />
  </g>
);

void GIAY; void DONG; void SU; void DO; void Vong; void VANG;

export const DO_BEP_AN = {
  daoBep: {C: () => <DaoBep />, nhan: 'dao bếp (dao phay)', khung: [-30, 30, -132, 62], nhom: 'bep-an'},
  thotGo: {C: () => <ThotGo />, nhan: 'thớt gỗ', khung: [-80, 80, -52, 52], nhom: 'bep-an'},
  noiNhom: {C: () => <NoiNhom />, nhan: 'nồi nhôm', khung: [-90, 90, -106, 4], nhom: 'bep-an'},
  chao: {C: () => <Chao />, nhan: 'chảo (nhìn từ trên)', khung: [-62, 62, -162, 46], nhom: 'bep-an'},
  muoi: {C: () => <Muoi />, nhan: 'muôi múc canh', khung: [-40, 40, -120, 54], nhom: 'bep-an'},
  roRau: {C: () => <RoRau />, nhan: 'rổ rau muống', khung: [-82, 82, -92, 4], nhom: 'bep-an'},
  duaCa: {C: () => <DuaCa />, nhan: 'đôi đũa cả', khung: [-16, 16, -114, 56], nhom: 'bep-an'},
  chaiRuou: {C: () => <ChaiRuou />, nhan: 'chai rượu', khung: [-26, 26, -118, 68], nhom: 'bep-an'},
  chaiNuocMam: {C: () => <ChaiNuocMam />, nhan: 'chai nước mắm', khung: [-30, 30, -78, 64], nhom: 'bep-an'},
  amSieuToc: {C: () => <AmSieuToc />, nhan: 'ấm siêu tốc', khung: [-108, 24, -84, 24], nhom: 'bep-an'},
  goiMi: {C: () => <GoiMi />, nhan: 'gói mì tôm', khung: [-62, 62, -46, 46], nhom: 'bep-an'},
  banhChung: {C: () => <BanhChung />, nhan: 'bánh chưng', khung: [-60, 60, -56, 56], nhom: 'bep-an'},
  naiChuoi: {C: () => <NaiChuoi />, nhan: 'nải chuối', khung: [-66, 66, -112, 26], nhom: 'bep-an'},
  diaXoi: {C: () => <DiaXoi />, nhan: 'đĩa xôi', khung: [-80, 80, -72, 4], nhom: 'bep-an'},
  quaBuoi: {C: () => <QuaBuoi />, nhan: 'quả bưởi', khung: [-56, 56, -78, 58], nhom: 'bep-an'},
  mamNguQua: {C: () => <MamNguQua />, nhan: 'mâm ngũ quả nhỏ', khung: [-90, 90, -122, 4], nhom: 'bep-an'},
  batComCung: {C: () => <BatComCung />, nhan: 'bát cơm cúng cắm đũa, trứng luộc', khung: [-54, 54, -170, 4], nhom: 'bep-an'},
  trungLuoc: {C: () => <TrungLuoc />, nhan: 'trứng luộc', khung: [-28, 28, -34, 34], nhom: 'bep-an'},
  gaLuoc: {C: () => <GaLuoc />, nhan: 'gà luộc trên đĩa', khung: [-106, 106, -128, 4], nhom: 'bep-an'},
  chenNuoc: {C: () => <ChenNuoc />, nhan: 'chén nước cúng', khung: [-40, 40, -44, 4], nhom: 'bep-an'},
  phichNuoc: {C: () => <PhichNuoc />, nhan: 'phích nước hoa đỏ', khung: [-94, 30, -128, 58], nhom: 'bep-an'},
  cocTraDa: {C: () => <CocTraDa />, nhan: 'cốc trà đá', khung: [-30, 30, -60, 56], nhom: 'bep-an'},
  baoGao: {C: () => <BaoGao />, nhan: 'bao gạo nhỏ', khung: [-48, 48, -116, 2], nhom: 'bep-an'},
  gioTrung: {C: () => <GioTrung />, nhan: 'giỏ trứng', khung: [-62, 62, -8, 108], nhom: 'bep-an'},
  chumNhan: {C: () => <ChumNhan />, nhan: 'chùm nhãn', khung: [-66, 66, -8, 108], nhom: 'bep-an'},
  boHuongBuoi: {C: () => <BoHuongBuoi />, nhan: 'bó hoa bưởi (hương bưởi)', khung: [-84, 84, -134, 26], nhom: 'bep-an'},
  hopCom: {C: () => <HopCom />, nhan: 'hộp cơm xốp (mở)', khung: [-74, 74, -78, 4], nhom: 'bep-an'},
  queKem: {C: () => <QueKem />, nhan: 'que kem', khung: [-32, 32, -122, 48], nhom: 'bep-an'},
  quatMo: {C: () => <QuatMo />, nhan: 'quạt mo cau', khung: [-56, 56, -192, 40], nhom: 'bep-an'},
  amSacThuoc: {C: () => <AmSacThuoc />, nhan: 'ấm đất sắc thuốc (quai xách)', khung: [-60, 76, -12, 102], nhom: 'bep-an'},
  sieuDat: {C: () => <SieuDat />, nhan: 'siêu đất cán gỗ', khung: [-96, 108, -68, 40], nhom: 'bep-an'},
  vaiDua: {C: () => <VaiDua />, nhan: 'vại dưa đậy bát, đè đá', khung: [-82, 82, -174, 4], nhom: 'bep-an'},
  loMuoi: {C: () => <LoMuoi />, nhan: 'lọ muối nút bần', khung: [-30, 30, -60, 40], nhom: 'bep-an'},
  gaoDua: {C: () => <GaoDua />, nhan: 'gáo dừa có cán', khung: [-56, 56, -122, 50], nhom: 'bep-an'},
  caiMet: {C: () => <CaiMet />, nhan: 'cái mẹt tre', khung: [-100, 100, -30, 36], nhom: 'bep-an'},
} satisfies Record<string, MonDo>;
