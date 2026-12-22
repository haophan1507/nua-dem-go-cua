// Gộp các nhóm đạo cụ mới (2026-12-11). Thêm nhóm: tạo file, export một Record<string, MonDo> có `satisfies`, rồi thêm vào đây.
import {DO_THAY_ANH} from './thay-anh';
import {DO_TAM_LINH} from './tam-linh';
import {DO_DUNG} from './do-dung';
import {DO_CONG_VIEC} from './cong-viec';
import {DO_BEP_AN} from './bep-an';
import {DO_CONG_CU} from './cong-cu';
import {DO_MA_QUY} from './ma-quy';
import {DO_CA_NHAN} from './ca-nhan';
import {DO_PHA_AN} from './pha-an';
import {DO_PHA_AN_2} from './pha-an-2';

export const DO_MOI = {
  ...DO_THAY_ANH,
  ...DO_TAM_LINH,
  ...DO_DUNG,
  ...DO_CONG_VIEC,
  ...DO_BEP_AN,
  ...DO_CONG_CU,
  ...DO_MA_QUY,
  ...DO_CA_NHAN,
  ...DO_PHA_AN,
  ...DO_PHA_AN_2,
};
export type TenDoMoi = keyof typeof DO_MOI;
