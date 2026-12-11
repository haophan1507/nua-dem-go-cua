// Khối lễ, chùa, tang, tiệc: rạp bạt, bàn tiệc, cổng hoa cưới, chữ Hỷ, linh cữu, vòng hoa, cờ phướn, chuông, tháp, tam quan, tượng, lư hương, cây đại.
// Gốc khối: giữa đáy (chân trên mặt đất) trừ khi ghi khác. Chỉ khai màu gốc ban ngày.
import React from 'react';
import {random} from 'remotion';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';

export const BAT_TRANG = '#e4dfd2', BAT_HONG = '#d98a8f', DA = '#a3a39a', DA_TOI = '#82827a', HOA_TRANG = '#f1ece0', HOA_HONG = '#e69aa6';

// ---------------------------------------------------------------- rạp
// Rạp bạt: khung tre, mái bạt chùng, diềm rủ viền lượn. x0..x1: hai cột trước; y: chân cột; cao: chiều cao cột trước.
export const RapBat: React.FC<{x0: number; x1: number; y: number; cao?: number; bat?: string; diem?: string; mauCot?: string}> = ({x0, x1, y, cao = 600, bat = BAT_TRANG, diem, mauCot = M.tre}) => {
  const t = y - cao, w = x1 - x0, n = Math.max(4, Math.round(w / 120));
  const dm = diem ?? bat;
  return (
    <g>
      {/* mái bạt phía trên */}
      <K d={`M ${x0 - 50} ${t + 30} L ${x0 + 70} ${t - 110} L ${x1 - 70} ${t - 110} L ${x1 + 50} ${t + 30} Z`} f={bat} />
      <Ke d={`M ${x0 + 70} ${t - 108} Q ${(x0 + x1) / 2} ${t - 60} ${x1 - 70} ${t - 108}`} o={0.3} />
      <Mang d={`M ${x0 - 50} ${t + 30} L ${x0 + 70} ${t - 110} L ${(x0 + x1) / 2} ${t - 110} L ${(x0 + x1) / 2 - 80} ${t + 30} Z`} o={0.08} />
      {/* xà ngang tre */}
      <Hcn x={x0 - 30} y={t + 24} w={w + 60} h={14} r={6} f={mauCot} net={2.5} />
      {Array.from({length: Math.floor(w / 160)}, (_, i) => <Ke key={i} d={`M ${x0 + 60 + i * 160} ${t + 24} v 14`} w={3} o={0.6} />)}
      {/* diềm rủ viền lượn */}
      <K d={`M ${x0 - 40} ${t + 36} H ${x1 + 40} V ${t + 90} ${Array.from({length: n}, (_, i) => `Q ${x1 + 40 - (i + 0.5) * ((w + 80) / n)} ${t + 124} ${x1 + 40 - (i + 1) * ((w + 80) / n)} ${t + 90}`).join(' ')} Z`} f={dm} />
      {/* cột tre */}
      {[x0, x1].map((cx) => (
        <g key={cx}>
          <Hcn x={cx - 9} y={t} w={18} h={cao} r={3} f={mauCot} net={2.5} />
          {Array.from({length: 7}, (_, i) => <Ke key={i} d={`M ${cx - 9} ${t + 80 + i * 80} h 18`} w={3} o={0.6} />)}
          <Mang d={`M ${cx + 2} ${t} H ${cx + 9} V ${y} H ${cx + 2} Z`} o={0.14} />
        </g>
      ))}
    </g>
  );
};

// Bàn tiệc phủ khăn, nhìn chính diện: khăn rủ, đĩa đồ ăn, chai, bình hoa. w: rộng mặt bàn; cao khoảng 190.
export const BanTiec: React.FC<{w?: number; khan?: string; seed?: string}> = ({w = 360, khan = M.do, seed = 'bt'}) => {
  const x0 = -w / 2;
  return (
    <g>
      <K d={`M ${x0 - 6} -190 H ${w / 2 + 6} L ${w / 2 + 14} -20 L ${x0 - 14} -20 Z`} f={khan} />
      {Array.from({length: Math.floor(w / 60)}, (_, i) => <Ke key={i} d={`M ${x0 + 30 + i * 60} -184 L ${x0 + 24 + i * 60} -26`} w={2.5} o={0.25} />)}
      <Hcn x={x0 - 10} y={-200} w={w + 20} h={16} r={3} f={khan} />
      <Mang d={`M ${x0 - 14} -60 H ${w / 2 + 14} V -20 H ${x0 - 14} Z`} o={0.15} />
      <Hcn x={x0 + 8} y={-20} w={12} h={20} f={M.goToi} net={2} />
      <Hcn x={w / 2 - 20} y={-20} w={12} h={20} f={M.goToi} net={2} />
      {/* đồ trên bàn */}
      {[-0.32, 0.05, 0.34].map((t, i) => (
        <g key={i} transform={`translate(${w * t} -200)`}>
          <Tron cx={0} cy={-4} r={44} ry={9} f={M.giay} net={2.5} />
          {Array.from({length: 5}, (_, k) => <Tron key={k} cx={-20 + k * 10} cy={-14 - (k % 2) * 6} r={9} f={[M.vang, M.do, M.cay, M.giayToi, M.vang][(k + i) % 5]} net={2} />)}
        </g>
      ))}
      <K d={`M ${-w * 0.12} -200 L ${-w * 0.12 - 4} -250 L ${-w * 0.12 + 14} -250 L ${-w * 0.12 + 10} -200 Z`} f={M.xanh} net={2.5} />
      <K d={`M ${w * 0.2} -200 Q ${w * 0.2 - 12} -224 ${w * 0.2} -240 Q ${w * 0.2 + 12} -224 ${w * 0.2} -200 Z`} f={M.giay} net={2.5} />
    </g>
  );
};

