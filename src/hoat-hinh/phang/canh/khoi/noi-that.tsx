// Đồ nội thất và đồ trong nhà vẽ bằng code (2026-12-11). Gốc mọi khối: giữa đáy (chạm sàn), vẽ lên trên (y âm).
// Màu gốc ban ngày qua M; chỉ lửa, đèn dùng m.sang. Đặt bằng <Dat x y s>.
import React, {useId} from 'react';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';

const LUA = '#ffcf7a';
export const XAM_KHO = {tuong: '#a9b3aa', tuongToi: '#8a968d', xanhBang: '#35514a', kim: '#9ea4aa', trang: '#e4e4dc', than: '#2c2724', tro: '#4d4540', vai: '#8f7f66'};

// Ô thủng (trần, tường) lộ ra `children` cắt theo đa giác d
export const LoThung: React.FC<{d: string; children: React.ReactNode}> = ({d, children}) => {
  const id = `lo-${useId().replace(/:/g, '')}`;
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <K d={d} f="none" net={4} />
    </g>
  );
};

// Khung ảnh/ảnh thờ: w×h, trong là chân dung mờ (đầu + vai) hoặc trống. den: dải băng đen góc.
export const KhungAnh: React.FC<{w?: number; h?: number; chan?: boolean; den?: boolean}> = ({w = 90, h = 120, chan = true, den = false}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} f={M.goToi} />
    <Hcn x={-w / 2 + 8} y={-h + 8} w={w - 16} h={h - 16} f="#bdb8aa" net={2} />
    {chan ? <g>
      <Tron cx={0} cy={-h * 0.55} r={w * 0.15} ry={w * 0.19} f="#6d675d" net={2} />
      <K d={`M ${-w * 0.3} ${-8} Q ${-w * 0.28} ${-h * 0.36} 0 ${-h * 0.36} Q ${w * 0.28} ${-h * 0.36} ${w * 0.3} -8 Z`} f="#4a463f" net={2} />
    </g> : null}
    {den ? <K d={`M ${w / 2 - 6} ${-h + 4} L ${w / 2 - 6} ${-h + 34} L ${w / 2 - 36} ${-h + 4} Z`} f="#1d1a1a" net={2} /> : null}
  </g>
);

// Đôi câu đối: một vế dọc, nền đỏ, chữ giả bằng vạch vàng
export const CauDoi: React.FC<{h?: number; w?: number}> = ({h = 380, w = 62}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} f={M.do} />
    <Hcn x={-w / 2 + 5} y={-h + 5} w={w - 10} h={h - 10} f="none" net={2} />
    {Array.from({length: 7}, (_, i) => <Ke key={i} d={`M -12 ${-h + 40 + i * ((h - 80) / 6)} h 24 M 0 ${-h + 30 + i * ((h - 80) / 6)} v 20`} f={M.vang} w={4} o={0.8} />)}
  </g>
);

// Bát hương: bát tròn chân thấp, ba nén hương
export const BatHuong: React.FC = () => (
  <g>
    <K d="M -30 -34 Q -34 -8 -18 0 L 18 0 Q 34 -8 30 -34 Z" f="#c9c0a6" />
    <Hcn x={-34} y={-42} w={68} h={10} r={4} f="#a79d82" />
    <Ke d="M -10 -42 L -12 -96 M 0 -42 V -104 M 10 -42 L 13 -92" w={3} f={M.doToi} o={0.9} />
    <Ke d="M -10 -96 h 1 M 0 -104 h 1 M 13 -92 h 1" w={4} f={LUA} o={0.9} />
  </g>
);

// Đèn thờ: chân đồng, nến đỏ, ngọn lửa. `lua`: bật.
export const DenTho: React.FC<{lua?: boolean; do?: boolean}> = ({lua = true, do: den = true}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-14} y={-8} w={28} h={8} f={M.vang} />
      <Hcn x={-5} y={-36} w={10} h={28} f={M.vang} />
      <Hcn x={-9} y={-44} w={18} h={8} f={M.vang} />
      <Hcn x={-6} y={-82} w={12} h={38} r={2} f={den ? M.do : M.giay} net={2.5} />
      {lua ? <path d="M 0 -108 Q 7 -96 0 -84 Q -7 -96 0 -108 Z" fill={m.sang(LUA)} /> : null}
    </g>
  );
};

