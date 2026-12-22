// Ánh sáng của cảnh ăn lên người (edit-yeu-cau.md, mục Ánh sáng). Khai một lần ở `anhSang` của dàn cảnh;
// cảnh không khai thì người vẽ như trước, giữ viền cam mặc định.
import React from 'react';

export type AnhSang = {
  nen: string; // màu nhuộm cả người (nhân màu); càng sẫm người càng chìm vào cảnh
  mau: string; // màu nguồn sáng: dải sáng ở mép người quay về phía đèn
  huong?: [number, number]; // hướng tới nguồn sáng trên màn hình: [0, -1] trên (mặc định), [0, 1] dưới, [-1, 0] trái
  nguon?: [number, number]; // hoặc chỗ của đèn trên sân khấu 1920 x 1080: mỗi người tự sáng ở phía quay về đèn, đi lại thì đổi theo
  vien?: number; // bề dày dải sáng, đơn vị của người, mặc định 8
  manh?: number; // độ rõ dải sáng 0..1, mặc định 0,8
  khuat?: number; // độ sẫm phía xa đèn 0..1, mặc định 0,4; 0 là không có bóng
  phan?: number; // phần thân người nằm trong bóng, tính từ phía xa đèn, 0..1, mặc định 0,3
};

// Nguồn sáng hay gặp. Đổi hướng hoặc độ sẫm: {...SANG.trang, huong: [1, -0.5]}
export const SANG = {
  trang: {nen: '#b9c0d0', mau: '#bcd8f0', huong: [-0.5, -1], khuat: 0.42, phan: 0.35}, // trăng, đêm ngoài trời
  denVang: {nen: '#eee2d0', mau: '#ffd58a', huong: [0, -1], manh: 0.6, khuat: 0.38, phan: 0.3}, // bóng đèn vàng treo trần, dây đèn
  denBan: {nen: '#ddd2c8', mau: '#ffd58a', manh: 0.7, khuat: 0.5, phan: 0.4}, // đèn bàn, đèn dầu, nến: thêm nguon: [x, y]
  denTuyp: {nen: '#e2e8ea', mau: '#f1fbff', huong: [0, -1], manh: 0.5, khuat: 0.25, phan: 0.25}, // đèn tuýp đồn công an, bệnh viện
  kheCua: {nen: '#b9b2b8', mau: '#ffc65c', huong: [0, 1], khuat: 0.38, phan: 0.28}, // phòng tắt đèn, ánh vàng hắt từ khe cửa sát nền
  sauLung: {nen: '#33606c', mau: '#9fe6ee', huong: [0, -1], khuat: 0.55, phan: 0.36}, // nguồn sáng lạnh sau lưng: người thành bóng sẫm, không dùng cho người cần thấy mặt
  nuocToi: {nen: '#a5a9b0', mau: '#a9d4e2', huong: [0.35, -1], manh: 0.75, khuat: 0.9, phan: 0.28}, // dưới nước đen, chút sáng từ mặt nước
} satisfies Record<string, AnhSang>;

// Đổi chỗ đèn thành hướng sáng cho người đứng ở (x, y); bóng nhạt dần khi đèn gần thẳng trên đầu
export const theoNguon = (a: AnhSang, x: number, y: number): AnhSang => {
  if (!a.nguon) return a;
  const dx = a.nguon[0] - x, dy = a.nguon[1] - y, d = Math.hypot(dx, dy) || 1;
  return {...a, huong: [dx / d, dy / d], khuat: (a.khuat ?? 0.4) * Math.abs(dx / d)};
};

export const AnhSangCanh = React.createContext<AnhSang | null>(null);

// Bộ lọc SVG. cao, thap: đỉnh đầu và chân (y âm là lên); rong: nửa bề ngang người.
export const LocSang: React.FC<{id: string; a: AnhSang; cao: number; thap: number; rong: number}> = ({id, a, cao, thap, rong}) => {
  const [hx, hy] = a.huong ?? [0, -1], v = a.vien ?? 8, phan = a.phan ?? 0.3, khuat = a.khuat ?? 0.4;
  const doc = !a.nguon && Math.abs(hy) >= Math.abs(hx); // có chỗ đèn thì bóng luôn đổ ngang, để không nhảy trục khi người đi qua dưới đèn
  const [lo, hi] = doc ? [cao, thap] : [-rong, rong];
  const xaCuoi = (doc ? hy : hx) < 0; // đèn ở phía số nhỏ (trên, trái) thì bóng ở phía số lớn
  const mep = xaCuoi ? hi - phan * (hi - lo) : lo + phan * (hi - lo);
  const dau = xaCuoi ? mep : mep - 1600; // nửa mặt phẳng phía xa đèn, tô kín rồi làm nhòe thành chuyển dần
  const nua = doc ? {x: -1600, y: dau, width: 3200, height: 1600} : {x: dau, y: -1600, width: 1600, height: 3200};
  const vung = {x: -700, y: -900, width: 1400, height: 1200};
  return (
    <filter id={id} filterUnits="userSpaceOnUse" {...vung} colorInterpolationFilters="sRGB">
      <feFlood floodColor={a.nen} result="nen" />
      <feBlend in="nen" in2="SourceGraphic" mode="multiply" result="nhuom" />
      {khuat > 0 ? <feFlood {...nua} floodColor="#020608" floodOpacity={khuat} result="nua" /> : null}
      {khuat > 0 ? <feGaussianBlur in="nua" {...vung} stdDeviation={0.14 * (hi - lo)} result="bong" /> : null}
      <feOffset in="SourceAlpha" dx={-hx * v} dy={-hy * v} result="lui" />
      <feFlood floodColor={a.mau} floodOpacity={a.manh ?? 0.8} />
      <feComposite in2="lui" operator="out" result="vien" />
      <feMerge result="gop">
        <feMergeNode in="nhuom" />
        {khuat > 0 ? <feMergeNode in="bong" /> : null}
        <feMergeNode in="vien" />
      </feMerge>
      <feComposite in="gop" in2="SourceAlpha" operator="in" />
    </filter>
  );
};