// Ghế nhựa xếp hàng quay sang phải; n chiếc
export const HangGhe: React.FC<{n?: number; gian?: number; mau?: string}> = ({n = 4, gian = 70, mau = '#3a4252'}) => (
  <g>
    {Array.from({length: n}, (_, i) => (
      <g key={i} transform={`translate(${i * gian} 0)`}>
        <Hcn x={-26} y={-54} w={7} h={54} f={mau} net={2} />
        <Hcn x={20} y={-54} w={7} h={54} f={mau} net={2} />
        <K d="M -30 -58 H 32 L 34 -50 H -30 Z" f={mau} net={2.5} />
        <K d="M -28 -58 Q -34 -88 -30 -108 L -20 -108 Q -22 -88 -18 -58 Z" f={mau} net={2.5} />
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------- tiệc cưới
// Chữ Hỷ vuông đỏ dán. Gốc: tâm. kich: cạnh.
export const ChuHy: React.FC<{kich?: number}> = ({kich = 90}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-kich / 2} y={-kich / 2} w={kich} h={kich} r={4} f={M.do} />
      <Hcn x={-kich / 2 + 6} y={-kich / 2 + 6} w={kich - 12} h={kich - 12} f="none" net={2} />
      <text x={0} y={kich * 0.3} textAnchor="middle" fontFamily={'"PingFang SC", "Heiti SC", "Songti SC", serif'} fontWeight={800} fontSize={kich * 0.78} fill={m(M.vang)}>囍</text>
    </g>
  );
};
// Hoa cưới: bụi hoa tròn nhiều màu. Gốc: tâm.
const BuiHoa: React.FC<{r: number; seed: string}> = ({r, seed}) => (
  <g>
    <Tron cx={0} cy={0} r={r} ry={r * 0.82} f={M.cay} />
    {Array.from({length: 9}, (_, i) => {
      const a = random(`${seed}-a-${i}`) * 6.28, d = random(`${seed}-d-${i}`) * r * 0.7;
      return <Tron key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.8} r={r * 0.22} f={[HOA_HONG, M.do, HOA_TRANG][i % 3]} net={2} />;
    })}
  </g>
);
// Cổng hoa cưới: hai cột hoa, vòm hoa, chữ Hỷ ở giữa. w: khoảng giữa hai cột, cao: tới đỉnh vòm. Mở: lòng cổng trống.
export const CongHoa: React.FC<{w?: number; cao?: number; seed?: string}> = ({w = 480, cao = 560, seed = 'cong'}) => (
  <g>
    {[-w / 2, w / 2].map((cx, i) => (
      <g key={i}>
        <Hcn x={cx - 14} y={-cao + 80} w={28} h={cao - 80} f={M.tre} net={2.5} />
        {Array.from({length: 4}, (_, k) => <g key={k} transform={`translate(${cx + (k % 2 ? 14 : -14)} ${-60 - k * 110})`}><BuiHoa r={54} seed={`${seed}-${i}-${k}`} /></g>)}
      </g>
    ))}
    <path d={`M ${-w / 2} ${-cao + 100} Q 0 ${-cao - 80} ${w / 2} ${-cao + 100}`} fill="none" stroke="#3a2e30" strokeWidth={30} strokeLinecap="round" opacity={0} />
    {Array.from({length: 9}, (_, k) => {
      const t = k / 8, px = (-w / 2) * (1 - t) + (w / 2) * t, py = -cao + 100 - Math.sin(t * Math.PI) * 120;
      return <g key={k} transform={`translate(${px} ${py})`}><BuiHoa r={46} seed={`${seed}-v-${k}`} /></g>;
    })}
    <g transform={`translate(0 ${-cao - 8})`}><ChuHy kich={96} /></g>
  </g>
);
// Dây đèn lồng đỏ treo giữa hai điểm; mỗi lồng là một khối. `bat`: lồng sáng (m.sang) hay tắt.
export const DenLong: React.FC<{r?: number; mau?: string; bat?: boolean}> = ({r = 34, mau = M.do, bat = true}) => {
  const m = useMau();
  return (
    <g>
      <Ke d={`M 0 0 v ${r * 0.5}`} w={2.5} o={0.8} />
      <Hcn x={-r * 0.35} y={r * 0.5} w={r * 0.7} h={r * 0.2} f={M.vang} net={2} />
      <Tron cx={0} cy={r * 1.5} r={r} ry={r * 0.85} f={mau} sang={bat} />
      <Ke d={`M ${-r * 0.5} ${r * 0.8} Q ${-r * 0.7} ${r * 1.5} ${-r * 0.5} ${r * 2.2} M ${r * 0.5} ${r * 0.8} Q ${r * 0.7} ${r * 1.5} ${r * 0.5} ${r * 2.2} M 0 ${r * 0.65} V ${r * 2.35}`} w={2} o={0.4} />
      <Hcn x={-r * 0.35} y={r * 2.25} w={r * 0.7} h={r * 0.2} f={M.vang} net={2} />
      <Ke d={`M 0 ${r * 2.45} v ${r * 0.6}`} w={3} f={M.vang} o={0.9} />
      {bat ? <ellipse cx={0} cy={r * 1.5} rx={r * 0.5} ry={r * 0.4} fill={m.sang('#ffb066')} opacity={0.45} /> : null}
    </g>
  );
};
export const DayDenLong: React.FC<{x1: number; y1: number; x2: number; y2: number; n?: number; sag?: number; r?: number; bat?: boolean}> = ({x1, y1, x2, y2, n = 7, sag = 50, r = 30, bat = true}) => {
  const m = useMau();
  const pt = (t: number): [number, number] => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag];
  return (
    <g>
      <path d={`M ${x1} ${y1} ${Array.from({length: 24}, (_, i) => { const [a, b] = pt((i + 1) / 24); return `L ${a} ${b}`; }).join(' ')}`} fill="none" stroke={m.vien} strokeWidth={2.5} />
      {Array.from({length: n}, (_, i) => { const [a, b] = pt((i + 0.5) / n); return <g key={i} transform={`translate(${a} ${b})`}><DenLong r={r} bat={bat} /></g>; })}
    </g>
  );
};

