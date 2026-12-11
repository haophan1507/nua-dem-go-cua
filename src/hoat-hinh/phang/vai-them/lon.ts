// Vai thêm lô 2 (2026-12-11): trung niên và người già. Mã 'dv-<mô tả ngắn>', không trùng vai.ts. Màu tự khai trong file này.
import type {VaiPhang} from '../vai';

const DA = '#f5d5b8';
const DA_SAM = '#d9a77f';
const DA_HONG = '#e9b49a'; // mặt đỏ vì rượu
const BAC = '#d6d6dc';
const MUOI_TIEU = '#6d6d76';
const XAM_DEN = '#3b3b44';
const DEN = '#1d1b24';
const GIAY_TOI = '#1a1716';
const QUAN_TOI = '#2f2c33';
const NAU_GIAY = '#4a3a2c';

export const VAI_LON: Record<string, VaiPhang> = {
  'dv-ba-ban-hang-cho': {
    ten: 'Bà bán hàng chợ, nón lá, tạp dề', da: DA_SAM, toc: XAM_DEN, kieuToc: 'buiThap', maHong: true, tuoi: 1, mu: 'nonLa', mauMu: '#d6c086',
    ao: {kieu: 'baBa', mau: '#8a6a58'}, phuThan: ['thatLung'], mauPhu: '#6d7a8a', quan: {mau: QUAN_TOI}, giay: 'dep', mauGiay: NAU_GIAY,
    dang: {rong: 1.1},
  },
  'dv-ong-xe-om': {
    ten: 'Ông xe ôm, mũ bảo hiểm, áo khoác gió', da: DA_SAM, toc: MUOI_TIEU, kieuToc: 'ngan', nam: true, tuoi: 1, mu: 'baoHiem', mauMu: '#5b6470',
    ao: {kieu: 'aoKhoacGio', mau: '#3f4c5a'}, quan: {mau: '#46464f'}, giay: 'dep', mauGiay: GIAY_TOI,
  },
  'dv-ba-moi': {
    ten: 'Bà mối, tóc vấn, áo dài nâu, hoa tai', da: DA, toc: MUOI_TIEU, kieuToc: 'vanDau', maHong: true, tuoi: 1, phuDau: ['hoaTai'], mat: 'cong',
    ao: {kieu: 'aoDai', mau: '#7a4a4f', phu: '#c9a25a'}, quan: {mau: '#e6dfcf'}, giay: 'dep', mauGiay: NAU_GIAY,
  },
  'dv-me-chong-kho-tinh': {
    ten: 'Mẹ chồng khó tính, tóc búi cao, mặt lạnh', da: DA, toc: '#8d8d96', kieuToc: 'buiCao', maHong: true, tuoi: 2, maHop: true, mat: 'him',
    ao: {kieu: 'baBa', mau: '#4d3b4a'}, phuThan: ['vongTay'], mauPhu: '#9c8a52', quan: {mau: DEN}, giay: 'dep', mauGiay: GIAY_TOI,
    dang: {rong: 0.9},
  },
  'dv-bo-vo': {
    ten: 'Bố vợ, sơ mi nâu, kính, tóc muối tiêu', da: DA, toc: MUOI_TIEU, kieuToc: 'chiaGiuaNam', nam: true, tuoi: 1, kinh: true,
    ao: {kieu: 'soMi', mau: '#a89478'}, quan: {mau: '#3a3d4a'}, giay: 'giay', mauGiay: NAU_GIAY,
    dang: {rong: 1.15},
  },
  'dv-ong-truong-thon': {
    ten: 'Ông trưởng thôn, khăn xếp, áo dài nam', da: DA_SAM, toc: DEN, kieuToc: 'cao', nam: true, tuoi: 1, mu: 'khanXep', mauMu: '#4a3d2e',
    rau: ['ria'], mauRau: XAM_DEN,
    ao: {kieu: 'aoDaiNam', mau: '#5a4a38'}, quan: {mau: '#d8d0bc'}, giay: 'dep', mauGiay: NAU_GIAY,
  },
  'dv-ba-cu-mom': {
    ten: 'Bà cụ móm, tóc vấn khăn nâu', da: DA_SAM, toc: BAC, kieuToc: 'vanDau', maHong: true, tuoi: 2, maHop: true, mat: 'cong',
    mu: 'khanVan', mauMu: '#6b5a44',
    ao: {kieu: 'baBa', mau: '#6f6a5a'}, quan: {mau: QUAN_TOI}, giay: 'chanTran',
    dang: {cao: 0.94, gu: 1.2},
  },
  'dv-ong-do-nho': {
    ten: 'Ông đồ nho, râu dài bạc, khăn đóng, áo dài', da: DA, toc: BAC, kieuToc: 'cao', nam: true, tuoi: 2, mu: 'khanXep', mauMu: '#1c1a20',
    rau: ['daiBac', 'riaMong'], mauRau: BAC,
    ao: {kieu: 'aoDaiNam', mau: '#2e3a52'}, quan: {mau: '#e6dfcf'}, giay: 'dep', mauGiay: GIAY_TOI,
    dang: {rong: 0.9},
  },
  'dv-ba-cu-lung-cong': {
    ten: 'Bà cụ lưng còng, tóc bạc búi, áo nâu rộng', da: DA_SAM, toc: BAC, kieuToc: 'buiThap', maHong: true, tuoi: 2, maHop: true,
    ao: {kieu: 'baBa', mau: '#5c4a3a'}, quan: {mau: DEN}, giay: 'chanTran',
    dang: {cao: 0.9, gu: 1.9, rong: 0.85},
  },
  'dv-cu-ong-chong-gay': {
    ten: 'Cụ ông chống gậy (cần đạo cụ gậy), áo xám', da: DA, toc: BAC, kieuToc: 'hoi', nam: true, tuoi: 2, maHop: true, rau: ['ria'], mauRau: BAC,
    ao: {kieu: 'baBa', mau: '#a0a0a6'}, quan: {mau: '#46464f'}, giay: 'dep', mauGiay: NAU_GIAY,
    dang: {gu: 1.6, cao: 0.95, rong: 0.85},
  },
  'dv-chu-nha-nghi-be-phe': {
    ten: 'Chủ nhà nghỉ bụng phệ, áo thun ố, đầu hói', da: DA_SAM, toc: XAM_DEN, kieuToc: 'hoi', nam: true, tuoi: 1, mat: 'him',
    ao: {kieu: 'thun', mau: '#c9c2ae'}, quan: {mau: '#4a4d5a', kieu: 'sooc'}, giay: 'dep', mauGiay: '#2c2a30',
    dang: {rong: 1.5},
  },
  'dv-chu-tiem-vang': {
    ten: 'Chủ tiệm vàng người Hoa, áo tàu, kính tròn', da: '#f2cfb0', toc: MUOI_TIEU, kieuToc: 'chiaGiuaNam', nam: true, tuoi: 1, phuDau: ['kinhTron'],
   
    ao: {kieu: 'aoDaiNam', mau: '#6b1f2a', phu: '#c9a25a'}, phuThan: ['dayChuyen'], mauPhu: '#d4b04a', quan: {mau: DEN}, giay: 'giay', mauGiay: GIAY_TOI,
    dang: {rong: 1.05},
  },
  'dv-ba-chu-tro': {
    ten: 'Bà chủ trọ, tóc xoăn, áo hoa nhạt, chìa khóa', da: DA, toc: '#8d8d96', kieuToc: 'xoanNgan', maHong: true, tuoi: 1, phuDau: ['kinhVuong'],
    ao: {kieu: 'baBa', mau: '#b4a690', phu: '#8a5a5a'}, phuThan: ['dayChuyen'], mauPhu: '#a8a8b0', quan: {mau: QUAN_TOI}, giay: 'dep', mauGiay: NAU_GIAY,
    dang: {rong: 1.2},
  },
  'dv-ong-bao-ve-gia': {
    ten: 'Ông bảo vệ già, mũ cối, đồng phục xanh', da: DA_SAM, toc: BAC, kieuToc: 'ngan', nam: true, tuoi: 2, maHop: true, rau: ['ria'], mauRau: BAC,
    mu: 'muCongAn', mauMu: '#46503a',
    ao: {kieu: 'dongPhuc', mau: '#4a5a6a'}, phuThan: ['huyHieu'], quan: {mau: '#3e4856'}, giay: 'giay', mauGiay: GIAY_TOI,
    dang: {gu: 1.25},
  },
  'dv-phu-nu-di-chua': {
    ten: 'Phụ nữ đi chùa, áo lam, tóc búi, tràng hạt', da: DA, toc: DEN, kieuToc: 'buiThap', maHong: true, tuoi: 1, mat: 'cong',
    ao: {kieu: 'baBa', mau: '#7c93a8', phu: '#4b2f1c'}, phuThan: ['vongTay'], mauPhu: '#6b4a2c', quan: {mau: '#cfc9b8'}, giay: 'dep', mauGiay: '#8a7a64',
  },
  'dv-ba-goa': {
    ten: 'Bà goá, áo tang trắng, khăn tang', da: DA, toc: DEN, kieuToc: 'buiThap', maHong: true, tuoi: 1, maHop: true,
    mu: 'khanTang', mauMu: '#ece8dc',
    ao: {kieu: 'aoTang', mau: '#e4e0d4'}, quan: {mau: '#cfcabb'}, giay: 'chanTran',
    dang: {gu: 1.15, rong: 0.9},
  },
  'dv-ong-lao-danh-ca': {
    ten: 'Ông lão đánh cá, nón lá, quần xắn, chân trần', da: '#c98f68', toc: BAC, kieuToc: 'ngan', nam: true, tuoi: 2, mu: 'nonLa', mauMu: '#c7b27a',
    rau: ['lunPhun'], mauRau: BAC,
    ao: {kieu: 'aoNauSong', mau: '#5a6a68', tayNgan: true}, quan: {mau: '#40403f', kieu: 'xanGau'}, giay: 'chanTran',
    dang: {rong: 0.9, gu: 1.2},
  },
  'dv-ba-cu-nuoc-che': {
    ten: 'Bà cụ bán nước chè, khăn mỏ quạ, tạp dề', da: DA_SAM, toc: BAC, kieuToc: 'buiThap', maHong: true, tuoi: 2, mu: 'khanMoQua', mauMu: '#5a4a3a', mat: 'cong',
    ao: {kieu: 'baBa', mau: '#8a7a5a'}, phuThan: ['thatLung'], mauPhu: '#7a8a7a', quan: {mau: DEN}, giay: 'dep', mauGiay: NAU_GIAY,
    dang: {cao: 0.93, gu: 1.35},
  },
  'dv-nguoi-say-ruou': {
    ten: 'Người đàn ông say rượu, mặt đỏ, áo xô lệch', da: DA_HONG, toc: XAM_DEN, kieuToc: 'toiNgan', nam: true, tuoi: 1, mat: 'him',
    rau: ['lunPhun'], mauRau: XAM_DEN,
    ao: {kieu: 'soMi', mau: '#a8a69a'}, quan: {mau: '#4a4d58'}, giay: 'dep', mauGiay: NAU_GIAY,
    dang: {gu: 1.3, rong: 1.1},
  },
  'dv-ba-sang-trong': {
    ten: 'Bà trung niên sang trọng, vòng ngọc, dây chuyền', da: '#f2cfb0', toc: DEN, kieuToc: 'vanDau', maHong: true, tuoi: 1, mat: 'him', phuDau: ['hoaTai'],
    ao: {kieu: 'aoDai', mau: '#2f4a46', phu: '#c9b58a'}, phuThan: ['dayChuyen', 'vongTay'], mauPhu: '#7fb09a', quan: {mau: '#e6dfcf'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-ong-giao-huu': {
    ten: 'Ông giáo về hưu, kính, sơ mi trắng, áo len', da: DA, toc: BAC, kieuToc: 'chiaGiuaNam', nam: true, tuoi: 2, kinh: true, rau: ['ria'], mauRau: BAC,
    ao: {kieu: 'aoLen', mau: '#6a7080', phu: '#ece8dc'}, quan: {mau: '#3a3d4a'}, giay: 'giay', mauGiay: NAU_GIAY,
  },
  'dv-nong-dan-chong': {
    ten: 'Nông dân chồng, nón lá, áo nâu, chân trần', da: '#cf966b', toc: XAM_DEN, kieuToc: 'ngan', nam: true, tuoi: 1, mu: 'nonLa', mauMu: '#cdb97e',
    ao: {kieu: 'baBa', mau: '#6d5a44'}, quan: {mau: '#4a4440', kieu: 'xanGau'}, giay: 'chanTran',
    dang: {rong: 1.05},
  },
  'dv-nong-dan-vo': {
    ten: 'Nông dân vợ, khăn mỏ quạ, áo bà ba xanh rêu', da: '#d49c74', toc: DEN, kieuToc: 'buiThap', maHong: true, tuoi: 1, mu: 'khanMoQua', mauMu: '#6a5c46',
    ao: {kieu: 'baBa', mau: '#5a6a52'}, quan: {mau: DEN, kieu: 'xanGau'}, giay: 'chanTran',
    dang: {rong: 1.05},
  },
  'dv-ong-tho-moc': {
    ten: 'Ông thợ mộc, tạp dề da, tóc muối tiêu, bút chì', da: DA_SAM, toc: MUOI_TIEU, kieuToc: 'ngan', nam: true, tuoi: 1, rau: ['lunPhun'], mauRau: MUOI_TIEU,
    ao: {kieu: 'thun', mau: '#8a8678', tayNgan: true}, phuThan: ['thatLung'], mauPhu: '#6b4a30', quan: {mau: '#4a4a52'}, giay: 'giay', mauGiay: NAU_GIAY,
    dang: {rong: 1.15},
  },
  'dv-dan-ba-dien': {
    ten: 'Người đàn bà điên, tóc rối bù, áo rách xám', da: '#cfa88a', toc: '#4a4650', kieuToc: 'roiBu', tuoi: 1, maHop: true,
    ao: {kieu: 'baBa', mau: '#7a766c'}, quan: {mau: '#46433f'}, giay: 'chanTran',
    dang: {gu: 1.3, rong: 0.85},
  },
  'dv-cu-ba-vung-cao': {
    ten: 'Cụ bà dân tộc vùng cao, khăn chàm, áo chàm', da: DA_SAM, toc: BAC, kieuToc: 'buiThap', maHong: true, tuoi: 2, maHop: true,
    mu: 'khanVan', mauMu: '#1f3a5a',
    ao: {kieu: 'baBa', mau: '#24405e', phu: '#b04a4a'}, phuThan: ['dayChuyen'], mauPhu: '#c8c8d0', quan: {mau: '#1f3a5a', kieu: 'vayDai'}, giay: 'chanTran',
    dang: {cao: 0.92, gu: 1.3},
  },
};
