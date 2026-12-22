// Đồ lớn của pa001 theo bảng cảnh (2026-12-21) và khung màn hình ti vi phủ lên cảnh. Gốc đồ đặt: giữa đáy; câu đối treo: giữa mép trên.
import React, {useId} from 'react';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';

const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';

// Ti vi màn cong trên xe đẩy, ngăn dưới để đầu máy. children: hình trong màn (gốc giữa màn, rộng 214, cao 160)
export const TiViCu: React.FC<{bat?: boolean; children?: React.ReactNode}> = ({bat = true, children}) => {
  const m = useMau(), id = useId().replace(/:/g, ''), f = useCurrentFrame();
  const man = 'M -107 -72 Q 0 -86 107 -72 Q 116 0 107 72 Q 0 86 -107 72 Q -116 0 -107 -72 Z';
  return (
    <g>
      <Hcn x={-140} y={-292} w={16} h={276} f={M.kimToi} /><Hcn x={124} y={-292} w={16} h={276} f={M.kimToi} />
      <Hcn x={-155} y={-302} w={310} h={18} f={M.go} /><Hcn x={-150} y={-130} w={300} h={16} f={M.go} />
      <Hcn x={-104} y={-180} w={208} h={50} f="#3a3c45" /><Hcn x={-90} y={-168} w={112} h={18} f="#17181d" net={2} /><rect x={38} y={-168} width={50} height={14} fill={m.sang('#4fbf8c')} />
      {[-132, 132].map((x) => <Tron key={x} cx={x} cy={-10} r={11} f="#2a2a30" />)}
      <Ke d="M -30 -556 L -76 -612 M -20 -556 L 34 -618" w={4} o={0.9} />
      <Hcn x={-158} y={-556} w={316} h={254} r={16} f="#5a4c42" /><Mang d="M -148 -548 H 148 V -538 H -148 Z" sang o={0.15} />
      <g transform="translate(-24 -434)">
        <Hcn x={-124} y={-96} w={248} h={192} r={18} f="#26262c" />
        <clipPath id={id}><path d={man} /></clipPath>
        <g clipPath={`url(#${id})`}>
          <rect x={-120} y={-90} width={240} height={180} fill={bat ? '#7f9bb0' : '#2f3a3c'} />
          {bat ? children : null}
          {bat ? <rect x={-120} y={-90 + ((f * 2.2) % 190)} width={240} height={14} fill="#fff" opacity={0.13} /> : null}
          <path d="M -104 -66 Q -50 -78 -20 -76 L -70 -14 Q -98 -10 -110 0 Z" fill="#fff" opacity={0.16} />
        </g>
        <path d={man} fill="none" stroke={m.vien} strokeWidth={4} />
      </g>
      <Tron cx={128} cy={-512} r={15} f={M.kim} /><Tron cx={128} cy={-468} r={15} f={M.kim} /><Ke d="M 128 -512 v -11 M 128 -468 l 9 -6" w={3} o={0.9} />
      {[0, 1, 2, 3, 4].map((i) => <Ke key={i} d={`M 114 ${-430 + i * 14} h 28`} w={4} o={0.6} />)}
    </g>
  );
};

// Tủ sắt gửi đồ, ô đánh số, một ngăn mở ra trống không
export const TuGuiDo: React.FC = () => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-300} y={-440} w={600} h={426} f="#6f8790" /><Hcn x={-308} y={-452} w={616} h={18} f="#5a7079" /><Hcn x={-290} y={-14} w={580} h={14} f="#3c4a50" />
      {[...Array(15).keys()].sort((a, b) => Number(a === 7) - Number(b === 7)).map((i) => {
        const x = -286 + (i % 5) * 116, y = -422 + Math.floor(i / 5) * 134, mo = i === 7;
        return (
          <g key={i}>
            <Hcn x={x} y={y} w={108} h={124} f={mo ? '#23292d' : '#86a0a9'} />
            {mo ? <g><Mang d={`M ${x} ${y + 104} H ${x + 108} V ${y + 124} H ${x} Z`} sang o={0.1} /><K d={`M ${x + 108} ${y} L ${x + 150} ${y + 14} V ${y + 134} L ${x + 108} ${y + 124} Z`} f="#9db4bc" /></g> : (
              <g><Ke d={[0, 1, 2].map((k) => `M ${x + 30} ${y + 86 + k * 10} h 48`).join(' ')} w={3} /><Hcn x={x + 86} y={y + 48} w={12} h={26} r={3} f={M.kimToi} net={2} />
                <text x={x + 46} y={y + 54} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={34} fill={m('#f0ead6')}>{i + 1}</text></g>
            )}
          </g>
        );
      })}
    </g>
  );
};

