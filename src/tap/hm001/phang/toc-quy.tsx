// Kiểu tóc đang thử cho Quý (chờ người dùng chọn; chọn xong thì xóa các kiểu còn lại).
// Hệ tọa độ đầu: gốc ở tâm mặt, mặt rộng 100, cao 94. Mày ở y khoảng -30, mái không che mắt.
import React from 'react';
import {KIEU_TOC} from '../../../hoat-hinh/phang/toc';
import {Bong, Sau, Th, VIEN, type NguCanh, type PhanToc} from '../../../hoat-hinh/phang/toc-co-so';
import type {KieuToc} from '../../../hoat-hinh/phang/vai';

const net = {fill: 'none', stroke: VIEN, strokeWidth: 3.5, strokeLinecap: 'round' as const, opacity: 0.6};
const toaDo = (fx: number) => (x: number, k = 0.8) => (x + fx * k).toFixed(1);
// lọn tóc rời (chỏm vểnh): nét to màu tóc viền đậm
const Lon: React.FC<{d: string; f: string; w?: number}> = ({d, f, w = 9}) => (
  <g fill="none" strokeLinecap="round"><path d={d} stroke={VIEN} strokeWidth={w + 8} /><path d={d} stroke={f} strokeWidth={w} /></g>
);

const KIEU: Record<string, (c: NguCanh) => PhanToc> = {
  // 1. mái chéo tỉa nhọn, phồng đỉnh
  quyMaiCheo: ({fx, toc}) => {
    const X = toaDo(fx);
    return {
      sauMat: <Sau f={toc} rx={108} ry={102} />,
      truoc: (
        <>
          <Th f={toc} d={`M ${X(-106, 0.2)} 26 Q ${X(-130, 0.3)} -92 ${X(-48)} -122 Q ${X(28)} -146 ${X(84, 0.6)} -112 Q ${X(120, 0.3)} -84 ${X(108, 0.2)} 14 L ${X(94, 0.4)} -8 L ${X(90, 0.6)} -50 Q ${X(74)} -62 ${X(60)} -74 Q ${X(44, 1)} -40 ${X(2, 1)} -44 L ${X(16, 1)} -60 Q ${X(-18, 1)} -44 ${X(-58, 1)} -40 L ${X(-42, 1)} -58 Q ${X(-70)} -44 ${X(-90)} -26 Q ${X(-88, 0.5)} 0 ${X(-92, 0.4)} 12 Z`} />
          <path d={`M ${X(60)} -74 Q ${X(52, 1)} -104 ${X(20)} -122 M ${X(34)} -68 Q ${X(12, 1)} -96 ${X(-24)} -106`} {...net} />
          <Bong d={`M ${X(-68, 0.7)} -90 Q ${X(-40, 0.7)} -114 ${X(0, 0.7)} -120`} />
        </>
      ),
    };
  },
  // 2. rẽ ngôi giữa, hai mái cong buông hai bên
  quyHaiMai: ({fx, toc}) => {
    const X = toaDo(fx);
    return {
      sauMat: <Sau f={toc} rx={110} ry={103} />,
      truoc: (
        <>
          {[-1, 1].map((b) => <Th key={b} f={toc} d={`M ${X(0, 1)} -86 Q ${X(b * 20)} -136 ${X(b * 76, 0.6)} -112 Q ${X(b * 122, 0.3)} -80 ${X(b * 110, 0.2)} 24 Q ${X(b * 102, 0.3)} 8 ${X(b * 90, 0.5)} 4 Q ${X(b * 96, 0.6)} -22 ${X(b * 72)} -36 Q ${X(b * 80, 0.8)} -16 ${X(b * 72, 0.8)} -4 Q ${X(b * 58, 1)} -56 ${X(b * 24, 1)} -64 Q ${X(b * 6, 1)} -70 ${X(0, 1)} -86 Z`} />)}
          <Bong d={`M ${X(-70, 0.7)} -94 Q ${X(-46, 0.7)} -112 ${X(-18, 0.7)} -112`} />
        </>
      ),
    };
  },
  // 3. tóc ngắn gọn, một chỏm vểnh trên đỉnh
  quyChomVenh: ({fx, toc}) => {
    const X = toaDo(fx);
    return {
      sauMat: <Sau f={toc} rx={108} ry={102} />,
      truoc: (
        <>
          <Lon f={toc} d={`M ${X(0)} -108 Q ${X(-8)} -168 ${X(46)} -156`} w={11} />
          <Th f={toc} d={`M ${X(-106, 0.2)} -6 Q ${X(-112, 0.3)} -104 ${X(-4, 0.6)} -118 Q ${X(104, 0.3)} -108 ${X(106, 0.2)} -6 L ${X(94, 0.4)} -40 L ${X(70)} -44 L ${X(58, 1)} -62 L ${X(34, 1)} -44 L ${X(18, 1)} -64 L ${X(-14, 1)} -42 L ${X(-20, 1)} -66 L ${X(-56, 1)} -46 L ${X(-62)} -62 L ${X(-94, 0.4)} -36 Z`} />
          <Bong d={`M ${X(-56, 0.7)} -96 Q ${X(-14, 0.7)} -110 ${X(30, 0.7)} -100`} />
        </>
      ),
    };
  },
  // 4. buộc củ nhỏ trên đỉnh, hai lọn mái rơi
  quyBuocCu: ({fx, toc}) => {
    const X = toaDo(fx);
    return {
      sauMat: <Sau f={toc} rx={106} ry={100} />,
      truoc: (
        <>
          <Th f={toc} d={`M ${X(-6)} -112 Q ${X(-34)} -160 ${X(8)} -162 Q ${X(52)} -160 ${X(30)} -112 Z`} />
          <Th f={toc} d={`M ${X(-103, 0.2)} -8 Q ${X(-108, 0.3)} -106 ${X(4, 0.6)} -116 Q ${X(108, 0.3)} -106 ${X(103, 0.2)} -8 L ${X(94, 0.3)} -46 Q ${X(52)} -76 ${X(10, 1)} -74 Q ${X(-52)} -74 ${X(-94, 0.3)} -46 Z`} />
          <rect x={Number(X(-10))} y={-122} width={46} height={14} rx={6} fill="#c63a30" stroke={VIEN} strokeWidth={4} />
          <Th f={toc} w={4} d={`M ${X(-20, 1)} -76 Q ${X(-66, 1)} -70 ${X(-82)} -14 Q ${X(-64, 1)} -50 ${X(-40, 1)} -60 Z`} />
          <Th f={toc} w={4} d={`M ${X(30, 1)} -76 Q ${X(68)} -70 ${X(90)} -30 Q ${X(66)} -54 ${X(46, 1)} -62 Z`} />
        </>
      ),
    };
  },
  // 5. tỉa tầng, đuôi tóc vểnh hai bên gáy
  quyTiaTang: ({fx, toc}) => {
    const X = toaDo(fx);
    return {
      sauMat: <Th f={toc} d={`M -104 -30 Q -112 20 -140 56 L -108 50 Q -112 76 -130 98 Q -84 96 -64 70 L 64 70 Q 84 96 130 98 Q 112 76 108 50 L 140 56 Q 112 20 104 -30 Q 70 -110 0 -112 Q -70 -110 -104 -30 Z`} />,
      truoc: (
        <>
          <Th f={toc} d={`M ${X(-108, 0.2)} 34 Q ${X(-122, 0.3)} -96 ${X(-8, 0.6)} -124 Q ${X(116, 0.3)} -108 ${X(108, 0.2)} 34 L ${X(92, 0.4)} -2 L ${X(84)} -46 L ${X(68)} -26 Q ${X(52, 1)} -56 ${X(26, 1)} -68 Q ${X(30, 1)} -44 ${X(16, 1)} -34 Q ${X(-2, 1)} -58 ${X(-28, 1)} -64 Q ${X(-34, 1)} -38 ${X(-54, 1)} -30 Q ${X(-56)} -48 ${X(-70)} -52 L ${X(-84, 0.6)} -16 L ${X(-94, 0.4)} -36 Z`} />
          <Bong d={`M ${X(-62, 0.7)} -92 Q ${X(-24, 0.7)} -112 ${X(22, 0.7)} -110`} />
        </>
      ),
    };
  },
};
Object.assign(KIEU_TOC, KIEU);
export const TOC_QUY_THU = Object.keys(KIEU) as KieuToc[];