// ---------------------------------------------------------------- tang lễ
// Bàn thờ phủ khăn trắng có ảnh thờ, bát hương, nến. Nến: ngọn lửa ở (±, -cao-...) do bo vẽ quầng. Cao bàn 200; vật tới -330.
export const BanTho: React.FC<{w?: number; khan?: string; nen?: boolean}> = ({w = 340, khan = BAT_TRANG, nen = true}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-w / 2 + 14} y={-40} w={12} h={40} f={M.goToi} net={2} />
      <Hcn x={w / 2 - 26} y={-40} w={12} h={40} f={M.goToi} net={2} />
      <K d={`M ${-w / 2} -200 H ${w / 2} L ${w / 2 + 12} -40 H ${-w / 2 - 12} Z`} f={khan} />
      <Ke d={`M ${-w * 0.3} -196 L ${-w * 0.32} -46 M ${w * 0.05} -196 L ${w * 0.06} -46 M ${w * 0.32} -196 L ${w * 0.34} -46`} w={2.5} o={0.25} />
      <Mang d={`M ${-w / 2 - 12} -90 H ${w / 2 + 12} V -40 H ${-w / 2 - 12} Z`} o={0.1} />
      <Hcn x={-w / 2 - 6} y={-212} w={w + 12} h={14} r={3} f={khan} />
      {/* ảnh thờ */}
      <K d="M -52 -212 L -44 -330 H 44 L 52 -212 Z" f={M.toi} net={3} />
      <K d="M -36 -224 L -30 -316 H 30 L 36 -224 Z" f={M.giayToi} net={2} />
      <Tron cx={0} cy={-286} r={16} f={M.go} net={2} />
      <K d="M -24 -226 Q -22 -262 0 -262 Q 22 -262 24 -226 Z" f={M.kimToi} net={2} />
      <K d="M -52 -330 H 52 L 54 -338 H -54 Z" f={M.toi} net={2} />
      {/* bát hương */}
      <K d="M 80 -212 Q 76 -252 100 -252 Q 124 -252 120 -212 Z" f={M.giay} net={2.5} />
      <Ke d="M 92 -252 L 90 -300 M 100 -252 V -310 M 108 -252 L 110 -300" w={2.5} f={M.doToi} o={1} />
      {/* nến */}
      {nen ? (
        <g>
          <Hcn x={-104} y={-250} w={18} h={38} r={3} f={M.giay} net={2.5} />
          <Hcn x={-132} y={-236} w={16} h={24} r={3} f={M.giay} net={2.5} />
          <path d="M -95 -250 q -6 -16 0 -28 q 6 12 0 28 Z" fill={m.sang('#ffcf7a')} />
          <path d="M -124 -236 q -6 -14 0 -24 q 6 10 0 24 Z" fill={m.sang('#ffcf7a')} />
        </g>
      ) : null}
    </g>
  );
};
export const NgonNenBanTho = [[-95, -270], [-124, -250]] as const;

