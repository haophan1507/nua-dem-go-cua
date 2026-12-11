// 4 kiểu râu thêm (lô 1, 2026-12-11). Vẽ sau miệng, trước tóc. Miệng ở y = 52, mũi ở y = 26, cằm ở y = 94.
import React from 'react';
import type {KieuRau} from './vai';
import {VIEN} from './toc-co-so';

type F = (c: {fx: number; mau: string}) => React.ReactNode;

export const RAU_THEM: Partial<Record<KieuRau, F>> = {
  // Râu quai nón: râu viền kín hai bên má và cằm, nối với ria, chừa chỗ cho miệng
  quaiNon: ({fx, mau}) => {
    const b = fx * 0.4;
    return (
      <g>
        <path fillRule="evenodd" fill={mau} stroke={VIEN} strokeWidth={4} strokeLinejoin="round"
          d={`M ${-98 + b} 10 Q ${-102 + b} 104 ${b} 116 Q ${102 + b} 104 ${98 + b} 10 Q ${86 + b} 30 ${64 + fx * 0.7} 34 Q ${34 + fx * 0.9} 30 ${fx} 38 Q ${-34 + fx * 0.9} 30 ${-64 + fx * 0.7} 34 Q ${-86 + b} 30 ${-98 + b} 10 Z M ${-24 + fx} 52 Q ${fx} 44 ${24 + fx} 52 Q ${fx} 66 ${-24 + fx} 52 Z`} />
        <path d={`M ${-70 + b} 60 Q ${-60 + b} 96 ${-30 + b} 104 M ${70 + b} 60 Q ${60 + b} 96 ${30 + b} 104 M ${b} 80 L ${b} 106`} fill="none" stroke={VIEN} strokeWidth={3} strokeLinecap="round" opacity={0.35} />
      </g>
    );
  },
  // Râu dài bạc của thầy đồ: ria rủ hai bên môi và chòm râu dài xuống ngực
  daiBac: ({fx, mau}) => (
    <g>
      <path d={`M ${fx - 66} 70 Q ${fx - 84} 134 ${fx - 36} 176 Q ${fx} 232 ${fx + 36} 176 Q ${fx + 84} 134 ${fx + 66} 70 Q ${fx + 40} 90 ${fx} 88 Q ${fx - 40} 90 ${fx - 66} 70 Z`} fill={mau} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${fx - 30} 100 Q ${fx - 34} 150 ${fx - 14} 190 M ${fx + 30} 100 Q ${fx + 34} 150 ${fx + 14} 190 M ${fx} 96 L ${fx} 204`} fill="none" stroke={VIEN} strokeWidth={3} strokeLinecap="round" opacity={0.3} />
      <path d={`M ${fx - 4} 40 Q ${fx - 28} 34 ${fx - 50} 52 Q ${fx - 60} 72 ${fx - 56} 90 Q ${fx - 44} 62 ${fx - 24} 52 Q ${fx - 12} 48 ${fx - 4} 46 Z M ${fx + 4} 40 Q ${fx + 28} 34 ${fx + 50} 52 Q ${fx + 60} 72 ${fx + 56} 90 Q ${fx + 44} 62 ${fx + 24} 52 Q ${fx + 12} 48 ${fx + 4} 46 Z`} fill={mau} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
    </g>
  ),
  // Râu chữ bát: ria dày chia hai bên, đuôi rủ xuống hai khóe miệng
  chuBat: ({fx, mau}) => (
    <path d={`M ${fx - 2} 38 Q ${fx - 38} 32 ${fx - 62} 54 Q ${fx - 68} 76 ${fx - 62} 92 Q ${fx - 50} 66 ${fx - 30} 54 Q ${fx - 14} 46 ${fx - 2} 46 Q ${fx + 14} 46 ${fx + 30} 54 Q ${fx + 50} 66 ${fx + 62} 92 Q ${fx + 68} 76 ${fx + 62} 54 Q ${fx + 38} 32 ${fx + 2} 38 Z`} fill={mau} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
  ),
  // Râu ngạnh trê: hai sợi râu mảnh dài mọc từ trên môi, cong rủ xuống như ngạnh cá trê
  nganhTre: ({fx, mau}) => {
    const s = (b: 1 | -1) => (
      <g>
        <path d={`M ${fx + b * 8} 42 Q ${fx + b * 56} 40 ${fx + b * 70} 80 Q ${fx + b * 76} 106 ${fx + b * 62} 132`} fill="none" stroke={VIEN} strokeWidth={11} strokeLinecap="round" />
        <path d={`M ${fx + b * 8} 42 Q ${fx + b * 56} 40 ${fx + b * 70} 80 Q ${fx + b * 76} 106 ${fx + b * 62} 132`} fill="none" stroke={mau} strokeWidth={6} strokeLinecap="round" />
      </g>
    );
    return <g>{s(-1)}{s(1)}</g>;
  },
};
