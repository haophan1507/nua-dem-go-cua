// Khối cho bối cảnh phố và công trình lô 2: nhà thờ, sân ga, cổng sắt, ban công chuồng cọp, giàn giáo, cần cẩu, nhà máy,
// cây xăng, container, tàu, bồn nước, nhà phố cổ. Gốc khối: giữa đáy (chân trên mặt đất) trừ khi ghi khác. Chỉ khai màu gốc ban ngày.
import React from 'react';
import {random} from 'remotion';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';
import {BE_TONG, BE_TONG_TOI, TON_XANH} from './pho';
import {DenLong} from './le';

const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
export const Chu: React.FC<{x: number; y: number; co?: number; f?: string; t: string; dam?: number; sang?: boolean}> = ({x, y, co = 24, f = M.giay, t, dam = 700, sang = false}) => {
  const m = useMau();
  return <text x={x} y={y} textAnchor="middle" fontFamily={CHU} fontWeight={dam} fontSize={co} fill={sang ? m.sang(f) : m(f)}>{t}</text>;
};

// Ô cửa sổ vuông có khung, song dọc; về chiều và đêm có thể sáng đèn. (x, y) là góc trên trái.
export const OCuaSo: React.FC<{x: number; y: number; w?: number; h?: number; sang?: boolean; song?: number; khung?: string; kinh?: string}> = ({x, y, w = 90, h = 110, sang = false, song = 2, khung = M.voiToi, kinh = '#5d6f7c'}) => {
  const m = useMau();
  const bat = sang && m.gio !== 'ngay';
  return (
    <g>
      <Hcn x={x - 8} y={y - 8} w={w + 16} h={h + 16} f={khung} net={2.5} />
      <rect x={x} y={y} width={w} height={h} fill={bat ? m.sang('#e9b866') : m(kinh)} stroke={m.vien} strokeWidth={3} />
      {Array.from({length: song}, (_, i) => <Ke key={i} d={`M ${x + ((i + 1) * w) / (song + 1)} ${y} v ${h}`} w={3} f={M.kimToi} o={0.9} />)}
      <Ke d={`M ${x} ${y + h / 2} h ${w}`} w={3} o={0.6} />
    </g>
  );
};

// ---------------------------------------------------------------- nhà thờ
// Tháp chuông nhà thờ: thân vuông, vòm chuông, mái nhọn, thánh giá. Cao tới đỉnh thánh giá: cao + w * 1,5.
export const ThapChuong: React.FC<{w?: number; cao?: number}> = ({w = 200, cao = 520}) => {
  const hw = w / 2, mai = w * 1.35;
  return (
    <g>
      <Hcn x={-hw} y={-cao} w={w} h={cao} f={M.voi} />
      <Hcn x={-hw - 8} y={-30} w={w + 16} h={30} f={M.voiToi} />
      <Mang d={`M ${hw - 40} ${-cao} H ${hw} V 0 H ${hw - 40} Z`} o={0.12} />
      {/* vòm chuông */}
      <K d={`M ${-hw * 0.5} ${-cao + 200} V ${-cao + 90} Q ${-hw * 0.5} ${-cao + 30} 0 ${-cao + 30} Q ${hw * 0.5} ${-cao + 30} ${hw * 0.5} ${-cao + 90} V ${-cao + 200} Z`} f={M.toi} />
      <K d={`M -16 ${-cao + 100} Q -18 ${-cao + 70} 0 ${-cao + 66} Q 18 ${-cao + 70} 16 ${-cao + 100} Z`} f={M.vang} net={2.5} />
      <Tron cx={0} cy={-cao + 102} r={5} f={M.kimToi} net={2} />
      <Hcn x={-hw - 6} y={-cao + 214} w={w + 12} h={16} f={M.voiToi} />
      {/* cửa sổ cao hẹp */}
      <K d={`M -16 ${-cao + 440} V ${-cao + 330} Q -16 ${-cao + 300} 0 ${-cao + 300} Q 16 ${-cao + 300} 16 ${-cao + 330} V ${-cao + 440} Z`} f={M.toi} net={2.5} />
      <Hcn x={-hw - 6} y={-cao - 10} w={w + 12} h={22} f={M.voiToi} />
      {/* mái nhọn và thánh giá */}
      <K d={`M ${-hw - 8} ${-cao - 10} L 0 ${-cao - mai} L ${hw + 8} ${-cao - 10} Z`} f={M.ngoiToi} />
      <Mang d={`M 0 ${-cao - mai} L ${hw + 8} ${-cao - 10} H 0 Z`} o={0.14} />
      <Ke d={`M 0 ${-cao - mai} v -56 M -17 ${-cao - mai - 36} h 34`} w={7} f={M.voi} o={1} />
    </g>
  );
};

// Mặt tiền nhà thờ: hình hộp, đầu hồi tam giác, hoa hồng tròn, cửa vòm lớn, hai cửa sổ vòm, thánh giá. Cao tới chóp: cao + 170.
export const MatTienNhaTho: React.FC<{w?: number; cao?: number; den?: boolean}> = ({w = 520, cao = 420, den = true}) => {
  const hw = w / 2, m = useMau();
  const bat = den && m.gio !== 'ngay';
  return (
    <g>
      <Hcn x={-hw} y={-cao} w={w} h={cao} f={M.voi} />
      <K d={`M ${-hw - 14} ${-cao} L 0 ${-cao - 160} L ${hw + 14} ${-cao} Z`} f={M.voi} />
      <K d={`M ${-hw - 14} ${-cao} L 0 ${-cao - 160} L ${hw + 14} ${-cao} L ${hw - 4} ${-cao + 14} L 0 ${-cao - 128} L ${-hw + 4} ${-cao + 14} Z`} f={M.ngoiToi} />
      <Mang d={`M ${hw - 60} ${-cao} H ${hw} V 0 H ${hw - 60} Z`} o={0.12} />
      <Hcn x={-hw - 6} y={-34} w={w + 12} h={34} f={M.voiToi} />
      {/* hoa hồng tròn */}
      <Tron cx={0} cy={-cao + 110} r={62} f={M.voiToi} />
      <Tron cx={0} cy={-cao + 110} r={48} f={bat ? '#e9b866' : M.xanh} sang={bat} />
      {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI; return <Ke key={i} d={`M ${Math.cos(a) * 48} ${-cao + 110 - Math.sin(a) * 48} L ${-Math.cos(a) * 48} ${-cao + 110 + Math.sin(a) * 48}`} w={3} o={0.6} />; })}
      <Tron cx={0} cy={-cao + 110} r={12} f={M.voiToi} net={2.5} />
      {/* cửa sổ vòm hai bên */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <K d={`M ${s * 150 - 30} ${-cao + 320} V ${-cao + 220} Q ${s * 150 - 30} ${-cao + 180} ${s * 150} ${-cao + 180} Q ${s * 150 + 30} ${-cao + 180} ${s * 150 + 30} ${-cao + 220} V ${-cao + 320} Z`} f={bat ? '#e9b866' : M.toi} sang={bat} />
          <Ke d={`M ${s * 150} ${-cao + 182} V ${-cao + 320}`} w={3} o={0.7} />
        </g>
      ))}
      {/* cửa vòm lớn */}
      <K d={`M -64 -34 V -218 Q -64 -290 0 -290 Q 64 -290 64 -218 V -34 Z`} f={M.voiToi} />
      <K d={`M -50 -34 V -216 Q -50 -272 0 -272 Q 50 -272 50 -216 V -34 Z`} f={M.goToi} />
      <Ke d="M 0 -272 V -34" w={3} o={0.7} />
      <Tron cx={-12} cy={-130} r={4} f={M.vang} net={1.5} />
      <Tron cx={12} cy={-130} r={4} f={M.vang} net={1.5} />
      {/* thánh giá trên đỉnh */}
      <Ke d={`M 0 ${-cao - 160} v -64 M -20 ${-cao - 196} h 40`} w={8} f={M.voiToi} o={1} />
    </g>
  );
};

