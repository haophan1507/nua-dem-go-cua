// Nguồn sáng trong bối cảnh: đèn bàn, bóng đèn treo, đèn dầu đặt bàn, và quầng sáng phủ lên cảnh.
// Thân đèn qua bảng màu; ánh lửa, ánh đèn giữ màu gốc (m.sang) và chỉ sáng rõ khi chiều, đêm.
import React, {useId} from 'react';
import {random, useCurrentFrame} from 'remotion';
import {M, useMau} from '../mau';
import {K, Tron} from './ve';

const AM = '#ffcf7a';

// Đèn bàn cần gập, chao hướng xuống trái. Gốc: giữa đế. Bóng đèn ở khoảng (-70, -228).
export const DenBan: React.FC<{bat?: boolean}> = ({bat = true}) => {
  const m = useMau();
  return (
    <g>
      <K d="M -40 0 Q -40 -16 0 -18 Q 40 -16 40 0 Z" f={M.kimToi} />
      <K d="M 0 -14 L 26 -140 L -40 -210" f="none" net={9} />
      <K d="M 0 -14 L 26 -140 L -40 -210" f="none" net={5} />
      <Tron cx={26} cy={-140} r={8} f={M.kim} />
      <K d="M -10 -232 L -80 -270 Q -118 -230 -98 -186 Z" f={M.kimToi} />
      {bat ? <ellipse cx={-80} cy={-214} rx={18} ry={13} fill={m.sang(AM)} transform="rotate(-30 -80 -214)" /> : null}
    </g>
  );
};

// Bóng đèn tròn treo trần, có chụp nón. Gốc: điểm móc trần; bóng ở (0, dai + 30).
export const BongTreo: React.FC<{dai?: number; bat?: boolean}> = ({dai = 160, bat = true}) => {
  const m = useMau();
  return (
    <g>
      <path d={`M 0 0 V ${dai}`} stroke={m.vien} strokeWidth={3} />
      <K d={`M -44 ${dai + 26} L -14 ${dai} L 14 ${dai} L 44 ${dai + 26} Z`} f={M.xanh} />
      <circle cx={0} cy={dai + 34} r={13} fill={bat ? m.sang(AM) : m('#ddd')} />
    </g>
  );
};

// Quầng sáng: đặt trên lớp nền, dưới người. muc: độ sáng 0..1 theo giờ tự nhân (ngày 0,25, chiều 0,6, đêm 1). Lửa thì chập chờn.
export const QuangSang: React.FC<{x: number; y: number; r?: number; mau?: string; muc?: number; lua?: boolean; seed?: string}> = ({x, y, r = 420, mau = AM, muc = 1, lua = false, seed = 'q'}) => {
  const m = useMau();
  const frame = useCurrentFrame();
  const theoGio = m.gio === 'dem' ? 1 : m.gio === 'chieu' ? 0.55 : 0.22;
  const nhay = lua ? 0.9 + 0.1 * Math.sin(frame * 0.45 + random(seed) * 6) + (random(`${seed}-${Math.floor(frame / 3)}`) - 0.5) * 0.06 : 1;
  const id = `qs-${useId().replace(/:/g, '')}`;
  return (
    <g style={{mixBlendMode: 'screen'}}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={mau} stopOpacity={0.75} />
          <stop offset="0.35" stopColor={mau} stopOpacity={0.28} />
          <stop offset="1" stopColor={mau} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * nhay} fill={`url(#${id})`} opacity={muc * theoGio} />
    </g>
  );
};

// Vệt sáng hắt xuống mặt bàn dưới chao đèn: hình thang mờ
export const VetDen: React.FC<{x: number; y: number; w?: number; h?: number; muc?: number}> = ({x, y, w = 360, h = 200, muc = 1}) => {
  const m = useMau();
  const theoGio = m.gio === 'dem' ? 1 : m.gio === 'chieu' ? 0.5 : 0.15;
  return <path d={`M ${x - 30} ${y} L ${x + 30} ${y} L ${x + w / 2} ${y + h} L ${x - w / 2} ${y + h} Z`} fill={AM} opacity={0.16 * muc * theoGio} style={{mixBlendMode: 'screen'}} />;
};

