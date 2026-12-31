// Miệng nói khớp tiếng, nét của kênh: viền VIEN dày 5, trong miệng đỏ sẫm, lưỡi hồng, không răng (người dùng chọn 2026-12-29).
// Bốn hình, đổi thưa. Dữ liệu cả tập: public/<mã>/khau.json do scripts/khau-hinh.mjs ghi (hình nào, lúc nào, to hay nhỏ).
// Chỉ hiện trong khoảng `noi` của nhân vật; ngoài khoảng đó, hoặc giữa hai cụm từ, là miệng ngậm theo biểu cảm.
import React, {createContext} from 'react';
import {VIEN} from './toc';

export type HinhMieng = 'A' | 'O' | 'U' | 'I';
// khung đầu, khung hết (tính từ đầu tập), hình, 1 là khép bớt vì trùng hình trước, độ to 0..1, độ cao giọng -1..1
export type NhipMieng = [number, number, HinhMieng, 0 | 1, number, number];
export type Khau = {ds: NhipMieng[]; goc: number}; // goc: khung 0 của nhịp đang vẽ, tính từ đầu tập
export const KhauCtx = createContext<Khau | null>(null);

const tim = (ds: NhipMieng[], f: number): NhipMieng | null => {
  let a = 0, b = ds.length - 1;
  while (a <= b) { const m = (a + b) >> 1; if (f < ds[m][0]) b = m - 1; else if (f >= ds[m][1]) a = m + 1; else return ds[m]; }
  return null;
};
// Miệng tại một khung, kèm nhún đầu theo tiếng (px, dương là xuống) và nhướn mày khi giọng lên cao (px, âm là lên)
export const mauKhau = (k: Khau, frame: number) => {
  const f = k.goc + frame, tb = (g: (n: NhipMieng) => number, r: number) => { let t = 0; for (let d = -r; d <= r; d++) { const n = tim(k.ds, f + d); if (n) t += g(n); } return t / (2 * r + 1); };
  return {n: tim(k.ds, f), f, gat: 5 * tb((n) => n[4], 3) - 4 * tb((n) => n[5], 4), may: -7 * tb((n) => Math.max(0, n[5]), 4)};
};

const HINH: Record<HinhMieng, {d: string; luoi?: [number, number]}> = { // luoi: [y mặt lưỡi, nửa bề ngang]
  A: {d: 'M 0 -14 C 16 -15 24 -5 23 6 C 22 18 12 22 0 22 C -12 22 -22 18 -23 6 C -24 -5 -16 -15 0 -14 Z', luoi: [10, 18]},
  O: {d: 'M 0 -18 C 11 -18 16 -7 16 4 C 16 15 9 21 0 21 C -9 21 -16 15 -16 4 C -16 -7 -11 -18 0 -18 Z', luoi: [13, 11]},
  U: {d: 'M -10 1 C -10 -6 -5 -9 1 -9 C 8 -9 11 -5 10 1 C 9 7 4 9 -1 9 C -7 9 -10 5 -10 1 Z'},
  I: {d: 'M -23 5 C -23 -7 -12 -10 0 -10 C 12 -10 23 -7 23 5 Q 0 12 -23 5 Z', luoi: [5, 14]},
};

export const MiengNoi: React.FC<{id: string; fx: number; n: NhipMieng; f: number}> = ({id, fx, n: [tu, , h, nho, am], f}) => {
  const {d, luoi} = HINH[h];
  const sy = (0.8 + 0.2 * am) * (nho ? 0.72 : 1) * (f === tu ? 0.86 : 1); // khung đầu hơi khép cho đỡ giật khi đổi hình
  return (
    <g transform={`translate(${fx} 56) scale(1 ${sy})`}>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill="#5d1c1f" />
      {luoi ? <g clipPath={`url(#${id})`}><path d={`M ${-luoi[1]} 40 V ${luoi[0] + 5} Q ${-luoi[1] * 0.5} ${luoi[0] - 5} 0 ${luoi[0] + 2} Q ${luoi[1] * 0.5} ${luoi[0] - 5} ${luoi[1]} ${luoi[0] + 5} V 40 Z`} fill="#d9727a" /></g> : null}
      <path d={d} fill="none" stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};
