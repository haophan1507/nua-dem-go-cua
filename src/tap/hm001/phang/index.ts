// Cảnh của hm001. Neo = mấy chữ đầu câu mở cảnh. Bảng cảnh: bang-canh.md của tập.
import type {DinhNghiaCanh} from '../../../hoat-hinh/cau';
import './vai-hm001';
import './nen-hm001';
import './nen-ch01';
import {Canh1, Canh2, Canh3, Canh4, Canh5, Canh6, Canh7, Canh8, Canh9, Canh10, Canh11, Canh12} from './chuong-1';

export const HM001_PHANG: DinhNghiaCanh[] = [
  {id: 1, ten: 'Luật mười tiếng đếm', neo: 'Ba năm nay có một tà thần', C: Canh1},
  {id: 2, ten: 'Bữa trưa và cái camera', neo: 'Trưa hôm sau, ông bố', C: Canh2},
  {id: 3, ten: 'Khiêu vũ với bình cứu hỏa', neo: 'Phát đầu tiên là vào đêm', C: Canh3},
  {id: 4, ten: 'Đèn tắt theo từng bậc', neo: 'Rồi cậu bước lên thêm một bậc', C: Canh4},
  {id: 5, ten: 'Mười tiếng đếm trên lan can', neo: 'Trên cùng, cửa sân thượng', C: Canh5},
  {id: 6, ten: 'Phát chích đầu tiên', neo: 'Nhưng Khang vẫn không thở', C: Canh6},
  {id: 7, ten: 'Ba năm trước', neo: 'Tôi tên Lâm Quý', C: Canh7},
  {id: 8, ten: 'Lâm tổng của Kim Đỉnh', neo: 'Từ đó đêm nào tôi cũng ngồi', C: Canh8},
  {id: 9, ten: 'Bài thi tuyển', neo: 'Vậy mà người trong giới lại đồn', C: Canh9},
  {id: 10, ten: 'Chữ ký con giun', neo: 'Cuối tờ giấy có ô điền', C: Canh10},
  {id: 11, ten: 'Áo khoác quấn bụng', neo: 'Tới nửa đêm thì tôi đang ngồi bệt', C: Canh11},
  {id: 12, ten: 'Cái bóng đi trước', neo: 'Ngọn đèn ở sau lưng', C: Canh12},
];
