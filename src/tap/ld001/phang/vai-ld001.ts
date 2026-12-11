// Vai riêng của ld001 dùng chung cho chương 7–9: khai một lần vào DOAN để DanCanh.nguoi gọi bằng tên.
// Giữ đúng ngoại hình các chương trước (ông Tần ở chương 2, thầy Thạch và cô Hà già ở chương 4, Kiều Hạnh ở chương 5).
import {DOAN} from '../../../hoat-hinh/phang/vai';

DOAN['ld001-ong-tan'] = {
  ...DOAN['dv-dai-gia'],
  ten: 'Ông Tần, tóc muối tiêu chải ngược, áo dài than',
  toc: '#8a8a92', kieuToc: 'chaiDau',
  ao: {kieu: 'aoDai', mau: '#3b3b44', phu: '#8d8d94'},
  dang: {cao: 1.06, rong: 0.95},
};
DOAN['ld001-thay-thach'] = {
  ...DOAN['dv-thay-cung'],
  ten: 'Thầy Thạch, đạo bào xám tro, mũ vải',
  ao: {...DOAN['dv-thay-cung'].ao, mau: '#625f67', phu: '#77727a'},
  mauMu: '#403c43',
};
DOAN['ld001-co-ha'] = {
  ...DOAN['dv-phu-nu-trung-nien-gia'],
  ten: 'Cô Hà già đi, tóc bạc xoăn, má hóp',
  dang: {...DOAN['dv-phu-nu-trung-nien-gia'].dang, rong: 0.98},
};
// Kiều Hạnh khi hiện về đêm cưới: áo cưới cũ ướt, gấu rách, chân trần (dv-ma-nu-ao-do).
DOAN['ld001-hanh-ma'] = {...DOAN['dv-ma-nu-ao-do'], ten: 'Kiều Hạnh hồn ma, áo cưới cũ ướt'};
// Kiều Hạnh đêm cuối chương 9: áo vải thô bạc màu, tóc búi, mặt tròn mắt cong, chân trần.
DOAN['ld001-hanh-tho'] = {...DOAN['dv-co-gai-lang'], ten: 'Kiều Hạnh áo vải thô, chân trần', mat: 'cong', giay: 'chanTran'};
// Cậu cả nhà Tần: mặt trắng như sáp, nằm giường tre.
DOAN['ld001-cau-tan'] = {...DOAN['dv-chang-trai-quyen-quy'], ten: 'Cậu cả nhà Tần, mặt trắng sáp', da: '#e9e4dc', mat: 'cham'};