// ---------------------------------------------------------------- sân ga
// Đường ray nhìn nghiêng từ mép sân ga: hai thanh ray ngang, tà vẹt đều, đá dăm. Phủ x0..x1, mặt dưới ở y.
export const DuongRayNgang: React.FC<{x0: number; x1: number; y: number; h?: number}> = ({x0, x1, y, h = 110}) => (
  <g>
    <Hcn x={x0} y={y - h} w={x1 - x0} h={h} f="#6e675c" khongVien />
    {Array.from({length: Math.ceil((x1 - x0) / 46)}, (_, i) => <Hcn key={i} x={x0 + i * 46} y={y - h * 0.62} w={22} h={h * 0.5} f={M.goToi} khongVien o={0.9} />)}
    <Hcn x={x0} y={y - h * 0.5} w={x1 - x0} h={9} f={M.kim} net={2} />
    <Hcn x={x0} y={y - h * 0.86} w={x1 - x0} h={8} f={M.kim} net={2} />
    <Mang d={`M ${x0} ${y - h} H ${x1} v 18 H ${x0} Z`} o={0.14} />
  </g>
);
// Mái che sân ga: dải mái tôn dài chống bằng cột thép có vòm. y: mặt sân ga, cao: tới mép dưới mái.
export const MaiSanGa: React.FC<{x0: number; x1: number; y: number; cao?: number; cot?: number[]}> = ({x0, x1, y, cao = 620, cot = []}) => (
  <g>
    {cot.map((cx) => (
      <g key={cx}>
        <Hcn x={cx - 14} y={y - cao} w={28} h={cao} f={M.kimToi} net={2.5} />
        <Hcn x={cx - 24} y={y - 20} w={48} h={20} f={BE_TONG_TOI} />
        <K d={`M ${cx - 14} ${y - cao + 130} Q ${cx - 70} ${y - cao + 120} ${cx - 90} ${y - cao + 20} L ${cx - 70} ${y - cao + 20} Q ${cx - 58} ${y - cao + 90} ${cx - 14} ${y - cao + 100} Z`} f={M.kim} net={2} />
        <K d={`M ${cx + 14} ${y - cao + 130} Q ${cx + 70} ${y - cao + 120} ${cx + 90} ${y - cao + 20} L ${cx + 70} ${y - cao + 20} Q ${cx + 58} ${y - cao + 90} ${cx + 14} ${y - cao + 100} Z`} f={M.kim} net={2} />
      </g>
    ))}
    <Hcn x={x0} y={y - cao - 70} w={x1 - x0} h={70} f={M.ngoiToi} />
    <Hcn x={x0} y={y - cao - 14} w={x1 - x0} h={16} f={M.kimToi} />
    {Array.from({length: Math.ceil((x1 - x0) / 60)}, (_, i) => <Ke key={i} d={`M ${x0 + i * 60} ${y - cao - 70} v 56`} o={0.25} />)}
  </g>
);
// Đồng hồ nhà ga treo thanh ngang: mặt tròn, hai kim. Gốc: điểm treo trần.
export const DongHo: React.FC<{r?: number; dai?: number}> = ({r = 56, dai = 90}) => (
  <g>
    <Ke d={`M 0 0 V ${dai}`} w={6} f={M.kimToi} o={1} />
    <Tron cx={0} cy={dai + r} r={r} f={M.giay} net={4} />
    <Tron cx={0} cy={dai + r} r={r - 8} f={M.giay} net={1.5} />
    <Ke d={`M 0 ${dai + r} L 0 ${dai + r * 0.2} M 0 ${dai + r} L ${r * 0.5} ${dai + r * 1.2}`} w={5} f={M.toi} o={1} />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <Ke key={i} d={`M ${Math.sin(a) * (r - 12)} ${dai + r - Math.cos(a) * (r - 12)} L ${Math.sin(a) * (r - 5)} ${dai + r - Math.cos(a) * (r - 5)}`} w={3} o={0.8} />; })}
  </g>
);
// Toa tàu cũ nhìn nghiêng đậu trên ray: thân rỉ, cửa sổ đều, bánh sắt. Rộng w, cao 190. Gốc: giữa đáy.
export const ToaTau: React.FC<{w?: number; mau?: string; sang?: boolean}> = ({w = 760, mau = '#5c6b73', sang = false}) => {
  const m = useMau();
  const bat = sang && m.gio !== 'ngay';
  const n = Math.floor((w - 120) / 100);
  return (
    <g>
      <Hcn x={-w / 2} y={-250} w={w} h={190} r={16} f={mau} />
      <Hcn x={-w / 2} y={-110} w={w} h={50} f={M.doToi} khongVien o={0.8} />
      <Hcn x={-w / 2 + 6} y={-262} w={w - 12} h={22} r={8} f={M.kimToi} />
      {Array.from({length: n}, (_, i) => <Hcn key={i} x={-w / 2 + 60 + i * 100} y={-218} w={70} h={64} r={5} f={bat && i % 3 !== 1 ? '#e9b866' : '#1f2630'} sang={bat && i % 3 !== 1} net={2.5} />)}
      <Hcn x={-w / 2 + 20} y={-60} w={w - 40} h={24} f={M.kimToi} />
      {[-w * 0.36, -w * 0.28, w * 0.28, w * 0.36].map((cx) => <g key={cx}><Tron cx={cx} cy={-26} r={26} f={M.toi} net={3} /><Tron cx={cx} cy={-26} r={9} f={M.kim} net={2} /></g>)}
      <Mang d={`M ${-w / 2} -250 H ${w / 2} V -230 H ${-w / 2} Z`} sang o={0.08} />
    </g>
  );
};

