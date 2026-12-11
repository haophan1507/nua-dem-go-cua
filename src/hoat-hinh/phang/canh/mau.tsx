// Bảng màu bối cảnh vẽ bằng code (2026-12-11). Khối chỉ khai báo màu gốc ban ngày; giờ và thời tiết đổi màu ở đây,
// nên một bối cảnh chạy được ngày, chiều, đêm, mưa, sương mà không vẽ lại.
// Nguồn sáng (lửa đèn, ánh đèn điện) dùng màu gốc, không qua bảng màu: gọi `m.sang(hex)`.
import React, {createContext, useContext} from 'react';
import type {Gio} from '../../Canh';

export type ThoiTiet = 'quang' | 'mua' | 'suong';
export type {Gio};

export const VIEN_NEN = '#3a2e30'; // viền bối cảnh: nhạt hơn VIEN nhân vật
export const NET = 3; // nét viền bối cảnh (nhân vật 5)

type Rgb = [number, number, number];
const doc = (hex: string): Rgb => {
  const h = hex.replace('#', '');
  const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)) as Rgb;
};
const viet = (c: Rgb) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const tron = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as Rgb;
const nhan = (a: Rgb, k: number): Rgb => a.map((v) => v * k) as Rgb;
const xam = (a: Rgb, k: number): Rgb => { const l = 0.3 * a[0] + 0.59 * a[1] + 0.11 * a[2]; return tron(a, [l, l, l], k); };

// Mỗi giờ: [độ bớt màu, màu pha, tỉ lệ pha, độ sáng]
const GIO: Record<Gio, [number, Rgb, number, number]> = {
  ngay: [0.12, doc('#fff4dc'), 0.06, 1],
  chieu: [0.1, doc('#d9783f'), 0.24, 0.9],
  dem: [0.35, doc('#24345e'), 0.52, 0.58],
};
const THOI_TIET: Record<ThoiTiet, [Rgb, number, number] | null> = {
  quang: null,
  mua: [doc('#56616e'), 0.22, 0.88],
  suong: [doc('#b9c0c6'), 0.3, 1.05],
};

const cache = new Map<string, string>();
export const doiMau = (hex: string, gio: Gio, tt: ThoiTiet): string => {
  const k = `${hex}|${gio}|${tt}`;
  const c0 = cache.get(k);
  if (c0) return c0;
  const [bot, pha, t, sang] = GIO[gio];
  let c = nhan(tron(xam(doc(hex), bot), pha, t), sang);
  const w = THOI_TIET[tt];
  if (w) c = nhan(tron(c, w[0], w[1] * (gio === 'dem' ? 0.5 : 1)), w[2]);
  const r = viet(c);
  cache.set(k, r);
  return r;
};

export type Mau = ((hex: string) => string) & {gio: Gio; tt: ThoiTiet; sang: (hex: string) => string; vien: string; dem: boolean};
const tao = (gio: Gio, tt: ThoiTiet): Mau => {
  const f = ((hex: string) => doiMau(hex, gio, tt)) as Mau;
  f.gio = gio; f.tt = tt; f.dem = gio === 'dem';
  f.sang = (hex) => hex;
  f.vien = doiMau(VIEN_NEN, gio, tt);
  return f;
};
const Ctx = createContext<Mau>(tao('ngay', 'quang'));
export const useMau = () => useContext(Ctx);
export const BangMau: React.FC<{gio: Gio; tt?: ThoiTiet; children: React.ReactNode}> = ({gio, tt = 'quang', children}) => (
  <Ctx.Provider value={tao(gio, tt)}>{children}</Ctx.Provider>
);

// ---------------------------------------------------------------- màu gốc dùng chung (ban ngày)
export const M = {
  voi: '#cdbb94', voiToi: '#b29f78', // tường vôi vàng cũ
  gach: '#b0735a', gachToi: '#8f5a46', vua: '#c9b79a',
  go: '#8a5a34', goToi: '#5e3d24', goSang: '#a8764a',
  tre: '#b49a55', treToi: '#8c7438',
  ngoi: '#a9533c', ngoiToi: '#7f3a2a',
  san: '#8f8374', sanToi: '#766b5e', datNen: '#9a7b58',
  giay: '#efe3c2', giayToi: '#d9c996', do: '#b3262b', doToi: '#7f1b1f', vang: '#e3b43c', xanh: '#3f6c5a', tim: '#5b4a7a',
  kim: '#7c8088', kimToi: '#555960',
  troi: '#a9c8dc', troiChieu: '#e0a77c', may: '#eef2f2', cay: '#5f8a4c', cayToi: '#3f6636', la: '#7aa35a',
  toi: '#2a2630', // khoảng tối (trong nhà sau cửa)
};
