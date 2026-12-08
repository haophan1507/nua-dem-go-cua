// Mốc câu kể (public/<mã>/cau.json, do scripts/moc-cau.mjs ghi) và cách neo cảnh, nhịp vào câu.
// Neo là mấy chữ đầu câu, so không phân biệt hoa thường, bỏ dấu câu. Câu lặp lại (ví dụ "Khụ.") thì thêm "#2", "#3".
import React, {createContext, useContext} from 'react';

export type Cau = {ch: number; i: number; text: string; start: number; end: number};

const chuan = (s: string) => s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();

// Chỉ số câu khớp neo, tìm từ câu `tu` trở đi
export const timCau = (cau: Cau[], neo: string, tu = 0): number => {
  const [chu, lan = '1'] = neo.split('#');
  const c = chuan(chu);
  let gap = 0;
  for (let k = tu; k < cau.length; k++) if (chuan(cau[k].text).startsWith(c) && ++gap === Number(lan)) return k;
  throw new Error(`Không tìm thấy câu bắt đầu bằng "${neo}" (từ câu số ${tu}). Sửa neo trong src/tap/ hoặc chạy lại scripts/moc-cau.mjs`);
};

// Một cảnh của tập: neo là câu mở cảnh. Cảnh kéo tới câu mở cảnh sau. Cảnh cuối đã dựng kéo tới hết chương của nó
// (dựng dở tập vẫn render được), hoặc hết câu cuối cộng 2 giây nếu là chương cuối.
export type DinhNghiaCanh = {id: number; ten: string; neo: string; C: React.FC};
export type KhoangCanh = {id: number; i0: number; tu: number; den: number}; // tu, den: khung hình tính từ đầu audio

const hetChuong = (cau: Cau[], i: number) => {
  const sau = cau.findIndex((c, k) => k > i && c.ch !== cau[i].ch);
  return sau >= 0 ? cau[sau].start : cau[cau.length - 1].end + 2;
};

export const chiaCanh = (cau: Cau[], canh: DinhNghiaCanh[], fps: number): KhoangCanh[] => {
  let tu = 0;
  const mo = canh.map((c) => { const i0 = timCau(cau, c.neo, tu); tu = i0; return i0; });
  return canh.map((c, k) => ({
    id: c.id, i0: mo[k],
    tu: Math.round(cau[mo[k]].start * fps),
    den: Math.round((k + 1 < canh.length ? cau[mo[k + 1]].start : hetChuong(cau, mo[k])) * fps),
  }));
};

// Trong một cảnh: n('neo') = khung hình (tính từ đầu cảnh) lúc câu bắt đầu; lech: cộng thêm giây. e('neo') = lúc câu kết thúc.
export type Ctx = {cau: Cau[]; i0: number; tu: number; dur: number; fps: number};
export const CanhCtx = createContext<Ctx | null>(null);
export const useCanh = () => {
  const c = useContext(CanhCtx);
  if (!c) throw new Error('useCanh() chỉ dùng trong một cảnh');
  const n = (neo: string, lech = 0) => Math.round((c.cau[timCau(c.cau, neo, c.i0)].start + lech) * c.fps) - c.tu;
  const e = (neo: string, lech = 0) => Math.round((c.cau[timCau(c.cau, neo, c.i0)].end + lech) * c.fps) - c.tu;
  return {n, e, dur: c.dur, fps: c.fps};
};