// ---------------------------------------------------------------- cổng sắt, tường rào
// Trụ cổng gạch có mũ và đèn. Gốc giữa đáy; cao `cao`, rộng 70.
export const TruCong: React.FC<{cao?: number; den?: boolean}> = ({cao = 420, den = true}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-35} y={-cao} w={70} h={cao} f={M.voi} />
      <Hcn x={-42} y={-cao - 18} w={84} h={22} f={M.voiToi} />
      <Hcn x={-42} y={-40} w={84} h={40} f={M.voiToi} />
      <Mang d={`M 14 ${-cao} H 35 V 0 H 14 Z`} o={0.12} />
      <Hcn x={-6} y={-cao - 44} w={12} h={26} f={M.kimToi} net={2} />
      <Tron cx={0} cy={-cao - 58} r={17} f={den && m.gio !== 'ngay' ? '#ffe9a8' : M.giay} sang={den} net={2.5} />
    </g>
  );
};
// Cổng sắt hai cánh giữa hai trụ gạch. `mo`: 0 đóng, 1 mở hẳn (cánh gập sát trụ). Gốc giữa đáy; rộng w giữa tâm hai trụ.
export const CongSat: React.FC<{w?: number; cao?: number; mo?: number; mau?: string; den?: boolean}> = ({w = 700, cao = 380, mo = 0.3, mau = M.kimToi, den = true}) => {
  const trong = w - 70, canh = (trong / 2) * (1 - mo * 0.85);
  const thanh = (x0: number, dir: 1 | -1) => (
    <g>
      <Hcn x={dir > 0 ? x0 : x0 - canh} y={-cao + 60} w={canh} h={cao - 90} f="none" net={5} />
      {Array.from({length: Math.floor(canh / 26)}, (_, i) => <Ke key={i} d={`M ${x0 + dir * (14 + i * 26)} ${-cao + 62} V ${-32}`} w={4} f={M.kimToi} o={1} />)}
      <Hcn x={dir > 0 ? x0 : x0 - canh} y={-cao + 150} w={canh} h={8} f={mau} net={2} />
      <Hcn x={dir > 0 ? x0 : x0 - canh} y={-90} w={canh} h={8} f={mau} net={2} />
      {Array.from({length: Math.floor(canh / 26)}, (_, i) => <K key={i} d={`M ${x0 + dir * (14 + i * 26) - 5} ${-cao + 62} L ${x0 + dir * (14 + i * 26)} ${-cao + 40} L ${x0 + dir * (14 + i * 26) + 5} ${-cao + 62} Z`} f={mau} net={1.5} />)}
    </g>
  );
  return (
    <g>
      {thanh(-w / 2 + 35, 1)}
      {thanh(w / 2 - 35, -1)}
      <g transform={`translate(${-w / 2} 0)`}><TruCong cao={cao + 40} den={den} /></g>
      <g transform={`translate(${w / 2} 0)`}><TruCong cao={cao + 40} den={den} /></g>
    </g>
  );
};
// Bảng tên treo trên cổng hoặc dựng trên hai chân: nền màu, chữ trắng. Gốc: giữa đáy bảng.
export const BangTen: React.FC<{w?: number; h?: number; t: string; mau?: string; co?: number}> = ({w = 360, h = 70, t, mau = M.xanh, co = 32}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} r={5} f={mau} />
    <Hcn x={-w / 2 + 6} y={-h + 6} w={w - 12} h={h - 12} r={3} f="none" net={2} />
    <Chu x={0} y={-h / 2 + co * 0.35} co={co} t={t} />
  </g>
);
// Trạm gác nhỏ: mái bằng, cửa sổ kính, cửa ra vào. Gốc giữa đáy; rộng 220, cao 260.
export const TramGac: React.FC<{sang?: boolean}> = ({sang = true}) => {
  const m = useMau();
  const bat = sang && m.gio !== 'ngay';
  return (
    <g>
      <Hcn x={-110} y={-260} w={220} h={260} f={M.voi} />
      <Hcn x={-122} y={-282} w={244} h={26} f={M.voiToi} />
      <Hcn x={-90} y={-210} w={110} h={90} f={bat ? '#e9b866' : '#5d6f7c'} sang={bat} />
      <Ke d="M -35 -210 V -120 M -90 -165 H 20" w={3} f={M.kimToi} o={0.9} />
      <Hcn x={44} y={-190} w={46} h={190} f={M.goToi} />
      <Tron cx={54} cy={-96} r={4} f={M.vang} net={1.5} />
      <Mang d="M 70 -260 H 110 V 0 H 70 Z" o={0.12} />
    </g>
  );
};
// Thanh chắn barie đỏ trắng trên trụ hộp. Gốc: chân trụ; thanh dài w, hướng sang phải.
export const BarieChan: React.FC<{w?: number; nang?: number}> = ({w = 360, nang = 0}) => (
  <g>
    <Hcn x={-30} y={-120} w={60} h={120} r={4} f={M.kim} />
    <Hcn x={-22} y={-104} w={44} h={20} f={M.do} khongVien />
    <g transform={`translate(0 -100) rotate(${-nang * 70})`}>
      <Hcn x={0} y={-10} w={w} h={20} f={M.giay} net={2.5} />
      {Array.from({length: Math.floor(w / 70)}, (_, i) => <Hcn key={i} x={30 + i * 70} y={-10} w={34} h={20} f={M.do} khongVien />)}
    </g>
  </g>
);

// ---------------------------------------------------------------- chung cư cũ
// Ban công chuồng cọp: sàn bê tông, lồng sắt có mái và lưới, đồ đạc bên trong (chậu cây, quần áo) theo seed. Gốc giữa đáy; w rộng, h cao lồng.
export const BanCongCop: React.FC<{w?: number; h?: number; seed?: string; sang?: boolean}> = ({w = 230, h = 140, seed = 'cc', sang = false}) => {
  const m = useMau();
  const bat = sang && m.gio !== 'ngay';
  const hw = w / 2, n = Math.floor(w / 26);
  const k = random(`${seed}-k`);
  return (
    <g>
      <Hcn x={-hw - 8} y={-14} w={w + 16} h={14} f={BE_TONG} />
      {bat ? <Hcn x={-hw + 10} y={-h + 8} w={w - 20} h={h - 22} f={m.sang('#e9b866')} khongVien o={0.55} /> : <Hcn x={-hw + 10} y={-h + 8} w={w - 20} h={h - 22} f={M.toi} khongVien o={0.6} />}
      {/* đồ trong lồng */}
      {k < 0.5 ? <g><Tron cx={-hw * 0.4} cy={-34} r={18} ry={16} f={M.cayToi} net={2} /><Hcn x={-hw * 0.4 - 14} y={-24} w={28} h={14} f={M.ngoi} net={2} /></g> : <g><Ke d={`M ${-hw * 0.6} ${-h + 12} H ${hw * 0.5}`} w={3} o={0.7} /><K d={`M ${-hw * 0.4} ${-h + 12} v 44 h 30 v -44`} f={M.xanh} net={2} /><K d={`M ${hw * 0.1} ${-h + 12} v 52 h 26 v -52`} f={M.giay} net={2} /></g>}
      <Hcn x={hw * 0.3} y={-46} w={40} h={32} r={3} f={M.go} net={2} />
      {/* lồng */}
      <Hcn x={-hw} y={-h} w={w} h={h - 10} f="none" net={5} />
      {Array.from({length: n - 1}, (_, i) => <Ke key={i} d={`M ${-hw + ((i + 1) * w) / n} ${-h} V -14`} w={3} f={M.kimToi} o={1} />)}
      {[0.35, 0.68].map((t) => <Ke key={t} d={`M ${-hw} ${-h * t - 6} H ${hw}`} w={3} f={M.kimToi} o={0.9} />)}
      <K d={`M ${-hw - 14} ${-h} L ${-hw + 10} ${-h - 22} H ${hw - 10} L ${hw + 14} ${-h} Z`} f={M.ngoiToi} />
      <Mang d={`M ${-hw} ${-h} H ${hw} v 20 H ${-hw} Z`} o={0.1} />
    </g>
  );
};
// Máy điều hòa cũ treo tường, vệt nước chảy xuống. Gốc: giữa đáy.
export const MayLanh: React.FC<{w?: number}> = ({w = 96}) => (
  <g>
    <Hcn x={-w / 2} y={-34} w={w} h={34} r={5} f={M.giay} net={2.5} />
    <Ke d={`M ${-w / 2 + 8} -14 H ${w / 2 - 8}`} w={3} o={0.5} />
    <Ke d={`M ${w / 4} 0 v 40 M ${w / 4 + 8} 0 v 70`} w={4} f={M.cayToi} o={0.4} />
  </g>
);

