// Cảnh của ld001 bản nét phẳng (kế hoạch: art/ke-hoach-dung-phang-ld001.md). Neo = mấy chữ đầu câu mở cảnh.
// Hiện có chương 1 (cảnh 1–4); các cảnh sau dựng ở gói C, D.
import type {DinhNghiaCanh} from '../../../hoat-hinh/cau';
import {Canh1, Canh2, Canh3, Canh4} from './chuong-1';

export const LD001_PHANG: DinhNghiaCanh[] = [
  {id: 1, ten: 'Trong kho', neo: 'Cha tôi mất trong đám cháy', C: Canh1},
  {id: 2, ten: 'Gọi điện', neo: 'Ba ngày trước, tôi đang cắt giấy', C: Canh2},
  {id: 3, ten: 'Đầu trấn, xe đen', neo: 'Hôm sau tôi lên chuyến tàu', C: Canh3},
  {id: 4, ten: 'Tiệm cháy, đôi giày giấy', neo: 'Tiệm hàng mã nhà tôi nằm ở rìa chợ', C: Canh4},
];
