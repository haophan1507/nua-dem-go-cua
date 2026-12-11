// Đồ nội thất và đồ trong nhà, lô 2 (2026-12-12): biệt thự, nhà xác, phòng tắm, nhà thờ họ, ký túc xá, văn phòng, tiệm cầm đồ,
// tiệm thuốc bắc, nhà nghỉ, khách sạn, quán cà phê, lớp mẫu giáo. Gốc mọi khối: giữa đáy (chạm sàn), vẽ lên trên (y âm),
// trừ khi ghi khác. Chỉ khai màu gốc ban ngày; đèn, lửa dùng m.sang.
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {M, useMau} from '../mau';
import {BongTreo} from './den';
import {XAM_KHO} from './noi-that';
import {Hcn, K, Ke, Mang, Tron} from './ve';

const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const AM = '#ffcf7a';
const VANG_CU = '#b8923a';
const INOX = '#b8bec4', INOX_TOI = '#8d939a';
const SU = '#e4e4dc'; // sứ trắng

// ---------------------------------------------------------------- biệt thự
// Đèn chùm: gốc ở móc trần, rủ xuống ~200. r: nửa bề rộng.
export const DenChum: React.FC<{r?: number; bat?: boolean}> = ({r = 150, bat = true}) => {
  const m = useMau();
  const xs = [-r, -r * 0.55, r * 0.55, r];
  return (
    <g>
      <Ke d="M 0 0 V 84" w={5} f={M.vang} o={1} />
      {xs.map((x) => <path key={x} d={`M 0 96 Q ${x * 0.25} 140 ${x} 128`} fill="none" stroke={m.vien} strokeWidth={9} strokeLinecap="round" />)}
      {xs.map((x) => <path key={'v' + x} d={`M 0 96 Q ${x * 0.25} 140 ${x} 128`} fill="none" stroke={m(VANG_CU)} strokeWidth={5} strokeLinecap="round" />)}
      <Tron cx={0} cy={96} r={16} ry={20} f={VANG_CU} />
      {xs.map((x) => (
        <g key={'c' + x}>
          <Hcn x={x - 12} y={126} w={24} h={10} r={3} f={VANG_CU} net={2} />
          <Hcn x={x - 5} y={100} w={10} h={26} f={M.giay} net={2} />
          <ellipse cx={x} cy={92} rx={6} ry={11} fill={bat ? m.sang(AM) : m('#cfc8b4')} stroke={m.vien} strokeWidth={2} />
          <Ke d={`M ${x} 138 V 168`} w={2} f="#dfe8ee" o={0.9} />
          <Tron cx={x} cy={172} r={5} f="#dfe8ee" net={2} />
        </g>
      ))}
      <K d="M -18 112 L 18 112 L 10 190 L 0 214 L -10 190 Z" f="#dfe8ee" net={2.5} />
    </g>
  );
};

// Cầu thang gỗ nhìn nghiêng, lên về bên phải (lật bằng `lat` của Dat). Gốc: giữa đáy; w rộng, h cao, n bậc.
export const CauThangGo: React.FC<{w?: number; h?: number; n?: number; mau?: string; tay?: boolean}> = ({w = 520, h = 520, n = 8, mau = M.goToi, tay = true}) => {
  const dx = w / n, dy = h / n, x0 = -w / 2;
  let d = `M ${x0} 0`;
  for (let i = 0; i < n; i++) d += ` L ${x0 + i * dx} ${-(i + 1) * dy} L ${x0 + (i + 1) * dx} ${-(i + 1) * dy}`;
  d += ` L ${w / 2} 0 Z`;
  return (
    <g>
      <K d={d} f={mau} />
      <Mang d={`M ${x0} 0 L ${w / 2} ${-h} L ${w / 2} 0 Z`} o={0.12} />
      {Array.from({length: n}, (_, i) => <Hcn key={i} x={x0 + i * dx - 8} y={-(i + 1) * dy - 6} w={dx + 14} h={12} r={3} f={M.goSang} net={2.5} />)}
      {tay ? (
        <g>
          {Array.from({length: n}, (_, i) => <Ke key={i} d={`M ${x0 + i * dx + dx * 0.5} ${-(i + 1) * dy - 6} v -150`} w={5} f={M.go} o={1} />)}
          <K d={`M ${x0 - 10} ${-dy - 162} L ${w / 2 + 6} ${-h - 162} L ${w / 2 + 6} ${-h - 144} L ${x0 - 10} ${-dy - 144} Z`} f={M.go} />
          <Hcn x={x0 - 24} y={-dy - 200} w={26} h={200} f={M.goToi} />
          <Hcn x={w / 2 - 6} y={-h - 200} w={26} h={200} f={M.goToi} />
        </g>
      ) : null}
    </g>
  );
};

// Tranh sơn dầu khung vàng. kieu 0: phong cảnh; 1: chân dung người mặc áo tối
export const TranhSonDau: React.FC<{w?: number; h?: number; kieu?: 0 | 1}> = ({w = 220, h = 160, kieu = 0}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} f={VANG_CU} />
    <Hcn x={-w / 2 + 14} y={-h + 14} w={w - 28} h={h - 28} f="none" net={2} />
    {kieu === 0 ? (
      <g>
        <Hcn x={-w / 2 + 20} y={-h + 20} w={w - 40} h={h - 40} f="#7d9bab" net={2} />
        <K d={`M ${-w / 2 + 20} ${-24} Q ${-w * 0.2} ${-h * 0.62} 0 ${-h * 0.42} Q ${w * 0.2} ${-h * 0.62} ${w / 2 - 20} ${-30} L ${w / 2 - 20} -20 L ${-w / 2 + 20} -20 Z`} f="#6a8a58" net={2} />
        <K d={`M ${-w / 2 + 20} -20 Q ${-w * 0.1} ${-h * 0.36} ${w * 0.2} -20 Z`} f="#4d6a40" net={2} />
        <Tron cx={w * 0.25} cy={-h * 0.72} r={h * 0.07} f="#f0e2b0" khongVien />
      </g>
    ) : (
      <g>
        <Hcn x={-w / 2 + 20} y={-h + 20} w={w - 40} h={h - 40} f="#3a3028" net={2} />
        <K d={`M ${-w * 0.3} -20 Q ${-w * 0.28} ${-h * 0.4} 0 ${-h * 0.4} Q ${w * 0.28} ${-h * 0.4} ${w * 0.3} -20 Z`} f="#1f1b1a" net={2} />
        <Tron cx={0} cy={-h * 0.58} r={w * 0.14} ry={w * 0.18} f="#cfb08e" net={2} />
        <Ke d={`M ${-w * 0.06} ${-h * 0.6} h 1 M ${w * 0.06} ${-h * 0.6} h 1`} w={5} f="#1f1b1a" o={1} />
      </g>
    )}
  </g>
);

// Sofa da: lưng cao bọc nút, tay vịn tròn, chân vàng
export const SofaDa: React.FC<{w?: number; mau?: string}> = ({w = 560, mau = '#6a3a2c'}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 36) - 7} y={-22} w={14} h={22} f={VANG_CU} net={2} />)}
    <Hcn x={-w / 2 + 40} y={-250} w={w - 80} h={170} r={26} f={mau} />
    {[-2, -1, 0, 1, 2].map((i) => <Tron key={i} cx={i * (w / 6)} cy={-190} r={5} f="#2e1a14" net={2} />)}
    <Hcn x={-w / 2 + 30} y={-110} w={w - 60} h={84} r={16} f={mau} />
    <Ke d={`M ${-w / 6} -108 V -34 M ${w / 6} -108 V -34`} w={3} o={0.45} />
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 28) - 28} y={-170} w={56} h={150} r={26} f={mau} />)}
    <Mang d={`M ${-w / 2 + 30} -60 H ${w / 2 - 30} V -30 H ${-w / 2 + 30} Z`} />
    <Mang d={`M ${-w / 2 + 50} -236 H ${-w / 2 + 120} V -100 H ${-w / 2 + 50} Z`} sang o={0.08} />
  </g>
);

// Đồng hồ quả lắc đứng sát tường
export const DongHoQuaLac: React.FC<{h?: number}> = ({h = 420}) => (
  <g>
    <Hcn x={-46} y={-h} w={92} h={h} f={M.goToi} />
    <K d={`M -56 ${-h} L 0 ${-h - 40} L 56 ${-h} Z`} f={M.go} />
    <Tron cx={0} cy={-h + 56} r={34} f={M.giay} />
    <Ke d={`M 0 ${-h + 56} V ${-h + 34} M 0 ${-h + 56} L 18 ${-h + 66}`} w={4} o={0.9} />
    <Hcn x={-28} y={-h * 0.62} w={56} h={h * 0.4} f={XAM_KHO.than} net={2.5} />
    <Ke d={`M 0 ${-h * 0.62} V ${-h * 0.3}`} w={3} f={VANG_CU} o={1} />
    <Tron cx={0} cy={-h * 0.3} r={14} f={VANG_CU} net={2} />
    <Hcn x={-54} y={-12} w={108} h={12} f={M.go} />
  </g>
);

// ---------------------------------------------------------------- cầu thang tối, gác xép, tầng hầm
// Công tắc điện trên tường (đặt ở độ cao tay với)
export const CongTac: React.FC = () => (
  <g>
    <Hcn x={-16} y={-46} w={32} h={46} r={4} f="#e8e2d0" net={2.5} />
    <Hcn x={-6} y={-36} w={12} h={18} r={3} f="#c3bba2" net={2} />
    <Tron cx={0} cy={-8} r={2.5} f="#9c9480" net={1.5} />
  </g>
);

// Rương gỗ có nắp cong, đai sắt, khóa
export const Ruong: React.FC<{w?: number; h?: number}> = ({w = 260, h = 150}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h * 0.65} f={M.go} />
    <K d={`M ${-w / 2 - 6} ${-h} Q 0 ${-h - 70} ${w / 2 + 6} ${-h} Z`} f={M.goToi} />
    {[-0.32, 0.32].map((t) => <Hcn key={t} x={w * t - 8} y={-h - 40} w={16} h={h + 40} f={M.kimToi} net={2} />)}
    <Hcn x={-w / 2} y={-h * 0.35} w={w} h={h * 0.35} f={M.goToi} />
    <Hcn x={-12} y={-h - 2} w={24} h={28} r={4} f={VANG_CU} net={2} />
    <Mang d={`M ${w * 0.15} ${-h} H ${w / 2} V 0 H ${w * 0.15} Z`} />
  </g>
);

