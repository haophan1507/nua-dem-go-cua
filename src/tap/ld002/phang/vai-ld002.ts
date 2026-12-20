// Vai riêng của ld002 (Mượn mặt), khai một lần vào DOAN để DanCanh.nguoi gọi bằng tên.
// Phân vai ghi ở art/doan-dien-vien.md. Bốn em gái mặc áo bà ba màu hồng đỏ khác sắc (thay cho "áo hoa"), quần tối, chân trần.
// Mặt trơn của người bị lấy mặt dùng prop `tron` của NguoiPhang (không phải vai riêng).
import {DOAN} from '../../../hoat-hinh/phang/vai';

const QUAN_TOI = '#2f2c33';

// Lâm Nha, 17 tuổi: thiếu nữ quê một bím tóc, áo bà ba xanh sage (dv-thieu-nu)
DOAN['ld002-nha'] = {...DOAN['dv-thieu-nu'], ten: 'Lâm Nha, 17 tuổi, một bím tóc', giay: 'chanTran'};
// Mẹ (Quế), khoảng 38: búi tóc thấp, áo bà ba chàm bạc, có nếp mũi má
DOAN['ld002-me'] = {
  ...DOAN['dv-phu-nu-tre'],
  ten: 'Mẹ (Quế), búi thấp, áo bà ba chàm',
  tuoi: 1,
  ao: {kieu: 'baBa', mau: '#5f6b85'}, quan: {mau: QUAN_TOI}, giay: 'chanTran',
};
// Bà dì Lục: tóc bạc trắng búi cao, mặt nhẵn căng không một nếp, mắt híp lạnh, áo bà ba xám
DOAN['ld002-di-luc'] = {
  ...DOAN['dv-me-chong-kho-tinh'],
  ten: 'Bà dì Lục, tóc bạc trắng, mặt nhẵn căng',
  da: '#f4e0d0', toc: '#f1efea', tuoi: 0, maHop: false, maHong: false,
  ao: {kieu: 'baBa', mau: '#77767f'}, quan: {mau: QUAN_TOI}, giay: 'dep', mauGiay: '#3a3238',
};
// Bà Bạch: bà cụ rắn rỏi da sạm, tóc cắt ngắn, áo nâu bạc (dv-ba-cu-2, bỏ nón khi ngồi đò)
DOAN['ld002-ba-bach'] = {...DOAN['dv-ba-cu-2'], ten: 'Bà Bạch, tóc ngắn, da sạm', kieuToc: 'ngan', mu: undefined};
// Bốn em gái: em Hai 11 tuổi, em Ba khoảng 9, em Tư khoảng 5 (em Út còn ẵm ngửa, vẽ bằng bọc tã)
DOAN['ld002-em-hai'] = {
  ...DOAN['dv-be-gai-2'], ten: 'Em Hai, 11 tuổi, tóc mái bằng',
  ao: {kieu: 'baBa', mau: '#c7737a'}, quan: {mau: QUAN_TOI}, giay: 'chanTran', dang: {cao: 0.72},
};
DOAN['ld002-em-ba'] = {
  ...DOAN['dv-be-gai'], ten: 'Em Ba, hai bím tóc',
  ao: {kieu: 'baBa', mau: '#e58f9b'}, quan: {mau: QUAN_TOI}, giay: 'chanTran', dang: {cao: 0.64},
};
DOAN['ld002-em-tu'] = {
  ...DOAN['dv-be-gai-5-tuoi'], ten: 'Em Tư, bé xíu, hai búi',
  ao: {kieu: 'baBa', mau: '#efb08f'}, quan: {mau: QUAN_TOI}, giay: 'chanTran', dang: {cao: 0.52},
};
// Họ nội (hồi ức): đàn ông trung niên áo nâu
DOAN['ld002-ho-noi'] = {...DOAN['dv-dan-lang-nam'], ten: 'Người bên nội'};
// Cha: nông dân đi làm xa, sơ mi nhăn (chương 4)
DOAN['ld002-cha'] = {...DOAN['dv-dan-ong-trung-nien'], ten: 'Cha, sơ mi nhăn', ao: {kieu: 'soMi', mau: '#a9b3ba'}, quan: {mau: '#4a4040'}, giay: 'dep', mauGiay: '#3a3030'};
// Quế mười tuổi (mẹ hồi bé, ch5 hồi ức, ch8–10 trong gương và trên mặt Bảo): hai chỏm tóc, áo vàng đất
DOAN['ld002-que-be'] = {
  ...DOAN['dv-be-gai-5-tuoi'], ten: 'Quế mười tuổi, hai chỏm tóc',
  ao: {kieu: 'baBa', mau: '#c9a55a'}, quan: {mau: QUAN_TOI}, giay: 'chanTran', dang: {cao: 0.66},
};
// Bà đỡ (ch4)
DOAN['ld002-ba-do'] = {...DOAN['dv-ba-cu'], ten: 'Bà đỡ trong làng'};
// Cô gái tóc tết áo vá dưới nhà gương (ch6): người của một đợt trước
DOAN['ld002-co-toc-tet'] = {
  ...DOAN['dv-co-gai-lang'], ten: 'Cô gái tóc tết, áo vá',
  ao: {kieu: 'baBa', mau: '#8c8a76'}, quan: {mau: QUAN_TOI}, giay: 'chanTran',
};
// Phụ nữ đợt trước dưới hồ (đám đông mặt trơn)
DOAN['ld002-nguoi-ho'] = {...DOAN['dv-dan-lang-nu'], ten: 'Người đợt trước dưới hồ', giay: 'chanTran'};
