// Vai thêm lô 2 (2026-12-11): nghề nghiệp, tôn giáo, tâm linh, hồn ma. Mã 'dv-<mô tả ngắn>', không trùng vai.ts. Màu tự khai trong file này.
import type {VaiPhang} from '../vai';

const DA = '#f5d5b8';
const DA_SAM = '#d9a77f';
const DA_SANG = '#f2cfb0';
const DA_MA = '#a9b9bd'; // da hồn ma: xám xanh
const DA_CHET_NUOC = '#8fb0b4'; // xanh hơn, như ngâm nước
const BAC = '#d6d6dc';
const MUOI_TIEU = '#6d6d76';
const XAM_DEN = '#3b3b44';
const DEN = '#1d1b24';
const GIAY_TOI = '#1a1716';
const QUAN_TOI = '#2f2c33';
const NAU_GIAY = '#4a3a2c';

export const VAI_NGHE_MA: Record<string, VaiPhang> = {
  // ---- nghề nghiệp
  'dv-bac-si-nam': {
    ten: 'Bác sĩ nam, áo blouse, kính, thẻ đeo', da: DA, toc: DEN, kieuToc: 'chiaGiuaNam', nam: true, kinh: true, phuThan: ['theDeo'], mauPhu: '#2f6fa8',
    ao: {kieu: 'aoBlouse', mau: '#f1f1ec', phu: '#9ec3d6'}, quan: {mau: '#3d4a5c'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-bac-si-nu': {
    ten: 'Bác sĩ nữ, áo blouse, tóc búi, kính', da: DA_SANG, toc: DEN, kieuToc: 'buiThap', maHong: true, phuDau: ['kinhTron'], phuThan: ['theDeo'], mauPhu: '#2f6fa8',
    ao: {kieu: 'aoBlouse', mau: '#f1f1ec', phu: '#9ec3d6'}, quan: {mau: '#3d4a5c'}, giay: 'giay', mauGiay: '#e8e2d6',
  },
  'dv-y-ta-gia': {
    ten: 'Y tá già, mũ y tá, tóc bạc, mặt nghiêm', da: DA, toc: BAC, kieuToc: 'buiThap', maHong: true, tuoi: 2, mu: 'muYTa', mauMu: '#f4f1ea', mat: 'him',
    ao: {kieu: 'aoBlouse', mau: '#e8eef0', phu: '#7aa6a0'}, quan: {mau: '#e8eef0'}, giay: 'giay', mauGiay: '#e8e2d6',
    dang: {rong: 1.05},
  },
  'dv-benh-nhan': {
    ten: 'Bệnh nhân, áo sọc, mặt hốc hác', da: '#e6c9ae', toc: XAM_DEN, kieuToc: 'ngan', nam: true, maHop: true, tuoi: 1,
    ao: {kieu: 'aoBenhNhan', mau: '#c9d6e3', phu: '#5f7fa3'}, quan: {mau: '#c9d6e3'}, giay: 'dep', mauGiay: NAU_GIAY,
    dang: {rong: 0.85},
  },
  'dv-cong-an-nu': {
    ten: 'Công an nữ, mũ kê-pi, tóc búi thấp', da: DA, toc: DEN, kieuToc: 'buiThap', maHong: true, mu: 'muCongAn', mauMu: '#4f5a3a',
    ao: {kieu: 'dongPhuc', mau: '#5a6640', caVat: '#2b2b24'}, quan: {mau: '#4a5535'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-trung-uy-tre': {
    ten: 'Trung úy trẻ, đồng phục, mắt sắc', da: DA, toc: DEN, kieuToc: 'huiCua', nam: true, mat: 'him', phuThan: ['huyHieu'],
    ao: {kieu: 'dongPhuc', mau: '#5a6640', caVat: '#2b2b24'}, quan: {mau: '#4a5535'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-bo-doi': {
    ten: 'Bộ đội, mũ cối, áo quân phục', da: DA_SAM, toc: DEN, kieuToc: 'huiCua', nam: true, mu: 'muBoDoi', mauMu: '#6a7446', tuoi: 1,
    ao: {kieu: 'aoBoDoi', mau: '#6a7446'}, quan: {mau: '#5d6840'}, giay: 'giay', mauGiay: '#3a3226',
  },
  'dv-su-co': {
    ten: 'Sư cô, áo lam, mũ ni, tràng hạt', da: DA, toc: '#4a4650', kieuToc: 'cao', maHong: true, mu: 'muNiSu', mauMu: '#5b6f86', mat: 'cong',
    ao: {kieu: 'caSa', mau: '#5b79a0', phu: '#2c3f5c', tayRong: true}, quan: {mau: '#5b79a0'}, giay: 'dep', mauGiay: NAU_GIAY,
  },
  'dv-chu-tieu': {
    ten: 'Chú tiểu, đầu trọc, áo nâu nhỏ', da: DA, toc: '#4a4650', kieuToc: 'cao', nam: true, mat: 'cong',
    ao: {kieu: 'caSa', mau: '#a8703a', phu: '#4b2f1c'}, quan: {mau: '#a8703a'}, giay: 'dep', mauGiay: NAU_GIAY,
    dang: {cao: 0.72},
  },
  'dv-cha-xu': {
    ten: 'Cha xứ, áo đen cổ trắng, tóc bạc', da: DA, toc: BAC, kieuToc: 'chaiDau', nam: true, tuoi: 2, phuThan: ['dayChuyen'], mauPhu: '#c9c9cf',
    ao: {kieu: 'vest', mau: '#1c1b22', phu: '#1c1b22', caVat: '#f1f1ec'}, quan: {mau: '#1c1b22'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-dao-si': {
    ten: 'Đạo sĩ, đạo bào, tóc dài búi, râu dài', da: DA_SAM, toc: XAM_DEN, kieuToc: 'dauDinh', nam: true, rau: ['de', 'riaMong'], mauRau: XAM_DEN, tuoi: 1,
    ao: {kieu: 'daoBao', mau: '#2d4a5e', phu: '#d9b43a'}, quan: {mau: '#2d4a5e'}, giay: 'dep', mauGiay: GIAY_TOI,
    dang: {cao: 1.05, rong: 0.9},
  },
  'dv-phap-su': {
    ten: 'Pháp sư, khăn vấn đen, đạo bào đỏ thẫm', da: DA_SAM, toc: DEN, kieuToc: 'daiNam', nam: true, mu: 'khanVan', mauMu: '#1c1a20', rau: ['quaiNon'], mauRau: DEN, mat: 'him',
    ao: {kieu: 'daoBao', mau: '#7a1f27', phu: '#d9b43a'}, quan: {mau: '#7a1f27'}, giay: 'dep', mauGiay: GIAY_TOI,
  },
  'dv-ba-dong': {
    ten: 'Bà đồng, áo dài đỏ, khăn vấn, vòng vàng', da: DA_SAM, toc: DEN, kieuToc: 'buiThap', maHong: true, tuoi: 1, mu: 'khanVan', mauMu: '#b8271f', phuThan: ['vongTay'], mauPhu: '#d9b43a',
    ao: {kieu: 'aoDai', mau: '#b8271f', phu: '#d9b43a'}, quan: {mau: '#e6dfcf'}, giay: 'dep', mauGiay: NAU_GIAY,
  },
  'dv-thay-boi-mu': {
    ten: 'Thầy bói mù, kính râm, áo nâu, râu thưa', da: DA_SAM, toc: MUOI_TIEU, kieuToc: 'toiNgan', nam: true, phuDau: ['kinhRam'], rau: ['de'], mauRau: MUOI_TIEU, tuoi: 2,
    ao: {kieu: 'aoTuThan', mau: '#6b513a'}, quan: {mau: QUAN_TOI}, giay: 'dep', mauGiay: NAU_GIAY,
    dang: {gu: 1.2},
  },
  'dv-tai-xe-taxi-dem': {
    ten: 'Tài xế taxi đêm, áo sơ mi, mắt thâm', da: DA_SAM, toc: DEN, kieuToc: 'ngan', nam: true, tuoi: 1, maHop: true,
    ao: {kieu: 'soMi', mau: '#9aa3ad', tayNgan: true}, quan: {mau: QUAN_TOI}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-lao-cong': {
    ten: 'Lao công quét đường, áo cam, nón lá, khẩu trang', da: DA_SAM, toc: XAM_DEN, kieuToc: 'buiThap', maHong: true, tuoi: 1, mu: 'nonLa', mauMu: '#d9c58a', phuDau: ['khauTrang'],
    ao: {kieu: 'aoKhoacGio', mau: '#e0751f'}, quan: {mau: '#3a4a5c'}, giay: 'dep', mauGiay: NAU_GIAY,
  },
  'dv-bao-ve-nha-xac': {
    ten: 'Bảo vệ nhà xác, đồng phục xám, đèn pin ở đạo cụ', da: DA_SAM, toc: MUOI_TIEU, kieuToc: 'huiCua', nam: true, tuoi: 1, maHop: true, mu: 'muCongAn', mauMu: '#3a3f4a',
    ao: {kieu: 'dongPhuc', mau: '#4a4f5c', caVat: '#22242b'}, quan: {mau: '#383c48'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-phong-vien': {
    ten: 'Phóng viên, túi đeo chéo, áo gió (máy ảnh là đạo cụ)', da: DA, toc: DEN, kieuToc: 'ngan', nam: true, phuThan: ['tuiCheo', 'theDeo'], mauPhu: '#6b4a2f',
    ao: {kieu: 'aoKhoacGio', mau: '#6f7a5c'}, quan: {mau: '#4a4a52'}, giay: 'giay', mauGiay: NAU_GIAY,
  },
  'dv-nhan-vien-tang-le': {
    ten: 'Nhân viên tang lễ, áo trắng, băng tang, mặt buồn', da: DA, toc: DEN, kieuToc: 'chiaGiuaNam', nam: true, mu: 'khanTang', mauMu: '#f1f1ec', phuThan: ['bangTang'],
    ao: {kieu: 'aoTang', mau: '#f1f1ec'}, quan: {mau: '#f1f1ec'}, giay: 'dep', mauGiay: NAU_GIAY,
  },
  // ---- hồn ma (tư thế treo dùng cho dv-hon-treo-co)
  'dv-ma-nu-toc-phu-mat': {
    ten: 'Ma nữ tóc phủ mặt, váy trắng', da: DA_MA, toc: '#101117', kieuToc: 'phuMat', ma: true,
    ao: {kieu: 'vayLien', mau: '#e8e6e0'}, quan: {mau: '#e8e6e0', kieu: 'vayDai'}, giay: 'chanTran',
  },
  'dv-ma-co-dau': {
    ten: 'Ma cô dâu váy trắng rách, tóc ướt', da: DA_MA, toc: '#15161d', kieuToc: 'daiUot', ma: true,
    ao: {kieu: 'aoCuoiTrang', mau: '#e2dfd6'}, quan: {mau: '#e2dfd6'}, giay: 'chanTran',
  },
  'dv-ma-chet-duoi': {
    ten: 'Ma chết đuối, tóc ướt rủ hai bên, da xanh', da: DA_CHET_NUOC, toc: '#0f1a1f', kieuToc: 'uotHaiBen', ma: true, maHop: true, phuDau: ['mauTran'],
    ao: {kieu: 'aoDai', mau: '#6f7d7a'}, quan: {mau: '#4a5552'}, giay: 'chanTran',
  },
  'dv-ma-tre-con': {
    ten: 'Ma trẻ con, áo thun bạc, mắt thâm', da: DA_MA, toc: '#15161d', kieuToc: 'bimDoi', ma: true,
    ao: {kieu: 'thun', mau: '#b9b6ac'}, quan: {mau: '#6a6a72', kieu: 'sooc'}, giay: 'chanTran',
    dang: {cao: 0.62},
  },
  'dv-ma-ba-gia': {
    ten: 'Ma bà già, tóc bạc xõa, áo bà ba tả tơi', da: DA_MA, toc: '#c9c9d0', kieuToc: 'daiThang', ma: true, tuoi: 2, maHop: true,
    ao: {kieu: 'baBa', mau: '#8a8f86'}, quan: {mau: '#3b3b44'}, giay: 'chanTran',
    dang: {gu: 1.5, cao: 0.94},
  },
  'dv-ma-linh-cu': {
    ten: 'Ma lính cũ, áo bộ đội rách, mũ cối, máu', da: DA_MA, toc: '#15161d', kieuToc: 'huiCua', nam: true, ma: true, mu: 'muBoDoi', mauMu: '#4d5535', phuDau: ['mauTran'],
    ao: {kieu: 'aoBoDoi', mau: '#4d5535'}, quan: {mau: '#454c30'}, giay: 'chanTran',
  },
  'dv-ma-hoc-sinh': {
    ten: 'Ma học sinh, đồng phục, tóc kẹp', da: DA_MA, toc: '#15161d', kieuToc: 'hocSinhKep', ma: true,
    ao: {kieu: 'aoHocSinh', mau: '#d6d8d4'}, quan: {mau: '#2f3a5c'}, giay: 'chanTran',
    dang: {cao: 0.78},
  },
  'dv-hon-treo-co': {
    ten: 'Hồn người treo cổ, đầu nghiêng (dùng tư thế treo)', da: '#8fa3a8', toc: '#1a1a22', kieuToc: 'ngan', nam: true, ma: true, maHop: true, tuoi: 1,
    ao: {kieu: 'soMi', mau: '#a8a69c', tayNgan: false}, quan: {mau: '#3b3b44'}, giay: 'chanTran',
    dang: {rong: 0.9},
  },
  'dv-ma-nam-ao-trang': {
    ten: 'Ma nam áo tang trắng, mặt trắng bệch', da: '#c3ced0', toc: '#101117', kieuToc: 'chiaGiuaNam', nam: true, ma: true, maHop: true,
    ao: {kieu: 'aoTang', mau: '#dcdad2'}, quan: {mau: '#dcdad2'}, giay: 'chanTran',
  },
  'dv-ma-nu-ao-dai-den': {
    ten: 'Ma nữ áo dài đen, tóc xõa thẳng', da: DA_MA, toc: '#0d0e14', kieuToc: 'daiThang', ma: true,
    ao: {kieu: 'aoDai', mau: '#1d1c24'}, quan: {mau: '#e6dfcf'}, giay: 'chanTran',
  },
};