// Gương đứng khung gỗ phủ nửa tấm vải trắng
export const GuongPhuVai: React.FC<{h?: number}> = ({h = 400}) => (
  <g>
    <Hcn x={-70} y={-h} w={140} h={h - 20} r={60} f={M.goToi} />
    <K d={`M -54 ${-h + 56} Q 0 ${-h + 8} 54 ${-h + 56} L 54 ${-60} L -54 ${-60} Z`} f="#9db2b8" net={2} />
    <K d={`M -78 ${-h + 30} L 66 ${-h + 24} L 74 ${-h * 0.42} Q 60 ${-h * 0.36} 52 ${-h * 0.4} Q 30 ${-h * 0.3} 14 ${-h * 0.4} Q -10 ${-h * 0.32} -30 ${-h * 0.4} L -80 ${-h * 0.44} Z`} f="#dedbd0" net={2.5} />
    <Ke d={`M -30 ${-h * 0.8} Q -26 ${-h * 0.6} -30 ${-h * 0.42} M 20 ${-h * 0.82} Q 24 ${-h * 0.6} 16 ${-h * 0.42}`} w={2.5} o={0.3} />
    <Hcn x={-80} y={-24} w={160} h={14} f={M.go} />
    <Hcn x={-60} y={-12} w={14} h={12} f={M.goToi} /><Hcn x={46} y={-12} w={14} h={12} f={M.goToi} />
  </g>
);

// Cửa sổ tròn: gốc ở TÂM, bán kính r, thanh chữ thập
export const CuaSoTron: React.FC<{r?: number; ma: string; children?: React.ReactNode}> = ({r = 110, ma, children}) => {
  const m = useMau();
  const id = `cstron-${ma}-${useId().replace(/:/g, '')}`;
  return (
    <g>
      <clipPath id={id}><circle r={r} /></clipPath>
      <circle r={r} fill={m(M.toi)} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <Hcn x={-r} y={-5} w={r * 2} h={10} f={M.goToi} net={2.5} />
      <Hcn x={-5} y={-r} w={10} h={r * 2} f={M.goToi} net={2.5} />
      <Tron cx={0} cy={0} r={r + 12} f="none" net={5} />
      <circle r={r + 12} fill="none" stroke={m(M.go)} strokeWidth={14} />
      <circle r={r + 19} fill="none" stroke={m.vien} strokeWidth={3} />
      <circle r={r + 5} fill="none" stroke={m.vien} strokeWidth={3} />
    </g>
  );
};

// Ống nước: vẽ theo đường d, hai lớp (viền rồi thân) kèm vệt sáng
export const OngNuoc: React.FC<{d: string; w?: number; mau?: string}> = ({d, w = 20, mau = XAM_KHO.kim}) => {
  const m = useMau();
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={m.vien} strokeWidth={w + 6} />
      <path d={d} stroke={m(mau)} strokeWidth={w} />
      <path d={d} stroke="#fff" strokeWidth={Math.max(3, w * 0.18)} opacity={0.12} transform="translate(-3 -3)" />
    </g>
  );
};
// Mặt bích nối ống (đặt ngang/dọc) và van vặn
export const KhopOng: React.FC<{x: number; y: number; ngang?: boolean; w?: number}> = ({x, y, ngang = true, w = 20}) => (
  <g>
    {ngang ? <Hcn x={x - 7} y={y - w / 2 - 6} w={14} h={w + 12} r={3} f={M.kimToi} net={2.5} /> : <Hcn x={x - w / 2 - 6} y={y - 7} w={w + 12} h={14} r={3} f={M.kimToi} net={2.5} />}
  </g>
);
export const VanNuoc: React.FC = () => (
  <g>
    <Hcn x={-9} y={-36} w={18} h={36} f={M.kimToi} net={2.5} />
    <Ke d="M -30 -40 H 30" w={6} f={M.do} o={1} />
    <Tron cx={0} cy={-40} r={5} f={M.kim} net={2} />
  </g>
);

// Bóng đèn treo đung đưa nhẹ theo thời gian. Gốc: móc trần.
export const DenDungDua: React.FC<{dai?: number; bien?: number; bat?: boolean}> = ({dai = 200, bien = 6, bat = true}) => {
  const frame = useCurrentFrame();
  const a = Math.sin(frame * 0.07) * bien;
  return <g transform={`rotate(${a})`}><BongTreo dai={dai} bat={bat} /></g>;
};

// Dép lê rơi vãi (một đôi nằm lệch)
export const DepLe: React.FC<{mau?: string}> = ({mau = M.xanh}) => (
  <g>
    <K d="M -34 0 Q -40 -6 -30 -10 L 8 -10 Q 14 -6 8 0 Z" f={mau} net={2} />
    <K d="M 22 -2 Q 18 -8 28 -12 L 62 -12 Q 70 -8 62 -2 Z" f={mau} net={2} />
    <Ke d="M -22 -8 L -6 -16 M 34 -10 L 48 -18" w={3} f={M.kimToi} o={0.8} />
  </g>
);

// ---------------------------------------------------------------- nhà xác, phòng tắm
// Tường ốp gạch men: ô vuông, mạch kẻ; vài ô sẫm. Phủ hình chữ nhật (x0, y0) .. (x1, y1).
export const TuongGachMen: React.FC<{x0?: number; y0: number; x1?: number; y1: number; mau?: string; o?: number; seed?: string}> = ({x0 = -100, y0, x1 = 2020, y1, mau = '#d3ddd8', o = 64, seed = 'gm'}) => {
  const hang = Math.ceil((y1 - y0) / o), cot = Math.ceil((x1 - x0) / o);
  return (
    <g>
      <Hcn x={x0} y={y0} w={x1 - x0} h={y1 - y0} f={mau} khongVien />
      {Array.from({length: hang + 1}, (_, i) => <Ke key={'h' + i} d={`M ${x0} ${y0 + i * o} H ${x1}`} w={2} o={0.28} />)}
      {Array.from({length: cot + 1}, (_, i) => <Ke key={'v' + i} d={`M ${x0 + i * o} ${y0} V ${y1}`} w={2} o={0.28} />)}
      {Array.from({length: 7}, (_, i) => {
        const cx = Math.floor(((i * 7919 + seed.length * 131) % 997) / 997 * cot), cy = Math.floor(((i * 4813 + seed.length * 37) % 991) / 991 * hang);
        return <Hcn key={i} x={x0 + cx * o} y={y0 + cy * o} w={o} h={o} f="#000" khongVien o={0.06} />;
      })}
    </g>
  );
};

// Tủ ngăn kéo inox nhà xác: cot × hang ngăn mỗi ngăn o × c. `he`: [cột, hàng] ngăn kéo hé, có tấm vải trắng phủ.
export const NganInox: React.FC<{cot?: number; hang?: number; o?: number; c?: number; he?: [number, number]}> = ({cot = 4, hang = 3, o = 150, c = 106, he}) => {
  const w = cot * o + 24, h = hang * c + 24, x0 = -w / 2;
  return (
    <g>
      <Hcn x={x0} y={-h} w={w} h={h} f={INOX_TOI} />
      <Hcn x={x0 - 6} y={-14} w={w + 12} h={14} f={M.kimToi} net={2.5} />
      {Array.from({length: hang}, (_, j) => Array.from({length: cot}, (_, i) => {
        const x = x0 + 12 + i * o, y = -h + 12 + j * c, mo = he && he[0] === i && he[1] === j;
        return (
          <g key={`${i}-${j}`}>
            {mo ? (
              <g>
                <Hcn x={x + 5} y={y + 5} w={o - 10} h={c - 10} f="#1d2224" net={2.5} />
                <Hcn x={x + 2} y={y + c - 22} w={o - 4} h={12} r={2} f={INOX} net={2.5} />
                <K d={`M ${x + 14} ${y + c - 22} Q ${x + 30} ${y + c - 52} ${x + o * 0.4} ${y + c - 50} Q ${x + o * 0.7} ${y + c - 60} ${x + o - 16} ${y + c - 22} Z`} f="#e6e4da" net={2.5} />
                <Ke d={`M ${x + o * 0.25} ${y + c - 22} Q ${x + o * 0.28} ${y + c - 38} ${x + o * 0.4} ${y + c - 46}`} w={2} o={0.3} />
              </g>
            ) : (
              <g>
                <Hcn x={x + 3} y={y + 3} w={o - 6} h={c - 6} r={3} f={INOX} net={2.5} />
                <Hcn x={x + o / 2 - 24} y={y + c - 26} w={48} h={9} r={4} f={INOX_TOI} net={2} />
                <Hcn x={x + o / 2 - 22} y={y + 14} w={44} h={16} r={2} f={SU} net={2} />
              </g>
            )}
          </g>
        );
      }))}
      <Mang d={`M ${w * 0.18} ${-h} H ${w / 2} V 0 H ${w * 0.18} Z`} />
    </g>
  );
};

