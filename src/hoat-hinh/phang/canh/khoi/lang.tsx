// Khối công trình làng quê: đình, miếu, cổng làng, giếng, cầu tre, mộ, bia, đò, bến, nhà tranh, nhà ngói, rơm, hàng rào, cột điện...
// Gốc khối ở giữa đáy (đứng trên mặt đất), trừ khi ghi khác. Chỉ khai màu gốc ban ngày.
import React from 'react';
import {random} from 'remotion';
import {M, useMau} from '../mau';
import {C} from './thien-nhien';
import {Hcn, K, Ke, Mang, Tron} from './ve';

const rd = (s: string) => random(s);
const AM = '#ffcf7a';

// Tường gạch có mũ ngói, bong vôi lộ gạch. Từ x0 tới x1, chân ở y, cao `cao`.
export const TuongGach: React.FC<{x0: number; x1: number; y: number; cao?: number; seed?: string}> = ({x0, x1, y, cao = 190, seed = 'tg'}) => (
  <g>
    <Hcn x={x0} y={y - cao} w={x1 - x0} h={cao} f={M.voi} />
    {Array.from({length: Math.max(1, Math.floor((x1 - x0) / 220))}, (_, i) => {
      const gx = x0 + 30 + rd(`${seed}-x-${i}`) * (x1 - x0 - 200), gy = y - cao + 30 + rd(`${seed}-y-${i}`) * (cao - 110);
      return (
        <g key={i}>
          <Hcn x={gx} y={gy} w={110} h={64} r={8} f={M.gach} />
          {[0, 1, 2].map((j) => <Ke key={j} d={`M ${gx} ${gy + 16 + j * 16} h 110`} f={M.vua} w={2.5} o={0.8} />)}
        </g>
      );
    })}
    <Mang d={`M ${x0} ${y - 40} H ${x1} V ${y} H ${x0} Z`} o={0.1} />
    <Hcn x={x0} y={y - cao - 16} w={x1 - x0} h={20} f={M.ngoi} />
    {Array.from({length: Math.floor((x1 - x0) / 30)}, (_, i) => <Ke key={i} d={`M ${x0 + i * 30 + 15} ${y - cao - 16} v 20`} w={2} o={0.5} />)}
  </g>
);

// Đèn lồng đỏ treo: gốc ở điểm móc, quả đèn ở dưới dây `dai`. Ánh sáng giữ màu gốc.
export const DenLong: React.FC<{dai?: number; r?: number}> = ({dai = 40, r = 34}) => {
  const m = useMau();
  return (
    <g>
      <Ke d={`M 0 0 V ${dai}`} w={2.5} o={0.8} />
      <Hcn x={-r * 0.4} y={dai - 6} w={r * 0.8} h={9} f={M.goToi} net={2} />
      <ellipse cx={0} cy={dai + r * 1.2} rx={r} ry={r * 1.25} fill={m.dem ? m.sang(AM) : m(M.do)} stroke={m.vien} strokeWidth={3} />
      {[-0.5, 0, 0.5].map((t) => <Ke key={t} d={`M ${t * r} ${dai + r * 0.1} Q ${t * r * 1.4} ${dai + r * 1.2} ${t * r} ${dai + r * 2.3}`} w={2} o={0.45} />)}
      <Hcn x={-r * 0.45} y={dai + r * 2.4} w={r * 0.9} h={8} f={M.goToi} net={2} />
      <Ke d={`M 0 ${dai + r * 2.5} v 26`} f={M.do} w={4} o={1} />
    </g>
  );
};

