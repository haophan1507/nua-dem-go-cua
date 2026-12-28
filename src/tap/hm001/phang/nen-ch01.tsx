// Nền vẽ riêng cho cầu thang thoát hiểm và sân thượng Kim Đỉnh (chương 1, dùng lại ở chương 10).
//   hm001-cau-thang    nhìn ngang như mặt cắt: cửa thoát hiểm bên trái, cầu thang bê tông lên bên phải. Bậc i: bac(i)
//   hm001-chieu-nghi   chiếu nghỉ: vế thang bên phải khuất sau mảng tường (lớp trước người)
//   hm001-tuong-bong   bức tường trống cuối vế thang, để bóng người đổ lên
//   hm001-san-thuong   mái Kim Đỉnh ban đêm: nhà cầu thang bên trái, tường chắn mái thấp, biển neon nhìn từ sau
import React from 'react';
import {BOI_CANH} from '../../../hoat-hinh/phang/canh/ds-canh';
import type {BoiCanh} from '../../../hoat-hinh/phang/canh/kieu';
import {QuangSang} from '../../../hoat-hinh/phang/canh/khoi/den';
import {DayNhaXa, Troi} from '../../../hoat-hinh/phang/canh/khoi/ngoai';
import {Hcn, K, Ke, Mang} from '../../../hoat-hinh/phang/canh/khoi/ve';

const PHONT = 'Arial, "Segoe UI", sans-serif';
const TUONG = '#8fa0a3', TUONG_DUOI = '#5f7b7d', BAC = '#a9aaa4', BAC_TOI = '#7d807e', SAN_XM = '#74777a', VIN = '#c25a34';

export const SAN_CT = 1000; // mặt sàn chân cầu thang
const B0 = 640, RONG = 150, CAO = 56;
export const bac = (i: number): [number, number] => [B0 + RONG * i + RONG / 2, SAN_CT - CAO * (i + 1) + 8]; // chỗ đặt chân trên bậc i (0 là bậc dưới cùng)

