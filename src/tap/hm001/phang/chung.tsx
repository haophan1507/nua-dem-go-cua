// Dàn cảnh và khung lặp dùng chung cho chương 2–10 hm001. Cùng một chỗ thì cùng một góc: lấy dàn cảnh ở đây, đừng tự khai lại nền.
// Chương 1 đã có: hopDem, vang, cauThang, chieuNghi, sanThuong, BUA_TRUA (xuất lại ở dưới).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BOI_CANH} from '../../../hoat-hinh/phang/canh/ds-canh';
import {SANG} from '../../../hoat-hinh/phang/anh-sang';
import type {DanCanh, Tg, Them} from '../../../hoat-hinh/phang/nhip';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import {quangTruong} from './nen-hm001';
import {ChuT, NAU, Svg, lop, nay} from './do-ch01';

export {QUY, KHANG, KHOAC, DUNG, TIEU, TOAN, TRUNG, CAN, node, o, dui, chup, chupT, Nhay, SAN_NHAY, hopDem, vang, GHE, AT, AoQuan, Tuong, SauLung, TB, quyGhe, cauThang, chieuNghi, sanThuong, TOI_DAN, BUA_TRUA, denTuong} from './chuong-1';
export {NAU};

type N = DanCanh['nguoi']; type VT = DanCanh['vat'];
const dan = (nen: string, them: Partial<DanCanh> = {}) => (nguoi: N = {}, vat?: VT, sau?: React.ReactNode): DanCanh => ({nen, gio: 'ngay', y: 1010, s: 1.1, mayTinh: true, nguoi, vat, sau, ...them});

// ---- hộp đêm
export const hopDemXanh = dan('hm001-hop-dem-xanh', {gio: 'ngay', s: 1.05}); // cúp điện, chỉ còn đèn thoát hiểm
export const sanh = dan('hm001-sanh', {s: 1.05}); // cửa thoát hiểm bên trái (260), cửa chính ở giữa (960), nút báo cháy bên phải (1640)
export const sanhXanh = dan('hm001-sanh-xanh', {s: 1.05});
export const trenTran = dan('hm001-tren-tran', {gio: 'chieu', s: 1.1}); // thang 220, đống đồ hỏng 1420
// ---- quán, điện
export const sanQuan = dan('hm001-san-quan');
export const congQuan = dan('hm001-cong-quan');
export const dien = dan('hm001-dien-chinh'); // tượng quay lưng, sáng
export const dienMat = dan('hm001-dien-chinh-mat'); // tượng đã xoay mặt lại
// điện đêm: nền giờ chiều cho còn đọc được hình, cộng DEM_DIEN trong `them` (chương 8, 9 dùng chung, đừng dùng gio 'dem')
const SD = {...SANG.trang, khuat: 0.3};
export const dienDem = dan('hm001-dien-chinh', {gio: 'chieu', anhSang: SD});
export const dienMatDem = dan('hm001-dien-chinh-mat', {gio: 'chieu', anhSang: SD});
export const DEM_DIEN: Them = lop(() => <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 60%, rgba(24,26,62,0.42) 20%, rgba(8,8,26,0.74) 100%)', mixBlendMode: 'multiply'}} />);
// ---- quảng trường: gio/phut của đồng hồ đổi theo truyện
export const quangTruongDan = (h: number, p: number, gio: DanCanh['gio'], nguoi: N = {}, vat?: VT, sau?: React.ReactNode): DanCanh => {
  const ma = `hm001-qt-${h}-${p}`;
  if (!BOI_CANH[ma]) BOI_CANH[ma] = quangTruong(h, p);
  return {nen: ma, gio, y: 1010, s: 1.05, mayTinh: true, nguoi, vat, sau, ...(gio === 'dem' ? {anhSang: {...SANG.denVang, khuat: 0.2}} : {})};
};
// ---- xe, nhà Tiêu, chỗ khác
export const XE_Y = 940; // người ngồi trong xe: tu 'ghe', y XE_Y, trái x 620, phải x 1300
export const trongXe = (nguoi: N = {}, vat?: VT, sau?: React.ReactNode, gio: DanCanh['gio'] = 'ngay'): DanCanh => ({nen: 'hm001-trong-xe', gio, y: XE_Y, s: 1.15, mayTinh: true, nguoi, vat, sau, ...(gio === 'dem' ? {anhSang: {...SANG.trang, khuat: 0.2}} : {})});
export const gaRa = dan('hm001-ga-ra');
export const phongTro = dan('phong-tro', {s: 1.2});

// ---- hàng số một tới mười, mỗi ô một trạng thái. Ô chưa tới mốc thì trống; ô bay thiếu để trống có viền đứt.
// ds: [số, lúc hiện, màu chữ?, nhãn nhỏ bên dưới?]; trong: số luôn để trống (7) tới khi có trong ds
export const hangSo = (ds: [number, Tg, string?, string?][], p: {y?: number; tu?: Tg; den?: Tg; so?: number; co?: number; mo?: number} = {}): Them => lop(({at}) => {
  const f = useCurrentFrame(), n = p.so ?? 10, co = p.co ?? 1, w = Math.min(172, 1780 / n);
  if ((p.tu !== undefined && f < at(p.tu)) || (p.den !== undefined && f >= at(p.den))) return null;
  return (
    <Svg o={p.mo}>{Array.from({length: n}, (_, i) => {
      const d = ds.find(([k]) => k === i + 1), t = d ? at(d[1]) : 1e9, x = 960 + (i - (n - 1) / 2) * w * co, hien = f >= t;
      return (
        <g key={i} transform={`translate(${x} ${p.y ?? 190}) scale(${co})`}>
          <circle r={68} fill={hien ? '#fff6d8' : '#2a2233'} opacity={hien ? 1 : 0.55} stroke={hien ? VIEN : '#fff6d8'} strokeWidth={hien ? 8 : 5} strokeDasharray={hien ? undefined : '14 13'} />
          {hien ? <g transform={`scale(${t <= 0 ? 1 : nay(f, t)})`}><ChuT x={0} y={i > 8 ? 28 : 32} s={i > 8 ? 78 : 92} f={d?.[2] ?? '#c22a22'}>{i + 1}</ChuT>{d?.[3] ? <ChuT x={0} y={112} s={34} f="#fff" vien="#1b1414">{d[3]}</ChuT> : null}</g> : null}
        </g>
      );
    })}</Svg>
  );
}, 'man');

// ---- câu luật hiện chữ lớn, đúng nguyên văn. moc: lúc hiện của ba dòng (khớp lời kể); mau: màu dòng cuối
export const cauLuat = (moc: [Tg, Tg, Tg], p: {y?: number; den?: Tg; mo?: number; co?: number} = {}): Them => lop(({at}) => {
  const f = useCurrentFrame(), k = p.co ?? 1;
  if (p.den !== undefined && f >= at(p.den)) return null;
  const d: [string, string][] = [['Từ lúc tắt nắng tới lúc gà gáy,', '#fff6d8'], ['không được để quanh mình im lặng', '#fff6d8'], ['quá mười tiếng đếm.', '#ff6a5a']];
  return <Svg o={p.mo}>{d.map(([c, m], i) => (f < at(moc[i]) ? null : <ChuT key={i} x={960} y={(p.y ?? 150) + i * 104 * k} s={(i === 2 ? 92 : 70) * k} f={m} vien="#1b1414">{c}</ChuT>))}</Svg>;
}, 'man');
