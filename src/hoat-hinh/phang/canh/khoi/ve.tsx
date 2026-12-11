// Nét vẽ cơ bản cho khối bối cảnh: màu gốc qua bảng màu, viền mảnh VIEN_NEN.
import React from 'react';
import {NET, useMau} from '../mau';

type Net = {f: string; net?: number; o?: number; khongVien?: boolean; sang?: boolean};
const net = (m: ReturnType<typeof useMau>, p: Net) => ({
  fill: p.f === 'none' ? 'none' : p.sang ? m.sang(p.f) : m(p.f),
  stroke: p.khongVien ? 'none' : m.vien,
  strokeWidth: p.net ?? NET, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const, opacity: p.o,
});

export const K: React.FC<{d: string} & Net> = ({d, ...p}) => { const m = useMau(); return <path d={d} {...net(m, p)} />; };
export const Hcn: React.FC<{x: number; y: number; w: number; h: number; r?: number} & Net> = ({x, y, w, h, r = 0, ...p}) => {
  const m = useMau();
  return <rect x={x} y={y} width={w} height={h} rx={r} {...net(m, p)} />;
};
export const Tron: React.FC<{cx: number; cy: number; r: number; ry?: number} & Net> = ({cx, cy, r, ry, ...p}) => {
  const m = useMau();
  return <ellipse cx={cx} cy={cy} rx={r} ry={ry ?? r} {...net(m, p)} />;
};
// Đường kẻ không tô (mạch gạch, ván sàn, dây treo)
export const Ke: React.FC<{d: string; f?: string; w?: number; o?: number}> = ({d, f, w = 2, o = 0.5}) => {
  const m = useMau();
  return <path d={d} fill="none" stroke={f ? m(f) : m.vien} strokeWidth={w} strokeLinecap="round" opacity={o} />;
};
// Mảng sáng hoặc tối mờ, không viền
export const Mang: React.FC<{d: string; sang?: boolean; o?: number}> = ({d, sang = false, o = 0.12}) => (
  <path d={d} fill={sang ? '#fff' : '#000'} opacity={o} />
);
// Đặt khối: gốc khối ở giữa đáy
export const Dat: React.FC<{x: number; y: number; s?: number; lat?: boolean; xoay?: number; children: React.ReactNode}> = ({x, y, s = 1, lat, xoay = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${lat ? -s : s} ${s})`}>{children}</g>
);
