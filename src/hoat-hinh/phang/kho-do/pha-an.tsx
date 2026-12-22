// Vật chứng và đồ riêng của series Tiếng Gõ Nửa Đêm (2026-12-21). Chi tiết theo kịch bản pa001, xem stories/pha-an/ke-hoach-am-hinh.md.
// Quy ước như thay-anh.tsx: gốc (0,0) ở điểm cầm (đồ đặt thì giữa đáy), s = 1 là cỡ người lớn, viền VIEN dày 5.
import React from 'react';
import {Cn, DO, DO_TOI, Eli, GIAY, GO, GO_TOI, KIM, Mang, VANG, VIEN} from './thay-anh';
import type {MonDo} from './kieu';

const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
export const MUC = '#2a3563', CHI = '#4a4a50';
export const Net: React.FC<{d: string; c?: string; w?: number; o?: number}> = ({d, c = VIEN, w = 3, o = 1}) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
);
export const Chu: React.FC<{x: number; y: number; s?: number; c?: string; dam?: boolean; nghieng?: boolean; giua?: boolean; children: React.ReactNode}> = ({x, y, s = 8, c = VIEN, dam, nghieng, giua, children}) => (
  <text x={x} y={y} fontFamily={CHU} fontSize={s} fontWeight={dam ? 700 : 400} fontStyle={nghieng ? 'italic' : undefined} textAnchor={giua ? 'middle' : undefined} fill={c}>{children}</text>
);
export const rang = (r1: number, r2: number, n = 21) => Array.from({length: n * 2}, (_, i) => {
  const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? r1 : r2;
  return `${i ? 'L' : 'M'} ${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
}).join(' ') + ' Z';

// Nắp chai vàng in con hạc. Gốc: giữa nắp. Hình hạc giống cái treo ở then cửa (khoi/pha-an.tsx).
export const NapChaiHac: React.FC = () => (
  <g>
    <Cn d={rang(27, 32)} f={VANG} w={4} />
    <Eli cx={0} cy={0} rx={20} ry={20} f="#f3d06a" w={2.5} />
    <Net d="M -12 6 Q -3 -9 6 -3 Q 8 -13 14 -14 M 0 2 L -4 14 M 3 2 L 4 14 M -12 6 Q -4 9 6 -3" c="#a4382a" w={3} />
  </g>
);

// Chùm chìa khóa trần của chú Hứa. Gốc: vòng sắt (điểm cầm), chìa buông xuống.
export const ChumChia: React.FC = () => (
  <g>
    {[-44, -22, 0, 22, 44].map((a, i) => (
      <g key={a} transform={`rotate(${a}) translate(0 20)`}>
        {[[VIEN, 12], [i % 2 ? '#c9a24a' : '#b9bcc2', 6.5]].map(([c, w]) => <path key={c} d="M 0 14 V 58 M 0 46 H 10 M 0 58 H 10 M 0 0 A 7 7 0 1 1 0 14 A 7 7 0 1 1 0 0" fill="none" stroke={c as string} strokeWidth={w as number} strokeLinecap="round" />)}
      </g>
    ))}
    <circle cx={0} cy={6} r={19} fill="none" stroke={VIEN} strokeWidth={11} /><circle cx={0} cy={6} r={19} fill="none" stroke="#b9bcc2" strokeWidth={5} />
  </g>
);

// Tờ giấy đứng, gốc ở mép dưới giữa. Rộng 150, cao 200
export const To: React.FC<{children: React.ReactNode; f?: string}> = ({children, f = GIAY}) => (
  <g><Cn d="M -75 -200 H 75 V 0 H -75 Z" f={f} w={4} />{children}</g>
);
export const CHAM = (x1: number, x2: number, y: number) => <path key={`${x1}${y}`} d={`M ${x1} ${y} H ${x2}`} stroke={VIEN} strokeWidth={1.2} strokeDasharray="2 3" opacity={0.6} />;
// Phiếu trình báo: mỗi mục một dòng, riêng mục đặc điểm chữ viết tràn ra lề, có chỗ gạch
export const PhieuTrinhBao: React.FC = () => (
  <To>
    <Chu x={0} y={-180} s={10} dam giua>PHIẾU TRÌNH BÁO</Chu><Chu x={0} y={-168} s={8.5} dam giua>NGƯỜI MẤT TÍCH</Chu>
    {['Họ tên:', 'Tuổi:', 'Nghề nghiệp:', 'Đặc điểm:'].map((t, i) => <g key={t}><Chu x={-66} y={-148 + i * 18} s={7.5}>{t}</Chu>{CHAM(-14, 66, -146 + i * 18)}</g>)}
    <Chu x={-12} y={-149} s={9} c={MUC} nghieng>Đậu Bình An</Chu><Chu x={-12} y={-131} s={9} c={MUC} nghieng>34</Chu><Chu x={-12} y={-113} s={9} c={MUC} nghieng>nhặt ve chai</Chu>
    <Net d="M -12 -97 q 5 -6 9 0 t 9 0 t 9 0" c={MUC} w={2} /><Net d="M -14 -98 H 20" c={MUC} w={2.2} /><Net d="M -14 -101 H 21" c={MUC} w={2.2} />
    {[0, 1, 2, 3, 4].map((i) => <Net key={i} d={`M ${i < 1 ? 26 : -62} ${-97 + i * 12} ${Array.from({length: i < 1 ? 5 : 15}, (_, k) => `q 2 ${k % 3 ? -6 : -9} 4.4 0 t 4.4 0`).join(' ')}`} c={MUC} w={1.7} />)}
    <Net d="M 70 -96 q 3 6 0 12 t 0 12 t 0 12 t 0 12" c={MUC} w={1.7} />
    <Net d="M -40 -62 H 4 M -40 -59 H 5" c={MUC} w={2.2} />
    <Chu x={-66} y={-22} s={7.5}>Ngày trình báo:</Chu>{CHAM(-6, 66, -20)}
  </To>
);
// Giấy xác nhận thi thể vô chủ: chữ "vô chủ" viết tay, nét cuối hất lên
export const GiayVoChu: React.FC = () => (
  <To f="#e9e3d0">
    <Chu x={0} y={-180} s={10} dam giua>GIẤY XÁC NHẬN</Chu>
    <Chu x={-66} y={-152} s={8}>Thi thể:</Chu>{CHAM(-30, 66, -150)}
    <Chu x={-26} y={-155} s={18} c={MUC} nghieng dam>vô chủ</Chu>
    <Net d="M 36 -156 Q 46 -154 52 -166 Q 57 -178 68 -182" c={MUC} w={3} />
    <Chu x={-66} y={-126} s={8}>Giới tính:</Chu><Chu x={-22} y={-127} s={9} c={MUC} nghieng>nam</Chu>{CHAM(-26, 66, -124)}
    <Chu x={-66} y={-106} s={8}>Tuổi:</Chu><Chu x={-22} y={-107} s={9} c={MUC} nghieng>khoảng 30</Chu>{CHAM(-40, 66, -104)}
    <Chu x={-66} y={-86} s={8}>Người nhận:</Chu><Chu x={-12} y={-87} s={9} c={MUC} nghieng>không có</Chu>{CHAM(-14, 66, -84)}
    <Chu x={-66} y={-66} s={8}>Ngày:</Chu>{CHAM(-40, 66, -64)}<Net d="M -30 -67 q 4 -7 7 0 t 7 0 m 6 -5 l 4 6 m 6 -6 q 4 -5 7 2 t 7 0" c={MUC} w={1.8} />
    <circle cx={34} cy={-32} r={21} fill="none" stroke={DO} strokeWidth={3} opacity={0.8} /><path d={rang(5, 11, 5)} transform="translate(34 -32) rotate(-18)" fill={DO} opacity={0.8} />
  </To>
);

// Xâu nắp chai đeo cổ tay, đúng 34 cái. Gốc: giữa vòng. Bản cháy: miếng đen thui, quăn, dính vào nhau.
const MAU_NAP = [VANG, '#b8453a', '#4a7d5c', '#d8d3c4', '#4b6f9c'];
export const XauNapChai: React.FC<{chay?: boolean}> = ({chay = false}) => (
  <g>
    <ellipse cx={0} cy={0} rx={66} ry={50} fill="none" stroke={chay ? '#2c2826' : '#8a8d94'} strokeWidth={4} />
    {Array.from({length: 34}, (_, i) => {
      const a = (i / 34) * Math.PI * 2 + (chay ? Math.sin(i * 2.3) * 0.05 : 0), k = chay ? 1 + Math.sin(i * 4.1) * 0.07 : 1 + (i % 2 ? 0.05 : -0.05);
      return (
        <g key={i} transform={`translate(${Math.cos(a) * 66 * k} ${Math.sin(a) * 50 * k}) rotate(${(a * 180) / Math.PI + (chay ? Math.sin(i * 7) * 40 : 0)}) scale(${chay ? 0.62 + Math.sin(i * 3) * 0.12 : 0.62} 1)`}>
          <path d={rang(chay ? 8 : 9.5, 12.5, 11)} fill={chay ? ['#231f1f', '#35302f', '#2b2523'][i % 3] : MAU_NAP[(i * 3) % 5]} stroke={chay ? '#0f0d0e' : VIEN} strokeWidth={2.4} strokeLinejoin="round" />
          {chay ? <path d="M -5 -4 Q 0 -8 5 -3" fill="none" stroke="#6b625c" strokeWidth={1.8} /> : null}
        </g>
      );
    })}
  </g>
);

// Bảy đinh quan cong queo vì lửa, xếp một hàng trên vải bạt. Gốc: giữa đáy.
export const BayDinhQuan: React.FC = () => (
  <g>
    <Cn d="M -112 -96 L 108 -100 L 116 0 L -118 4 Z" f="#7f8468" />
    {[8, -10, 14, -5, -14, 10, -8].map((c, i) => {
      const x = -84 + i * 28, d = `M ${x} -78 Q ${x + c} -52 ${x + c * 0.3} -22`;
      return <g key={i}><Net d={d} w={11} /><Net d={d} c="#4b4543" w={5.5} /><Eli cx={x} cy={-80} rx={9} ry={5} f="#5a5250" w={3} /></g>;
    })}
  </g>
);
// Nẹp xương đùi có lỗ vít và số khắc, một góc còn ám muội. Gốc: giữa thanh.
export const NepXuong: React.FC = () => (
  <g>
    <Cn d="M -100 -13 Q -110 0 -100 13 L 100 13 Q 110 0 100 -13 Z" f={KIM} />
    {[-84, -60, -36, 60, 84].map((x) => <Eli key={x} cx={x} cy={0} rx={6} ry={6} f="#22242a" w={2.5} />)}
    <Chu x={12} y={6} s={16} dam giua c="#33363d">7 1 4 0 8</Chu>
    <path d="M -104 -8 Q -84 -14 -70 -10 Q -84 2 -76 12 L -100 12 Q -108 0 -104 -8 Z" fill="#1c1a1a" opacity={0.45} />
    <Mang d="M -96 -10 H 96 V -4 H -96 Z" />
  </g>
);

// Ký họa của ông thợ mộc
const XeVe: React.FC<{c?: string}> = ({c = CHI}) => (
  <g><path d="M -32 0 V -10 L -26 -12 L -20 -22 H 34 L 38 -12 V 0 Z" fill={c} opacity={0.85} /><path d="M -16 -20 H -6 V -13 H -21 Z M -2 -20 H 14 V -13 H -2 Z" fill={GIAY} /><circle cx={-18} cy={1} r={5} fill={GIAY} stroke={c} strokeWidth={2.5} /><circle cx={24} cy={1} r={5} fill={GIAY} stroke={c} strokeWidth={2.5} /></g>
);
const NguoiVe: React.FC = () => <g><circle cx={0} cy={-34} r={7} fill={GIAY} stroke={CHI} strokeWidth={2} /><path d="M -8 -36 Q 0 -49 8 -36 Z" fill={CHI} /><Net d="M 0 -27 V -10 L -6 2 M 0 -10 L 6 2" c={CHI} w={2.4} /></g>;
const SoMo: React.FC<{children: React.ReactNode}> = ({children}) => (
  <g>
    <Cn d="M -112 -78 H 112 V 78 H -112 Z" f="#6a4a34" />
    <Cn d="M 0 -68 Q -50 -80 -104 -70 V 68 Q -50 58 0 70 Z" f={GIAY} w={3} /><Cn d="M 0 -68 Q 50 -80 104 -70 V 68 Q 50 58 0 70 Z" f={GIAY} w={3} />
    {children}
  </g>
);
const Vg: React.FC<{x: number; y: number; dam?: boolean}> = ({x, y, dam}) => <circle cx={x} cy={y} r={9} fill="none" stroke={CHI} strokeWidth={dam ? 5 : 1.8} />;
// Sổ bán hàng không có chữ: con gà, cái kéo, vòng mảnh, vòng đậm; dòng cuối: xe đuôi dài, viên gạch, hai vòng sát nhau
export const SoVeHinh: React.FC = () => (
  <SoMo>
    <Net d="M -90 -34 q 4 -14 16 -8 q 8 4 14 -6 l 4 6 l -6 4 q -2 14 -16 12 q -8 -1 -12 -8 M -76 -26 v 8" c={CHI} w={2.2} /><Vg x={-36} y={-36} /><Vg x={-14} y={-36} />
    <Net d="M -90 -2 L -64 18 M -90 18 L -64 -2" c={CHI} w={2.4} /><circle cx={-93} cy={-5} r={4.5} fill="none" stroke={CHI} strokeWidth={2.2} /><circle cx={-93} cy={21} r={4.5} fill="none" stroke={CHI} strokeWidth={2.2} /><Vg x={-36} y={8} dam />
    <Net d="M -92 50 L -78 38 L -64 50 M -88 48 V 60 H -68 V 48" c={CHI} w={2.2} /><Vg x={-36} y={48} />
    <g transform="translate(50 -20) scale(1)"><XeVe /></g>
    <path d="M 16 16 H 44 V 32 H 16 Z M 16 24 H 44 M 30 16 V 24" fill="none" stroke={CHI} strokeWidth={2.4} />
    <Vg x={66} y={24} /><Vg x={84} y={24} dam />
  </SoMo>
);
// Bốn hình vẽ: bê bát cơm; xe đuôi dài và người đội mũ; cái hòm tô đậm; trong hòm có người nằm, chấm tròn quanh cổ tay. Gốc: giữa đáy.
export const BonHinhVe: React.FC = () => (
  <g>
    <Cn d="M -120 -176 H 120 V 0 H -120 Z" f="#f1ead6" w={4} /><Net d="M 0 -168 V -8 M -112 -88 H 112" c={CHI} w={1.5} o={0.5} />
    <g transform="translate(-60 -106)"><NguoiVe /><Net d="M 0 -20 L 12 -17" c={CHI} w={2.4} /><path d="M 10 -20 H 28 Q 26 -8 19 -8 Q 12 -8 10 -20 Z" fill={GIAY} stroke={CHI} strokeWidth={2} /></g>
    <g transform="translate(50 -108)"><XeVe /><g transform="translate(50 2) scale(0.8)"><NguoiVe /></g></g>
    <path d="M -96 -52 L -28 -46 V -22 H -96 Z" fill={CHI} /><Net d="M -98 -54 L -26 -48 M -90 -46 L -36 -26 M -92 -34 L -60 -24 M -70 -48 L -34 -36" c="#26262b" w={3} />
    <path d="M 14 -62 H 108 V -18 H 14 Z" fill="none" stroke={CHI} strokeWidth={4} />
    <circle cx={29} cy={-40} r={8} fill="none" stroke={CHI} strokeWidth={2} /><path d="M 22 -44 Q 14 -40 22 -34 Z" fill={CHI} /><Net d="M 37 -40 H 70 L 98 -44 M 70 -40 L 98 -34 M 46 -40 L 62 -28" c={CHI} w={2.4} />
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={62 + Math.cos(i * 0.785) * 7} cy={-28 + Math.sin(i * 0.785) * 6} r={1.7} fill="#26262b" />)}
  </g>
);

// Hộp gỗ ghép mộng, nắp trượt, 34 vòng tròn nối thành vòng lớn. Nhìn chếch từ trên. Gốc: giữa đáy. mo: nắp trượt ra một phần.
export const HopGoMong: React.FC<{mo?: boolean}> = ({mo = false}) => (
  <g>
    <Cn d="M -92 -62 H 92 V 0 H -92 Z" f="#c99a5e" />
    {[-92, 76].map((x) => [0, 1].map((i) => <path key={`${x}${i}`} d={`M ${x} ${-54 + i * 26} h 16 v 13 h -16 Z`} fill="#a87642" stroke={VIEN} strokeWidth={2.2} />))}
    <Cn d="M -92 -62 L -74 -150 H 74 L 92 -62 Z" f={mo ? '#3a2718' : '#d9ae72'} />
    <g transform={mo ? 'translate(74 0)' : undefined}>
      {mo ? <Cn d="M -86 -66 L -70 -146 H 70 L 86 -66 Z" f="#d9ae72" w={4} /> : null}
      {Array.from({length: 34}, (_, i) => { const a = (i / 34) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * 46} cy={-106 + Math.sin(a) * 27} rx={3.8} ry={2.9} fill="none" stroke={GO_TOI} strokeWidth={1.7} />; })}
    </g>
    <Net d="M -60 -30 Q -10 -36 50 -28 M -52 -14 Q 0 -20 56 -12" c={GO} w={2} o={0.5} />
  </g>
);
// Mũ len đỏ. Gốc: giữa mép dưới.
export const MuLenDo: React.FC = () => (
  <g>
    <Cn d="M -50 -14 Q -54 -84 0 -88 Q 54 -84 50 -14 Z" f={DO} />
    <Net d="M -30 -26 Q -32 -62 -14 -80 M 0 -26 V -84 M 30 -26 Q 32 -62 14 -80" c={DO_TOI} w={4} />
    <Cn d="M -56 -24 Q 0 -34 56 -24 V 2 Q 0 -8 -56 2 Z" f="#c53a3c" />
    {[-42, -28, -14, 0, 14, 28, 42].map((x) => <Net key={x} d={`M ${x} -24 V -5`} c={DO_TOI} w={2.6} />)}
    <Eli cx={0} cy={-94} rx={15} ry={13} f="#d4585a" />
  </g>
);
// Áo bông đàn ông gấp vuông. Gốc: giữa đáy.
export const AoBongGap: React.FC = () => (
  <g>
    <Cn d="M -80 -8 Q -84 -62 -68 -66 H 68 Q 84 -62 80 -8 Q 0 4 -80 -8 Z" f="#4d5d74" />
    <Net d="M -76 -38 Q 0 -30 76 -38 M -40 -64 V -34 M 40 -64 V -34 M -50 -34 V -6 M 0 -32 V -2 M 50 -34 V -6" c="#2e394a" w={2.6} />
    <Cn d="M -30 -66 Q -20 -84 0 -84 Q 20 -84 30 -66 L 0 -52 Z" f="#6a4f3a" />
    {[-14, 14].map((x) => <Eli key={x} cx={x} cy={-22} rx={4} ry={4} f="#22252d" w={2} />)}
  </g>
);

export const DO_PHA_AN = {
  napChaiHac: {C: () => <NapChaiHac />, nhan: 'nắp chai vàng in con hạc', khung: [-34, 34, -34, 34], nhom: 'pha-an'},
  chumChia: {C: () => <ChumChia />, nhan: 'chùm chìa khóa trần (chú Hứa)', khung: [-70, 70, -20, 90], nhom: 'pha-an'},
  phieuTrinhBao: {C: () => <PhieuTrinhBao />, nhan: 'phiếu trình báo mất tích', khung: [-78, 78, -204, 4], nhom: 'pha-an'},
  giayVoChu: {C: () => <GiayVoChu />, nhan: 'giấy xác nhận thi thể vô chủ', khung: [-78, 78, -204, 4], nhom: 'pha-an'},
  xauNapChai: {C: () => <XauNapChai />, nhan: 'xâu 34 nắp chai', khung: [-84, 84, -68, 68], nhom: 'pha-an'},
  xauNapChaiChay: {C: () => <XauNapChai chay />, nhan: 'xâu nắp chai cháy đen', khung: [-88, 88, -72, 72], nhom: 'pha-an'},
  bayDinhQuan: {C: () => <BayDinhQuan />, nhan: 'bảy đinh quan cong vì lửa', khung: [-120, 118, -102, 6], nhom: 'pha-an'},
  nepXuong: {C: () => <NepXuong />, nhan: 'nẹp xương đùi khắc số', khung: [-110, 110, -16, 16], nhom: 'pha-an'},
  soVeHinh: {C: () => <SoVeHinh />, nhan: 'sổ vẽ hình của thợ mộc', khung: [-115, 115, -84, 82], nhom: 'pha-an'},
  bonHinhVe: {C: () => <BonHinhVe />, nhan: 'bốn hình vẽ bút chì', khung: [-123, 123, -180, 4], nhom: 'pha-an'},
  hopGoMong: {C: () => <HopGoMong />, nhan: 'hộp gỗ ghép mộng', khung: [-96, 96, -154, 4], nhom: 'pha-an'},
  hopGoMongMo: {C: () => <HopGoMong mo />, nhan: 'hộp gỗ, nắp trượt ra', khung: [-96, 164, -154, 4], nhom: 'pha-an'},
  muLenDo: {C: () => <MuLenDo />, nhan: 'mũ len đỏ của Bình An', khung: [-60, 60, -110, 6], nhom: 'pha-an'},
  aoBongGap: {C: () => <AoBongGap />, nhan: 'áo bông gấp vuông', khung: [-86, 86, -88, 4], nhom: 'pha-an'},
} satisfies Record<string, MonDo>;