// Đình làng nhìn chính diện: nền bậc, sáu cột, cửa gỗ, mái ngói cong hai đầu. Rộng w, cột cao `cot`.
export const Dinh: React.FC<{w?: number; cot?: number}> = ({w = 760, cot = 210}) => {
  const R = w / 2 + 80, rw = w / 2 - 100, hM = 200;
  const y0 = -34 - cot - 24;
  return (
    <g>
      <Hcn x={-w / 2 - 70} y={-14} w={w + 140} h={14} f={M.sanToi} />
      <Hcn x={-w / 2 - 36} y={-34} w={w + 72} h={22} f={M.san} />
      <Hcn x={-w / 2} y={-34 - cot} w={w} h={cot} f={M.goToi} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Hcn x={-w / 2 + 60 + i * (w - 120) / 3} y={-34 - cot + 36} w={(w - 120) / 3 - 20} h={cot - 36} f={M.toi} />
          {[1, 2, 3, 4].map((k) => <Ke key={k} d={`M ${-w / 2 + 60 + i * (w - 120) / 3 + k * ((w - 120) / 3 - 20) / 5} ${-34 - cot + 36} v ${cot - 36}`} w={3} o={0.4} />)}
        </g>
      ))}
      <Hcn x={-w / 2 + 120} y={-34 - cot + 50} w={120} h={26} f={M.do} net={2} />
      {Array.from({length: 6}, (_, i) => {
        const x = -w / 2 + 14 + (i * (w - 28)) / 5;
        return (
          <g key={i}>
            <Hcn x={x - 17} y={-34 - cot - 24} w={34} h={cot + 24} f={M.go} />
            <Mang d={`M ${x + 3} ${-34 - cot - 24} h 14 v ${cot + 24} h -14 Z`} />
            <Hcn x={x - 26} y={-48} w={52} h={16} r={4} f={M.san} net={2.5} />
          </g>
        );
      })}
      <Hcn x={-w / 2 - 20} y={y0} w={w + 40} h={26} f={M.goToi} />
      <K d={`M ${-R} ${y0 - 34} Q ${-R + 36} ${y0 + 18} ${-R + 130} ${y0 + 18} H ${R - 130} Q ${R - 36} ${y0 + 18} ${R} ${y0 - 34} L ${rw + 24} ${y0 - hM} H ${-rw - 24} Z`} f={M.ngoi} />
      {Array.from({length: 8}, (_, i) => {
        const t = (i + 1) / 9, hw = R - (R - rw - 24) * t, y = y0 + 8 - (hM + 8) * t;
        return <Ke key={i} d={`M ${-hw + 14} ${y} H ${hw - 14}`} w={2.5} o={0.5} />;
      })}
      {Array.from({length: 13}, (_, i) => <Ke key={i} d={`M ${(i - 6) * R * 0.15} ${y0 + 10} L ${(i - 6) * rw * 0.11} ${y0 - hM + 6}`} w={2} o={0.28} />)}
      <Mang d={`M ${rw * 0.2} ${y0 - hM} H ${rw + 24} L ${R} ${y0 - 34} Q ${R - 36} ${y0 + 18} ${R - 130} ${y0 + 18} H ${rw * 0.2} Z`} o={0.12} />
      <Hcn x={-rw - 36} y={y0 - hM - 16} w={2 * rw + 72} h={20} f={M.ngoiToi} />
      {[-1, 1].map((s) => (
        <K key={s} d={`M ${s * (rw + 36)} ${y0 - hM - 6} q ${s * 44} -6 ${s * 38} -58 q ${s * -26} 22 ${s * -38} 26 Z`} f={M.ngoiToi} />
      ))}
      <K d={`M -22 ${y0 - hM - 16} q 22 -52 44 0 Z`} f={M.ngoiToi} />
    </g>
  );
};

// Lư hương đồng ba chân, nhang cắm. Cao khoảng 100.
export const LuHuong: React.FC = () => {
  const m = useMau();
  return (
    <g>
      {[-30, 0, 30].map((x) => <Ke key={x} d={`M ${x} -34 v 34`} f={M.kimToi} w={9} o={1} />)}
      <K d="M -44 -36 Q -50 -76 -34 -78 L 34 -78 Q 50 -76 44 -36 Z" f={M.kim} />
      <Ke d="M -50 -64 q -14 -6 -6 -22 M 50 -64 q 14 -6 6 -22" f={M.kimToi} w={6} o={1} />
      <Hcn x={-40} y={-84} w={80} h={9} r={4} f={M.kimToi} net={2.5} />
      {[-18, -6, 8, 20].map((x, i) => <Ke key={x} d={`M ${x} -84 L ${x + (i - 1.5) * 3} ${-128 - (i % 2) * 14}`} f={M.do} w={3} o={1} />)}
      {[-18, -6, 8, 20].map((x, i) => <circle key={x} cx={x + (i - 1.5) * 3} cy={-128 - (i % 2) * 14} r={3.2} fill={m.sang('#ff7a3a')} />)}
    </g>
  );
};

// Đèn đá nhỏ (đài đèn): đế, thân, hộp đèn, mái
export const DenDa: React.FC<{bat?: boolean}> = ({bat = true}) => {
  return (
    <g>
      <Hcn x={-36} y={-18} w={72} h={18} f={C.da} />
      <Hcn x={-14} y={-108} w={28} h={90} f={C.da} />
      <Hcn x={-30} y={-148} w={60} h={42} f={C.daToi} />
      <Hcn x={-16} y={-142} w={32} h={30} f={bat ? '#ffd88a' : C.daToi} sang={bat} net={2} />
      <K d="M -46 -148 L 0 -184 L 46 -148 Z" f={C.da} />
      <Tron cx={0} cy={-190} r={7} f={C.daToi} />
    </g>
  );
};

// Nhà ngói ba gian nhìn chính diện: tường vôi, mái ngói, cửa gỗ, bậc thềm. Rộng w, tường cao `cao`.
export const NhaNgoi: React.FC<{w?: number; cao?: number; seed?: string}> = ({w = 880, cao = 220}) => {
  const rw = w / 2;
  return (
    <g>
      <Hcn x={-rw - 20} y={-26} w={w + 40} h={26} f={M.sanToi} />
      <Hcn x={-rw} y={-26 - cao} w={w} h={cao} f={M.voi} />
      <Mang d={`M ${-rw} -80 H ${rw} V -26 H ${-rw} Z`} o={0.1} />
      {[-1, 0, 1].map((k) => (
        <g key={k}>
          <Hcn x={k * w * 0.3 - 76} y={-26 - cao + 30} w={152} h={cao - 30} f={k === 0 ? M.goToi : M.go} />
          <Hcn x={k * w * 0.3 - 66} y={-26 - cao + 42} w={64} h={cao - 54} f={M.toi} net={2} />
          <Hcn x={k * w * 0.3 + 2} y={-26 - cao + 42} w={64} h={cao - 54} f={M.toi} net={2} />
        </g>
      ))}
      <Hcn x={-rw - 30} y={-26 - cao - 14} w={w + 60} h={16} f={M.goToi} />
      <K d={`M ${-rw - 70} ${-26 - cao - 10} L ${-rw + 40} ${-26 - cao - 140} H ${rw - 40} L ${rw + 70} ${-26 - cao - 10} Z`} f={M.ngoi} />
      {Array.from({length: 6}, (_, i) => {
        const t = (i + 1) / 7, y = -26 - cao - 10 - 130 * t, hw = rw + 70 - (110 * t);
        return <Ke key={i} d={`M ${-hw + 10} ${y} H ${hw - 10}`} w={2.5} o={0.5} />;
      })}
      <Mang d={`M ${rw * 0.2} ${-26 - cao - 140} H ${rw - 40} L ${rw + 70} ${-26 - cao - 10} H ${rw * 0.2} Z`} o={0.12} />
      <Hcn x={-rw + 40} y={-26 - cao - 154} w={w - 80} h={16} f={M.ngoiToi} />
    </g>
  );
};