// Xe đẩy nhà xác: khung inox, bánh xe, thi thể phủ vải trắng (đầu bên trái)
export const XeDay: React.FC<{w?: number}> = ({w = 400}) => (
  <g>
    {[-1, 1].map((b) => <g key={b}><Ke d={`M ${b * (w / 2 - 50)} -150 V -26`} w={8} f={M.kimToi} o={1} /><Tron cx={b * (w / 2 - 50)} cy={-18} r={18} f="#3c3f44" net={2.5} /><Tron cx={b * (w / 2 - 50)} cy={-18} r={6} f={INOX} net={2} /></g>)}
    <Hcn x={-w / 2 + 14} y={-66} w={w - 28} h={8} r={3} f={M.kimToi} net={2} />
    <Hcn x={-w / 2} y={-168} w={w} h={20} r={6} f={INOX} />
    <K d={`M ${-w / 2 + 10} -168 Q ${-w / 2 + 14} -206 ${-w / 2 + 50} -210 Q ${-w / 2 + 84} -216 ${-w / 2 + 96} -196 Q ${-w * 0.2} -204 ${-w * 0.05} -196 Q ${w * 0.15} -192 ${w * 0.3} -184 Q ${w * 0.38} -178 ${w / 2 - 20} -170 L ${w / 2 - 10} -168 Z`} f="#e6e4da" net={2.5} />
    <K d={`M ${-w / 2 + 10} -168 L ${-w / 2 + 8} -150 L ${w / 2 - 6} -150 L ${w / 2 - 10} -168 Z`} f="#d9d6c8" net={2} />
    <Ke d={`M ${-w * 0.1} -190 Q ${-w * 0.08} -176 ${-w * 0.12} -160 M ${w * 0.12} -184 Q ${w * 0.14} -172 ${w * 0.1} -158`} w={2.5} o={0.3} />
    <Mang d={`M ${w * 0.2} -168 H ${w / 2} V -150 H ${w * 0.2} Z`} />
  </g>
);

// Bồn rửa sứ có chân, vòi sắt trên tường. Mép bồn ở y -160.
export const BonRua: React.FC<{w?: number}> = ({w = 220}) => (
  <g>
    <K d={`M ${-w * 0.14} -118 L ${-w * 0.1} 0 L ${w * 0.1} 0 L ${w * 0.14} -118 Z`} f={SU} />
    <K d={`M ${-w / 2} -160 Q ${-w / 2} -96 ${-w * 0.2} -88 H ${w * 0.2} Q ${w / 2} -96 ${w / 2} -160 Z`} f={SU} />
    <Hcn x={-w / 2 - 6} y={-172} w={w + 12} h={16} r={6} f="#cfcfc6" />
    <K d="M -8 -176 V -226 Q -8 -246 14 -246 H 54 V -232 H 18 Q 8 -232 8 -224 V -176 Z" f={M.kim} net={2.5} />
    <Tron cx={-30} cy={-186} r={8} f={M.kimToi} net={2} /><Tron cx={30} cy={-186} r={8} f={M.kimToi} net={2} />
    <Mang d={`M ${w * 0.16} -160 H ${w / 2} V -96 Q ${w * 0.3} -90 ${w * 0.2} -88 H ${w * 0.16} Z`} />
  </g>
);

// Bồn tắm men trắng đặt sát tường, nhìn chính diện, chân vuốt
export const BonTam: React.FC<{w?: number}> = ({w = 540}) => (
  <g>
    {[-1, 1].map((b) => <K key={b} d={`M ${b * (w / 2 - 50) - 14} -36 L ${b * (w / 2 - 50) + 14} -36 L ${b * (w / 2 - 50) + 10} 0 L ${b * (w / 2 - 50) - 10} 0 Z`} f={VANG_CU} net={2} />)}
    <Hcn x={-w / 2} y={-180} w={w} h={150} r={40} f={SU} />
    <Hcn x={-w / 2 - 10} y={-200} w={w + 20} h={30} r={14} f="#d3d3ca" />
    <Ke d={`M ${-w * 0.3} -130 Q ${-w * 0.28} -90 ${-w * 0.3} -60`} w={4} f="#8a8a6a" o={0.35} />
    <Hcn x={-w / 2 + 26} y={-130} w={20} h={60} r={8} f="#d3d3ca" net={2} />
    <Mang d={`M ${w * 0.22} -180 H ${w / 2 - 10} V -50 Q ${w * 0.4} -34 ${w * 0.22} -34 Z`} />
  </g>
);

// Gương phòng tắm: khung mảnh, mặt mờ hơi nước, một vết nứt. Gốc: giữa đáy khung.
export const GuongTam: React.FC<{w?: number; h?: number}> = ({w = 200, h = 270}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} r={10} f="#cfcfc6" />
    <Hcn x={-w / 2 + 10} y={-h + 10} w={w - 20} h={h - 20} r={6} f="#a9c0c4" net={2} />
    <Hcn x={-w / 2 + 10} y={-h + 10} w={w - 20} h={h * 0.5} r={6} f="#fff" khongVien o={0.14} />
    <Ke d={`M ${w * 0.1} ${-h + 10} L ${w * 0.02} ${-h * 0.62} L ${w * 0.16} ${-h * 0.46} L ${-w * 0.04} ${-h * 0.3} M ${w * 0.02} ${-h * 0.62} L ${-w * 0.3} ${-h * 0.5}`} w={2.5} f="#4d5a5c" o={0.7} />
    <Ke d={`M ${-w * 0.3} ${-h * 0.2} L ${-w * 0.12} ${-h * 0.34} M ${-w * 0.2} ${-h * 0.12} L ${-w * 0.02} ${-h * 0.26}`} w={5} f="#fff" o={0.3} />
  </g>
);

// Vòi sen: cần từ tường rồi hoa sen úp xuống. Gốc: điểm gắn tường.
export const VoiSen: React.FC = () => (
  <g>
    <K d="M 0 0 H 70 Q 90 0 90 20 V 34" f="none" net={11} />
    <Ke d="M 0 0 H 70 Q 90 0 90 20 V 34" w={7} f={M.kim} o={1} />
    <K d="M 66 38 Q 90 52 114 38 L 126 54 Q 90 64 54 54 Z" f={M.kim} net={2.5} />
    <Hcn x={-6} y={-12} w={14} h={24} r={3} f={M.kimToi} net={2.5} />
  </g>
);

// Màn tắm nhựa: rèm mỏng rủ từ thanh ngang, vòng treo. Gốc: giữa mép trên.
export const RemTam: React.FC<{w?: number; h?: number; mau?: string}> = ({w = 260, h = 420, mau = '#a9c7c0'}) => (
  <g>
    <Ke d={`M ${-w / 2 - 16} 0 H ${w / 2 + 16}`} w={6} f={M.kimToi} o={1} />
    <K d={`M ${-w / 2} 8 H ${w / 2} L ${w / 2 - 4} ${h} Q ${w * 0.3} ${h + 16} ${w * 0.15} ${h} Q 0 ${h + 16} ${-w * 0.15} ${h} Q ${-w * 0.3} ${h + 16} ${-w / 2 + 4} ${h} Z`} f={mau} o={0.9} />
    {Array.from({length: 6}, (_, i) => <Ke key={i} d={`M ${-w / 2 + 20 + i * ((w - 40) / 5)} 12 V ${h - 10}`} w={3} f="#fff" o={0.2} />)}
    {Array.from({length: 7}, (_, i) => <Tron key={i} cx={-w / 2 + 12 + i * ((w - 24) / 6)} cy={4} r={6} ry={9} f="none" net={2.5} />)}
  </g>
);

// ---------------------------------------------------------------- nhà thờ họ
// Hoành phi: tấm biển gỗ sơn then thếp vàng nằm ngang, chữ giả bằng nét vàng. Gốc: giữa đáy.
export const HoanhPhi: React.FC<{w?: number; h?: number; so?: number}> = ({w = 520, h = 140, so = 4}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} f="#3a2420" />
    <Hcn x={-w / 2 + 10} y={-h + 10} w={w - 20} h={h - 20} f="none" net={2.5} />
    <Hcn x={-w / 2 + 10} y={-h + 10} w={w - 20} h={h - 20} f="none" net={1.5} />
    {Array.from({length: so}, (_, i) => {
      const cx = -w / 2 + (w / so) * (i + 0.5), s = Math.min(h * 0.36, w / so * 0.34);
      const dang = [
        `M ${cx - s} ${-h / 2 - s} H ${cx + s} M ${cx} ${-h / 2 - s} V ${-h / 2 + s} M ${cx - s} ${-h / 2} H ${cx + s} M ${cx - s * 0.8} ${-h / 2 + s} L ${cx + s * 0.9} ${-h / 2 + s * 0.4}`,
        `M ${cx - s} ${-h / 2 - s * 0.8} H ${cx + s} V ${-h / 2 + s * 0.8} H ${cx - s} Z M ${cx - s} ${-h / 2} H ${cx + s} M ${cx} ${-h / 2 - s * 0.8} V ${-h / 2 + s * 0.8}`,
        `M ${cx - s} ${-h / 2 - s} H ${cx + s} M ${cx - s * 0.6} ${-h / 2 - s} V ${-h / 2 + s} M ${cx + s * 0.6} ${-h / 2 - s} V ${-h / 2 + s * 0.6} M ${cx - s} ${-h / 2 + s} H ${cx + s * 0.2}`,
        `M ${cx} ${-h / 2 - s} V ${-h / 2 + s} M ${cx - s} ${-h / 2 - s * 0.3} H ${cx + s} M ${cx - s * 0.7} ${-h / 2 + s} L ${cx} ${-h / 2 + s * 0.3} L ${cx + s * 0.7} ${-h / 2 + s}`,
      ][i % 4];
      return (
        <g key={i}>
          <Ke d={dang} w={7} f={M.vang} o={0.95} />
          <Ke d={`M ${cx - s * 0.6} ${-h / 2 - s * 0.5} L ${cx - s * 0.2} ${-h / 2 + s * 0.2}`} w={5} f={M.vang} o={0.9} />
        </g>
      );
    })}
    <Ke d={`M ${-w / 2 + 40} ${-h} v -26 M ${w / 2 - 40} ${-h} v -26`} w={3} o={0.8} />
    <Mang d={`M ${w * 0.2} ${-h} H ${w / 2} V 0 H ${w * 0.2} Z`} o={0.1} />
  </g>
);