// Bàn thờ: tang 1 hoặc 2 cấp; w rộng. Mặt trên cùng ở y = -cao (tang 1: -280, tang 2: -380).
export const BanTho: React.FC<{w?: number; tang?: 1 | 2}> = ({w = 520, tang = 2}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 36) - 18} y={-250} w={36} h={250} f={M.goToi} />)}
    <Hcn x={-w / 2 + 40} y={-232} w={w - 80} h={46} r={3} f={M.go} />
    {Array.from({length: 4}, (_, i) => <Hcn key={i} x={-w / 2 + 70 + i * ((w - 140) / 4)} y={-222} w={(w - 140) / 4 - 20} h={26} r={6} f={M.goToi} net={2} />)}
    <Hcn x={-w / 2} y={-280} w={w} h={36} r={4} f={M.goSang} />
    <Mang d={`M ${-w / 2} -256 H ${w / 2} V -244 H ${-w / 2} Z`} />
    {tang === 2 ? <g>
      <Hcn x={-w / 2 + 50} y={-380} w={w - 100} h={100} r={3} f={M.go} />
      <Hcn x={-w / 2 + 40} y={-392} w={w - 80} h={16} r={3} f={M.goSang} />
      {Array.from({length: 3}, (_, i) => <Hcn key={i} x={-w / 2 + 70 + i * ((w - 140) / 3)} y={-362} w={(w - 140) / 3 - 20} h={56} r={5} f={M.goToi} net={2} />)}
    </g> : null}
    <K d={`M ${-w / 2 - 14} -280 q -4 -22 18 -24 L ${-w / 2 + 14} -280 Z`} f={M.goSang} net={2.5} />
    <K d={`M ${w / 2 + 14} -280 q 4 -22 -18 -24 L ${w / 2 - 14} -280 Z`} f={M.goSang} net={2.5} />
  </g>
);

// Chạn bát: tủ cao có chân cốc nước, cánh lưới, tầng dưới có bát úp
export const ChanBat: React.FC<{w?: number; h?: number}> = ({w = 300, h = 460}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 20) - 12} y={-70} w={24} h={70} f={M.goToi} />)}
    {[-1, 1].map((b) => <Hcn key={'c' + b} x={b * (w / 2 - 20) - 18} y={-12} w={36} h={12} r={3} f="#b9b19a" />)}
    <Hcn x={-w / 2} y={-h} w={w} h={h - 70} f={M.go} />
    <Hcn x={-w / 2 + 16} y={-h + 18} w={w - 32} h={(h - 70) * 0.5} f={M.toi} net={2.5} />
    {Array.from({length: 7}, (_, i) => <Ke key={i} d={`M ${-w / 2 + 30 + i * ((w - 60) / 6)} ${-h + 20} v ${(h - 70) * 0.5 - 4}`} w={2.5} o={0.5} />)}
    {[0.3, 0.52].map((t) => <Ke key={t} d={`M ${-w / 2 + 16} ${-h + 18 + (h - 70) * t * 0.9} h ${w - 32}`} w={3} f={M.go} o={0.9} />)}
    {[-60, 0, 60].map((x) => <K key={x} d={`M ${x - 24} ${-h + 18 + (h - 70) * 0.5 - 4} q 24 -30 48 0 Z`} f={M.giay} net={2} />)}
    <Hcn x={-w / 2 + 16} y={-h + 18 + (h - 70) * 0.5 + 14} w={w - 32} h={(h - 70) * 0.38} r={3} f={M.goToi} />
    <Hcn x={-4} y={-h + 18 + (h - 70) * 0.5 + 14} w={8} h={(h - 70) * 0.38} f={M.go} net={2} />
    <Hcn x={-w / 2 - 10} y={-h - 10} w={w + 20} h={14} r={3} f={M.goSang} />
  </g>
);

