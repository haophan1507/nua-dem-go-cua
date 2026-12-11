// Tóc, mũ, râu, kính, nếp nhăn của đoàn nét phẳng. Mọi hình vẽ trong hệ tọa độ đầu: gốc ở tâm mặt,
// mặt rộng 100, cao 94, đỉnh mặt ở y = -94. fx là độ dời của mặt khi xoay (quay * 18).
// 16 kiểu tóc gốc, 4 mũ, 4 râu ở file này; kiểu thêm ở toc-them.tsx (tóc), mu.tsx (mũ, khăn), rau-them.tsx (râu), phu-dau.tsx (phụ kiện).
import React from 'react';
import type {KieuMu, KieuRau, KieuToc} from './vai';
import {Bong, Dam, Sau, Th, VIEN, type NguCanh, type PhanToc} from './toc-co-so';
import {TOC_THEM} from './toc-them';
import {MU_THEM} from './mu';
import {RAU_THEM} from './rau-them';

export {VIEN, type NguCanh, type PhanToc};

type FToc = (c: NguCanh) => PhanToc;
const TOC_GOC: Partial<Record<KieuToc, FToc>> = {
  // Tóc của Đồng: mái rẽ ngôi, hai lọn ôm má, đuôi ngựa buộc dây đỏ
  duoiNgua: ({fx, toc, duoi}) => {
    const a = (k: number) => fx * k;
    const px = (v: number) => v - fx * 0.6;
    return {
      sauThan: (
        <g transform={`rotate(${duoi} ${px(74)} 30)`}>
          <path d={`M ${px(70)} 24 Q ${px(170)} 42 ${px(150)} 122 Q ${px(138)} 172 ${px(118)} 196 Q ${px(124)} 142 ${px(96)} 86 Q ${px(84)} 60 ${px(70)} 24 Z`} fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
          <rect x={px(64)} y={12} width={22} height={18} rx={5} fill="#b3262b" stroke={VIEN} strokeWidth={4} transform={`rotate(25 ${px(75)} 21)`} />
        </g>
      ),
      sauMat: <ellipse cx={0} cy={-8} rx={110} ry={104} fill={toc} stroke={VIEN} strokeWidth={5} />,
      truoc: (
        <>
          <Th f={toc} d={`M ${-108 + a(0.2)} -4 Q ${-110 + a(0.3)} -102 ${-6 + a(0.6)} -118 Q ${98 + a(0.3)} -110 ${110 + a(0.2)} -8 L ${104 + a(0.3)} 38 Q ${98 + a(0.4)} 60 ${88 + a(0.4)} 74 Q ${86 + a(0.5)} 30 ${78 + a(0.6)} -4 Q ${54 + fx} -34 ${30 + fx} -30 L ${20 + fx} -56 Q ${-4 + fx} -26 ${-38 + fx} -38 Q ${-52 + fx} -20 ${-76 + fx} -24 Q ${-82 + a(0.6)} 16 ${-90 + a(0.4)} 66 Q ${-100 + a(0.3)} 48 ${-106 + a(0.2)} 30 Z`} />
          <Bong d={`M ${-60 + a(0.7)} -92 Q ${-20 + a(0.7)} -108 ${24 + a(0.7)} -100`} />
        </>
      ),
    };
  },
  // Tóc ngắn nam chải sang một bên
  ngan: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: <Sau f={toc} rx={108} ry={102} />,
      truoc: (
        <>
          <Th f={toc} d={`M ${-106 + a(0.2)} -14 Q ${-108 + a(0.3)} -104 ${-6 + a(0.6)} -118 Q ${100 + a(0.3)} -108 ${106 + a(0.2)} -14 L ${100 + a(0.3)} -36 Q ${72 + a(0.6)} -52 ${40 + a(0.9)} -56 Q ${a(1)} -46 ${-40 + a(1)} -58 Q ${-78 + a(0.8)} -52 ${-100 + a(0.4)} -30 Z`} />
          <Bong d={`M ${-56 + a(0.7)} -96 Q ${-14 + a(0.7)} -110 ${30 + a(0.7)} -100`} />
        </>
      ),
    };
  },
  // Húi cua: mũ tóc sát, đường chân tóc thẳng
  huiCua: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: <Sau f={toc} rx={106} ry={100} />,
      truoc: <Th f={toc} d={`M ${-102 + a(0.2)} -22 Q ${-104 + a(0.3)} -104 ${a(0.6)} -112 Q ${104 + a(0.3)} -104 ${102 + a(0.2)} -22 L ${94 + a(0.3)} -52 Q ${a(0.8)} -68 ${-94 + a(0.4)} -52 Z`} />,
    };
  },
  // Vuốt ngược: đường chân tóc cao, có nếp chải
  vuotNguoc: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: <Sau f={toc} rx={108} ry={104} />,
      truoc: (
        <>
          <Th f={toc} d={`M ${-106 + a(0.2)} -8 Q ${-110 + a(0.3)} -108 ${a(0.6)} -122 Q ${110 + a(0.3)} -108 ${106 + a(0.2)} -8 L ${98 + a(0.3)} -44 Q ${60 + a(0.6)} -80 ${a(0.8)} -78 Q ${-60 + a(0.6)} -80 ${-98 + a(0.3)} -44 Z`} />
          <path d={`M ${-60 + a(0.7)} -92 Q ${-20 + a(0.8)} -108 ${30 + a(0.8)} -98 M ${-70 + a(0.7)} -78 Q ${-20 + a(0.8)} -96 ${50 + a(0.8)} -84`} fill="none" stroke={VIEN} strokeWidth={3} strokeLinecap="round" opacity={0.45} />
        </>
      ),
    };
  },
  // Chải dầu rẽ ngôi
  chaiDau: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: <Sau f={toc} rx={107} ry={102} />,
      truoc: (
        <>
          <Th f={toc} d={`M ${-106 + a(0.2)} -10 Q ${-108 + a(0.3)} -106 ${-4 + a(0.6)} -118 Q ${106 + a(0.3)} -108 ${106 + a(0.2)} -10 L ${100 + a(0.3)} -46 Q ${72 + a(0.7)} -62 ${34 + a(0.9)} -66 Q ${12 + a(1)} -76 ${-8 + a(1)} -94 Q ${-30 + a(1)} -64 ${-62 + a(0.9)} -56 Q ${-90 + a(0.6)} -52 ${-100 + a(0.3)} -34 Z`} />
          <path d={`M ${-8 + a(1)} -94 Q ${-2 + a(1)} -108 ${6 + a(0.8)} -116`} fill="none" stroke={VIEN} strokeWidth={3} strokeLinecap="round" />
          <Bong d={`M ${34 + a(0.7)} -102 Q ${64 + a(0.7)} -92 ${80 + a(0.6)} -74`} />
        </>
      ),
    };
  },
  // Hói, còn chỏm tóc mỏng và hai bên thái dương
  hoi: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      truoc: (
        <>
          <path d={`M ${-24 + a(0.9)} -92 Q ${-14 + a(0.9)} -122 ${4 + a(0.9)} -106 Q ${16 + a(0.9)} -124 ${26 + a(0.9)} -92`} fill={toc} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
          {/* vài sợi tóc bạc lơ thơ trên tai */}
          {[-1, 1].map((b) => (
            <path key={b} d={`M ${b * 96 + a(0.2)} -10 q ${b * 10} -18 ${b * 4} -40 M ${b * 98 + a(0.2)} -4 q ${b * 14} -12 ${b * 14} -30`} fill="none" stroke={toc} strokeWidth={6} strokeLinecap="round" />
          ))}
        </>
      ),
    };
  },
  // Đầu cạo: chỉ một lớp bóng râu tóc mờ
  cao: ({fx, toc}) => ({
    truoc: <path d={`M ${-92 + fx * 0.3} -34 Q ${-90 + fx * 0.3} -88 ${fx * 0.6} -92 Q ${92 + fx * 0.3} -88 ${92 + fx * 0.3} -34 Q ${50 + fx * 0.6} -66 ${fx * 0.6} -68 Q ${-50 + fx * 0.6} -66 ${-92 + fx * 0.3} -34 Z`} fill={toc} opacity={0.2} />,
  }),
  // Búi thấp: rẽ ngôi giữa, tóc vuốt ôm đầu, búi nhô ở sau
  buiThap: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: (
        <>
          <circle cx={70 - a(0.4)} cy={58} r={22} fill={toc} stroke={VIEN} strokeWidth={5} />
          <Sau f={toc} rx={108} ry={102} />
        </>
      ),
      truoc: (
        <>
          <Th f={toc} d={`M ${-108 + a(0.2)} 12 Q ${-112 + a(0.3)} -102 ${a(0.6)} -118 Q ${112 + a(0.3)} -102 ${108 + a(0.2)} 12 L ${100 + a(0.3)} -12 Q ${88 + a(0.6)} -56 ${46 + a(0.9)} -70 Q ${12 + a(1)} -56 ${a(1)} -78 Q ${-12 + a(1)} -56 ${-46 + a(0.9)} -70 Q ${-88 + a(0.6)} -56 ${-100 + a(0.3)} -12 Z`} />
          <Bong d={`M ${-60 + a(0.7)} -96 Q ${-20 + a(0.7)} -110 ${22 + a(0.7)} -102`} />
        </>
      ),
    };
  },
  // Búi cao trên đỉnh đầu
  buiCao: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: (
        <>
          <circle cx={a(0.5)} cy={-126} r={34} fill={toc} stroke={VIEN} strokeWidth={5} />
          <Sau f={toc} rx={108} ry={102} />
        </>
      ),
      truoc: (
        <>
          <Th f={toc} d={`M ${-108 + a(0.2)} 6 Q ${-112 + a(0.3)} -102 ${a(0.6)} -116 Q ${112 + a(0.3)} -102 ${108 + a(0.2)} 6 L ${100 + a(0.3)} -16 Q ${84 + a(0.6)} -60 ${44 + a(0.9)} -72 Q ${a(1)} -50 ${-44 + a(0.9)} -72 Q ${-84 + a(0.6)} -60 ${-100 + a(0.3)} -16 Z`} />
          <path d={`M ${-20 + a(0.5)} -128 Q ${a(0.5)} -112 ${20 + a(0.5)} -128`} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
        </>
      ),
    };
  },
  // Xoăn ngắn: đám tóc phồng như mây
  xoanNgan: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: <Dam f={toc} ds={[[-92, -60, 26], [-104, -14, 26], [-104, 32, 24], [-70, -92, 28], [-30, -108, 28], [14, -112, 28], [58, -100, 28], [94, -66, 26], [104, -14, 26], [104, 32, 24], [0, -50, 70]]} />,
      truoc: <Dam f={toc} ds={[[-72 + a(0.6), -66, 26], [-36 + a(0.8), -84, 26], [a(0.9), -88, 27], [36 + a(0.8), -84, 26], [72 + a(0.6), -66, 26], [-96 + a(0.3), -34, 20], [96 + a(0.3), -34, 20]]} />,
    };
  },
  // Hai bím: hai đuôi tóc buộc dây, buông trước vai
  bimDoi: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    const Bim: React.FC<{b: 1 | -1}> = ({b}) => (
      <g>
        <path d={`M ${b * 92} -10 Q ${b * 126} 20 ${b * 116} 80 Q ${b * 112} 130 ${b * 100} 164 Q ${b * 76} 140 ${b * 84} 90 Q ${b * 84} 40 ${b * 92} -10 Z`} fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
        <rect x={b * 98 - 14} y={30} width={28} height={14} rx={5} fill="#d9667f" stroke={VIEN} strokeWidth={4} />
        <rect x={b * 96 - 12} y={140} width={24} height={12} rx={5} fill="#d9667f" stroke={VIEN} strokeWidth={4} />
      </g>
    );
    return {
      sauMat: (<><Bim b={-1} /><Bim b={1} /><Sau f={toc} rx={108} ry={102} /></>),
      truoc: (
        <>
          <Th f={toc} d={`M ${-106 + a(0.2)} 6 Q ${-110 + a(0.3)} -104 ${a(0.6)} -118 Q ${110 + a(0.3)} -104 ${106 + a(0.2)} 6 L ${98 + a(0.3)} -22 Q ${70 + a(0.7)} -58 ${a(0.9)} -62 Q ${-70 + a(0.7)} -58 ${-98 + a(0.3)} -22 Z`} />
          <path d={`M ${a(0.9)} -62 L ${a(0.7)} -116`} stroke={VIEN} strokeWidth={3} opacity={0.5} />
        </>
      ),
    };
  },
  // Một bím dài rủ trước vai bên phải
  bimMot: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: (
        <>
          <path d={`M 70 20 Q 118 40 112 110 Q 110 160 100 196 Q 76 176 84 120 Q 84 70 66 40 Z`} fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
          <rect x={86} y={176} width={26} height={14} rx={5} fill="#b3262b" stroke={VIEN} strokeWidth={4} transform="rotate(-8 99 183)" />
          <Sau f={toc} rx={108} ry={102} />
        </>
      ),
      truoc: (
        <>
          <Th f={toc} d={`M ${-108 + a(0.2)} 4 Q ${-112 + a(0.3)} -104 ${-6 + a(0.6)} -118 Q ${108 + a(0.3)} -104 ${108 + a(0.2)} 4 L ${100 + a(0.3)} -22 Q ${74 + a(0.7)} -58 ${30 + a(0.9)} -64 Q ${-4 + a(1)} -70 ${-30 + a(1)} -50 Q ${-60 + a(0.8)} -62 ${-98 + a(0.3)} -22 Z`} />
          <Bong d={`M ${-56 + a(0.7)} -96 Q ${-16 + a(0.7)} -110 ${28 + a(0.7)} -102`} />
        </>
      ),
    };
  },
  // Mái bằng ngang trán, tóc ngắn đến cằm
  maiBang: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: <path d="M -112 0 Q -118 -104 0 -112 Q 118 -104 112 0 L 106 62 Q 98 92 76 92 L -76 92 Q -98 92 -106 62 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      truoc: (
        <>
          <Th f={toc} d={`M ${-108 + a(0.2)} 6 Q ${-110 + a(0.3)} -104 ${a(0.6)} -118 Q ${110 + a(0.3)} -104 ${108 + a(0.2)} 6 L ${104 + a(0.3)} 50 Q ${96 + a(0.4)} 66 ${88 + a(0.4)} 70 L ${84 + a(0.5)} -2 L ${88 + a(0.6)} -52 L ${-88 + a(0.6)} -52 L ${-84 + a(0.5)} -2 L ${-88 + a(0.4)} 70 Q ${-98 + a(0.4)} 66 ${-104 + a(0.3)} 50 Z`} />
          <Bong d={`M ${-60 + a(0.7)} -94 Q ${-20 + a(0.7)} -108 ${24 + a(0.7)} -100`} />
        </>
      ),
    };
  },
  // Bob ngang cằm, mái lệch, hai lọn ngắn
  bob: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: <path d="M -112 0 Q -118 -104 0 -112 Q 118 -104 112 0 L 108 56 Q 100 90 78 94 L -78 94 Q -100 90 -108 56 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      truoc: (
        <>
          <Th f={toc} d={`M ${-108 + a(0.2)} -4 Q ${-110 + a(0.3)} -102 ${-6 + a(0.6)} -118 Q ${98 + a(0.3)} -110 ${110 + a(0.2)} -8 L ${106 + a(0.3)} 40 Q ${100 + a(0.4)} 70 ${88 + a(0.4)} 80 Q ${84 + a(0.5)} 30 ${78 + a(0.6)} -4 Q ${54 + fx} -34 ${30 + fx} -30 L ${20 + fx} -56 Q ${-4 + fx} -26 ${-38 + fx} -38 Q ${-52 + fx} -20 ${-76 + fx} -24 Q ${-82 + a(0.6)} 20 ${-88 + a(0.4)} 78 Q ${-100 + a(0.3)} 68 ${-106 + a(0.2)} 40 Z`} />
          <Bong d={`M ${-60 + a(0.7)} -92 Q ${-20 + a(0.7)} -108 ${24 + a(0.7)} -100`} />
        </>
      ),
    };
  },
  // Tóc dài ướt: buông sau lưng, một mảng phủ nửa mặt trái xuống tận ngực
  daiUot: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauThan: <path d="M -104 -30 Q -126 60 -118 150 Q -112 230 -92 270 L 92 270 Q 112 230 118 150 Q 126 60 104 -30 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      sauMat: <Sau f={toc} rx={110} ry={104} />,
      truoc: (
        <>
          <Th f={toc} d={`M ${-110 + a(0.2)} 0 Q ${-114 + a(0.3)} -104 ${a(0.6)} -120 Q ${112 + a(0.3)} -104 ${110 + a(0.2)} 0 L ${112 + a(0.3)} 70 Q ${104 + a(0.4)} 120 ${96 + a(0.4)} 130 Q ${86 + a(0.5)} 60 ${72 + a(0.6)} 6 Q ${50 + a(0.9)} -34 ${a(1)} -40 Q ${-24 + a(1)} -20 ${-30 + a(1)} 40 Q ${-34 + a(1)} 120 ${-56 + a(1)} 170 Q ${-80 + a(0.9)} 190 ${-96 + a(0.5)} 150 Q ${-106 + a(0.4)} 100 ${-108 + a(0.3)} 40 Z`} />
          <path d={`M ${-60 + a(0.9)} 60 Q ${-66 + a(0.9)} 110 ${-70 + a(0.7)} 150 M ${-82 + a(0.7)} 40 Q ${-92 + a(0.6)} 90 ${-90 + a(0.5)} 130`} fill="none" stroke="#7fa0c0" strokeWidth={4} strokeLinecap="round" opacity={0.35} />
          <Bong d={`M ${-60 + a(0.7)} -96 Q ${-20 + a(0.7)} -112 ${24 + a(0.7)} -104`} />
        </>
      ),
    };
  },
  // Tóc ngắn bù xù, mép răng cưa
  toiNgan: ({fx, toc}) => {
    const a = (k: number) => fx * k;
    return {
      sauMat: <Sau f={toc} rx={108} ry={102} />,
      truoc: <Th f={toc} d={`M ${-106 + a(0.2)} -12 Q ${-114 + a(0.3)} -100 ${-70 + a(0.5)} -112 L ${-58 + a(0.6)} -128 L ${-34 + a(0.7)} -114 L ${-14 + a(0.8)} -130 L ${10 + a(0.8)} -116 L ${34 + a(0.8)} -128 L ${56 + a(0.7)} -112 L ${82 + a(0.5)} -118 Q ${112 + a(0.3)} -96 ${106 + a(0.2)} -12 L ${98 + a(0.3)} -38 L ${76 + a(0.6)} -52 L ${54 + a(0.9)} -42 L ${30 + a(1)} -56 L ${6 + a(1)} -44 L ${-22 + a(1)} -58 L ${-48 + a(1)} -46 L ${-74 + a(0.8)} -54 L ${-98 + a(0.4)} -34 Z`} />,
    };
  },
};

