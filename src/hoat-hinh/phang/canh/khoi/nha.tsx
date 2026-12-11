// Khối kết cấu trong nhà: tường, trần, xà, cột, sàn, cửa, kệ, bàn. Tọa độ là tọa độ sân khấu 1920×1080
// (khung vẽ nền rộng hơn: x -96..2016, y -54..1134). Sàn chuẩn nơi tường gặp sàn: y 790; người đứng y 1030.
import React, {useId} from 'react';
import {random} from 'remotion';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang} from './ve';

const L = -100, R = 2020, T = -60, B = 1140;

// Tường trát vôi; `gach`: các mảng vôi bong lộ gạch [x, y, rộng, cao]
export const TuongTrong: React.FC<{y1?: number; mau?: string; mauToi?: string; gach?: [number, number, number, number][]; seed?: string}> = ({y1 = 790, mau = M.voi, mauToi = M.voiToi, gach = [], seed = 'tuong'}) => (
  <g>
    <Hcn x={L} y={T} w={R - L} h={y1 - T} f={mau} khongVien />
    <Mang d={`M ${L} ${y1 - 90} H ${R} V ${y1} H ${L} Z`} o={0.1} />
    {gach.map(([x, y, w, h], i) => <MangGach key={i} x={x} y={y} w={w} h={h} seed={`${seed}-${i}`} />)}
    {Array.from({length: 6}, (_, i) => {
      const x = L + random(`${seed}-vet-${i}`) * (R - L), y = 120 + random(`${seed}-vy-${i}`) * (y1 - 260);
      return <Ke key={i} d={`M ${x} ${y} q 6 30 -4 60 q 8 20 2 44`} f={mauToi} w={3} o={0.6} />;
    })}
  </g>
);

// Mảng vôi bong lộ gạch: mép lởm chởm, mạch gạch so le
export const MangGach: React.FC<{x: number; y: number; w: number; h: number; seed?: string}> = ({x, y, w, h, seed = 'mg'}) => {
  const n = 16, pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, r = 0.7 + random(`${seed}-${i}`) * 0.3;
    pts.push(`${x + w / 2 + Math.cos(a) * (w / 2) * r} ${y + h / 2 + Math.sin(a) * (h / 2) * r}`);
  }
  const d = `M ${pts.join(' L ')} Z`;
  const id = `clip-${useId().replace(/:/g, '')}`;
  const hang = Math.ceil(h / 26);
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <K d={d} f={M.gach} />
      <g clipPath={`url(#${id})`}>
        {Array.from({length: hang}, (_, j) => (
          <g key={j}>
            <Ke d={`M ${x} ${y + j * 26} H ${x + w}`} f={M.vua} w={3} o={0.9} />
            {Array.from({length: Math.ceil(w / 58) + 1}, (_, k) => {
              const gx = x + k * 58 + (j % 2) * 29;
              return <Ke key={k} d={`M ${gx} ${y + j * 26} v 26`} f={M.vua} w={3} o={0.9} />;
            })}
          </g>
        ))}
      </g>
      <K d={d} f="none" />
    </g>
  );
};

// Trần gỗ tối có rui chéo, nằm trên xà ngang ở y
export const TranGo: React.FC<{y: number}> = ({y}) => (
  <g>
    <Hcn x={L} y={T} w={R - L} h={y - T} f={M.goToi} khongVien />
    {Array.from({length: 16}, (_, i) => <Ke key={i} d={`M ${L + i * 140} ${y} L ${L + i * 140 + 90} ${T}`} w={4} o={0.35} />)}
    <Mang d={`M ${L} ${T} H ${R} V ${y} H ${L} Z`} o={0.18} />
  </g>
);

export const XaNgang: React.FC<{y: number; h?: number; x0?: number; x1?: number}> = ({y, h = 34, x0 = L, x1 = R}) => (
  <g>
    <Hcn x={x0} y={y} w={x1 - x0} h={h} f={M.go} />
    <Mang d={`M ${x0} ${y + h * 0.6} H ${x1} V ${y + h} H ${x0} Z`} />
  </g>
);

export const Cot: React.FC<{x: number; y0?: number; y1?: number; w?: number}> = ({x, y0 = T, y1 = 800, w = 46}) => (
  <g>
    <Hcn x={x - w / 2} y={y0} w={w} h={y1 - y0} f={M.go} />
    <Mang d={`M ${x + w * 0.15} ${y0} H ${x + w / 2} V ${y1} H ${x + w * 0.15} Z`} />
    <Hcn x={x - w / 2 - 6} y={y1 - 14} w={w + 12} h={14} f={M.goToi} />
  </g>
);