// Nhà tranh: mái rạ dày, vách tre, cửa tối. Rộng w. Cao khoảng 0,7 w.
export const NhaTranh: React.FC<{w?: number; seed?: string}> = ({w = 440, seed = 'nt'}) => (
  <g>
    <Hcn x={-w / 2 + 16} y={-w * 0.3} w={w - 32} h={w * 0.3} f={M.tre} />
    {Array.from({length: Math.floor(w / 26)}, (_, i) => <Ke key={i} d={`M ${-w / 2 + 28 + i * 26} ${-w * 0.3} v ${w * 0.3}`} w={2.5} o={0.4} />)}
    <Hcn x={-46} y={-w * 0.3 + 30} w={92} h={w * 0.3 - 30} f={M.toi} />
    <Hcn x={-w / 2 + 12} y={-6} w={w - 24} h={8} f={M.goToi} khongVien />
    <K d={`M ${-w / 2 - 36} ${-w * 0.26} Q ${-w * 0.2} ${-w * 0.7} 0 ${-w * 0.74} Q ${w * 0.2} ${-w * 0.7} ${w / 2 + 36} ${-w * 0.26} Q 0 ${-w * 0.36} ${-w / 2 - 36} ${-w * 0.26} Z`} f={C.rom} />
    {Array.from({length: 12}, (_, i) => {
      const x = -w / 2 + 10 + (i * (w - 20)) / 11;
      return <Ke key={i} d={`M ${x * 0.35} ${-w * 0.72 + Math.abs(x) * 0.12} Q ${x * 0.7} ${-w * 0.5} ${x} ${-w * 0.27 + rd(`${seed}-${i}`) * 14}`} f={C.romToi} w={2.5} o={0.7} />;
    })}
    <Mang d={`M 0 ${-w * 0.74} Q ${w * 0.2} ${-w * 0.7} ${w / 2 + 36} ${-w * 0.26} Q 0 ${-w * 0.36} 0 ${-w * 0.36} Z`} o={0.1} />
  </g>
);

// Cổng làng: hai trụ gạch, xà ngang, mái ngói nhỏ, bảng chữ. Rộng w giữa hai trụ, trụ cao h.
export const CongLang: React.FC<{w?: number; h?: number}> = ({w = 360, h = 400}) => (
  <g>
    {[-1, 1].map((s) => (
      <g key={s}>
        <Hcn x={s * w / 2 - 34} y={-h} w={68} h={h} f={M.voi} />
        <Mang d={`M ${s * w / 2 + 8} ${-h} h 26 v ${h} h -26 Z`} o={0.14} />
        <Hcn x={s * w / 2 - 44} y={-h - 18} w={88} h={22} f={M.voiToi} />
        <Hcn x={s * w / 2 - 40} y={-26} w={80} h={26} f={M.voiToi} />
        <Hcn x={s * w / 2 - 20} y={-h * 0.55} w={36} h={50} r={6} f={M.gach} khongVien />
        <Ke d={`M ${s * w / 2 - 20} ${-h * 0.55 + 16} h 36 M ${s * w / 2 - 20} ${-h * 0.55 + 32} h 36`} f={M.vua} w={2} o={0.8} />
      </g>
    ))}
    <Hcn x={-w / 2 - 40} y={-h - 70} w={w + 80} h={60} f={M.voi} />
    <Hcn x={-w / 2 + 40} y={-h - 62} w={w - 80} h={44} r={4} f={M.do} net={2} />
    <K d={`M ${-w / 2 - 64} ${-h - 66} Q ${-w / 2 - 20} ${-h - 80} ${-w / 2 + 40} ${-h - 118} H ${w / 2 - 40} Q ${w / 2 + 20} ${-h - 80} ${w / 2 + 64} ${-h - 66} Z`} f={M.ngoi} />
    {Array.from({length: 4}, (_, i) => <Ke key={i} d={`M ${-w / 2 - 40 + i * 6} ${-h - 74 - i * 11} H ${w / 2 + 40 - i * 6}`} w={2.5} o={0.5} />)}
    <Hcn x={-w / 2 + 20} y={-h - 128} w={w - 40} h={14} f={M.ngoiToi} />
  </g>
);