// Mũ: vẽ trên đầu, sau lớp tóc trước
type FMu = (c: NguCanh) => React.ReactNode;
const MU_GOC: Partial<Record<KieuMu, FMu>> = {
  // Khăn đóng: vành khăn quấn nhiều nếp chéo song song ôm sát đầu, đỉnh dẹt
  khanXep: ({fx, mau}) => {
    const a = (k: number) => fx * k;
    const id = `khan-dong-${Math.round(fx * 10)}`;
    const dau = `M ${-112 + a(0.2)} -26 Q ${-122 + a(0.3)} -92 ${-90 + a(0.45)} -124 Q ${-72 + a(0.55)} -140 ${-56 + a(0.6)} -142 Q ${a(0.65)} -150 ${56 + a(0.6)} -142 Q ${72 + a(0.55)} -140 ${90 + a(0.45)} -124 Q ${122 + a(0.3)} -92 ${112 + a(0.2)} -26 Q ${60 + a(0.8)} -52 ${a(1)} -48 Q ${-60 + a(0.8)} -52 ${-112 + a(0.2)} -26 Z`;
    const nep: string[] = [];
    const sang: string[] = [];
    for (let k = -5; k <= 5; k++) {
      const x = k * 28 + a(0.7);
      nep.push(`M ${x - 40} -36 Q ${x} -92 ${x + 44} -156`);
      sang.push(`M ${x - 33} -36 Q ${x + 7} -92 ${x + 51} -156`);
    }
    return (
      <g>
        <Th f={mau} d={dau} />
        <clipPath id={id}><path d={dau} /></clipPath>
        <g clipPath={`url(#${id})`}>
          <path d={sang.join(' ')} fill="none" stroke="#fff" strokeWidth={6} opacity={0.16} />
          <path d={nep.join(' ')} fill="none" stroke={VIEN} strokeWidth={3.5} opacity={0.55} />
          <path d={`M ${-120 + a(0.2)} -40 Q ${a(0.9)} -72 ${120 + a(0.2)} -40 L ${120 + a(0.2)} -10 L ${-120 + a(0.2)} -10 Z`} fill={mau} />
        </g>
        <path d={`M ${-58 + a(0.6)} -142 Q ${a(0.65)} -132 ${58 + a(0.6)} -142`} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
        <path d={`M ${-111 + a(0.2)} -34 Q ${a(0.95)} -66 ${111 + a(0.2)} -34`} fill="none" stroke={VIEN} strokeWidth={4} opacity={0.55} />
        <path d={dau} fill="none" stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
      </g>
    );
  },
  nonLa: ({fx, mau}) => {
    const a = (k: number) => fx * k;
    return (
      <g>
        <Th f={mau} d={`M ${-158 + a(0.2)} -44 Q ${-80 + a(0.4)} -84 ${a(0.7)} -188 Q ${80 + a(0.4)} -84 ${158 + a(0.2)} -44 Q ${a(0.8)} -8 ${-158 + a(0.2)} -44 Z`} />
        <path d={`M ${a(0.7)} -188 L ${-60 + a(0.5)} -30 M ${a(0.7)} -188 L ${-120 + a(0.3)} -40 M ${a(0.7)} -188 L ${60 + a(0.5)} -30 M ${a(0.7)} -188 L ${120 + a(0.3)} -40 M ${a(0.7)} -188 L ${a(0.8)} -16`} stroke="#8a7440" strokeWidth={3} opacity={0.6} fill="none" />
        <path d={`M ${-150 + a(0.2)} -44 Q ${a(0.8)} -10 ${150 + a(0.2)} -44`} fill="none" stroke="#8a7440" strokeWidth={5} opacity={0.7} />
        <path d={`M ${-92 + a(0.3)} -24 Q ${-100 + a(0.3)} 40 ${-44 + a(0.5)} 92 M ${92 + a(0.3)} -24 Q ${100 + a(0.3)} 40 ${44 + a(0.5)} 92`} fill="none" stroke={VIEN} strokeWidth={3} />
      </g>
    );
  },
  khanMoQua: ({fx, mau}) => {
    const a = (k: number) => fx * k;
    return (
      <g>
        <Th f={mau} d={`M ${-108 + a(0.2)} -6 Q ${-116 + a(0.3)} -112 ${a(0.6)} -126 Q ${116 + a(0.3)} -112 ${108 + a(0.2)} -6 Q ${88 + a(0.5)} -40 ${24 + a(0.9)} -58 L ${a(1)} -16 L ${-24 + a(0.9)} -58 Q ${-88 + a(0.5)} -40 ${-108 + a(0.2)} -6 Z`} />
        <path d={`M ${-70 + a(0.5)} -92 Q ${a(0.8)} -112 ${70 + a(0.5)} -92`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.18} strokeLinecap="round" />
      </g>
    );
  },
  muCongAn: ({fx, mau}) => {
    const a = (k: number) => fx * k;
    return (
      <g>
        <Th f={mau} d={`M ${-106 + a(0.2)} -44 Q ${-112 + a(0.3)} -132 ${a(0.6)} -146 Q ${112 + a(0.3)} -132 ${106 + a(0.2)} -44 Z`} />
        <rect x={-108 + a(0.2)} y={-70} width={216} height={26} rx={6} fill="#2e3622" stroke={VIEN} strokeWidth={5} />
        <Th f="#262a1c" d={`M ${-94 + a(0.4)} -42 Q ${a(1)} -26 ${94 + a(0.4)} -42 Q ${102 + a(0.4)} -30 ${88 + a(0.5)} -24 Q ${a(1)} -6 ${-88 + a(0.5)} -24 Q ${-102 + a(0.4)} -30 ${-94 + a(0.4)} -42 Z`} />
        <circle cx={a(0.9)} cy={-100} r={15} fill="#d9b43a" stroke={VIEN} strokeWidth={4} />
        <path d={`M ${a(0.9)} -112 L ${4 + a(0.9)} -102 L ${14 + a(0.9)} -100 L ${6 + a(0.9)} -94 L ${8 + a(0.9)} -84 L ${a(0.9)} -90 L ${-8 + a(0.9)} -84 L ${-6 + a(0.9)} -94 L ${-14 + a(0.9)} -100 L ${-4 + a(0.9)} -102 Z`} fill="#b3262b" />
      </g>
    );
  },
};