// Chum, vại sành
export const Chum: React.FC<{r?: number}> = ({r = 60}) => (
  <g>
    <K d={`M ${-r * 0.7} ${-r * 1.9} Q ${-r * 1.25} ${-r * 0.9} ${-r * 0.7} 0 L ${r * 0.7} 0 Q ${r * 1.25} ${-r * 0.9} ${r * 0.7} ${-r * 1.9} Z`} f="#7a5a3a" />
    <Hcn x={-r * 0.8} y={-r * 2.05} w={r * 1.6} h={r * 0.2} r={5} f="#5e4429" />
    <Mang d={`M ${r * 0.3} ${-r * 1.9} Q ${r * 0.95} ${-r * 0.9} ${r * 0.5} 0 L ${r * 0.7} 0 Q ${r * 1.25} ${-r * 0.9} ${r * 0.7} ${-r * 1.9} Z`} />
  </g>
);

// Nồi đồng/nồi đất có nắp, quai
export const Noi: React.FC<{r?: number; mau?: string}> = ({r = 44, mau = '#3a3330'}) => (
  <g>
    <K d={`M ${-r} ${-r * 1.05} Q ${-r * 1.1} 0 ${-r * 0.6} 0 L ${r * 0.6} 0 Q ${r * 1.1} 0 ${r} ${-r * 1.05} Z`} f={mau} />
    <K d={`M ${-r * 1.05} ${-r * 1.05} H ${r * 1.05} Q 0 ${-r * 1.65} ${-r * 1.05} ${-r * 1.05} Z`} f={M.kimToi} />
    <Tron cx={0} cy={-r * 1.5} r={5} f={M.kim} net={2} />
    <Hcn x={-r * 1.3} y={-r * 0.95} w={r * 0.3} h={9} f={mau} net={2} />
    <Hcn x={r} y={-r * 0.95} w={r * 0.3} h={9} f={mau} net={2} />
  </g>
);

// Bếp củi kiềng ba chân: ba ông đầu rau; có nồi trên, lửa (bat), bó củi bên. Rộng khoảng 260, cao 150.
export const BepCui: React.FC<{bat?: boolean; noi?: boolean}> = ({bat = true, noi = true}) => {
  const m = useMau();
  return (
    <g>
      <K d="M -130 0 L -112 -38 L 112 -38 L 130 0 Z" f={M.gach} />
      <Hcn x={-80} y={-38} w={160} h={10} f={M.gachToi} />
      {[-70, 0, 70].map((x) => <K key={x} d={`M ${x - 9} -48 L ${x - 2} -112 L ${x + 2} -112 L ${x + 9} -48 Z`} f={M.kimToi} net={2.5} />)}
      <Hcn x={-82} y={-46} w={164} h={9} r={3} f={M.kim} net={2.5} />
      <K d="M -52 -38 Q -52 -62 0 -62 Q 52 -62 52 -38 Z" f={M.toi} net={2.5} />
      {bat ? <g><path d="M -22 -40 Q -10 -74 0 -54 Q 8 -80 14 -52 Q 22 -66 24 -40 Z" fill={m.sang('#e8742a')} /><path d="M -8 -40 Q 0 -62 6 -40 Z" fill={m.sang(LUA)} /></g> : null}
      <Ke d="M -40 -34 L 36 -30 M -32 -28 L 40 -38" w={9} f="#5e3d24" o={1} />
      {noi ? <g transform="translate(0 -112)"><Noi r={50} /></g> : null}
    </g>
  );
};

// Bó củi chẻ dựng
export const BoCui: React.FC<{h?: number}> = ({h = 150}) => (
  <g>
    {Array.from({length: 7}, (_, i) => <Hcn key={i} x={-34 + i * 10} y={-h + (i % 3) * 14} w={12} h={h - (i % 3) * 14} r={5} f={i % 2 ? M.goToi : M.go} net={2} />)}
    <Hcn x={-40} y={-h * 0.5} w={80} h={7} f={M.tre} net={2} />
  </g>
);

// Ghế sofa gỗ nhìn chính diện: rộng w, cao ~250
export const Sofa: React.FC<{w?: number; mau?: string}> = ({w = 520, mau = M.do}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 28) - 10} y={-30} w={20} h={30} f={M.goToi} />)}
    <Hcn x={-w / 2 + 28} y={-250} w={w - 56} h={150} r={10} f={M.goToi} />
    <Hcn x={-w / 2 + 50} y={-236} w={w - 100} h={110} r={12} f={mau} />
    <Hcn x={-w / 2 + 20} y={-100} w={w - 40} h={70} r={8} f={M.go} />
    <Hcn x={-w / 2 + 70} y={-130} w={w - 140} h={40} r={10} f={mau} />
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 20) - 20} y={-150} w={40} h={120} r={10} f={M.go} />)}
    <Ke d={`M 0 -130 V -95`} w={3} o={0.5} />
    <Mang d={`M ${-w / 2 + 20} -60 H ${w / 2 - 20} V -30 H ${-w / 2 + 20} Z`} />
  </g>
);