const Tuong: React.FC = () => (
  <g>
    <Hcn x={-100} y={-80} w={2120} h={SAN_CT + 80} f={TUONG} khongVien />
    <Hcn x={-100} y={720} w={2120} h={SAN_CT - 720} f={TUONG_DUOI} khongVien />
    <Ke d="M -100 720 H 2020" w={5} o={0.5} />
    {[[260, 90], [1130, 60], [1700, 380], [760, 420]].map(([x, y]) => <Ke key={x} d={`M ${x} ${y} l 18 40 l -10 34 l 22 40`} w={3} o={0.25} />)}
    <Hcn x={-100} y={SAN_CT} w={2120} h={200} f={SAN_XM} />
  </g>
);
const VeThang: React.FC<{n?: number}> = ({n = 10}) => {
  const d = Array.from({length: n}, (_, i) => `V ${SAN_CT - CAO * (i + 1)} H ${B0 + RONG * (i + 1)}`).join(' ');
  return (
    <g>
      {/* tay vịn phía trong */}
      {Array.from({length: n}, (_, i) => <Hcn key={i} x={B0 + RONG * i + 70} y={SAN_CT - CAO * (i + 1) - 190} w={10} h={190} f={VIN} net={2} />)}
      <K d={`M ${B0 + 40} ${SAN_CT - CAO - 184} L ${B0 + RONG * n} ${SAN_CT - CAO * n - 214} v 22 L ${B0 + 40} ${SAN_CT - CAO - 162} Z`} f={VIN} />
      <K d={`M ${B0} ${SAN_CT} ${d} V ${SAN_CT} Z`} f={BAC_TOI} />
      {Array.from({length: n}, (_, i) => <Hcn key={i} x={B0 + RONG * i - 8} y={SAN_CT - CAO * (i + 1)} w={RONG + 8} h={16} f={BAC} />)}
      {Array.from({length: n}, (_, i) => <Hcn key={i} x={B0 + RONG * i - 8} y={SAN_CT - CAO * (i + 1)} w={14} h={16} f="#e3b43c" net={2} />)}
    </g>
  );
};
const CauThang: BoiCanh = {
  ten: 'hm001: cầu thang thoát hiểm nhìn ngang, cửa bên trái, vế thang lên bên phải',
  trong: true, san: SAN_CT, diem: {cua: [250, 1000]},
  Sau: () => (
    <g>
      <Tuong />
      <Hcn x={120} y={430} w={270} h={570} f="#3b4148" />
      <Hcn x={165} y={350} w={180} h={62} r={8} f="#1f8a52" sang />
      <text x={255} y={395} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={40} fill="#eafff2">EXIT</text>
      <VeThang />
    </g>
  ),
};
const ChieuNghi: BoiCanh = {
  ten: 'hm001: chiếu nghỉ, vế thang khuất sau mảng tường bên phải',
  trong: true, san: SAN_CT, diem: {giua: [600, 1000]},
  Sau: () => (
    <g>
      <Tuong />
      <g transform="translate(320 0)"><VeThang n={7} /></g>
    </g>
  ),
  Truoc: () => (
    <g>
      <Hcn x={1560} y={-80} w={460} h={1240} f="#6f8285" />
      <Hcn x={1560} y={-80} w={34} h={1240} f="#91a3a5" />
      <Mang d="M 1594 -80 H 1680 V 1160 H 1594 Z" o={0.1} />
    </g>
  ),
};
const TuongBong: BoiCanh = {
  ten: 'hm001: bức tường cuối vế thang, để bóng đổ',
  trong: true, san: SAN_CT, diem: {},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-80} w={2120} h={1240} f="#a3a596" khongVien />
      <Ke d="M -100 760 H 640 V 830 H 1130 V 900 H 2020" w={5} o={0.35} />
      {/* các bậc đi xuống, nhìn từ sau lưng hai người */}
      <Hcn x={-100} y={930} w={2120} h={230} f={BAC_TOI} />
      {[930, 984, 1044].map((y, i) => <Hcn key={y} x={-100} y={y} w={2120} h={16 + i * 4} f={BAC} />)}
      <Ke d="M 1500 -80 l 20 90 l -14 60 l 30 80" w={3} o={0.3} />
    </g>
  ),
};
export const LAN_CAN = 742; // mặt trên tường chắn mái
const SanThuong: BoiCanh = {
  ten: 'hm001: sân thượng Kim Đỉnh ban đêm',
  trong: false, san: 850, diem: {giua: [960, 1010]},
  Sau: () => (
    <g>
      <Troi trang={[1330, 170]} h={1000} />
      {[[300, 90], [620, 160], [860, 70], [1080, 260], [1560, 90], [1760, 210], [480, 300], [1660, 330]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#f4ecd0" opacity={0.8} />)}
      <DayNhaXa y={860} cao={330} seed="hm-st1" />
      <DayNhaXa y={880} cao={190} seed="hm-st2" x0={-180} />
      {/* biển neon trên giàn sắt, nhìn từ phía sau */}
      {[1560, 1700, 1840].map((x) => <Hcn key={x} x={x} y={430} w={14} h={330} f="#555960" />)}
      <Hcn x={1500} y={400} w={420} h={150} r={10} f="#3a2b44" />
      <g transform="translate(1710 505) scale(-1 1)"><text textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={76} fill="#ff9bd0" stroke="#ff4fa8" strokeWidth={4}>KIM ĐỈNH</text></g>
      {/* tường chắn mái */}
      <Hcn x={-100} y={760} w={2120} h={110} f="#a8a59c" />
      <Hcn x={-100} y={734} w={2120} h={34} f="#cfcbbf" />
      <Hcn x={-100} y={866} w={2120} h={300} f="#8d8b86" />
      {Array.from({length: 11}, (_, i) => <Ke key={i} d={`M ${-60 + i * 200} 870 L ${-60 + i * 200 + (i - 5) * 60} 1160`} o={0.2} />)}
      {/* nhà cầu thang, cửa mở toang */}
      <Hcn x={-100} y={330} w={440} h={560} f="#b3a78e" />
      <Hcn x={-100} y={306} w={470} h={34} f="#7e7666" />
      <Hcn x={70} y={470} w={210} h={420} f="#2a2630" />
      <K d="M 280 470 L 372 500 V 910 L 280 890 Z" f="#5a8a6a" />
    </g>
  ),
  Quang: () => <g><QuangSang x={1710} y={470} r={620} mau="#ff4fa8" muc={0.5} /><QuangSang x={1330} y={170} r={520} mau="#cfdcff" muc={0.35} /><QuangSang x={175} y={640} r={300} mau="#ffd88a" muc={0.35} /></g>,
};
Object.assign(BOI_CANH, {'hm001-cau-thang': CauThang, 'hm001-chieu-nghi': ChieuNghi, 'hm001-tuong-bong': TuongBong, 'hm001-san-thuong': SanThuong});
