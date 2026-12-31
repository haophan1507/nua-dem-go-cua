// Vai riêng của hm001 (Trừ tà bằng dùi cui điện), khai một lần vào DOAN. Phân vai: bang-canh.md của tập.
import './toc-quy';
import {DOAN, MA_VAI, NHOM_VAI, type VaiPhang} from '../../../hoat-hinh/phang/vai';

const DEN = '#1d1b24', GIAY_DEN = '#1a1716';

const quy: VaiPhang = {
  ...DOAN['dv-chang-trai-tre'], ten: 'Lâm Quý: gầy, quầng mắt, áo khoác dù đen cũ', phuDau: ['quangMat'],
  kieuToc: 'quyTiaTang' as VaiPhang['kieuToc'], // người dùng chọn kiểu 5, 2026-12-29
  toc: '#2a2038', ao: {kieu: 'aoKhoacGio', mau: '#262833', phu: '#f4c531'}, quan: {mau: '#4a5474'}, giay: 'giay', mauGiay: '#c63a30',
  dang: {cao: 1.02, rong: 0.82},
};
const khang: VaiPhang = {
  ...DOAN['dv-chang-trai-quyen-quy'], ten: 'Khang: mập trắng, áo thun chữ to', da: '#fbe0c8', kieuToc: 'ngan', mat: 'cham', maHong: true,
  phuThan: ['chuHieu', 'dongHo'], mauPhu: undefined,
  ao: {kieu: 'thun', mau: '#d8413c'}, quan: {mau: '#3a3f52', kieu: 'sooc'}, giay: 'giay', mauGiay: '#f1eee6',
  dang: {cao: 0.98, rong: 1.5, chan: 0.74, dauCao: 14},
};
const ongTieu: VaiPhang = {
  ...DOAN['dv-dai-gia'], ten: 'Ông Tiêu: tóc đen vuốt, kính gọng vàng', toc: DEN, tuoi: 1, phuDau: ['kinhVang'],
  ao: {kieu: 'vest', mau: '#1b1b22', phu: '#f4f1ea', caVat: '#7a1722'}, quan: {mau: '#1b1b22'},
  dang: {cao: 1.04, rong: 1.22},
};
const dieu: VaiPhang = {
  ...DOAN['dv-co-gai-tre-2'], ten: 'Diệu: đồng phục thu ngân, vòng nhựa đỏ tay phải', phuThan: ['vongPhai', 'theDeo'],
  ao: {kieu: 'tapDe', mau: '#f1eee6', phu: '#2f6f6a', tayNgan: true}, quan: {mau: '#2f3348'}, giay: 'giay', mauGiay: '#3a3030',
};
const trac: VaiPhang = {
  ...DOAN['dv-dao-si'], ten: 'Đạo trưởng Trác: 60 tuổi, râu thưa, đạo bào xám', toc: '#8b8b93', kieuToc: 'buiCao', mauRau: '#8b8b93', rau: ['de', 'riaMong'], tuoi: 2, mat: 'him',
  ao: {kieu: 'daoBao', mau: '#7b7f87', phu: '#4a4c55'}, quan: {mau: '#5b5e66'}, dang: {cao: 0.98, rong: 0.85, gu: 0.8},
};
const tuLanh: VaiPhang = {
  ...DOAN['dv-quan-gia'], ten: 'Tủ Lạnh: đội trưởng vệ sĩ, to như cái tủ', kieuToc: 'huiCua', rau: [], tuoi: 1,
  ao: {kieu: 'vest', mau: '#3f4660', phu: '#f4f1ea', caVat: '#8a1f2c'}, quan: {mau: '#2c3146'}, dang: {cao: 1.22, rong: 1.4, vuong: true, tayTruoc: true, dauCao: 12},
};
const veSi: VaiPhang = {
  ...tuLanh, ten: 'Vệ sĩ áo đen (đám đông)', kieuToc: 'ngan', dang: {cao: 1.06, rong: 1.18, tayTruoc: true},
};
const diLoa: VaiPhang = {
  ...DOAN['dv-phu-nu-trung-nien'], ten: 'Dì Loa: đội trưởng đội nhảy, áo thể thao đỏ',
  ao: {kieu: 'aoKhoacGio', mau: '#d0354a', phu: '#f4f1ea'}, quan: {mau: '#22232c'}, giay: 'giay', mauGiay: '#f1eee6', phuThan: ['dongHo'], dang: {rong: 1.2},
};
const di = (ten: string, mau: string, kieuToc: VaiPhang['kieuToc'], toc: string, da: string, rong: number): VaiPhang => ({
  ...diLoa, ten, kieuToc, toc, da, phuThan: undefined, ao: {kieu: 'aoKhoacGio', mau, phu: '#f4f1ea'}, dang: {rong},
});
const tiepVien = (ten: string, mau: string, kieuToc: VaiPhang['kieuToc'], toc: string): VaiPhang => ({
  ...DOAN['dv-co-gai-tre-2'], ten, kieuToc, toc, phuDau: ['hoaTai'],
  ao: {kieu: 'vayLien', mau, phu: '#f4e2c0'}, quan: {mau, kieu: 'vayDai'}, giay: 'giay', mauGiay: '#8a2038',
});
const khach = (goc: string, ten: string, mau: string, quan: string, them: Partial<VaiPhang> = {}): VaiPhang => ({
  ...DOAN[goc], ten, ao: {kieu: 'thun', mau, phu: '#f4f1ea'}, quan: {mau: quan}, giay: 'giay', mauGiay: GIAY_DEN, ...them,
});

