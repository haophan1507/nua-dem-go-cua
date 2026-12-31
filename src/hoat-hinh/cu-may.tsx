// Cú máy có chủ đích trên nền khung tĩnh (edit-yeu-cau.md, Các cú máy): phóng, kéo lùi, lướt, bám, phóng giật, rung, nhún theo nhạc.
// Tác động lên mọi lớp trong máy (nền, người, đồ), không đụng chữ phủ và góc tối. Khung hình khi không có cú nào là phóng 1, tâm (960, 540).
import {createContext} from 'react';
import {interpolate, random} from 'remotion';
import {clamp, ease} from './dong';

export type CuMay = {
  // [khung, độ phóng, tâm x, tâm y]: điểm của khung tĩnh nằm giữa màn hình lúc đó; hai mốc sát nhau (6 khung) là phóng giật
  di?: [number, number, number, number][];
  lac?: {tu: number; den: number; bien: number; deu?: boolean}[]; // bien px; mặc định tắt dần, deu: rung đều (điện giật, đang chạy)
  nhac?: number; // biên phóng theo phách nhạc hộp đêm, 0,012 là vừa
};
export const CuMayCtx = createContext<CuMay | null>(null);

const PHACH = 15.7; // khung một phách, trùng nhịp nhún của khách (sin(f/5))
export const bienDoiMay = (c: CuMay, f: number): string | undefined => {
  let s = 1, x = 960, y = 540, dx = 0, dy = 0;
  if (c.di?.length) {
    const k = c.di; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++;
    const a = k[i], b = k[Math.min(i + 1, k.length - 1)], p = b[0] > a[0] ? interpolate(f, [a[0], b[0]], [0, 1], {...clamp, easing: ease}) : 0;
    [s, x, y] = [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * p);
  }
  if (c.nhac) s *= 1 + c.nhac * Math.exp(-((f % PHACH) / PHACH) * 4);
  for (const l of c.lac ?? []) {
    if (f < l.tu || f >= l.den) continue;
    const e = l.bien * (l.deu ? Math.min(1, (l.den - f) / 4) : ((l.den - f) / (l.den - l.tu)) ** 1.5);
    // đổi chiều mỗi khung, biên ngẫu nhiên: rung gắt chứ không trôi
    const chieu = Math.round(f) % 2 ? 1 : -1;
    dx += chieu * e * (0.55 + 0.45 * random(`lac-x-${f}`)); dy += (random(`lac-y-${f}`) - 0.5) * 2 * e;
    s *= 1 + (e * 1.05) / 540; // phóng bù cho mép khung không hở
  }
  // giữ khung nhìn trong nền
  const kep = (v: number, w: number) => (s > 1 ? Math.max(w / 2 / s, Math.min(w - w / 2 / s, v)) : w / 2);
  const nx = kep(x - dx / s, 1920), ny = kep(y - dy / s, 1080);
  if (s === 1 && nx === 960 && ny === 540) return undefined;
  return `translate(${960 - nx * s}px, ${540 - ny * s}px) scale(${s})`;
};