// Râu ria: vẽ sau miệng. Miệng ở y = 52
type FRau = (c: {fx: number; mau: string}) => React.ReactNode;
const RAU_GOC: Partial<Record<KieuRau, FRau>> = {
  ria: ({fx, mau}) => (
    <path d={`M ${fx - 4} 40 Q ${fx - 26} 26 ${fx - 52} 44 Q ${fx - 26} 56 ${fx - 4} 46 Q ${fx + 26} 56 ${fx + 52} 44 Q ${fx + 26} 26 ${fx + 4} 40 Z`} fill={mau} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
  ),
  riaMong: ({fx, mau}) => (
    <path d={`M ${fx - 4} 40 Q ${fx - 26} 32 ${fx - 46} 46 M ${fx + 4} 40 Q ${fx + 26} 32 ${fx + 46} 46`} fill="none" stroke={mau} strokeWidth={6} strokeLinecap="round" />
  ),
  de: ({fx, mau}) => (
    <path d={`M ${fx - 18} 78 Q ${fx} 84 ${fx + 18} 78 L ${fx + 10} 126 Q ${fx} 144 ${fx - 10} 126 Z`} fill={mau} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
  ),
  lunPhun: ({fx, mau}) => (
    <g>
      <path d={`M ${-88 + fx * 0.4} 22 Q ${-80 + fx * 0.4} 88 ${fx * 0.4} 92 Q ${80 + fx * 0.4} 88 ${88 + fx * 0.4} 22 Q ${60 + fx * 0.4} 74 ${fx * 0.4} 74 Q ${-60 + fx * 0.4} 74 ${-88 + fx * 0.4} 22 Z`} fill={mau} opacity={0.22} />
      {[[-50, 62], [-30, 78], [-10, 84], [14, 80], [34, 78], [52, 60], [-62, 44], [64, 42], [-4, 66], [22, 68]].map(([x, y], k) => (
        <circle key={k} cx={x + fx * 0.5} cy={y} r={2.2} fill={mau} opacity={0.6} />
      ))}
    </g>
  ),
};