// Giếng làng: thành gạch tròn, mặt nước tối, hai trụ gỗ và xà có ròng rọc, gàu treo. Rộng khoảng 260, cao 330.
export const Gieng: React.FC<{gau?: boolean}> = ({gau = true}) => (
  <g>
    <K d="M -120 -10 L -112 -96 Q 0 -130 112 -96 L 120 -10 Q 0 24 -120 -10 Z" f={M.gach} />
    {[0, 1, 2].map((j) => <Ke key={j} d={`M ${-116 + j * 2} ${-26 - j * 22} Q 0 ${8 - j * 22} ${116 - j * 2} ${-26 - j * 22}`} f={M.vua} w={2.5} o={0.7} />)}
    {Array.from({length: 9}, (_, i) => <Ke key={i} d={`M ${-100 + i * 25} ${-30 + (i % 2) * -22} v ${-22}`} f={M.vua} w={2.5} o={0.6} />)}
    <ellipse cx={0} cy={-96} rx={112} ry={28} fill={M.gachToi} stroke="#3a2e30" strokeWidth={3} />
    <Tron cx={0} cy={-96} r={86} ry={18} f={M.toi} khongVien />
    <Mang d="M -112 -96 Q 0 -130 112 -96 L 112 -90 Q 0 -122 -112 -90 Z" sang o={0.12} />
    {[-1, 1].map((s) => <Hcn key={s} x={s * 100 - 9} y={-300} w={18} h={206} f={M.go} />)}
    <Hcn x={-124} y={-318} w={248} h={22} r={4} f={M.goToi} />
    <Tron cx={0} cy={-286} r={18} f={M.kim} />
    {gau ? (
      <g>
        <Ke d="M 0 -286 V -170" w={3} o={0.9} />
        <K d="M -22 -170 L 22 -170 L 16 -128 L -16 -128 Z" f={M.go} net={2.5} />
        <Ke d="M -22 -170 Q 0 -190 22 -170" w={3} o={0.9} />
      </g>
    ) : null}
  </g>
);

// Cầu tre (cầu khỉ) nhìn ngang: thân tre lát, tay vịn, cọc chéo hình chữ X. Từ (0,0) tới (dai, -cao) (chếch lên phải).
export const CauTre: React.FC<{dai?: number; cao?: number; nhip?: number}> = ({dai = 900, cao = 0, nhip = 180}) => {
  const y = (x: number) => -(cao * x) / dai;
  const n = Math.floor(dai / nhip);
  return (
    <g>
      {Array.from({length: n + 1}, (_, i) => {
        const x = (i * dai) / n, yy = y(x);
        return (
          <g key={i}>
            <K d={`M ${x - 40} 80 L ${x + 2} ${yy + 6} L ${x + 8} ${yy + 6} L ${x - 30} 80 Z`} f={M.treToi} net={2.5} />
            <K d={`M ${x + 40} 80 L ${x + 2} ${yy + 6} L ${x - 6} ${yy + 6} L ${x + 30} 80 Z`} f={M.tre} net={2.5} />
          </g>
        );
      })}
      <K d={`M 0 ${y(0) - 10} L ${dai} ${y(dai) - 10} L ${dai} ${y(dai) + 8} L 0 ${y(0) + 8} Z`} f={M.tre} />
      {Array.from({length: Math.floor(dai / 70)}, (_, i) => <Ke key={i} d={`M ${i * 70 + 35} ${y(i * 70 + 35) - 8} v 14`} w={2.5} o={0.5} />)}
      {Array.from({length: n + 1}, (_, i) => {
        const x = (i * dai) / n;
        return <Ke key={i} d={`M ${x} ${y(x) - 10} V ${y(x) - 150}`} f={M.treToi} w={9} o={1} />;
      })}
      <K d={`M 0 ${y(0) - 150} L ${dai} ${y(dai) - 150} L ${dai} ${y(dai) - 138} L 0 ${y(0) - 138} Z`} f={M.tre} net={2.5} />
    </g>
  );
};

// Miếu nhỏ: nền, tường gạch, mái ngói hai đầu cong, cửa tối, bát hương và dải vải đỏ. Rộng khoảng 280, cao 260.
export const Mieu: React.FC = () => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-150} y={-18} w={300} h={18} f={M.sanToi} />
      <Hcn x={-124} y={-170} w={248} h={152} f={M.voi} />
      <Hcn x={-124} y={-170} w={36} h={152} f={M.gach} khongVien o={0.7} />
      <Hcn x={-46} y={-136} w={92} h={118} f={M.toi} />
      <Hcn x={-60} y={-150} w={120} h={14} f={M.do} net={2} />
      <Hcn x={-28} y={-60} w={56} h={14} f={M.goToi} net={2} />
      {[-12, 0, 12].map((x, i) => <Ke key={x} d={`M ${x} -64 v ${-22 - (i % 2) * 8}`} f={M.do} w={3} o={1} />)}
      {[-12, 0, 12].map((x, i) => <circle key={x} cx={x} cy={-86 - (i % 2) * 8} r={3} fill={m.sang('#ff7a3a')} />)}
      <K d="M -168 -164 Q -140 -170 -118 -204 H 118 Q 140 -170 168 -164 L 140 -170 Q 128 -176 118 -178 H -118 Q -128 -176 -140 -170 Z" f={M.ngoi} />
      <K d="M -170 -160 Q -130 -166 -112 -206 L -60 -250 H 60 L 112 -206 Q 130 -166 170 -160 L 150 -176 Q 120 -182 106 -196 H -106 Q -120 -182 -150 -176 Z" f={M.ngoi} />
      {Array.from({length: 4}, (_, i) => <Ke key={i} d={`M ${-94 + i * 14} ${-198 - i * 12} H ${94 - i * 14}`} w={2.5} o={0.5} />)}
      <Hcn x={-66} y={-262} w={132} h={14} r={5} f={M.ngoiToi} />
    </g>
  );
};

