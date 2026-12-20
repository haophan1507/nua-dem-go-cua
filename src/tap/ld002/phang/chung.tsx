// Hằng số và hiệu ứng dùng chung cho các chương ld002 (2026-12-14).
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp} from '../../../hoat-hinh/dong';
import type {Them, ThemCtx} from '../../../hoat-hinh/phang/nhip';
import {chuBat} from '../../../hoat-hinh/phang/hieu-ung-phang';

export const Y = 1010;
export const NGOI = Y - 67;
export const DEN_SANG: Them = {loai: 'den', x: 960, y: 300, r: 900, mau: 'rgba(255,220,160,0.6)', muc: 0.25, seed: 'sang-ld002'};
export const DEN_DAU = (x: number, y: number): Them => ({loai: 'den', x, y, r: 520, mau: 'rgba(255,170,80,0.85)', muc: 0.45, seed: `dau-${x}`});
export const TRANG: Them = {loai: 'den', x: 1500, y: 160, r: 900, mau: 'rgba(170,200,255,0.6)', muc: 0.3, seed: 'trang'};
export const XANH: Them = {loai: 'den', x: 960, y: 400, r: 1000, mau: 'rgba(120,220,230,0.7)', muc: 0.3, seed: 'xanh-ho'};
export const chu = (c: string, tu: number, den: number, x = 960, y = 200, co = 72, xoay = -3): Them => ({loai: 'chu', chu: c, tu, den, x, y, co, xoay});

// Câu luật hiện chữ lớn trên dải tối giữa khung, từng dòng một (giây tính từ đầu nhịp)
export const LUAT = (dong: string[], _neo?: string, tu = 0.4, buoc = 1.1): Them => {
  const C: React.FC<ThemCtx> = ({dur}) => {
    const f = useCurrentFrame();
    const o = interpolate(f, [0, 8, dur - 8, dur], [0, 1, 1, 0], clamp);
    return (
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: `rgba(10,8,8,${0.55 * o})`}}>
        {dong.map((d, k) => (
          <div key={k} style={{fontFamily: chuBat, fontWeight: 900, fontSize: 64, color: '#f3eee2', opacity: o * interpolate(f, [(tu + k * buoc) * 30, (tu + k * buoc) * 30 + 8], [0, 1], clamp),
            WebkitTextStroke: '5px #1b1414', paintOrder: 'stroke', textShadow: '0 0 14px rgba(200,30,20,0.6)', margin: '10px 0', textAlign: 'center'}}>{d}</div>
        ))}
      </div>
    );
  };
  return {loai: 'C', C, lop: 'man'};
};