// Linh cữu đặt trên giá: giá gỗ, quan tài nắp vát, dải khăn trắng, hoa trắng. w: rộng 520; cao tới nóc 330.
export const LinhCuu: React.FC<{w?: number}> = ({w = 520}) => (
  <g>
    <Hcn x={-w / 2 + 20} y={-90} w={20} h={90} f={M.goToi} net={2.5} />
    <Hcn x={w / 2 - 40} y={-90} w={20} h={90} f={M.goToi} net={2.5} />
    <Hcn x={-w / 2 + 40} y={-60} w={w - 80} h={14} f={M.goToi} net={2.5} />
    <Hcn x={-w / 2 - 6} y={-104} w={w + 12} h={18} r={3} f={M.go} />
    <K d={`M ${-w / 2} -104 L ${-w / 2 - 6} -250 L ${w / 2 + 6} -250 L ${w / 2} -104 Z`} f={M.goToi} />
    <K d={`M ${-w / 2 - 6} -250 L ${-w / 2 + 40} -318 H ${w / 2 - 40} L ${w / 2 + 6} -250 Z`} f={M.go} />
    <Hcn x={-w / 2 + 24} y={-226} w={w - 48} h={82} f="none" net={2.5} />
    <Hcn x={-w / 2 + 18} y={-258} w={w - 36} h={12} f={M.vang} khongVien o={0.9} />
    <Ke d={`M ${-w / 2 + 60} -318 L ${-w / 2 + 40} -250 M ${w / 2 - 60} -318 L ${w / 2 - 40} -250`} o={0.4} />
    <K d={`M ${-w * 0.16} -318 L ${-w * 0.2} -150 L ${-w * 0.1} -150 L ${-w * 0.06} -318 Z`} f={BAT_TRANG} net={2.5} />
    <Mang d={`M ${-w / 2} -150 H ${w / 2} L ${w / 2 + 6} -104 H ${-w / 2} Z`} o={0.14} />
    {Array.from({length: 7}, (_, i) => <Tron key={i} cx={-w * 0.3 + i * (w * 0.1)} cy={-322 - (i % 2) * 8} r={16} ry={12} f={HOA_TRANG} net={2.5} />)}
  </g>
);

// Vòng hoa viếng: giá chữ A, vành hoa tròn, dải băng đen có vạch chữ. Cao khoảng 380.
export const VongHoa: React.FC<{mau?: string; seed?: string}> = ({mau = HOA_TRANG, seed = 'vh'}) => (
  <g>
    <K d="M -60 0 L -6 -250 M 60 0 L 6 -250" f="none" net={9} />
    <K d="M -60 0 L -6 -250 M 60 0 L 6 -250" f="none" net={4} />
    <Ke d="M -44 -80 H 44" w={5} o={0.8} />
    <Tron cx={0} cy={-290} r={100} ry={96} f={M.cayToi} />
    {Array.from({length: 14}, (_, i) => {
      const a = (i / 14) * 6.28;
      return <Tron key={i} cx={Math.cos(a) * 84} cy={-290 + Math.sin(a) * 80} r={20} ry={17} f={i % 4 === 0 ? M.vang : mau} net={2} />;
    })}
    <Tron cx={0} cy={-290} r={52} f={BAT_TRANG} />
    <Hcn x={-40} y={-306} w={80} h={36} f="none" net={2} />
    <Ke d="M -28 -296 h 56 M -28 -286 h 40" w={3} o={0.7} />
    <K d="M -34 -196 L -48 -140 L -24 -150 L -16 -196 Z" f={M.toi} />
    <K d="M 34 -196 L 48 -140 L 24 -150 L 16 -196 Z" f={M.toi} />
  </g>
);