// ---------------------------------------------------------------- công trường
// Giàn giáo: cột thép đứng, thanh chéo, ván sàn mỗi tầng, lưới xanh. Từ x0 tới x1, chân ở y, `tang` tầng cao `cao1`.
export const GianGiao: React.FC<{x0: number; x1: number; y: number; tang?: number; cao1?: number; luoi?: boolean}> = ({x0, x1, y, tang = 3, cao1 = 170, luoi = true}) => {
  const n = Math.max(1, Math.round((x1 - x0) / 150)), b = (x1 - x0) / n, t = y - tang * cao1;
  return (
    <g>
      {luoi ? <Hcn x={x0} y={t} w={x1 - x0} h={tang * cao1} f={M.xanh} khongVien o={0.22} /> : null}
      {Array.from({length: n + 1}, (_, i) => <Hcn key={i} x={x0 + i * b - 5} y={t - 30} w={10} h={tang * cao1 + 30} f={M.kim} net={2} />)}
      {Array.from({length: tang * n}, (_, i) => {
        const c = i % n, r = Math.floor(i / n), xa = x0 + c * b, ya = y - r * cao1;
        return <Ke key={i} d={`M ${xa} ${ya} L ${xa + b} ${ya - cao1}`} w={4} f={M.kimToi} o={0.9} />;
      })}
      {Array.from({length: tang + 1}, (_, r) => <Hcn key={r} x={x0 - 14} y={y - r * cao1 - 6} w={x1 - x0 + 28} h={12} f={M.goSang} net={2.5} />)}
    </g>
  );
};
// Khung nhà bê tông chưa xây: cột, sàn các tầng, vài mảng tường gạch đỏ. Từ x0 tới x1, chân ở y, `tang` tầng cao `cao1`.
export const KhungBeTong: React.FC<{x0: number; x1: number; y: number; tang?: number; cao1?: number; seed?: string}> = ({x0, x1, y, tang = 3, cao1 = 190, seed = 'kbt'}) => {
  const n = Math.max(1, Math.round((x1 - x0) / 250)), b = (x1 - x0) / n;
  return (
    <g>
      {Array.from({length: tang * n}, (_, i) => {
        const c = i % n, r = Math.floor(i / n);
        return random(`${seed}-g-${i}`) < 0.45 ? <Hcn key={i} x={x0 + c * b + 14} y={y - (r + 1) * cao1 + 14} w={b - 28} h={cao1 - 14} f={M.gach} khongVien o={0.9} /> : null;
      })}
      {Array.from({length: n + 1}, (_, i) => <Hcn key={i} x={x0 + i * b - 20} y={y - tang * cao1 - 90} w={40} h={tang * cao1 + 90} f={BE_TONG} />)}
      {Array.from({length: tang + 1}, (_, r) => <Hcn key={r} x={x0 - 30} y={y - r * cao1 - 14} w={x1 - x0 + 60} h={26} f={BE_TONG_TOI} />)}
      {Array.from({length: n + 1}, (_, i) => <Ke key={i} d={`M ${x0 + i * b} ${y - tang * cao1 - 90} v -40 M ${x0 + i * b - 7} ${y - tang * cao1 - 90} v -34 M ${x0 + i * b + 7} ${y - tang * cao1 - 90} v -34`} w={3} f={M.do} o={0.8} />)}
    </g>
  );
};
// Cần cẩu tháp: thân giàn, buồng lái, tay cần dài sang phải, đối trọng, dây cáp móc. Gốc: chân thân. cao: tới tay cần.
export const CanCauThap: React.FC<{cao?: number; tay?: number; moc?: number}> = ({cao = 760, tay = 560, moc = 260}) => (
  <g>
    <Hcn x={-46} y={-cao} w={92} h={cao} f="none" net={5} />
    {Array.from({length: Math.floor(cao / 80)}, (_, i) => <Ke key={i} d={`M -46 ${-i * 80} L 46 ${-(i + 1) * 80} M 46 ${-i * 80} L -46 ${-(i + 1) * 80}`} w={4} f={M.vang} o={1} />)}
    {[-46, 46].map((d) => <Ke key={d} d={`M ${d} 0 V ${-cao}`} w={9} f={M.vang} o={1} />)}
    <Hcn x={-70} y={-16} w={140} h={16} f={BE_TONG_TOI} />
    <Hcn x={-28} y={-cao - 70} w={56} h={64} r={4} f={M.vang} />
    <Hcn x={-16} y={-cao - 58} w={32} h={30} f="#5d6f7c" net={2} />
    <K d={`M -46 ${-cao} H ${tay} L ${tay - 20} ${-cao - 34} H -46 Z`} f={M.vang} />
    <Ke d={`M -20 ${-cao - 34} L ${tay - 20} ${-cao - 34} M 0 ${-cao} L 40 ${-cao - 34} L 80 ${-cao} L 120 ${-cao - 34} L 160 ${-cao} L 200 ${-cao - 34} L 240 ${-cao} L 280 ${-cao - 34} L 320 ${-cao} L 360 ${-cao - 34} L 400 ${-cao} L 440 ${-cao - 34} L 480 ${-cao} L 520 ${-cao - 34}`} w={3} f={M.kimToi} o={0.9} />
    <K d={`M -46 ${-cao} H -180 V ${-cao - 24} H -46 Z`} f={M.vang} />
    <Hcn x={-180} y={-cao - 4} w={86} h={56} f={BE_TONG_TOI} />
    <Ke d={`M 0 ${-cao - 70} L ${tay - 20} ${-cao - 34} M 0 ${-cao - 70} L -150 ${-cao - 24}`} w={3} f={M.kimToi} o={0.9} />
    <Ke d={`M ${tay - 90} ${-cao} V ${-cao + moc}`} w={3} f={M.toi} o={0.9} />
    <K d={`M ${tay - 104} ${-cao + moc} H ${tay - 76} L ${tay - 82} ${-cao + moc + 20} H ${tay - 98} Z`} f={M.kimToi} net={2} />
    <Ke d={`M ${tay - 90} ${-cao + moc + 20} q 16 14 6 30`} w={5} f={M.kimToi} o={1} />
  </g>
);
// Hàng rào tôn công trường: tấm tôn sóng đứng, có chân chống, cửa kéo; từ x0 tới x1, chân ở y, cao h.
export const RaoTon: React.FC<{x0: number; x1: number; y: number; h?: number; mau?: string; seed?: string}> = ({x0, x1, y, h = 170, mau = TON_XANH, seed = 'rt'}) => (
  <g>
    <Hcn x={x0} y={y - h} w={x1 - x0} h={h} f={mau} khongVien />
    {Array.from({length: Math.floor((x1 - x0) / 18)}, (_, i) => <Ke key={i} d={`M ${x0 + 9 + i * 18} ${y - h} V ${y}`} w={3} o={random(`${seed}-${i}`) < 0.5 ? 0.22 : 0.12} />)}
    <Hcn x={x0} y={y - h - 8} w={x1 - x0} h={10} f={M.kimToi} />
    <Hcn x={x0} y={y - 12} w={x1 - x0} h={12} f={M.kimToi} khongVien />
    {Array.from({length: Math.floor((x1 - x0) / 420)}, (_, i) => <Ke key={i} d={`M ${x0 + 210 + i * 420} ${y - h} L ${x0 + 260 + i * 420} ${y + 30}`} w={7} f={M.kimToi} o={1} />)}
    <Mang d={`M ${x0} ${y - h} H ${x1} v 24 H ${x0} Z`} o={0.12} />
  </g>
);
// Đống cát, đống gạch pallet
export const DongCat: React.FC<{w?: number}> = ({w = 260}) => (
  <g>
    <K d={`M ${-w / 2} 0 Q ${-w * 0.3} ${-w * 0.3} ${-w * 0.05} ${-w * 0.36} Q ${w * 0.25} ${-w * 0.3} ${w / 2} 0 Z`} f="#b79c68" />
    <Mang d={`M ${w * 0.05} ${-w * 0.36} Q ${w * 0.25} ${-w * 0.3} ${w / 2} 0 H ${w * 0.1} Z`} o={0.12} />
  </g>
);
export const PalletGach: React.FC<{w?: number; hang?: number}> = ({w = 170, hang = 4}) => (
  <g>
    <Hcn x={-w / 2} y={-14} w={w} h={14} f={M.goToi} net={2.5} />
    {Array.from({length: hang}, (_, r) => Array.from({length: 4}, (_, c) => <Hcn key={`${r}${c}`} x={-w / 2 + 4 + c * ((w - 8) / 4) + (r % 2) * 8} y={-14 - (r + 1) * 28} w={(w - 8) / 4 - 4} h={26} f={M.gach} net={2} />))}
  </g>
);
// Thùng phuy
export const ThungPhuy: React.FC<{mau?: string}> = ({mau = M.xanh}) => (
  <g>
    <Hcn x={-32} y={-86} w={64} h={86} r={6} f={mau} />
    {[0.25, 0.55, 0.8].map((t) => <Ke key={t} d={`M -32 ${-86 * t} H 32`} w={3} o={0.4} />)}
    <Mang d="M 14 -86 H 32 V 0 H 14 Z" o={0.12} />
  </g>
);
// Đèn pha cao trên cột: cột sắt, bảng đèn nhiều bóng. Gốc: chân cột; cao h. Bóng sáng ở (0, -h + 10).
export const CotDenPha: React.FC<{h?: number; huong?: 1 | -1}> = ({h = 600, huong = 1}) => {
  const m = useMau();
  return (
    <g>
      <K d={`M -12 0 L -7 ${-h} L 7 ${-h} L 12 0 Z`} f={M.kim} />
      <Hcn x={-24} y={-16} w={48} h={16} f={BE_TONG_TOI} />
      <g transform={`translate(0 ${-h}) scale(${huong} 1)`}>
        <Hcn x={-62} y={-62} w={124} h={60} r={4} f={M.kimToi} />
        {[-44, -14, 16, 46].map((cx) => [-46, -20].map((cy) => <Tron key={`${cx}${cy}`} cx={cx} cy={cy} r={9} f={m.gio === 'ngay' ? M.giay : '#fff2c4'} sang net={2} />))}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- nhà máy bỏ hoang
// Dãy mái răng cưa nhà xưởng: n răng, mỗi răng nghiêng rồi dựng mặt kính. y: mép dưới mái, cao: độ cao mỗi răng.
export const MaiRangCua: React.FC<{x0: number; x1: number; y: number; n?: number; cao?: number}> = ({x0, x1, y, n = 5, cao = 90}) => {
  const b = (x1 - x0) / n;
  return (
    <g>
      {Array.from({length: n}, (_, i) => (
        <g key={i}>
          <K d={`M ${x0 + i * b} ${y} L ${x0 + i * b} ${y - cao} L ${x0 + (i + 1) * b} ${y} Z`} f={M.ngoiToi} />
          <K d={`M ${x0 + i * b} ${y - cao} L ${x0 + i * b} ${y} H ${x0 + i * b + 18} V ${y - cao} Z`} f="#3f4a52" khongVien />
          <Ke d={`M ${x0 + i * b + 40} ${y - cao * 0.72} L ${x0 + (i + 1) * b - 20} ${y - 12}`} o={0.25} />
        </g>
      ))}
    </g>
  );
};
// Ống khói gạch cao, thon dần, có vòng đai. Gốc: chân. Cao tới đỉnh: cao.
export const OngKhoi: React.FC<{cao?: number; w?: number}> = ({cao = 760, w = 120}) => (
  <g>
    <K d={`M ${-w / 2} 0 L ${-w * 0.3} ${-cao} L ${w * 0.3} ${-cao} L ${w / 2} 0 Z`} f={M.gach} />
    <Mang d={`M ${w * 0.1} 0 L ${w * 0.16} ${-cao} H ${w * 0.3} L ${w / 2} 0 Z`} o={0.13} />
    {[0.25, 0.5, 0.75].map((t) => <Ke key={t} d={`M ${-w * (0.5 - 0.2 * t)} ${-cao * t} H ${w * (0.5 - 0.2 * t)}`} w={6} f={M.gachToi} o={0.8} />)}
    <Hcn x={-w * 0.36} y={-cao - 18} w={w * 0.72} h={22} f={M.gachToi} />
    {Array.from({length: 7}, (_, i) => <Ke key={i} d={`M ${-w * 0.25 + i * w * 0.08} ${-cao * 0.12 - i * 20} h ${w * 0.12}`} w={3} o={0.3} />)}
  </g>
);
// Ô cửa xưởng bể kính: lưới ô vuông, nhiều ô vỡ đen. Từ (x, y) góc trên trái, n cột, m hàng, mỗi ô c.
export const CuaKinhVo: React.FC<{x: number; y: number; n?: number; hang?: number; c?: number; seed?: string}> = ({x, y, n = 6, hang = 3, c = 44, seed = 'kv'}) => (
  <g>
    <Hcn x={x - 6} y={y - 6} w={n * c + 12} h={hang * c + 12} f={M.kimToi} />
    {Array.from({length: n * hang}, (_, i) => {
      const r = random(`${seed}-${i}`);
      return <rect key={i} x={x + (i % n) * c + 2} y={y + Math.floor(i / n) * c + 2} width={c - 4} height={c - 4} fill={r < 0.38 ? '#14181d' : r < 0.6 ? '#4a5a64' : '#6f8088'} />;
    })}
    {Array.from({length: n + 1}, (_, i) => <Ke key={i} d={`M ${x + i * c} ${y} v ${hang * c}`} w={3} f={M.kimToi} o={1} />)}
    {Array.from({length: hang + 1}, (_, i) => <Ke key={i} d={`M ${x} ${y + i * c} h ${n * c}`} w={3} f={M.kimToi} o={1} />)}
  </g>
);
// Cửa cuốn xưởng gỉ sét kéo nửa chừng. Gốc: giữa đáy.
export const CuaCuonGi: React.FC<{w?: number; h?: number; cuon?: number}> = ({w = 300, h = 300, cuon = 0.3}) => (
  <g>
    <Hcn x={-w / 2 - 10} y={-h - 12} w={w + 20} h={h + 12} f={M.kimToi} />
    <Hcn x={-w / 2} y={-h} w={w} h={h * cuon} f="#14181d" khongVien />
    <Hcn x={-w / 2} y={-h + h * cuon} w={w} h={h * (1 - cuon)} f="#7a5a48" khongVien />
    {Array.from({length: Math.floor((h * (1 - cuon)) / 20)}, (_, i) => <Ke key={i} d={`M ${-w / 2} ${-h + h * cuon + i * 20} H ${w / 2}`} w={2.5} o={0.4} />)}
    <Hcn x={-w / 2} y={-h + h * cuon - 8} w={w} h={12} f={M.kimToi} />
  </g>
);
// Bồn chứa trụ tròn, ống dẫn, thang sắt. Gốc: giữa đáy.
export const BonChua: React.FC<{r?: number; cao?: number}> = ({r = 110, cao = 300}) => (
  <g>
    <Hcn x={-r} y={-cao} w={r * 2} h={cao} f="#8d8a80" />
    <Tron cx={0} cy={-cao} r={r} ry={r * 0.22} f="#a7a498" />
    <Mang d={`M ${r * 0.4} ${-cao} H ${r} V 0 H ${r * 0.4} Z`} o={0.14} />
    {[0.3, 0.62].map((t) => <Ke key={t} d={`M ${-r} ${-cao * t} H ${r}`} w={5} f={M.kimToi} o={0.7} />)}
    <Ke d={`M ${-r * 0.5} ${-cao} V 0`} w={3} f={M.gachToi} o={0.35} />
    <Hcn x={r + 4} y={-cao} w={8} h={cao} f={M.kim} net={2} />
    {Array.from({length: Math.floor(cao / 36)}, (_, i) => <Ke key={i} d={`M ${r + 4} ${-14 - i * 36} h 8`} w={3} o={0.8} />)}
  </g>
);

// ---------------------------------------------------------------- cây xăng
// Mái sảnh cây xăng: tấm mái phẳng dày có dải màu, mặt dưới sáng đèn ban đêm. Phủ x0..x1, mép dưới ở y.
export const MaiCayXang: React.FC<{x0: number; x1: number; y: number; mau?: string}> = ({x0, x1, y, mau = M.do}) => {
  const m = useMau();
  const sang = m.gio !== 'ngay';
  return (
    <g>
      <Hcn x={x0} y={y - 70} w={x1 - x0} h={70} f={M.giay} />
      <Hcn x={x0} y={y - 40} w={x1 - x0} h={22} f={mau} khongVien />
      <Hcn x={x0} y={y - 6} w={x1 - x0} h={10} f={sang ? '#fff2c4' : M.giayToi} sang={sang} khongVien />
      <Mang d={`M ${x0} ${y - 70} H ${x1} v 14 H ${x0} Z`} sang o={0.12} />
    </g>
  );
};
// Trụ bơm xăng: thân, màn hình số, vòi và dây. Gốc: giữa đáy; cao 250.
export const TruBom: React.FC<{mau?: string}> = ({mau = M.do}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-40} y={-250} w={80} h={250} r={6} f={M.giay} />
      <Hcn x={-40} y={-250} w={80} h={36} r={6} f={mau} />
      <Hcn x={-28} y={-196} w={56} h={34} f={m.gio === 'ngay' ? '#44524a' : '#2e5a3a'} net={2} />
      <Chu x={0} y={-170} co={20} t="000" f="#9dffb0" sang />
      <Hcn x={-32} y={-146} w={64} h={14} f={M.kimToi} net={2} />
      <Hcn x={-40} y={-18} w={80} h={18} f={M.kimToi} />
      <K d="M 40 -140 Q 70 -140 70 -100 V -46" f="none" net={9} />
      <K d="M 40 -140 Q 70 -140 70 -100 V -46" f="none" net={5} />
      <Hcn x={58} y={-70} w={24} h={36} r={4} f={M.kimToi} net={2.5} />
      <Mang d="M 20 -250 H 40 V 0 H 20 Z" o={0.12} />
    </g>
  );
};
// Cột biển giá cây xăng: cột cao, hộp biển hiệu và bảng giá. Gốc: chân cột.
export const CotBienXang: React.FC<{cao?: number; t?: string; mau?: string}> = ({cao = 640, t = 'XĂNG', mau = M.do}) => {
  const m = useMau();
  const sang = m.gio !== 'ngay';
  return (
    <g>
      <Hcn x={-14} y={-cao} w={28} h={cao} f={M.kimToi} net={2.5} />
      <Hcn x={-95} y={-cao - 150} w={190} h={150} r={8} f={mau} />
      <Chu x={0} y={-cao - 80} co={44} t={t} f="#fff2c4" sang={sang} dam={800} />
      <Hcn x={-80} y={-cao - 56} w={160} h={34} f="#2a2630" net={2} />
      <Chu x={0} y={-cao - 31} co={22} t="95  92  DO" f="#9dffb0" sang />
      <Hcn x={-28} y={-18} w={56} h={18} f={BE_TONG_TOI} />
    </g>
  );
};

