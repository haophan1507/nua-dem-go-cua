// 16 kiểu mũ và khăn thêm (lô 1, 2026-12-11). Vẽ trên đầu, sau lớp tóc trước. Màu chính lấy từ `mau` (mauMu của vai).
// Hệ tọa độ đầu như toc.tsx. Mũ che tóc nên không cần lo tóc lòi ra, nhưng phải đi theo fx như mũ gốc.
import React from 'react';
import type {KieuMu} from './vai';
import {Th, VIEN, type NguCanh} from './toc-co-so';

type F = (c: NguCanh) => React.ReactNode;
const mk = (fx: number) => (k: number) => fx * k;
const BONG = {fill: 'none', stroke: '#fff', strokeWidth: 4, strokeLinecap: 'round', opacity: 0.18} as const;
const NET = {fill: 'none', stroke: VIEN, strokeWidth: 3, strokeLinecap: 'round', opacity: 0.4} as const;

// Sáng hay tối hơn màu gốc: phủ một lớp trắng hoặc đen mờ lên đúng hình đó (không gradient)
const Phu: React.FC<{d: string; trang?: boolean}> = ({d, trang}) => <path d={d} fill={trang ? '#fff' : '#000'} opacity={trang ? 0.16 : 0.22} />;

export const MU_THEM: Partial<Record<KieuMu, F>> = {
  // Mũ cối: vòm tròn có vành ngang, sao vàng trước trán
  muCoi: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-100 + a(0.2)} -46 Q ${-108 + a(0.3)} -140 ${a(0.6)} -150 Q ${108 + a(0.3)} -140 ${100 + a(0.2)} -46 Z`} />
        <path d={`M ${-60 + a(0.7)} -118 Q ${a(0.8)} -140 ${50 + a(0.7)} -122`} {...BONG} />
        <Th f={mau} d={`M ${-126 + a(0.2)} -44 Q ${a(1)} -22 ${126 + a(0.2)} -44 Q ${108 + a(0.3)} -62 ${a(0.9)} -64 Q ${-108 + a(0.3)} -62 ${-126 + a(0.2)} -44 Z`} />
        <Phu d={`M ${-126 + a(0.2)} -44 Q ${a(1)} -22 ${126 + a(0.2)} -44 Q ${a(1)} -34 ${-126 + a(0.2)} -44 Z`} />
        <path d={`M ${a(0.9)} -114 L ${5 + a(0.9)} -102 L ${18 + a(0.9)} -100 L ${8 + a(0.9)} -91 L ${12 + a(0.9)} -78 L ${a(0.9)} -86 L ${-12 + a(0.9)} -78 L ${-8 + a(0.9)} -91 L ${-18 + a(0.9)} -100 L ${-5 + a(0.9)} -102 Z`} fill="#e8c43a" stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
      </g>
    );
  },
  // Mũ lưỡi trai: vòm sáu mảnh, lưỡi trai cong che trán
  luoiTrai: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-104 + a(0.2)} -40 Q ${-110 + a(0.3)} -136 ${a(0.6)} -146 Q ${110 + a(0.3)} -136 ${104 + a(0.2)} -40 Q ${a(1)} -62 ${-104 + a(0.2)} -40 Z`} />
        <path d={`M ${a(0.9)} -146 Q ${-8 + a(0.9)} -100 ${a(1)} -54 M ${-60 + a(0.7)} -126 Q ${-40 + a(0.8)} -90 ${-30 + a(1)} -58 M ${60 + a(0.7)} -126 Q ${40 + a(0.8)} -90 ${30 + a(1)} -58`} {...NET} />
        <circle cx={a(0.7)} cy={-146} r={6} fill={mau} stroke={VIEN} strokeWidth={3} />
        <Th f={mau} d={`M ${-92 + a(0.4)} -48 Q ${a(1)} -78 ${92 + a(0.4)} -48 Q ${96 + a(0.4)} -26 ${a(1)} -20 Q ${-96 + a(0.4)} -26 ${-92 + a(0.4)} -48 Z`} />
        <Phu d={`M ${-96 + a(0.4)} -30 Q ${a(1)} -6 ${96 + a(0.4)} -30 Q ${90 + a(0.4)} -22 ${a(1)} -14 Q ${-90 + a(0.4)} -22 ${-96 + a(0.4)} -30 Z`} />
      </g>
    );
  },
  // Mũ len: chụp đầu có bìa gấp sọc dọc và quả bông trên đỉnh
  muLen: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-104 + a(0.2)} -44 Q ${-112 + a(0.3)} -132 ${a(0.6)} -138 Q ${112 + a(0.3)} -132 ${104 + a(0.2)} -44 Z`} />
        <path d={`M ${-60 + a(0.7)} -108 Q ${a(0.8)} -126 ${46 + a(0.7)} -112`} {...BONG} />
        <Th f={mau} d={`M ${-108 + a(0.2)} -62 L ${108 + a(0.2)} -62 L ${106 + a(0.2)} -34 Q ${a(1)} -20 ${-106 + a(0.2)} -34 Z`} />
        <Phu d={`M ${-108 + a(0.2)} -62 L ${108 + a(0.2)} -62 L ${106 + a(0.2)} -34 Q ${a(1)} -20 ${-106 + a(0.2)} -34 Z`} />
        <path d={[-84, -62, -40, -18, 4, 26, 48, 70, 90].map((x) => `M ${x + a(0.6)} -60 L ${x + a(0.6)} -30`).join(' ')} {...NET} />
        <circle cx={a(0.6)} cy={-148} r={17} fill={mau} stroke={VIEN} strokeWidth={4} />
        <circle cx={a(0.6)} cy={-148} r={9} fill="#fff" opacity={0.14} />
      </g>
    );
  },
  // Mũ bảo hiểm xe máy nửa đầu: vỏ bóng, lưỡi che nắng nhỏ, dây quai dưới cằm
  baoHiem: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <path d={`M ${-94 + a(0.3)} 26 L ${-40 + a(0.5)} 100 M ${94 + a(0.3)} 26 L ${40 + a(0.5)} 100 M ${-40 + a(0.5)} 100 Q ${a(0.6)} 112 ${40 + a(0.5)} 100`} fill="none" stroke="#2a2a30" strokeWidth={6} strokeLinecap="round" />
        <Th f={mau} d={`M ${-110 + a(0.2)} 30 Q ${-128 + a(0.3)} -132 ${a(0.6)} -144 Q ${128 + a(0.3)} -132 ${110 + a(0.2)} 30 L ${94 + a(0.3)} 30 Q ${92 + a(0.3)} -20 ${84 + a(0.5)} -42 Q ${a(1)} -62 ${-84 + a(0.5)} -42 Q ${-92 + a(0.3)} -20 ${-94 + a(0.3)} 30 Z`} />
        <path d={`M ${-70 + a(0.7)} -108 Q ${-30 + a(0.8)} -132 ${26 + a(0.7)} -126`} {...BONG} strokeWidth={8} opacity={0.3} />
        <Th f="#23232a" d={`M ${-88 + a(0.5)} -44 Q ${a(1)} -72 ${88 + a(0.5)} -44 L ${86 + a(0.5)} -34 Q ${a(1)} -60 ${-86 + a(0.5)} -34 Z`} w={3} />
        <circle cx={-102 + a(0.2)} cy={12} r={5} fill="#c9c9d0" stroke={VIEN} strokeWidth={3} />
        <circle cx={102 + a(0.2)} cy={12} r={5} fill="#c9c9d0" stroke={VIEN} strokeWidth={3} />
      </g>
    );
  },
  // Khăn tang (khăn sô): băng trắng quấn trán, nút thắt bên phải và hai đuôi buông
  khanTang: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-108 + a(0.2)} -28 Q ${a(1)} -108 ${108 + a(0.2)} -28 L ${100 + a(0.3)} -6 Q ${a(1)} -72 ${-100 + a(0.3)} -6 Z`} />
        <path d={`M ${-70 + a(0.7)} -62 Q ${a(0.9)} -88 ${66 + a(0.7)} -62`} {...NET} opacity={0.2} />
        <Th f={mau} d={`M ${70 + a(0.6)} -42 Q ${96 + a(0.4)} -24 ${104 + a(0.3)} 20 L ${112 + a(0.3)} 46 L ${96 + a(0.3)} 40 L ${90 + a(0.3)} 14 Q ${84 + a(0.4)} -10 ${62 + a(0.6)} -22 Z`} />
        <Th f={mau} d={`M ${74 + a(0.6)} -40 Q ${112 + a(0.3)} -22 ${126 + a(0.2)} 12 L ${134 + a(0.2)} 34 L ${118 + a(0.2)} 30 L ${108 + a(0.2)} 6 Q ${96 + a(0.3)} -14 ${66 + a(0.6)} -24 Z`} />
        <ellipse cx={72 + a(0.6)} cy={-34} rx={16} ry={13} fill={mau} stroke={VIEN} strokeWidth={5} />
        <Phu d={`M ${108 + a(0.2)} -28 L ${100 + a(0.3)} -6 Q ${a(1)} -72 ${-100 + a(0.3)} -6 L ${-108 + a(0.2)} -28 Q ${a(1)} -64 ${108 + a(0.2)} -28 Z`} />
      </g>
    );
  },
  // Mũ rơm: vành rộng phẳng, chóp tròn, dải ruy băng quanh chóp
  muRom: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-150 + a(0.2)} -56 Q ${-90 + a(0.5)} -86 ${a(1)} -86 Q ${90 + a(0.5)} -86 ${150 + a(0.2)} -56 Q ${100 + a(0.5)} -30 ${a(1)} -30 Q ${-100 + a(0.5)} -30 ${-150 + a(0.2)} -56 Z`} />
        <Th f={mau} d={`M ${-82 + a(0.4)} -68 Q ${-86 + a(0.4)} -140 ${a(0.7)} -146 Q ${86 + a(0.4)} -140 ${82 + a(0.4)} -68 Q ${a(1)} -50 ${-82 + a(0.4)} -68 Z`} />
        <path d={`M ${-82 + a(0.4)} -76 Q ${a(1)} -58 ${82 + a(0.4)} -76 L ${80 + a(0.4)} -92 Q ${a(1)} -74 ${-80 + a(0.4)} -92 Z`} fill="#8e2a2a" stroke={VIEN} strokeWidth={3.5} strokeLinejoin="round" />
        <path d={`M ${-120 + a(0.3)} -56 Q ${a(1)} -46 ${120 + a(0.3)} -56 M ${-58 + a(0.5)} -116 Q ${a(0.8)} -130 ${58 + a(0.5)} -116`} {...NET} opacity={0.25} />
      </g>
    );
  },
  // Nón quai thao: nón ba tầm bản rộng dẹt, hai dải quai thao rủ hai bên mặt
  nonQuaiThao: ({fx, mau}) => {
    const a = mk(fx);
    const quai = (b: 1 | -1) => (
      <g>
        <path d={`M ${b * 56 + a(0.6)} -40 Q ${b * 78 + a(0.4)} 30 ${b * 40 + a(0.6)} 100`} fill="none" stroke={VIEN} strokeWidth={13} strokeLinecap="round" />
        <path d={`M ${b * 56 + a(0.6)} -40 Q ${b * 78 + a(0.4)} 30 ${b * 40 + a(0.6)} 100`} fill="none" stroke="#7a2e5a" strokeWidth={7} strokeLinecap="round" />
        <path d={`M ${b * 40 + a(0.6)} 100 l ${b * -5} 28 M ${b * 40 + a(0.6)} 100 l ${b * 3} 30 M ${b * 40 + a(0.6)} 100 l ${b * 12} 24`} stroke={VIEN} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
    return (
      <g>
        <Th f={mau} d={`M ${-176 + a(0.2)} -62 Q ${-90 + a(0.5)} -102 ${a(1)} -100 Q ${90 + a(0.5)} -102 ${176 + a(0.2)} -62 Q ${100 + a(0.5)} -30 ${a(1)} -32 Q ${-100 + a(0.5)} -30 ${-176 + a(0.2)} -62 Z`} />
        <Th f={mau} d={`M ${-70 + a(0.4)} -86 Q ${-60 + a(0.5)} -150 ${a(0.7)} -156 Q ${60 + a(0.5)} -150 ${70 + a(0.4)} -86 Q ${a(1)} -72 ${-70 + a(0.4)} -86 Z`} />
        <Phu d={`M ${-176 + a(0.2)} -62 Q ${100 + a(0.5)} -30 ${a(1)} -32 Q ${-100 + a(0.5)} -30 ${-176 + a(0.2)} -62 Z`} />
        <path d={`M ${-150 + a(0.2)} -62 Q ${a(1)} -50 ${150 + a(0.2)} -62`} {...NET} />
        {quai(-1)}{quai(1)}
      </g>
    );
  },
  // Khăn vấn: khăn quấn nhiều vòng chéo, đuôi khăn thò ra bên phải
  khanVan: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-108 + a(0.2)} -26 Q ${-122 + a(0.3)} -116 ${-20 + a(0.6)} -138 Q ${a(0.7)} -146 ${24 + a(0.6)} -138 Q ${122 + a(0.3)} -116 ${108 + a(0.2)} -26 Q ${60 + a(0.8)} -50 ${a(1)} -46 Q ${-60 + a(0.8)} -50 ${-108 + a(0.2)} -26 Z`} />
        <path d={`M ${-100 + a(0.3)} -60 Q ${-20 + a(0.8)} -100 ${70 + a(0.6)} -128 M ${-100 + a(0.3)} -84 Q ${-30 + a(0.8)} -112 ${34 + a(0.6)} -136 M ${-60 + a(0.5)} -42 Q ${30 + a(0.8)} -78 ${100 + a(0.3)} -90 M ${-8 + a(0.8)} -46 Q ${54 + a(0.7)} -66 ${106 + a(0.3)} -62`} {...NET} opacity={0.35} />
        <Th f={mau} d={`M ${92 + a(0.3)} -44 Q ${122 + a(0.2)} -40 ${128 + a(0.2)} -6 L ${118 + a(0.2)} 6 L ${108 + a(0.2)} -12 Q ${100 + a(0.3)} -28 ${86 + a(0.3)} -34 Z`} />
        <Phu trang d={`M ${-90 + a(0.4)} -90 Q ${a(0.8)} -128 ${60 + a(0.6)} -118 Q ${a(0.8)} -108 ${-90 + a(0.4)} -90 Z`} />
      </g>
    );
  },
  // Mũ phớt: chóp có hai nếp lõm, dải ruy băng, vành rộng hơi cong
  muPhot: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-136 + a(0.2)} -52 Q ${-70 + a(0.5)} -78 ${a(1)} -78 Q ${70 + a(0.5)} -78 ${136 + a(0.2)} -52 Q ${70 + a(0.5)} -34 ${a(1)} -32 Q ${-70 + a(0.5)} -34 ${-136 + a(0.2)} -52 Z`} />
        <Th f={mau} d={`M ${-76 + a(0.4)} -66 Q ${-84 + a(0.4)} -118 ${-62 + a(0.5)} -142 Q ${-40 + a(0.6)} -128 ${-20 + a(0.7)} -140 Q ${a(0.7)} -126 ${20 + a(0.7)} -140 Q ${40 + a(0.6)} -128 ${62 + a(0.5)} -142 Q ${84 + a(0.4)} -118 ${76 + a(0.4)} -66 Q ${a(1)} -50 ${-76 + a(0.4)} -66 Z`} />
        <path d={`M ${-78 + a(0.4)} -72 Q ${a(1)} -54 ${78 + a(0.4)} -72 L ${79 + a(0.4)} -90 Q ${a(1)} -72 ${-79 + a(0.4)} -90 Z`} fill="#17171c" stroke={VIEN} strokeWidth={3.5} strokeLinejoin="round" />
        <Phu d={`M ${-136 + a(0.2)} -52 Q ${-70 + a(0.5)} -34 ${a(1)} -32 Q ${70 + a(0.5)} -34 ${136 + a(0.2)} -52 Q ${a(1)} -42 ${-136 + a(0.2)} -52 Z`} />
      </g>
    );
  },
  // Mũ y tá: chiếc mũ trắng nhỏ dẹt cài trên tóc, có chữ thập đỏ
  muYTa: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-66 + a(0.6)} -96 Q ${-72 + a(0.6)} -128 ${-54 + a(0.7)} -136 L ${54 + a(0.7)} -136 Q ${72 + a(0.6)} -128 ${66 + a(0.6)} -96 Q ${a(0.9)} -78 ${-66 + a(0.6)} -96 Z`} />
        <path d={`M ${-62 + a(0.7)} -108 Q ${a(0.9)} -92 ${62 + a(0.7)} -108`} {...NET} opacity={0.25} />
        <path d={`M ${-6 + a(0.9)} -128 h 12 v 9 h 9 v 11 h -9 v 9 h -12 v -9 h -9 v -11 h 9 Z`} fill="#c93a3a" stroke={VIEN} strokeWidth={2.5} strokeLinejoin="round" transform="translate(-1 -1)" />
      </g>
    );
  },
  // Mũ phẫu thuật: chụp vải bó sát đến chân tóc, nút buộc hai bên, nếp gấp ở trán
  muPhauThuat: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-112 + a(0.2)} -8 Q ${-122 + a(0.3)} -124 ${a(0.6)} -138 Q ${122 + a(0.3)} -124 ${112 + a(0.2)} -8 Q ${96 + a(0.4)} -38 ${a(1)} -54 Q ${-96 + a(0.4)} -38 ${-112 + a(0.2)} -8 Z`} />
        <path d={`M ${-100 + a(0.4)} -34 Q ${a(1)} -72 ${100 + a(0.4)} -34`} {...NET} />
        <path d={`M ${-50 + a(0.7)} -108 Q ${-30 + a(0.8)} -88 ${-36 + a(0.9)} -70 M ${10 + a(0.8)} -116 Q ${24 + a(0.8)} -92 ${18 + a(0.9)} -72 M ${60 + a(0.7)} -100 Q ${70 + a(0.7)} -84 ${62 + a(0.8)} -66`} {...NET} opacity={0.25} />
        <path d={`M ${-106 + a(0.2)} -12 q -16 14 -12 34 M ${106 + a(0.2)} -12 q 16 14 12 34`} fill="none" stroke={VIEN} strokeWidth={9} strokeLinecap="round" />
        <path d={`M ${-106 + a(0.2)} -12 q -16 14 -12 34 M ${106 + a(0.2)} -12 q 16 14 12 34`} fill="none" stroke={mau} strokeWidth={4} strokeLinecap="round" />
        <Phu trang d={`M ${-70 + a(0.6)} -110 Q ${a(0.8)} -134 ${50 + a(0.6)} -118 Q ${a(0.8)} -122 ${-70 + a(0.6)} -110 Z`} />
      </g>
    );
  },
  // Khăn voan đỏ trùm đầu của cô dâu: phủ đỉnh đầu, buông hai bên mặt qua vai, vòng chuỗi vàng trên trán
  voanDo: ({fx, mau: mauVai}) => {
    const a = mk(fx);
    const mau = mauVai === '#333' ? '#b8242c' : mauVai; // vai không khai mauMu: lấy đỏ cưới
    return (
      <g>
        <Th f={mau} o={0.84} d={`M ${-116 + a(0.2)} -10 Q ${-126 + a(0.3)} -128 ${a(0.6)} -146 Q ${126 + a(0.3)} -128 ${116 + a(0.2)} -10 L ${124 + a(0.2)} 90 Q ${120 + a(0.3)} 150 ${96 + a(0.3)} 176 Q ${86 + a(0.4)} 120 ${86 + a(0.4)} 76 Q ${88 + a(0.5)} 20 ${80 + a(0.6)} -10 Q ${56 + a(0.8)} -52 ${a(1)} -56 Q ${-56 + a(0.8)} -52 ${-80 + a(0.6)} -10 Q ${-88 + a(0.5)} 20 ${-86 + a(0.4)} 76 Q ${-86 + a(0.4)} 120 ${-96 + a(0.3)} 176 Q ${-120 + a(0.3)} 150 ${-124 + a(0.2)} 90 Z`} />
        <path d={`M ${-100 + a(0.3)} -30 Q ${-104 + a(0.3)} 40 ${-108 + a(0.2)} 120 M ${100 + a(0.3)} -30 Q ${104 + a(0.3)} 40 ${108 + a(0.2)} 120 M ${-60 + a(0.6)} -110 Q ${-30 + a(0.8)} -90 ${-20 + a(0.9)} -58`} {...NET} opacity={0.3} />
        <path d={`M ${-80 + a(0.6)} -14 Q ${a(1)} -72 ${80 + a(0.6)} -14`} fill="none" stroke={VIEN} strokeWidth={9} strokeLinecap="round" />
        <path d={`M ${-80 + a(0.6)} -14 Q ${a(1)} -72 ${80 + a(0.6)} -14`} fill="none" stroke="#e0b94a" strokeWidth={5} strokeLinecap="round" strokeDasharray="1 11" />
        <path d={`M ${-64 + a(0.7)} -108 Q ${a(0.8)} -132 ${56 + a(0.7)} -112`} {...BONG} />
      </g>
    );
  },
  // Mũ tai bèo bộ đội: vành mềm rủ xung quanh, chóp thấp, đường may vòng quanh vành
  muBoDoi: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-138 + a(0.2)} -22 Q ${-132 + a(0.2)} -58 ${-80 + a(0.5)} -64 Q ${a(1)} -74 ${80 + a(0.5)} -64 Q ${132 + a(0.2)} -58 ${138 + a(0.2)} -22 Q ${90 + a(0.5)} -36 ${a(1)} -30 Q ${-90 + a(0.5)} -36 ${-138 + a(0.2)} -22 Z`} />
        <Th f={mau} d={`M ${-84 + a(0.4)} -60 Q ${-90 + a(0.4)} -128 ${a(0.7)} -134 Q ${90 + a(0.4)} -128 ${84 + a(0.4)} -60 Q ${a(1)} -44 ${-84 + a(0.4)} -60 Z`} />
        <path d={`M ${-124 + a(0.2)} -34 Q ${a(1)} -42 ${124 + a(0.2)} -34 M ${-110 + a(0.3)} -48 Q ${a(1)} -56 ${110 + a(0.3)} -48`} fill="none" stroke={VIEN} strokeWidth={2.5} strokeDasharray="7 6" opacity={0.5} />
        <circle cx={-52 + a(0.5)} cy={-96} r={4} fill={VIEN} opacity={0.5} />
        <circle cx={52 + a(0.5)} cy={-96} r={4} fill={VIEN} opacity={0.5} />
        <Phu d={`M ${-138 + a(0.2)} -22 Q ${90 + a(0.5)} -36 ${a(1)} -30 Q ${-90 + a(0.5)} -36 ${-138 + a(0.2)} -22 Z`} />
      </g>
    );
  },
  // Khăn rằn Nam Bộ: khăn kẻ ô quấn đầu, nút thắt bên trái và đuôi khăn rủ xuống vai
  khanRan: ({fx, mau}) => {
    const a = mk(fx);
    const id = `khan-ran-${Math.round(fx * 10)}`;
    const dau = `M ${-108 + a(0.2)} -26 Q ${-122 + a(0.3)} -116 ${a(0.6)} -138 Q ${122 + a(0.3)} -116 ${108 + a(0.2)} -26 Q ${60 + a(0.8)} -52 ${a(1)} -48 Q ${-60 + a(0.8)} -52 ${-108 + a(0.2)} -26 Z`;
    const ke: string[] = [];
    for (let k = -4; k <= 4; k++) ke.push(`M ${k * 26 + a(0.7)} -150 L ${k * 26 + a(0.7)} -20`);
    for (let k = 0; k < 5; k++) ke.push(`M ${-130 + a(0.3)} ${-134 + k * 24} L ${130 + a(0.3)} ${-134 + k * 24}`);
    return (
      <g>
        <Th f={mau} d={`M ${-94 + a(0.3)} -52 Q ${-122 + a(0.2)} -36 ${-120 + a(0.2)} 6 L ${-134 + a(0.2)} 52 L ${-108 + a(0.2)} 40 L ${-100 + a(0.2)} 6 Q ${-98 + a(0.3)} -16 ${-82 + a(0.4)} -30 Z`} />
        <Th f={mau} d={dau} />
        <clipPath id={id}><path d={dau} /></clipPath>
        <g clipPath={`url(#${id})`}>
          <path d={ke.join(' ')} fill="none" stroke="#1f3a64" strokeWidth={7} opacity={0.5} />
        </g>
        <path d={dau} fill="none" stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={-90 + a(0.4)} cy={-44} rx={15} ry={12} fill={mau} stroke={VIEN} strokeWidth={5} />
      </g>
    );
  },
  // Mũ ni sư: mũ chụp sát đầu trơn, một đường may giữa, mép viền gấp
  muNiSu: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-104 + a(0.2)} -30 Q ${-114 + a(0.3)} -128 ${a(0.6)} -134 Q ${114 + a(0.3)} -128 ${104 + a(0.2)} -30 Q ${a(1)} -56 ${-104 + a(0.2)} -30 Z`} />
        <path d={`M ${a(0.7)} -134 Q ${a(0.9)} -96 ${a(1)} -54 M ${-58 + a(0.6)} -118 Q ${-44 + a(0.8)} -90 ${-36 + a(1)} -56 M ${58 + a(0.6)} -118 Q ${44 + a(0.8)} -90 ${36 + a(1)} -56`} {...NET} opacity={0.3} />
        <path d={`M ${-104 + a(0.2)} -34 Q ${a(1)} -62 ${104 + a(0.2)} -34 L ${103 + a(0.2)} -26 Q ${a(1)} -54 ${-103 + a(0.2)} -26 Z`} fill={mau} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
        <Phu d={`M ${-104 + a(0.2)} -34 Q ${a(1)} -62 ${104 + a(0.2)} -34 L ${103 + a(0.2)} -26 Q ${a(1)} -54 ${-103 + a(0.2)} -26 Z`} />
        <path d={`M ${-60 + a(0.7)} -108 Q ${a(0.8)} -130 ${46 + a(0.7)} -118`} {...BONG} />
      </g>
    );
  },
  // Mấn: khăn thô trùm đầu của con gái chịu tang, mép xơ, dây thừng buộc ngang trán, hai dải buông hai bên
  man: ({fx, mau}) => {
    const a = mk(fx);
    return (
      <g>
        <Th f={mau} d={`M ${-120 + a(0.2)} -4 Q ${-130 + a(0.3)} -124 ${a(0.6)} -142 Q ${130 + a(0.3)} -124 ${120 + a(0.2)} -4 L ${124 + a(0.2)} 60 L ${134 + a(0.2)} 130 L ${120 + a(0.2)} 120 L ${110 + a(0.2)} 134 L ${100 + a(0.3)} 112 L ${92 + a(0.3)} 60 Q ${88 + a(0.4)} 4 ${80 + a(0.6)} -14 Q ${56 + a(0.8)} -56 ${a(1)} -58 Q ${-56 + a(0.8)} -56 ${-80 + a(0.6)} -14 Q ${-88 + a(0.4)} 4 ${-92 + a(0.3)} 60 L ${-100 + a(0.3)} 112 L ${-110 + a(0.2)} 134 L ${-120 + a(0.2)} 120 L ${-134 + a(0.2)} 130 L ${-124 + a(0.2)} 60 Z`} />
        <path d={`M ${-90 + a(0.4)} -70 L ${-82 + a(0.4)} -30 M ${-50 + a(0.6)} -112 L ${-44 + a(0.7)} -66 M ${30 + a(0.8)} -122 L ${26 + a(0.8)} -70 M ${80 + a(0.5)} -86 L ${74 + a(0.6)} -42`} {...NET} opacity={0.25} />
        <path d={`M ${-104 + a(0.3)} -34 Q ${a(1)} -76 ${104 + a(0.3)} -34`} fill="none" stroke={VIEN} strokeWidth={14} strokeLinecap="round" />
        <path d={`M ${-104 + a(0.3)} -34 Q ${a(1)} -76 ${104 + a(0.3)} -34`} fill="none" stroke="#a88a58" strokeWidth={8} strokeLinecap="round" />
        <path d={`M ${-98 + a(0.3)} -40 Q ${-80 + a(0.5)} -64 ${-50 + a(0.8)} -70 M ${-30 + a(0.9)} -72 Q ${-4 + a(1)} -76 ${20 + a(1)} -72 M ${40 + a(0.9)} -68 Q ${70 + a(0.7)} -62 ${98 + a(0.3)} -42`} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.5} />
      </g>
    );
  },
};
