// Đồ nhỏ của pa001, đợt vẽ theo bảng cảnh (2026-12-21): giấy tờ, đồ cầm tay, đồ của chương 6 tới 9. Quy ước như pha-an.tsx.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CHAM, CHI, Chu, MUC, Net, To} from './pha-an';
import {Cn, DO, DONG, DONG_TOI, Eli, GIAY, GIAY_TOI, GO, GO_TOI, KIM, Mang, VANG, VIEN} from './thay-anh';
import type {MonDo} from './kieu';

// Dòng chữ viết tay không đọc được: n nét sóng
const Song: React.FC<{x: number; y: number; n: number; c?: string; w?: number}> = ({x, y, n, c = MUC, w = 1.8}) => (
  <Net d={`M ${x} ${y} ${Array.from({length: n}, (_, k) => `q 2 ${k % 3 ? -6 : -9} 4.4 0 t 4.4 0`).join(' ')}`} c={c} w={w} />
);

// Mẩu giấy sư phụ để lại, hai dòng. Gốc: giữa đáy
const MauGiay: React.FC = () => (
  <g>
    <Cn d="M -92 -92 L 90 -98 L 94 -4 L -88 2 Z" f="#f4efdf" w={4} />
    <Net d="M 1 -95 L 3 -1" c={GIAY_TOI} w={2.5} />
    <g transform="rotate(-1.6)"><Chu x={-80} y={-60} s={13.2} c={MUC} nghieng>Đến nhà bà cụ trước đi.</Chu><Chu x={-80} y={-30} s={13.2} c={MUC} nghieng>Chuyện đêm qua để chiều.</Chu></g>
  </g>
);
// Bó bìa giấy mủn buộc dây. Gốc: giữa đáy
const BoBia: React.FC = () => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((i) => <Cn key={i} d={`M ${-88 + (i % 2) * 8} ${-i * 15} l ${166 - (i % 3) * 8} ${i % 2 ? -3 : 2} l ${i % 2 ? 5 : -4} -15 L ${-84 + (i % 2) * 6} ${-15 - i * 15} Z`} f={['#b98d5b', '#a87d4e', '#c49a69'][i % 3]} w={4} />)}
    <Net d="M -70 -7 h 40 M 20 -22 h 44 M -60 -52 h 60 M 10 -66 h 50" c="#8a6339" w={2.5} />
    <Net d="M -36 2 L -34 -92 M 38 2 L 36 -92" c="#eee3c6" w={5} /><Net d="M -34 -92 Q 0 -112 36 -92 M 0 -101 l -14 -14 M 0 -101 l 15 -12" c={VIEN} w={3.5} />
  </g>
);
// Xấp cuống gửi bảo đảm buộc dây chun, tờ trên đọc được "Thượng Oa". Gốc: giữa đáy
const XapCuong: React.FC = () => (
  <g>
    {[4, 3, 2, 1].map((i) => <Cn key={i} d={`M ${-96 + i * 2} ${-88 + i * 4} h 188 v 88 h -188 Z`} f={i % 2 ? '#e3d6b4' : GIAY} w={3} />)}
    <Cn d="M -96 -90 H 92 V -2 H -96 Z" f="#f3ead0" w={4} />
    <Chu x={-84} y={-72} s={10} dam c={DO}>CUỐNG GỬI BẢO ĐẢM</Chu>
    <Chu x={-84} y={-50} s={9}>Người nhận:</Chu><Song x={-28} y={-51} n={9} />
    <Chu x={-84} y={-22} s={9}>Nơi nhận:</Chu><Chu x={-40} y={-20} s={17} c={MUC} nghieng dam>Thượng Oa</Chu>
    <circle cx={54} cy={-70} r={13} fill="none" stroke={DO} strokeWidth={2.4} opacity={0.75} />
    <Net d="M 78 -92 V 14" w={9} /><Net d="M 78 -92 V 14" c="#c98a4a" w={4.5} />
  </g>
);
// Cặp lồng nhôm hai ngăn có quai. Gốc: giữa đáy
const CapLong: React.FC = () => (
  <g>
    <Net d="M -46 -74 V -128 Q -46 -146 -28 -146 H 28 Q 46 -146 46 -128 V -74" w={13} /><Net d="M -46 -74 V -128 Q -46 -146 -28 -146 H 28 Q 46 -146 46 -128 V -74" c={KIM} w={6} />
    <Cn d="M -44 -52 H 44 V -8 Q 44 0 34 0 H -34 Q -44 0 -44 -8 Z" f="#c3c7cd" /><Cn d="M -44 -98 H 44 V -52 H -44 Z" f="#d2d5da" />
    <Cn d="M -49 -100 Q -46 -118 0 -119 Q 46 -118 49 -100 Z" f={KIM} /><Eli cx={0} cy={-122} rx={9} ry={6} f="#8d9198" w={3.5} />
    <Net d="M -49 -52 H 49" w={4} /><Mang d="M -34 -94 H -20 V -6 H -34 Z" /><Net d="M 14 -30 q 6 5 12 0" c="#8d9198" w={3} />
    <Cn d="M -22 -154 H 22 V -139 H -22 Z" f={GO} w={4} />
  </g>
);
// Bút chì gỗ. Gốc: chỗ ngón tay cầm, ngòi xuống dưới
const ButChi: React.FC = () => (
  <g>
    <Cn d="M -9 -110 H 9 V 26 H -9 Z" f="#b5493a" w={4} /><Net d="M -2 -106 V 24" c="#d9796a" w={4} />
    <Cn d="M -9 -110 H 9 V -124 Q 0 -130 -9 -124 Z" f="#8f959d" w={4} />
    <Cn d="M -9 26 Q -4 31 0 26 Q 4 31 9 26 L 2 54 H -2 Z" f="#e3bf8c" w={4} /><Cn d="M -3.5 46 H 3.5 L 0 60 Z" f="#2b2b31" w={2} />
  </g>
);
// Sổ vẽ gói trong vải dầu, một góc mở. Gốc: giữa gói
const SoBocVai: React.FC = () => (
  <g>
    <Cn d="M -84 -56 H 84 V 58 H -84 Z" f="#6a4a34" /><Cn d="M -70 -46 H 78 V 46 H -70 Z" f="#7d5a40" w={3} />
    <Cn d="M -102 -58 Q -40 -66 4 -58 L 50 4 L 20 66 Q -50 72 -104 60 Q -110 0 -102 -58 Z" f="#5a6350" />
    <Cn d="M 4 -58 Q 24 -40 50 4 Q 20 -6 -4 -8 Q 6 -34 4 -58 Z" f="#7d8870" w={4} />
    <Cn d="M 20 66 Q 60 74 104 58 L 102 26 Q 60 38 34 30 Z" f="#4e5745" />
    <Net d="M -88 -34 Q -50 -20 -20 -30 M -90 10 Q -50 24 -10 12 M -80 42 Q -40 50 -6 40" c="#3c4437" w={3} /><Mang d="M -92 -48 Q -60 -56 -30 -54 L -44 -40 Q -70 -42 -90 -34 Z" />
  </g>
);
// Tờ giấy gấp tư: chín đám tang, sáu dòng đã gạch, dòng bảy nhà họ Tôn còn nguyên. Gốc: giữa đáy
const ChinDamTang: React.FC = () => (
  <To f="#f1ead6">
    <Net d="M 0 -198 V -2 M -73 -100 H 73" c={GIAY_TOI} w={3} />
    {Array.from({length: 9}, (_, i) => {
      const y = -178 + i * 20.5;
      return (
        <g key={i}>
          <Chu x={-64} y={y} s={11} c={MUC} nghieng>{i + 1}.</Chu>
          {i === 6 ? <Chu x={-46} y={y + 1} s={16} c={MUC} nghieng dam>nhà họ Tôn</Chu> : <Song x={-46} y={y - 1} n={[9, 7, 10, 8, 9, 6, 0, 8, 7][i]} />}
          {i < 6 ? <Net d={`M -68 ${y - 4} L ${36 + (i % 3) * 9} ${y - 6 + (i % 2) * 3}`} c="#1f2740" w={3} /> : null}
        </g>
      );
    })}
  </To>
);
// Tờ giấy vẽ, dùng chung cho hai hình bút chì rời
const GiayVe: React.FC<{children: React.ReactNode}> = ({children}) => <g><Cn d="M -84 -184 L 82 -188 L 86 -2 L -82 2 Z" f="#f1ead6" w={4} />{children}</g>;
// Người đi xe đen: cằm nhọn, tóc chải ngược, bút cài túi áo ngực
const HinhVeLaiXe: React.FC = () => (
  <GiayVe>
    <Net d="M -34 -130 Q -34 -104 -14 -84 L 0 -74 L 14 -84 Q 34 -104 34 -130" c={CHI} w={3.5} />
    <path d="M -35 -126 Q -44 -166 0 -170 Q 46 -168 35 -126 Q 30 -146 18 -150 Q -6 -152 -24 -146 Q -32 -140 -35 -126 Z" fill={CHI} opacity={0.88} /><Net d="M -22 -148 Q -12 -162 8 -166 M -8 -150 Q 4 -162 22 -160 M 10 -150 Q 20 -156 28 -152" c="#f1ead6" w={2} />
    <Net d="M -22 -124 L -8 -122 M 8 -122 L 22 -124 M 0 -118 L -4 -104 H 2 M -10 -93 Q 0 -90 11 -95" c={CHI} w={2.8} /><circle cx={-14} cy={-115} r={2.8} fill={CHI} /><circle cx={14} cy={-115} r={2.8} fill={CHI} />
    <Net d="M -10 -78 V -66 L -44 -56 Q -62 -50 -66 -8 M 10 -78 V -66 L 44 -56 Q 62 -50 66 -8 M -10 -66 L 0 -50 L 10 -66 M 0 -50 V -8" c={CHI} w={3} />
    <Net d="M 18 -40 H 46 V -14 H 18 Z" c={CHI} w={2.6} /><Net d="M 36 -52 V -28" c="#26262b" w={5.5} /><Net d="M 40 -50 V -38" c="#26262b" w={2} />
  </GiayVe>
);
// Cây kèn đám ma ông thợ vẽ ở góc giấy, loe như hoa loa kèn
const HinhVeKen: React.FC = () => (
  <GiayVe>
    <g transform="translate(-6 -92) rotate(28)">
      <Net d="M -4 -70 H 4 M 0 -70 V -58 M -7 -58 H 7 L 12 24 H -12 Z" c={CHI} w={3.2} />{[-44, -28, -12, 4].map((y) => <circle key={y} cx={0} cy={y} r={3.2} fill={CHI} />)}
      <Net d="M -12 24 Q -14 48 -42 66 Q 0 84 42 66 Q 14 48 12 24 M -42 66 Q 0 52 42 66" c={CHI} w={3.5} /><Net d="M -6 32 L -16 60 M 2 32 L 4 58 M 8 32 L 24 60" c={CHI} w={1.8} />
    </g>
    <Net d="M 44 -128 l 16 -10 M 48 -112 h 18 M -66 -40 l -8 12 M 30 -26 l 12 10" c={CHI} w={2} o={0.6} />
  </GiayVe>
);
// Gói lạc rang giấy báo, miệng mở. Gốc: giữa đáy
const GoiLac: React.FC = () => (
  <g>
    <Cn d="M -46 -72 L 46 -76 L 30 0 H -30 Z" f="#d8d2c0" /><Net d="M -30 -50 H 10 M -28 -40 H 24 M -26 -30 H 4 M -23 -20 H 20 M -20 -11 H 12" c="#8f8a7c" w={2.6} />
    {[[-28, -76], [-10, -82], [9, -80], [27, -78], [-18, -88], [2, -92], [18, -89]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 37})`}><Eli cx={0} cy={0} rx={11} ry={8} f={i % 3 ? '#a5432f' : '#c46a45'} w={3} /></g>)}
    <Cn d="M -48 -72 Q -24 -60 0 -70 Q 24 -60 48 -76 L 44 -58 Q 20 -48 0 -56 Q -24 -48 -44 -54 Z" f="#ebe5d4" w={4} />
    {[[56, -8, 20], [-52, -7, -30]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><Eli cx={0} cy={0} rx={11} ry={8} f="#a5432f" w={3} /></g>)}
  </g>
);
// Túi vải nhỏ của lò, buộc dây, nhãn ghi lò ba. Gốc: giữa đáy
const TuiNhanLo: React.FC = () => (
  <g>
    <Cn d="M -18 -96 Q -40 -122 -30 -130 Q 0 -118 32 -130 Q 40 -120 18 -96 Z" f="#bcae8e" />
    <Cn d="M -18 -94 Q -66 -72 -62 -24 Q -58 2 0 2 Q 58 2 62 -24 Q 66 -72 18 -94 Z" f="#cdbf9f" /><Net d="M -8 -88 Q -26 -60 -24 -30 M 10 -88 Q 30 -62 34 -36" c="#9a8c6c" w={3} />
    <Net d="M -20 -95 Q 0 -88 20 -95" w={9} /><Net d="M -20 -95 Q 0 -88 20 -95" c="#8a5a34" w={4} /><Net d="M 14 -92 Q 30 -84 34 -72" c={VIEN} w={3} />
    <g transform="translate(36 -48) rotate(-6)"><Cn d="M -44 -26 H 34 L 46 -14 V 32 H -44 Z" f="#f4efdf" w={4} /><Eli cx={32} cy={-14} rx={4} ry={4} f="#8d8570" w={2} /><Chu x={-37} y={0} s={24} dam c={MUC}>LÒ 3</Chu><Song x={-36} y={18} n={6} w={2.2} /></g>
  </g>
);
// Trang sổ phòng mổ: ô người nhà không có chữ ký, chỉ có dấu vân tay mờ. Gốc: giữa đáy
const SoPhongMo: React.FC = () => (
  <To f="#eee9da">
    <Chu x={0} y={-180} s={10.5} dam giua>SỔ PHÒNG MỔ</Chu>
    {[['Họ tên:', 'Đậu Bình An'], ['Giới tính:', 'nam'], ['Lý do:', 'ngã giàn giáo'], ['Chẩn đoán:', 'gãy xương đùi phải'], ['Số nẹp:', '7 1 4 0 8']].map(([a, b], i) => <g key={a}><Chu x={-66} y={-156 + i * 18} s={8}>{a}</Chu><Chu x={-18} y={-157 + i * 18} s={9.5} c={MUC} nghieng>{b}</Chu>{CHAM(-20, 66, -153 + i * 18)}</g>)}
    <path d="M -66 -64 H 66 V -10 H -66 Z" fill="none" stroke={VIEN} strokeWidth={2} /><Chu x={-60} y={-52} s={8}>Người nhà ký:</Chu>
    <g transform="translate(26 -36) rotate(10)" opacity={0.62}>{[3, 6.5, 10, 13.5].map((r) => <ellipse key={r} cx={0} cy={0} rx={r} ry={r * 1.4} fill="none" stroke={DO} strokeWidth={1.7} strokeDasharray={`${r * 1.7} ${2 + r * 0.45}`} />)}<Net d="M -9 13 Q 0 7 9 12" c={DO} w={1.5} /></g>
  </To>
);
// Danh thiếp của Quách Hưng. Gốc: giữa thẻ
const DanhThiep: React.FC = () => (
  <g>
    <Cn d="M -88 -50 H 88 V 50 H -88 Z" f="#f6f2e6" w={4} /><path d="M -86 -48 H 86 V -34 H -86 Z" fill="#23232a" /><path d="M -86 -34 H 86 V -30 H -86 Z" fill={VANG} />
    <Chu x={0} y={2} s={20} dam giua>QUÁCH HƯNG</Chu><Chu x={0} y={20} s={10.5} giua>Tang lễ trọn gói</Chu><Net d="M -50 35 H 50" c="#8d8877" w={3} />
  </g>
);
// Điếu thuốc đang cháy. Gốc: chỗ ngón tay kẹp (đầu lọc), đầu cháy sang phải. dai: phần còn lại, 1 là mới châm, 0,2 là sắp cháy tới tay
export const DieuThuoc: React.FC<{dai?: number}> = ({dai = 1}) => {
  const f = useCurrentFrame(), L = 14 + 62 * dai;
  return (
    <g>
      <Cn d={`M 10 -7 H ${L} V 7 H 10 Z`} f="#f4f1e8" w={4} /><Cn d="M -20 -7 H 12 V 7 H -20 Z" f="#d09a58" w={4} />
      <Cn d={`M ${L} -7 h 7 q 4 7 0 14 h -7 Z`} f="#8b8782" w={3} /><circle cx={L + 3} cy={0} r={4.5} fill="#ff8a3a" opacity={0.75 + Math.sin(f / 9) * 0.25} />
      <path d={`M ${L + 6} -10 q ${10 + Math.sin(f / 14) * 6} -20 0 -40 t ${Math.sin(f / 18) * 10} -44`} fill="none" stroke="#c9ccd2" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};
// Bằng khen lồng khung kính. Gốc: giữa khung
export const BangKhen: React.FC = () => (
  <g>
    <Cn d="M -116 -84 H 116 V 84 H -116 Z" f="#7a3f26" /><Cn d="M -102 -70 H 102 V 70 H -102 Z" f="#f5e7bd" w={3} /><path d="M -93 -61 H 93 V 61 H -93 Z" fill="none" stroke={DO} strokeWidth={3} />
    <Chu x={0} y={-32} s={23} dam giua c={DO}>BẰNG KHEN</Chu><Chu x={0} y={-8} s={13} giua>Gia đình</Chu><Chu x={0} y={14} s={19} dam giua>HIẾU THUẬN</Chu>
    <Net d="M -70 38 H -10 M -70 48 H -26" c="#9b8c62" w={3} /><circle cx={56} cy={40} r={15} fill="none" stroke={DO} strokeWidth={3} opacity={0.8} />
    <path d="M -102 -70 H -40 L -86 70 H -102 Z" fill="#fff" opacity={0.2} />
  </g>
);
// Đĩa hạt dưa. Gốc: giữa đáy
export const DiaHatDua: React.FC = () => (
  <g>
    <Cn d="M -78 -30 Q -60 0 -28 0 H 28 Q 60 0 78 -30 Z" f="#ece8de" /><Eli cx={0} cy={-30} rx={78} ry={15} f="#dcd6c6" /><path d="M -58 -30 Q -30 -62 2 -60 Q 34 -60 58 -30 Q 0 -18 -58 -30 Z" fill="#35292a" stroke={VIEN} strokeWidth={4} />
    {Array.from({length: 19}, (_, i) => { const k = i % 7, r = Math.floor(i / 7); return <g key={i} transform={`translate(${-40 + k * 13 + r * 5} ${-31 - r * 10 - (3 - Math.abs(k - 3)) * 2}) rotate(${(i * 53) % 180})`}><path d="M -7 0 Q 0 -5 7 0 Q 0 5 -7 0 Z" fill={i % 4 ? '#4b3a38' : '#efe2c0'} stroke="#17100f" strokeWidth={1.5} /></g>; })}
  </g>
);
// Đĩa phim đám tang, chữ viết bút dạ. Gốc: giữa đĩa
const DiaPhim: React.FC = () => (
  <g>
    <Eli cx={0} cy={0} rx={72} ry={72} f="#ced4dc" /><path d="M 0 0 L 58 -40 A 71 71 0 0 1 68 -14 Z" fill="#e9c6da" opacity={0.8} /><path d="M 0 0 L 68 -14 A 71 71 0 0 1 69 12 Z" fill="#bfe0d2" opacity={0.8} /><path d="M 0 0 L -60 36 A 71 71 0 0 1 -69 8 Z" fill="#e9e3c0" opacity={0.8} />
    <Chu x={0} y={-34} s={15} dam giua c="#22242c">LỄ TANG</Chu><Chu x={0} y={44} s={15} dam giua c="#22242c">CỤ TÔN</Chu>
    <Eli cx={0} cy={0} rx={21} ry={21} f="#e6e9ed" w={3} /><Eli cx={0} cy={0} rx={9} ry={9} f="#3b3e46" w={3} />
  </g>
);
// Cuốn băng hình gốc. Gốc: giữa cuốn
const BangGoc: React.FC = () => (
  <g>
    <Cn d="M -92 -52 H 92 V 52 H -92 Z" f="#2b2c33" /><Cn d="M -76 -18 H 76 V 34 H -76 Z" f="#4a4d57" w={3} />
    {[-40, 40].map((x) => <g key={x}><Eli cx={x} cy={8} rx={21} ry={21} f="#6d5a4c" w={3} /><Eli cx={x} cy={8} rx={9} ry={9} f="#eceae2" w={3} /><Net d={`M ${x - 5} 8 h 10 M ${x} 3 v 10`} w={2} /></g>)}
    <Cn d="M -76 -44 H 76 V -22 H -76 Z" f="#f1ead6" w={3} /><Chu x={0} y={-28} s={13} dam giua c={MUC}>đám họ Tôn, băng gốc</Chu>
  </g>
);
// Đầu máy chạy băng. Gốc: giữa đáy
const DauMay: React.FC = () => (
  <g>
    <Cn d="M -128 -62 H 128 V -6 H -128 Z" f="#3a3c45" /><path d="M -124 -59 H 124 V -50 H -124 Z" fill="#fff" opacity={0.12} /><Cn d="M -112 -46 H 26 V -22 H -112 Z" f="#17181d" w={3.5} /><Net d="M -106 -36 H 20" c="#4c4f5a" w={3} />
    <Cn d="M 40 -46 H 112 V -30 H 40 Z" f="#10231d" w={3} /><Chu x={76} y={-33.5} s={12} dam giua c="#6fe0a8">05:12</Chu>
    {[46, 64, 82, 100].map((x, i) => <Eli key={x} cx={x} cy={-18} rx={6} ry={5} f={i === 3 ? DO : KIM} w={2.5} />)}
    <Cn d="M -108 -6 H -84 V 0 H -108 Z M 84 -6 H 108 V 0 H 84 Z" f="#1f2026" w={3} />
  </g>
);
// Kèn đám ma loa đồng. Gốc: chỗ tay cầm ở thân gỗ, miệng loa xuống dưới
const KenDong: React.FC = () => (
  <g>
    <Net d="M 0 -92 V -108" w={9} /><Net d="M 0 -92 V -108" c="#d9b878" w={4.5} /><Eli cx={0} cy={-90} rx={15} ry={5} f={DONG} w={3.5} />
    <Cn d="M -8 -88 H 8 L 15 56 H -15 Z" f={GO} /><Net d="M -8.5 -62 H 8.5 M -10 -34 H 10 M -11 -6 H 11 M -13 22 H 13" c={GO_TOI} w={3} />{[-75, -48, -20, 8, 38].map((y) => <circle key={y} cx={0} cy={y} r={3.8} fill="#1d1410" />)}
    <Cn d="M -17 54 H 17 Q 20 92 62 124 Q 0 146 -62 124 Q -20 92 -17 54 Z" f={DONG} /><Eli cx={0} cy={126} rx={62} ry={15} f={DONG_TOI} /><Eli cx={0} cy={128} rx={32} ry={7} f="#3b2a14" w={2.5} />
    <path d="M -9 60 Q -12 94 -36 116 L -22 119 Q -4 96 -1 60 Z" fill="#fff" opacity={0.28} /><Net d="M -16 66 H 16" c={DONG_TOI} w={3} />
  </g>
);
// Biên bản hỏi cung: chữ Bình An đọc được, câu hỏi cuối bên dưới để trống một dòng. Gốc: giữa đáy
const BienBan: React.FC = () => (
  <To>
    <Chu x={0} y={-181} s={10} dam giua>BIÊN BẢN HỎI CUNG</Chu>
    <Chu x={-66} y={-164} s={7.5}>Người khai:</Chu><Chu x={-22} y={-164} s={9} c={MUC} nghieng>Tôn Gia Vinh</Chu>
    {[0, 1, 2, 4, 5].map((i) => <Song key={i} x={-66} y={-146 + i * 14} n={i === 2 ? 11 : 14} w={1.6} />)}
    <Song x={-66} y={-104} n={4} w={1.6} /><Chu x={-28} y={-102} s={13} c={MUC} nghieng dam>Bình An</Chu><Song x={26} y={-104} n={4} w={1.6} />
    <Chu x={-66} y={-52} s={8.5} c={MUC} nghieng>Hỏi: Các anh có nghe thấy không?</Chu>
    {CHAM(-66, 66, -32)}<Chu x={-66} y={-12} s={7.5}>Người khai ký:</Chu>{CHAM(-12, 66, -10)}
  </To>
);
// Cái làn mây có quai. Gốc: giữa đáy
const CaiLan: React.FC = () => (
  <g>
    <Net d="M -56 -58 Q -50 -140 0 -140 Q 50 -140 56 -58" w={14} /><Net d="M -56 -58 Q -50 -140 0 -140 Q 50 -140 56 -58" c="#b98a4e" w={7} />
    <Cn d="M -72 -62 H 72 L 58 0 H -58 Z" f="#c79a5a" /><Net d="M -68 -44 H 68 M -64 -28 H 64 M -60 -13 H 60 M -44 -60 L -36 -2 M -16 -60 L -12 -2 M 16 -60 L 12 -2 M 44 -60 L 36 -2" c="#8a6532" w={2.6} />
    <Cn d="M -76 -70 H 76 V -56 H -76 Z" f="#a87a40" w={4} />
  </g>
);
// Nửa cái bánh nướng bẻ dở. Gốc: giữa đáy
const NuaBanh: React.FC = () => (
  <g>
    <Cn d="M 0 -78 Q -76 -76 -78 -38 Q -80 -4 -46 0 H 6 L -6 -18 L 10 -34 L -4 -54 Z" f="#c98b3f" /><Cn d="M 0 -78 L 18 -70 L 12 -52 L 26 -34 L 10 -18 L 22 -2 L 6 0 L -6 -18 L 10 -34 L -4 -54 Z" f="#f0dba6" w={4} />
    {[[-50, -50], [-34, -62], [-28, -42], [-54, -30], [-18, -60], [-14, -30]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={4} ry={2.4} fill="#f6e8c4" transform={`rotate(${x} ${x} ${y})`} />)}
    {[[36, -4], [50, -2], [44, -12]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} fill="#c98b3f" stroke={VIEN} strokeWidth={1.5} />)}
  </g>
);
// Tờ giấy trắng Dực ghi trong đêm, có vệt mực kéo dài lúc điện thoại reo. xe: đã xé làm đôi. Gốc: giữa đáy
const GiayGhiDem: React.FC<{xe?: boolean; trang?: boolean}> = ({xe = false, trang = false}) => {
  const chu = trang ? null : <g>{[0, 1, 2, 3].map((i) => <Song key={i} x={-60} y={-166 + i * 22} n={i === 3 ? 6 : 13} />)}<Net d="M -8 -100 Q 20 -96 36 -70 Q 48 -50 70 -40" c={MUC} w={3.5} /></g>;
  if (!xe) return <To f="#f7f4ea">{chu}</To>;
  return (
    <g>
      <defs><clipPath id="gd-t"><path d="M -80 -205 H 2 L -5 -160 L 6 -110 L -6 -60 L 3 5 H -80 Z" /></clipPath><clipPath id="gd-p"><path d="M 2 -205 H 80 V 5 H 3 L -6 -60 L 6 -110 L -5 -160 Z" /></clipPath></defs>
      <g transform="translate(-16 0) rotate(-7)"><g clipPath="url(#gd-t)"><To f="#f7f4ea">{chu}</To></g><Net d="M 2 -200 L -5 -160 L 6 -110 L -6 -60 L 3 0" w={4} /></g>
      <g transform="translate(18 0) rotate(9)"><g clipPath="url(#gd-p)"><To f="#f7f4ea">{chu}</To></g><Net d="M 2 -200 L -5 -160 L 6 -110 L -6 -60 L 3 0" w={4} /></g>
    </g>
  );
};
// Chăn của Dực gấp vuông. Gốc: giữa đáy
export const ChanGap: React.FC = () => (
  <g>
    {[0, 1, 2].map((i) => <Cn key={i} d={`M -84 ${-i * 24} Q -96 ${-12 - i * 24} -84 ${-24 - i * 24} H 78 Q 90 ${-12 - i * 24} 78 ${-i * 24} Z`} f={['#6c8a94', '#7f9da6', '#8fadb5'][i]} />)}
    <Net d="M -40 -72 V -2 M 30 -72 V -2" c="#f0ead6" w={5} /><Net d="M -78 -60 H 74 M -78 -36 H 74" c="#4f6a74" w={2} />
  </g>
);
// Ảnh cụ Tôn mừng thọ tám mươi, mặc áo thọ: người nhỏ, ống tay phủ vừa khít tới cổ tay (manh mối, đối chiếu tay áo cụt ở 3.7). Gốc: giữa đáy khung
export const AnhCuTon: React.FC = () => (
  <g>
    <Cn d="M -92 -236 H 92 V 0 H -92 Z" f="#2a2224" /><Cn d="M -78 -222 H 78 V -14 H -78 Z" f="#d9cfae" w={3} />
    <Cn d="M -22 -124 L -48 -112 L -60 -38 Q -56 -28 -42 -30 L -34 -72 V -14 H 34 V -72 L 42 -30 Q 56 -28 60 -38 L 48 -112 L 22 -124 Q 0 -110 -22 -124 Z" f="#24212b" w={4} />
    <Net d="M -22 -124 Q 0 -106 22 -124 M 4 -112 Q 20 -96 22 -16 M -59 -42 L -42 -36 M 59 -42 L 42 -36" c="#d9b43a" w={3} />
    {[[-14, -88], [-14, -52], [32, -92]].map(([x, y]) => <g key={y}><circle cx={x} cy={y} r={8.5} fill="none" stroke="#d9b43a" strokeWidth={2} /><Net d={`M ${x - 4} ${y} h 8 M ${x} ${y - 5} v 10`} c="#d9b43a" w={1.6} /></g>)}
    <Cn d="M -57 -36 Q -62 -20 -50 -18 Q -40 -18 -43 -31 Z" f="#e0b48c" w={3} /><Cn d="M 57 -36 Q 62 -20 50 -18 Q 40 -18 43 -31 Z" f="#e0b48c" w={3} />
    <Eli cx={0} cy={-160} rx={31} ry={36} f="#e6bd96" w={4} /><Cn d="M -31 -162 Q -36 -186 -22 -192 Q -26 -178 -26 -160 Z M 31 -162 Q 36 -186 22 -192 Q 26 -178 26 -160 Z" f="#e9e6df" w={3} />
    <Net d="M -18 -166 Q -12 -172 -6 -166 M 6 -166 Q 12 -172 18 -166 M -12 -144 Q 0 -132 12 -144 M -3 -160 L -4 -152 H 3 M -20 -184 Q 0 -190 20 -184" w={2.8} /><Cn d="M -9 -134 Q 0 -112 9 -134 Q 0 -128 -9 -134 Z" f="#f2efe8" w={2.5} />
    <path d="M -78 -222 H -34 L -70 -14 H -78 Z" fill="#fff" opacity={0.14} />
  </g>
);

export const DO_PHA_AN_2 = {
  caiLan: {C: () => <CaiLan />, nhan: 'cái làn mây', khung: [-80, 80, -150, 4], nhom: 'pha-an-3'},
  nuaBanh: {C: () => <NuaBanh />, nhan: 'nửa cái bánh nướng', khung: [-82, 56, -82, 4], nhom: 'pha-an-3'},
  giayTrang: {C: () => <GiayGhiDem trang />, nhan: 'tờ giấy trắng', khung: [-78, 78, -204, 4], nhom: 'pha-an-3'},
  giayGhiDem: {C: () => <GiayGhiDem />, nhan: 'giấy ghi đêm đầu, có vệt mực', khung: [-78, 78, -204, 4], nhom: 'pha-an-3'},
  giayXeDoi: {C: () => <GiayGhiDem xe />, nhan: 'giấy ghi đêm đầu, xé đôi', khung: [-124, 130, -212, 20], nhom: 'pha-an-3'},
  chanGap: {C: () => <ChanGap />, nhan: 'chăn của Dực gấp vuông', khung: [-94, 90, -76, 4], nhom: 'pha-an-3'},
  anhCuTon: {C: () => <AnhCuTon />, nhan: 'ảnh cụ Tôn mặc áo thọ, tay áo vừa', khung: [-96, 96, -240, 4], nhom: 'pha-an-3'},
  mauGiayDan: {C: () => <MauGiay />, nhan: 'mẩu giấy sư phụ để lại', khung: [-96, 98, -102, 6], nhom: 'pha-an-2'},
  boBia: {C: () => <BoBia />, nhan: 'bó bìa giấy buộc dây', khung: [-94, 94, -120, 6], nhom: 'pha-an-2'},
  xapCuong: {C: () => <XapCuong />, nhan: 'xấp cuống gửi bảo đảm', khung: [-100, 104, -96, 20], nhom: 'pha-an-2'},
  capLong: {C: () => <CapLong />, nhan: 'cặp lồng nhôm', khung: [-56, 56, -160, 4], nhom: 'pha-an-2'},
  butChi: {C: () => <ButChi />, nhan: 'bút chì', khung: [-14, 14, -132, 62], nhom: 'pha-an-2'},
  soBocVai: {C: () => <SoBocVai />, nhan: 'sổ bọc vải dầu', khung: [-112, 110, -68, 76], nhom: 'pha-an-2'},
  chinDamTang: {C: () => <ChinDamTang />, nhan: 'giấy chín đám tang', khung: [-78, 78, -204, 4], nhom: 'pha-an-2'},
  hinhVeLaiXe: {C: () => <HinhVeLaiXe />, nhan: 'hình vẽ người đi xe đen', khung: [-88, 90, -192, 6], nhom: 'pha-an-2'},
  hinhVeKen: {C: () => <HinhVeKen />, nhan: 'hình vẽ cây kèn', khung: [-88, 90, -192, 6], nhom: 'pha-an-2'},
  goiLac: {C: () => <GoiLac />, nhan: 'gói lạc rang', khung: [-68, 72, -106, 6], nhom: 'pha-an-2'},
  tuiNhanLo: {C: () => <TuiNhanLo />, nhan: 'túi vải nhãn lò ba', khung: [-68, 90, -136, 6], nhom: 'pha-an-2'},
  soPhongMo: {C: () => <SoPhongMo />, nhan: 'sổ phòng mổ có dấu vân tay', khung: [-78, 78, -204, 4], nhom: 'pha-an-2'},
  danhThiep: {C: () => <DanhThiep />, nhan: 'danh thiếp Quách Hưng', khung: [-92, 92, -54, 54], nhom: 'pha-an-2'},
  dieuThuoc: {C: () => <DieuThuoc />, nhan: 'điếu thuốc đang cháy', khung: [-24, 100, -100, 12], nhom: 'pha-an-2'},
  dieuThuocTan: {C: () => <DieuThuoc dai={0.12} />, nhan: 'điếu thuốc cháy sát tay', khung: [-24, 60, -100, 12], nhom: 'pha-an-2'},
  bangKhen: {C: () => <BangKhen />, nhan: 'bằng khen hiếu thuận', khung: [-120, 120, -88, 88], nhom: 'pha-an-2'},
  diaHatDua: {C: () => <DiaHatDua />, nhan: 'đĩa hạt dưa', khung: [-82, 82, -68, 4], nhom: 'pha-an-2'},
  diaPhim: {C: () => <DiaPhim />, nhan: 'đĩa phim đám tang', khung: [-76, 76, -76, 76], nhom: 'pha-an-2'},
  bangGoc: {C: () => <BangGoc />, nhan: 'cuốn băng gốc', khung: [-96, 96, -56, 56], nhom: 'pha-an-2'},
  dauMay: {C: () => <DauMay />, nhan: 'đầu máy chạy băng', khung: [-132, 132, -66, 4], nhom: 'pha-an-2'},
  kenDong: {C: () => <KenDong />, nhan: 'kèn đám ma loa đồng', khung: [-66, 66, -112, 146], nhom: 'pha-an-2'},
  bienBan: {C: () => <BienBan />, nhan: 'biên bản hỏi cung', khung: [-78, 78, -204, 4], nhom: 'pha-an-2'},
} satisfies Record<string, MonDo>;
