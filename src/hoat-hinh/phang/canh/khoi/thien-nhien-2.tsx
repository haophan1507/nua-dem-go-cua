// Khối thiên nhiên ngoài trời lô 2 (2026-12-12): sóng biển, thuyền thúng, nhà sàn, đồi bậc thang, đồi chè, thông, lau sậy,
// thác, cửa hang, lò gạch, đường ray, quốc lộ, cột cây số, cây gạo, cờ phướn, lưới phơi.
// Chỉ khai màu gốc ban ngày; bảng màu tự đổi theo giờ và thời tiết. Gốc khối ở giữa đáy (trừ khi ghi khác).
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';
import {C} from './thien-nhien';

const rd = (s: string) => random(s);
const bump = (x: number, xc: number, sig: number) => Math.exp(-Math.pow((x - xc) / sig, 2));

// ---------------------------------------------------------------- biển
// Sóng biển: mặt nước phủ y1..y2, hàng sóng bạc đầu nhỏ ở xa to dần về gần, trôi chậm. Mép gần y2 là dải bọt.
export const SongBien: React.FC<{y1: number; y2: number; seed?: string; hang?: number}> = ({y1, y2, seed = 'sb', hang = 9}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <Hcn x={-100} y={y1} w={2120} h={y2 - y1} f={C.nuocToi} khongVien />
      <Hcn x={-100} y={y1} w={2120} h={(y2 - y1) * 0.35} f={C.nuoc} khongVien o={0.5} />
      {Array.from({length: hang}, (_, k) => {
        const t = (k + 1) / (hang + 1), y = y1 + (y2 - y1) * t * t, s = 0.4 + t * 1.4;
        const n = Math.ceil(2200 / (170 * s));
        const troi = Math.sin(frame * 0.03 + k * 1.7) * 22 * s;
        return (
          <g key={k}>
            {Array.from({length: n}, (_, i) => {
              const x = -120 + i * 170 * s + rd(`${seed}-x-${k}-${i}`) * 90 * s + troi;
              return <Ke key={i} d={`M ${x} ${y} q ${20 * s} ${-14 * s} ${44 * s} ${-2 * s} q ${22 * s} ${-12 * s} ${40 * s} 4`} f="#ffffff" w={2 + t * 3} o={0.45 + t * 0.2} />;
            })}
          </g>
        );
      })}
      <K d={`M -100 ${y2 - 34} Q 140 ${y2 - 54} 340 ${y2 - 30} T 740 ${y2 - 32} T 1140 ${y2 - 28} T 1540 ${y2 - 34} T 2020 ${y2 - 30} V ${y2 + 2} H -100 Z`} f="#ffffff" o={0.5} khongVien />
    </g>
  );
};

// Thuyền thúng úp trên cát: lòng tròn đan, vành tre, mái chèo dựa vào. Rộng khoảng 2r.
export const ThuyenThung: React.FC<{r?: number}> = ({r = 90}) => (
  <g>
    <K d={`M ${-r} ${-r * 0.55} Q ${-r * 0.92} 0 ${-r * 0.4} 0 H ${r * 0.4} Q ${r * 0.92} 0 ${r} ${-r * 0.55} Z`} f={M.goToi} />
    {[-0.6, -0.3, 0, 0.3, 0.6].map((t) => <Ke key={t} d={`M ${r * t} ${-r * 0.5} Q ${r * t * 1.12} ${-r * 0.2} ${r * t * 0.8} 0`} w={2.5} o={0.5} />)}
    {[0.25, 0.5].map((t) => <Ke key={t} d={`M ${-r * 0.95 + t * 20} ${-r * 0.55 + r * t * 0.7} Q 0 ${-r * 0.4 + r * t * 0.7} ${r * 0.95 - t * 20} ${-r * 0.55 + r * t * 0.7}`} f={M.treToi} w={2.5} o={0.5} />)}
    <Mang d={`M 0 ${-r * 0.55} H ${r} Q ${r * 0.92} 0 ${r * 0.4} 0 H 0 Z`} o={0.14} />
    <Tron cx={0} cy={-r * 0.55} r={r} ry={r * 0.2} f={M.tre} />
    <Tron cx={0} cy={-r * 0.55} r={r * 0.82} ry={r * 0.14} f={M.toi} khongVien />
    <Ke d={`M ${r * 0.9} ${-r * 0.45} L ${r * 1.35} ${-r * 1.55}`} f={M.treToi} w={6} o={1} />
    <K d={`M ${r * 1.28} ${-r * 1.6} L ${r * 1.5} ${-r * 1.5} L ${r * 1.4} ${-r * 1.3} L ${r * 1.22} ${-r * 1.46} Z`} f={M.go} net={2.5} />
  </g>
);