export const KIEU_TOC = {...TOC_GOC, ...TOC_THEM} as Record<KieuToc, FToc>;
export const KIEU_MU = {...MU_GOC, ...MU_THEM} as Record<KieuMu, FMu>;
export const KIEU_RAU = {...RAU_GOC, ...RAU_THEM} as Record<KieuRau, FRau>;

export const Kinh: React.FC<{fx: number}> = ({fx}) => (
  <g fill="rgba(255,255,255,0.14)" stroke={VIEN} strokeWidth={4}>
    <circle cx={-38 + fx} cy={4} r={25} />
    <circle cx={38 + fx} cy={4} r={25} />
    <path d={`M ${-13 + fx} 2 Q ${fx} -6 ${13 + fx} 2`} fill="none" />
    <path d={`M ${-63 + fx} 0 L ${-96 + fx * 0.4} -6 M ${63 + fx} 0 L ${96 + fx * 0.4} -6`} fill="none" />
  </g>
);

// Nếp nhăn: 1 nếp mũi má; 2 thêm nếp trán, bọng mắt
export const NepNhan: React.FC<{fx: number; tuoi: 0 | 1 | 2}> = ({fx, tuoi}) => {
  if (!tuoi) return null;
  return (
    <g fill="none" stroke="#7a4a3a" strokeWidth={3} strokeLinecap="round" opacity={0.4}>
      <path d={`M ${-30 + fx} 30 Q ${-40 + fx} 46 ${-34 + fx} 64 M ${30 + fx} 30 Q ${40 + fx} 46 ${34 + fx} 64`} />
      {tuoi > 1 ? (
        <>
          <path d={`M ${-34 + fx * 0.8} -64 Q ${fx * 0.8} -72 ${34 + fx * 0.8} -64 M ${-26 + fx * 0.8} -50 Q ${fx * 0.8} -56 ${26 + fx * 0.8} -50`} />
          <path d={`M ${-52 + fx} 26 Q ${-38 + fx} 34 ${-24 + fx} 26 M ${24 + fx} 26 Q ${38 + fx} 34 ${52 + fx} 26`} />
        </>
      ) : null}
    </g>
  );
};