// Mộ đất đắp: gò bầu, viền gạch quanh, cỏ mọc. Rộng w. Gốc: giữa đáy.
export const MoDat: React.FC<{w?: number; seed?: string}> = ({w = 150, seed = 'mo'}) => (
  <g>
    <K d={`M ${-w / 2} 0 Q ${-w * 0.45} ${-w * 0.42} 0 ${-w * 0.46} Q ${w * 0.45} ${-w * 0.42} ${w / 2} 0 Z`} f={C.dat} />
    <Mang d={`M ${w * 0.1} ${-w * 0.46} Q ${w * 0.45} ${-w * 0.42} ${w / 2} 0 H ${w * 0.1} Z`} o={0.14} />
    <Hcn x={-w / 2 - 8} y={-10} w={w + 16} h={12} r={3} f={M.gach} net={2.5} />
    {[0, 1, 2].map((i) => <Ke key={i} d={`M ${-w * 0.25 + i * w * 0.25} ${-w * 0.3 + (i % 2) * 8} l ${(i - 1) * 4} -12`} f={C.coToi} w={3} o={1} />)}
  </g>
);

// Bia mộ đá, đỉnh vòm, dựng đứng. Cao h.
export const BiaMo: React.FC<{h?: number; w?: number; nghieng?: number}> = ({h = 110, w = 52, nghieng = 0}) => (
  <g transform={`rotate(${nghieng})`}>
    <Hcn x={-w / 2 - 8} y={-12} w={w + 16} h={12} f={C.daToi} net={2.5} />
    <K d={`M ${-w / 2} -12 V ${-h + w / 2} Q ${-w / 2} ${-h} 0 ${-h} Q ${w / 2} ${-h} ${w / 2} ${-h + w / 2} V -12 Z`} f={C.da} />
    <Mang d={`M ${w * 0.1} ${-h} Q ${w / 2} ${-h} ${w / 2} ${-h + w / 2} V -12 H ${w * 0.1} Z`} o={0.12} />
    {[0.3, 0.45, 0.6].map((t) => <Ke key={t} d={`M ${-w * 0.22} ${-h * t} h ${w * 0.44}`} w={2.5} o={0.45} />)}
  </g>
);

// Bát hương trên đất kèm ba nén nhang cháy: gốc ở giữa đáy
export const NhangDat: React.FC = () => {
  const m = useMau();
  return (
    <g>
      <K d="M -16 0 L -12 -16 L 12 -16 L 16 0 Z" f={M.gach} net={2.5} />
      {[-7, 0, 7].map((x, i) => <Ke key={x} d={`M ${x} -16 L ${x + (i - 1) * 1.5} ${-52 - i * 4}`} f={M.do} w={2.5} o={1} />)}
      {[-7, 0, 7].map((x, i) => <circle key={x} cx={x + (i - 1) * 1.5} cy={-52 - i * 4} r={2.6} fill={m.sang('#ff7a3a')} />)}
    </g>
  );
};

// Thuyền đò nhìn ngang (đứng trên mặt nước): thân cong, mui tre, mái chèo. Dài khoảng 520, cao 150.
export const ThuyenDo: React.FC<{mui?: boolean}> = ({mui = true}) => (
  <g>
    <K d="M -260 -62 Q -250 -6 -170 0 H 170 Q 250 -6 262 -78 Q 200 -50 130 -50 H -140 Q -210 -50 -260 -62 Z" f={M.goToi} />
    <Mang d="M -260 -62 Q -210 -50 -140 -50 H 130 Q 200 -50 262 -78 L 250 -20 Q 240 -4 170 0 H -170 Q -250 -6 -260 -62 Z" o={0.12} />
    <Ke d="M -240 -44 Q 0 -30 244 -52" w={3} o={0.4} />
    {mui ? (
      <g>
        <K d="M -100 -48 Q -100 -150 0 -150 Q 100 -150 100 -48 Z" f={M.tre} />
        {Array.from({length: 8}, (_, i) => <Ke key={i} d={`M ${-88 + i * 25} -52 Q ${-84 + i * 25} -130 ${-28 + i * 8 - 12} -146`} f={M.treToi} w={3} o={0.6} />)}
        <Hcn x={-104} y={-54} w={208} h={8} f={M.goToi} net={2.5} />
      </g>
    ) : null}
    <Ke d="M 180 -62 L 300 -150" f={M.treToi} w={6} o={1} />
    <K d="M 292 -158 L 316 -142 L 300 -128 L 280 -146 Z" f={M.go} net={2.5} />
  </g>
);

