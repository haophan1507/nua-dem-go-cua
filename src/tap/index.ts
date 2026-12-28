// Dữ liệu cảnh của các tập hoạt hình. Mỗi tập một thư mục src/tap/<mã>/, xuất danh sách cảnh theo thứ tự.
import type {DinhNghiaCanh} from '../hoat-hinh/cau';
import {HM001} from './hm001';
import {LD001} from './ld001';
import {LD002} from './ld002';
import {LD003} from './ld003';
import {LD008} from './ld008';

export const TAP: Record<string, DinhNghiaCanh[]> = {hm001: HM001, ld001: LD001, ld002: LD002, ld003: LD003, ld008: LD008};