// Vỏ chai xếp thẳng hàng, xanh cạnh xanh, nâu cạnh nâu, nhãn quay ra ngoài
export const HangVoChai: React.FC = () => (
  <g>
    {Array.from({length: 14}, (_, i) => {
      const c = i < 7 ? '#4d8562' : '#8a5530', x = -260 + i * 40;
      return <g key={i} transform={`translate(${x} 0)`}><K d="M -15 0 V -66 Q -15 -80 -7 -88 V -118 H 7 V -88 Q 15 -80 15 -66 V 0 Z" f={c} /><Hcn x={-15} y={-56} w={30} h={30} f={i < 7 ? '#efe6c8' : '#e3c072'} net={2} /><Ke d="M -8 -46 H 8 M -8 -37 H 4" w={2.5} o={0.7} /><Mang d="M -10 -82 h 4 v 20 h -4 Z" sang o={0.4} /></g>;
    })}
  </g>
);

// Lò khoai nướng bằng thùng phuy, than hồng, khói
export const LoKhoai: React.FC = () => {
  const m = useMau(), f = useCurrentFrame();
  return (
    <g>
      <K d="M -84 0 V -168 H 84 V 0 Z" f="#6b5a50" /><Ke d="M -84 -116 H 84 M -84 -56 H 84" w={5} o={0.6} />
      <Hcn x={-34} y={-46} w={68} h={34} r={6} f="#1d1614" /><path d="M -28 -14 Q -18 -34 -8 -18 Q 2 -40 12 -18 Q 20 -30 28 -14 Z" fill={m.sang('#ff8b3a')} opacity={0.8 + Math.sin(f / 7) * 0.2} />
      <Tron cx={0} cy={-168} r={92} ry={20} f="#3a302c" /><Ke d="M -80 -168 H 80 M -66 -176 H 66 M -66 -159 H 66" f={M.kim} w={3} o={0.8} />
      {[[-46, -178, -8], [6, -174, 6], [50, -181, -14], [-18, -190, 10]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><K d="M -32 0 Q -18 -17 6 -14 Q 26 -12 34 2 Q 16 15 -8 13 Q -26 12 -32 0 Z" f="#8f4a44" /><Ke d="M -12 -4 h 8 M 8 4 h 8" w={2} /></g>)}
      <g transform="translate(6 -196) rotate(-10)"><K d="M -20 -2 Q 0 -13 20 -2 Q 0 10 -20 -2 Z" f="#f0b04a" net={2} /></g>
      {[-30, 20].map((x, i) => <path key={x} d={`M ${x} -214 q ${14 + Math.sin(f / 16 + i) * 8} -28 0 -54 t 0 -50`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.26} />)}
    </g>
  );
};

// Viên gạch lát nền nhấc lên, bên dưới là hốc cất sổ. Nhìn chếch từ trên
export const GachLat: React.FC = () => (
  <g>
    <K d="M -120 -84 H 96 L 126 0 H -156 Z" f="#8f8578" /><Ke d="M -26 -84 L -34 0 M -136 -42 H 111" w={3} o={0.7} />
    <K d="M -22 -80 H 88 L 102 -44 H -26 Z" f="#1c1715" /><Mang d="M -22 -80 H 88 L 92 -70 H -23 Z" o={0.5} />
    <K d="M 2 -72 H 66 L 72 -52 H -2 Z" f="#5a6350" net={2.5} /><Ke d="M 12 -66 Q 34 -60 62 -66" w={2} />
    <g transform="translate(118 -70) rotate(24)"><K d="M -20 -54 H 48 L 58 42 H -30 Z" f="#a59a8a" /><K d="M -30 42 H 58 V 54 H -30 Z" f="#7a7064" /><Mang d="M -14 -46 H 10 L 2 34 H -22 Z" sang o={0.15} /></g>
  </g>
);

