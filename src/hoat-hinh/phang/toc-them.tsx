// 24 kiểu tóc thêm (lô 1, 2026-12-11). Cùng hệ tọa độ đầu với toc.tsx: tâm mặt ở gốc, đỉnh mặt y = -94, a(k) = fx * k.
// Quy ước đường chân tóc phía trước: điểm càng gần giữa mặt thì k càng gần 1 (dời theo mặt nhiều hơn), điểm sát rìa đầu k nhỏ.
import type {KieuToc} from './vai';
import {Bong, Dam, Sau, Th, VIEN, type NguCanh, type PhanToc} from './toc-co-so';

type F = (c: NguCanh) => PhanToc;
const mk = (fx: number) => (k: number) => fx * k;

// Nửa trên của mũ tóc: từ rìa trái (y0) lên đỉnh rồi xuống rìa phải. Phần dưới (đường chân tóc) do từng kiểu nối thêm.
const nap = (a: (k: number) => number, y0 = -14, dinh = -118) =>
  `M ${-106 + a(0.2)} ${y0} Q ${-108 + a(0.3)} ${dinh + 14} ${a(0.6)} ${dinh} Q ${108 + a(0.3)} ${dinh + 14} ${106 + a(0.2)} ${y0}`;
const NET = {fill: 'none', stroke: VIEN, strokeWidth: 3, strokeLinecap: 'round', opacity: 0.45} as const;