// Lưới phơi: hai cọc tre căng tấm lưới thủng. Rộng w, cao h.
export const LuoiPhoi: React.FC<{w?: number; h?: number}> = ({w = 300, h = 200}) => (
  <g>
    <K d={`M ${-w / 2} ${-h * 0.9} Q 0 ${-h * 0.55} ${w / 2} ${-h * 0.9} L ${w / 2 - 14} ${-h * 0.35} Q 0 ${-h * 0.15} ${-w / 2 + 14} ${-h * 0.35} Z`} f={M.giayToi} o={0.7} net={2} />
    {Array.from({length: 9}, (_, i) => <Ke key={i} d={`M ${-w / 2 + 14 + (i * (w - 28)) / 8} ${-h * 0.85 + Math.abs(i - 4) * 2} V ${-h * 0.25 - Math.abs(i - 4) * 4}`} w={1.5} o={0.5} />)}
    {[0.3, 0.5, 0.7].map((t) => <Ke key={t} d={`M ${-w / 2 + 6} ${-h * (1 - t * 0.7)} Q 0 ${-h * (0.7 - t * 0.55)} ${w / 2 - 6} ${-h * (1 - t * 0.7)}`} w={1.5} o={0.5} />)}
    {[-1, 1].map((s) => <K key={s} d={`M ${s * w / 2 - 5} 0 L ${s * w / 2 - 4} ${-h} L ${s * w / 2 + 4} ${-h} L ${s * w / 2 + 5} 0 Z`} f={M.treToi} net={2.5} />)}
  </g>
);

// ---------------------------------------------------------------- vùng cao
// Nhà sàn: cột gầm cao, sàn, vách ván, cửa sổ, mái cọ phủ dài, thang gỗ. Rộng w. Gốc: giữa chân cột.
export const NhaSan: React.FC<{w?: number; cao?: number}> = ({w = 520, cao = 150}) => {
  const m = useMau();
  const t = cao + 200;
  return (
    <g>
      <Tron cx={0} cy={4} r={w * 0.56} ry={14} f="#000" khongVien o={0.12} />
      <Hcn x={-w * 0.45} y={-cao} w={w * 0.9} h={cao} f={M.toi} khongVien o={0.35} />
      {Array.from({length: 6}, (_, i) => <Hcn key={i} x={-w * 0.44 + (i * w * 0.88) / 5 - 8} y={-cao} w={16} h={cao + 4} f={M.goToi} net={2.5} />)}
      <Hcn x={-w * 0.52} y={-cao - 22} w={w * 1.04} h={22} f={M.go} />
      <Hcn x={-w * 0.46} y={-t} w={w * 0.92} h={t - cao - 22} f={M.goSang} />
      {Array.from({length: 11}, (_, i) => <Ke key={i} d={`M ${-w * 0.46 + (i * w * 0.92) / 10} ${-t} V ${-cao - 22}`} w={2.5} o={0.4} />)}
      <Hcn x={-w * 0.3} y={-t + 40} w={70} h={64} f={m.dem ? '#e9b866' : M.toi} sang={m.dem} />
      <Hcn x={w * 0.05} y={-t + 20} w={64} h={t - cao - 42} f={M.toi} />
      <Hcn x={-w * 0.3 - 6} y={-t + 34} w={82} h={8} f={M.goToi} khongVien />
      <K d={`M ${-w * 0.62} ${-t + 14} Q ${-w * 0.5} ${-t - 40} 0 ${-t - 170} Q ${w * 0.5} ${-t - 40} ${w * 0.62} ${-t + 14} Q ${w * 0.3} ${-t - 6} 0 ${-t - 6} Q ${-w * 0.3} ${-t - 6} ${-w * 0.62} ${-t + 14} Z`} f={M.treToi} />
      {Array.from({length: 7}, (_, i) => <Ke key={i} d={`M ${-w * 0.5 + i * w * 0.16} ${-t - 4} Q ${-w * 0.3 + i * w * 0.09} ${-t - 70} ${-w * 0.02 + i * 4} ${-t - 160}`} f={M.tre} w={2.5} o={0.5} />)}
      <Mang d={`M 0 ${-t - 170} Q ${w * 0.5} ${-t - 40} ${w * 0.62} ${-t + 14} Q ${w * 0.3} ${-t - 6} 0 ${-t - 6} Z`} o={0.14} />
      <g transform={`translate(${-w * 0.2} 0)`}>
        <Ke d={`M -30 0 L 40 ${-cao - 10} M -10 0 L 60 ${-cao - 10}`} f={M.goToi} w={7} o={1} />
        {Array.from({length: 6}, (_, i) => <Ke key={i} d={`M ${-24 + i * 12} ${-i * (cao / 6.2)} l 26 0`} f={M.go} w={4} o={1} />)}
      </g>
    </g>
  );
};