// Khám thờ (bàn thờ tổ): mái cong, cột hai bên, trong khám có bài vị. Gốc: giữa đáy.
export const KhamTho: React.FC<{w?: number; h?: number}> = ({w = 420, h = 540}) => (
  <g>
    <Hcn x={-w / 2} y={-130} w={w} h={130} f="#6a2a22" />
    {[-1, 0, 1].map((i) => <Hcn key={i} x={i * (w / 3) - w / 7} y={-110} w={w / 3.5} h={80} r={4} f="#4a1c18" net={2.5} />)}
    <Hcn x={-w / 2 + 10} y={-h + 60} w={w - 20} h={h - 190} f="#6a2a22" />
    <Hcn x={-w / 2 + 40} y={-h + 90} w={w - 80} h={h - 250} f="#1e1614" net={3} />
    <Hcn x={-26} y={-h + 150} w={52} h={150} r={5} f={M.giay} net={2.5} />
    <Ke d={`M -14 ${-h + 180} h 28 M -14 ${-h + 206} h 28 M -14 ${-h + 232} h 28`} w={4} f={M.do} o={0.9} />
    <Hcn x={-40} y={-h + 300} w={80} h={14} r={3} f={VANG_CU} net={2} />
    <K d={`M ${-w / 2 - 34} ${-h + 70} Q ${-w / 4} ${-h + 20} 0 ${-h - 20} Q ${w / 4} ${-h + 20} ${w / 2 + 34} ${-h + 70} L ${w / 2 - 6} ${-h + 56} Q ${w / 4} ${-h + 16} 0 ${-h + 10} Q ${-w / 4} ${-h + 16} ${-w / 2 + 6} ${-h + 56} Z`} f="#7a3028" />
    <Ke d={`M ${-w / 2 + 40} ${-h + 80} Q ${-w / 4} ${-h + 50} 0 ${-h + 36} Q ${w / 4} ${-h + 50} ${w / 2 - 40} ${-h + 80}`} w={4} f={M.vang} o={0.8} />
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 24) - 12} y={-h + 70} w={24} h={h - 200} f={M.do} net={2.5} />)}
    <Mang d={`M ${w * 0.2} ${-h + 60} H ${w / 2} V -130 H ${w * 0.2} Z`} />
  </g>
);

// Lư đồng ba chân, hai tay quai
export const LuDong: React.FC<{r?: number}> = ({r = 60}) => (
  <g>
    <K d={`M ${-r * 0.7} ${-r * 0.5} L ${-r * 0.9} 0 L ${-r * 0.6} 0 L ${-r * 0.4} ${-r * 0.4} Z M ${r * 0.7} ${-r * 0.5} L ${r * 0.9} 0 L ${r * 0.6} 0 L ${r * 0.4} ${-r * 0.4} Z`} f={VANG_CU} net={2} />
    <K d={`M ${-r} ${-r * 1.4} Q ${-r * 1.05} ${-r * 0.55} ${-r * 0.6} ${-r * 0.4} H ${r * 0.6} Q ${r * 1.05} ${-r * 0.55} ${r} ${-r * 1.4} Z`} f={VANG_CU} />
    <Hcn x={-r * 1.1} y={-r * 1.55} w={r * 2.2} h={r * 0.22} r={6} f="#9a7a2c" net={2.5} />
    <Ke d={`M ${-r * 0.6} ${-r * 1.1} H ${r * 0.6}`} w={3} f={M.vang} o={0.7} />
    {[-1, 1].map((b) => <K key={b} d={`M ${b * r} ${-r * 1.3} Q ${b * r * 1.4} ${-r * 1.3} ${b * r * 1.3} ${-r * 0.9}`} f="none" net={5} />)}
  </g>
);

// Chiếu hoa trải sàn: dải dẹt có sọc đỏ, gốc giữa
export const ChieuHoa: React.FC<{w?: number; h?: number}> = ({w = 600, h = 80}) => (
  <g>
    <K d={`M ${-w / 2 + h * 0.3} ${-h} H ${w / 2 - h * 0.3} L ${w / 2} 0 H ${-w / 2} Z`} f={M.giay} />
    <Ke d={`M ${-w / 2 + 30} ${-h * 0.5} H ${w / 2 - 30}`} w={5} f={M.do} o={0.8} />
    <Ke d={`M ${-w / 2 + 50} ${-h * 0.82} H ${w / 2 - 50} M ${-w / 2 + 20} ${-h * 0.16} H ${w / 2 - 20}`} w={3} f={M.xanh} o={0.8} />
  </g>
);

// ---------------------------------------------------------------- ký túc xá, văn phòng
// Giường tầng sắt nhìn chính diện: w rộng, h cao (tầng trên). Chăn gối hai tầng.
export const GiuongTang: React.FC<{w?: number; h?: number; chan?: [string, string]}> = ({w = 400, h = 520, chan = ['#7a8a96', '#8c6b6b']}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 8) - 7} y={-h} w={14} h={h} f={M.kimToi} net={2.5} />)}
    {[0, 1].map((t) => {
      const y = t === 0 ? -130 : -h + 150;
      return (
        <g key={t}>
          <Hcn x={-w / 2} y={y} w={w} h={14} f={M.kim} net={2.5} />
          <Hcn x={-w / 2 + 12} y={y - 28} w={w - 24} h={28} r={6} f={t ? '#d8d0b8' : '#c9d0cc'} />
          <Hcn x={-w / 2 + 24} y={y - 52} w={110} h={26} r={12} f={M.giay} />
          <K d={`M ${-w / 2 + 150} ${y - 28} Q ${-w / 2 + 170} ${y - 50} ${-w / 2 + 210} ${y - 44} L ${w / 2 - 14} ${y - 30} L ${w / 2 - 14} ${y - 2} L ${-w / 2 + 150} ${y - 2} Z`} f={chan[t]} />
          <Ke d={`M ${-w / 2 + 6} ${y - 90} H ${w / 2 - 6}`} w={4} f={M.kimToi} o={t ? 1 : 0} />
        </g>
      );
    })}
    <Hcn x={-w / 2} y={-h} w={w} h={10} f={M.kim} net={2.5} />
    <Ke d={`M ${-w / 2 + 8} ${-h} v 50 M ${w / 2 - 8} ${-h} v 50`} w={4} f={M.kimToi} o={1} />
    {Array.from({length: 5}, (_, i) => <Ke key={i} d={`M ${w / 2 - 60} ${-h + 180 + i * 58} h 52`} w={5} f={M.kimToi} o={1} />)}
    <Ke d={`M ${w / 2 - 60} ${-h + 150} V -10`} w={6} f={M.kimToi} o={1} />
  </g>
);

// Tủ sắt cá nhân (locker): cot cánh, lỗ thoát khí, khóa
export const TuLocker: React.FC<{w?: number; h?: number; cot?: number}> = ({w = 280, h = 420, cot = 2}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} f="#7f95a0" />
    {Array.from({length: cot}, (_, i) => {
      const cw = (w - 16) / cot, x = -w / 2 + 8 + i * cw;
      return (
        <g key={i}>
          <Hcn x={x + 3} y={-h + 10} w={cw - 6} h={h - 20} r={3} f="#8aa0ab" net={2.5} />
          {[0, 1, 2].map((k) => <Ke key={k} d={`M ${x + cw * 0.25} ${-h + 34 + k * 10} h ${cw * 0.5}`} w={3} o={0.6} />)}
          <Hcn x={x + cw - 24} y={-h * 0.52} w={9} h={34} r={3} f={M.kimToi} net={2} />
          <Tron cx={x + cw - 20} cy={-h * 0.4} r={5} f={VANG_CU} net={2} />
        </g>
      );
    })}
    <Mang d={`M ${w * 0.2} ${-h} H ${w / 2} V 0 H ${w * 0.2} Z`} />
  </g>
);

// Đồ trên mặt bàn làm việc: màn hình, bàn phím, chuột, cốc. Gốc: giữa mặt bàn. bat: màn hình sáng.
export const DoTrenBan: React.FC<{bat?: boolean}> = ({bat = true}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-14} y={-26} w={28} h={26} f={M.kimToi} net={2} />
      <Hcn x={-40} y={-8} w={80} h={8} r={3} f={M.kimToi} net={2} />
      <Hcn x={-84} y={-140} w={168} h={118} r={8} f="#34373c" />
      <Hcn x={-74} y={-130} w={148} h={96} r={3} f={bat ? '#9fc3d4' : '#1c2224'} net={2} sang={bat} />
      {bat ? <g><rect x={-74} y={-130} width={148} height={96} fill={m.sang('#d8f0f8')} opacity={0.1} /><Ke d="M -56 -112 h 70 M -56 -96 h 100 M -56 -80 h 54" w={4} f="#2e5a70" o={0.5} /></g> : null}
      <Hcn x={-70} y={4} w={140} h={12} r={3} f="#5a5e64" net={2} />
      <Hcn x={96} y={6} w={26} h={10} r={5} f="#5a5e64" net={2} />
      <Hcn x={-126} y={-34} w={22} h={30} r={3} f={M.giay} net={2} />
    </g>
  );
};

// Ghế xoay văn phòng: lưng ghế, mặt ngồi, trụ, chân sao bánh xe. Cao khoảng 300.
export const GheXoay: React.FC<{mau?: string}> = ({mau = '#3d4652'}) => (
  <g>
    <Ke d="M 0 -112 V -36" w={12} f={M.kimToi} o={1} />
    <Ke d="M -56 -12 L 0 -34 L 56 -12" w={9} f={M.kimToi} o={1} />
    {[-58, 58].map((x) => <Tron key={x} cx={x} cy={-8} r={9} f="#2c2c30" net={2} />)}
    <Hcn x={-62} y={-132} w={124} h={26} r={12} f={mau} />
    <Hcn x={-50} y={-310} w={100} h={170} r={22} f={mau} />
    <Ke d="M 0 -140 V -128" w={14} f={M.kimToi} o={1} />
    <Mang d={`M 20 -300 H 48 V -150 H 20 Z`} sang o={0.07} />
  </g>
);

