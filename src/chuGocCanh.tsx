// Chữ góc cạnh vẽ bằng code cho tên kênh trong intro (src/MienTru.tsx): mỗi chữ là các đoạn thẳng có góc vát,
// nét đều, đầu nét cắt vuông. Nét kéo dài là chính một đoạn thẳng của chữ vẽ dài thêm, nên cùng trục, cùng độ dày.
// Toạ độ trong ô chữ: tâm nét, đỉnh chữ hoa y = 5, đỉnh chữ thường y = 40, chân chữ y = 105, nét dày DAY.
// Chữ chưa có trong CHU thì báo lỗi: thêm chữ vào đây trước khi đổi tên kênh.
import React from 'react';

export const DAY = 10;
const KHOANG = 26; // khoảng giữa hai chữ
const CACH = 48;   // dấu cách

type Chu = {rong: number; net: string[]};
const CHU: Record<string, Chu> = {
  N: {rong: 70, net: ['M5 105 V5 L65 105 V5']},
  a: {rong: 55, net: ['M5 40 H50 V105', 'M50 68 H14 L5 77 V96 L14 105 H50']},
  ử: {rong: 68, net: ['M5 40 V91 L19 105 H50', 'M50 40 V105', 'M50 52 H64 V28', 'M13 3 H33 V13 L24 20 V29']},
  Đ: {rong: 70, net: ['M10 105 V5 H48 L65 22 V88 L48 105 Z', 'M0 55 H30']},
  ê: {rong: 55, net: ['M5 72 H50 V57 L33 40 H22 L5 57 V88 L22 105 H48', 'M14 28 L27 15 L40 28']},
  m: {rong: 80, net: ['M5 105 V40 H64 L75 51 V105', 'M40 40 V105']},
  G: {rong: 70, net: ['M65 5 H22 L5 22 V88 L22 105 H65 V60 H40']},
  õ: {rong: 55, net: ['M17 40 H38 L50 52 V93 L38 105 H17 L5 93 V52 Z', 'M8 26 L16 18 H26 L32 24 H38 L46 16']},
  C: {rong: 65, net: ['M62 5 H22 L5 22 V88 L22 105 H62']},
};

// Vị trí x của từng chữ trong dòng, và bề rộng cả dòng
export const xepDong = (chu: string) => {
  const ds = [...chu];
  let x = 0;
  const viTri = ds.map((c, i) => {
    if (c === ' ') { const v = x; x += CACH; return v; }
    if (!CHU[c]) throw new Error(`Chữ "${c}" chưa vẽ trong src/chuGocCanh.tsx`);
    const v = x; x += CHU[c].rong + (i < ds.length - 1 && ds[i + 1] !== ' ' ? KHOANG : 0);
    return v;
  });
  return {ds, viTri, rong: x};
};

// Nét kéo dài: mọc từ điểm `tu` (toạ độ trong ô chữ thứ `chu`, đúng đầu mút một đoạn thẳng của chữ) theo hướng,
// dài `dai`, hoặc tới điểm x (hay y) của chữ `toi` (nét nối). Thời gian mọc: giây `bd` tới `xong`.
export type NetKeo = {
  chu: number; tu: [number, number]; huong: 'trai' | 'phai' | 'len' | 'xuong';
  dai?: number; toi?: [number, number]; bd: number; xong: number; ghi: string;
};

const LAN = 2; // ăn ngược vào trong nét chữ để chỗ nối liền

export const ChuGocCanh: React.FC<{
  chu: string; mau: string; nets: NetKeo[]; tienDo: (n: NetKeo) => number; tiLe: number; sang: boolean;
}> = ({chu, mau, nets, tienDo, tiLe, sang}) => {
  const {ds, viTri, rong} = xepDong(chu);
  const x0 = 960 - (rong * tiLe) / 2;
  const y0 = 540 - 55 * tiLe;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible',
      filter: sang ? 'drop-shadow(0 0 12px rgba(200,215,240,0.25))' : undefined}}>
      <defs>
        {nets.map((n, i) => {
          const [ax, ay] = diemDau(n, viTri);
          const [bx, by] = diemCuoi(n, viTri);
          return (
            <linearGradient key={i} id={`net-${i}`} gradientUnits="userSpaceOnUse" x1={ax} y1={ay} x2={bx} y2={by}>
              <stop offset={0} stopColor={mau} />
              <stop offset={n.toi ? 1 : 0.62} stopColor={mau} />
              <stop offset={1} stopColor={mau} stopOpacity={n.toi ? 1 : 0} />
            </linearGradient>
          );
        })}
      </defs>
      <g transform={`translate(${x0} ${y0}) scale(${tiLe})`} fill="none" stroke={mau} strokeWidth={DAY}
        strokeLinejoin="miter" strokeMiterlimit={1.6} strokeLinecap="butt">
        {ds.map((c, i) => (c === ' ' ? null : (
          <g key={i} transform={`translate(${viTri[i]} 0)`}>
            {CHU[c].net.map((d, j) => <path key={j} d={d} />)}
          </g>
        )))}
        {nets.map((n, i) => {
          const k = tienDo(n);
          if (k <= 0) return null;
          const [ax, ay] = diemDau(n, viTri);
          const [bx, by] = diemCuoi(n, viTri);
          // đầu nét lùi LAN vào trong chữ, ngọn nét đi theo tiến độ
          const ux = Math.sign(bx - ax), uy = Math.sign(by - ay);
          return <line key={i} x1={ax - ux * LAN} y1={ay - uy * LAN} x2={ax + (bx - ax) * k} y2={ay + (by - ay) * k} stroke={`url(#net-${i})`} />;
        })}
      </g>
    </svg>
  );
};

const diemDau = (n: NetKeo, viTri: number[]): [number, number] => [viTri[n.chu] + n.tu[0], n.tu[1]];
const diemCuoi = (n: NetKeo, viTri: number[]): [number, number] => {
  const [ax, ay] = diemDau(n, viTri);
  if (n.toi) {
    const dich = viTri[n.toi[0]] + n.toi[1];
    return n.huong === 'trai' || n.huong === 'phai' ? [dich, ay] : [ax, n.toi[1]];
  }
  const d = n.dai ?? 0;
  return {trai: [ax - d, ay], phai: [ax + d, ay], len: [ax, ay - d], xuong: [ax, ay + d]}[n.huong] as [number, number];
};