// ---------------------------------------------------------------- gầm cầu, bến cảng
// Trụ cầu bê tông dày, xà mũ đầu trụ, nứt và rêu chân trụ. Gốc: giữa đáy; cao tới đáy xà.
export const TruCau: React.FC<{w?: number; cao?: number; seed?: string}> = ({w = 150, cao = 640, seed = 'tc'}) => (
  <g>
    <Hcn x={-w / 2} y={-cao} w={w} h={cao} f={BE_TONG} />
    <Hcn x={-w / 2 - 50} y={-cao - 8} w={w + 100} h={64} f={BE_TONG_TOI} />
    <Mang d={`M ${w * 0.15} ${-cao} H ${w / 2} V 0 H ${w * 0.15} Z`} o={0.13} />
    <Ke d={`M ${-w * 0.2} ${-cao * 0.7} l 14 40 l -10 30 l 12 44`} w={3} o={0.5} />
    <K d={`M ${-w / 2} 0 Q ${-w / 2} ${-70} ${-w * 0.15} ${-100 - random(seed) * 30} Q ${w * 0.1} ${-50} ${w * 0.35} ${-80} L ${w / 2} 0 Z`} f={M.cayToi} o={0.18} khongVien />
  </g>
);
// Container hàng: thân tôn sóng đứng, cửa hai cánh, gờ góc. Rộng w, cao 0,42 w. Gốc: giữa đáy.
export const Container: React.FC<{w?: number; mau?: string}> = ({w = 240, mau = M.do}) => {
  const h = w * 0.42, n = Math.floor(w / 14);
  return (
    <g>
      <Hcn x={-w / 2} y={-h} w={w} h={h} f={mau} />
      {Array.from({length: n}, (_, i) => <Ke key={i} d={`M ${-w / 2 + 7 + i * 14} ${-h + 5} v ${h - 10}`} w={2.5} o={0.25} />)}
      <Hcn x={-w / 2} y={-h} w={w} h={8} f={M.kimToi} khongVien />
      <Hcn x={-w / 2} y={-6} w={w} h={6} f={M.kimToi} khongVien />
      {[-w / 2, w / 2 - 8].map((cx) => <Hcn key={cx} x={cx} y={-h} w={8} h={h} f={M.kimToi} khongVien />)}
      <Mang d={`M ${w * 0.1} ${-h} H ${w / 2} V 0 H ${w * 0.1} Z`} o={0.1} />
    </g>
  );
};
// Cẩu giàn bến cảng: hai chân chữ A cao, dầm ngang vươn ra sang phải, buồng lái. Gốc: giữa đáy hai chân; cao tới dầm.
export const CauGian: React.FC<{cao?: number; w?: number; vuon?: number}> = ({cao = 620, w = 360, vuon = 460}) => (
  <g>
    {[-w / 2, w / 2].map((cx) => (
      <g key={cx}>
        <K d={`M ${cx - 22} 0 L ${cx - 12} ${-cao} L ${cx + 12} ${-cao} L ${cx + 22} 0 Z`} f={M.xanh} />
        <Ke d={`M ${cx - 20} ${-cao * 0.25} L ${cx + 16} ${-cao * 0.5} L ${cx - 14} ${-cao * 0.75}`} w={4} o={0.4} />
        <Hcn x={cx - 34} y={-24} w={68} h={24} f={M.kimToi} />
      </g>
    ))}
    <Hcn x={-w / 2 - 30} y={-cao - 40} w={w + 60 + vuon} h={44} f={M.xanh} />
    <Ke d={`M ${-w / 2} ${-cao - 36} l 40 36 l 40 -36 l 40 36 l 40 -36 l 40 36 l 40 -36 l 40 36 l 40 -36 l 40 36 l 40 -36 l 40 36 l 40 -36 l 40 36 l 40 -36`} w={3} f={M.kimToi} o={0.5} />
    <Hcn x={-w / 2 + 40} y={-cao - 100} w={110} h={64} r={4} f={M.vang} />
    <Hcn x={-w / 2 + 54} y={-cao - 88} w={50} h={34} f="#5d6f7c" net={2} />
    <Ke d={`M ${w / 2 + vuon - 40} ${-cao + 4} V ${-cao + 180}`} w={3} f={M.toi} o={0.9} />
    <Hcn x={w / 2 + vuon - 70} y={-cao + 180} w={60} h={28} f={M.kimToi} net={2} />
  </g>
);
// Thân tàu chở hàng nhìn nghiêng, mũi quay sang trái: thân sơn, dải mớn nước, thượng tầng ở đuôi, hàng container xếp. Rộng w. Gốc: giữa đáy thân.
export const TauHang: React.FC<{w?: number; seed?: string}> = ({w = 1100, seed = 'tau'}) => {
  const m = useMau();
  const sang = m.gio !== 'ngay';
  return (
    <g>
      <K d={`M ${-w / 2} -150 L ${w / 2} -150 L ${w / 2 - 50} 0 L ${-w / 2 + 110} 0 Z`} f={M.kimToi} />
      <K d={`M ${-w / 2 + 12} -82 H ${w / 2 - 20} L ${w / 2 - 30} -30 H ${-w / 2 + 84} Z`} f={M.doToi} khongVien />
      <Hcn x={-w / 2} y={-168} w={w} h={20} f={M.kim} />
      {Array.from({length: 4}, (_, i) => Array.from({length: 2}, (_, r) => <g key={`${i}${r}`} transform={`translate(${-w / 2 + 150 + i * 150} ${-168 - r * 64})`}><Container w={140} mau={[M.do, M.xanh, M.vang, M.tim, '#3f5a73'][Math.floor(random(`${seed}-${i}-${r}`) * 5)]} /></g>))}
      <Hcn x={w / 2 - 270} y={-440} w={190} h={272} f={M.giay} />
      <Hcn x={w / 2 - 300} y={-448} w={250} h={14} f={M.kimToi} />
      {[0, 1, 2, 3].map((i) => Array.from({length: 4}, (_, c) => <rect key={`${i}${c}`} x={w / 2 - 254 + c * 40} y={-420 + i * 56} width={26} height={30} fill={sang && random(`${seed}-w-${i}-${c}`) < 0.35 ? m.sang('#e9b866') : m(M.toi)} />))}
      <Hcn x={w / 2 - 230} y={-490} w={110} h={50} f={M.giayToi} />
      <Hcn x={w / 2 - 190} y={-560} w={30} h={74} f={M.doToi} />
    </g>
  );
};
// Cọc neo tàu: trụ gang ngắn có dây thừng
export const CocNeo: React.FC = () => (
  <g>
    <K d="M -18 0 L -14 -40 Q -26 -52 -10 -58 H 10 Q 26 -52 14 -40 L 18 0 Z" f={M.kimToi} />
    <Ke d="M 0 -50 Q 60 -20 150 -6" w={9} f={M.treToi} o={1} />
  </g>
);

