// Đặt đồ vật trong kho code vào cảnh (2026-12-12, thay ảnh public/kho/dc).
//   DoCode   đồ lớn (DO_LON_TAT_CA), gốc giữa đáy; màu theo giờ lấy từ BangMau mà Canh bọc quanh nhân vật và đồ.
//   DcCode   đạo cụ cầm tay (DAO_CU) đặt rời trên bàn, sàn; gốc ở điểm cầm.
// Dùng trong dàn cảnh: vat: {oto: {do: 'oTo', x, y, cao}} hoặc {den: {dc: 'denDau', x, y, s}}; ngoài dàn cảnh: <DoCode ten x y cao />.
import React from 'react';
import {DO_LON_TAT_CA} from './canh/khoi/do-lon';
import {DAO_CU, type TenDaoCu} from './dao-cu';

const tiLe = (ten: string, cao?: number) => {
  const d = DO_LON_TAT_CA[ten];
  if (!d) throw new Error(`Không có đồ lớn "${ten}" trong DO_LON_TAT_CA`);
  return {C: d.C as React.FC, k: cao ? cao / d.cao : 1};
};

const boDo = new Map<string, React.FC>();
export const DoCodeC = (ten: string, cao?: number): React.FC => {
  const key = `${ten}|${cao ?? ''}`;
  if (!boDo.has(key)) {
    const {C, k} = tiLe(ten, cao);
    boDo.set(key, () => <g transform={`scale(${k})`}><C /></g>);
  }
  return boDo.get(key)!;
};
const boDc = new Map<string, React.FC>();
export const DcCodeC = (ten: string, s = 1): React.FC => {
  const key = `${ten}|${s}`;
  if (!boDc.has(key)) {
    const C = DAO_CU[ten as TenDaoCu];
    if (!C) throw new Error(`Không có đạo cụ "${ten}" trong DAO_CU`);
    boDc.set(key, () => <g transform={`scale(${s})`}><C /></g>);
  }
  return boDc.get(key)!;
};

type Dat = {x: number; y: number; xoay?: number; lat?: boolean; mo?: number; loc?: string; bong?: number};
const Svg: React.FC<Dat & {children: React.ReactNode}> = ({x, y, xoay = 0, lat, mo = 1, loc, bong = 0, children}) => (
  <svg width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: mo, filter: loc}}>
    {bong ? <ellipse cx={0} cy={0} rx={bong / 2} ry={bong * 0.04} fill="rgba(0,0,0,0.35)" /> : null}
    <g transform={`rotate(${xoay}) scale(${lat ? -1 : 1} 1)`}>{children}</g>
  </svg>
);
export const DoCode: React.FC<Dat & {ten: string; cao?: number}> = ({ten, cao, ...d}) => {
  const C = DoCodeC(ten, cao);
  return <Svg {...d}><C /></Svg>;
};
export const DcCode: React.FC<Dat & {ten: string; s?: number}> = ({ten, s, ...d}) => {
  const C = DcCodeC(ten, s);
  return <Svg {...d}><C /></Svg>;
};
