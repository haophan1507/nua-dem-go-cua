// Màu bìa hai lớp (chuẩn: references/edit-yeu-cau.md mục Ảnh bìa):
//   thể loại  -> hai ánh nền (bia.tren, bia.duoi trong stories/genres.json) và màu nhấn mặc định (bia.nhan)
//   truyện    -> thumbMau (màu nhấn riêng), thumbDuoi (ánh nền dưới riêng, thay bia.duoi) và thumbVat (đồ trong kho code, vẽ thành bóng tối viền sáng sau tên truyện)
import React from 'react';
import genres from '../stories/genres.json';
import {DO_LON_TAT_CA} from './hoat-hinh/phang/canh/khoi/do-lon';
import {DAO_CU, KHUNG_DAO_CU, type TenDaoCu} from './hoat-hinh/phang/dao-cu';
import {BangMau} from './hoat-hinh/phang/canh/mau';

type Bia = {tren: string; duoi: string; nhan: string};
const THE_LOAI = genres as Record<string, {bia?: Bia}>;
const MAC_DINH: Bia = THE_LOAI.ld.bia!;

// Pha màu với trắng (t = 0..1), cho đầu trên của chữ nhấn tô chuyển màu.
const phaTrang = (hex: string, t: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

export type BoMau = {tren: string; duoi: string; nhan: string; nhanTren: string; manhDuoi?: number};
export const boMau = (theLoai?: string, thumbMau?: string, thumbDuoi?: string): BoMau => {
  const b = (theLoai && THE_LOAI[theLoai]?.bia) || MAC_DINH;
  const nhan = thumbMau || b.nhan;
  return {tren: b.tren, duoi: thumbDuoi || b.duoi, nhan, nhanTren: phaTrang(nhan, 0.4), manhDuoi: thumbDuoi ? 0x78 : undefined};
};

// Màu riêng (thumbDuoi) tô đậm hơn: xanh dương tối hơn vàng, cùng độ mạnh thì chìm vào nền đen.
// Hai ánh nền trong một khung (w×h). Vị trí tính theo tỉ lệ khung: [x, y, rộng, cao] của mỗi quầng.
export const AnhNen: React.FC<{mau: BoMau; tren: [number, number, number, number]; duoi: [number, number, number, number]; manh?: number}> =
  ({mau, tren, duoi, manh = 1}) => {
    const a = (hex: string, k: number) => `${hex}${Math.round(Math.min(255, k * manh)).toString(16).padStart(2, '0')}`;
    const q = ([x, y, w, h]: [number, number, number, number], hex: string, k: number) =>
      `radial-gradient(ellipse ${w}% ${h}% at ${x}% ${y}%, ${a(hex, k)} 0%, transparent 70%)`;
    return <div style={{position: 'absolute', inset: 0, background: `${q(tren, mau.tren, 0x55)}, ${q(duoi, mau.duoi, mau.manhDuoi ?? 0x4a)}`}} />;
  };

// Vật trung tâm: đồ trong kho code vẽ gần như đen, viền và quầng sáng màu nhấn. Đặt tâm vật ở (x, y), cao tối đa `cao`, rộng tối đa `rong` px.
export const VatBia: React.FC<{ten?: string; x: number; y: number; cao: number; rong?: number; mau: BoMau; xoay?: number; mo?: number}> =
  ({ten, x, y, cao, rong = Infinity, mau, xoay = 0, mo = 0.8}) => {
    if (!ten) return null;
    let noiDung: React.ReactNode, k: number, tamX: number, tamY: number;
    const doLon = DO_LON_TAT_CA[ten];
    if (doLon) {
      // đồ lớn: gốc giữa đáy, cao doLon.cao
      const C = doLon.C as React.FC;
      k = Math.min(cao / doLon.cao, rong / doLon.rong); tamX = 0; tamY = -doLon.cao / 2; noiDung = <C />;
    } else if (ten in DAO_CU) {
      const C = DAO_CU[ten as TenDaoCu], [x0, x1, y0, y1] = KHUNG_DAO_CU[ten as TenDaoCu];
      k = Math.min(cao / (y1 - y0), rong / (x1 - x0)); tamX = (x0 + x1) / 2; tamY = (y0 + y1) / 2; noiDung = <C />;
    } else {
      throw new Error(`thumbVat "${ten}" không có trong kho đồ lớn (DO_LON_TAT_CA) hay đạo cụ (DAO_CU)`);
    }
    // bóng tối: giữ hình khối nhưng gần như đen; viền sáng và quầng màu nhấn bằng drop-shadow
    const loc = `brightness(0.16) saturate(0.4) drop-shadow(0 0 3px ${mau.nhan}) drop-shadow(0 0 ${cao * 0.05}px ${mau.nhan}CC) drop-shadow(0 0 ${cao * 0.16}px ${mau.nhan}88)`;
    return (
      <svg width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: mo, filter: loc}}>
        <BangMau gio="dem"><g transform={`rotate(${xoay}) scale(${k}) translate(${-tamX} ${-tamY})`}>{noiDung}</g></BangMau>
      </svg>
    );
  };
