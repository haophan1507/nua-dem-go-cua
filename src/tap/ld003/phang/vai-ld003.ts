// Vai riêng của ld003 (Đừng mở cửa bằng tay trái), khai một lần vào DOAN để DanCanh.nguoi gọi bằng tên.
// Phân vai: bang-canh.md của tập. Bản nháp 2026-12-17, chờ người dùng duyệt.
import {DOAN} from '../../../hoat-hinh/phang/vai';

const QUAN_TOI = '#2f2c33', DEN = '#1d1b24', MUOI_TIEU = '#6d6d76', BAC = '#d6d6dc', XANH_KE = '#6f93b8';

// Nhà Thư
DOAN['ld003-thu'] = {
  ...DOAN['dv-hs-tieu-hoc-nu'], ten: 'Thư, 10 tuổi', phuThan: undefined,
  ao: {kieu: 'thun', mau: '#efd98a'}, quan: {mau: '#5b6b8a', kieu: 'sooc'}, giay: 'chanTran', dang: {cao: 0.7},
};
DOAN['ld003-me'] = {
  ...DOAN['dv-nong-dan-vo'], ten: 'Mẹ, 44 tuổi', da: '#eac3a0', mu: undefined,
  ao: {kieu: 'baBa', mau: '#6f8288'}, quan: {mau: QUAN_TOI}, giay: 'dep', mauGiay: '#4a3a2c', dang: {rong: 0.95},
};
DOAN['ld003-me-ao-dai'] = {...DOAN['ld003-me'], ten: 'Mẹ, áo dài nâu', ao: {kieu: 'aoDai', mau: '#6b4a38'}, quan: {mau: '#ece6d6'}};
DOAN['ld003-me-dem'] = {...DOAN['ld003-me'], ten: 'Mẹ, đồ ngủ, tóc xõa', kieuToc: 'daiThang', ao: {kieu: 'aoNgu', mau: '#b9b3a6', phu: '#e6e0d2'}, quan: {mau: '#b9b3a6'}, giay: 'chanTran'};
DOAN['ld003-me-uot'] = {...DOAN['ld003-me-dem'], ten: 'Mẹ, tóc ướt', da: '#dcc4b0', kieuToc: 'uotHaiBen', maHong: false};
DOAN['ld003-me-gia'] = {...DOAN['ld003-me'], ten: 'Mẹ, hơn 60 tuổi', toc: BAC, tuoi: 2, dang: {rong: 0.95, cao: 0.96, gu: 1.3}};
DOAN['ld003-bo'] = {
  ...DOAN['dv-bo-vo'], ten: 'Bố, 45 tuổi', da: '#d9a77f', kinh: false, kieuToc: 'ngan', toc: '#3f3e46',
  ao: {kieu: 'soMi', mau: XANH_KE}, quan: {mau: '#3a3d4a'}, giay: 'dep', mauGiay: '#3a2f28',
};
DOAN['ld003-khai'] = {
  ...DOAN['dv-hs-cap-ba-nam'], ten: 'Anh Khải, 17 tuổi', phuDau: ['taiNghe'], phuThan: undefined,
  ao: {kieu: 'thun', mau: '#7d8f9c'}, quan: {mau: '#2b3140', kieu: 'sooc'}, giay: 'dep', mauGiay: '#3a3030', dang: {cao: 0.96, rong: 0.9},
};
DOAN['ld003-thu-lon'] = {
  ...DOAN['dv-sinh-vien-nu'], ten: 'Thư, ngoài 30', phuDau: undefined, phuThan: undefined, toc: DEN, tuoi: 1,
  ao: {kieu: 'soMi', mau: '#efe0b4'}, quan: {mau: '#4a5568'}, giay: 'dep', mauGiay: '#4a3a2c',
};
DOAN['ld003-con-gai'] = {
  ...DOAN['dv-be-gai-bim-ma-nhat'], ten: 'Con gái Thư, 7 tuổi', da: '#f2cfb0', toc: DEN, tuoi: 0, maHop: false,
  ao: {kieu: 'vayLien', mau: '#f0b9a6', phu: '#fff3ec'}, quan: {mau: '#f0b9a6', kieu: 'vayNgan'}, dang: {cao: 0.62},
};

// Người giúp
DOAN['ld003-ong-nhan'] = {
  ...DOAN['dv-cu-ong-chong-gay'], ten: 'Ông Nhẫn', matDuc: -1, da: '#d9a77f', phuThan: ['tuiCheo'], mauPhu: '#6b4a32',
  ao: {kieu: 'baBa', mau: '#6e5138'}, quan: {mau: '#3a3036'},
};
DOAN['ld003-hien'] = {...DOAN['dv-cong-an'], ten: 'Chú Hiển, ngoài 50', mu: undefined, toc: MUOI_TIEU, tuoi: 1, dang: {rong: 1.1}};
DOAN['ld003-hien-thuong'] = {...DOAN['ld003-hien'], ten: 'Chú Hiển, thường phục', ao: {kieu: 'soMi', mau: '#8a8f86', tayNgan: true}, quan: {mau: '#3d3f46'}};
DOAN['ld003-vu'] = {...DOAN['dv-trung-uy-tre'], ten: 'Anh Vũ, 23 tuổi', mat: 'cong', da: '#f5d5b8', dang: {rong: 0.92}};

// Khách
DOAN['ld003-loan'] = {...DOAN['dv-co-gai-thanh-pho'], ten: 'Chị Loan', phuThan: undefined};
DOAN['ld003-ba-ban-rau'] = {...DOAN['dv-ba-ban-hang-cho'], ten: 'Bà bán rau'};
DOAN['ld003-giao-hang'] = {...DOAN['dv-shipper'], ten: 'Anh giao hàng', phuDau: undefined, ao: {kieu: 'soMi', mau: '#b98a5a', tayNgan: true}};
DOAN['ld003-xe-om'] = {...DOAN['dv-ong-xe-om'], ten: 'Chú xe ôm'};
DOAN['ld003-vu-uot'] = {...DOAN['ld003-vu'], ten: 'Anh Vũ, tóc ướt', phuDau: ['maiUot']};
DOAN['ld003-vu-xan'] = {...DOAN['ld003-vu'], ten: 'Anh Vũ, tay áo xắn, tóc ướt', phuDau: ['maiUot'], ao: {...DOAN['ld003-vu'].ao, tayNgan: true}};
DOAN['ld003-bo-mu'] = {...DOAN['ld003-bo'], ten: 'Bố, mũ bảo hộ', mu: 'baoHiem', mauMu: '#e0b03c'};
// Bố lúc lộ mặt sau quầy (9.8): tóc lấm tấm bạc, sơ mi kẻ ô xanh, tạp dề
DOAN['ld003-bo-bep'] = {...DOAN['ld003-bo'], ten: 'Bố sau quầy', toc: '#5a5962', ao: {kieu: 'soMi', mau: '#8fb0cf'}};
DOAN['ld003-to-truong'] = {...DOAN['dv-can-bo-xa'], ten: 'Bác tổ trưởng', kinh: false, ao: {kieu: 'soMi', mau: '#c9bfa0', tayNgan: true}};
DOAN['ld003-khai-be'] = {...DOAN['ld003-khai'], ten: 'Khải hồi bé', phuDau: undefined, ao: {kieu: 'thun', mau: '#9cbf8a'}, dang: {cao: 0.76, rong: 0.86}};
DOAN['ld003-thu-be'] = {...DOAN['ld003-thu'], ten: 'Thư hồi bé', ao: {kieu: 'thun', mau: '#f0b9a6'}, dang: {cao: 0.52}};