// Bến gỗ nhô ra sông, nhìn nghiêng nhẹ: mặt ván hình thang, cọc đứng. Rộng w, sâu `sau`. Gốc: giữa mép gần của mặt ván.
export const BenGo: React.FC<{w?: number; sau?: number; cao?: number; chan?: number}> = ({w = 360, sau = 160, cao = 70, chan = 70}) => (
  <g>
    {[-1, 1].map((s) => <Hcn key={s} x={s * w * 0.46 - 12} y={-cao} w={24} h={cao + chan} r={6} f={M.goToi} />)}
    {[-0.5, 0.5].map((s) => <Hcn key={s} x={s * w * 0.4 - 10} y={-cao - sau} w={20} h={sau + cao} r={6} f={M.goToi} />)}
    <K d={`M ${-w / 2} ${-cao} L ${w / 2} ${-cao} L ${w * 0.36} ${-cao - sau * 0.5} L ${-w * 0.36} ${-cao - sau * 0.5} Z`} f={M.goSang} />
    <Hcn x={-w / 2} y={-cao} w={w} h={16} f={M.go} />
    {Array.from({length: 8}, (_, i) => <Ke key={i} d={`M ${-w / 2 + (i * w) / 7 - 4} ${-cao} L ${-w * 0.36 + (i * w * 0.72) / 7} ${-cao - sau * 0.5}`} w={2.5} o={0.45} />)}
    <K d={`M ${-w * 0.36} ${-cao - sau * 0.5} L ${w * 0.36} ${-cao - sau * 0.5}`} f="none" />
  </g>
);

// Cọc tre buộc dây: một đoạn tre cắm xuống nước hay đất, cao h
export const CocTre: React.FC<{h?: number}> = ({h = 110}) => (
  <g>
    <K d={`M -7 0 L -6 ${-h} Q 0 ${-h - 8} 6 ${-h} L 7 0 Z`} f={M.tre} net={2.5} />
    {[0.35, 0.7].map((t) => <Ke key={t} d={`M -7 ${-h * t} h 14`} w={2.5} o={0.6} />)}
    <Ke d={`M -6 ${-h + 14} q 6 6 12 0`} f={M.goToi} w={4} o={1} />
  </g>
);

// Đống rơm hình chóp tròn, có cọc giữa. Rộng w.
export const Rom: React.FC<{w?: number; seed?: string}> = ({w = 200, seed = 'rom'}) => (
  <g>
    <K d={`M ${-w / 2} 0 Q ${-w * 0.5} ${-w * 0.3} ${-w * 0.3} ${-w * 0.62} Q ${-w * 0.1} ${-w * 0.86} 0 ${-w * 0.98} Q ${w * 0.1} ${-w * 0.86} ${w * 0.3} ${-w * 0.62} Q ${w * 0.5} ${-w * 0.3} ${w / 2} 0 Z`} f={C.rom} />
    <Mang d={`M 0 ${-w * 0.98} Q ${w * 0.1} ${-w * 0.86} ${w * 0.3} ${-w * 0.62} Q ${w * 0.5} ${-w * 0.3} ${w / 2} 0 H 0 Z`} o={0.12} />
    {Array.from({length: 7}, (_, i) => <Ke key={i} d={`M ${(i - 3) * w * 0.05} ${-w * 0.9} Q ${(i - 3) * w * 0.12} ${-w * 0.5} ${(i - 3) * w * 0.16} ${-8}`} f={C.romToi} w={2.5} o={0.6} />)}
    <Hcn x={-w * 0.3} y={-w * 0.36} w={w * 0.6} h={8} r={3} f={C.romToi} net={2} />
  </g>
);

// Hàng rào tre: cọc nhọn đứng sát, hai thanh ngang. Từ x0 tới x1, chân ở y, cao h.
export const HangRao: React.FC<{x0: number; x1: number; y: number; h?: number; seed?: string}> = ({x0, x1, y, h = 110, seed = 'rao'}) => {
  const n = Math.floor((x1 - x0) / 22);
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const x = x0 + i * 22, hh = h * (0.88 + rd(`${seed}-${i}`) * 0.2);
        return <K key={i} d={`M ${x} ${y} V ${y - hh + 10} L ${x + 8} ${y - hh} L ${x + 16} ${y - hh + 10} V ${y} Z`} f={i % 3 ? M.tre : M.treToi} net={2} />;
      })}
      <Hcn x={x0 - 4} y={y - h * 0.62} w={x1 - x0 + 8} h={9} f={M.goToi} net={2} />
      <Hcn x={x0 - 4} y={y - h * 0.22} w={x1 - x0 + 8} h={9} f={M.goToi} net={2} />
    </g>
  );
};

// Cột điện gỗ có xà ngang, sứ cách điện, tay đèn đường và bóng đèn. Cao h. Dây kéo trong cảnh.
export const CotDien: React.FC<{h?: number; den?: boolean}> = ({h = 640, den = true}) => {
  const m = useMau();
  return (
    <g>
      <K d={`M -11 0 L -7 ${-h} L 7 ${-h} L 11 0 Z`} f={M.go} />
      <Mang d={`M 2 ${-h} L 7 ${-h} L 11 0 H 3 Z`} o={0.15} />
      <Hcn x={-70} y={-h + 40} w={140} h={10} f={M.goToi} net={2.5} />
      {[-58, -20, 20, 58].map((x) => <Hcn key={x} x={x - 4} y={-h + 28} w={8} h={14} r={3} f={M.xanh} net={2} />)}
      {den ? (
        <g>
          <Ke d={`M 0 ${-h + 80} Q 40 ${-h + 70} 70 ${-h + 96}`} f={M.kimToi} w={6} o={1} />
          <K d={`M 50 ${-h + 96} L 96 ${-h + 96} L 84 ${-h + 80} L 62 ${-h + 80} Z`} f={M.kimToi} net={2.5} />
          <ellipse cx={73} cy={-h + 102} rx={9} ry={7} fill={m.sang(AM)} />
        </g>
      ) : null}
    </g>
  );
};

