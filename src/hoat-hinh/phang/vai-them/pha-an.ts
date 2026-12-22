// Chín vai chung của series Tiếng Gõ Nửa Đêm (pa001–pa010), 2026-12-21. Giữ nguyên cả mười tập; bản đổi áo khai ở src/tap/<mã>/phang/.
// Chi tiết bắt buộc lấy từ kịch bản: stories/pha-an/ke-hoach-am-hinh.md mục 3.
import type {VaiPhang} from '../vai';

const DA = '#f5d5b8', DA_SAM = '#d9a77f', DA_SANG = '#f2cfb0';
const DEN = '#1d1b24', BAC = '#d6d6dc', GIAY_TOI = '#1a1716', NAU_GIAY = '#4a3a2c', VAI_XANH = '#4f78a8';
const CANH_PHUC = {kieu: 'dongPhuc', mau: '#5a6640', caVat: '#2b2b24'} as const, QUAN_CP = '#4a5535';

export const VAI_PHA_AN: Record<string, VaiPhang> = {
  'dv-khuong-duc': {
    ten: 'Khương Dực, 25–28 tuổi, gầy, tóc hơi dài', da: DA, toc: DEN, kieuToc: 'chiaGiuaNam', nam: true, phuThan: ['huyHieu'],
    ao: CANH_PHUC, quan: {mau: QUAN_CP}, giay: 'giay', mauGiay: GIAY_TOI, dang: {rong: 0.9},
  },
  'dv-nghiem-bach': {
    ten: 'Sư phụ Nghiêm Bách, gần 60, tóc bạc, kính', da: DA_SAM, toc: '#b9b9c0', kieuToc: 'ngan', nam: true, kinh: true, tuoi: 2, maHop: true, phuThan: ['huyHieu'],
    ao: CANH_PHUC, quan: {mau: QUAN_CP}, giay: 'giay', mauGiay: NAU_GIAY,
  },
  'dv-chu-hua': {
    ten: 'Chú Hứa, ngoài 50, ống tay bọc xanh, chùm chìa', da: DA, toc: '#5b5b64', kieuToc: 'chaiDau', nam: true, mat: 'cong', tuoi: 1, maHong: true,
    phuThan: ['ongTay', 'chumChia'], mauPhu: VAI_XANH,
    ao: {kieu: 'soMi', mau: '#cfd3cc'}, quan: {mau: '#4b4a52'}, giay: 'giay', mauGiay: NAU_GIAY, dang: {rong: 1.18, cao: 0.96},
  },
  'dv-ba-ngoai': {
    ten: 'Bà ngoại, hơn 70, búi tóc gọn', da: DA_SAM, toc: BAC, kieuToc: 'buiThap', maHong: true, tuoi: 2, maHop: true,
    ao: {kieu: 'baBa', mau: '#6d5566'}, quan: {mau: '#2a2730'}, giay: 'dep', mauGiay: NAU_GIAY, dang: {cao: 0.88, gu: 1.1, rong: 0.95},
  },
  'dv-khuong-tinh': {
    ten: 'Mẹ, Khương Tĩnh, 31 tuổi, tóc cặp cao, áo len xanh', da: DA_SANG, toc: DEN, kieuToc: 'buiCao', maHong: true, phuDau: ['kepToc'], phuThan: ['vaKhuyu'],
    ao: {kieu: 'aoLen', mau: '#3f7f95', phu: '#2f6377'}, quan: {mau: '#2f2c33'}, giay: 'giay', mauGiay: '#39343c', dang: {cao: 0.92, rong: 0.94},
  },
  'dv-doi-truong-loi': {
    ten: 'Đội trưởng Lôi, ngoài 40, vai ngang, mặt cau', da: DA_SAM, toc: DEN, kieuToc: 'huiCua', nam: true, mat: 'him', tuoi: 1, rau: ['lunPhun'], mauRau: '#3b3b44',
    mu: 'muCongAn', mauMu: '#4f5a3a', phuThan: ['huyHieu'],
    ao: CANH_PHUC, quan: {mau: QUAN_CP}, giay: 'giay', mauGiay: GIAY_TOI, dang: {rong: 1.15, cao: 1.02},
  },
  'dv-anh-phung': {
    ten: 'Anh Phùng, to béo, mặt tròn', da: DA, toc: DEN, kieuToc: 'dauDinh', nam: true, maHong: true, tuoi: 1,
    ao: {...CANH_PHUC, caVat: undefined}, quan: {mau: QUAN_CP}, giay: 'giay', mauGiay: GIAY_TOI, dang: {rong: 1.28, dauTo: 1.08},
  },
  'dv-chi-on': {
    ten: 'Chị Ôn, pháp y, gầy, áo blouse', da: DA_SANG, toc: DEN, kieuToc: 'duoiNgua', maHong: true, mat: 'him',
    ao: {kieu: 'aoBlouse', mau: '#f1f1ec', phu: '#9db08a'}, quan: {mau: '#3d4a5c'}, giay: 'giay', mauGiay: GIAY_TOI, dang: {rong: 0.88},
  },
  'dv-duc-sau-tuoi': {
    ten: 'Dực lúc sáu tuổi, chìa đồng đeo cổ', da: DA, toc: DEN, kieuToc: 'ngan', nam: true, maHong: true, phuThan: ['chiaDeoCo'],
    ao: {kieu: 'thun', mau: '#d9b45a', phu: '#f3e4b8'}, quan: {mau: '#4a5a78', kieu: 'sooc'}, giay: 'dep', mauGiay: NAU_GIAY, dang: {cao: 0.6},
  },
};