// Vách ngăn bàn làm việc (cubicle): tấm vải, viền trên, vài tờ giấy ghim. Gốc: giữa đáy.
export const VachNgan: React.FC<{w?: number; h?: number; mau?: string}> = ({w = 400, h = 320, mau = '#7f8c95'}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} f={mau} />
    <Hcn x={-w / 2} y={-h} w={w} h={16} f={M.kimToi} net={2.5} />
    <Hcn x={-w / 2 + 40} y={-h + 60} w={64} h={84} f={M.giay} net={2} /><Ke d={`M ${-w / 2 + 52} ${-h + 84} h 40 M ${-w / 2 + 52} ${-h + 104} h 30`} w={3} o={0.4} />
    <Hcn x={-w / 2 + 130} y={-h + 80} w={90} h={60} f="#e8d78a" net={2} />
    <Hcn x={w / 2 - 120} y={-h + 56} w={70} h={96} f={M.giay} net={2} />
    <Tron cx={-w / 2 + 72} cy={-h + 60} r={4} f={M.do} net={1.5} khongVien />
    <Mang d={`M ${w * 0.2} ${-h} H ${w / 2} V 0 H ${w * 0.2} Z`} />
  </g>
);

// Đồng hồ treo tường tròn: gốc ở tâm, kim chỉ giờ cố định
export const DongHoTuong: React.FC<{r?: number; gio?: number}> = ({r = 46, gio = 0}) => (
  <g>
    <Tron cx={0} cy={0} r={r} f={M.giay} net={4} />
    {Array.from({length: 12}, (_, i) => <Ke key={i} d={`M ${Math.sin(i * Math.PI / 6) * r * 0.82} ${-Math.cos(i * Math.PI / 6) * r * 0.82} L ${Math.sin(i * Math.PI / 6) * r * 0.92} ${-Math.cos(i * Math.PI / 6) * r * 0.92}`} w={3} o={0.7} />)}
    <Ke d={`M 0 0 L ${Math.sin((gio + 3) * Math.PI / 6) * r * 0.5} ${-Math.cos((gio + 3) * Math.PI / 6) * r * 0.5}`} w={5} o={0.9} />
    <Ke d={`M 0 0 L ${Math.sin((gio + 8) * Math.PI / 30) * r * 0.75} ${-Math.cos((gio + 8) * Math.PI / 30) * r * 0.75}`} w={3} o={0.9} />
  </g>
);

// Chậu cây cảnh lá to
export const CayCanh: React.FC<{h?: number}> = ({h = 220}) => (
  <g>
    <K d={`M -34 ${-h * 0.3} H 34 L 26 0 H -26 Z`} f="#8a5a44" />
    {[[-0.9, 0.62, -34], [0, 1, 0], [0.9, 0.7, 30], [-0.4, 0.82, -14], [0.45, 0.88, 16]].map(([dx, k, rot], i) => (
      <g key={i} transform={`translate(${dx * 28} ${-h * 0.3}) rotate(${rot})`}>
        <K d={`M 0 0 Q -34 ${-h * k * 0.5} 0 ${-h * k * 0.9} Q 34 ${-h * k * 0.5} 0 0 Z`} f={i % 2 ? M.cay : M.cayToi} net={2.5} />
        <Ke d={`M 0 -8 V ${-h * k * 0.8}`} w={2} o={0.35} />
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------- tiệm cầm đồ
// Tủ kính bày đồ cầm: khung gỗ, kính mờ, đồng hồ, trang sức, máy ảnh, radio theo từng tầng
export const TuKinh: React.FC<{w?: number; h?: number; tang?: number}> = ({w = 380, h = 480, tang = 3}) => {
  return (
    <g>
      <Hcn x={-w / 2} y={-h} w={w} h={h} f={M.goToi} />
      <Hcn x={-w / 2 + 12} y={-h + 12} w={w - 24} h={h - 36} f="#2c2a28" net={2} />
      {Array.from({length: tang}, (_, i) => {
        const yb = -h + 12 + (i + 1) * ((h - 36) / tang);
        const kieu = i % 3;
        return (
          <g key={i}>
            {kieu === 0 ? [0, 1, 2, 3].map((k) => <g key={k}><Tron cx={-w / 2 + 52 + k * 74} cy={yb - 36} r={20} f={k % 2 ? M.vang : '#cfd2d4'} net={2} /><Tron cx={-w / 2 + 52 + k * 74} cy={yb - 36} r={13} f={M.giay} net={1.5} /><Ke d={`M ${-w / 2 + 52 + k * 74} ${yb - 36} v -8 M ${-w / 2 + 52 + k * 74} ${yb - 36} h 7`} w={2.5} o={0.8} /></g>) : null}
            {kieu === 1 ? <g>
              <Hcn x={-w / 2 + 28} y={yb - 62} w={96} h={56} r={6} f="#3c3f44" net={2.5} /><Tron cx={-w / 2 + 76} cy={yb - 34} r={20} f="#262a2e" net={2.5} /><Tron cx={-w / 2 + 76} cy={yb - 34} r={9} f="#5a7a92" net={2} />
              <Hcn x={-w / 2 + 150} y={yb - 70} w={110} h={64} r={8} f="#7a5a3a" net={2.5} /><Tron cx={-w / 2 + 180} cy={yb - 38} r={18} f="#c9b18a" net={2} /><Ke d={`M ${-w / 2 + 220} ${yb - 52} h 26 M ${-w / 2 + 220} ${yb - 38} h 26`} w={3} o={0.5} />
            </g> : null}
            {kieu === 2 ? [0, 1, 2].map((k) => <K key={k} d={`M ${-w / 2 + 50 + k * 96} ${yb - 8} V ${yb - 56} Q ${-w / 2 + 70 + k * 96} ${yb - 30} ${-w / 2 + 90 + k * 96} ${yb - 56} V ${yb - 8} Z`} f={k % 2 ? '#7a2f2f' : '#2e4a5a'} net={2} />) : null}
            <Hcn x={-w / 2 + 12} y={yb - 4} w={w - 24} h={8} f={M.go} net={2} />
          </g>
        );
      })}
      <Hcn x={-w / 2 + 12} y={-h + 12} w={w - 24} h={h - 36} f="#cfe6ee" khongVien o={0.16} />
      <path d={`M ${-w * 0.3} ${-h + 12} L ${-w * 0.08} ${-h + 12} L ${-w * 0.36} ${-h * 0.36} L ${-w / 2 + 12} ${-h * 0.36} L ${-w / 2 + 12} ${-h * 0.2} Z`} fill="#fff" opacity={0.1} />
      <Hcn x={-w / 2 - 6} y={-14} w={w + 12} h={14} f={M.go} />
      <Ke d={`M 0 ${-h + 12} V -24`} w={4} f={M.goToi} o={1} />
    </g>
  );
};

// Két sắt: thân xanh rêu, cửa vòng, tay vặn chữ thập, bàn xoay số, bốn chân
export const KetSat: React.FC<{w?: number; h?: number}> = ({w = 250, h = 320}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 24) - 14} y={-14} w={28} h={14} f={M.kimToi} net={2} />)}
    <Hcn x={-w / 2} y={-h} w={w} h={h - 14} r={6} f="#4d5a52" />
    <Hcn x={-w / 2 + 16} y={-h + 16} w={w - 32} h={h - 46} r={4} f="#5a6a60" net={2.5} />
    <Tron cx={0} cy={-h * 0.55} r={w * 0.22} f="#3f4a44" net={3} />
    <Tron cx={0} cy={-h * 0.55} r={w * 0.14} f={M.kim} net={2.5} />
    <Ke d={`M 0 ${-h * 0.55 - w * 0.18} V ${-h * 0.55 + w * 0.18} M ${-w * 0.18} ${-h * 0.55} H ${w * 0.18}`} w={7} f={M.kimToi} o={1} />
    <Tron cx={0} cy={-h * 0.55} r={6} f={VANG_CU} net={2} />
    <Tron cx={w * 0.28} cy={-h + 56} r={14} f={M.kim} net={2.5} /><Ke d={`M ${w * 0.28} ${-h + 56} l 8 -6`} w={3} o={0.8} />
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 6) - 6} y={-h + 34} w={12} h={30} f={M.kimToi} net={2} />)}
    <Hcn x={-w / 2 + 16} y={-h + 16} w={20} h={h - 46} f="#fff" khongVien o={0.07} />
  </g>
);

// Lưới sắt chắn trên quầy: song đứng, thanh ngang, ô trao đổi
export const LuoiSat: React.FC<{w?: number; h?: number}> = ({w = 520, h = 280}) => (
  <g>
    {Array.from({length: Math.floor(w / 32)}, (_, i) => <Ke key={i} d={`M ${-w / 2 + 16 + i * 32} ${-h} V 0`} w={6} f={M.kimToi} o={1} />)}
    <Hcn x={-w / 2 - 8} y={-h - 10} w={w + 16} h={18} r={3} f={M.kimToi} net={2.5} />
    <Hcn x={-w / 2 - 8} y={-h * 0.46} w={w + 16} h={12} r={3} f={M.kimToi} net={2} />
    <Hcn x={-w * 0.14} y={-h * 0.46} w={w * 0.28} h={h * 0.2} r={4} f="#1d1a1a" net={2.5} />
  </g>
);

// Đàn guitar cũ: thân tám, cần đàn, lỗ thùng. Gốc: giữa đáy thân; đặt xoay trong Dat.
export const DanGuitar: React.FC<{h?: number}> = ({h = 280}) => (
  <g>
    <Hcn x={-8} y={-h} w={16} h={h * 0.62} f={M.goToi} net={2.5} />
    <Hcn x={-12} y={-h - 30} w={24} h={34} r={4} f={M.go} net={2.5} />
    <Tron cx={0} cy={-h * 0.3} r={h * 0.16} ry={h * 0.2} f={M.goSang} />
    <Tron cx={0} cy={-h * 0.08} r={h * 0.2} ry={h * 0.17} f={M.goSang} />
    <Tron cx={0} cy={-h * 0.2} r={h * 0.07} f="#2a1f1a" net={2.5} />
    <Ke d={`M 0 ${-h} V ${-h * 0.05}`} w={2} f={M.kimToi} o={0.8} />
    <Hcn x={-14} y={-h * 0.05} w={28} h={8} r={2} f={M.goToi} net={2} />
  </g>
);