// Chum nước sành to, miệng rộng, có gáo dừa
export const ChumNuoc: React.FC<{r?: number}> = ({r = 70}) => (
  <g>
    <K d={`M ${-r * 0.6} 0 Q ${-r * 1.1} ${-r * 0.7} ${-r * 0.75} ${-r * 1.3} H ${r * 0.75} Q ${r * 1.1} ${-r * 0.7} ${r * 0.6} 0 Z`} f={M.ngoiToi} />
    <Hcn x={-r * 0.82} y={-r * 1.42} w={r * 1.64} h={r * 0.16} r={5} f={M.ngoi} net={2.5} />
    <Mang d={`M ${r * 0.2} ${-r * 1.3} H ${r * 0.75} Q ${r * 1.1} ${-r * 0.7} ${r * 0.6} 0 H ${r * 0.2} Z`} o={0.12} />
    <Ke d={`M ${-r * 0.8} ${-r * 0.7} Q 0 ${-r * 0.55} ${r * 0.85} ${-r * 0.7}`} w={3} o={0.4} />
  </g>
);

// Giàn mướp: bốn cột tre, mặt lưới tre trên cao, dây leo và quả mướp, hoa vàng. Rộng w, cao h.
export const GianMuop: React.FC<{w?: number; h?: number; seed?: string}> = ({w = 420, h = 330, seed = 'muop'}) => (
  <g>
    {[-1, 1].map((s) => <Hcn key={s} x={s * w / 2 - 6} y={-h} w={12} h={h} f={M.treToi} net={2.5} />)}
    <Hcn x={-w / 2 - 20} y={-h - 8} w={w + 40} h={12} f={M.tre} net={2.5} />
    {Array.from({length: 7}, (_, i) => <Ke key={i} d={`M ${-w / 2 + (i * w) / 6} ${-h - 8} v 12`} f={M.goToi} w={3} o={0.7} />)}
    {Array.from({length: 18}, (_, i) => {
      const x = -w / 2 + 10 + rd(`${seed}-x-${i}`) * (w - 20), y = -h + rd(`${seed}-y-${i}`) * 70;
      return <Tron key={i} cx={x} cy={y} r={18 + rd(`${seed}-r-${i}`) * 12} ry={14 + rd(`${seed}-s-${i}`) * 8} f={i % 2 ? M.la : M.cay} net={2} />;
    })}
    {[0.2, 0.5, 0.8].map((t, i) => {
      const x = -w / 2 + t * w, l = 70 + i * 14;
      return (
        <g key={i}>
          <Ke d={`M ${x} ${-h + 40} v 16`} f={M.cayToi} w={3} o={1} />
          <K d={`M ${x - 9} ${-h + 56} Q ${x - 12} ${-h + 56 + l} ${x} ${-h + 60 + l} Q ${x + 12} ${-h + 56 + l} ${x + 9} ${-h + 56} Z`} f={M.cay} net={2.5} />
          <circle cx={x + 28} cy={-h + 30 + i * 20} r={8} fill={M.vang} stroke="#3a2e30" strokeWidth={2} />
        </g>
      );
    })}
  </g>
);

// Mạn đò: sàn ván tre phủ từ y xuống đáy, thành đò cong ở xa (mạn bên kia), dùng cho cảnh trên đò. y: mép xa của sàn.
export const SanDo: React.FC<{y: number}> = ({y}) => (
  <g>
    <Hcn x={-100} y={y} w={2120} h={1140 - y} f={M.go} khongVien />
    {Array.from({length: 7}, (_, i) => {
      const yy = y + 14 + (1140 - y) * Math.pow(i / 6.4, 1.5);
      return <Ke key={i} d={`M -100 ${yy} H 2020`} w={4} o={0.55} />;
    })}
    {Array.from({length: 22}, (_, i) => <Ke key={i} d={`M ${-60 + i * 100 + (i % 2) * 50} ${y + 12 + (i % 3) * 90} v 60`} w={2.5} o={0.25} />)}
    <K d={`M -100 ${y} Q 960 ${y - 40} 2020 ${y}`} f="none" net={5} />
    <Mang d={`M -100 ${y} Q 960 ${y - 40} 2020 ${y} V ${y + 70} H -100 Z`} o={0.14} />
  </g>
);

