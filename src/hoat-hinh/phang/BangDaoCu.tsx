// Bảng duyệt đạo cụ cầm tay nét phẳng: mỗi ô có cỡ phóng 2.5 (cận cảnh) và cỡ thật s = 1, chấm đỏ đánh dấu gốc cầm.
// Hàng cuối: so cỡ với bàn tay tròn bán kính 16.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DAO_CU, DAO_CU_QUANG, KHUNG_DAO_CU, NHAN_DAO_CU, type TenDaoCu} from './dao-cu';
import {VIEN} from './toc';
import {DO_MOI} from './kho-do';

const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const COT = 6, CW = 400, CH = 780, BIG = 2.5;
const nhomCua = (ten: string): string => (DO_MOI as Record<string, {nhom: string}>)[ten]?.nhom ?? 'cu';
// nhom: lọc theo nhóm ('cu', 'thay-anh', 'tam-linh', 'do-dung', ...); bỏ trống thì hiện tất cả
const layTen = (nhom?: string) => (Object.keys(DAO_CU) as TenDaoCu[]).filter((t) => !nhom || nhom === 'tat-ca' || nhomCua(t) === nhom);
const chieuCao = (nhom?: string) => Math.ceil(layTen(nhom).length / COT) * CH + 940;
export const tinhBangDaoCu = ({props}: {props: BangDaoCuProps}) => ({width: COT * CW, height: chieuCao(props.nhom)});
export type BangDaoCuProps = {nhom?: string};

const Tay: React.FC = () => <circle cx={0} cy={0} r={16} fill="#f5d5b8" stroke={VIEN} strokeWidth={5} />;
const Goc: React.FC<{r: number}> = ({r}) => <circle cx={0} cy={0} r={r} fill="#ff2a2a" stroke="#fff" strokeWidth={r * 0.35} />;

export const BangDaoCu: React.FC<BangDaoCuProps> = ({nhom}) => {
  const TEN = layTen(nhom);
  const HANG = Math.ceil(TEN.length / COT);
  const rong = COT * CW, cao = HANG * CH + 940;
  const SoSanh = ['dienThoai', 'xoGo', 'keo', 'boNhang'] as TenDaoCu[];
  return (
    <AbsoluteFill style={{backgroundColor: '#14171f'}}>
      <svg width={rong} height={cao} style={{position: 'absolute', left: 0, top: 0}}>
        {TEN.map((ten, i) => {
          const Cmp = DAO_CU[ten], Quang = DAO_CU_QUANG[ten];
          const ox = (i % COT) * CW, oy = Math.floor(i / COT) * CH;
          const [l, r, t, b] = KHUNG_DAO_CU[ten];
          const sb = Math.min(BIG, 340 / (r - l), 370 / (b - t));
          const tx = ox + CW / 2 - ((l + r) / 2) * sb, ty = oy + 210 - ((t + b) / 2) * sb;
          // cỡ thật: góc dưới của ô, gốc đặt cố định
          const sx = ox + CW / 2 - ((l + r) / 2), sy = oy + 710 - b;
          return (
            <g key={ten}>
              <rect x={ox + 8} y={oy + 8} width={CW - 16} height={CH - 16} rx={12} fill="#1d212b" stroke="#2c3240" strokeWidth={2} />
              <g transform={`translate(${tx} ${ty}) scale(${sb})`}>
                <Cmp />
                {Quang ? <Quang /> : null}
                <Goc r={3.4} />
              </g>
              <g transform={`translate(${sx} ${sy})`}>
                <Cmp />
                <Goc r={3} />
              </g>
              <text x={ox + CW / 2} y={oy + 740} textAnchor="middle" fontFamily={CHU} fontSize={22} fontWeight={700} fill="#d9d9d9">{NHAN_DAO_CU[ten]}</text>
              <text x={ox + CW / 2} y={oy + 764} textAnchor="middle" fontFamily={CHU} fontSize={16} fill="#8a8f9b">{ten}  {sb < BIG ? `(phóng ${sb.toFixed(2)})` : ''}</text>
            </g>
          );
        })}
        {SoSanh.map((ten, i) => {
          const Cmp = DAO_CU[ten];
          const ox = i * (rong / 4), oy = HANG * CH;
          const s = 2.5;
          const [, , t, b] = KHUNG_DAO_CU[ten];
          const px = ox + rong / 8, py = oy + 120 + (b > 0 && t > -20 ? 0 : -t * s);
          return (
            <g key={ten} transform={`translate(${px} ${py}) scale(${s})`}>
              <Cmp />
              <Tay />
            </g>
          );
        })}
        <text x={rong / 2} y={HANG * CH + 50} textAnchor="middle" fontFamily={CHU} fontSize={30} fontWeight={700} fill="#f0f0f0">So cỡ với bàn tay bán kính 16 (phóng 2.5), bàn tay đặt đúng tại gốc cầm</text>
      </svg>
    </AbsoluteFill>
  );
};