// Radio đài cũ: hộp gỗ, núm vặn, mặt loa
export const RadioCu: React.FC<{w?: number}> = ({w = 150}) => (
  <g>
    <Hcn x={-w / 2} y={-w * 0.62} w={w} h={w * 0.62} r={8} f={M.go} />
    <Hcn x={-w / 2 + 12} y={-w * 0.62 + 12} w={w * 0.5} h={w * 0.62 - 24} r={4} f="#3a2c24" net={2} />
    {[0.3, 0.5, 0.7].map((t) => <Ke key={t} d={`M ${-w / 2 + 20} ${-w * 0.62 + w * 0.62 * t} h ${w * 0.5 - 16}`} w={2} o={0.5} />)}
    <Tron cx={w * 0.22} cy={-w * 0.4} r={w * 0.08} f={M.kim} net={2} /><Tron cx={w * 0.22} cy={-w * 0.2} r={w * 0.08} f={M.kim} net={2} />
    <Ke d={`M ${-w * 0.2} ${-w * 0.62} L ${-w * 0.3} ${-w * 1.05}`} w={3} f={M.kimToi} o={1} />
  </g>
);

// ---------------------------------------------------------------- tiệm thuốc bắc
// Tủ trăm ngăn kéo: cot × hang ngăn, mỗi ngăn có nhãn và núm; vài ngăn kéo hé.
export const TuThuoc: React.FC<{cot?: number; hang?: number; o?: number; c?: number}> = ({cot = 12, hang = 7, o = 76, c = 68}) => {
  const w = cot * o + 28, h = hang * c + 28, x0 = -w / 2;
  return (
    <g>
      <Hcn x={x0} y={-h} w={w} h={h} f={M.goToi} />
      {Array.from({length: hang}, (_, j) => Array.from({length: cot}, (_, i) => {
        const x = x0 + 14 + i * o, y = -h + 14 + j * c, he = (i * 5 + j * 3) % 17 === 0;
        return (
          <g key={`${i}-${j}`}>
            <Hcn x={x + 2} y={y + 2 + (he ? 10 : 0)} w={o - 4} h={c - 4} r={3} f={(i + j) % 2 ? M.go : M.goSang} net={2} />
            <Hcn x={x + o / 2 - 14} y={y + 8 + (he ? 10 : 0)} w={28} h={14} r={2} f={M.giay} net={1.5} />
            <Ke d={`M ${x + o / 2 - 8} ${y + 15 + (he ? 10 : 0)} h 16`} w={2} o={0.5} />
            <Tron cx={x + o / 2} cy={y + c - 20 + (he ? 10 : 0)} r={4.5} f={VANG_CU} net={1.5} />
          </g>
        );
      }))}
      <Mang d={`M ${w * 0.3} ${-h} H ${w / 2} V 0 H ${w * 0.3} Z`} o={0.1} />
      <Hcn x={x0 - 8} y={-h - 12} w={w + 16} h={18} f={M.go} />
    </g>
  );
};

// Cân tiểu ly: đế gỗ, cột, đòn cân có hai đĩa. Đặt trên quầy.
export const CanTieuLy: React.FC = () => (
  <g>
    <Hcn x={-40} y={-10} w={80} h={10} r={3} f={M.goToi} net={2} />
    <Ke d="M 0 -10 V -150" w={8} f={M.kimToi} o={1} />
    <Ke d="M -90 -146 Q 0 -160 90 -146" w={5} f={M.kimToi} o={1} />
    {[-1, 1].map((b) => <g key={b}><Ke d={`M ${b * 90} -146 L ${b * 70} -74 M ${b * 90} -146 L ${b * 110} -74`} w={2.5} o={0.8} /><K d={`M ${b * 90 - 34} -74 Q ${b * 90} -56 ${b * 90 + 34} -74 Z`} f={M.vang} net={2.5} /></g>)}
    <Tron cx={-90} cy={-80} r={7} ry={5} f={M.kimToi} net={2} />
    <Tron cx={0} cy={-154} r={8} f={VANG_CU} net={2} />
  </g>
);

// Lọ thuốc nắp tròn, có nhãn giấy
export const LoThuoc: React.FC<{r?: number; mau?: string}> = ({r = 50, mau = '#b79a6a'}) => (
  <g>
    <K d={`M ${-r * 0.55} ${-r * 2.1} V ${-r * 1.8} Q ${-r} ${-r * 1.5} ${-r} ${-r * 0.8} Q ${-r} 0 ${-r * 0.7} 0 H ${r * 0.7} Q ${r} 0 ${r} ${-r * 0.8} Q ${r} ${-r * 1.5} ${r * 0.55} ${-r * 1.8} V ${-r * 2.1} Z`} f={mau} />
    <Hcn x={-r * 0.7} y={-r * 2.35} w={r * 1.4} h={r * 0.32} r={6} f={M.goToi} net={2.5} />
    <Hcn x={-r * 0.45} y={-r * 1.2} w={r * 0.9} h={r * 0.7} f={M.giay} net={2} />
    <Ke d={`M ${-r * 0.28} ${-r * 0.98} h ${r * 0.56} M ${-r * 0.28} ${-r * 0.78} h ${r * 0.4}`} w={2.5} f={M.do} o={0.8} />
    <Mang d={`M ${r * 0.4} ${-r * 1.7} H ${r} V 0 H ${r * 0.4} Z`} />
  </g>
);

// Bó thuốc buộc dây treo xà: gốc ở điểm buộc trên xà, rủ xuống
export const BoThuocTreo: React.FC<{dai?: number}> = ({dai = 150}) => (
  <g>
    <Ke d={`M 0 0 V ${dai * 0.3}`} w={3} o={0.9} />
    <K d={`M -8 ${dai * 0.3} Q -40 ${dai * 0.7} -26 ${dai} L 0 ${dai * 0.92} L 26 ${dai} Q 40 ${dai * 0.7} 8 ${dai * 0.3} Z`} f="#8a7a48" net={2.5} />
    <Ke d={`M -14 ${dai * 0.45} Q 0 ${dai * 0.5} 14 ${dai * 0.45}`} w={4} f={M.goToi} o={0.9} />
    <Ke d={`M -10 ${dai * 0.55} L -20 ${dai * 0.92} M 4 ${dai * 0.55} L 2 ${dai * 0.92} M 12 ${dai * 0.55} L 18 ${dai * 0.9}`} w={2} o={0.4} />
  </g>
);

// ---------------------------------------------------------------- nhà nghỉ, khách sạn
// Cửa phòng nhà nghỉ: gỗ sẫm, hai ô nổi, biển số vàng, tay nắm, khe sáng chân cửa (sang)
export const CuaPhong: React.FC<{w?: number; h?: number; so?: string; sang?: boolean}> = ({w = 190, h = 440, so = '201', sang = false}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-w / 2 - 16} y={-h - 16} w={w + 32} h={h + 16} f={M.goToi} />
      <Hcn x={-w / 2} y={-h} w={w} h={h} f="#7a4f36" />
      <Hcn x={-w / 2 + 18} y={-h + 24} w={w - 36} h={h * 0.4} f="#6a4430" net={2.5} />
      <Hcn x={-w / 2 + 18} y={-h * 0.5} w={w - 36} h={h * 0.42} f="#6a4430" net={2.5} />
      <Hcn x={-26} y={-h + 36} w={52} h={30} r={3} f={VANG_CU} net={2.5} />
      <text x={0} y={-h + 58} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={22} fill={m(M.goToi)}>{so}</text>
      <Tron cx={w / 2 - 24} cy={-h * 0.46} r={8} f={VANG_CU} net={2.5} />
      <Tron cx={0} cy={-h * 0.8} r={5} f={M.kimToi} net={2} />
      <Hcn x={-w / 2} y={-6} w={w} h={6} f={sang ? '#ffd9a0' : '#1d1a1a'} khongVien sang={sang} o={sang ? 0.8 : 0.4} />
    </g>
  );
};

// Đèn tường đỏ mờ: đế, chụp thủy tinh đỏ phát sáng
export const DenDo: React.FC<{bat?: boolean}> = ({bat = true}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-14} y={-14} w={28} h={14} r={3} f={M.kimToi} net={2} />
      <path d="M -22 -14 Q -26 -62 0 -66 Q 26 -62 22 -14 Z" fill={bat ? m.sang('#e8402e') : m('#a88a84')} stroke={m.vien} strokeWidth={3} strokeLinejoin="round" />
      <ellipse cx={0} cy={-34} rx={9} ry={14} fill={bat ? m.sang('#ff9a78') : m('#c8b0a8')} opacity={0.7} />
    </g>
  );
};

// Giường đôi khách sạn: đầu giường bọc nệm, chăn trắng, bốn gối, khăn trải đuôi giường
export const GiuongDoi: React.FC<{w?: number}> = ({w = 640}) => (
  <g>
    <Hcn x={-w / 2} y={-330} w={w} h={250} r={14} f="#6b4a3a" />
    {[-1, 0, 1].map((i) => <Hcn key={i} x={i * (w / 3) - w / 6 + 6} y={-310} w={w / 3 - 12} h={200} r={10} f="#7a5646" net={2.5} />)}
    <Hcn x={-w / 2 - 6} y={-190} w={w + 12} h={40} r={8} f={M.goToi} />
    <Hcn x={-w / 2 + 6} y={-170} w={w - 12} h={150} r={12} f="#e9e5d8" />
    {[-1, 1].map((b) => <g key={b}><Hcn x={b * (w * 0.27) - w * 0.2} y={-216} w={w * 0.4} h={56} r={22} f="#f3f0e6" /><Hcn x={b * (w * 0.27) - w * 0.15} y={-244} w={w * 0.3} h={44} r={20} f="#e0dcce" /></g>)}
    <K d={`M ${-w / 2 + 6} -130 Q 0 -150 ${w / 2 - 6} -130 V -50 H ${-w / 2 + 6} Z`} f="#ddd8c8" />
    <Hcn x={-w / 2 + 6} y={-86} w={w - 12} h={36} f="#8a2f36" />
    <Ke d={`M ${-w * 0.1} -130 V -50`} w={3} o={0.3} />
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 20) - 12} y={-30} w={24} h={30} f={M.goToi} />)}
    <Mang d={`M ${w * 0.22} -170 H ${w / 2 - 6} V -50 H ${w * 0.22} Z`} />
  </g>
);

