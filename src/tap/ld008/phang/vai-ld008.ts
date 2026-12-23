// Vai riêng của ld008 (Bốn đám giỗ), khai một lần vào DOAN. Phân vai: episodes/linh-di/ld008-bon-dam-gio/outline.md.
import {DOAN, MA_VAI, NHOM_VAI, type VaiPhang} from '../../../hoat-hinh/phang/vai';

const VAI: Record<string, VaiPhang> = {
  'ld008-ngan': {
    ...DOAN['dv-co-gai-tre-2'], ten: 'Ngần, 26 tuổi, tóc bím một bên, áo vàng nghệ', kieuToc: 'bimMot',
    ao: {kieu: 'baBa', mau: '#d6a548', phu: '#a87a2c'}, quan: {mau: '#3b3340'}, giay: 'dep', mauGiay: '#5a4030',
  },
  'ld008-ngan-be': {
    ...DOAN['dv-be-gai'], ten: 'Ngần hồi bé, hai bím tóc, áo vàng', ao: {kieu: 'thun', mau: '#e2b85c', phu: '#fff0c8'}, quan: {mau: '#5a4a52', kieu: 'sooc'}, giay: 'dep', mauGiay: '#8a5a3a',
  },
  'ld008-ba': {...DOAN['dv-ba-cu'], ten: 'Bà nội, 76 tuổi, tóc bạc búi, áo nâu'},
  'ld008-bo': {
    ...DOAN['dv-dan-ong-trung-nien'], ten: 'Bố, 50 tuổi, thợ mộc, áo xanh bạc màu', ao: {kieu: 'soMi', mau: '#7f97ad'}, quan: {mau: '#5d4a3a'}, giay: 'dep', mauGiay: '#3d3028',
  },
  'ld008-me': {
    ...DOAN['dv-phu-nu-trung-nien'], ten: 'Mẹ, áo bà ba tím nhạt, tóc búi thấp', kieuToc: 'buiThap', ao: {kieu: 'baBa', mau: '#a58bad', phu: '#7c6386'},
  },
  // --- hồi ức và người ngoài (chương 2–8)
  'ld008-ba-tre': {
    ...DOAN['dv-phu-nu-trung-nien'], ten: 'Bà hồi trẻ, 35 tuổi, tóc búi thấp, áo nâu', toc: '#231d1f', kieuToc: 'buiThap', tuoi: 0, ao: {kieu: 'baBa', mau: '#7a5a3e', phu: '#5b412c'}, quan: {mau: '#2f2a2c'}, giay: 'chanTran', dang: {},
  },
  'ld008-ba-giua': {...DOAN['dv-ba-cu'], ten: 'Bà 27 năm trước, tóc muối tiêu', toc: '#77747c', tuoi: 1, dang: {gu: 0.6, cao: 0.96}},
  'ld008-bo-tre': {
    ...DOAN['dv-dan-ong-trung-nien'], ten: 'Bố hồi mới cưới, 23 tuổi', tuoi: 0, ao: {kieu: 'soMi', mau: '#7f97ad'}, quan: {mau: '#5d4a3a'}, giay: 'dep', mauGiay: '#3d3028',
  },
  'ld008-me-tre': {
    ...DOAN['dv-phu-nu-trung-nien'], ten: 'Mẹ hồi mới cưới', tuoi: 0, kieuToc: 'buiThap', ao: {kieu: 'baBa', mau: '#a58bad', phu: '#7c6386'}, dang: {},
  },
  'ld008-bo-uot': {
    ...DOAN['dv-dan-ong-trung-nien'], ten: 'Bố, áo quần ướt sũng', ao: {kieu: 'soMi', mau: '#657a8f'}, quan: {mau: '#3f3229'}, giay: 'chanTran', phuDau: ['maiUot'],
  },
  'ld008-ben': {
    ...DOAN['dv-be-trai-lam-lem'], ten: 'Bền chín tuổi, đầu đinh, áo xanh bạc', ao: {kieu: 'thun', mau: '#7f97ad', phu: '#6a8096'}, quan: {mau: '#5d4a3a', kieu: 'sooc'},
  },
  'ld008-ben-10': {
    ...DOAN['dv-be-trai-lam-lem'], ten: 'Bố năm mười tuổi trong ảnh, áo trắng', ao: {kieu: 'soMi', mau: '#e6e2d6'}, quan: {mau: '#4a4038'}, giay: 'dep', mauGiay: '#3a2f28',
  },
  'ld008-ben-15': {
    ...DOAN['dv-be-trai-lam-lem'], ten: 'Bố mười lăm tuổi, học nghề mộc', kieuToc: 'ngan', ao: {kieu: 'soMi', mau: '#7f97ad'}, quan: {mau: '#5d4a3a'}, giay: 'dep', mauGiay: '#3d3028', dang: {cao: 0.86, rong: 0.9},
  },
  'ld008-hoa': {
    ...DOAN['dv-be-trai'], ten: 'Hòa chín tuổi, húi cua, áo nâu', ao: {kieu: 'thun', mau: '#b98a5a', phu: '#8f6a42'}, quan: {mau: '#4d4a44', kieu: 'sooc'}, giay: 'chanTran',
  },
  'ld008-tuat': {
    ...DOAN['dv-dan-ong-trung-nien'], ten: 'Ông Tuất hàng xóm, áo ba lỗ, hói', kieuToc: 'hoi', toc: '#4a464a', tuoi: 2, rau: ['ria'], mauRau: '#4a464a', ao: {kieu: 'aoThunBaLo', mau: '#e4ddca'}, quan: {mau: '#6b6455', kieu: 'sooc'}, giay: 'dep', mauGiay: '#4a3a2c', dang: {rong: 1.18},
  },
  'ld008-lai-xe': {
    ...DOAN['dv-thanh-nien-lang'], ten: 'Anh lái xe chở gỗ, mũ lưỡi trai', mu: 'luoiTrai', mauMu: '#a8452f', ao: {kieu: 'thun', mau: '#6f8a5c', phu: '#5a7048'}, quan: {mau: '#4a4a52'}, giay: 'giay', mauGiay: '#3a3030',
  },
  'ld008-chat': {
    ...DOAN['dv-ong-cu'], ten: 'Ông Chắt, ngoài 80, da đen như củ nâu, mũ phớt cũ', da: '#a9714c', kieuToc: 'bacThua', mu: 'muPhot', mauMu: '#6d6250', ao: {kieu: 'aoNauSong', mau: '#5f6f62'}, quan: {mau: '#3f3c3a', kieu: 'xanGau'}, giay: 'chanTran',
  },
  'ld008-chat-khong-mu': {
    ...DOAN['dv-ong-cu'], ten: 'Ông Chắt bỏ mũ', da: '#a9714c', kieuToc: 'bacThua', ao: {kieu: 'aoNauSong', mau: '#5f6f62'}, quan: {mau: '#3f3c3a', kieu: 'xanGau'}, giay: 'chanTran',
  },
  'ld008-chat-tre': {
    ...DOAN['dv-dan-ong-trung-nien'], ten: 'Ông Chắt hồi lái đò, ngoài 40', da: '#b97f58', tuoi: 1, rau: ['ria'], mauRau: '#231d1f', ao: {kieu: 'aoNauSong', mau: '#5f6f62'}, quan: {mau: '#3f3c3a', kieu: 'xanGau'}, giay: 'chanTran',
  },
  'ld008-cau': {
    ...DOAN['dv-dan-ong-trung-nien'], ten: 'Cậu ruột hồi trẻ, gầy rộc', tuoi: 0, maHop: true, ao: {kieu: 'soMi', mau: '#9c8f76'}, quan: {mau: '#4d463c', kieu: 'xanGau'}, giay: 'dep', mauGiay: '#4a3a2c', dang: {rong: 0.86},
  },
  'ld008-cau-gia': {
    ...DOAN['dv-ong-cu'], ten: 'Cậu ruột, gần 70, áo len', kieuToc: 'ngan', rau: [], ao: {kieu: 'aoLen', mau: '#8f7a5a'}, dang: {gu: 1, rong: 0.92},
  },
  'ld008-lua': {
    ...DOAN['dv-phu-nu-trung-nien'], ten: 'Lụa, mẹ đẻ của Bền', tuoi: 0, toc: '#231d1f', kieuToc: 'daiBuocThap', ao: {kieu: 'baBa', mau: '#c9b8a0', phu: '#a18f76'}, giay: 'chanTran', dang: {},
  },
};
for (const [k, v] of Object.entries(VAI)) {
  if (!DOAN[k]) MA_VAI.push(k);
  DOAN[k] = v; NHOM_VAI[k] = 'ld008';
}
