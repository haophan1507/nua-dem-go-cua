// Khối ngoài trời: trời, mây, trăng, dãy nhà xa, mưa, sương. Dùng làm cả cảnh ngoài lẫn cảnh nhìn qua cửa.
import React, {useId} from 'react';
import {random, useCurrentFrame} from 'remotion';
import {M, useMau} from '../mau';
import {Hcn, K} from './ve';

// Trời theo giờ: ngày xanh nhạt, chiều cam, đêm xanh đen có trăng. Phủ hình chữ nhật (x, y, w, h).
export const Troi: React.FC<{x?: number; y?: number; w?: number; h?: number; trang?: [number, number]}> = ({x = -100, y = -60, w = 2120, h = 900, trang}) => {
  const m = useMau();
  const tren = m.gio === 'dem' ? '#121a30' : m.gio === 'chieu' ? '#b8705a' : '#8fb8d4';
  const duoi = m.gio === 'dem' ? '#26324f' : m.gio === 'chieu' ? '#f0b27a' : '#d4e6ee';
  const xam = m.tt === 'mua' ? 0.45 : m.tt === 'suong' ? 0.3 : 0;
  const id = `troi-${useId().replace(/:/g, '')}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.sang(tren)} />
          <stop offset="1" stopColor={m.sang(duoi)} />
        </linearGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      {xam ? <rect x={x} y={y} width={w} height={h} fill={m.tt === 'mua' ? '#4a525c' : '#c4cacf'} opacity={xam} /> : null}
      {m.gio === 'dem' && trang && m.tt === 'quang' ? <g><circle cx={trang[0]} cy={trang[1]} r={90} fill="#f4ecd0" opacity={0.12} /><circle cx={trang[0]} cy={trang[1]} r={38} fill="#f1e8c8" /></g> : null}
    </g>
  );
};

// Dãy nhà ống xa (bóng khối), cửa sổ sáng đèn về đêm. y: chân dãy nhà.
export const DayNhaXa: React.FC<{x0?: number; x1?: number; y: number; cao?: number; seed?: string}> = ({x0 = -100, x1 = 2020, y, cao = 300, seed = 'nx'}) => {
  const m = useMau();
  const nha: React.ReactNode[] = [];
  let x = x0, i = 0;
  while (x < x1) {
    const w = 120 + random(`${seed}-w-${i}`) * 110, h = cao * (0.55 + random(`${seed}-h-${i}`) * 0.45);
    const c = [M.voi, M.voiToi, '#a7a08c', '#9aa7a0'][i % 4];
    nha.push(
      <g key={i}>
        <Hcn x={x} y={y - h} w={w} h={h} f={c} />
        <Hcn x={x - 6} y={y - h - 10} w={w + 12} h={12} f={M.voiToi} />
        {Array.from({length: Math.floor(h / 90)}, (_, j) => {
          const sang = m.gio !== 'ngay' && random(`${seed}-s-${i}-${j}`) < 0.35;
          return <rect key={j} x={x + w * 0.3} y={y - h + 30 + j * 90} width={w * 0.4} height={46} fill={sang ? m.sang('#e9b866') : m(M.toi)} />;
        })}
      </g>,
    );
    x += w; i++;
  }
  return <g>{nha}</g>;
};

// Mưa: vệt xiên rơi liên tục trong vùng (x, y, w, h). Chỉ vẽ khi thời tiết mưa.
export const Mua: React.FC<{x?: number; y?: number; w?: number; h?: number; so?: number; seed?: string}> = ({x = -100, y = -60, w = 2120, h = 1200, so, seed = 'mua'}) => {
  const m = useMau();
  const frame = useCurrentFrame();
  if (m.tt !== 'mua') return null;
  const n = so ?? Math.round((w * h) / 9000);
  return (
    <g opacity={m.dem ? 0.4 : 0.5}>
      {Array.from({length: n}, (_, i) => {
        const sx = x + random(`${seed}-x-${i}`) * w, toc = 38 + random(`${seed}-v-${i}`) * 20;
        const sy = y + ((random(`${seed}-y-${i}`) * h + frame * toc) % h);
        return <path key={i} d={`M ${sx} ${sy} l -9 34`} stroke="#d4dde6" strokeWidth={2.4} strokeLinecap="round" />;
      })}
    </g>
  );
};

// Sương: dải trắng mờ trôi ngang ở tầm thấp. Chỉ vẽ khi thời tiết sương.
export const Suong: React.FC<{y?: number; h?: number}> = ({y = 600, h = 400}) => {
  const m = useMau();
  const frame = useCurrentFrame();
  if (m.tt !== 'suong') return null;
  return (
    <g opacity={m.dem ? 0.35 : 0.5}>
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={((i * 800 + frame * (0.6 + i * 0.3)) % 2600) - 300} cy={y + i * (h / 3)} rx={700} ry={h / 3} fill="#e6eaec" opacity={0.5} />
      ))}
    </g>
  );
};

// Phố ngoài nhìn qua cửa: trời, dãy nhà, vỉa hè, cột điện. Dùng trong OCua, CuaSo.
export const PhoNgoai: React.FC<{y: number; seed?: string}> = ({y, seed = 'pho'}) => (
  <g>
    <Troi y={-60} h={y + 60} trang={[1700, 120]} />
    <DayNhaXa y={y - 30} cao={420} seed={seed} />
    <Hcn x={-100} y={y - 30} w={2120} h={300} f="#7d7a72" khongVien />
    <K d={`M -100 ${y - 30} H 2020`} f="none" />
    <Mua seed={`${seed}-mua`} />
  </g>
);