// Rèm dày buông kín: nếp dọc, thanh treo ở trên. Gốc: giữa đáy; w rộng, h cao.
export const Rem: React.FC<{w?: number; h?: number; mau?: string}> = ({w = 360, h = 640, mau = '#6a2f38'}) => {
  const n = Math.max(3, Math.round(w / 90));
  return (
    <g>
      <Hcn x={-w / 2} y={-h} w={w} h={h} f={mau} />
      {Array.from({length: n - 1}, (_, i) => {
        const x = -w / 2 + ((i + 1) * w) / n;
        return <g key={i}><Ke d={`M ${x} ${-h + 20} Q ${x + 8} ${-h / 2} ${x} -4`} w={4} o={0.4} /><Mang d={`M ${x} ${-h + 20} H ${x + w / n / 2} V -4 H ${x} Z`} o={0.07} /></g>;
      })}
      <K d={`M ${-w / 2} -2 Q ${-w * 0.32} 10 ${-w * 0.16} -2 Q 0 10 ${w * 0.16} -2 Q ${w * 0.32} 10 ${w / 2} -2 V -14 H ${-w / 2} Z`} f={mau} />
      <Hcn x={-w / 2 - 20} y={-h - 18} w={w + 40} h={12} r={5} f={VANG_CU} net={2.5} />
      <Tron cx={-w / 2 - 20} cy={-h - 12} r={9} f={VANG_CU} net={2.5} /><Tron cx={w / 2 + 20} cy={-h - 12} r={9} f={VANG_CU} net={2.5} />
    </g>
  );
};

// Tủ đầu giường nhỏ có ngăn kéo; đèn ngủ có chụp vải
export const TuDauGiuong: React.FC<{w?: number; h?: number}> = ({w = 150, h = 160}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h - 16} f={M.go} />
    <Hcn x={-w / 2 + 12} y={-h + 14} w={w - 24} h={(h - 60) / 2} r={3} f={M.goSang} net={2.5} />
    <Hcn x={-w / 2 + 12} y={-h + 22 + (h - 60) / 2} w={w - 24} h={(h - 60) / 2} r={3} f={M.goSang} net={2.5} />
    <Tron cx={0} cy={-h + 14 + (h - 60) / 4} r={4.5} f={VANG_CU} net={1.5} /><Tron cx={0} cy={-h + 22 + (h - 60) * 0.75} r={4.5} f={VANG_CU} net={1.5} />
    <Hcn x={-w / 2 + 6} y={-16} w={14} h={16} f={M.goToi} /><Hcn x={w / 2 - 20} y={-16} w={14} h={16} f={M.goToi} />
    <Hcn x={-w / 2 - 6} y={-h - 10} w={w + 12} h={14} r={3} f={M.goToi} />
  </g>
);
export const DenNgu: React.FC<{bat?: boolean}> = ({bat = true}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-22} y={-10} w={44} h={10} r={4} f={M.kimToi} net={2} />
      <Hcn x={-5} y={-60} w={10} h={52} f={M.kim} net={2} />
      <path d="M -34 -60 L -22 -108 H 22 L 34 -60 Z" fill={bat ? m.sang('#f4dca0') : m('#d8cfb0')} stroke={m.vien} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};

// ---------------------------------------------------------------- quán cà phê
// Bàn gỗ nhỏ có cốc và chậu hoa; ghế gỗ lưng thấp
export const BanCafe: React.FC<{w?: number; cao?: number}> = ({w = 200, cao = 170}) => (
  <g>
    <Ke d={`M ${-w / 2 + 30} ${-cao + 16} L ${-w / 2 + 14} 0 M ${w / 2 - 30} ${-cao + 16} L ${w / 2 - 14} 0`} w={10} f={M.goToi} o={1} />
    <Ke d={`M ${-w / 2 + 24} ${-cao * 0.4} H ${w / 2 - 24}`} w={5} f={M.goToi} o={0.9} />
    <Hcn x={-w / 2} y={-cao} w={w} h={18} r={5} f={M.goSang} />
    <Hcn x={-w / 2 + 40} y={-cao - 24} w={26} h={24} r={4} f={M.giay} net={2} /><Ke d={`M ${-w / 2 + 66} ${-cao - 18} q 12 0 8 12`} w={3} f={M.giay} o={1} />
    <Hcn x={w / 2 - 70} y={-cao - 34} w={16} h={34} r={5} f="#6a8a78" net={2} /><Ke d={`M ${w / 2 - 62} ${-cao - 34} q -10 -26 -22 -30 M ${w / 2 - 62} ${-cao - 34} q 12 -22 20 -26`} w={3} f={M.cay} o={1} />
    <Mang d={`M ${w * 0.2} ${-cao} H ${w / 2} V ${-cao + 18} H ${w * 0.2} Z`} />
  </g>
);
export const GheGo: React.FC = () => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * 32 - 5} y={-90} w={10} h={90} f={M.goToi} />)}
    <Hcn x={-44} y={-104} w={88} h={16} r={4} f={M.go} />
    {[-1, 1].map((b) => <Hcn key={b} x={b * 36 - 5} y={-200} w={10} h={100} f={M.goToi} />)}
    <Hcn x={-44} y={-204} w={88} h={22} r={4} f={M.go} />
    <Hcn x={-40} y={-150} w={80} h={10} r={3} f={M.goToi} net={2} />
  </g>
);
// Máy pha cà phê: thân inox, vòi pha, khay, đồng hồ áp suất. Đặt trên quầy.
export const MayPhaCaPhe: React.FC<{w?: number}> = ({w = 220}) => (
  <g>
    <Hcn x={-w / 2} y={-130} w={w} h={118} r={10} f="#8a8e94" />
    <Hcn x={-w / 2 + 10} y={-120} w={w - 20} h={34} r={6} f="#a9adb3" net={2} />
    <Tron cx={w * 0.28} cy={-104} r={13} f={M.giay} net={2.5} /><Ke d={`M ${w * 0.28} -104 l 7 -6`} w={3} o={0.9} />
    {[-0.24, 0.1].map((t) => <g key={t}><Hcn x={w * t - 16} y={-82} w={32} h={14} r={3} f={M.kimToi} net={2} /><Hcn x={w * t - 26} y={-66} w={52} h={9} r={4} f={XAM_KHO.than} net={2} /><Hcn x={w * t - 4} y={-58} w={8} h={20} f={XAM_KHO.than} net={1.5} /></g>)}
    <Hcn x={-w / 2 + 14} y={-26} w={w - 28} h={14} r={2} f={M.kimToi} net={2} />
    <Hcn x={-w * 0.2} y={-44} w={22} h={18} r={3} f={M.giay} net={2} /><Hcn x={w * 0.05} y={-44} w={22} h={18} r={3} f={M.giay} net={2} />
    <Mang d={`M ${w * 0.22} -130 H ${w / 2} V -12 H ${w * 0.22} Z`} />
  </g>
);
// Kệ ly treo tường: ba tầng ván, ly và chai theo seed
export const KeLy: React.FC<{w?: number; h?: number; tang?: number}> = ({w = 420, h = 340, tang = 3}) => (
  <g>
    {Array.from({length: tang}, (_, i) => {
      const y = -h + (i + 1) * (h / tang);
      const n = Math.floor((w - 40) / 54);
      return (
        <g key={i}>
          {Array.from({length: n}, (_, k) => {
            const kind = (i * 3 + k) % 4, x = -w / 2 + 40 + k * 54;
            return kind === 0
              ? <Hcn key={k} x={x - 14} y={y - 52} w={28} h={52} r={5} f="#d9d0b4" net={2} />
              : kind === 1
                ? <K key={k} d={`M ${x - 12} ${y} L ${x - 15} ${y - 36} H ${x + 15} L ${x + 12} ${y} Z`} f={M.giay} net={2} />
                : kind === 2
                  ? <g key={k}><Hcn x={x - 13} y={y - 70} w={26} h={70} r={6} f="#3c5a48" net={2} /><Hcn x={x - 5} y={y - 90} w={10} h={22} f="#3c5a48" net={2} /></g>
                  : <Hcn key={k} x={x - 16} y={y - 44} w={32} h={44} r={4} f="#8a5a3c" net={2} />;
          })}
          <Hcn x={-w / 2} y={y} w={w} h={14} f={M.go} />
        </g>
      );
    })}
    <Hcn x={-w / 2 - 4} y={-h} w={8} h={h + 14} f={M.goToi} /><Hcn x={w / 2 - 4} y={-h} w={8} h={h + 14} f={M.goToi} />
  </g>
);
// Đèn thả mái chụp tròn: gốc ở trần
export const DenTha: React.FC<{dai?: number; r?: number; mau?: string; bat?: boolean}> = ({dai = 200, r = 40, mau = '#2c2724', bat = true}) => {
  const m = useMau();
  return (
    <g>
      <Ke d={`M 0 0 V ${dai}`} w={3} o={0.9} />
      <K d={`M ${-r} ${dai + r * 0.8} Q ${-r} ${dai} 0 ${dai - 6} Q ${r} ${dai} ${r} ${dai + r * 0.8} Z`} f={mau} />
      <ellipse cx={0} cy={dai + r * 0.82} rx={r * 0.7} ry={r * 0.16} fill={bat ? m.sang(AM) : m('#ddd')} />
    </g>
  );
};