// Đồi có ruộng bậc thang: bậc nối bậc theo dáng đồi, xen xanh và vàng. xc: đỉnh, sig: độ rộng. y: chân đồi.
export const DoiBac: React.FC<{x0?: number; x1?: number; y: number; cao?: number; xc: number; sig?: number; bac?: number; seed?: string; chin?: boolean}> = ({x0 = -100, x1 = 2020, y, cao = 300, xc, sig = 420, bac = 8, seed = 'db', chin = false}) => {
  const buoc = 40, step = (cao * 0.85) / bac;
  const prof = (x: number, k: number) => y - cao * bump(x, xc, sig) + k * step * (0.4 + 0.6 * bump(x, xc, sig * 1.6)) + Math.sin(x / 90 + rd(`${seed}-${k}`) * 6) * 5;
  const xs: number[] = [];
  for (let x = x0; x <= x1 + 1; x += buoc) xs.push(x);
  const mau = chin ? [C.luaChin, '#b09a48'] : [C.lua, C.luaToi];
  return (
    <g>
      {Array.from({length: bac + 1}, (_, k) => (
        <K key={k} d={`M ${x0} ${y} ` + xs.map((x) => `L ${x} ${prof(x, k).toFixed(1)}`).join(' ') + ` L ${x1} ${y} Z`} f={k === 0 ? C.coToi : mau[k % 2]} net={2.5} />
      ))}
      {Array.from({length: bac}, (_, k) => (
        <K key={`m${k}`} d={`M ${x0} ${prof(x0, k + 1) - 5} ` + xs.map((x) => `L ${x} ${(prof(x, k + 1) - 5).toFixed(1)}`).join(' ')} f="none" net={3} o={0.5} />
      ))}
    </g>
  );
};