// Tivi đèn (CRT) trên chân thấp: rộng 260. Sáng màn hình xám xanh (bat).
export const Tivi: React.FC<{bat?: boolean}> = ({bat = false}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-130} y={-60} w={260} h={60} f={M.goToi} />
      <Hcn x={-110} y={-230} w={220} h={170} r={12} f="#3d3a38" />
      <Hcn x={-92} y={-214} w={150} h={136} r={10} f={bat ? '#9fb7b4' : '#1c2224'} net={2.5} sang={bat} />
      <Tron cx={86} cy={-170} r={7} f="#6b6764" net={2} />
      <Tron cx={86} cy={-130} r={7} f="#6b6764" net={2} />
      <Ke d="M -20 -230 L -60 -290 M 20 -230 L 64 -284" w={3} f={M.kim} o={1} />
      {bat ? <rect x={-92} y={-214} width={150} height={136} rx={10} fill={m.sang('#cfe8e4')} opacity={0.12} /> : null}
    </g>
  );
};

// Quạt trần: gốc ở điểm móc trần; cánh nhìn nghiêng. dai: độ dài ty.
export const QuatTran: React.FC<{dai?: number}> = ({dai = 70}) => (
  <g>
    <Hcn x={-4} y={0} w={8} h={dai} f={M.kimToi} net={2} />
    <Hcn x={-24} y={dai} w={48} h={22} r={8} f={M.kim} />
    <K d={`M -30 ${dai + 16} Q -140 ${dai + 10} -190 ${dai + 20} Q -150 ${dai + 30} -30 ${dai + 26} Z`} f={M.kimToi} net={2.5} />
    <K d={`M 30 ${dai + 16} Q 140 ${dai + 10} 190 ${dai + 20} Q 150 ${dai + 30} 30 ${dai + 26} Z`} f={M.kimToi} net={2.5} />
  </g>
);

// Bàn ghế học sinh (một dãy dùng chung): rộng w
export const BanHoc: React.FC<{w?: number}> = ({w = 260}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 30) - 8} y={-150} w={16} h={150} f={M.goToi} />)}
    <Hcn x={-w / 2} y={-170} w={w} h={22} r={3} f={M.goSang} />
    <Hcn x={-w / 2 + 14} y={-148} w={w - 28} h={50} f={M.goToi} />
    <Hcn x={-w / 2 + 6} y={-100} w={w - 12} h={14} f={M.go} />
    <Mang d={`M ${-w / 2} -156 H ${w / 2} V -148 H ${-w / 2} Z`} />
  </g>
);
export const GheBang: React.FC<{w?: number; cao?: number}> = ({w = 380, cao = 100}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 36) - 9} y={-cao} w={18} h={cao} f={M.goToi} />)}
    <Hcn x={-w / 2} y={-cao - 16} w={w} h={18} r={3} f={M.go} />
    <Hcn x={-w / 2 + 30} y={-cao * 0.45} w={w - 60} h={9} f={M.goToi} net={2} />
  </g>
);

// Bảng đen lớp học: khung gỗ, nền xanh đen, vết phấn mờ, máng phấn. Gốc: giữa đáy khung.
export const BangDen: React.FC<{w?: number; h?: number}> = ({w = 760, h = 300}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} f={M.go} />
    <Hcn x={-w / 2 + 14} y={-h + 14} w={w - 28} h={h - 28} f={XAM_KHO.xanhBang} net={2.5} />
    <Ke d={`M ${-w / 2 + 60} ${-h + 70} h 260 M ${-w / 2 + 60} ${-h + 110} h 180 M ${-w / 2 + 60} ${-h + 150} h 300 M ${w / 2 - 280} ${-h + 80} l 120 40`} f="#d6dbd0" w={4} o={0.35} />
    <Hcn x={-w / 2 - 6} y={-10} w={w + 12} h={12} f={M.goToi} />
    <Hcn x={-w / 2 + 80} y={-18} w={44} h={8} r={2} f={M.giay} net={2} />
  </g>
);