// ---------------------------------------------------------------- chợ đêm, phố cổ
// Dây bóng đèn tròn nhỏ treo võng giữa hai điểm, n bóng ấm sáng ban đêm.
export const DayBong: React.FC<{x1: number; y1: number; x2: number; y2: number; n?: number; sag?: number; mau?: string}> = ({x1, y1, x2, y2, n = 12, sag = 40, mau = '#ffd98a'}) => {
  const m = useMau();
  const pt = (t: number): [number, number] => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag];
  return (
    <g>
      <path d={`M ${x1} ${y1} ${Array.from({length: 20}, (_, i) => { const [a, b] = pt((i + 1) / 20); return `L ${a} ${b}`; }).join(' ')}`} fill="none" stroke={m.vien} strokeWidth={2.5} />
      {Array.from({length: n}, (_, i) => { const [a, b] = pt((i + 0.5) / n); return <g key={i}><Ke d={`M ${a} ${b} v 10`} w={2} o={0.8} /><circle cx={a} cy={b + 18} r={9} fill={m.sang(mau)} stroke={m.vien} strokeWidth={2} /></g>; })}
    </g>
  );
};
// Nhà phố cổ mặt tiền vàng: tường vàng loang, mái ngói chìa, cửa sổ chớp gỗ, cửa hàng gỗ, đèn lồng treo hiên. Gốc: giữa đáy; w rộng, cao tới mái.
export const NhaPhoCo: React.FC<{w?: number; cao?: number; tang?: number; mau?: string; seed?: string; den?: boolean}> = ({w = 400, cao = 560, tang = 2, mau = '#d9b45a', seed = 'npc', den = true}) => {
  const hw = w / 2;
  const tc = cao - 120, hang = tc / tang;
  return (
    <g>
      <Hcn x={-hw} y={-cao + 60} w={w} h={cao - 60} f={mau} />
      <Mang d={`M ${-hw} ${-cao + 60} H ${hw} V ${-cao + 100} H ${-hw} Z`} o={0.1} />
      <K d={`M ${-hw + 40} ${-cao + 280} q 30 20 10 60 q 40 20 20 70`} f="none" net={5} o={0.18} />
      {/* mái ngói chìa */}
      <K d={`M ${-hw - 30} ${-cao + 84} L ${-hw + 24} ${-cao - 12} H ${hw - 24} L ${hw + 30} ${-cao + 84} Z`} f={M.ngoi} />
      {Array.from({length: Math.floor(w / 24)}, (_, i) => <Ke key={i} d={`M ${-hw + 24 + i * 24} ${-cao - 8} L ${-hw + 4 + i * 24 - 6} ${-cao + 80}`} o={0.3} />)}
      <Mang d={`M ${-hw - 30} ${-cao + 66} H ${hw + 30} L ${hw + 28} ${-cao + 84} H ${-hw - 28} Z`} o={0.15} />
      {/* các tầng cửa sổ chớp */}
      {Array.from({length: tang}, (_, r) => {
        const y0 = -cao + 120 + r * hang;
        const n = w > 420 ? 3 : 2, b = w / n;
        return Array.from({length: n}, (_, c) => {
          const cx = -hw + b * (c + 0.5);
          return (
            <g key={`${r}${c}`}>
              <Hcn x={cx - 38} y={y0 + (r === tang - 1 ? 0 : 20)} w={76} h={hang * 0.62} f={M.goToi} />
              {Array.from({length: 6}, (_, k) => <Ke key={k} d={`M ${cx - 34} ${y0 + (r === tang - 1 ? 0 : 20) + 10 + k * (hang * 0.62 / 6.4)} h 68`} w={3} f={M.go} o={0.9} />)}
              <Hcn x={cx - 44} y={y0 + (r === tang - 1 ? 0 : 20) - 8} w={88} h={10} f={M.voiToi} />
            </g>
          );
        });
      })}
      {/* cửa hàng gỗ tầng trệt */}
      <Hcn x={-hw + 36} y={-190} w={w - 72} h={190} f={M.goToi} />
      {Array.from({length: Math.floor((w - 72) / 56)}, (_, i) => <Ke key={i} d={`M ${-hw + 64 + i * 56} -184 V -4`} w={3} o={0.5} />)}
      <Hcn x={-hw + 36} y={-196} w={w - 72} h={10} f={M.go} />
      {/* đèn lồng treo hiên */}
      {den ? [-hw * 0.55, hw * 0.55].map((cx, i) => <g key={i} transform={`translate(${cx} ${-cao + 84})`}><DenLong r={22} bat /></g>) : null}
      <Hcn x={hw - 80} y={-cao + 112} w={26} h={110} f={M.do} net={2.5} />
      <Chu x={hw - 67} y={-cao + 142} co={14} t="PHỞ" f={M.giay} />
      <Mang d={`M ${hw - 40} ${-cao + 60} H ${hw} V 0 H ${hw - 40} Z`} o={0.1} />
      <Mang d={`M ${-hw} -40 H ${hw} V 0 H ${-hw} Z`} o={0.1} />
    </g>
  );
};