// Cờ phướn dựng cột: cột tre, phướn dài rủ (trắng hoặc vàng có viền), đầu cờ nhọn. Gốc: chân cột.
export const CoPhuon: React.FC<{cao?: number; mau?: string; dai?: number}> = ({cao = 620, mau = BAT_TRANG, dai = 330}) => (
  <g>
    <Hcn x={-7} y={-cao} w={14} h={cao} r={3} f={M.tre} net={2.5} />
    {Array.from({length: 6}, (_, i) => <Ke key={i} d={`M -7 ${-60 - i * 100} h 14`} w={3} o={0.6} />)}
    <Hcn x={-60} y={-cao} w={120} h={10} r={4} f={M.treToi} net={2.5} />
    <K d={`M -56 ${-cao + 10} H 56 L 56 ${-cao + 10 + dai} L 28 ${-cao + dai - 16} L 0 ${-cao + dai + 10} L -28 ${-cao + dai - 16} L -56 ${-cao + 10 + dai} Z`} f={mau} />
    <Ke d={`M -40 ${-cao + 30} V ${-cao + dai - 30} M 40 ${-cao + 30} V ${-cao + dai - 30}`} o={0.25} />
    <Mang d={`M 14 ${-cao + 10} H 56 L 56 ${-cao + 10 + dai} L 28 ${-cao + dai - 16} Z`} o={0.1} />
  </g>
);

// ---------------------------------------------------------------- chùa
// Mái ngói cong hai đầu: x0..x1 chân mái, y chân mái, dày; đỉnh cao `cao`. Gốc thật là tọa độ tuyệt đối (không Dat).
export const MaiNgoi: React.FC<{x0: number; x1: number; y: number; cao?: number; mau?: string; hang?: number}> = ({x0, x1, y, cao = 120, mau = M.ngoi, hang = 4}) => {
  const xm = (x0 + x1) / 2;
  return (
    <g>
      <K d={`M ${x0 - 30} ${y + 4} Q ${x0 + 40} ${y - 14} ${x0 + (xm - x0) * 0.5} ${y - cao * 0.65} Q ${xm - 40} ${y - cao} ${xm} ${y - cao} Q ${xm + 40} ${y - cao} ${x1 - (x1 - xm) * 0.5} ${y - cao * 0.65} Q ${x1 - 40} ${y - 14} ${x1 + 30} ${y + 4} Z`} f={mau} />
      {Array.from({length: hang}, (_, i) => {
        const t = (i + 1) / (hang + 1), yy = y - cao * t * 0.9;
        return <Ke key={i} d={`M ${x0 + (xm - x0) * t * 0.8 + 10} ${yy} H ${x1 - (x1 - xm) * t * 0.8 - 10}`} o={0.35} />;
      })}
      <Hcn x={x0 - 30} y={y - 2} w={x1 - x0 + 60} h={12} f={M.ngoiToi} net={2.5} />
      <Mang d={`M ${xm} ${y - cao} Q ${xm + 40} ${y - cao} ${x1 - (x1 - xm) * 0.5} ${y - cao * 0.65} Q ${x1 - 40} ${y - 14} ${x1 + 30} ${y + 4} H ${xm} Z`} o={0.1} />
      {[x0 - 30, x1 + 30].map((ex, i) => <path key={i} d={`M ${ex} ${y + 4} q ${i ? 18 : -18} -10 ${i ? 10 : -10} -34`} fill="none" stroke="#3a2e30" strokeWidth={5} strokeLinecap="round" />)}
    </g>
  );
};