// Cờ đỏ sao vàng treo tường: rộng w
export const CoQuoc: React.FC<{w?: number}> = ({w = 200}) => {
  const h = (w * 2) / 3;
  const sao = Array.from({length: 5}, (_, i) => { const a = (-90 + i * 72) * Math.PI / 180, b = a + 36 * Math.PI / 180, r = h * 0.3, r2 = r * 0.4; return `${Math.cos(a) * r},${Math.sin(a) * r} ${Math.cos(b) * r2},${Math.sin(b) * r2}`; }).join(' ');
  return (
    <g>
      <Hcn x={-w / 2} y={-h} w={w} h={h} f="#b3262b" />
      <polygon points={sao} transform={`translate(0 ${-h / 2})`} fill="#e3b43c" stroke="none" />
      <Hcn x={-w / 2 - 6} y={-h - 6} w={w + 12} h={8} r={3} f={M.goToi} net={2} />
    </g>
  );
};

// Tủ hồ sơ sắt: rộng 200, cao h, ngăn kéo
export const TuHoSo: React.FC<{w?: number; h?: number; ngan?: number}> = ({w = 200, h = 420, ngan = 4}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} f={XAM_KHO.kim} />
    {Array.from({length: ngan}, (_, i) => {
      const b = (h - 20) / ngan, y = -h + 10 + i * b;
      return <g key={i}><Hcn x={-w / 2 + 10} y={y} w={w - 20} h={b - 8} r={3} f="#8d939a" net={2.5} /><Hcn x={-26} y={y + b / 2 - 10} w={52} h={9} r={4} f={M.kimToi} net={2} /><Hcn x={-w / 2 + 24} y={y + 8} w={38} h={14} r={2} f={M.giay} net={2} /></g>;
    })}
    <Mang d={`M ${w * 0.15} ${-h} H ${w / 2} V 0 H ${w * 0.15} Z`} />
  </g>
);

// Giường gỗ nhìn chính diện; mung: có màn buông hai bên. Rộng w, cao đầu giường ~ 200.
export const Giuong: React.FC<{w?: number; mung?: boolean; chan?: string}> = ({w = 480, mung = false, chan = '#8c6b6b'}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 14) - 12} y={-90} w={24} h={90} f={M.goToi} />)}
    <Hcn x={-w / 2} y={-230} w={w} h={150} r={8} f={M.go} />
    <Hcn x={-w / 2 + 20} y={-212} w={w - 40} h={110} r={6} f={M.goToi} net={2.5} />
    <Hcn x={-w / 2 - 6} y={-130} w={w + 12} h={52} r={6} f={M.goSang} />
    <Hcn x={-w / 2 + 14} y={-168} w={w - 28} h={50} r={14} f={M.giay} />
    <Hcn x={-w / 2 + 40} y={-196} w={150} h={40} r={16} f={M.giayToi} />
    <Hcn x={w / 2 - 190} y={-196} w={150} h={40} r={16} f={M.giayToi} />
    <Hcn x={-w / 2 + 6} y={-150} w={w - 12} h={72} r={6} f={chan} />
    <Ke d={`M ${-w / 2 + 40} -116 H ${w / 2 - 40}`} w={3} o={0.4} />
    {mung ? <g opacity={0.9}>
      <K d={`M ${-w / 2 - 70} -430 L ${-w / 2 - 20} -430 L ${-w / 2 + 40} -30 L ${-w / 2 - 50} -30 Z`} f={M.giay} />
      <K d={`M ${w / 2 + 70} -430 L ${w / 2 + 20} -430 L ${w / 2 - 40} -30 L ${w / 2 + 50} -30 Z`} f={M.giay} />
      <Hcn x={-w / 2 - 80} y={-440} w={w + 160} h={12} f={M.goToi} />
    </g> : null}
  </g>
);