const VAI: Record<string, VaiPhang> = {
  'hm001-quy': quy,
  'hm001-quy-giao-hang': {
    ...quy, ten: 'Quý ba năm trước: áo giao hàng', phuDau: undefined, maHop: false, dang: {cao: 1.02, rong: 0.88},
    mu: 'baoHiem', mauMu: '#e0a21f', quan: {mau: '#3f4250'}, mauGiay: '#4a4038', ao: {kieu: 'aoKhoacGio', mau: '#e8a81f', phu: '#3a3030'},
  },
  // chương 1, cảnh 11: đã cởi áo khoác quấn cho Khang
  'hm001-quy-ao-thun': {...quy, ten: 'Quý mặc áo thun, không áo khoác', ao: {kieu: 'thunIn', hinh: 'baSet', mau: '#8b93a3', phu: '#f4c531', caVat: '#f4c531', tayNgan: true}}, // áo xanh xám gốc, thêm ba tia sét: người dùng chốt 2026-12-29
  'hm001-khang': khang,
  // chương 1: áo khoác navy trước khi cởi choàng cho bình
  'hm001-khang-ao-khoac': {...khang, ten: 'Khang mặc áo khoác navy', phuThan: ['khoacMo', 'chuHieu'], ao: {kieu: 'thun', mau: '#25365e'}},
  'hm001-khang-do-mat': {...khang, ten: 'Khang đỏ mặt', kieuToc: 'dungMuc', da: '#f2917f'},
  // chích điện xong: tóc dựng
  'hm001-khang-dung-toc': {...khang, ten: 'Khang tóc dựng sau khi bị chích', kieuToc: 'dungMuc'},
  // chương 10: vest, tóc chải mượt
  'hm001-khang-vest': {
    ...khang, ten: 'Khang mặc vest, tóc chải mượt', kieuToc: 'chaiDau', phuThan: undefined,
    ao: {kieu: 'vest', mau: '#2a3356', phu: '#f4f1ea', caVat: '#a3242f'}, quan: {mau: '#2a3356'}, mauGiay: GIAY_DEN,
  },
  'hm001-ong-tieu': ongTieu,
  'hm001-ong-tieu-khong-kinh': {...ongTieu, ten: 'Ông Tiêu tháo kính', phuDau: undefined},
  'hm001-linh-muc': {...DOAN['dv-ong-cu'], ten: 'Linh mục', ao: {kieu: 'aoDaiNam', mau: '#1b1b22', phu: '#f4f1ea'}, quan: {mau: '#1b1b22'}},
  'hm001-bao-ve': {...DOAN['dv-chang-trai-tre'], ten: 'Bảo vệ siêu thị: mũ lưỡi trai, sơ mi xanh', phuDau: undefined, mu: 'luoiTrai', mauMu: '#25365e', ao: {kieu: 'soMi', mau: '#7fa6cf'}, phuThan: ['theDeo'], quan: {mau: '#25304a'}, giay: 'giay', mauGiay: GIAY_DEN},
  'hm001-cuong-thi': {...DOAN['dv-dao-si'], ten: 'Cương thi trong lời đồn', da: '#9fb59a', toc: '#1d1b24', rau: undefined, tuoi: undefined, mu: 'nonQuaiThao', mauMu: '#23304f', ao: {kieu: 'aoDaiNam', mau: '#23304f', phu: '#c22a22'}, quan: {mau: '#1b2036'}, phuThan: undefined, giay: 'giay', mauGiay: GIAY_DEN},
  'hm001-phap-su': {...DOAN['dv-su-thay'], ten: 'Pháp sư Nam Dương', da: '#c98f62', ao: {kieu: 'caSa', mau: '#d9822b', phu: '#7a2f1a'}},
  'hm001-dieu': dieu,
  // ma nơ canh: da nhựa, không tóc; dùng kèm `tron: 1` và `anTay` (xem ManoCanh trong do-hm001)
  'hm001-manocanh': {
    ...dieu, ten: 'Ma nơ canh cụt tay phải', da: '#e9cfae', toc: '#c9a882', kieuToc: 'troc', maHong: false, phuThan: ['vongPhai'],
    ao: {kieu: 'thun', mau: '#8f8a9c', phu: '#7a7588', tayNgan: true}, quan: {mau: '#5d5869'}, giay: 'chanTran', phuDau: undefined,
  },
  'hm001-manocanh-moi': {
    ...dieu, ten: 'Ma nơ canh mới, đủ tay', da: '#f8f6f1', toc: '#3a2620', kieuToc: 'bob', maHong: false, phuThan: ['vongPhai'],
    ao: {kieu: 'vayLien', mau: '#7fb3c9', phu: '#f4f1ea'}, quan: {mau: '#7fb3c9', kieu: 'vayDai'}, giay: 'giay', mauGiay: '#e8e2d6', phuDau: undefined,
  },
  'hm001-trac': trac,
  'hm001-tu-lanh': tuLanh,
  'hm001-ve-si': veSi,
  'hm001-di-loa': diLoa,
  'hm001-di-1': di('Dì áo xanh ngọc', '#2f9c93', 'buiThap', '#2a242a', '#eec4a0', 1.05),
  'hm001-di-2': di('Dì áo tím', '#7a58a8', 'uonSong', '#3a2a2a', '#f5d5b8', 1.25),
  'hm001-di-3': di('Dì áo vàng', '#d99a26', 'bob', '#6d6d76', '#d9a77f', 0.98),
  'hm001-tiep-vien-1': tiepVien('Cô tiếp viên váy đỏ rượu', '#8f2746', 'uonSong', '#3a1f22'),
  'hm001-tiep-vien-2': tiepVien('Cô tiếp viên váy xanh đen', '#2b3f74', 'daiThang', DEN),
  'hm001-khach-1': khach('dv-chang-trai-tre', 'Khách nam áo tím', '#6d4f9c', '#2b2d3a', {kieuToc: 'vuotNguoc', toc: '#3a2a22'}),
  'hm001-khach-2': khach('dv-co-gai-tre-2', 'Khách nữ áo vàng', '#d6a21f', '#2b2d3a', {kieuToc: 'duoiGaCao'}),
  'hm001-khach-3': khach('dv-dan-ong-trung-nien', 'Khách trung niên bụng bự', '#3f8a6a', '#4a4038', {kieuToc: 'hoi', da: '#f0c8a6', dang: {rong: 1.35}}),
  'hm001-chinh-nhac': khach('dv-chang-trai-tre', 'Anh chỉnh nhạc đeo tai nghe', '#26262e', '#3a3f52', {kieuToc: 'xuTron', mu: 'luoiTrai', mauMu: '#d0354a', phuDau: ['taiNghe']}),
  'hm001-me-dieu': {
    ...DOAN['dv-phu-nu-trung-nien'], ten: 'Mẹ Diệu: tóc muối tiêu, áo nâu', toc: '#8b8b93', tuoi: 2, maHop: true,
    ao: {kieu: 'baBa', mau: '#7d6a58', phu: '#5d4c3e'}, dang: {gu: 0.8, rong: 0.95},
  },
  // Hắc Mẫu: mặt đen tím, dịu dàng; thêm bốn tay bằng HacMau trong do-hm001
  'hm001-hac-mau': {
    ...DOAN['dv-co-gai-tre'], ten: 'Hắc Mẫu', da: '#4a3f5c', toc: '#14101c', kieuToc: 'daiThang', mat: 'cong', maHong: false,
    phuDau: ['hoaTai'], phuThan: ['dayChuyen', 'vongTay'], mauPhu: '#e3b43c',
    ao: {kieu: 'aoDai', mau: '#4b1f52', phu: '#e3b43c'}, quan: {mau: '#4b1f52'}, giay: 'chanTran', dang: {cao: 1.12},
  },
};
for (const [k, v] of Object.entries(VAI)) {
  if (!DOAN[k]) MA_VAI.push(k);
  DOAN[k] = v; NHOM_VAI[k] = 'hm001';
}
