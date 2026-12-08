// Chữ tro: tro giấy bay lên, lơ lửng rồi xếp thành chữ trên chậu lửa; tan ra rơi xuống khi hết.
// Mỗi chữ cái bắt đầu ở chỗ ngẫu nhiên quanh miệng chậu, xoay, rồi trôi về đúng chỗ; nét tro sáng, viền đỏ âm ỉ, bóng tối quanh nét cho dễ đọc trên nền kiệu đỏ.
import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {chuTay} from './GiayViet';
import {clamp, ease} from './dong';

export type DongTro = {tu: number; chu: string; den?: number; run?: boolean};

export const TroChu: React.FC<{x: number; y: number; dong: DongTro[]; tan: number; co?: number; xepTrong?: number; seed?: string}> = ({x, y, dong, tan, co = 58, xepTrong = 50, seed = 'tro-chu'}) => {
  const frame = useCurrentFrame();
  const hien = dong.filter((d) => frame >= d.tu && frame < (d.den ?? tan + 60));
  if (!hien.length) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0}}>
      {hien.map((d, j) => {
        const chuCai = [...d.chu];
        const dongY = (j - (hien.length - 1) / 2) * co * 1.35;
        const ketThuc = d.den ?? tan;
        return (
          <div key={`${d.tu}-${j}`} style={{position: 'absolute', left: 0, top: dongY, translate: '-50% -50%', whiteSpace: 'nowrap', fontFamily: chuTay, fontWeight: 700, fontSize: co}}>
            {chuCai.map((c, k) => {
              const r = (s: string) => random(`${seed}-${d.tu}-${k}-${s}`);
              const bd = d.tu + (k / Math.max(1, chuCai.length)) * xepTrong * 0.6;
              const p = interpolate(frame, [bd, bd + xepTrong * 0.7], [0, 1], {...clamp, easing: ease});
              const q = interpolate(frame, [ketThuc + r('t') * 15, ketThuc + 40 + r('t') * 15], [0, 1], {...clamp, easing: ease});
              const run = d.run ? (random(`${seed}-r-${k}-${Math.floor(frame / 2)}`) - 0.5) * 4 : 0;
              const dx = (1 - p) * (r('x') - 0.5) * 260 + run;
              const dy = (1 - p) * (80 + r('y') * 120) + q * (120 + r('v') * 160) + Math.sin(frame / 12 + k) * 2;
              const xoay = (1 - p) * (r('o') - 0.5) * 200 + q * (r('q') - 0.5) * 120;
              const o = Math.min(p * 1.4, 1) * (1 - q);
              const am = 0.55 + 0.45 * Math.sin(frame / 6 + k * 1.7);
              return (
                <span key={k} style={{display: 'inline-block', whiteSpace: 'pre', translate: `${dx}px ${dy}px`, rotate: `${xoay}deg`, opacity: o,
                  color: `rgb(${215 + 30 * am}, ${190 + 20 * am}, ${160})`, textShadow: `0 0 2px rgba(20,10,5,0.9), 0 0 6px rgba(255,${90 + 60 * am},40,${0.9 * am}), 0 0 16px rgba(255,120,40,${0.55 * am})`}}>{c}</span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