// Vòng răng cưa quanh một elip: dùng cho tóc rối, tóc dựng
const rang = (cx: number, cy: number, rx: number, ry: number, n: number, bien: number, lech = 0) => {
  const ds: string[] = [];
  for (let k = 0; k < n * 2; k++) {
    const t = (k / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const dai = k % 2 ? 1 : 1 + bien * (0.55 + 0.45 * Math.sin(k * 2.3 + lech));
    ds.push(`${k ? 'L' : 'M'} ${(cx + Math.cos(t) * rx * dai).toFixed(1)} ${(cy + Math.sin(t) * ry * dai).toFixed(1)}`);
  }
  return ds.join(' ') + ' Z';
};

export const TOC_THEM: Partial<Record<KieuToc, F>> = {
  // Dài thẳng xõa: rèm tóc sau lưng, hai lọn phủ trước vai, rẽ ngôi giữa
  daiThang: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauThan: <path d="M -104 -30 Q -122 70 -112 160 Q -108 215 -96 244 L 96 244 Q 108 215 112 160 Q 122 70 104 -30 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      sauMat: <Sau f={toc} rx={110} ry={104} />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 10, -120)} L ${112 + a(0.3)} 120 Q ${106 + a(0.4)} 190 ${94 + a(0.4)} 204 Q ${80 + a(0.4)} 160 ${84 + a(0.5)} 96 Q ${86 + a(0.6)} 30 ${76 + a(0.6)} -6 Q ${50 + a(0.8)} -48 ${a(1)} -62 Q ${-50 + a(0.8)} -48 ${-76 + a(0.6)} -6 Q ${-86 + a(0.6)} 30 ${-84 + a(0.5)} 96 Q ${-80 + a(0.4)} 160 ${-94 + a(0.4)} 204 Q ${-106 + a(0.4)} 190 ${-112 + a(0.3)} 120 Z`} />
          <path d={`M ${a(1)} -62 L ${a(0.7)} -116`} {...NET} />
          <Bong d={`M ${-60 + a(0.7)} -98 Q ${-20 + a(0.7)} -114 ${24 + a(0.7)} -106`} />
        </>
      ),
    };
  },
  // Dài buộc thấp: tóc vuốt ra sau, một túm buộc ở gáy buông qua vai trái
  daiBuocThap: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauMat: (
        <>
          <path d="M -58 30 Q -120 50 -110 122 Q -106 172 -98 210 Q -62 200 -70 150 Q -78 92 -48 60 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-92} y={52} width={30} height={14} rx={5} fill="#8a6a3a" stroke={VIEN} strokeWidth={4} transform="rotate(-26 -77 59)" />
          <Sau f={toc} rx={108} ry={102} />
        </>
      ),
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 0, -118)} L ${100 + a(0.3)} -22 Q ${74 + a(0.7)} -58 ${a(0.9)} -66 Q ${-74 + a(0.7)} -58 ${-100 + a(0.3)} -22 Z`} />
          <Bong d={`M ${-56 + a(0.7)} -96 Q ${-16 + a(0.7)} -110 ${28 + a(0.7)} -102`} />
        </>
      ),
    };
  },
  // Xõa phủ mặt (cho ma): tóc buông xuống che cả mắt mũi, chỉ hở một khe giữa và cằm
  phuMat: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauThan: <path d="M -104 -30 Q -126 60 -118 150 Q -112 230 -92 276 L 92 276 Q 112 230 118 150 Q 126 60 104 -30 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      sauMat: <Sau f={toc} rx={110} ry={104} />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 10, -122)} L ${114 + a(0.3)} 90 Q ${108 + a(0.4)} 160 ${96 + a(0.4)} 176 L ${90 + a(0.5)} 96 L ${74 + a(0.7)} 112 L ${64 + a(0.8)} 58 L ${46 + a(0.9)} 92 L ${30 + a(1)} 40 L ${12 + a(1)} 62 L ${6 + a(1)} 30 L ${a(1)} 24 L ${-6 + a(1)} 30 L ${-14 + a(1)} 64 L ${-30 + a(1)} 40 L ${-46 + a(0.9)} 96 L ${-62 + a(0.8)} 56 L ${-74 + a(0.7)} 114 L ${-90 + a(0.5)} 96 L ${-96 + a(0.4)} 176 Q ${-108 + a(0.4)} 160 ${-114 + a(0.3)} 90 Z`} />
          <path d={`M ${a(1)} 24 L ${a(1)} -112 M ${-44 + a(0.9)} -20 Q ${-50 + a(0.9)} 30 ${-52 + a(0.9)} 70 M ${48 + a(0.9)} -20 Q ${56 + a(0.9)} 30 ${52 + a(0.9)} 70 M ${-80 + a(0.7)} -10 Q ${-86 + a(0.7)} 40 ${-84 + a(0.6)} 100 M ${80 + a(0.7)} -10 Q ${88 + a(0.7)} 40 ${84 + a(0.6)} 100`} {...NET} />
        </>
      ),
    };
  },
  // Rối bù: tóc nữ dài rối, xõa quá vai, mép lởm chởm, vài lọn bay
  roiBu: ({fx, toc}) => {
    const a = mk(fx);
    const diem = (ps: [number, number, number][]) => ps.map(([x, y, k]) => `${(x + a(k)).toFixed(1)} ${y}`).join(' L ');
    const sauThan = 'M -104 -30 L -124 20 L -112 60 L -130 110 L -116 150 L -134 196 L -112 224 L -118 262 L -96 244 L -84 282 L -66 250 L -50 276 L -36 244 L -14 270 L 6 240 L 26 272 L 44 244 L 62 278 L 80 246 L 98 270 L 112 226 L 132 200 L 116 156 L 134 110 L 114 62 L 128 20 L 104 -30 Z';
    const ngoai: [number, number, number][] = [[-112, 134, 0.2], [-124, 96, 0.2], [-110, 58, 0.2], [-120, 18, 0.2], [-110, -22, 0.2], [-102, -60, 0.3], [-86, -110, 0.4], [-62, -98, 0.5], [-46, -136, 0.6], [-22, -108, 0.7], [0, -144, 0.8], [24, -108, 0.8], [48, -134, 0.7], [64, -98, 0.6], [88, -112, 0.4], [102, -60, 0.3], [112, -22, 0.2], [120, 18, 0.2], [108, 58, 0.2], [124, 96, 0.2], [114, 134, 0.2]];
    const trong: [number, number, number][] = [[96, 100, 0.3], [90, 50, 0.4], [84, 0, 0.5], [66, -30, 0.8], [56, -62, 0.9], [36, -34, 1], [20, -68, 1], [4, -36, 1], [-14, -70, 1], [-30, -34, 1], [-48, -64, 0.9], [-62, -30, 0.8], [-84, 0, 0.5], [-90, 50, 0.4], [-96, 100, 0.3]];
    const la = (d: string) => (
      <>
        <path d={d} fill="none" stroke={VIEN} strokeWidth={8} strokeLinecap="round" />
        <path d={d} fill="none" stroke={toc} strokeWidth={4} strokeLinecap="round" />
      </>
    );
    return {
      sauThan: <path d={sauThan} fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      sauMat: <path d={rang(0, -14, 116, 110, 11, 0.12, 0.4)} fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      truoc: (
        <>
          <Th f={toc} d={`M ${diem(ngoai)} L ${diem(trong)} Z`} />
          {la(`M ${-108 + a(0.2)} -44 Q ${-142 + a(0.2)} -62 ${-136 + a(0.2)} -104`)}
          {la(`M ${110 + a(0.2)} -26 Q ${148 + a(0.2)} -34 ${142 + a(0.2)} -80`)}
          {la(`M ${34 + a(0.8)} -134 Q ${52 + a(0.8)} -170 ${82 + a(0.6)} -164`)}
          <path d={`M ${-70 + a(0.6)} 40 Q ${-80 + a(0.5)} 90 ${-72 + a(0.4)} 122 M ${72 + a(0.6)} 40 Q ${82 + a(0.5)} 90 ${74 + a(0.4)} 122 M ${-30 + a(0.9)} -96 Q ${-10 + a(1)} -80 ${-4 + a(1)} -50`} {...NET} />
        </>
      ),
    };
  },
  // Xoăn dài: lọn xoăn phồng quanh đầu, rủ xuống quá vai
  xoanDai: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauThan: <Dam f={toc} ds={[[-104, 70, 30], [-112, 120, 28], [-104, 170, 28], [-90, 214, 26], [104, 70, 30], [112, 120, 28], [104, 170, 28], [90, 214, 26], [-70, 130, 40], [70, 130, 40], [0, 150, 50]]} />,
      sauMat: <Dam f={toc} ds={[[-96, -56, 28], [-108, -8, 28], [-108, 40, 26], [-72, -92, 30], [-30, -108, 30], [14, -112, 30], [58, -100, 30], [96, -62, 28], [108, -8, 28], [108, 40, 26], [0, -50, 72]]} />,
      truoc: (
        <>
          <Dam f={toc} ds={[[-74 + a(0.6), -68, 27], [-38 + a(0.8), -86, 27], [a(0.9), -90, 28], [38 + a(0.8), -86, 27], [74 + a(0.6), -68, 27], [-98 + a(0.3), -34, 21], [98 + a(0.3), -34, 21]]} />
          <Dam f={toc} ds={[[-100 + a(0.3), 6, 22], [-102 + a(0.3), 50, 22], [-98 + a(0.3), 94, 22], [-92 + a(0.3), 134, 20], [100 + a(0.3), 6, 22], [102 + a(0.3), 50, 22], [98 + a(0.3), 94, 22], [92 + a(0.3), 134, 20]]} />
        </>
      ),
    };
  },
  // Tết vòng đầu: bím tết vắt thành vòng trên đỉnh đầu như vương miện
  tetVong: ({fx, toc}) => {
    const a = mk(fx);
    const mat = Array.from({length: 9}, (_, k) => {
      const g = (Math.PI * (186 - k * 22.5)) / 180;
      return [92 * Math.cos(g) + a(0.6), -22 - 84 * Math.sin(g), 17] as [number, number, number];
    });
    return {
      sauMat: <Sau f={toc} rx={108} ry={102} />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, -14, -116)} L ${98 + a(0.3)} -40 Q ${60 + a(0.8)} -58 ${a(1)} -56 Q ${-60 + a(0.8)} -58 ${-98 + a(0.3)} -40 Z`} />
          <Dam f={toc} ds={mat} />
          {mat.map(([x, y], k) => <path key={k} d={`M ${x - 7} ${y - 6} L ${x + 7} ${y + 6}`} stroke={VIEN} strokeWidth={3} opacity={0.4} strokeLinecap="round" />)}
        </>
      ),
    };
  },
  // Búi củ tỏi: tóc chải căng, búi nhỏ nhọn ở đỉnh đầu
  buiCuToi: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauMat: (
        <>
          <path d={`M ${-26 + a(0.5)} -112 Q ${-44 + a(0.5)} -144 ${a(0.5)} -170 Q ${44 + a(0.5)} -144 ${26 + a(0.5)} -112 Z`} fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
          <Sau f={toc} rx={106} ry={101} />
        </>
      ),
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, -6, -116)} L ${98 + a(0.3)} -30 Q ${70 + a(0.7)} -68 ${a(0.9)} -72 Q ${-70 + a(0.7)} -68 ${-98 + a(0.3)} -30 Z`} />
          <path d={`M ${-30 + a(0.5)} -122 Q ${a(0.5)} -112 ${30 + a(0.5)} -122`} {...NET} />
          <Bong d={`M ${-56 + a(0.7)} -94 Q ${-16 + a(0.7)} -108 ${28 + a(0.7)} -100`} />
        </>
      ),
    };
  },
  // Vấn tóc: tóc rẽ ngôi ôm sát đầu, quanh đỉnh là vành tóc cuộn dày (chuỗi cuộn tròn nối nhau) như phụ nữ Bắc xưa
  vanDau: ({fx, toc}) => {
    const a = mk(fx);
    const cx = a(0.5), cy = -26, rx = 96, ry = 96;
    const cuon = Array.from({length: 15}, (_, k) => {
      const t = Math.PI * (1.02 + (k / 14) * 0.96);
      return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), 17] as [number, number, number];
    });
    return {
      sauMat: <Sau f={toc} rx={110} ry={104} />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 8, -116)} L ${100 + a(0.3)} -34 Q ${70 + a(0.8)} -56 ${a(1)} -54 Q ${-70 + a(0.8)} -56 ${-100 + a(0.3)} -34 Z`} />
          <path d={`M ${a(1)} -54 L ${a(0.9)} -84`} {...NET} />
          <Dam f={toc} ds={cuon} />
          {cuon.map(([x, y], k) => {
            const t = Math.PI * (1.02 + (k / 14) * 0.96);
            const dx = -Math.sin(t) * 7, dy = Math.cos(t) * 7;
            return <path key={k} d={`M ${(x - dx - Math.cos(t) * 8).toFixed(1)} ${(y - dy - Math.sin(t) * 8).toFixed(1)} Q ${(x + Math.cos(t) * 2).toFixed(1)} ${(y + Math.sin(t) * 2).toFixed(1)} ${(x + dx + Math.cos(t) * 8).toFixed(1)} ${(y + dy + Math.sin(t) * 8).toFixed(1)}`} {...NET} opacity={0.5} />;
          })}
          <Bong d={`M ${-54 + a(0.7)} -128 Q ${-18 + a(0.7)} -142 ${24 + a(0.7)} -134`} />
        </>
      ),
    };
  },
  // Ngắn rẽ ngôi lệch: một bên dày, đường rẽ rõ
  ngoiLech: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauMat: <Sau f={toc} rx={108} ry={102} />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, -14, -118)} L ${100 + a(0.3)} -36 Q ${74 + a(0.6)} -56 ${30 + a(0.9)} -62 Q ${-10 + a(1)} -60 ${-34 + a(1)} -72 Q ${-62 + a(0.8)} -50 ${-100 + a(0.4)} -30 Z`} />
          <path d={`M ${-34 + a(1)} -72 Q ${-38 + a(1)} -98 ${-30 + a(0.9)} -116`} fill="none" stroke={VIEN} strokeWidth={3.5} strokeLinecap="round" />
          <path d={`M ${-20 + a(1)} -80 Q ${20 + a(1)} -96 ${70 + a(0.7)} -78`} {...NET} />
          <Bong d={`M ${-6 + a(0.7)} -108 Q ${34 + a(0.7)} -104 ${66 + a(0.6)} -90`} />
        </>
      ),
    };
  },
  // Mái dài che mắt: mái buông qua lông mày, mép lởm chởm
  maiDaiChe: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauMat: <path d="M -110 0 Q -118 -104 0 -112 Q 118 -104 110 0 L 104 66 Q 96 84 80 84 L -80 84 Q -96 84 -104 66 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 0, -120)} L ${108 + a(0.3)} 62 L ${92 + a(0.4)} 56 L ${88 + a(0.5)} 0 L ${72 + a(0.8)} -2 L ${58 + a(0.9)} 12 L ${42 + a(1)} -6 L ${24 + a(1)} 10 L ${8 + a(1)} -8 L ${-12 + a(1)} 8 L ${-30 + a(1)} -6 L ${-48 + a(1)} 12 L ${-64 + a(0.9)} -4 L ${-80 + a(0.7)} 6 L ${-90 + a(0.5)} 0 L ${-92 + a(0.4)} 56 L ${-108 + a(0.3)} 62 Z`} />
          <Bong d={`M ${-60 + a(0.7)} -96 Q ${-20 + a(0.7)} -112 ${26 + a(0.7)} -104`} />
        </>
      ),
    };
  },
  // Đầu đinh: tóc cắt sát, hơi mờ, thấy da đầu bên dưới
  dauDinh: ({fx, toc}) => {
    const a = mk(fx);
    return {
      truoc: (
        <>
          <path d={`M ${-100 + a(0.2)} -26 Q ${-104 + a(0.3)} -104 ${a(0.6)} -110 Q ${104 + a(0.3)} -104 ${100 + a(0.2)} -26 L ${94 + a(0.3)} -50 Q ${a(0.8)} -68 ${-94 + a(0.4)} -50 Z`} fill={toc} opacity={0.62} stroke={VIEN} strokeWidth={2.5} strokeLinejoin="round" />
          {[[-70, -78], [-40, -92], [-8, -98], [26, -94], [58, -84], [80, -64], [-86, -58], [-52, -72], [14, -78], [46, -68], [-22, -78], [70, -52], [-76, -44]].map(([x, y], k) => (
            <circle key={k} cx={x + a(0.7)} cy={y} r={2} fill={VIEN} opacity={0.4} />
          ))}
        </>
      ),
    };
  },
  // Đầu trọc: không tóc, chỉ có một mảng bóng trên đỉnh
  troc: ({fx}) => ({
    truoc: <ellipse cx={-34 + fx * 0.6} cy={-78} rx={24} ry={9} fill="#fff" opacity={0.2} transform={`rotate(-14 ${-34 + fx * 0.6} -78)`} />,
  }),
  // Dài nam (thầy pháp): tóc xõa đến vai, rẽ giữa, đuôi tóc nhọn xơ
  daiNam: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauThan: <path d="M -104 -20 Q -122 40 -114 100 L -100 150 L -84 126 L -60 160 L -40 130 L 0 150 L 40 130 L 60 160 L 84 126 L 100 150 L 114 100 Q 122 40 104 -20 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      sauMat: <Sau f={toc} rx={110} ry={104} />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 6, -120)} L ${112 + a(0.3)} 70 L ${104 + a(0.4)} 130 L ${92 + a(0.5)} 90 L ${86 + a(0.6)} 40 Q ${84 + a(0.7)} 0 ${74 + a(0.8)} -10 Q ${50 + a(0.9)} -48 ${a(1)} -64 Q ${-50 + a(0.9)} -48 ${-74 + a(0.8)} -10 Q ${-84 + a(0.7)} 0 ${-86 + a(0.6)} 40 L ${-92 + a(0.5)} 90 L ${-104 + a(0.4)} 130 L ${-112 + a(0.3)} 70 Z`} />
          <path d={`M ${a(1)} -64 L ${a(0.7)} -118 M ${-96 + a(0.4)} 30 L ${-98 + a(0.4)} 96 M ${96 + a(0.4)} 30 L ${98 + a(0.4)} 96`} {...NET} />
        </>
      ),
    };
  },
  // Bạc thưa: vài sợi chải ngang qua đỉnh đầu và hai chùm bên tai
  bacThua: ({fx, toc}) => {
    const a = mk(fx);
    return {
      truoc: (
        <g fill="none" stroke={toc} strokeWidth={4} strokeLinecap="round">
          {[0, 1, 2, 3, 4, 5, 6].map((k) => (
            <path key={k} d={`M ${-70 + a(0.7)} ${-62 - k * 6} Q ${-10 + a(0.9)} ${-112 - k * 3} ${72 + a(0.7)} ${-58 - k * 6}`} opacity={0.9 - k * 0.07} />
          ))}
          {[-1, 1].map((b) => (
            <path key={b} d={`M ${b * 98 + a(0.2)} -26 q ${b * 14} -4 ${b * 10} 28 M ${b * 100 + a(0.2)} -10 q ${b * 16} 6 ${b * 12} 36 M ${b * 96 + a(0.2)} -40 q ${b * 14} -10 ${b * 12} 12`} strokeWidth={6} />
          ))}
        </g>
      ),
    };
  },
  // Dựng mục: phần trước dựng lên thành các mũi nhọn (hợp màu vàng nhuộm)
  dungMuc: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauMat: <Sau f={toc} rx={106} ry={100} />,
      truoc: (
        <>
          <Th f={toc} d={`M ${-104 + a(0.2)} -16 Q ${-112 + a(0.3)} -78 ${-92 + a(0.4)} -100 L ${-84 + a(0.5)} -146 L ${-56 + a(0.6)} -112 L ${-40 + a(0.7)} -158 L ${-14 + a(0.8)} -118 L ${6 + a(0.8)} -164 L ${28 + a(0.8)} -118 L ${52 + a(0.7)} -154 L ${64 + a(0.6)} -108 L ${90 + a(0.5)} -138 L ${94 + a(0.4)} -98 Q ${112 + a(0.3)} -78 ${104 + a(0.2)} -16 L ${96 + a(0.3)} -40 L ${80 + a(0.6)} -56 L ${60 + a(0.9)} -46 L ${40 + a(1)} -66 L ${18 + a(1)} -48 L ${-4 + a(1)} -68 L ${-26 + a(1)} -48 L ${-50 + a(1)} -64 L ${-72 + a(0.8)} -50 L ${-96 + a(0.4)} -38 Z`} />
          <Bong d={`M ${-50 + a(0.7)} -98 Q ${-10 + a(0.7)} -110 ${32 + a(0.7)} -98`} />
        </>
      ),
    };
  },
  // Hai búi trẻ con: hai búi tròn hai bên đỉnh đầu
  haiBuiTre: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauMat: (
        <>
          <circle cx={-76 + a(0.5)} cy={-106} r={30} fill={toc} stroke={VIEN} strokeWidth={5} />
          <circle cx={76 + a(0.5)} cy={-106} r={30} fill={toc} stroke={VIEN} strokeWidth={5} />
          <Sau f={toc} rx={108} ry={102} />
        </>
      ),
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 0, -118)} L ${100 + a(0.3)} -22 Q ${72 + a(0.7)} -56 ${a(0.9)} -62 Q ${-72 + a(0.7)} -56 ${-100 + a(0.3)} -22 Z`} />
          <path d={`M ${a(0.9)} -62 L ${a(0.7)} -116`} {...NET} />
          <rect x={-100 + a(0.5)} y={-100} width={24} height={9} rx={4} fill="#d9667f" stroke={VIEN} strokeWidth={3} transform={`rotate(-24 ${-88 + a(0.5)} -95)`} />
          <rect x={76 + a(0.5)} y={-100} width={24} height={9} rx={4} fill="#d9667f" stroke={VIEN} strokeWidth={3} transform={`rotate(24 ${88 + a(0.5)} -95)`} />
        </>
      ),
    };
  },
  // Cụp vào trong: tóc ngang cằm, đuôi uốn cụp vào hai bên cằm, mái ngang
  cupVao: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauMat: <path d="M -110 0 Q -118 -104 0 -112 Q 118 -104 110 0 L 104 62 Q 96 94 70 96 L -70 96 Q -96 94 -104 62 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 6, -118)} L ${108 + a(0.3)} 56 Q ${104 + a(0.4)} 92 ${72 + a(0.5)} 100 Q ${58 + a(0.5)} 100 ${58 + a(0.5)} 90 Q ${86 + a(0.5)} 84 ${84 + a(0.5)} 40 L ${82 + a(0.6)} -2 L ${88 + a(0.6)} -48 Q ${40 + a(1)} -40 ${a(1)} -46 Q ${-40 + a(1)} -40 ${-88 + a(0.6)} -48 L ${-82 + a(0.6)} -2 L ${-84 + a(0.5)} 40 Q ${-86 + a(0.5)} 84 ${-58 + a(0.5)} 90 Q ${-58 + a(0.5)} 100 ${-72 + a(0.5)} 100 Q ${-104 + a(0.4)} 92 ${-108 + a(0.3)} 56 Z`} />
          <Bong d={`M ${-60 + a(0.7)} -96 Q ${-20 + a(0.7)} -112 ${24 + a(0.7)} -104`} />
        </>
      ),
    };
  },
  // Đuôi gà cao: tóc vuốt lên buộc cao sau đỉnh đầu, đuôi vểnh rồi rũ xuống
  duoiGaCao: ({fx, toc, duoi}) => {
    const a = mk(fx);
    const px = (v: number) => v - fx * 0.6;
    return {
      sauThan: (
        <g transform={`rotate(${duoi * 0.8} ${px(40)} -100)`}>
          <path d={`M ${px(34)} -112 Q ${px(114)} -190 ${px(156)} -100 Q ${px(176)} -22 ${px(126)} 70 Q ${px(134)} 0 ${px(104)} -46 Q ${px(84)} -84 ${px(34)} -92 Z`} fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
          <rect x={px(22)} y={-116} width={26} height={22} rx={6} fill="#b3262b" stroke={VIEN} strokeWidth={4} transform={`rotate(-20 ${px(35)} -105)`} />
        </g>
      ),
      sauMat: <Sau f={toc} rx={106} ry={100} />,
      truoc: (
        <>
          <Th f={toc} d={`M ${-106 + a(0.2)} -14 Q ${-110 + a(0.3)} -108 ${a(0.6)} -120 Q ${110 + a(0.3)} -108 ${106 + a(0.2)} -14 L ${100 + a(0.3)} -40 Q ${64 + a(0.6)} -76 ${a(0.8)} -80 Q ${-64 + a(0.6)} -76 ${-100 + a(0.3)} -40 Z`} />
          <Bong d={`M ${-56 + a(0.7)} -100 Q ${-14 + a(0.7)} -114 ${30 + a(0.7)} -106`} />
        </>
      ),
    };
  },
  // Uốn sóng thập niên 90: tóc dài ngang vai, phồng, gợn sóng lớn hai bên
  uonSong: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauThan: <path d="M -106 -20 Q -132 30 -112 70 Q -134 110 -108 150 Q -96 176 -70 168 L 70 168 Q 96 176 108 150 Q 134 110 112 70 Q 132 30 106 -20 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      sauMat: <Sau f={toc} rx={116} ry={106} />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 6, -124)} Q ${136 + a(0.3)} 30 ${114 + a(0.3)} 66 Q ${132 + a(0.3)} 104 ${106 + a(0.3)} 140 Q ${90 + a(0.4)} 120 ${88 + a(0.5)} 96 Q ${98 + a(0.5)} 56 ${80 + a(0.6)} 10 Q ${60 + a(0.8)} -44 ${a(1)} -58 Q ${-60 + a(0.8)} -44 ${-80 + a(0.6)} 10 Q ${-98 + a(0.5)} 56 ${-88 + a(0.5)} 96 Q ${-90 + a(0.4)} 120 ${-106 + a(0.3)} 140 Q ${-132 + a(0.3)} 104 ${-114 + a(0.3)} 66 Q ${-136 + a(0.3)} 30 ${-106 + a(0.2)} 6 Z`} />
          <path d={`M ${a(1)} -58 L ${a(0.7)} -118 M ${-100 + a(0.4)} 40 Q ${-110 + a(0.4)} 66 ${-96 + a(0.4)} 90 M ${100 + a(0.4)} 40 Q ${110 + a(0.4)} 66 ${96 + a(0.4)} 90`} {...NET} />
          <Bong d={`M ${-64 + a(0.7)} -100 Q ${-24 + a(0.7)} -118 ${26 + a(0.7)} -108`} />
        </>
      ),
    };
  },
  // Ngắn xù: đầu tóc bông tròn như đám mây to
  xuTron: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauMat: <Dam f={toc} ds={[[-100, -50, 34], [-114, 4, 32], [-104, 54, 26], [-66, -98, 36], [-18, -116, 38], [34, -112, 38], [78, -88, 34], [104, -40, 34], [114, 10, 30], [104, 54, 26], [0, -54, 84]]} />,
      truoc: <Dam f={toc} ds={[[-80 + a(0.6), -72, 30], [-42 + a(0.8), -92, 30], [a(0.9), -98, 31], [42 + a(0.8), -92, 30], [80 + a(0.6), -72, 30], [-104 + a(0.3), -34, 22], [104 + a(0.3), -34, 22]]} />,
    };
  },
  // Ướt hai bên: tóc ướt rủ hai bên mặt xuống ngực, đuôi nhọn nhỏ giọt
  uotHaiBen: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauThan: <path d="M -104 -30 Q -126 60 -118 150 Q -112 232 -92 280 L 92 280 Q 112 232 118 150 Q 126 60 104 -30 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      sauMat: <Sau f={toc} rx={110} ry={104} />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 10, -120)} L ${114 + a(0.3)} 110 Q ${106 + a(0.4)} 170 ${74 + a(0.5)} 218 Q ${60 + a(0.5)} 170 ${62 + a(0.5)} 110 Q ${74 + a(0.6)} 50 ${78 + a(0.6)} 4 Q ${50 + a(0.8)} -44 ${a(1)} -58 Q ${-50 + a(0.8)} -44 ${-78 + a(0.6)} 4 Q ${-74 + a(0.6)} 50 ${-62 + a(0.5)} 110 Q ${-60 + a(0.5)} 170 ${-74 + a(0.5)} 218 Q ${-106 + a(0.4)} 170 ${-114 + a(0.3)} 110 Z`} />
          <path d={`M ${a(1)} -58 L ${a(0.7)} -118`} {...NET} />
          <path d={`M ${82 + a(0.5)} 20 Q ${88 + a(0.5)} 100 ${78 + a(0.5)} 170 M ${-82 + a(0.5)} 20 Q ${-88 + a(0.5)} 100 ${-78 + a(0.5)} 170`} fill="none" stroke="#7fa0c0" strokeWidth={4} strokeLinecap="round" opacity={0.35} />
          <Bong d={`M ${-60 + a(0.7)} -98 Q ${-20 + a(0.7)} -114 ${24 + a(0.7)} -106`} />
        </>
      ),
    };
  },
  // Chẻ ngôi giữa nam: hai mảng tóc buông chéo ra hai bên trán, che nửa trán
  chiaGiuaNam: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauMat: <Sau f={toc} rx={110} ry={104} />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 20, -120)} L ${108 + a(0.3)} 40 Q ${96 + a(0.4)} 36 ${90 + a(0.5)} 18 Q ${86 + a(0.6)} -18 ${60 + a(0.8)} -34 Q ${30 + a(1)} -52 ${a(1)} -70 Q ${-30 + a(1)} -52 ${-60 + a(0.8)} -34 Q ${-86 + a(0.6)} -18 ${-90 + a(0.5)} 18 Q ${-96 + a(0.4)} 36 ${-108 + a(0.3)} 40 Z`} />
          <path d={`M ${a(1)} -70 Q ${a(0.9)} -96 ${a(0.7)} -118 M ${-46 + a(0.9)} -60 Q ${-70 + a(0.7)} -42 ${-84 + a(0.5)} -12 M ${46 + a(0.9)} -60 Q ${70 + a(0.7)} -42 ${84 + a(0.5)} -12`} {...NET} />
          <Bong d={`M ${-60 + a(0.7)} -98 Q ${-20 + a(0.7)} -114 ${24 + a(0.7)} -106`} />
        </>
      ),
    };
  },
  // Mohican nhẹ: một dải tóc dựng giữa đỉnh đầu, hai bên cạo mờ
  mohican: ({fx, toc}) => {
    const a = mk(fx);
    return {
      truoc: (
        <>
          <path d={`M ${-92 + fx * 0.3} -34 Q ${-90 + fx * 0.3} -88 ${fx * 0.6} -92 Q ${92 + fx * 0.3} -88 ${92 + fx * 0.3} -34 Q ${50 + fx * 0.6} -66 ${fx * 0.6} -68 Q ${-50 + fx * 0.6} -66 ${-92 + fx * 0.3} -34 Z`} fill={toc} opacity={0.2} />
          <Th f={toc} d={`M ${-30 + a(0.8)} -66 Q ${-36 + a(0.7)} -108 ${-26 + a(0.7)} -146 L ${-12 + a(0.7)} -126 L ${a(0.7)} -156 L ${14 + a(0.7)} -126 L ${28 + a(0.7)} -148 Q ${38 + a(0.7)} -108 ${30 + a(0.8)} -66 Q ${a(1)} -56 ${-30 + a(0.8)} -66 Z`} />
        </>
      ),
    };
  },
  // Học sinh nữ kẹp: tóc thẳng ngang vai, mái vén sang một bên bằng cái kẹp
  hocSinhKep: ({fx, toc}) => {
    const a = mk(fx);
    return {
      sauMat: <path d="M -110 0 Q -118 -104 0 -112 Q 118 -104 110 0 L 104 74 Q 98 96 78 98 L -78 98 Q -98 96 -104 74 Z" fill={toc} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />,
      truoc: (
        <>
          <Th f={toc} d={`${nap(a, 4, -118)} L ${106 + a(0.3)} 70 Q ${100 + a(0.4)} 94 ${88 + a(0.4)} 96 Q ${84 + a(0.5)} 40 ${80 + a(0.6)} 0 L ${86 + a(0.6)} -40 Q ${40 + a(0.9)} -44 ${-8 + a(1)} -60 Q ${-40 + a(1)} -48 ${-62 + a(0.9)} -30 Q ${-82 + a(0.7)} -24 ${-80 + a(0.6)} 0 Q ${-84 + a(0.5)} 40 ${-88 + a(0.4)} 96 Q ${-100 + a(0.4)} 94 ${-106 + a(0.3)} 70 Z`} />
          <path d={`M ${-8 + a(1)} -60 Q ${-4 + a(1)} -92 ${4 + a(0.9)} -116`} fill="none" stroke={VIEN} strokeWidth={3} strokeLinecap="round" />
          <g transform={`translate(${-68 + a(0.8)} -34) rotate(-28)`}>
            <rect x={-20} y={-6} width={40} height={12} rx={5} fill="#e85d75" stroke={VIEN} strokeWidth={3.5} />
            <circle cx={-10} cy={0} r={2.2} fill="#fff" opacity={0.8} />
            <circle cx={10} cy={0} r={2.2} fill="#fff" opacity={0.8} />
          </g>
          <Bong d={`M ${-56 + a(0.7)} -98 Q ${-16 + a(0.7)} -112 ${28 + a(0.7)} -104`} />
        </>
      ),
    };
  },
};
