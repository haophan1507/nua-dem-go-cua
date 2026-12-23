// Khối thiên nhiên ngoài trời: tre, cây đa, chuối, cỏ, lúa, sen, nước, núi xa, đường đất, đá, đom đóm.
// Chỉ khai màu gốc ban ngày; bảng màu tự đổi theo giờ và thời tiết. Gốc khối ở giữa đáy (trừ khi ghi khác).
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';

export const C = {
  co: '#6f9a4e', coToi: '#4f7a3a', dat: '#8a6a48', datToi: '#6e5238', datSang: '#a58560',
  nuoc: '#7fa3b4', nuocToi: '#5f8598', lua: '#a5be5c', luaToi: '#86a443', luaChin: '#c9b45a',
  sen: '#4f7f55', senToi: '#3c6444', hoaSen: '#e9a9bb', nui: '#7d93a3', cat: '#c4b08a',
  da: '#9a9a94', daToi: '#74746f', rom: '#cdb26a', romToi: '#a88e4e', xanhRung: '#3f6a48',
};

const rd = (s: string) => random(s);

// ---------------------------------------------------------------- núi, dãy cây xa
// Dải núi xa: mép lượn mềm, mờ dần (o) để hòa vào trời. y: chân núi.
export const NuiXa: React.FC<{y: number; cao?: number; seed?: string; f?: string; o?: number; x0?: number; x1?: number; buoc?: number}> = ({y, cao = 160, seed = 'nui', f = C.nui, o = 0.6, x0 = -100, x1 = 2020, buoc = 170}) => {
  const n = Math.ceil((x1 - x0) / buoc) + 1;
  const p = Array.from({length: n + 1}, (_, i): [number, number] => [x0 + i * buoc, y - cao * (0.3 + rd(`${seed}-${i}`) * 0.7)]);
  let d = `M ${x0} ${y} L ${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < n; i++) d += ` Q ${p[i][0]} ${p[i][1]} ${(p[i][0] + p[i + 1][0]) / 2} ${(p[i][1] + p[i + 1][1]) / 2}`;
  d += ` L ${x1} ${y} Z`;
  return <K d={d} f={f} o={o} khongVien />;
};

// Dãy cây xa: các mảng tán tròn nối nhau, không viền. y: chân dãy, cao: chiều cao tán.
export const DayCayXa: React.FC<{y: number; cao?: number; seed?: string; f?: string; o?: number; x0?: number; x1?: number}> = ({y, cao = 200, seed = 'cx', f = M.cayToi, o = 0.85, x0 = -100, x1 = 2020}) => {
  const b: React.ReactNode[] = [];
  let x = x0, i = 0;
  while (x < x1 + 100) {
    const r = 50 + rd(`${seed}-r-${i}`) * 70, h = cao * (0.45 + rd(`${seed}-h-${i}`) * 0.55);
    b.push(<ellipse key={i} cx={x} cy={y - h + r * 0.8} rx={r} ry={r * 0.85} />);
    x += r * (0.9 + rd(`${seed}-d-${i}`) * 0.5); i++;
  }
  const m = useMau();
  return (
    <g opacity={o} fill={m(f)}>
      {b}
      <rect x={x0 - 100} y={y - 30} width={x1 - x0 + 300} height={40} />
    </g>
  );
};

// Bụi tre xa: bóng đen răng cưa (đỉnh lá nhọn), rẻ, dùng cho lũy tre phía sau. y: chân.
export const BuiTreXa: React.FC<{x0: number; x1: number; y: number; cao?: number; seed?: string; f?: string; o?: number}> = ({x0, x1, y, cao = 300, seed = 'bt', f = M.cayToi, o = 0.9}) => {
  let d = `M ${x0} ${y}`;
  let x = x0, i = 0;
  const h0 = cao * 0.6;
  d += ` L ${x0} ${y - h0}`;
  while (x < x1) {
    const dx = 14 + rd(`${seed}-d-${i}`) * 26, h = h0 + (rd(`${seed}-h-${i}`) - 0.3) * cao * 0.5 * (0.5 + 0.5 * Math.sin(x / 190 + rd(seed) * 6) + 0.4);
    d += ` L ${x + dx * 0.5} ${y - h} L ${x + dx} ${y - h + 18 + rd(`${seed}-v-${i}`) * 22}`;
    x += dx; i++;
  }
  d += ` L ${x1} ${y} Z`;
  return <K d={d} f={f} o={o} khongVien />;
};

// ---------------------------------------------------------------- lá
// Lá thon chĩa sang phải từ gốc (0,0), dài l, rộng w
const La: React.FC<{x: number; y: number; g: number; l: number; w?: number; f: string; net?: number}> = ({x, y, g, l, w = 9, f, net = 2}) => (
  <g transform={`translate(${x} ${y}) rotate(${g})`}>
    <K d={`M 0 0 Q ${l * 0.5} ${-w} ${l} 0 Q ${l * 0.5} ${w} 0 0 Z`} f={f} net={net} />
  </g>
);

// Một khóm tre: so thân, cao h, lá ở ngọn. nghieng: độ ngả chung (px ở ngọn).
export const CayTre: React.FC<{h?: number; so?: number; seed?: string; nghieng?: number; w?: number; la?: boolean}> = ({h = 520, so = 5, seed = 'tre', nghieng = 0, w = 14, la = true}) => (
  <g>
    {Array.from({length: so}, (_, i) => {
      const bx = (i - (so - 1) / 2) * w * 1.8 + (rd(`${seed}-b-${i}`) - 0.5) * 10;
      const lean = (rd(`${seed}-l-${i}`) - 0.5) * 70 + nghieng;
      const hi = h * (0.72 + rd(`${seed}-h-${i}`) * 0.28);
      const xa = (y: number) => bx + lean * (y / hi);
      const nut: number[] = [];
      for (let y = 60 + rd(`${seed}-n-${i}`) * 30; y < hi - 20; y += 62 + rd(`${seed}-nn-${i}-${y | 0}`) * 24) nut.push(y);
      const mauThan = i % 2 ? M.tre : M.treToi;
      return (
        <g key={i}>
          <K d={`M ${bx - w / 2} 0 L ${xa(hi) - w * 0.32} ${-hi} L ${xa(hi) + w * 0.32} ${-hi} L ${bx + w / 2} 0 Z`} f={mauThan === M.tre ? M.cay : M.cayToi} net={2.5} />
          {nut.map((y, k) => <Ke key={k} d={`M ${xa(y) - w * 0.45} ${-y} h ${w * 0.9}`} w={3} o={0.7} />)}
          {la ? [0, 1, 2].map((c) => {
            const ty = hi * (1 - c * 0.16), tx = xa(ty);
            return (
              <g key={c}>
                {[-150, -115, -75, -35, -170, -10].slice(0, c === 0 ? 6 : 4).map((g, k) => (
                  <La key={k} x={tx} y={-ty} g={g + (rd(`${seed}-g-${i}-${c}-${k}`) - 0.5) * 40} l={70 + rd(`${seed}-ll-${i}-${c}-${k}`) * 40} w={7} f={(c + k) % 2 ? M.cayToi : M.la} net={1.8} />
                ))}
              </g>
            );
          }) : null}
        </g>
      );
    })}
  </g>
);

// Lũy tre gần: nhiều khóm đứng cạnh nhau từ x0 tới x1, chân ở y
export const LuyTre: React.FC<{x0: number; x1: number; y: number; cao?: number; seed?: string; mat?: number}> = ({x0, x1, y, cao = 560, seed = 'luy', mat = 120}) => {
  const n = Math.max(1, Math.round((x1 - x0) / mat));
  return (
    <g>
      {Array.from({length: n + 1}, (_, i) => (
        <g key={i} transform={`translate(${x0 + ((x1 - x0) * i) / n + (rd(`${seed}-x-${i}`) - 0.5) * 40} ${y + (rd(`${seed}-y-${i}`) - 0.5) * 24})`}>
          <CayTre h={cao * (0.75 + rd(`${seed}-h-${i}`) * 0.35)} so={4} seed={`${seed}-${i}`} nghieng={(rd(`${seed}-n-${i}`) - 0.5) * 80} w={13} />
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- cây lớn
// Thân cây đa: gốc xòe rễ, thân to, rễ phụ thả dài. Cao h tính tới chỗ tán. tan: vẽ tán lá hay không.
export const CayDa: React.FC<{h?: number; bw?: number; tan?: boolean; tanR?: number; seed?: string; reTha?: number}> = ({h = 440, bw = 170, tan = true, tanR = 420, seed = 'da', reTha = 6}) => (
  <g>
    <K d={`M ${-bw / 2 - 120} 6 Q ${-bw / 2 - 20} -10 ${-bw / 2 + 10} -130 Q ${-bw / 2 - 10} ${-h * 0.6} ${-bw / 2 - 40} ${-h} L ${bw / 2 + 40} ${-h} Q ${bw / 2 + 10} ${-h * 0.6} ${bw / 2 - 10} -130 Q ${bw / 2 + 20} -10 ${bw / 2 + 130} 6 Q ${bw / 2 + 20} 20 0 14 Q ${-bw / 2 - 20} 20 ${-bw / 2 - 120} 6 Z`} f={M.goToi} />
    <Mang d={`M ${bw * 0.1} ${-h} L ${bw / 2 + 40} ${-h} Q ${bw / 2 + 10} ${-h * 0.6} ${bw / 2 - 10} -130 Q ${bw / 2 + 20} -10 ${bw / 2 + 130} 6 L ${bw * 0.2} 6 Z`} o={0.15} />
    {[-0.3, -0.05, 0.22].map((t, i) => <Ke key={i} d={`M ${bw * t} -20 Q ${bw * t + 14} ${-h * 0.4} ${bw * t - 6} ${-h * 0.85}`} w={3} o={0.45} />)}
    {[-1, 1].map((s) => <K key={s} d={`M ${s * (bw / 2 + 10)} -110 Q ${s * (bw / 2 + 110)} -90 ${s * (bw / 2 + 170)} 0`} f="none" net={5} />)}
    {tan ? <TanCay h={h} r={tanR} seed={seed} reTha={reTha} /> : null}
  </g>
);

// Tán lá: nhiều mảng tròn chồng nhau phía trên (0, -h), cộng rễ thả
export const TanCay: React.FC<{h: number; r?: number; seed?: string; reTha?: number; f?: string; f2?: string}> = ({h, r = 420, seed = 'tan', reTha = 6, f = M.cayToi, f2 = M.cay}) => (
  <g>
    {Array.from({length: 9}, (_, i) => {
      const a = (i / 9) * Math.PI * 2 + 0.4, rr = r * (0.38 + rd(`${seed}-r-${i}`) * 0.2), d = r * 0.5 * (i === 0 ? 0 : 1);
      return <Tron key={i} cx={Math.cos(a) * d * 1.3} cy={-h - 60 + Math.sin(a) * d * 0.55} r={rr} ry={rr * 0.72} f={i % 3 === 0 ? f2 : f} />;
    })}
    {Array.from({length: 7}, (_, i) => {
      const a = i * 2.1, x = Math.cos(a) * r * 0.5, y = -h - 60 + Math.sin(a) * r * 0.2;
      return <Tron key={`s${i}`} cx={x} cy={y} r={r * 0.2} ry={r * 0.14} f={f} khongVien o={0.5} />;
    })}
    {Array.from({length: reTha}, (_, i) => {
      const x = (i - (reTha - 1) / 2) * (r * 0.32) + (rd(`${seed}-rx-${i}`) - 0.5) * 40, l = 160 + rd(`${seed}-rl-${i}`) * 200;
      return <Ke key={`r${i}`} d={`M ${x} ${-h + 10} q 10 ${l * 0.5} ${(rd(`${seed}-rq-${i}`) - 0.5) * 30} ${l}`} f={M.goToi} w={4} o={0.9} />;
    })}
  </g>
);

// Cây khô: thân và cành chẻ ba tầng, không lá. Cao khoảng h.
export const CayKho: React.FC<{h?: number; seed?: string; w?: number}> = ({h = 420, seed = 'kho', w = 30}) => {
  const out: React.ReactNode[] = [];
  const cay = (x: number, y: number, g: number, l: number, ww: number, t: number, k: string) => {
    const x2 = x + Math.sin((g * Math.PI) / 180) * l, y2 = y - Math.cos((g * Math.PI) / 180) * l;
    out.push(<K key={k} d={`M ${x - ww / 2} ${y} L ${x2 - ww * 0.3} ${y2} L ${x2 + ww * 0.3} ${y2} L ${x + ww / 2} ${y} Z`} f={M.goToi} net={2.5} />);
    if (t < 3) {
      cay(x2, y2, g - 25 - rd(`${seed}-a-${k}`) * 20, l * 0.72, ww * 0.62, t + 1, `${k}a`);
      cay(x2, y2, g + 25 + rd(`${seed}-b-${k}`) * 20, l * 0.7, ww * 0.62, t + 1, `${k}b`);
      if (t === 0) cay(x + (x2 - x) * 0.5, y + (y2 - y) * 0.5, g + 55, l * 0.5, ww * 0.55, t + 2, `${k}c`);
    }
  };
  cay(0, 0, 0, h * 0.42, w, 0, 'r');
  return <g>{out}</g>;
};

// Thân cây rừng cao, chỉ thấy thân (tán ngoài khung). h lớn, rộng w; rễ xòe ở gốc.
export const ThanCay: React.FC<{h?: number; w?: number; f?: string; seed?: string}> = ({h = 1000, w = 120, f = M.goToi, seed = 'tc'}) => (
  <g>
    <K d={`M ${-w / 2 - 50} 6 Q ${-w / 2 - 6} -10 ${-w / 2} -80 L ${-w * 0.42} ${-h} L ${w * 0.42} ${-h} L ${w / 2} -80 Q ${w / 2 + 6} -10 ${w / 2 + 50} 6 Z`} f={f} />
    <Mang d={`M ${w * 0.1} ${-h} L ${w * 0.42} ${-h} L ${w / 2} -80 Q ${w / 2 + 6} -10 ${w / 2 + 50} 6 L ${w * 0.1} 6 Z`} o={0.15} />
    {[-0.22, 0.08].map((t, i) => <Ke key={i} d={`M ${w * t} -30 Q ${w * t + 10} ${-h * 0.4} ${w * t - 8} ${-h * 0.9}`} w={3} o={0.4} />)}
    <Tron cx={w * 0.12 * (rd(seed) - 0.5)} cy={-h * 0.3} r={w * 0.1} ry={w * 0.17} f={M.toi} khongVien o={0.35} />
  </g>
);

// Một tàu chuối: cuống dài cong lên rồi bản lá to rủ xuống, mép rách từng dải. dir: -1 trái, 1 phải. Gốc (0,0) là ngọn thân.
const TauChuoi: React.FC<{dir: number; reach: number; cuong: number; roi: number; rong: number; seed: string; f: string; ft: string}> = ({dir, reach, cuong, roi, rong, seed, f, ft}) => {
  const m = useMau();
  const P: [number, number][] = [[0, 0], [dir * reach * 0.04, -cuong], [dir * reach * 0.55, -cuong - reach * 0.32], [dir * reach, -cuong * 0.55 + roi * reach]];
  const bez = (t: number): [number, number] => {
    const u = 1 - t;
    return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]) as [number, number];
  };
  const tb = 0.3, n = 26;
  const rach = [0, 1, 2].map((i) => ({s: 0.18 + rd(`${seed}-rs-${i}`) * 0.65, ds: 0.05 + rd(`${seed}-rd-${i}`) * 0.05, ben: i % 2}));
  const tren: [number, number][] = [], duoi: [number, number][] = [], giua: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const t = tb + ((1 - tb) * i) / n, s = i / n;
    const c = bez(t), c2 = bez(Math.min(1, t + 0.01)), c1 = bez(Math.max(0, t - 0.01));
    const tx = c2[0] - c1[0], ty = c2[1] - c1[1], L = Math.hypot(tx, ty) || 1;
    const nx = -ty / L, ny = tx / L;
    let hw = rong * Math.pow(Math.sin(Math.PI * Math.min(1, s * 0.96 + 0.02)), 0.55) * (1 - 0.35 * s);
    let ht = hw, hd = hw;
    rach.forEach((r) => {
      const k = Math.max(0, 1 - Math.abs(s - r.s) / r.ds);
      if (r.ben) hd *= 1 - 0.85 * k; else ht *= 1 - 0.85 * k;
    });
    tren.push([c[0] - nx * ht, c[1] - ny * ht]);
    duoi.push([c[0] + nx * hd, c[1] + ny * hd]);
    giua.push(c);
  }
  const poly = (a: [number, number][], b: [number, number][]) => 'M ' + a.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ') + ' L ' + [...b].reverse().map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ') + ' Z';
  const cuongD = Array.from({length: 9}, (_, i) => bez((tb * i) / 8)).map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const gan = giua.filter((_, i) => i % 3 === 1 && i > 2 && i < n - 2);
  return (
    <g>
      <path d={cuongD} fill="none" stroke={m(ft)} strokeWidth={9} strokeLinecap="round" />
      <K d={poly(tren, duoi)} f={f} net={2.5} />
      <Mang d={poly(giua, duoi)} o={0.12} />
      <K d={'M ' + giua.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ')} f="none" net={3} o={0.7} />
      {gan.map((p, i) => (
        <Ke key={i} d={`M ${p[0]} ${p[1]} l ${dir * 10} ${(i % 2 ? -1 : 1) * 24}`} w={2} o={0.3} />
      ))}
    </g>
  );
};

// Cây chuối: thân giả to, vòng sẹo cuống lá, tàu lá to bản rách mép, cuống dài rủ cong. bap: buồng và bắp hoa tím rủ. Cao khoảng h.
export const CayChuoi: React.FC<{h?: number; seed?: string; ra?: number; bap?: boolean}> = ({h = 330, seed = 'chuoi', ra = 1, bap = false}) => {
  const th = h * 0.62;
  const tau: [number, number, number, number][] = [[-1, 1.0, 0.7, 0.05], [1, 0.95, 0.65, 0.1], [-1, 0.75, 1.0, -0.05], [1, 0.8, 1.05, -0.02], [-1, 0.55, 1.25, -0.15], [1, 0.5, 1.3, -0.12], [-1, 0.35, 1.5, -0.25], [1, 0.3, 1.5, -0.25]];
  return (
    <g>
      <K d={`M -30 0 Q -24 ${-th * 0.5} -19 ${-th} L 19 ${-th} Q 24 ${-th * 0.5} 30 0 Z`} f="#9bbd78" />
      <Mang d={`M 4 0 Q 12 ${-th * 0.5} 8 ${-th} L 19 ${-th} Q 24 ${-th * 0.5} 30 0 Z`} o={0.14} />
      {Array.from({length: Math.floor(th / 44)}, (_, i) => <Ke key={i} d={`M ${-27 + i * 1.5} ${-26 - i * 44} Q 0 ${-18 - i * 44} ${27 - i * 1.5} ${-26 - i * 44}`} f={M.cayToi} w={3} o={0.5} />)}
      <Tron cx={0} cy={-6} r={36} ry={9} f={M.cayToi} khongVien o={0.5} />
      {tau.map(([d, rr, co, ro], i) => (
        <g key={i} transform={`translate(${d * 6} ${-th + 8}) scale(${ra})`}>
          <TauChuoi dir={d} reach={(260 + rd(`${seed}-l-${i}`) * 60) * rr * (h / 330) * 1.05} cuong={70 * co + 20} roi={0.28 + ro + rd(`${seed}-r-${i}`) * 0.12} rong={58 + rd(`${seed}-w-${i}`) * 12} seed={`${seed}-t${i}`} f={i % 2 ? M.la : M.cay} ft={M.cayToi} />
        </g>
      ))}
      {bap ? (
        <g transform={`translate(22 ${-th + 24}) scale(${ra})`}>
          <Ke d="M 0 0 Q 36 30 30 100" f={M.cayToi} w={7} o={1} />
          <K d="M 16 100 Q 50 88 54 124 Q 44 176 30 188 Q 10 160 16 100 Z" f="#6a3a5e" net={2.5} />
          <Ke d="M 22 136 Q 36 124 50 132" w={2} o={0.4} />
        </g>
      ) : null}
    </g>
  );
};

// Cây cau: thân thẳng mảnh, vài tàu lá ở ngọn
export const CayCau: React.FC<{h?: number; seed?: string}> = ({h = 520, seed = 'cau'}) => (
  <g>
    <K d={`M -8 0 L -6 ${-h} L 6 ${-h} L 8 0 Z`} f={M.treToi} />
    {Array.from({length: 11}, (_, i) => <Ke key={i} d={`M -8 ${-i * (h / 11)} h 16`} w={2.5} o={0.5} />)}
    {[-170, -135, -100, -70, -35, -10].map((g, i) => <La key={i} x={0} y={-h} g={g + (rd(`${seed}-${i}`) - 0.5) * 20} l={120 + rd(`${seed}-l-${i}`) * 40} w={11} f={i % 2 ? M.cay : M.cayToi} />)}
  </g>
);

// ---------------------------------------------------------------- cỏ, đất, đá
// Một nhúm cỏ: so ngọn, cao h
export const Co: React.FC<{so?: number; h?: number; seed?: string; f?: string}> = ({so = 7, h = 50, seed = 'co', f = C.coToi}) => (
  <g>
    {Array.from({length: so}, (_, i) => {
      const x = (i - (so - 1) / 2) * 6, hi = h * (0.6 + rd(`${seed}-${i}`) * 0.5), d = (rd(`${seed}-d-${i}`) - 0.5) * hi * 0.8;
      return <Ke key={i} d={`M ${x} 0 Q ${x + d * 0.3} ${-hi * 0.6} ${x + d} ${-hi}`} f={f} w={4} o={1} />;
    })}
  </g>
);

// Dải cỏ rải theo đường nằm ngang từ x0 tới x1 ở độ cao y, mật độ n nhúm
export const RaiCo: React.FC<{x0: number; x1: number; y: number; n?: number; h?: number; seed?: string; dy?: number}> = ({x0, x1, y, n = 20, h = 46, seed = 'rco', dy = 30}) => (
  <g>
    {Array.from({length: n}, (_, i) => (
      <g key={i} transform={`translate(${x0 + rd(`${seed}-x-${i}`) * (x1 - x0)} ${y + (rd(`${seed}-y-${i}`) - 0.5) * dy})`}>
        <Co so={5} h={h * (0.6 + rd(`${seed}-h-${i}`) * 0.7)} seed={`${seed}-${i}`} f={i % 2 ? C.coToi : M.cayToi} />
      </g>
    ))}
  </g>
);

// Mặt đất phủ từ y xuống đáy khung: mép lượn nhẹ, vài vệt cỏ, đá nhỏ rải
export const MatDat: React.FC<{y: number; f?: string; seed?: string; vetco?: boolean; vet?: number}> = ({y, f = C.dat, seed = 'md', vetco = true, vet = 14}) => {
  const d = `M -100 ${y + 6} ` + Array.from({length: 12}, (_, i) => `Q ${-100 + i * 190 + 60} ${y - 6 + rd(`${seed}-e-${i}`) * 14} ${-100 + i * 190 + 190} ${y + 4}`).join(' ') + ' L 2020 1140 L -100 1140 Z';
  return (
    <g>
      <K d={d} f={f} />
      <Mang d={`M -100 ${y + 20} H 2020 V ${y + 90} H -100 Z`} o={0.1} />
      {Array.from({length: vet}, (_, i) => (
        <Ke key={i} d={`M ${-60 + rd(`${seed}-vx-${i}`) * 2080} ${y + 40 + rd(`${seed}-vy-${i}`) * (1100 - y - 60)} h ${30 + rd(`${seed}-vw-${i}`) * 60}`} o={0.28} />
      ))}
      {vetco ? <RaiCo x0={-60} x1={2000} y={y + 40} n={12} h={34} seed={`${seed}-co`} dy={Math.max(20, 1100 - y - 80)} /> : null}
    </g>
  );
};

// Đường đất thu nhỏ về xa: đỉnh (xt, yt) rộng wt, đáy (xb, yb) rộng wb, có vệt bánh xe
export const DuongDat: React.FC<{xt?: number; yt: number; wt?: number; xb?: number; yb?: number; wb?: number; f?: string}> = ({xt = 960, yt, wt = 80, xb = 960, yb = 1140, wb = 1500, f = C.datSang}) => (
  <g>
    <K d={`M ${xt - wt / 2} ${yt} L ${xt + wt / 2} ${yt} L ${xb + wb / 2} ${yb} L ${xb - wb / 2} ${yb} Z`} f={f} />
    {[-0.28, 0.28].map((t, i) => <Ke key={i} d={`M ${xt + wt * t} ${yt} L ${xb + wb * t} ${yb}`} w={4} o={0.3} />)}
    {Array.from({length: 7}, (_, i) => {
      const t = 0.12 + i * 0.13, y = yt + (yb - yt) * t * t, w = (wt + (wb - wt) * t * t) * 0.9;
      return <Ke key={i} d={`M ${xt + (xb - xt) * t * t - w * 0.15 + (i % 2) * w * 0.3} ${y} h ${w * 0.12}`} o={0.3} w={3} />;
    })}
  </g>
);

// Hòn đá: r là nửa rộng
export const Da: React.FC<{r?: number; seed?: string; f?: string}> = ({r = 40, seed = 'da', f = C.da}) => (
  <g>
    <K d={`M ${-r} 0 Q ${-r * 1.05} ${-r * 0.7} ${-r * 0.4} ${-r * 0.85} Q ${r * 0.3} ${-r * 1.0} ${r * 0.9} ${-r * 0.5} Q ${r * 1.1} ${-r * 0.1} ${r} 0 Z`} f={f} />
    <Mang d={`M ${r * 0.1} ${-r * 0.95} Q ${r * 0.8} ${-r * 0.8} ${r * 0.95} -${r * 0.3} L ${r} 0 L ${r * 0.1} 0 Z`} o={0.12} />
  </g>
);

// ---------------------------------------------------------------- đồng ruộng, nước
// Ruộng lúa phủ từ y1 tới y2: dải màu bậc ruộng, luống lúa chụm về giữa, bờ ruộng mảnh
export const RuongLua: React.FC<{y1: number; y2: number; seed?: string; chin?: boolean; xe?: number}> = ({y1, y2, seed = 'rl', chin = false, xe = 960}) => {
  const f1 = chin ? C.luaChin : C.lua, f2 = chin ? '#b09a48' : C.luaToi;
  const bands = 6;
  return (
    <g>
      <Hcn x={-100} y={y1} w={2120} h={y2 - y1} f={f1} khongVien />
      {Array.from({length: bands}, (_, i) => {
        const t0 = i / bands, t1 = (i + 0.55) / bands;
        const ya = y1 + (y2 - y1) * t0 * t0, yb = y1 + (y2 - y1) * t1 * t1;
        return <Hcn key={i} x={-100} y={ya} w={2120} h={yb - ya} f={f2} khongVien o={i % 2 ? 0.55 : 0.3} />;
      })}
      {Array.from({length: 44}, (_, i) => {
        const k = i - 22;
        return <Ke key={i} d={`M ${xe + k * 30} ${y1} L ${xe + k * 120} ${y2}`} f={M.cayToi} w={2.5} o={0.28} />;
      })}
      {Array.from({length: bands + 1}, (_, i) => {
        const y = y1 + (y2 - y1) * (i / bands) * (i / bands);
        return <Ke key={`b${i}`} d={`M -100 ${y} H 2020`} f={C.datToi} w={4 + i} o={0.45} />;
      })}
    </g>
  );
};

// Mặt nước phủ từ y1 tới y2: nền, vệt sóng ngang dài dần về gần, dải sáng nhạt ở xa
export const Nuoc: React.FC<{y1: number; y2: number; seed?: string; f?: string; x0?: number; x1?: number; vet?: number}> = ({y1, y2, seed = 'nuoc', f = C.nuoc, x0 = -100, x1 = 2020, vet = 36}) => (
  <g>
    <Hcn x={x0} y={y1} w={x1 - x0} h={y2 - y1} f={f} khongVien />
    <Hcn x={x0} y={y1} w={x1 - x0} h={(y2 - y1) * 0.18} f="#ffffff" khongVien o={0.1} />
    {Array.from({length: vet}, (_, i) => {
      const t = rd(`${seed}-t-${i}`), y = y1 + (y2 - y1) * (0.05 + t * 0.95), len = 40 + t * 160;
      return <Ke key={i} d={`M ${x0 + rd(`${seed}-x-${i}`) * (x1 - x0)} ${y} h ${len}`} f={C.nuocToi} w={3} o={0.4} />;
    })}
  </g>
);

// Lá sen nổi trên thân: tâm lá ở (0,0), thân thả xuống dài `th` vào nước. r: nửa rộng lá.
export const LaSen: React.FC<{r?: number; th?: number; seed?: string; nghieng?: number}> = ({r = 90, th = 120, seed = 'ls', nghieng = 0}) => (
  <g>
    <Ke d={`M ${nghieng} ${th} Q 0 ${th * 0.4} 0 0`} f={C.senToi} w={Math.max(3, r * 0.05)} o={1} />
    <Tron cx={0} cy={0} r={r} ry={r * 0.3} f={C.sen} />
    {Array.from({length: 7}, (_, i) => {
      const a = (i / 7) * Math.PI * 2 + rd(seed);
      return <Ke key={i} d={`M 0 0 L ${Math.cos(a) * r * 0.9} ${Math.sin(a) * r * 0.27}`} f={C.senToi} w={2} o={0.55} />;
    })}
    <Tron cx={0} cy={0} r={r * 0.07} ry={r * 0.025} f={C.senToi} khongVien />
  </g>
);

// Hoa sen hoặc nụ trên cuống cao h. nu: nụ khép (true) hay hoa nở (false). Gốc: chân cuống.
export const HoaSen: React.FC<{h?: number; nu?: boolean; to?: number}> = ({h = 200, nu = true, to = 1}) => (
  <g>
    <Ke d={`M 0 0 Q 8 ${-h * 0.5} 0 ${-h}`} f={C.senToi} w={5} o={1} />
    <g transform={`translate(0 ${-h}) scale(${to})`}>
      {nu ? (
        <K d="M 0 0 Q -26 -14 -20 -52 Q -8 -78 0 -86 Q 8 -78 20 -52 Q 26 -14 0 0 Z" f={C.hoaSen} />
      ) : (
        <g>
          <K d="M -8 0 Q -60 -10 -62 -50 Q -30 -40 -8 0 Z" f={C.hoaSen} />
          <K d="M 8 0 Q 60 -10 62 -50 Q 30 -40 8 0 Z" f={C.hoaSen} />
          <K d="M 0 0 Q -34 -20 -26 -76 Q 0 -90 26 -76 Q 34 -20 0 0 Z" f={C.hoaSen} />
          <Ke d="M 0 -6 V -70" w={2} o={0.4} />
        </g>
      )}
    </g>
  </g>
);

// Thảm sen: nhiều lá và vài hoa rải trong vùng, xa nhỏ gần to. y0: mặt nước xa, y1: gần.
export const ThamSen: React.FC<{x0: number; x1: number; y0: number; y1: number; so?: number; seed?: string; hoa?: number; rmax?: number}> = ({x0, x1, y0, y1, so = 24, seed = 'ts', hoa = 4, rmax = 130}) => {
  const it = Array.from({length: so}, (_, i) => ({t: rd(`${seed}-t-${i}`), x: x0 + rd(`${seed}-x-${i}`) * (x1 - x0), i})).sort((a, b) => a.t - b.t);
  return (
    <g>
      {it.map(({t, x, i}) => {
        const y = y0 + (y1 - y0) * t, s = 0.25 + t * 0.9;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g transform={`scale(${s})`}>
              {i < hoa ? <g transform="translate(50 20)"><HoaSen h={150 + rd(`${seed}-hh-${i}`) * 70} nu={i % 3 !== 0} /></g> : null}
              <LaSen r={rmax * (0.6 + rd(`${seed}-r-${i}`) * 0.5)} th={110} seed={`${seed}-${i}`} nghieng={(rd(`${seed}-n-${i}`) - 0.5) * 30} />
            </g>
          </g>
        );
      })}
    </g>
  );
};

// Đom đóm: chấm sáng trôi chậm, chỉ hiện về đêm khi trời không mưa
export const DomDom: React.FC<{so?: number; x0?: number; x1?: number; y0?: number; y1?: number; seed?: string}> = ({so = 14, x0 = 100, x1 = 1800, y0 = 500, y1 = 900, seed = 'dd'}) => {
  const m = useMau();
  const frame = useCurrentFrame();
  if (!m.dem || m.tt === 'mua') return null;
  return (
    <g>
      {Array.from({length: so}, (_, i) => {
        const ph = rd(`${seed}-p-${i}`) * 6.28;
        const x = x0 + rd(`${seed}-x-${i}`) * (x1 - x0) + Math.sin(frame * 0.02 + ph) * 40;
        const y = y0 + rd(`${seed}-y-${i}`) * (y1 - y0) + Math.cos(frame * 0.027 + ph * 1.7) * 26;
        const an = 0.35 + 0.65 * Math.max(0, Math.sin(frame * 0.07 + ph * 3));
        return (
          <g key={i} opacity={an}>
            <circle cx={x} cy={y} r={11} fill={m.sang('#d8f06a')} opacity={0.2} />
            <circle cx={x} cy={y} r={3.2} fill={m.sang('#f1ffb0')} />
          </g>
        );
      })}
    </g>
  );
};