// Giường sắt (phòng trọ, bệnh viện): khung ống, nệm mỏng. benh: ga trắng, gối; rộng w.
export const GiuongSat: React.FC<{w?: number; benh?: boolean}> = ({w = 400, benh = false}) => (
  <g>
    {[-1, 1].map((b) => <g key={b}><Hcn x={b * (w / 2 - 10) - 5} y={-170} w={10} h={170} f={M.kimToi} net={2.5} /><Hcn x={b * (w / 2 - 10) - 12} y={-6} w={24} h={6} f={M.kimToi} net={2} /></g>)}
    {Array.from({length: 7}, (_, i) => <Ke key={i} d={`M ${-w / 2 + 14 + i * ((w - 28) / 6)} -168 V -112`} w={4} f={M.kimToi} o={1} />)}
    <Hcn x={-w / 2 + 2} y={-176} w={w - 4} h={8} r={3} f={M.kimToi} net={2.5} />
    <Hcn x={-w / 2 + 2} y={-112} w={w - 4} h={8} r={3} f={M.kimToi} net={2.5} />
    <Hcn x={-w / 2 + 8} y={-104} w={w - 16} h={44} r={5} f={benh ? XAM_KHO.trang : '#7a8a96'} />
    <Hcn x={-w / 2 + 20} y={-124} w={110} h={30} r={13} f={benh ? '#f3f1ea' : M.giayToi} />
    {benh ? <K d={`M ${-w / 2 + 150} -104 Q ${-w / 2 + 160} -128 ${-w / 2 + 190} -126 L ${w / 2 - 12} -112 L ${w / 2 - 12} -60 L ${-w / 2 + 150} -60 Z`} f="#9fc0c8" /> : null}
    <Hcn x={-w / 2 + 8} y={-62} w={w - 16} h={14} f={M.kimToi} net={2} />
  </g>
);

// Giường bệnh có thanh chắn và cột truyền dịch bên cạnh
export const CotTruyen: React.FC = () => (
  <g>
    <Ke d="M 0 0 V -360" w={6} f={M.kimToi} o={1} />
    <Ke d="M -30 0 H 30" w={6} f={M.kimToi} o={1} />
    <Ke d="M -60 -350 H 60" w={5} f={M.kimToi} o={1} />
    <K d="M 20 -346 q -4 40 8 46 q 14 -6 8 -46 Z" f="#cfe3e0" net={2.5} />
    <Ke d="M 28 -300 q -30 80 -50 150" w={2.5} f={M.kimToi} o={0.9} />
  </g>
);

// Phản gỗ (ván phản ba gian nhà quê): thấp, rộng w
export const Phan: React.FC<{w?: number; chieu?: boolean}> = ({w = 440, chieu = true}) => (
  <g>
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 24) - 14} y={-70} w={28} h={70} f={M.goToi} />)}
    <Hcn x={-w / 2} y={-100} w={w} h={34} r={3} f={M.go} />
    {chieu ? <Hcn x={-w / 2 + 20} y={-114} w={w - 40} h={16} r={3} f={M.tre} net={2.5} /> : null}
    {Array.from({length: 4}, (_, i) => <Ke key={i} d={`M ${-w / 2 + 40 + i * ((w - 80) / 3)} -98 v 28`} o={0.35} />)}
    <Mang d={`M ${-w / 2} -76 H ${w / 2} V -66 H ${-w / 2} Z`} />
  </g>
);

// Khay ấm chén: ấm tích và vài chén
export const AmChen: React.FC = () => (
  <g>
    <Hcn x={-60} y={-8} w={120} h={8} r={3} f={M.goToi} />
    <K d="M -30 -8 Q -36 -40 -16 -44 L 6 -44 Q 24 -40 20 -8 Z" f="#7a8a66" />
    <Ke d="M 20 -34 q 18 4 14 -12" w={4} f="#7a8a66" o={1} />
    {[34, 50].map((x) => <K key={x} d={`M ${x} -8 L ${x - 2} -22 L ${x + 18} -22 L ${x + 16} -8 Z`} f={M.giay} net={2} />)}
  </g>
);

// Thùng gỗ, ván đóng. Rộng w, cao h.
export const ThungGo: React.FC<{w?: number; h?: number; nap?: boolean}> = ({w = 150, h = 120, nap = false}) => (
  <g>
    <Hcn x={-w / 2} y={-h} w={w} h={h} f={M.go} />
    <Hcn x={-w / 2} y={-h} w={16} h={h} f={M.goToi} net={2} />
    <Hcn x={w / 2 - 16} y={-h} w={16} h={h} f={M.goToi} net={2} />
    {[0.33, 0.66].map((t) => <Ke key={t} d={`M ${-w / 2 + 16} ${-h * t} H ${w / 2 - 16}`} o={0.5} />)}
    <K d={`M ${-w / 2 + 16} ${-h + 10} L ${w / 2 - 16} ${-10}`} f="none" net={3} />
    {nap ? <Hcn x={-w / 2 - 6} y={-h - 12} w={w + 12} h={14} r={2} f={M.goSang} /> : null}
  </g>
);

