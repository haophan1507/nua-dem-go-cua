// Khối riêng của series Tiếng Gõ Nửa Đêm (2026-12-21): cửa gỗ cài then có khe sáng.
import React from 'react';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';

export const KHE = 13; // cao của khe hở dưới cửa
// Cửa gỗ một cánh nhìn từ trong phòng, đang cài then. Gốc: giữa chân cửa, ngang sàn.
// bong: có người đứng ngoài, hai bóng chân cắt vệt sáng làm ba khúc. napChai: nắp chai vàng treo ở then.
export const CuaThen: React.FC<{w?: number; h?: number; bong?: boolean; napChai?: boolean; sang?: boolean}> = ({w = 250, h = 500, bong = false, napChai = true, sang = true}) => {
  const m = useMau();
  const x0 = -w / 2, yT = -h * 0.5;
  return (
    <g>
      <Hcn x={x0 - 24} y={-h - 24} w={w + 48} h={h + 24} f={M.go} />
      <Hcn x={x0} y={-h} w={w} h={h - KHE} f="#6f7f66" />
      {[0.25, 0.5, 0.75].map((t) => <Ke key={t} d={`M ${x0 + w * t} ${-h} V ${-KHE}`} w={3} o={0.5} />)}
      <Hcn x={x0 + 10} y={-h + 66} w={w - 20} h={26} f="#5f6e57" net={2} /><Hcn x={x0 + 10} y={-104} w={w - 20} h={26} f="#5f6e57" net={2} />
      <Mang d={`M ${x0} ${-h} H ${x0 + w} V ${-h + 14} H ${x0} Z`} o={0.25} />
      {/* khe sáng */}
      <rect x={x0} y={-KHE} width={w} height={KHE} fill={sang ? m.sang('#ffdf8c') : m('#1b1a20')} />
      {bong ? [-0.17, 0.13].map((t) => <rect key={t} x={w * t - 17} y={-KHE} width={40} height={KHE} fill="#0d0c12" />) : null}
      <Ke d={`M ${x0} ${-KHE} H ${x0 + w}`} w={3} o={0.9} />
      {/* then gỗ gài ngang, hai móc sắt, một móc trên khung */}
      {[x0 + 44, x0 + w - 40].map((x) => <Hcn key={x} x={x - 9} y={yT - 20} w={18} h={44} r={3} f={M.kimToi} />)}
      <Hcn x={x0 + w + 2} y={yT - 20} w={18} h={44} r={3} f={M.kimToi} />
      <Hcn x={x0 + 14} y={yT - 11} w={w + 14} h={24} r={5} f="#b98a52" />
      <Ke d={`M ${x0 + 30} ${yT + 2} h ${w - 60}`} w={2} o={0.4} />
      {napChai ? (
        <g transform={`translate(20 ${yT + 12})`}>
          <path d="M 0 -26 V 26" stroke={m.vien} strokeWidth={3} />
          <K d={Array.from({length: 24}, (_, i) => { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 19 : 23; return `${i ? 'L' : 'M'} ${(Math.cos(a) * r).toFixed(1)} ${(46 + Math.sin(a) * r).toFixed(1)}`; }).join(' ') + ' Z'} f="#e8b93c" />
          <Tron cx={0} cy={46} r={14} f="#f3d06a" net={2} />
          <path d="M -8 50 Q -2 40 4 44 Q 6 38 9 37 M 0 47 L -3 56 M 2 47 L 3 56" stroke="#a4382a" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- đồ lớn tập 1
// Xe hòm đen đuôi dài, đầu xe sang phải. Gốc: giữa đáy. Dài 900, cao 226.
const Banh: React.FC<{x: number}> = ({x}) => <g><Tron cx={x} cy={-46} r={48} f="#17171c" /><Tron cx={x} cy={-46} r={27} f="#9a9da4" net={2.5} /><Tron cx={x} cy={-46} r={9} f="#5d6066" net={2} /></g>;
export const XeHomDen: React.FC<{denBat?: boolean}> = ({denBat = true}) => (
  <g>
    <K d="M -448 -48 L -446 -190 Q -444 -220 -414 -222 L 120 -222 Q 160 -222 188 -186 L 226 -138 L 412 -122 Q 446 -116 450 -90 L 448 -48 Z" f="#1b1b21" />
    <K d="M -420 -204 H -190 V -140 H -424 Z" f="#2a3446" /><K d="M -174 -204 H 4 V -140 H -174 Z" f="#2a3446" /><K d="M 24 -204 H 116 Q 144 -204 164 -178 L 192 -140 H 24 Z" f="#2a3446" />
    {/* rèm trắng khoang sau */}
    <K d={`M -420 -204 H -190 V -196 ${Array.from({length: 8}, (_, i) => `Q ${-204 - i * 28.7} -178 ${-218.7 - i * 28.7} -196`).join(' ')} Z`} f="#e9e6dc" net={2} />
    <Ke d="M 14 -210 V -56 M -182 -210 V -56 M 206 -134 L 210 -60" w={2.5} o={0.6} />
    <Hcn x={-40} y={-122} w={34} h={8} r={3} f="#8a8d94" net={2} /><Hcn x={40} y={-122} w={34} h={8} r={3} f="#8a8d94" net={2} />
    <Hcn x={-450} y={-74} w={900} h={12} f="#0f0f13" net={2} />
    {/* hoa vải đen trắng trên nóc mũi xe */}
    {[0, 1, 2, 3, 4].map((i) => <Tron key={i} cx={320 + Math.cos(i * 1.257) * 15} cy={-140 + Math.sin(i * 1.257) * 10} r={11} f="#e9e6dc" net={2} />)}<Tron cx={320} cy={-140} r={8} f="#d9b43a" net={2} />
    <K d="M 412 -120 L 446 -106 L 444 -90 L 406 -98 Z" f={denBat ? '#ffe9a8' : '#cfcabb'} sang={denBat} /><Hcn x={-450} y={-116} w={12} h={26} f="#c4262c" net={2} />
    <Mang d="M -400 -140 L -350 -204 H -310 L -360 -140 Z M 60 -140 L 100 -204 H 124 L 90 -140 Z" sang o={0.1} />
    <Banh x={-292} /><Banh x={296} />
  </g>
);
// Quan tài chưa đậy nắp, nhìn chếch để thấy lòng trống. Gốc: giữa đáy. Dài 620, cao 190.
export const QuanTaiMo: React.FC = () => (
  <g>
    <Hcn x={-230} y={-30} w={60} h={30} f={M.goToi} /><Hcn x={170} y={-30} w={60} h={30} f={M.goToi} />
    <K d="M -310 -142 L -280 -196 L 288 -178 L 310 -122 Z" f="#c8995c" /><K d="M -286 -146 L -264 -186 L 272 -170 L 288 -128 Z" f="#1f1714" />
    <K d="M -286 -146 L -264 -186 L -248 -186 L -262 -145 Z" f="#5b4030" net={2} />
    <K d="M -310 -142 L 310 -122 V -34 L -310 -30 Z" f="#b98a52" />
    <Ke d="M -290 -112 L 290 -98 M -290 -82 L 290 -74 M -290 -54 L 290 -52" f={M.goToi} w={2.5} o={0.5} />
    <Mang d="M -310 -56 L 310 -54 V -34 L -310 -30 Z" o={0.15} />
  </g>
);
// Nắp quan tài kê trên hai con ngựa gỗ: sáu đinh đóng mồi, đinh thứ bảy nằm bên cạnh. Gốc: giữa đáy. Dài 600, cao 190.
export const NapTrenNgua: React.FC = () => (
  <g>
    {[-190, 190].map((x) => <g key={x}><K d={`M ${x - 12} -128 L ${x - 62} 0 H ${x - 42} L ${x} -118 L ${x + 42} 0 H ${x + 62} L ${x + 12} -128 Z`} f={M.go} /><Hcn x={x - 40} y={-58} w={80} h={12} f={M.goToi} net={2} /><Hcn x={x - 60} y={-140} w={120} h={18} f={M.go} /></g>)}
    <K d="M -300 -140 L -280 -176 H 286 L 304 -140 Z" f="#c8995c" /><Hcn x={-300} y={-140} w={604} h={16} f="#a87642" />
    {[-250, -150, -50, 50, 150, 250].map((x) => <g key={x}><path d={`M ${x} -160 V -194`} stroke="#2b2620" strokeWidth={8} /><path d={`M ${x} -160 V -194`} stroke="#a9adb4" strokeWidth={4} /><Tron cx={x} cy={-195} r={9} ry={4.5} f="#8a8d94" net={2} /></g>)}
    <path d="M 270 -150 L 300 -157" stroke="#2b2620" strokeWidth={8} /><path d="M 270 -150 L 300 -157" stroke="#a9adb4" strokeWidth={4} /><Tron cx={269} cy={-150} r={4} ry={8} f="#8a8d94" net={2} />
  </g>
);
// Áo thọ gấm đen thêu chữ vàng treo móc, tay buông. Gốc: móc trên, đo xuống 330.
export const AoThoTreo: React.FC = () => (
  <g>
    <path d="M 0 -14 q 10 0 8 10 L 0 14 L -56 34 M 0 14 L 56 34" fill="none" stroke="#6d6d76" strokeWidth={5} strokeLinecap="round" />
    <K d="M -26 22 L -66 38 L -92 214 L -56 220 L -46 120 L -62 326 H 62 L 46 120 L 56 220 L 92 214 L 66 38 L 26 22 Q 0 40 -26 22 Z" f="#24212b" />
    <Ke d="M -26 22 Q 0 44 26 22 M 8 36 Q 40 60 44 110 M -91 204 L -57 210 M 91 204 L 57 210 M -61 312 H 61" f="#d9b43a" w={4} o={0.95} />
    {[[0, 96], [-30, 170], [30, 170], [0, 240], [-36, 286], [36, 286]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={15} fill="none" stroke="#d9b43a" strokeWidth={2.4} opacity={0.9} /><path d={`M ${x - 8} ${y - 6} h 16 M ${x} ${y - 11} v 22 M ${x - 8} ${y} h 16 M ${x - 6} ${y + 6} h 12`} stroke="#d9b43a" strokeWidth={2} opacity={0.9} /></g>)}
  </g>
);
