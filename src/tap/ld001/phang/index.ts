// Cảnh của ld001 bản nét phẳng (kế hoạch: art/ke-hoach-dung-phang-ld001.md). Neo = mấy chữ đầu câu mở cảnh.
// Hiện có chương 1–9 (cảnh 1–37); chương 7–9 đang dựng.
import type {DinhNghiaCanh} from '../../../hoat-hinh/cau';
import {Canh1, Canh2, Canh3, Canh4} from './chuong-1';
import {Canh5, Canh6, Canh7} from './chuong-2';
import {Canh8, Canh9, Canh10} from './chuong-3';
import {Canh11, Canh12, Canh13} from './chuong-4';
import {Canh14, Canh15, Canh16, Canh17, Canh18} from './chuong-5';
import {Canh19, Canh20, Canh21} from './chuong-6';
import {Canh22, Canh23, Canh24, Canh25, Canh26} from './chuong-7';
import {Canh27, Canh28, Canh29, Canh30, Canh31} from './chuong-8';
import {Canh32, Canh33, Canh34, Canh35, Canh36, Canh37} from './chuong-9';
import './vai-ld001';

export const LD001_PHANG: DinhNghiaCanh[] = [
  {id: 1, ten: 'Trong kho', neo: 'Đêm thứ ba ở trấn Lạc Hà', C: Canh1},
  {id: 2, ten: 'Gọi điện', neo: 'Chiều hôm ấy, tôi đang ngồi cắt giấy', C: Canh2},
  {id: 3, ten: 'Đầu trấn, xe đen', neo: 'Tôi xin nghỉ nửa tháng', C: Canh3},
  {id: 4, ten: 'Tiệm cháy, đôi giày giấy', neo: 'Tiệm hàng mã nhà tôi nằm ở rìa chợ', C: Canh4},
  {id: 5, ten: 'Bác Lương', neo: 'Khi tôi còn đang ngồi xổm', C: Canh5},
  {id: 6, ten: 'Ông Tần', neo: 'Tiếng phanh xe', C: Canh6},
  {id: 7, ten: 'Nắm ngón út, đọc đơn', neo: 'Ông đứng dậy, rút trong túi áo', C: Canh7},
  {id: 8, ten: 'Trở lại kho, chữ cha', neo: 'Tôi cầm tờ đơn ngón út cong', C: Canh8},
  {id: 9, ten: 'Hồi ức cha đốt đồ', neo: 'Không phải vì chữ', C: Canh9},
  {id: 10, ten: 'Kiệu rung ba tiếng', neo: 'Tôi lau mặt', C: Canh10},
  {id: 11, ten: 'Rời phủ Tần', neo: 'Với nhà làm hàng mã', C: Canh11},
  {id: 12, ten: 'Nhà cô Hà', neo: 'Cô sống ở khu nhà thấp', C: Canh12},
  {id: 13, ten: 'Hộp biên lai', neo: 'Trong hộp là một xấp biên lai', C: Canh13},
  {id: 14, ten: 'Cô Hà quỳ thú tội', neo: 'Cô quỳ xuống nền nhà', C: Canh14},
  {id: 15, ten: 'Sân sau, bộ khung, canh thiếp', neo: 'Chiều hôm ấy, tôi sang tiệm cũ', C: Canh15},
  {id: 16, ten: 'Bác Lương viết chữ, trao chìa', neo: 'Bác Lương đến lúc trời tối', C: Canh16},
  {id: 17, ten: 'Vào kho, đốt giấy, chữ tro', neo: 'Đêm đó, đúng canh ba', C: Canh17},
  {id: 18, ten: 'Đèn pin thầy Thạch, chữ tro cuối, bến đò', neo: 'Tiếng ai mở khóa', C: Canh18},
  {id: 19, ten: 'Giấy bạc, khung cửa lụa, phủ Tần mười năm trước', neo: 'Tôi không còn giấy vàng', C: Canh19},
  {id: 20, ten: 'Đêm hàn y, cha tự đốt tiệm', neo: 'Ngọn lửa trong chậu tí tách', C: Canh20},
  {id: 21, ten: 'Chữ tro cuối, kiệu thở', neo: 'Chậu lửa tắt phụt', C: Canh21},
  {id: 22, ten: 'Ông Tần mời về phủ', neo: 'Bác Lương đưa tôi ra lối sau', C: Canh22},
  {id: 23, ten: 'Khách phòng, hai người hầu', neo: 'Khách phòng nằm ở hậu viện', C: Canh23},
  {id: 24, ten: 'Thầy Thạch đo chỉ đỏ', neo: 'Thầy Thạch đến vào chiều', C: Canh24},
  {id: 25, ten: 'Lò đốt, đế giày Hạnh', neo: 'Giữa đêm, tôi lẻn khỏi phòng', C: Canh25},
  {id: 26, ten: 'Bác Lương, cuộn chỉ, tiếng chân trần', neo: 'Tôi nghe tiếng chân sau lưng', C: Canh26},
  {id: 27, ten: 'Sân phủ Tần đêm hạ nguyên', neo: 'Đêm hạ nguyên, phủ Tần sáng', C: Canh27},
  {id: 28, ten: 'Tráo lụa đỏ', neo: 'Giờ Tý gần điểm', C: Canh28},
  {id: 29, ten: 'Lửa trắng, Kiều Hạnh bước ra', neo: 'Nửa chiếc kiệu cháy bùng lên', C: Canh29},
  {id: 30, ten: 'Ông Tần bỏng tay, cô Hà chắn', neo: 'Ông Tần đứng bật dậy', C: Canh30},
  {id: 31, ten: 'Cậu Tần mở mắt rồi đi', neo: 'Tôi quỳ xuống bên cô', C: Canh31},
  {id: 32, ten: 'Quản gia khai', neo: 'Đêm ấy, ba trăm người khách', C: Canh32},
  {id: 33, ten: 'Ông Tần lên xe công an', neo: 'Ông Tần bị đưa đi', C: Canh33},
  {id: 34, ten: 'Bệnh viện, cô Hà', neo: 'Cô Hà vẫn còn sống', C: Canh34},
  {id: 35, ten: 'Kiều Hạnh lạy cha', neo: 'Chuyện cuối cùng xảy ra', C: Canh35},
  {id: 36, ten: 'Đốt nửa kiệu, cha đi', neo: 'Tôi đứng dậy, bước vào trong tiệm', C: Canh36},
  {id: 37, ten: 'Thả mảnh giấy, tro bay, cửa tiệm hé', neo: 'Tôi thả mảnh giấy trở lại', C: Canh37},
];
