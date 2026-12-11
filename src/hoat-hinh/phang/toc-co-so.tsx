// Đồ nghề dùng chung cho tóc, mũ, râu, phụ kiện đầu (tách khỏi toc.tsx để các file kiểu mới không import vòng).
// Hệ tọa độ đầu: gốc ở tâm mặt, mặt rộng 100, cao 94, đỉnh mặt ở y = -94. fx là độ dời của mặt khi xoay (quay * 18).
import React from 'react';

export const VIEN = '#1b1414';

export type NguCanh = {fx: number; toc: string; da: string; duoi: number; mau: string};
// Ba phần: sau thân (đuôi tóc), sau mặt (tóc sau đầu, trước thân), trước mặt (mái, lọn)
export type PhanToc = {sauThan?: React.ReactNode; sauMat?: React.ReactNode; truoc?: React.ReactNode};

export const Th: React.FC<{d: string; f: string; w?: number; o?: number}> = ({d, f, w = 5, o}) => (
  <path d={d} fill={f} stroke={VIEN} strokeWidth={w} strokeLinejoin="round" opacity={o} />
);
export const Sau: React.FC<{f: string; rx?: number; ry?: number; cy?: number}> = ({f, rx = 110, ry = 104, cy = -8}) => (
  <ellipse cx={0} cy={cy} rx={rx} ry={ry} fill={f} stroke={VIEN} strokeWidth={5} />
);
export const Bong: React.FC<{d: string}> = ({d}) => <path d={d} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.18} />;
// Dải tóc: đám tròn kiểu mây, chỉ viền phía ngoài
export const Dam: React.FC<{ds: [number, number, number][]; f: string}> = ({ds, f}) => (
  <g>
    {ds.map(([x, y, r], k) => <circle key={`o${k}`} cx={x} cy={y} r={r} fill={f} stroke={VIEN} strokeWidth={5} />)}
    {ds.map(([x, y, r], k) => <circle key={`i${k}`} cx={x} cy={y} r={r - 2} fill={f} />)}
  </g>
);
