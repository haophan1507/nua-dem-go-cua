// Dữ liệu cảnh của các tập hoạt hình. Mỗi tập một thư mục src/tap/<mã>/, xuất danh sách cảnh theo thứ tự.
import type {DinhNghiaCanh} from '../hoat-hinh/cau';
import {LD001} from './ld001';

export const TAP: Record<string, DinhNghiaCanh[]> = {ld001: LD001};