// ---------------------------------------------------------------- sân thượng
// Bồn nước inox đứng trên giá sắt: thân tròn có nắp vòm, ba chân, ống xuống. Gốc: giữa đáy. Cao tới nắp: cao.
export const BonNuoc: React.FC<{r?: number; cao?: number; chan?: number}> = ({r = 120, cao = 330, chan = 150}) => (
  <g>
    {[-r * 0.7, 0, r * 0.7].map((cx) => <Hcn key={cx} x={cx - 6} y={-chan} w={12} h={chan} f={M.kimToi} net={2.5} />)}
    <Ke d={`M ${-r * 0.7} ${-chan * 0.5} H ${r * 0.7}`} w={5} f={M.kimToi} o={1} />
    <Hcn x={-r} y={-chan - cao} w={r * 2} h={cao} f="#aeb6ba" />
    <Tron cx={0} cy={-chan - cao} r={r} ry={r * 0.3} f="#c1c8cb" />
    <K d={`M ${-r * 0.5} ${-chan - cao - r * 0.18} Q 0 ${-chan - cao - r * 0.62} ${r * 0.5} ${-chan - cao - r * 0.18} Z`} f="#c1c8cb" />
    {[0.33, 0.66].map((t) => <Ke key={t} d={`M ${-r} ${-chan - cao * t} H ${r}`} w={4} f={M.kimToi} o={0.5} />)}
    <Mang d={`M ${r * 0.35} ${-chan - cao} H ${r} V ${-chan} H ${r * 0.35} Z`} o={0.14} />
    <Mang d={`M ${-r} ${-chan - cao} H ${-r * 0.7} V ${-chan} H ${-r} Z`} sang o={0.18} />
    <Ke d={`M ${r * 0.4} ${-chan} V 0`} w={9} f={M.kimToi} o={1} />
    <Hcn x={-r - 14} y={-8} w={r * 2 + 28} h={8} f={BE_TONG_TOI} khongVien />
  </g>
);
// Nhà cầu thang trên sân thượng: khối hộp thấp, cửa sắt, mái bằng có lan can. Gốc: giữa đáy.
export const NhaCauThang: React.FC<{w?: number; cao?: number}> = ({w = 340, cao = 320}) => (
  <g>
    <Hcn x={-w / 2} y={-cao} w={w} h={cao} f={M.voiToi} />
    <Hcn x={-w / 2 - 14} y={-cao - 22} w={w + 28} h={26} f={BE_TONG} />
    <Hcn x={-w / 2 - 14} y={-cao - 70} w={w + 28} h={6} f={BE_TONG_TOI} />
    {Array.from({length: Math.floor(w / 40)}, (_, i) => <Ke key={i} d={`M ${-w / 2 - 6 + i * 40 + 10} ${-cao - 22} V ${-cao - 70}`} w={3} o={0.5} />)}
    <Hcn x={-60} y={-250} w={120} h={250} f={M.kimToi} />
    <Hcn x={-50} y={-240} w={100} h={240} f="#4a5a52" net={2} />
    {[-30, -12, 6, 24].map((cx) => <Ke key={cx} d={`M ${cx} -220 V -130`} w={3} f={M.kimToi} o={0.9} />)}
    <Tron cx={-34} cy={-90} r={5} f={M.vang} net={1.5} />
    <K d="M 0 -250 V -300" f="none" net={3} />
    <Mang d={`M ${w * 0.18} ${-cao} H ${w / 2} V 0 H ${w * 0.18} Z`} o={0.12} />
  </g>
);
// Ăng ten truyền hình xương cá trên cột. Gốc: chân cột.
export const AngTen: React.FC<{cao?: number}> = ({cao = 360}) => (
  <g>
    <Ke d={`M 0 0 V ${-cao}`} w={6} f={M.kimToi} o={1} />
    {Array.from({length: 5}, (_, i) => <Ke key={i} d={`M ${-38 + i * 4} ${-cao + 12 + i * 34} h ${76 - i * 8}`} w={4} f={M.kimToi} o={1} />)}
  </g>
);