// Tam quan: ba cửa vòm, hai tầng mái ở cổng giữa, hai cổng bên mái thấp. Gốc giữa đáy. Rộng khoảng 760, cao 400.
export const TamQuan: React.FC<{den?: boolean}> = ({den = true}) => {
  return (
    <g>
      {/* hai cổng bên */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 270} 0)`}>
          <Hcn x={-80} y={-200} w={160} h={200} f={M.voi} />
          <K d="M -44 0 V -110 Q 0 -160 44 -110 V 0 Z" f={M.toi} />
          <MaiNgoi x0={-90} x1={90} y={-200} cao={70} hang={2} />
          <Mang d="M 50 -200 H 80 V 0 H 50 Z" o={0.1} />
        </g>
      ))}
      <Hcn x={-190} y={-60} w={380} h={60} f={M.voi} khongVien />
      {/* cổng giữa */}
      <Hcn x={-120} y={-250} w={240} h={250} f={M.gach} />
      {Array.from({length: 6}, (_, j) => <Ke key={j} d={`M -120 ${-230 + j * 38} h 240`} f={M.vua} w={2.5} o={0.6} />)}
      <K d="M -62 0 V -140 Q 0 -210 62 -140 V 0 Z" f={M.toi} />
      <Hcn x={-132} y={-262} w={264} h={22} f={M.voi} />
      <MaiNgoi x0={-136} x1={136} y={-262} cao={80} hang={3} />
      <Hcn x={-90} y={-352} w={180} h={72} f={M.voi} />
      <K d="M -22 -290 V -330 Q 0 -350 22 -330 V -290 Z" f={M.toi} />
      <MaiNgoi x0={-110} x1={110} y={-352} cao={80} hang={3} />
      {den ? <g transform="translate(-92 -246)"><DenLong r={24} /></g> : null}
      {den ? <g transform="translate(92 -246)"><DenLong r={24} /></g> : null}
      <Mang d="M 90 -250 H 120 V 0 H 90 Z" o={0.1} />
    </g>
  );
};

// Tháp chùa đá nhiều tầng mái vuốt, đế bậc. tang: số tầng. Cao khoảng tang*84+70.
export const ThapChua: React.FC<{tang?: number; w?: number}> = ({tang = 4, w = 120}) => (
  <g>
    <Hcn x={-w * 0.62} y={-24} w={w * 1.24} h={24} f={DA_TOI} />
    <Hcn x={-w * 0.52} y={-46} w={w * 1.04} h={22} f={DA} />
    {Array.from({length: tang}, (_, i) => {
      const k = 1 - i * 0.14, yy = -46 - i * 84;
      return (
        <g key={i}>
          <Hcn x={-w * 0.3 * k} y={yy - 50} w={w * 0.6 * k} h={50} f={DA} />
          <K d={`M ${-w * 0.14 * k} ${yy - 8} V ${yy - 30} Q 0 ${yy - 40} ${w * 0.14 * k} ${yy - 30} V ${yy - 8} Z`} f={M.toi} />
          <K d={`M ${-w * 0.55 * k} ${yy - 50} Q ${-w * 0.3 * k} ${yy - 56} ${-w * 0.2 * k} ${yy - 82} H ${w * 0.2 * k} Q ${w * 0.3 * k} ${yy - 56} ${w * 0.55 * k} ${yy - 50} Z`} f={DA_TOI} />
          <Mang d={`M ${w * 0.1 * k} ${yy - 50} H ${w * 0.3 * k} V ${yy} H ${w * 0.1 * k} Z`} o={0.1} />
        </g>
      );
    })}
    <Tron cx={0} cy={-46 - tang * 84 - 14} r={14} f={DA} />
    <Ke d={`M 0 ${-46 - tang * 84 - 28} v -30`} w={5} o={0.9} />
  </g>
);

// Lư hương đồng lớn: hai quai, ba chân, hương cắm, khói bay (đường cong tĩnh). Cao khoảng 200.
export const LuHuong: React.FC<{khoi?: boolean}> = ({khoi = true}) => (
  <g>
    <Hcn x={-76} y={-16} w={152} h={16} f={DA_TOI} />
    <Hcn x={-62} y={-30} w={124} h={14} f={DA} />
    {[-40, 0, 40].map((dx) => <K key={dx} d={`M ${dx - 8} -30 L ${dx - 12} -66 H ${dx + 12} L ${dx + 8} -30 Z`} f={M.kimToi} net={2.5} />)}
    <K d="M -70 -150 Q -74 -86 -40 -70 H 40 Q 74 -86 70 -150 Z" f={M.kim} />
    <Hcn x={-76} y={-160} w={152} h={14} r={4} f={M.kimToi} />
    <K d="M -76 -154 Q -108 -170 -92 -204 Q -88 -176 -70 -166 Z M 76 -154 Q 108 -170 92 -204 Q 88 -176 70 -166 Z" f={M.kimToi} net={2.5} />
    <Ke d="M -30 -110 Q 0 -96 30 -110" w={3} o={0.5} />
    <Mang d="M 20 -150 H 70 Q 74 -86 40 -70 H 20 Z" o={0.14} />
    {Array.from({length: 9}, (_, i) => <Ke key={i} d={`M ${-48 + i * 12} -160 L ${-52 + i * 13} ${-230 + (i % 3) * 10}`} w={2.5} f={M.doToi} o={1} />)}
    {khoi ? <path d="M 4 -236 C -30 -280 40 -300 6 -350 C -20 -390 30 -410 10 -450" fill="none" stroke="#e9e5da" strokeWidth={6} strokeLinecap="round" opacity={0.35} /> : null}
  </g>
);

// Chuông chùa treo trong khung gỗ nhỏ: hai cột, xà, chuông đồng giữa. Rộng 220, cao 330.
export const ChuongChua: React.FC = () => (
  <g>
    <Hcn x={-96} y={-330} w={20} h={330} f={M.goToi} />
    <Hcn x={76} y={-330} w={20} h={330} f={M.goToi} />
    <Hcn x={-110} y={-346} w={220} h={24} r={3} f={M.go} />
    <MaiNgoi x0={-110} x1={110} y={-346} cao={46} hang={1} />
    <Ke d="M 0 -322 V -290" w={5} o={0.9} />
    <K d="M -26 -290 H 26 Q 34 -250 52 -170 H -52 Q -34 -250 -26 -290 Z" f={M.kimToi} />
    <Ke d="M -40 -214 H 40 M -46 -190 H 46" w={3} o={0.5} />
    <Mang d="M 8 -290 H 26 Q 34 -250 52 -170 H 8 Z" o={0.14} />
    <Hcn x={-52} y={-170} w={104} h={8} f={M.kimToi} net={2.5} />
    <Hcn x={-96} y={-14} w={192} h={14} f={DA_TOI} />
  </g>
);

// Tượng Phật ngồi trên đài sen: đài sen, thân áo cà sa, đầu có búi tóc xoắn. Cao khoảng 300.
export const TuongPhat: React.FC<{mau?: string}> = ({mau = M.vang}) => (
  <g>
    <Hcn x={-96} y={-30} w={192} h={30} f={DA_TOI} />
    {[-70, -35, 0, 35, 70].map((dx, i) => <K key={i} d={`M ${dx - 24} -30 Q ${dx} -80 ${dx + 24} -30 Z`} f={i % 2 ? HOA_HONG : HOA_TRANG} net={2.5} />)}
    <K d="M -84 -62 Q -100 -90 -64 -100 H 64 Q 100 -90 84 -62 Z" f={mau} />
    <K d="M -50 -100 Q -62 -180 -26 -214 H 26 Q 62 -180 50 -100 Z" f={mau} />
    <K d="M -50 -150 Q 0 -120 50 -170 L 50 -100 H -50 Z" f={M.ngoiToi} o={0.5} />
    <Ke d="M -30 -170 Q 0 -150 34 -184" w={3} o={0.5} />
    <Tron cx={0} cy={-246} r={32} ry={36} f={mau} />
    <K d="M -12 -278 Q 0 -308 12 -278 Z" f={M.toi} />
    {[-22, -8, 8, 22].map((dx, i) => <Tron key={i} cx={dx} cy={-276 + Math.abs(dx) * 0.2} r={6} f={M.toi} net={2} khongVien />)}
    <Ke d="M -14 -250 q 6 4 12 0 M 4 -250 q 6 4 12 0 M -8 -234 q 8 6 16 0" w={2.5} o={0.7} />
    <Tron cx={-46} cy={-238} r={7} ry={14} f={mau} net={2.5} />
    <Tron cx={46} cy={-238} r={7} ry={14} f={mau} net={2.5} />
    <Mang d="M 8 -214 H 26 Q 62 -180 50 -100 H 8 Z" o={0.12} />
  </g>
);

// Chính điện (mặt tiền nhà chùa nhỏ): tường vôi, hai cột, cửa gỗ hai cánh, mái cong, bậc thềm. Rộng 520, cao 420.
export const NhaChua: React.FC<{den?: boolean}> = ({den = true}) => (
  <g>
    <Hcn x={-260} y={-30} w={520} h={30} f={DA_TOI} />
    <Hcn x={-230} y={-60} w={460} h={30} f={DA} />
    <Hcn x={-210} y={-300} w={420} h={240} f={M.voi} />
    <Mang d="M 140 -300 H 210 V -60 H 140 Z" o={0.1} />
    <Hcn x={-96} y={-270} w={192} h={210} f={M.goToi} />
    <Hcn x={-90} y={-264} w={88} h={198} f={M.do} />
    <Hcn x={2} y={-264} w={88} h={198} f={M.do} />
    {[-70, 22].map((dx) => <Hcn key={dx} x={dx} y={-240} w={48} h={80} f={M.doToi} khongVien o={0.5} />)}
    <Tron cx={-10} cy={-160} r={5} f={M.vang} net={2} />
    <Tron cx={10} cy={-160} r={5} f={M.vang} net={2} />
    {[-180, 180].map((cx) => <Hcn key={cx} x={cx - 14} y={-300} w={28} h={240} f={M.go} />)}
    <Hcn x={-230} y={-320} w={460} h={28} f={M.go} />
    <MaiNgoi x0={-240} x1={240} y={-320} cao={110} hang={4} />
    <K d="M -60 -430 L 0 -500 L 60 -430 Z" f={M.voiToi} />
    <Tron cx={0} cy={-448} r={14} f={M.toi} net={2.5} />
    {den ? <g transform="translate(-150 -312)"><DenLong r={28} /></g> : null}
    {den ? <g transform="translate(150 -312)"><DenLong r={28} /></g> : null}
  </g>
);

// Cây đại (hoa sứ): thân xoắn vặn, cành chìa, chùm lá thuôn to, vài bông hoa trắng. cao: chiều cao thân. Gốc: chân gốc.
export const CayDai: React.FC<{cao?: number; xoay?: number; seed?: string; hoa?: boolean}> = ({cao = 460, seed = 'dai', hoa = true}) => {
  const la = (cx: number, cy: number, r: number, i: number) => (
    <g key={i} transform={`translate(${cx} ${cy})`}>
      {Array.from({length: 8}, (_, k) => <K key={k} d={`M 0 0 Q ${r * 0.3} ${-r * 0.35} ${r} ${-r * 0.08} Q ${r * 0.3} ${r * 0.28} 0 0 Z`} f={(i + k) % 2 ? M.cay : M.cayToi} net={2} />).map((e, k) => <g key={k} transform={`rotate(${k * 45})`}>{e}</g>)}
    </g>
  );
  return (
    <g>
      <K d={`M -34 0 Q -20 ${-cao * 0.3} 14 ${-cao * 0.5} Q 40 ${-cao * 0.7} 6 ${-cao} L 20 ${-cao} Q 58 ${-cao * 0.7} 30 ${-cao * 0.5} Q 4 ${-cao * 0.3} 34 0 Z`} f={M.goToi} />
      <K d={`M 18 ${-cao * 0.55} Q 90 ${-cao * 0.62} 120 ${-cao * 0.8}`} f="none" net={13} />
      <K d={`M 18 ${-cao * 0.55} Q 90 ${-cao * 0.62} 120 ${-cao * 0.8}`} f="none" net={7} />
      <K d={`M 10 ${-cao * 0.7} Q -60 ${-cao * 0.78} -100 ${-cao * 0.95}`} f="none" net={13} />
      <K d={`M 10 ${-cao * 0.7} Q -60 ${-cao * 0.78} -100 ${-cao * 0.95}`} f="none" net={7} />
      {[[12, -cao - 20, 130], [128, -cao * 0.82, 108], [-104, -cao * 0.97, 116], [70, -cao * 0.62, 84], [-60, -cao * 0.8, 84]].map(([cx, cy, r], i) => la(cx, cy, r, i))}
      {hoa ? [[20, -cao - 10], [130, -cao * 0.8], [-100, -cao * 0.95]].map(([cx, cy], i) => <Tron key={i} cx={cx} cy={cy} r={11} f={HOA_TRANG} net={2} />) : null}
    </g>
  );
};

// Bậc thềm đá: n bậc, thu hẹp dần lên trên; gốc giữa đáy. w: rộng bậc dưới.
export const BacThem: React.FC<{w?: number; n?: number; cao?: number}> = ({w = 400, n = 4, cao = 28}) => (
  <g>
    {Array.from({length: n}, (_, i) => <Hcn key={i} x={-w / 2 + i * 14} y={-(i + 1) * cao} w={w - i * 28} h={cao} f={i % 2 ? DA : DA_TOI} net={2.5} />)}
    <Mang d={`M ${-w / 2} ${-n * cao} H ${w / 2} V ${-n * cao + 10} H ${-w / 2} Z`} sang o={0.1} />
  </g>
);

// Tường rào chùa gạch vôi có mái ngói nhỏ. Phủ x0..x1, chân ở y, cao `cao`.
export const TuongRao: React.FC<{x0: number; x1: number; y: number; cao?: number}> = ({x0, x1, y, cao = 150}) => (
  <g>
    <Hcn x={x0} y={y - cao} w={x1 - x0} h={cao} f={M.voi} />
    <Hcn x={x0 - 6} y={y - cao - 16} w={x1 - x0 + 12} h={18} f={M.ngoi} />
    {Array.from({length: Math.floor((x1 - x0) / 20)}, (_, i) => <Ke key={i} d={`M ${x0 + 10 + i * 20} ${y - cao - 16} v 18`} o={0.3} />)}
    {Array.from({length: Math.floor((x1 - x0) / 240)}, (_, i) => <Hcn key={i} x={x0 + i * 240 + 100} y={y - cao + 40} w={120} h={60} f={M.voiToi} khongVien o={0.4} />)}
    <Mang d={`M ${x0} ${y - 40} H ${x1} V ${y} H ${x0} Z`} o={0.1} />
  </g>
);