// Mui tre của đò (mép trái): vòm tre đan chồm vào khung, chỉ để ở mép
export const MuiDo: React.FC<{h?: number; r?: number}> = ({h = 700, r = 230}) => (
  <g>
    <K d={`M ${-r} 0 V ${-h + r} Q ${-r} ${-h} 0 ${-h} Q ${r} ${-h} ${r} ${-h + r} V 0 H ${r - 40} V ${-h + r} Q ${r - 40} ${-h + 40} 0 ${-h + 40} Q ${-r + 40} ${-h + 40} ${-r + 40} ${-h + r} V 0 Z`} f={M.tre} />
    {Array.from({length: 9}, (_, i) => <Ke key={i} d={`M ${-r + 10} ${-h + r + i * 60} H ${-r + 40}`} f={M.treToi} w={3} o={0.7} />)}
  </g>
);

// Ao, mương nhỏ: mặt nước hình bầu dục lõm xuống, bờ cỏ. Rộng w.
export const Ao: React.FC<{w?: number; seed?: string}> = ({w = 500}) => (
  <g>
    <Tron cx={0} cy={0} r={w / 2 + 26} ry={w * 0.12} f={C.datToi} />
    <Tron cx={0} cy={4} r={w / 2} ry={w * 0.1} f={C.nuocToi} />
    <Ke d={`M ${-w * 0.3} 0 h ${w * 0.2} M ${w * 0.05} 10 h ${w * 0.25}`} f={C.nuoc} w={3} o={0.8} />
  </g>
);

// Bù nhìn đứng ruộng: cọc chữ thập, nón, áo rách, dải vải bay. Cao khoảng 300.
export const BuNhin: React.FC<{seed?: string}> = () => (
  <g>
    <Hcn x={-5} y={-300} w={10} h={300} f={M.goToi} net={2.5} />
    <Hcn x={-80} y={-232} w={160} h={9} f={M.goToi} net={2.5} />
    <K d="M -50 -236 L -66 -150 L -32 -156 L -28 -200 L 28 -200 L 32 -156 L 66 -150 L 50 -236 Z" f={M.giayToi} />
    <K d="M -60 -150 l 8 24 l 8 -22 l 8 24 l 8 -22 M 30 -154 l 8 24 l 8 -22" f="none" net={2.5} />
    <Tron cx={0} cy={-268} r={20} f={M.giay} />
    <K d="M -52 -278 Q 0 -342 52 -278 Q 0 -292 -52 -278 Z" f={M.tre} />
    <Ke d="M -80 -228 q -16 20 -6 56 M 80 -228 q 16 20 6 56" f={M.giayToi} w={6} o={1} />
  </g>
);

// Mộ xây: bệ gạch hai bậc trát vôi loang, nắp mộ, bia đá vòm dựng sau, bát hương có ba nén nhang đang cháy đỏ. Rộng khoảng w, cao khoảng 1,6 lần h kể cả bia.
export const MoXay: React.FC<{w?: number; h?: number; nghieng?: number}> = ({w = 200, h = 90, nghieng = 0}) => {
  const m = useMau();
  return (
    <g>
      <g transform={`rotate(${nghieng})`}>
        <K d={`M ${-w * 0.2} ${-h * 0.9} V ${-h * 1.62 + 26} Q ${-w * 0.2} ${-h * 1.62} 0 ${-h * 1.62} Q ${w * 0.2} ${-h * 1.62} ${w * 0.2} ${-h * 1.62 + 26} V ${-h * 0.9} Z`} f={C.da} />
        <Mang d={`M ${w * 0.04} ${-h * 1.62} Q ${w * 0.2} ${-h * 1.62} ${w * 0.2} ${-h * 1.62 + 26} V ${-h * 0.9} H ${w * 0.04} Z`} o={0.14} />
        {[0.3, 0.42, 0.54].map((t) => <Ke key={t} d={`M ${-w * 0.1} ${-h * (0.9 + t)} h ${w * 0.2}`} w={2.5} o={0.5} />)}
        <Ke d={`M ${-w * 0.05} ${-h * 1.5} l ${w * 0.04} 14`} w={2.5} o={0.5} />
      </g>
      <Hcn x={-w / 2} y={-h * 0.32} w={w} h={h * 0.32} f={M.voiToi} net={3} />
      <Hcn x={-w * 0.42} y={-h * 0.9} w={w * 0.84} h={h * 0.6} f={M.voi} net={3} />
      <K d={`M ${-w * 0.46} ${-h * 0.9} L ${-w * 0.38} ${-h * 1.02} H ${w * 0.38} L ${w * 0.46} ${-h * 0.9} Z`} f={M.sanToi} net={3} />
      <Hcn x={w * 0.14} y={-h * 0.88} w={w * 0.28} h={h * 0.56} f="#000" khongVien o={0.12} />
      <Ke d={`M ${-w * 0.3} ${-h * 0.78} l 16 30 l -8 24 M ${w * 0.05} ${-h * 0.5} l 12 -26`} f={M.gachToi} w={4} o={0.7} />
      <Hcn x={-w * 0.14} y={-h * 1.24} w={w * 0.28} h={h * 0.22} r={4} f={M.gach} net={2.5} />
      {[-12, 0, 12].map((x, i) => <Ke key={x} d={`M ${x} ${-h * 1.24} l ${(i - 1) * 2} ${-34 - (i % 2) * 8}`} f={M.do} w={3} o={1} />)}
      {[-12, 0, 12].map((x, i) => <circle key={x} cx={x + (i - 1) * 2} cy={-h * 1.24 - 34 - (i % 2) * 8} r={4} fill={m.sang('#ff5a2a')} />)}
    </g>
  );
};