// Bao tải đựng đầy, ngồi bệt: rộng w
export const BaoTai: React.FC<{w?: number; h?: number}> = ({w = 100, h = 130}) => (
  <g>
    <K d={`M ${-w / 2} 0 Q ${-w * 0.6} ${-h * 0.5} ${-w * 0.4} ${-h * 0.9} L ${-w * 0.25} ${-h} L ${w * 0.25} ${-h} L ${w * 0.4} ${-h * 0.9} Q ${w * 0.6} ${-h * 0.5} ${w / 2} 0 Z`} f={XAM_KHO.vai} />
    <Ke d={`M ${-w * 0.3} ${-h * 0.82} H ${w * 0.3}`} w={5} o={0.6} />
    <Ke d={`M ${-w * 0.2} ${-h * 0.55} l 0 24 M ${w * 0.12} ${-h * 0.4} l 0 20`} o={0.4} />
  </g>
);

// Đồ cũ phủ bạt: gò nhô phủ tấm vải, mép rủ
export const PhuBat: React.FC<{w?: number; h?: number; mau?: string}> = ({w = 260, h = 180, mau = '#7d8a8c'}) => (
  <g>
    <K d={`M ${-w / 2} 0 Q ${-w * 0.46} ${-h * 0.8} ${-w * 0.2} ${-h} Q ${w * 0.1} ${-h * 1.05} ${w * 0.3} ${-h * 0.7} Q ${w * 0.5} ${-h * 0.4} ${w / 2} 0 L ${w * 0.38} -10 L ${w * 0.22} 0 L ${w * 0.05} -12 L ${-w * 0.15} 0 L ${-w * 0.32} -10 Z`} f={mau} />
    <Ke d={`M ${-w * 0.22} ${-h * 0.95} Q ${-w * 0.25} ${-h * 0.4} ${-w * 0.3} -12 M ${w * 0.12} ${-h * 0.95} Q ${w * 0.1} ${-h * 0.4} ${w * 0.05} -14`} o={0.4} />
  </g>
);

// Móc áo trên tường kèm áo treo: rộng w
export const MocAo: React.FC<{w?: number; mau?: string[]}> = ({w = 220, mau = [M.xanh, M.tim, M.giayToi]}) => (
  <g>
    <Hcn x={-w / 2} y={-8} w={w} h={12} r={3} f={M.goToi} />
    {mau.map((c, i) => {
      const x = -w / 2 + 40 + i * ((w - 80) / Math.max(1, mau.length - 1));
      return <g key={i}><Ke d={`M ${x} 0 v 12`} w={4} f={M.kimToi} o={1} /><K d={`M ${x - 4} 12 L ${x - 32} 40 L ${x - 24} 190 L ${x + 24} 190 L ${x + 32} 40 L ${x + 4} 12 Z`} f={c} net={2.5} /></g>;
    })}
  </g>
);

// Đèn tuýp: gốc ở trần, ống dài w, tỏa sáng (bat)
export const DenTuyp: React.FC<{w?: number; bat?: boolean}> = ({w = 260, bat = true}) => {
  const m = useMau();
  return (
    <g>
      <Ke d={`M ${-w / 3} 0 V 26 M ${w / 3} 0 V 26`} w={3} o={0.8} />
      <Hcn x={-w / 2} y={26} w={w} h={16} r={6} f={M.kimToi} />
      <rect x={-w / 2 + 8} y={36} width={w - 16} height={10} rx={5} fill={bat ? m.sang('#e9f3ee') : m('#ccd')} stroke={m.vien} strokeWidth={2} />
    </g>
  );
};