// Hai vế câu đối đỏ hai bên cổng. rong: khoảng cách giữa hai vế
export const CauDoi: React.FC<{rong?: number}> = ({rong = 440}) => {
  const m = useMau();
  return (
    <g>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${(s * rong) / 2} 0)`}>
          <Hcn x={-48} y={0} w={96} h={390} f="#a8292c" /><Hcn x={-39} y={9} w={78} h={372} f="none" net={2.5} /><Hcn x={-56} y={-8} w={112} h={18} r={6} f={M.go} /><Hcn x={-56} y={380} w={112} h={18} r={6} f={M.go} />
          {(s < 0 ? ['Hiếu', 'cha', 'kính', 'mẹ'] : ['Nghĩa', 'nặng', 'tình', 'sâu']).map((t, i) => <text key={t} x={0} y={78 + i * 84} textAnchor="middle" fontFamily='Georgia, "Times New Roman", serif' fontWeight={700} fontSize={i ? 32 : 30} fill={m('#ecc25a')}>{t}</text>)}
        </g>
      ))}
    </g>
  );
};

// Khung ti vi phủ lên cả cảnh 1920x1080: bo góc cong, nhiễu ngang, đồng hồ quay phim ở góc phải dưới.
// gio: giờ quay lúc bắt đầu cảnh, tính bằng giây trong ngày. nhay: ở khung hình nào đồng hồ nhảy thêm bao nhiêu giây (đĩa bị cắt: 40).
export const KhungTiVi: React.FC<{gio?: number; nhay?: {luc: number; giay: number}; dongHo?: boolean}> = ({gio = 5 * 3600 + 12 * 60 + 8, nhay, dongHo = true}) => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  const s = gio + Math.floor(f / fps) + (nhay && f >= nhay.luc ? nhay.giay : 0), h2 = (n: number) => String(n).padStart(2, '0');
  const chop = nhay ? f - nhay.luc : -99, manh = chop >= -3 && chop <= 5;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <rect width={1920} height={1080} fill="#8fb0c8" opacity={0.1} />
      {Array.from({length: 90}, (_, i) => <rect key={i} x={0} y={i * 12} width={1920} height={4} fill="#000" opacity={0.09} />)}
      {Array.from({length: manh ? 12 : 3}, (_, i) => <rect key={i} x={0} y={random(`tv${i}-${Math.floor(f / 2)}`) * 1080} width={1920} height={manh ? 34 : 5} fill="#fff" opacity={manh ? 0.5 : 0.2} />)}
      <rect x={0} y={((f * 5) % 1300) - 160} width={1920} height={120} fill="#fff" opacity={0.05} />
      {dongHo ? <text x={1710} y={940} textAnchor="end" fontFamily='"Courier New", monospace' fontWeight={700} fontSize={64} fill="#fff" stroke="#111" strokeWidth={9} paintOrder="stroke">{`${h2(Math.floor(s / 3600))}:${h2(Math.floor(s / 60) % 60)}:${h2(s % 60)}`}</text> : null}
      <path fillRule="evenodd" d="M -10 -10 H 1930 V 1090 H -10 Z M 130 78 Q 960 26 1790 78 Q 1850 84 1856 140 Q 1886 540 1856 940 Q 1850 996 1790 1002 Q 960 1054 130 1002 Q 70 996 64 940 Q 34 540 64 140 Q 70 84 130 78 Z" fill="#1b1a1f" stroke="#0b0a0d" strokeWidth={10} />
      <path d="M 130 120 Q 500 84 900 78 L 420 420 Q 140 450 92 560 Q 78 300 100 160 Z" fill="#fff" opacity={0.05} />
    </svg>
  );
};