// Sàn từ y xuống đáy khung: gạch vuông, ván gỗ hoặc nền đất
export const San: React.FC<{y?: number; kieu?: 'gach' | 'go' | 'dat'; mau?: string}> = ({y = 790, kieu = 'gach', mau}) => {
  const f = mau ?? (kieu === 'go' ? M.goSang : kieu === 'dat' ? M.datNen : M.san);
  const h = B - y;
  return (
    <g>
      <Hcn x={L} y={y} w={R - L} h={h} f={f} khongVien />
      <Ke d={`M ${L} ${y} H ${R}`} w={4} o={0.7} />
      {kieu !== 'dat' ? [0.18, 0.42, 0.72].map((t) => <Ke key={t} d={`M ${L} ${y + h * t} H ${R}`} o={0.25} />) : null}
      {kieu === 'gach' ? Array.from({length: 15}, (_, i) => {
        const xt = L + i * 150, xb = 960 + (xt - 960) * 1.9;
        return <Ke key={i} d={`M ${xt} ${y} L ${xb} ${B}`} o={0.22} />;
      }) : null}
      {kieu === 'dat' ? Array.from({length: 14}, (_, i) => (
        <Ke key={i} d={`M ${L + random(`dat-${i}`) * (R - L)} ${y + 20 + random(`daty-${i}`) * (h - 40)} h ${20 + random(`datw-${i}`) * 40}`} o={0.3} />
      )) : null}
      <Mang d={`M ${L} ${y} H ${R} V ${y + 40} H ${L} Z`} o={0.15} />
    </g>
  );
};

// Ô cửa ra vào: khung gỗ, trong lòng là `children` (cảnh ngoài hoặc phòng tối), cắt theo ô cửa. y: chân cửa.
export const OCua: React.FC<{x: number; y?: number; w?: number; h?: number; ma: string; children?: React.ReactNode}> = ({x, y = 790, w = 240, h = 470, ma, children}) => {
  const m = useMau();
  const id = `ocua-${ma}-${useId().replace(/:/g, '')}`;
  return (
    <g>
      <clipPath id={id}><rect x={x - w / 2} y={y - h} width={w} height={h} /></clipPath>
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={m(M.toi)} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <K d={`M ${x - w / 2 - 22} ${y} V ${y - h - 22} H ${x + w / 2 + 22} V ${y} H ${x + w / 2} V ${y - h} H ${x - w / 2} V ${y} Z`} f={M.go} />
      <Mang d={`M ${x + w / 2} ${y - h} H ${x + w / 2 + 22} V ${y} H ${x + w / 2} Z`} />
    </g>
  );
};

// Cửa sổ có chấn song: trong lòng là `children`
export const CuaSo: React.FC<{x: number; y: number; w?: number; h?: number; ma: string; song?: number; children?: React.ReactNode}> = ({x, y, w = 220, h = 200, ma, song = 4, children}) => {
  const m = useMau();
  const id = `cuaso-${ma}-${useId().replace(/:/g, '')}`;
  return (
    <g>
      <clipPath id={id}><rect x={x - w / 2} y={y - h} width={w} height={h} /></clipPath>
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={m(M.toi)} />
      <g clipPath={`url(#${id})`}>{children}</g>
      {Array.from({length: song}, (_, i) => <Hcn key={i} x={x - w / 2 + ((i + 1) * w) / (song + 1) - 6} y={y - h} w={12} h={h} f={M.goToi} />)}
      <K d={`M ${x - w / 2 - 18} ${y + 18} V ${y - h - 18} H ${x + w / 2 + 18} V ${y + 18} Z M ${x - w / 2} ${y} H ${x + w / 2} V ${y - h} H ${x - w / 2} Z`} f={M.go} />
    </g>
  );
};

