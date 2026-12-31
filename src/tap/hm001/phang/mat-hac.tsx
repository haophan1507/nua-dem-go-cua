// Mặt Hắc Mẫu, vẽ thay nét mặt thường (NguoiPhang matRieng). Gốc ở tâm mặt, mặt rộng 200 cao 188.
// Người dùng chốt 2026-12-29: tranh thờ và tranh trần vẫn mặt hiền hai mắt; từ lúc nó hiện nguyên hình (chương 9) mới là mặt này: bốn mắt mở to, viền đen đậm loang ra, không có miệng; miệng nhe nanh chỉ mọc ra khi nó tức giận hoặc lúc đứng bên giường ăn người, kéo dài quá cằm.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {VIEN} from '../../../hoat-hinh/phang/toc';

const NGA = '#f4ecd8', DEN = '#0b0710', DA = '#4a3f5c';

// mắt hạnh nhân, tròng đen xoáy, quầng đen loang quanh mắt. mo: 0 nhắm .. 1 mở
const Mat: React.FC<{x: number; y: number; g: number; k: number; mo: number; lx: number; i: number; quang?: boolean}> = ({x, y, g, k, mo, lx, i, quang}) => (
  <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>
    {!quang ? null : [[1.42, 0.3], [1.24, 0.5], [1.08, 1]].map(([r, o], h) => <path key={h} d={`M ${Array.from({length: 36}, (_, j) => { const g2 = (j / 36) * Math.PI * 2, R = r * (1 + (j % 2 ? 0.13 : -0.05) * random(`mh${i}${h}${j}`)); return `${Math.cos(g2) * 40 * R} ${Math.sin(g2) * 31 * R}`; }).join(' L ')} Z`} fill={DEN} opacity={o} />)}
    {quang ? null : <g transform={`scale(1 ${Math.max(0.06, mo)})`}>
      <path d="M -36 3 Q -12 -42 36 -7 Q 14 39 -36 3 Z" fill={NGA} stroke={DEN} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={lx} cy={-1} r={17.5} fill={DEN} />{[13, 9, 5].map((r) => <circle key={r} cx={lx + (r % 3) - 1} cy={-1} r={r} fill="none" stroke="#5d4f70" strokeWidth={1.4} strokeDasharray={`${r * 4} ${r * 1.4}`} transform={`rotate(${r * 40} ${lx} -1)`} />)}
    </g>}
  </g>
);
// miệng ngoác tới mang tai, răng nhọn dài, hàm trễ xuống quá cằm. moc: 0 chưa có .. 1 mọc đủ; ha: 0 cười nhe nanh .. 1 la hét
const Mieng: React.FC<{moc: number; ha: number}> = ({moc, ha}) => {
  const n = 11, W = 80 * (0.35 + 0.65 * moc), sau = (76 + 52 * ha) * moc, sin = (t: number) => Math.max(0, Math.sin(Math.PI * t));
  const tren = (t: number) => [-W + 2 * W * t, 33 - 5 * t + 9 * sin(t)], duoi = (t: number, them = 0) => [(-W + 2 * W * t) * (1 + them / 110), 33 - 5 * t + 9 * sin(t) + (sau + them) * sin(t) ** 0.72];
  const D = (p: number[][]) => p.map((q) => q.join(' ')).join(' L '), day = Array.from({length: 25}, (_, i) => i / 24);
  const vien = D([...day.map((t) => tren(t)), ...day.map((t) => duoi(1 - t))]);
  const rang = (tr: boolean) => Array.from({length: n}, (_, i) => {
    const a = 0.05 + (i / n) * 0.9, b = a + 0.9 / n, m = (a + b) / 2, f = tr ? tren : duoi, [x0, y0] = f(a), [x1, y1] = f(b), cao = duoi(m)[1] - tren(m)[1];
    const l = Math.min(cao * (tr ? 0.6 : 0.42), tr ? 46 : 34) * (i % 2 ? 0.82 : 1), h = tr ? -2 : 2;
    return <path key={i} d={`M ${x0 + 0.8} ${y0 + h} L ${tren(m)[0] + (i % 3) - 1} ${tr ? tren(m)[1] + l : duoi(m)[1] - l} L ${x1 - 0.8} ${y1 + h} Z`} fill={NGA} stroke={DEN} strokeWidth={1.2} strokeLinejoin="round" />;
  });
  if (moc <= 0.02) return null;
  const ham = D(day.map((t) => duoi(t, 13)));
  return (
    <g>
      {sau > 48 ? <><path d={`M ${ham}`} fill={DA} stroke={VIEN} strokeWidth={6} strokeLinejoin="round" /><path d={`M ${-W - 9} 35 Q 0 60 ${W + 9} 29 L ${W - 6} 48 Q 0 70 ${-W + 6} 52 Z`} fill={DA} /></> : null}
      <path d={`M ${vien} Z`} fill={DEN} />{rang(false)}{rang(true)}
      <path d={`M ${vien} Z`} fill="none" stroke={DEN} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M ${-W - 9} 22 Q ${-W - 6} 33 ${-W + 3} 37 M ${W + 9} 17 Q ${W + 6} 28 ${W - 3} 32`} fill="none" stroke={DEN} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
// moc: miệng (0 không có, 1 mọc đủ); ha: độ há; mo: độ mở của bốn mắt
export const MatHac: React.FC<{moc?: number; ha?: number; mo?: number}> = ({moc = 0, ha = 0, mo = 1}) => {
  const f = useCurrentFrame(), l = Math.sin(f / 23) * 2.5, chop = (i: number) => ((f + 20 + i * 37) % 170 < 4 ? 0.1 : 1), m = Math.min(1, moc);
  // khi mọc miệng, bốn mắt giữ nguyên cỡ, chỉ dồn lên một chút nhường chỗ
  const ds: [number, number, number, number, number, number][] = [[0, -34, -3, 0.86, 0, -8], [-50, 6, 14, 0.86, -4, -19], [50, 0, -20, 0.86, 4, -17], [2, 48, 6, 0.86, -1, -43]];
  return <g>{[true, false].flatMap((q) => ds.map(([x, y, g, k, dx, dy], i) => <Mat key={`${q}${i}`} quang={q} i={i} x={x + dx * m} y={y + dy * m} g={g} k={k * (1 - 0.1 * m)} mo={Math.max(0, Math.min(1, mo * 2.5 - i * 0.5)) * chop(i)} lx={l} />))}<Mieng moc={m} ha={ha} /></g>;
};
