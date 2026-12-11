// Đạo cụ cầm tay nhóm 'do-dung': đồ dùng hằng ngày trong nhà, trên bàn, trong túi (2026-12-11).
// Quy ước như thay-anh.tsx: gốc ở điểm cầm (đồ đặt thì giữa đáy), cỡ người lớn s = 1, viền VIEN dày 5, màu phẳng.
import React from 'react';
import {Cn, DO, DO_TOI, DONG, DONG_TOI, Eli, GIAY, GIAY_TOI, GO, GO_TOI, KIM, Lua, Mang, Que, SU, TRE, TRE_TOI, VANG, VIEN, W} from './thay-anh';
import type {MonDo} from './kieu';

// ---------------------------------------------------------------- ấm trà sứ
// Gốc: giữa quai ấm (bàn tay nắm quai). Thân ấm bên trái quai, vòi hướng trái, nắp có núm; cao 70, rộng 150 kể cả vòi.
export const AmTra: React.FC = () => (
  <g>
    <path d="M -22 -26 Q 28 -34 26 4 Q 24 26 -22 20" fill="none" stroke={VIEN} strokeWidth={17} strokeLinecap="round" />
    <path d="M -22 -26 Q 28 -34 26 4 Q 24 26 -22 20" fill="none" stroke="#6f8f86" strokeWidth={8} strokeLinecap="round" />
    <Cn d="M -76 -4 L -102 -34 L -110 -30 L -90 6 Z" f="#6f8f86" w={4.5} />
    <Cn d="M -22 -34 Q -78 -50 -80 0 Q -78 40 -52 46 L -42 46 Q -22 46 -20 10 Z" f="#7fa097" />
    <Mang d="M -80 0 Q -78 -40 -50 -42 L -44 -34 Q -66 -30 -66 4 Q -66 30 -52 40 Q -78 36 -80 0 Z" />
    <Cn d="M -66 -38 L -36 -38 L -38 -46 L -64 -46 Z" f="#6f8f86" w={4} />
    <circle cx={-51} cy={-52} r={5.5} fill="#6f8f86" stroke={VIEN} strokeWidth={4} />
    <path d="M -74 4 Q -52 12 -28 4" fill="none" stroke={SU} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- cốc thủy tinh đựng nước
// Gốc: giữa đáy cốc. Cốc cao 66, rộng 46 ở miệng; nước trong lưng chừng.
export const Coc: React.FC<{nuoc?: boolean}> = ({nuoc = true}) => (
  <g>
    <Cn d="M -23 -66 L 23 -66 L 17 0 L -17 0 Z" f="#d2e4e8" />
    {nuoc ? <path d="M -21 -46 L 21 -46 L 17 -3 L -17 -3 Z" fill="#9cc4d4" /> : null}
    <path d="M -23 -66 L 23 -66 L 17 0 L -17 0 Z" fill="none" stroke={VIEN} strokeWidth={W} strokeLinejoin="round" />
    <Mang d="M -23 -66 L -13 -66 L -9 -4 L -17 0 Z" />
    <Eli cx={0} cy={-66} rx={23} ry={5} f="none" w={4} />
  </g>
);

// ---------------------------------------------------------------- bát cơm và đôi đũa
// Gốc: giữa đáy bát. Bát sứ trắng viền chàm rộng 90, cơm đầy, đôi đũa tre gác chéo ngang miệng chìa lên bên phải.
export const DuaBat: React.FC = () => (
  <g>
    <Cn d="M -16 -2 L 16 -2 L 14 2 L -14 2 Z" f={SU} w={4} />
    <Cn d="M -44 -40 Q -42 -6 -20 -2 L 20 -2 Q 42 -6 44 -40 Z" f={SU} />
    <Mang d="M -44 -40 Q -42 -6 -20 -2 L -14 -2 Q -34 -10 -34 -40 Z" />
    <path d="M -43 -26 Q 0 -18 43 -26" stroke="#3f5f9a" strokeWidth={4} fill="none" />
    <path d="M -34 -42 Q 0 -78 34 -42 Z" fill="#f6f1e2" stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
    <Eli cx={0} cy={-41} rx={44} ry={7} f="none" w={4.5} />
    <Que d="M -10 -50 L 58 -110" f={TRE} day={5.5} />
    <Que d="M -2 -46 L 66 -102" f={TRE_TOI} day={5.5} />
  </g>
);

// ---------------------------------------------------------------- rổ tre tròn
// Gốc: giữa đáy rổ. Rổ nông rộng 150, cao 44, đan nan ngang dọc, vành tre quấn quanh miệng.
export const Ro: React.FC = () => (
  <g>
    <Cn d="M -76 -34 Q -66 0 0 0 Q 66 0 76 -34 Z" f={TRE_TOI} />
    <path d="M -64 -24 Q 0 -14 64 -24 M -54 -12 Q 0 -4 54 -12" stroke={VIEN} strokeWidth={2.5} fill="none" opacity={0.55} />
    <path d="M -50 -30 L -36 -2 M -22 -30 L -14 -1 M 6 -30 L 8 0 M 32 -30 L 28 -1 M 56 -30 L 44 -4" stroke={VIEN} strokeWidth={2.5} fill="none" opacity={0.45} />
    <Mang d="M -76 -34 Q -66 0 0 0 L -2 -8 Q -50 -10 -60 -34 Z" />
    <Eli cx={0} cy={-34} rx={78} ry={13} f={TRE} />
    <ellipse cx={0} cy={-34} rx={66} ry={9} fill="#a8803f" />
  </g>
);

// ---------------------------------------------------------------- quạt nan
// Gốc: chỗ nắm cán. Cán tre dài 40 ở dưới, mặt quạt tròn rộng 124 phía trên, nan tỏa ra, giấy vàng nhạt viền tre.
export const QuatNan: React.FC = () => (
  <g>
    <Cn d="M -5 34 L 5 34 L 5 -26 L -5 -26 Z" f={TRE_TOI} w={4.5} />
    <circle cx={0} cy={-90} r={64} fill={GIAY_TOI} stroke={VIEN} strokeWidth={W} />
    <path d="M 0 -26 L 0 -154 M 0 -26 L -34 -146 M 0 -26 L 34 -146 M 0 -26 L -58 -126 M 0 -26 L 58 -126 M 0 -26 L -64 -90 M 0 -26 L 64 -90" stroke={VIEN} strokeWidth={2.5} opacity={0.45} />
    <circle cx={0} cy={-90} r={64} fill="none" stroke={TRE_TOI} strokeWidth={6} />
    <circle cx={0} cy={-90} r={64} fill="none" stroke={VIEN} strokeWidth={2} />
    <Mang d="M -64 -90 A 64 64 0 0 1 0 -154 L 0 -90 Z" />
    <circle cx={0} cy={-90} r={9} fill={DO} stroke={VIEN} strokeWidth={3.5} />
  </g>
);

// ---------------------------------------------------------------- ô hoa (ô xòe)
// Gốc: chỗ nắm cán. Cán thẳng từ y = 40 tới đỉnh y = -206, mặt ô xòe rộng 230 viền lượn sóng, múi đỏ xen kem.
export const OHoa: React.FC = () => {
  const x = [-114, -76, -38, 0, 38, 76, 114];
  return (
    <g>
      <path d="M 0 22 L 0 -150" stroke={VIEN} strokeWidth={13} strokeLinecap="round" />
      <path d="M 0 22 L 0 -150" stroke={GO} strokeWidth={6} strokeLinecap="round" />
      <path d="M 0 22 Q 0 46 -20 46 Q -30 46 -30 36" fill="none" stroke={VIEN} strokeWidth={15} strokeLinecap="round" />
      <path d="M 0 22 Q 0 46 -20 46 Q -30 46 -30 36" fill="none" stroke={GO_TOI} strokeWidth={8} strokeLinecap="round" />
      {x.slice(0, 6).map((a, i) => {
        const b = x[i + 1];
        const m = (a + b) / 2;
        return (
          <path key={i} d={`M 0 -206 Q ${a * 0.9} -200 ${a} -140 Q ${m} -124 ${b} -140 Q ${b * 0.9} -200 0 -206 Z`}
            fill={i % 2 ? '#e8dcc0' : '#b8322e'} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
        );
      })}
      <path d="M -114 -140 Q -95 -150 -76 -140 M -76 -140 Q -57 -150 -38 -140" stroke="none" />
      <Mang d="M 0 -206 Q -100 -200 -114 -140 Q -95 -126 -76 -140 Q -70 -196 0 -206 Z" />
      <circle cx={0} cy={-208} r={5} fill={DONG} stroke={VIEN} strokeWidth={3.5} />
    </g>
  );
};

// ---------------------------------------------------------------- ví da
// Gốc: giữa mép dưới (bàn tay cầm). Ví nâu gập đôi 92 x 60, đường chỉ khâu, khóa bấm đồng, mép tiền chìa ra phía trên.
export const Vi: React.FC = () => (
  <g>
    <Cn d="M -32 -56 L 14 -56 L 14 -66 L -32 -66 Z" f="#7a9a6a" w={4} />
    <Cn d="M -46 0 L 46 0 L 46 -60 L -46 -60 Z" f="#6b3e26" />
    <Mang d="M -46 0 L -46 -60 L -34 -60 L -34 0 Z" sang={false} />
    <rect x={-40} y={-54} width={80} height={48} fill="none" stroke="#c9a46a" strokeWidth={2.5} strokeDasharray="5 4" />
    <Cn d="M -46 -60 L 46 -60 L 46 -38 L -46 -38 Z" f="#7e4a2e" w={4} />
    <circle cx={0} cy={-38} r={6.5} fill={DONG} stroke={VIEN} strokeWidth={3.5} />
  </g>
);

// ---------------------------------------------------------------- túi xách
// Gốc: giữa quai (bàn tay xách). Quai da cong lên, túi thân thang treo dưới rộng 124, cao 86, khóa đồng.
export const TuiXach: React.FC = () => (
  <g>
    <path d="M -34 36 Q -34 -18 0 -18 Q 34 -18 34 36" fill="none" stroke={VIEN} strokeWidth={13} strokeLinecap="round" />
    <path d="M -34 36 Q -34 -18 0 -18 Q 34 -18 34 36" fill="none" stroke="#5e2a20" strokeWidth={6} strokeLinecap="round" />
    <Cn d="M -52 30 L 52 30 L 66 112 Q 0 122 -66 112 Z" f="#8a3b2e" />
    <Mang d="M -52 30 L -36 30 L -48 116 L -66 112 Z" sang={false} />
    <Cn d="M -54 30 L 54 30 L 52 52 L -52 52 Z" f="#a04a3a" w={4} />
    <Cn d="M -9 44 L 9 44 L 9 62 L -9 62 Z" f={DONG} w={3.5} />
    <circle cx={0} cy={54} r={2.5} fill={VIEN} />
  </g>
);

// ---------------------------------------------------------------- đèn bão
// Gốc: vòng xách trên đỉnh. Cao 190: nắp thoáng y 8..30, bóng thủy tinh 30..120 giữa hai thanh khung, bình dầu 120..160. `bat`: có lửa tại (0, 106).
export const DenBao: React.FC<{bat?: boolean; seed?: string}> = ({bat = true, seed = 'denbao'}) => (
  <g>
    <path d="M -30 34 Q 0 -30 30 34" fill="none" stroke={VIEN} strokeWidth={9} strokeLinecap="round" />
    <path d="M -30 34 Q 0 -30 30 34" fill="none" stroke="#6b7468" strokeWidth={3.5} strokeLinecap="round" />
    <Cn d="M -18 30 Q -18 10 0 8 Q 18 10 18 30 Z" f="#3f4a40" />
    <Cn d="M -26 40 L 26 40 L 20 30 L -20 30 Z" f="#556055" w={4} />
    <Cn d="M -28 42 Q -34 80 -24 120 L 24 120 Q 34 80 28 42 Z" f="#d2e4e8" />
    <Mang d="M -28 42 Q -34 80 -24 120 L -14 120 Q -22 80 -18 42 Z" />
    <path d="M -28 42 L -24 120 M 28 42 L 24 120" stroke={VIEN} strokeWidth={5} fill="none" />
    <Cn d="M -34 120 L 34 120 L 38 136 L -38 136 Z" f="#556055" w={4.5} />
    <Cn d="M -38 136 Q -44 160 -30 168 L 30 168 Q 44 160 38 136 Z" f="#3f4a40" />
    <path d="M 40 150 L 54 150" stroke={VIEN} strokeWidth={9} strokeLinecap="round" />
    <circle cx={58} cy={150} r={7} fill="#556055" stroke={VIEN} strokeWidth={3.5} />
    {bat ? <Lua x={0} y={116} k={1.5} seed={seed} /> : null}
  </g>
);

// ---------------------------------------------------------------- bao diêm
// Gốc: giữa bao (bốn ngón kẹp). Hộp 76 x 44, nắp ngoài đỏ nhãn kem, ngăn kéo ra một đoạn có mấy que; `que`: một que đang cháy chìa ra.
export const BaoDiem: React.FC<{que?: boolean}> = ({que = false}) => (
  <g>
    <Cn d="M -10 -6 L 36 -6 L 36 12 L -10 12 Z" f="#c9a46a" w={4.5} />
    {[0, 8, 16, 24].map((x) => <rect key={x} x={x - 6} y={-18} width={4.5} height={14} fill="#c9a46a" stroke={VIEN} strokeWidth={2.2} />)}
    {[0, 8, 16, 24].map((x) => <circle key={x} cx={x - 3.7} cy={-20} r={3.6} fill={DO_TOI} stroke={VIEN} strokeWidth={2.2} />)}
    <Cn d="M -38 -22 L 24 -22 L 24 20 L -38 20 Z" f="#b8262d" />
    <rect x={-30} y={-14} width={46} height={26} fill={GIAY} stroke={VIEN} strokeWidth={3} />
    <path d="M -22 -2 h 30 M -22 6 h 18" stroke={DO_TOI} strokeWidth={3.5} strokeLinecap="round" />
    <Mang d="M -38 -22 L -38 20 L -28 20 L -28 -22 Z" sang={false} />
    {que ? (
      <g>
        <Que d="M 30 -30 L 50 -78" f="#d9b878" day={4} />
        <circle cx={31} cy={-32} r={4.5} fill={DO} stroke={VIEN} strokeWidth={2.5} />
        <Lua x={52} y={-76} k={0.8} seed="diem" />
      </g>
    ) : null}
  </g>
);

// ---------------------------------------------------------------- bật lửa (kiểu zippo)
// Gốc: giữa thân (ngón cái và ngón trỏ kẹp). Thân thép 44 x 62, nắp mở ngửa ra sau, ống chắn gió. `chay`: có lửa tại (0, -86).
export const BatLua: React.FC<{chay?: boolean; seed?: string}> = ({chay = true, seed = 'batlua'}) => (
  <g>
    <Cn d="M -22 -24 L 22 -24 L 22 32 Q 22 38 16 38 L -16 38 Q -22 38 -22 32 Z" f="#b8bdc4" />
    <Mang d="M -22 -24 L -10 -24 L -10 38 L -16 38 Q -22 38 -22 32 Z" />
    <path d="M -22 -2 L 22 -2" stroke={VIEN} strokeWidth={3} opacity={0.6} />
    <Cn d="M -17 -24 L 17 -24 L 17 -60 Q 0 -66 -17 -60 Z" f="#9aa0a8" w={4.5} />
    {[-48, -38, -28].map((y) => <path key={y} d={`M -17 ${y} L 17 ${y}`} stroke={VIEN} strokeWidth={0} />)}
    {[-10, -2, 6, 14].map((x) => <circle key={x} cx={x} cy={-46} r={2.2} fill={VIEN} />)}
    <Cn d="M -22 -24 L -34 -48 L -22 -62 L -6 -46 Z" f="#b8bdc4" w={4.5} />
    {chay ? <Lua x={0} y={-62} k={1.1} seed={seed} /> : null}
  </g>
);

// ---------------------------------------------------------------- máy ảnh cũ
// Gốc: giữa thân (hai tay ôm hai bên). Thân đen bọc da 120 x 74, nắp bạc, ống kính tròn bán kính 28, cửa ngắm và nút chụp phía trên.
export const MayAnhCu: React.FC = () => (
  <g>
    <Cn d="M -60 -34 L 60 -34 L 60 40 L -60 40 Z" f="#2e2f35" />
    <Cn d="M -60 -34 L 60 -34 L 60 -12 L -60 -12 Z" f="#b8bdc4" w={4.5} />
    <Cn d="M -40 -34 L -24 -34 L -24 -46 L -40 -46 Z" f="#6b6e75" w={4} />
    <Cn d="M 28 -34 L 46 -34 L 46 -42 L 28 -42 Z" f={DO} w={4} />
    <rect x={-52} y={-6} width={26} height={16} fill="#1b1c21" stroke={VIEN} strokeWidth={3} />
    <circle cx={6} cy={10} r={32} fill="#1b1c21" stroke={VIEN} strokeWidth={W} />
    <circle cx={6} cy={10} r={24} fill="#3a4a5a" stroke={VIEN} strokeWidth={4} />
    <circle cx={6} cy={10} r={12} fill="#161c24" stroke={VIEN} strokeWidth={3} />
    <path d="M -8 0 Q -2 -8 8 -8" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.5} />
    <Mang d="M -60 -12 L -60 40 L -48 40 L -48 -12 Z" />
  </g>
);

