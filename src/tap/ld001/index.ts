// Cảnh của ld001 (bảng cảnh: art/ke-hoach-render-ld001.md mục 2). Neo = mấy chữ đầu câu mở cảnh.
import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {Canh1} from './canh-1';
import {Canh2, Canh3} from './canh-2-3';
import {Canh4, Canh5, Canh6, Canh7} from './canh-4-7';
import {Canh8, Canh9, Canh10} from './canh-8-10';
import {Canh11, Canh12, Canh13} from './canh-11-13';

export const LD001: DinhNghiaCanh[] = [
  {id: 1, ten: 'Trong kho', neo: 'Cha tôi mất trong đám cháy', C: Canh1},
  {id: 2, ten: 'Gọi điện', neo: 'Ba ngày trước, tôi đang cắt giấy', C: Canh2},
  {id: 3, ten: 'Đầu trấn, xe đen', neo: 'Hôm sau tôi lên chuyến tàu', C: Canh3},
  {id: 4, ten: 'Tiệm cháy, đôi giày giấy', neo: 'Tiệm hàng mã nhà tôi nằm ở rìa chợ', C: Canh4},
  {id: 5, ten: 'Bác Lương', neo: 'Khi tôi còn đang ngồi xổm', C: Canh5},
  {id: 6, ten: 'Ông Tần', neo: 'Tiếng phanh xe', C: Canh6},
  {id: 7, ten: 'Nắm ngón út, đọc đơn', neo: 'Ông đứng dậy, rút trong túi áo', C: Canh7},
  {id: 8, ten: 'Trở lại kho, chữ cha', neo: 'Còn lúc này, tôi vẫn đứng', C: Canh8},
  {id: 9, ten: 'Hồi ức cha đốt đồ', neo: 'Mà vì tôi nhớ cái buổi chiều', C: Canh9},
  {id: 10, ten: 'Kiệu rung ba tiếng', neo: 'Tôi lau mặt', C: Canh10},
  {id: 11, ten: 'Rời phủ Tần', neo: 'Sáng hôm sau, quản gia', C: Canh11},
  {id: 12, ten: 'Nhà cô Hà', neo: 'Cô sống ở khu nhà thấp', C: Canh12},
  {id: 13, ten: 'Hộp biên lai', neo: 'Trong hộp là một xấp giấy', C: Canh13},
];