// Kệ gỗ nhiều tầng; đồ trên mỗi tầng tự xếp theo seed (xấp giấy, cuộn, hộp). y: chân kệ trên sàn.
export const KeHang: React.FC<{x: number; y?: number; w?: number; h?: number; tang?: number; seed?: string; mau?: string[]}> = ({x, y = 790, w = 330, h = 520, tang = 4, seed = 'ke', mau = [M.giay, M.do, M.vang, M.xanh, M.giayToi]}) => {
  const x0 = x - w / 2, buoc = h / tang;
  return (
    <g>
      <Hcn x={x0} y={y - h} w={w} h={h} f={M.goToi} />
      <Mang d={`M ${x0} ${y - h} H ${x0 + w} V ${y} H ${x0} Z`} o={0.2} />
      {Array.from({length: tang}, (_, i) => {
        const yt = y - h + (i + 1) * buoc - 14;
        let cx = x0 + 14;
        const items: React.ReactNode[] = [];
        let k = 0;
        while (cx < x0 + w - 50) {
          const r = random(`${seed}-${i}-${k}`), ww = 50 + r * 60, c = mau[Math.floor(random(`${seed}-m-${i}-${k}`) * mau.length)];
          const hh = Math.min(buoc - 30, 30 + random(`${seed}-h-${i}-${k}`) * 60);
          if (r < 0.15) { cx += ww * 0.6; k++; continue; } // khoảng trống
          if (r < 0.45) {
            // xấp giấy: nhiều lớp
            items.push(<g key={k}><Hcn x={cx} y={yt - hh} w={ww} h={hh} f={c} />{[0.33, 0.66].map((t) => <Ke key={t} d={`M ${cx + 4} ${yt - hh * t} h ${ww - 8}`} o={0.4} />)}</g>);
          } else if (r < 0.7) {
            // cuộn giấy nằm
            const rr = Math.min(hh, 40) / 2;
            items.push(<g key={k}><Hcn x={cx} y={yt - rr * 2} w={rr * 4.2} h={rr * 2} r={rr} f={c} /><Hcn x={cx + rr * 2.2} y={yt - rr * 2} w={rr * 2} h={rr * 2} r={rr} f={c} /><Ke d={`M ${cx + rr * 3.2} ${yt - rr} h 1`} w={5} o={0.6} /></g>);
          } else {
            // hộp
            items.push(<g key={k}><Hcn x={cx} y={yt - hh} w={ww * 0.8} h={hh} f={c} /><Ke d={`M ${cx} ${yt - hh * 0.75} h ${ww * 0.8}`} o={0.4} /></g>);
          }
          cx += ww + 8; k++;
        }
        return (
          <g key={i}>
            {items}
            <Hcn x={x0 - 6} y={yt} w={w + 12} h={14} f={M.go} />
          </g>
        );
      })}
      <Hcn x={x0 - 6} y={y - h - 10} w={w + 12} h={14} f={M.go} />
      <Hcn x={x0} y={y - h} w={16} h={h} f={M.go} />
      <Hcn x={x0 + w - 16} y={y - h} w={16} h={h} f={M.go} />
    </g>
  );
};

// Bàn gỗ nhìn chính diện: mặt bàn ở y - cao. x: giữa; y: chân bàn trên sàn.
export const BanGo: React.FC<{x: number; y: number; w?: number; cao?: number; day?: number; mau?: string}> = ({x, y, w = 420, cao = 230, day = 34, mau = M.go}) => (
  <g>
    <Hcn x={x - w / 2 + 24} y={y - cao + day} w={26} h={cao - day} f={M.goToi} />
    <Hcn x={x + w / 2 - 50} y={y - cao + day} w={26} h={cao - day} f={M.goToi} />
    <Hcn x={x - w / 2 + 34} y={y - cao + day + 4} w={w - 68} h={40} f={M.goToi} />
    <Hcn x={x - w / 2} y={y - cao} w={w} h={day} r={4} f={mau} />
    <Mang d={`M ${x - w / 2} ${y - cao + day * 0.6} H ${x + w / 2} V ${y - cao + day} H ${x - w / 2} Z`} />
  </g>
);

// Quầy hàng gỗ chắn ngang (đặt ở lớp trước người thì che tới hông)
export const QuayHang: React.FC<{x: number; y: number; w?: number; cao?: number}> = ({x, y, w = 700, cao = 300}) => (
  <g>
    <Hcn x={x - w / 2} y={y - cao + 30} w={w} h={cao - 30} f={M.goToi} />
    {Array.from({length: Math.floor(w / 120)}, (_, i) => <Hcn key={i} x={x - w / 2 + 30 + i * 120} y={y - cao + 70} w={90} h={cao - 110} r={4} f={M.go} />)}
    <Hcn x={x - w / 2 - 20} y={y - cao} w={w + 40} h={34} r={4} f={M.goSang} />
    <Mang d={`M ${x - w / 2 - 20} ${y - cao + 20} H ${x + w / 2 + 20} V ${y - cao + 34} H ${x - w / 2 - 20} Z`} />
  </g>
);