// ---------------------------------------------------------------- lớp mẫu giáo
// Ghế nhỏ cho trẻ: ngồi thấp ~70
export const GheNho: React.FC<{mau?: string}> = ({mau = M.vang}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * 22 - 4} y={-62} w={8} h={62} f={M.kimToi} net={2} />)}
    <Hcn x={-32} y={-76} w={64} h={16} r={5} f={mau} net={2.5} />
    <Hcn x={-30} y={-132} w={10} h={60} f={M.kimToi} net={2} /><Hcn x={-32} y={-136} w={64} h={36} r={8} f={mau} net={2.5} />
  </g>
);
export const BanNho: React.FC<{w?: number; mau?: string}> = ({w = 220, mau = '#7ea6c4'}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 22) - 5} y={-86} w={10} h={86} f={M.kimToi} net={2} />)}
    <Hcn x={-w / 2} y={-104} w={w} h={20} r={6} f={mau} />
    <Mang d={`M ${w * 0.2} -104 H ${w / 2} V -84 H ${w * 0.2} Z`} />
  </g>
);
// Khối chữ cái xếp chồng
export const KhoiChu: React.FC<{hang?: string[]; kich?: number}> = ({hang = ['AB', 'C'], kich = 52}) => {
  const m = useMau();
  const mau = [M.do, M.vang, M.xanh, '#4a7aa8'];
  return (
    <g>
      {hang.map((s, j) => s.split('').map((ch, i) => {
        const x = -(s.length * kich) / 2 + i * kich, y = -(j + 1) * kich;
        return (
          <g key={`${i}-${j}`}>
            <Hcn x={x} y={y} w={kich} h={kich} r={4} f={mau[(i + j * 2) % mau.length]} net={2.5} />
            <text x={x + kich / 2} y={y + kich * 0.72} textAnchor="middle" fontFamily={CHU} fontWeight={800} fontSize={kich * 0.6} fill={m(M.giay)}>{ch}</text>
          </g>
        );
      }))}
    </g>
  );
};
// Gấu bông: một mắt chỉ còn chỉ khâu chữ thập
export const GauBong: React.FC<{mau?: string}> = ({mau = '#b78a5c'}) => (
  <g>
    <Tron cx={0} cy={-34} r={36} ry={34} f={mau} />
    <Tron cx={-42} cy={-40} r={12} f={mau} net={2.5} /><Tron cx={42} cy={-40} r={12} f={mau} net={2.5} />
    <Tron cx={0} cy={-100} r={32} f={mau} />
    <Tron cx={-26} cy={-124} r={12} f={mau} /><Tron cx={26} cy={-124} r={12} f={mau} />
    <Tron cx={0} cy={-90} r={13} ry={10} f="#d9bd94" net={2} />
    <Tron cx={0} cy={-94} r={4} f="#2a1f1a" khongVien />
    <Tron cx={-13} cy={-106} r={4} f="#1f1b1a" khongVien />
    <Ke d="M 8 -112 l 10 10 M 18 -112 l -10 10" w={3} f="#1f1b1a" o={1} />
    <Hcn x={-14} y={-6} w={28} h={6} f={mau} khongVien />
  </g>
);
// Ngựa gỗ bập bênh
export const NguaBapBenh: React.FC = () => (
  <g>
    <K d="M -90 -12 Q 0 22 90 -12" f="none" net={11} />
    <Ke d="M -90 -12 Q 0 22 90 -12" w={7} f={M.goSang} o={1} />
    <Ke d="M -50 -8 L -44 -70 M 50 -8 L 44 -70" w={9} f={M.goToi} o={1} />
    <K d="M -66 -70 Q -70 -120 -30 -126 L 30 -126 Q 70 -126 74 -100 L 96 -170 Q 112 -196 130 -170 L 136 -140 Q 124 -128 108 -128 L 92 -90 Q 76 -64 66 -70 Z" f={M.go} />
    <Tron cx={116} cy={-166} r={4} f="#1f1b1a" khongVien />
    <K d="M 94 -176 L 100 -200 L 112 -180 Z" f={M.goToi} net={2} />
    <K d="M 88 -170 Q 66 -140 74 -110" f="none" net={5} />
    <Ke d="M 88 -170 Q 66 -140 74 -110" w={4} f={M.do} o={1} />
  </g>
);
// Kệ đồ chơi thấp nhiều ô: ô có bóng, xe, khối gỗ. Rộng w, cao h.
export const KeDoChoi: React.FC<{w?: number; h?: number}> = ({w = 380, h = 270}) => {
  const hang = 2, cot = 3, ow = (w - 20) / cot, oh = (h - 20) / hang;
  const mau = [M.do, M.vang, M.xanh, '#4a7aa8'];
  return (
    <g>
      <Hcn x={-w / 2} y={-h} w={w} h={h} f={M.goSang} />
      {Array.from({length: hang}, (_, j) => Array.from({length: cot}, (_, i) => {
        const x = -w / 2 + 10 + i * ow, y = -h + 10 + j * oh, k = (i + j * 3) % 4;
        return (
          <g key={`${i}-${j}`}>
            <Hcn x={x} y={y} w={ow} h={oh} f={M.goToi} net={2} />
            {k === 0 ? <g><Tron cx={x + ow * 0.3} cy={y + oh - 30} r={26} f={mau[0]} net={2} /><Tron cx={x + ow * 0.7} cy={y + oh - 22} r={18} f={mau[1]} net={2} /></g> : null}
            {k === 1 ? <g><Hcn x={x + 20} y={y + oh - 44} w={ow - 40} h={28} r={8} f={mau[2]} net={2} /><Tron cx={x + 40} cy={y + oh - 14} r={11} f="#2c2c30" net={2} /><Tron cx={x + ow - 40} cy={y + oh - 14} r={11} f="#2c2c30" net={2} /></g> : null}
            {k === 2 ? <g><Hcn x={x + 20} y={y + oh - 40} w={40} h={40} f={mau[1]} net={2} /><Hcn x={x + 62} y={y + oh - 40} w={40} h={40} f={mau[3]} net={2} /><Hcn x={x + 40} y={y + oh - 80} w={40} h={40} f={mau[0]} net={2} /></g> : null}
            {k === 3 ? <g><K d={`M ${x + 24} ${y + oh} L ${x + ow / 2} ${y + oh - 76} L ${x + ow - 24} ${y + oh} Z`} f={mau[2]} net={2} /><Tron cx={x + ow / 2} cy={y + oh - 82} r={8} f={mau[1]} net={2} /></g> : null}
          </g>
        );
      }))}
      <Hcn x={-w / 2 - 6} y={-h - 8} w={w + 12} h={12} r={3} f={M.go} />
    </g>
  );
};
// Tranh trẻ con vẽ bằng sáp màu, ghim bằng đinh. kieu: 0 nhà và mặt trời, 1 gia đình người que (có một người cao đen), 2 nét nguệch ngoạc
export const TranhTre: React.FC<{w?: number; h?: number; kieu?: 0 | 1 | 2}> = ({w = 120, h = 150, kieu = 0}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} f={M.giay} net={2} />
    {kieu === 0 ? <g>
      <Tron cx={w * 0.25} cy={-h * 0.8} r={w * 0.1} f={M.vang} net={2} khongVien />
      <Ke d={`M ${-w * 0.3} ${-h * 0.2} V ${-h * 0.45} H ${w * 0.1} V ${-h * 0.2} Z M ${-w * 0.34} ${-h * 0.45} L ${-w * 0.1} ${-h * 0.62} L ${w * 0.14} ${-h * 0.45}`} w={4} f={M.do} o={1} />
      <Ke d={`M ${-w / 2 + 8} ${-h * 0.18} H ${w / 2 - 8}`} w={5} f={M.cay} o={1} />
    </g> : null}
    {kieu === 1 ? <g>
      {[-0.3, -0.06, 0.2].map((t, i) => <g key={i}><Tron cx={w * t} cy={-h * (0.52 - (i === 1 ? 0.02 : 0))} r={w * 0.06} f="none" net={3} /><Ke d={`M ${w * t} ${-h * 0.46} V ${-h * 0.26} M ${w * t - 10} ${-h * 0.4} H ${w * t + 10} M ${w * t} ${-h * 0.26} l -8 20 M ${w * t} ${-h * 0.26} l 8 20`} w={3.5} f={['#d9743a', '#4a7aa8', '#c25a7a'][i]} o={1} /></g>)}
      <Ke d={`M ${w * 0.38} ${-h * 0.86} V ${-h * 0.2} M ${w * 0.38 - 12} ${-h * 0.68} H ${w * 0.38 + 12} M ${w * 0.38} ${-h * 0.2} l -9 18 M ${w * 0.38} ${-h * 0.2} l 9 18`} w={5} f="#1f1b1a" o={1} />
      <Tron cx={w * 0.38} cy={-h * 0.9} r={9} f="#1f1b1a" net={2} khongVien />
    </g> : null}
    {kieu === 2 ? <Ke d={`M ${-w * 0.3} ${-h * 0.7} q 30 -30 40 10 q 20 40 -30 40 q -40 -10 0 -50 q 60 -20 70 30 q 6 40 -40 50`} w={4} f={M.do} o={0.9} /> : null}
    <Tron cx={0} cy={-h + 8} r={4.5} f={M.do} net={1.5} />
  </g>
);
// Búp bê ngồi, váy ngắn, mắt nhìn thẳng
export const BupBe: React.FC<{mau?: string}> = ({mau = '#b24a62'}) => (
  <g>
    <K d="M -26 -6 L -22 -70 L 22 -70 L 26 -6 Z" f={mau} />
    <Hcn x={-40} y={-4} w={26} h={10} r={5} f="#efe3c2" net={2} /><Hcn x={14} y={-4} w={26} h={10} r={5} f="#efe3c2" net={2} />
    <Hcn x={-44} y={-68} w={88} h={10} r={5} f={mau} net={2} />
    <K d="M -30 -118 Q -42 -80 -30 -62 L 30 -62 Q 42 -80 30 -118 Z" f="#3a2a22" />
    <Tron cx={0} cy={-100} r={26} f="#efd2b4" />
    <Tron cx={-10} cy={-102} r={4.5} f="#1f1b1a" khongVien /><Tron cx={10} cy={-102} r={4.5} f="#1f1b1a" khongVien />
    <Ke d="M -8 -88 q 8 5 16 0" w={3} f="#a2484a" o={1} />
    <Tron cx={-17} cy={-92} r={5} f="#e69aa6" khongVien o={0.7} /><Tron cx={17} cy={-92} r={5} f="#e69aa6" khongVien o={0.7} />
    <K d="M -26 -126 Q 0 -146 26 -126 Q 20 -112 0 -114 Q -20 -112 -26 -126 Z" f="#3a2a22" />
  </g>
);