// ---------------------------------------------------------------- radio cũ
// Gốc: giữa đáy (hai tay nâng hoặc đặt bàn). Hộp gỗ 130 x 84: loa lưới bên trái, ô số có kim đỏ bên phải, hai núm vặn, ăng ten chĩa chéo lên.
export const RadioCu: React.FC = () => (
  <g>
    <Que d="M 46 -84 L 84 -168" f={KIM} day={3.5} />
    <circle cx={85} cy={-170} r={4} fill={KIM} stroke={VIEN} strokeWidth={2.5} />
    <Cn d="M -66 0 L 66 0 L 66 -84 L -66 -84 Z" f="#7a4a2a" />
    <Mang d="M -66 0 L -66 -84 L -54 -84 L -54 0 Z" sang={false} />
    <rect x={-56} y={-72} width={56} height={60} fill="#c9a46a" stroke={VIEN} strokeWidth={4} />
    {[-62, -52, -42, -32, -22].map((y) => <path key={y} d={`M -56 ${y} L 0 ${y}`} stroke={VIEN} strokeWidth={3} opacity={0.65} />)}
    <rect x={8} y={-72} width={50} height={26} fill={GIAY} stroke={VIEN} strokeWidth={4} />
    <path d="M 14 -66 L 14 -52 M 24 -66 L 24 -52 M 34 -66 L 34 -52 M 44 -66 L 44 -52" stroke={VIEN} strokeWidth={2} opacity={0.6} />
    <path d="M 30 -74 L 30 -44" stroke={DO} strokeWidth={3.5} />
    <circle cx={22} cy={-26} r={9} fill="#2e2a26" stroke={VIEN} strokeWidth={3.5} />
    <circle cx={46} cy={-26} r={9} fill="#2e2a26" stroke={VIEN} strokeWidth={3.5} />
    <path d="M 22 -34 L 22 -26 M 46 -34 L 46 -26" stroke="#c9c9c4" strokeWidth={2.5} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- đồng hồ quả quýt
// Gốc: đầu dây xích (ngón tay kẹp). Xích rủ dài 56, đồng hồ tròn bán kính 36 treo dưới, mặt kem số la mã, hai kim.
export const DongHoQuaQuyt: React.FC<{gio?: number; phut?: number}> = ({gio = 10, phut = 10}) => {
  const cy = 98, g = ((gio % 12) + phut / 60) * 30, p = phut * 6;
  return (
    <g>
      <path d="M 0 0 L -6 10 L 6 20 L -6 30 L 6 40 L 0 50" fill="none" stroke={VIEN} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L -6 10 L 6 20 L -6 30 L 6 40 L 0 50" fill="none" stroke={DONG} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <Cn d="M -8 52 L 8 52 L 8 62 L -8 62 Z" f={DONG_TOI} w={4} />
      <circle cx={0} cy={cy} r={38} fill={DONG} stroke={VIEN} strokeWidth={W} />
      <circle cx={0} cy={cy} r={30} fill={GIAY} stroke={VIEN} strokeWidth={3.5} />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M 0 ${cy - 26} L 0 ${cy - (i % 3 === 0 ? 20 : 23)}`} transform={`rotate(${i * 30} 0 ${cy})`} stroke={VIEN} strokeWidth={i % 3 === 0 ? 3 : 2} />)}
      <path d={`M 0 ${cy} L 0 ${cy - 17}`} transform={`rotate(${g} 0 ${cy})`} stroke={VIEN} strokeWidth={4} strokeLinecap="round" />
      <path d={`M 0 ${cy} L 0 ${cy - 25}`} transform={`rotate(${p} 0 ${cy})`} stroke={VIEN} strokeWidth={2.8} strokeLinecap="round" />
      <circle cx={0} cy={cy} r={3} fill={DO_TOI} />
      <Mang d={`M -38 ${cy} A 38 38 0 0 1 0 ${cy - 38} L 6 ${cy - 30} Q -26 ${cy - 24} -30 ${cy + 4} Z`} />
    </g>
  );
};

void DO; void GIAY_TOI; void GO; void VANG; void TRE;

export const DO_DUNG = {
  amTra: {C: () => <AmTra />, nhan: 'ấm trà sứ', khung: [-112, 34, -58, 48], nhom: 'do-dung'},
  coc: {C: () => <Coc />, nhan: 'cốc thủy tinh', khung: [-25, 25, -72, 2], nhom: 'do-dung'},
  duaBat: {C: () => <DuaBat />, nhan: 'bát cơm và đũa', khung: [-46, 70, -112, 4], nhom: 'do-dung'},
  ro: {C: () => <Ro />, nhan: 'rổ tre', khung: [-80, 80, -48, 2], nhom: 'do-dung'},
  quatNan: {C: () => <QuatNan />, nhan: 'quạt nan', khung: [-66, 66, -156, 36], nhom: 'do-dung'},
  oHoa: {C: () => <OHoa />, nhan: 'ô hoa xòe', khung: [-116, 116, -214, 52], nhom: 'do-dung'},
  vi: {C: () => <Vi />, nhan: 'ví da', khung: [-48, 48, -68, 2], nhom: 'do-dung'},
  tuiXach: {C: () => <TuiXach />, nhan: 'túi xách', khung: [-68, 68, -22, 120], nhom: 'do-dung'},
  denBao: {C: () => <DenBao />, nhan: 'đèn bão', khung: [-60, 64, -18, 170], nhom: 'do-dung'},
  baoDiem: {C: () => <BaoDiem que />, nhan: 'bao diêm (một que cháy)', khung: [-40, 62, -100, 22], nhom: 'do-dung'},
  batLua: {C: () => <BatLua />, nhan: 'bật lửa', khung: [-36, 24, -100, 40], nhom: 'do-dung'},
  mayAnhCu: {C: () => <MayAnhCu />, nhan: 'máy ảnh cũ', khung: [-62, 62, -48, 44], nhom: 'do-dung'},
  radioCu: {C: () => <RadioCu />, nhan: 'radio cũ', khung: [-68, 92, -174, 2], nhom: 'do-dung'},
  dongHoQuaQuyt: {C: () => <DongHoQuaQuyt />, nhan: 'đồng hồ quả quýt', khung: [-40, 40, -4, 138], nhom: 'do-dung'},
} satisfies Record<string, MonDo>;
