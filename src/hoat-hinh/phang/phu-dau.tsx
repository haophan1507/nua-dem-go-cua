// Phụ kiện ở đầu và mặt (lô 1, 2026-12-11): kính, khẩu trang, hoa tai, kẹp tóc, băng đô, hoa cài, sẹo, nốt ruồi, băng gạc, máu.
// Vẽ cuối cùng trong đầu (sau tóc và mũ). Mắt ở (±38 + fx, 4), lông mày y = -30, mũi y = 26, miệng y = 52. Kính `kinh: true` cũ vẫn ở toc.tsx.
import React from 'react';
import type {KieuPhuDau} from './vai';
import {VIEN} from './toc-co-so';

type F = (c: {fx: number; da: string; toc: string}) => React.ReactNode;

export const PHU_DAU: Record<KieuPhuDau, F> = {
  // Quầng thâm dưới mắt (hm001)
  quangMat: ({fx}) => (
    <g fill="none" stroke="#6b4a72" strokeWidth={7} strokeLinecap="round" opacity={0.45}>
      <path d={`M ${-54 + fx} 22 Q ${-38 + fx} 34 ${-22 + fx} 22 M ${22 + fx} 22 Q ${38 + fx} 34 ${54 + fx} 22`} />
    </g>
  ),
  // Kính gọng vàng (hm001)
  kinhVang: ({fx}) => (
    <g fill="rgba(255,255,255,0.16)" stroke="#d9a21f" strokeWidth={5} strokeLinejoin="round">
      <rect x={-64 + fx} y={-16} width={52} height={38} rx={14} />
      <rect x={12 + fx} y={-16} width={52} height={38} rx={14} />
      <path d={`M ${-12 + fx} -2 Q ${fx} -10 ${12 + fx} -2`} fill="none" />
      <path d={`M ${-64 + fx} -4 L ${-98 + fx * 0.4} -10 M ${64 + fx} -4 L ${98 + fx * 0.4} -10`} fill="none" />
    </g>
  ),
  // Kính tròn gọng mảnh
  kinhTron: ({fx}) => (
    <g fill="rgba(255,255,255,0.1)" stroke="#2c2a30" strokeWidth={2.6}>
      <circle cx={-38 + fx} cy={4} r={24} />
      <circle cx={38 + fx} cy={4} r={24} />
      <path d={`M ${-14 + fx} 2 Q ${fx} -6 ${14 + fx} 2`} fill="none" />
      <path d={`M ${-62 + fx} 0 L ${-96 + fx * 0.4} -6 M ${62 + fx} 0 L ${96 + fx * 0.4} -6`} fill="none" />
      <path d={`M ${-52 + fx} -12 Q ${-44 + fx} -16 ${-36 + fx} -14`} fill="none" stroke="#fff" opacity={0.5} strokeLinecap="round" />
    </g>
  ),
  // Kính vuông gọng đen dày
  kinhVuong: ({fx}) => (
    <g fill="rgba(255,255,255,0.1)" stroke="#16141a" strokeWidth={6} strokeLinejoin="round">
      <rect x={-64 + fx} y={-18} width={52} height={40} rx={9} />
      <rect x={12 + fx} y={-18} width={52} height={40} rx={9} />
      <path d={`M ${-12 + fx} -4 L ${12 + fx} -4`} fill="none" />
      <path d={`M ${-64 + fx} -6 L ${-98 + fx * 0.4} -10 M ${64 + fx} -6 L ${98 + fx * 0.4} -10`} fill="none" strokeWidth={5} />
    </g>
  ),
  // Kính râm: tròng đen che mắt, một vệt sáng
  kinhRam: ({fx}) => (
    <g stroke="#101014" strokeWidth={5} strokeLinejoin="round">
      <path d={`M ${-66 + fx} -12 L ${-10 + fx} -12 Q ${-10 + fx} 26 ${-38 + fx} 28 Q ${-66 + fx} 26 ${-66 + fx} -12 Z`} fill="#181820" />
      <path d={`M ${10 + fx} -12 L ${66 + fx} -12 Q ${66 + fx} 26 ${38 + fx} 28 Q ${10 + fx} 26 ${10 + fx} -12 Z`} fill="#181820" />
      <path d={`M ${-10 + fx} -6 Q ${fx} -12 ${10 + fx} -6`} fill="none" />
      <path d={`M ${-66 + fx} -8 L ${-98 + fx * 0.4} -12 M ${66 + fx} -8 L ${98 + fx * 0.4} -12`} fill="none" strokeWidth={4} />
      <path d={`M ${-58 + fx} -4 L ${-44 + fx} -4 M ${18 + fx} -4 L ${32 + fx} -4`} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.3} />
    </g>
  ),
  // Mái tóc ướt bết thành lọn trên trán: gốc lọn nằm trong chân tóc, cùng màu tóc, đi theo đầu. Dùng cho tóc ngắn, không đội mũ
  maiUot: ({fx, toc}) => {
    const r = 'M -80 -52 Q -82 -34 -73 -20 Q -66 -32 -60 -48 Q -56 -28 -47 -12 Q -38 -30 -34 -50 Q -28 -38 -20 -26 Q -12 -38 -8 -50 Q -4 -26 6 -8 Q 14 -28 18 -50 Q 24 -36 32 -24 Q 39 -36 42 -50 Q 47 -30 56 -14 Q 62 -32 64 -48 Q 70 -36 76 -24 Q 81 -38 80 -52';
    return <g transform={`translate(${fx * 0.8} 0)`}><path d={`${r} L 72 -66 Q 0 -84 -72 -66 Z`} fill={toc} /><path d={r} fill="none" stroke={VIEN} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" /></g>;
  },
  // Tai nghe máy cát-xét: quai mảnh vòng qua đỉnh đầu, hai miếng mút cam ở tai, dây thả xuống
  taiNghe: ({fx}) => (
    <g>
      <path d="M -104 8 Q -112 -118 0 -121 Q 112 -118 104 8" fill="none" stroke="#1b1414" strokeWidth={13} strokeLinecap="round" />
      <path d="M -104 8 Q -112 -118 0 -121 Q 112 -118 104 8" fill="none" stroke="#9aa0a8" strokeWidth={6} strokeLinecap="round" />
      {[-1, 1].map((b) => <ellipse key={b} cx={b * 103 + fx * 0.2} cy={14} rx={15} ry={25} fill="#e07b39" stroke="#1b1414" strokeWidth={5} />)}
      <path d="M 103 40 Q 116 92 84 122" fill="none" stroke="#1b1414" strokeWidth={4} strokeLinecap="round" />
    </g>
  ),
  // Khẩu trang y tế: che mũi miệng, dây quàng tai, hai nếp gấp
  khauTrang: ({fx}) => (
    <g>
      <path d={`M ${-76 + fx * 0.8} 24 L ${-98 + fx * 0.4} 6 M ${76 + fx * 0.8} 24 L ${98 + fx * 0.4} 6 M ${-76 + fx * 0.8} 66 L ${-98 + fx * 0.4} 40 M ${76 + fx * 0.8} 66 L ${98 + fx * 0.4} 40`} fill="none" stroke="#dfe6ea" strokeWidth={3} strokeLinecap="round" />
      <path d={`M ${-78 + fx * 0.8} 22 Q ${fx} 12 ${78 + fx * 0.8} 22 L ${72 + fx * 0.8} 70 Q ${fx} 108 ${-72 + fx * 0.8} 70 Z`} fill="#e6eef2" stroke={VIEN} strokeWidth={4.5} strokeLinejoin="round" />
      <path d={`M ${-70 + fx * 0.8} 42 Q ${fx} 52 ${70 + fx * 0.8} 42 M ${-66 + fx * 0.8} 62 Q ${fx} 74 ${66 + fx * 0.8} 62`} fill="none" stroke="#9db4c0" strokeWidth={3} strokeLinecap="round" />
    </g>
  ),
  // Hoa tai: hạt tròn vàng treo giọt nhỏ ở hai vành tai
  hoaTai: ({fx}) => (
    <g fill="#e6b93c" stroke={VIEN} strokeWidth={3}>
      {[-1, 1].map((b) => (
        <g key={b} transform={`translate(${b * 96 + fx * 0.4} 28)`}>
          <circle cx={0} cy={0} r={6} />
          <path d="M 0 6 L 0 14" fill="none" strokeLinecap="round" />
          <path d="M 0 12 Q 7 22 0 28 Q -7 22 0 12 Z" strokeLinejoin="round" />
        </g>
      ))}
    </g>
  ),
  // Kẹp tóc: kẹp dẹt có hai chấm, cài lệch trên mái trái
  kepToc: ({fx}) => (
    <g transform={`translate(${-60 + fx * 0.7} -78) rotate(-26)`}>
      <rect x={-18} y={-6} width={36} height={12} rx={5} fill="#e8b84a" stroke={VIEN} strokeWidth={3.5} />
      <circle cx={-8} cy={0} r={2.2} fill="#fff" opacity={0.85} />
      <circle cx={8} cy={0} r={2.2} fill="#fff" opacity={0.85} />
    </g>
  ),
  // Băng đô: dải vải vắt ngang đỉnh đầu từ tai này sang tai kia
  bangDo: ({fx}) => (
    <g fill="none" strokeLinecap="round">
      <path d={`M ${-100 + fx * 0.3} -20 Q ${-90 + fx * 0.5} -120 ${fx * 0.8} -122 Q ${90 + fx * 0.5} -120 ${100 + fx * 0.3} -20`} stroke={VIEN} strokeWidth={18} />
      <path d={`M ${-100 + fx * 0.3} -20 Q ${-90 + fx * 0.5} -120 ${fx * 0.8} -122 Q ${90 + fx * 0.5} -120 ${100 + fx * 0.3} -20`} stroke="#c8506a" strokeWidth={10} />
    </g>
  ),
  // Hoa cài tóc: bông năm cánh cài ở thái dương phải
  hoaCai: ({fx}) => (
    <g transform={`translate(${70 + fx * 0.7} -74)`}>
      {[0, 72, 144, 216, 288].map((g) => (
        <ellipse key={g} cx={0} cy={-13} rx={9} ry={12} fill="#f4b7c3" stroke={VIEN} strokeWidth={3} transform={`rotate(${g})`} />
      ))}
      <circle cx={0} cy={0} r={6} fill="#e8c24a" stroke={VIEN} strokeWidth={3} />
    </g>
  ),
  // Sẹo: vết rạch chéo qua má trái, có mấy mũi khâu
  seo: ({fx}) => (
    <g transform={`translate(${fx * 0.9} 0)`} fill="none" stroke="#a8544c" strokeWidth={4} strokeLinecap="round">
      <path d="M -76 14 L -52 62" />
      {[[-72, 24], [-66, 36], [-60, 48]].map(([x, y], k) => <path key={k} d={`M ${x - 6} ${y + 2} L ${x + 6} ${y - 4}`} strokeWidth={3} />)}
    </g>
  ),
  // Nốt ruồi: chấm nâu bên khóe miệng phải
  notRuoi: ({fx}) => <circle cx={36 + fx} cy={44} r={3.6} fill="#4a2a22" />,
  // Băng gạc: băng quấn qua trán, một miếng gạc vuông ở thái dương có đốm máu
  bangGac: ({fx}) => (
    <g>
      <path d={`M ${-104 + fx * 0.3} -34 Q ${fx} -106 ${104 + fx * 0.3} -34 L ${98 + fx * 0.3} -12 Q ${fx} -80 ${-98 + fx * 0.3} -12 Z`} fill="#eee8d8" stroke={VIEN} strokeWidth={4.5} strokeLinejoin="round" />
      <path d={`M ${-60 + fx * 0.8} -62 L ${-56 + fx * 0.8} -34 M ${-20 + fx} -76 L ${-18 + fx} -50 M ${24 + fx} -76 L ${22 + fx} -50 M ${64 + fx * 0.8} -62 L ${60 + fx * 0.8} -34`} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.25} />
      <g transform={`translate(${58 + fx * 0.8} -40) rotate(8)`}>
        <rect x={-22} y={-20} width={44} height={40} rx={4} fill="#f4efe0" stroke={VIEN} strokeWidth={4} />
        <path d="M -22 -20 L 22 20 M 22 -20 L -22 20" stroke={VIEN} strokeWidth={2.5} opacity={0.22} />
        <circle cx={-4} cy={4} r={8} fill="#9b1c24" opacity={0.85} />
      </g>
    </g>
  ),
  // Máu chảy trán (cho ma): vệt máu từ chân tóc xuống giữa hai mắt rồi tới mũi, thêm một vệt ngắn bên phải
  mauTran: ({fx}) => (
    <g fill="#8e1620" stroke="#4f0a10" strokeWidth={2.5} strokeLinejoin="round">
      <path d={`M ${-30 + fx * 0.8} -76 Q ${-24 + fx * 0.8} -50 ${-20 + fx} -22 Q ${-16 + fx} 6 ${-8 + fx} 22 Q ${-4 + fx} 34 ${fx} 30 Q ${4 + fx} 20 ${-2 + fx} 2 Q ${2 + fx} -26 ${-8 + fx * 0.9} -52 Q ${-10 + fx * 0.8} -68 ${-12 + fx * 0.8} -78 Z`} />
      <path d={`M ${34 + fx * 0.8} -70 Q ${40 + fx * 0.8} -52 ${38 + fx} -32 Q ${42 + fx} -20 ${46 + fx} -22 Q ${50 + fx} -36 ${46 + fx * 0.9} -56 Q ${44 + fx * 0.8} -66 ${40 + fx * 0.8} -72 Z`} />
    </g>
  ),
};

// Vẽ cả dãy phụ kiện của một vai. NguoiPhang gọi một lần, ngay sau {V.kinh ? <Kinh/> : null}.
export const PhuDau: React.FC<{fx: number; da: string; toc?: string; ds?: KieuPhuDau[]}> = ({fx, da, toc = '#1d1d24', ds}) => (
  <>{(ds ?? []).map((p) => <g key={p}>{PHU_DAU[p]({fx, da, toc})}</g>)}</>
);