// Đồi chè: đất đỏ, các hàng bụi chè tròn nối theo đường đồng mức. Hàng gần to hơn hàng xa.
export const DoiChe: React.FC<{x0?: number; x1?: number; y: number; cao?: number; xc: number; sig?: number; hang?: number; seed?: string}> = ({x0 = -100, x1 = 2020, y, cao = 260, xc, sig = 600, hang = 8, seed = 'dc'}) => {
  const step = (cao * 0.9) / hang;
  const prof = (x: number, k: number) => y - cao * bump(x, xc, sig) + (k + 0.6) * step * (0.45 + 0.55 * bump(x, xc, sig * 1.8));
  const xs: number[] = [];
  for (let x = x0; x <= x1 + 1; x += 40) xs.push(x);
  const d0 = `M ${x0} ${y + 10} ` + xs.map((x) => `L ${x} ${(y - cao * bump(x, xc, sig)).toFixed(1)}`).join(' ') + ` L ${x1} ${y + 10} Z`;
  return (
    <g>
      <K d={d0} f="#9a5f42" />
      {Array.from({length: hang}, (_, k) => {
        const r = 12 + k * 3.2;
        const bui: React.ReactNode[] = [];
        let i = 0;
        for (let x = x0 + rd(`${seed}-o-${k}`) * 20; x < x1; x += r * 1.6, i++) {
          bui.push(<Tron key={i} cx={x} cy={prof(x, k) - r * 0.6} r={r} ry={r * 0.72} f={(i + k) % 3 ? M.cay : M.la} net={1.8} />);
        }
        return <g key={k}>{bui}</g>;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- rừng thông, lau sậy
// Cây thông: thân thẳng sần, tầng cành rủ xếp chồng, tầng trên nhỏ dần. Cao khoảng h.
export const CayThong: React.FC<{h?: number; seed?: string; tang?: number}> = ({h = 600, seed = 'th', tang = 9}) => (
  <g>
    <K d={`M -14 0 L -8 ${-h} L 8 ${-h} L 14 0 Z`} f={M.goToi} net={2.5} />
    {Array.from({length: tang}, (_, i) => {
      const t = i / (tang - 1), ty = -h * (0.28 + 0.7 * t), w = h * 0.2 * (1 - t * 0.75) * (0.85 + rd(`${seed}-${i}`) * 0.3);
      return (
        <g key={i}>
          <K d={`M ${-w} ${ty + 30} Q ${-w * 0.4} ${ty - 6} 0 ${ty - 46} Q ${w * 0.4} ${ty - 6} ${w} ${ty + 30} Q ${w * 0.6} ${ty + 12} ${w * 0.3} ${ty + 26} Q 0 ${ty + 10} ${-w * 0.3} ${ty + 26} Q ${-w * 0.6} ${ty + 12} ${-w} ${ty + 30} Z`} f={i % 2 ? M.cayToi : M.xanh} net={2.5} />
          <Mang d={`M 0 ${ty - 46} Q ${w * 0.4} ${ty - 6} ${w} ${ty + 30} Q ${w * 0.6} ${ty + 12} ${w * 0.3} ${ty + 26} Q 0 ${ty + 10} 0 ${ty + 12} Z`} o={0.14} />
        </g>
      );
    })}
  </g>
);

// Bụi lau sậy: thân mảnh nghiêng, lá dài rủ, bông lau trắng ở ngọn. so: số thân. Cao khoảng h.
export const LauSay: React.FC<{h?: number; so?: number; seed?: string}> = ({h = 300, so = 9, seed = 'ls'}) => (
  <g>
    {Array.from({length: so}, (_, i) => {
      const bx = (i - (so - 1) / 2) * 12, lean = (rd(`${seed}-l-${i}`) - 0.5) * 90, hi = h * (0.6 + rd(`${seed}-h-${i}`) * 0.4);
      const tx = bx + lean, ty = -hi;
      return (
        <g key={i}>
          <Ke d={`M ${bx} 0 Q ${bx + lean * 0.2} ${-hi * 0.6} ${tx} ${ty}`} f={M.treToi} w={3.5} o={1} />
          <K d={`M ${bx} ${-hi * 0.35} Q ${bx + (lean < 0 ? -1 : 1) * 70} ${-hi * 0.5} ${bx + (lean < 0 ? -1 : 1) * 110} ${-hi * 0.2} Q ${bx + (lean < 0 ? -1 : 1) * 50} ${-hi * 0.4} ${bx} ${-hi * 0.3} Z`} f={i % 2 ? M.la : M.cay} net={1.8} />
          <K d={`M ${tx} ${ty + 6} Q ${tx - 12} ${ty - 30} ${tx + lean * 0.05} ${ty - 70} Q ${tx + 14} ${ty - 30} ${tx} ${ty + 6} Z`} f={i % 2 ? '#d9d2bc' : '#c8bea0'} net={1.8} />
        </g>
      );
    })}
  </g>
);

// Cây gạo: thân thẳng to có gai nón, từng tầng cành ngang trơ lá, hoa đỏ ở đầu cành. Cao khoảng h.
export const CayGao: React.FC<{h?: number; seed?: string; hoa?: boolean}> = ({h = 760, seed = 'gao', hoa = true}) => {
  const tang = [0.46, 0.58, 0.7, 0.82, 0.93];
  return (
    <g>
      <K d={`M -78 8 Q -44 -10 -38 -150 Q -30 ${-h * 0.5} -12 ${-h} L 12 ${-h} Q 30 ${-h * 0.5} 38 -150 Q 44 -10 78 8 Z`} f="#6e5b4c" />
      <Mang d={`M 4 ${-h} L 12 ${-h} Q 30 ${-h * 0.5} 38 -150 Q 44 -10 78 8 H 4 Z`} o={0.15} />
      {Array.from({length: 18}, (_, i) => {
        const y = -40 - i * ((h - 120) / 18), s = i % 2 ? 1 : -1, w = 38 - i * 0.7;
        return <K key={i} d={`M ${s * w} ${y} l ${s * 14} -8 l ${-s * 2} 12 Z`} f="#8a7664" net={1.8} />;
      })}
      {tang.map((t, i) => (
        [-1, 1].map((s) => {
          const y = -h * t, len = (200 - i * 22) * (0.85 + rd(`${seed}-${i}-${s}`) * 0.3), xe = s * len, ye = y - 40 - i * 4;
          return (
            <g key={`${i}${s}`}>
              <Ke d={`M 0 ${y + 10} Q ${s * len * 0.45} ${y + 6} ${xe} ${ye}`} f={M.goToi} w={16 - i * 2} o={1} />
              <Ke d={`M ${s * len * 0.6} ${y - 4} q ${s * 30} -50 ${s * 56} -64`} f={M.goToi} w={7} o={1} />
              {hoa ? (
                <g>
                  {[[0, 0], [16, -12], [-14, -10], [8, 14], [-18, 12]].map(([dx, dy], k) => <Tron key={k} cx={xe + dx} cy={ye + dy} r={11} ry={9} f="#b8382c" net={2} />)}
                  <Tron cx={xe + s * len * 0.35 + s * 56 - s * len * 0.35} cy={y - 68} r={9} ry={7} f="#b8382c" net={2} />
                </g>
              ) : null}
            </g>
          );
        })
      ))}
      <Ke d={`M 0 ${-h} V ${-h - 60}`} f={M.goToi} w={10} o={1} />
      {hoa ? [[-70, -h - 20], [60, -h - 40], [-30, -h - 70]].map(([x, y], k) => <Tron key={k} cx={x} cy={y} r={11} ry={9} f="#b8382c" net={2} />) : null}
    </g>
  );
};

// ---------------------------------------------------------------- thác, hang
// Thác nước: dải nước trắng đổ từ đỉnh vách xuống, loe dần, có vệt dội và bọt tung chân thác. Gốc: giữa chân thác. Cao `cao`.
export const ThacNuoc: React.FC<{w?: number; cao?: number}> = ({w = 200, cao = 520}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <K d={`M ${-w * 0.3} ${-cao} L ${w * 0.3} ${-cao} Q ${w * 0.34} ${-cao * 0.5} ${w * 0.5} -20 L ${-w * 0.5} -20 Q ${-w * 0.34} ${-cao * 0.5} ${-w * 0.3} ${-cao} Z`} f="#dfe9ec" />
      <Mang d={`M ${-w * 0.3} ${-cao} L ${-w * 0.1} ${-cao} Q ${-w * 0.14} ${-cao * 0.5} ${-w * 0.2} -20 L ${-w * 0.5} -20 Q ${-w * 0.34} ${-cao * 0.5} ${-w * 0.3} ${-cao} Z`} o={0.1} />
      {Array.from({length: 9}, (_, i) => {
        const t = (i - 4) / 4, y0 = -cao + ((frame * (6 + i) + i * 53) % cao);
        return <Ke key={i} d={`M ${t * w * 0.26} ${y0} v ${50 + (i % 3) * 24}`} f="#8fa9b4" w={3} o={0.45} />;
      })}
      <Tron cx={0} cy={-18} r={w * 0.62} ry={34} f="#eef3f4" o={0.8} khongVien />
      {[-0.5, -0.2, 0.2, 0.5].map((t, i) => <Tron key={i} cx={t * w} cy={-40 - (i % 2) * 24} r={22 + (i % 2) * 8} ry={18} f="#fff" khongVien o={0.7} />)}
    </g>
  );
};

// Cửa hang động: khối đá, vòm miệng hang tối, nhũ đá rủ xuống, măng đá nhô lên, dây leo. Cao khoảng h, rộng khoảng w.
export const CuaHang: React.FC<{w?: number; h?: number}> = ({w = 640, h = 520}) => (
  <g>
    <K d={`M ${-w * 0.78} 0 Q ${-w * 0.82} ${-h * 0.7} ${-w * 0.42} ${-h * 1.02} Q ${-w * 0.1} ${-h * 1.2} ${w * 0.22} ${-h * 1.1} Q ${w * 0.7} ${-h * 0.9} ${w * 0.8} 0 Z`} f={M.kimToi} />
    <Mang d={`M ${w * 0.22} ${-h * 1.1} Q ${w * 0.7} ${-h * 0.9} ${w * 0.8} 0 H ${w * 0.3} Q ${w * 0.4} ${-h * 0.6} ${w * 0.22} ${-h * 1.1} Z`} o={0.15} />
    <K d={`M ${-w * 0.34} 0 V ${-h * 0.52} Q ${-w * 0.34} ${-h * 0.86} 0 ${-h * 0.9} Q ${w * 0.34} ${-h * 0.86} ${w * 0.34} ${-h * 0.52} V 0 Z`} f="#17141b" net={4} />
    <K d={`M ${-w * 0.24} 0 V ${-h * 0.46} Q ${-w * 0.24} ${-h * 0.7} 0 ${-h * 0.74} Q ${w * 0.24} ${-h * 0.7} ${w * 0.24} ${-h * 0.46} V 0 Z`} f="#0c0a10" khongVien />
    {[-0.28, -0.2, -0.08, 0.06, 0.18, 0.27].map((t, i) => {
      const x = w * t, top = -h * (0.88 - Math.abs(t) * 0.9 + (i % 2) * 0.02), l = 40 + (i % 3) * 22;
      return <K key={i} d={`M ${x - 18} ${top + 4} L ${x} ${top + l} L ${x + 18} ${top + 4} Z`} f={M.kim} net={2.5} />;
    })}
    {[-0.22, -0.05, 0.14, 0.26].map((t, i) => <K key={i} d={`M ${w * t - 16} 0 L ${w * t} ${-34 - (i % 2) * 26} L ${w * t + 16} 0 Z`} f={M.kim} net={2.5} />)}
    <K d={`M ${-w * 0.36} 0 V ${-h * 0.5} M ${w * 0.36} 0 V ${-h * 0.5}`} f="none" net={5} />
    {Array.from({length: 7}, (_, i) => <Ke key={i} d={`M ${-w * 0.3 + i * w * 0.1} ${-h * (0.88 - Math.abs(i - 3) * 0.05)} q ${(i % 2 ? 6 : -6)} 40 0 ${70 + (i % 3) * 30}`} f={M.cayToi} w={4} o={0.9} />)}
    {[[-0.55, 0.62], [0.52, 0.5], [-0.62, 0.3], [0.6, 0.2]].map(([a, b], i) => <Ke key={i} d={`M ${w * a} ${-h * b} l 40 -16 l 26 40 l 44 10`} w={3} o={0.4} />)}
  </g>
);

// ---------------------------------------------------------------- công trình
// Đống gạch xếp: các lớp gạch lệch nhau, rộng w, cao h.
export const DongGach: React.FC<{w?: number; h?: number; seed?: string}> = ({w = 200, h = 110, seed = 'dg'}) => {
  const hang = Math.max(2, Math.round(h / 22));
  return (
    <g>
      {Array.from({length: hang}, (_, r) => {
        const n = Math.round(w / 46) - (r > hang - 2 ? 1 : 0), off = (r % 2) * 14;
        return Array.from({length: n}, (_, i) => (
          <Hcn key={`${r}-${i}`} x={-w / 2 + off + i * 46 + (rd(`${seed}-${r}-${i}`) - 0.5) * 4} y={-(r + 1) * 22} w={44} h={21} f={(r + i) % 3 ? M.gach : M.gachToi} net={2} />
        ));
      })}
    </g>
  );
};

// Lò gạch bỏ hoang: thân lò vòm gạch có ba cửa tối, ống khói cao bên phải, mái sập, cỏ mọc. Rộng khoảng 760, cao khoảng 820.
export const LoGach: React.FC = () => {
  const m = useMau();
  return (
    <g>
      <K d="M 150 0 L 175 -640 L 255 -640 L 280 0 Z" f={M.gach} />
      <Mang d="M 230 0 L 245 -640 L 255 -640 L 280 0 Z" o={0.15} />
      {Array.from({length: 11}, (_, i) => <Ke key={i} d={`M ${152 + i * 2} ${-i * 58 - 20} H ${278 - i * 2}`} f={M.vua} w={2.5} o={0.5} />)}
      <Hcn x={166} y={-668} w={98} h={30} f={M.gachToi} />
      <K d="M 176 -668 L 190 -690 L 206 -672 L 226 -698 L 246 -672 L 254 -668 Z" f={M.gachToi} net={2.5} />
      <K d="M -330 0 L -300 -190 Q -240 -250 -120 -246 L 60 -256 Q 170 -250 200 -190 L 230 0 Z" f={M.gach} />
      <Mang d="M 60 -256 Q 170 -250 200 -190 L 230 0 H 60 Z" o={0.14} />
      {Array.from({length: 5}, (_, i) => <Ke key={i} d={`M ${-312 + i * 6} ${-30 - i * 40} Q 0 ${-50 - i * 44} ${216 - i * 8} ${-30 - i * 40}`} f={M.vua} w={2.5} o={0.5} />)}
      {[-190, -20, 150].map((x, i) => (
        <g key={i}>
          <K d={`M ${x - 52} 0 V ${-96} Q ${x - 52} ${-160} ${x} ${-164} Q ${x + 52} ${-160} ${x + 52} -96 V 0 Z`} f={M.gachToi} net={4} />
          <K d={`M ${x - 38} 0 V ${-96} Q ${x - 38} ${-146} ${x} ${-150} Q ${x + 38} ${-146} ${x + 38} -96 V 0 Z`} f={m.dem ? '#17141b' : M.toi} khongVien />
        </g>
      ))}
      <K d="M -300 -190 L -280 -250 L -240 -232 L -218 -262 L -190 -240 Z" f={M.gachToi} net={2.5} />
      <g transform="translate(-160 -246)">{[-60, -20, 30].map((x, i) => <Ke key={i} d={`M ${x} 0 q ${(i - 1) * 6} -26 ${(i - 1) * 4} -50`} f={M.cayToi} w={4} o={1} />)}</g>
    </g>
  );
};

// ---------------------------------------------------------------- đường
// Đường ray thu về chân trời (vx, vy): đá dăm, hai thanh ray, tà vẹt xếp thưa dần. yb: đáy khung, wb: rộng nền đá ở đáy.
export const DuongRay: React.FC<{vx?: number; vy: number; yb?: number; wb?: number}> = ({vx = 960, vy, yb = 1140, wb = 1700}) => {
  const hw = (y: number) => (wb / 2) * ((y - vy) / (yb - vy));
  const sl: React.ReactNode[] = [];
  for (let j = -6; j < 90; j++) {
    const t = 1 / (1 + 0.1 * j + 0.0016 * j * j);
    const y = vy + (yb - vy) * t;
    if (y > 1180 || t < 0.04) continue;
    const w = hw(y) * 0.82, th = 5 + 20 * t;
    sl.push(<Hcn key={j} x={vx - w} y={y - th} w={w * 2} h={th} f={M.goToi} net={1.5} />);
  }
  return (
    <g>
      <K d={`M ${vx - 5} ${vy} L ${vx + 5} ${vy} L ${vx + wb / 2} ${yb} L ${vx - wb / 2} ${yb} Z`} f={M.sanToi} />
      {sl}
      {[-0.4, 0.4].map((s) => (
        <K key={s} d={`M ${vx + s * 3 - 1.5} ${vy} L ${vx + s * 3 + 1.5} ${vy} L ${vx + s * wb / 2 + 8} ${yb} L ${vx + s * wb / 2 - 8} ${yb} Z`} f={M.kim} net={2} />
      ))}
    </g>
  );
};

// Biển báo chữ X giao cắt đường sắt: cột, hai thanh chéo trắng viền đỏ. Cao khoảng h.
export const BienChuX: React.FC<{h?: number}> = ({h = 360}) => (
  <g>
    <Hcn x={-6} y={-h} w={12} h={h} f={M.kim} net={2.5} />
    {[-1, 1].map((s) => <K key={s} d={`M ${-s * 80 - 12} ${-h + 20} L ${s * 80 - 12} ${-h + 160} L ${s * 80 + 12} ${-h + 160} L ${-s * 80 + 12} ${-h + 20} Z`} f="#ece6d6" net={3} />)}
    {[-1, 1].map((s) => <K key={`d${s}`} d={`M ${-s * 62} ${-h + 28} L ${s * 62} ${-h + 152}`} f="none" net={2} o={0.5} />)}
    <Hcn x={-26} y={-h + 80} w={52} h={16} f={M.do} net={2} />
    <Tron cx={-30} cy={-h + 190} r={9} f={M.do} net={2} />
    <Tron cx={30} cy={-h + 190} r={9} f={M.do} net={2} />
    <Hcn x={-34} y={-h + 176} w={68} h={30} r={6} f={M.kimToi} net={2} />
  </g>
);

// Mặt đường nhựa thu về chân trời (vx, vy): lề đất hai bên, vạch trắng đứt đoạn ở giữa, vạch mép. wb: nửa rộng mặt đường ở đáy khung.
export const MatDuong: React.FC<{vx: number; vy: number; yb?: number; wb?: number}> = ({vx, vy, yb = 1140, wb = 900}) => {
  const vach: React.ReactNode[] = [];
  for (let j = -6; j < 60; j++) {
    const t = 1 / (1 + 0.16 * j + 0.0022 * j * j);
    const t2 = 1 / (1 + 0.16 * (j + 0.55) + 0.0022 * (j + 0.55) * (j + 0.55));
    if (t < 0.04 || t > 1.4) continue;
    const y1 = vy + (yb - vy) * t2, y2 = vy + (yb - vy) * t;
    const w1 = 4 + 16 * t2, w2 = 4 + 16 * t;
    vach.push(<K key={j} d={`M ${vx - w1} ${y1} L ${vx + w1} ${y1} L ${vx + w2} ${y2} L ${vx - w2} ${y2} Z`} f="#e8e2cc" khongVien />);
  }
  return (
    <g>
      <K d={`M ${vx - 8} ${vy} L ${vx + 8} ${vy} L ${vx + wb + 60} ${yb} L ${vx - wb - 60} ${yb} Z`} f="#8d8576" />
      <K d={`M ${vx - 6} ${vy} L ${vx + 6} ${vy} L ${vx + wb} ${yb} L ${vx - wb} ${yb} Z`} f="#4a4a52" />
      {[-1, 1].map((s) => <K key={s} d={`M ${vx + s * 6} ${vy} L ${vx + s * 9} ${vy} L ${vx + s * wb * 0.93 + s * 14} ${yb} L ${vx + s * wb * 0.93} ${yb} Z`} f="#e8e2cc" khongVien o={0.85} />)}
      {vach}
      <Mang d={`M ${vx - 6} ${vy} L ${vx + 6} ${vy} L ${vx + wb} ${yb} L ${vx + 100} ${yb} Z`} o={0.1} />
    </g>
  );
};

// Cột cây số: thân đá trắng vòm tròn, nửa trên sơn đỏ, chân đất. Cao khoảng h.
export const CotKm: React.FC<{h?: number}> = ({h = 170}) => (
  <g>
    <K d={`M -34 0 V ${-h + 34} Q -34 ${-h} 0 ${-h} Q 34 ${-h} 34 ${-h + 34} V 0 Z`} f="#e6e1d2" />
    <K d={`M -34 ${-h * 0.58} V ${-h + 34} Q -34 ${-h} 0 ${-h} Q 34 ${-h} 34 ${-h + 34} V ${-h * 0.58} Z`} f={M.do} />
    <Mang d={`M 10 ${-h} Q 34 ${-h} 34 ${-h + 34} V 0 H 10 Z`} o={0.14} />
    <Hcn x={-16} y={-h * 0.48} w={32} h={5} f={M.kimToi} khongVien o={0.7} />
    <Hcn x={-12} y={-h * 0.38} w={24} h={5} f={M.kimToi} khongVien o={0.7} />
    <Hcn x={-42} y={-8} w={84} h={10} r={3} f={C.daToi} net={2.5} />
  </g>
);

// Xe từ xa chạy tới (nhìn trực diện): thân hộp, kính, hai đèn pha. Rộng khoảng 200.
export const XaXe: React.FC = () => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-100} y={-70} w={200} h={52} r={14} f="#3a3d48" net={2.5} />
      <K d="M -70 -70 L -52 -112 H 52 L 70 -70 Z" f="#2a2d38" net={2.5} />
      <K d="M -56 -74 L -44 -104 H 44 L 56 -74 Z" f={m.dem ? '#141a28' : '#8fa6b8'} khongVien />
      {[-72, 72].map((x) => <Tron key={x} cx={x} cy={-48} r={16} ry={12} f="#fff6d0" sang net={2} />)}
      <Hcn x={-60} y={-30} w={120} h={10} r={4} f={M.kimToi} khongVien />
    </g>
  );
};

// Cờ phướn rách: cột tre, dải vải dài tả tơi bay nghiêng. Cao khoảng h.
export const CoPhuon: React.FC<{h?: number; mau?: string; seed?: string}> = ({h = 360, mau = M.giayToi, seed = 'cp'}) => (
  <g>
    <K d={`M -4 0 L -3 ${-h} L 3 ${-h} L 4 0 Z`} f={M.treToi} net={2} />
    <K d={`M 3 ${-h + 10} Q 60 ${-h + 8} 112 ${-h + 36} L 96 ${-h + 52} L 112 ${-h + 74} L 84 ${-h + 80} L 100 ${-h + 106} Q 50 ${-h + 100} 3 ${-h + 92} Z`} f={mau} net={2.5} />
    <Mang d={`M 3 ${-h + 10} Q 60 ${-h + 8} 112 ${-h + 36} L 3 ${-h + 50} Z`} o={0.14} />
    {[0, 1, 2].map((i) => <Ke key={i} d={`M ${12 + i * 12} ${-h + 30 + i * 20} q 30 -4 ${40 - i * 8} 6`} w={2} o={0.4} />)}
    <Ke d={`M 0 ${-h + 94} q -10 40 4 60 M 0 ${-h + 92} q 14 30 6 70`} f={mau} w={5} o={0.9} />
  </g>
);
