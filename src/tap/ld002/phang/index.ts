// Cảnh của ld002 (Mượn mặt) bản nét phẳng. Neo = mấy chữ đầu câu mở cảnh. Bảng cảnh: episodes/linh-di/ld002-muon-mat/bang-canh.md.
// Hiện có chương 1 (cảnh 1–4), chờ người dùng duyệt trước khi dựng tiếp.
import type {DinhNghiaCanh} from '../../../hoat-hinh/cau';
import {Canh1, Canh2, Canh3, Canh4} from './chuong-1';
import './vai-ld002';

export const LD002_PHANG: DinhNghiaCanh[] = [
  {id: 1, ten: 'Lời chào, bữa sáng không mặt', neo: 'Chào các bạn', C: Canh1},
  {id: 2, ten: 'Mẹ, em Hai, gương đồng, bà dì Lục', neo: 'Mẹ cầm khăn lau cho em Ba', C: Canh2},
  {id: 3, ten: 'Luật làng, bốn lần sinh, cái bọc', neo: 'Muốn hiểu vì sao bữa sáng', C: Canh3},
  {id: 4, ten: 'Bên giếng, ba việc, để dành', neo: 'Sau bữa sáng, mẹ bế em Út', C: Canh4},
];