// Mạng nhện góc (trái: lat=false). Dây mảnh nhiều tia từ góc.
export const MangNhen: React.FC<{r?: number}> = ({r = 130}) => (
  <g>
    {[0, 0.25, 0.5, 0.75, 1].map((t) => <Ke key={t} d={`M 0 0 L ${Math.cos(t * Math.PI / 2) * r} ${Math.sin(t * Math.PI / 2) * r}`} w={2} f="#e5e3dc" o={0.8} />)}
    {[0.35, 0.6, 0.85].map((k) => <Ke key={k} d={`M ${r * k} 0 Q ${r * k * 0.6} ${r * k * 0.6} 0 ${r * k}`} w={2} f="#e5e3dc" o={0.7} />)}
  </g>
);

// Ván đóng chéo bịt cửa sổ/cửa: ô w×h, gốc giữa
export const VanBit: React.FC<{w?: number; h?: number}> = ({w = 200, h = 200}) => (
  <g>
    {[-0.3, 0.1, 0.45].map((t, i) => (
      <g key={i} transform={`translate(0 ${t * h}) rotate(${-9 + i * 8})`}><Hcn x={-w * 0.62} y={-14} w={w * 1.24} h={28} f={i === 1 ? M.goSang : M.go} net={2.5} /><Ke d={`M ${-w * 0.5} 0 h 1 M ${w * 0.5} 0 h 1`} w={5} o={0.7} /></g>
    ))}
  </g>
);

// Vách nứa đan (nhà sàn): ô w×h
export const VachNua: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g>
    <Hcn x={x} y={y} w={w} h={h} f={M.tre} khongVien />
    {Array.from({length: Math.floor(h / 22)}, (_, i) => <Ke key={i} d={`M ${x} ${y + i * 22} H ${x + w}`} w={2} f={M.treToi} o={0.7} />)}
    {Array.from({length: Math.floor(w / 22)}, (_, i) => <Ke key={'v' + i} d={`M ${x + i * 22 + ((i % 2) * 11)} ${y} v ${h}`} w={2} f={M.treToi} o={0.35} />)}
  </g>
);

// Sàn tre nhà sàn: các thanh tre ngang
export const SanTre: React.FC<{y: number}> = ({y}) => (
  <g>
    <Hcn x={-100} y={y} w={2120} h={1140 - y} f={M.tre} khongVien />
    {Array.from({length: 22}, (_, i) => <Ke key={i} d={`M -100 ${y + 6 + i * 16 * (1 + i * 0.12)} H 2020`} w={3} f={M.treToi} o={0.8} />)}
    {Array.from({length: 18}, (_, i) => <Ke key={'v' + i} d={`M ${i * 130} ${y} L ${960 + (i * 130 - 960) * 1.6} 1140`} w={2} f={M.treToi} o={0.35} />)}
    <Ke d={`M -100 ${y} H 2020`} w={4} o={0.7} />
  </g>
);

// Ghế đẩu nhỏ
export const GheDau: React.FC = () => (
  <g>
    <Hcn x={-30} y={-62} w={8} h={62} f={M.goToi} /><Hcn x={22} y={-62} w={8} h={62} f={M.goToi} />
    <Hcn x={-38} y={-76} w={76} h={16} r={3} f={M.go} />
  </g>
);

// Tro, vụn than rải sàn: chấm dẹt
export const Tro: React.FC<{w?: number}> = ({w = 300}) => {
  const h = w * 0.16;
  return (
    <g>
      <K d={`M ${-w / 2} 0 Q ${-w * 0.3} ${-h * 0.5} ${-w * 0.12} ${-h} Q ${w * 0.05} ${-h * 1.15} ${w * 0.2} ${-h * 0.7} Q ${w * 0.36} ${-h * 0.35} ${w / 2} 0 Z`} f={XAM_KHO.tro} />
      <K d={`M ${-w * 0.22} ${-h * 0.45} Q ${-w * 0.05} ${-h * 0.8} ${w * 0.14} ${-h * 0.5}`} f="none" net={2} />
      <Hcn x={-w * 0.3} y={-h * 0.9} w={w * 0.34} h={10} r={4} f={XAM_KHO.than} />
      <g transform={`rotate(-14 ${w * 0.1} ${-h})`}><Hcn x={w * 0.02} y={-h * 1.1} w={w * 0.3} h={9} r={4} f="#201a18" /></g>
      <Tron cx={w * 0.05} cy={-h * 0.3} r={4} f="#d0603a" khongVien o={0.8} />
    </g>
  );
};
