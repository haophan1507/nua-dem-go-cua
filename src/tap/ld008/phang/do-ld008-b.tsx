// Đồ và khung cận cảnh của ld008 chương 2–5. Khung cận vẽ thẳng trên 1920 x 1080 (bọc <Svg>); đồ đặt trong cảnh có gốc giữa đáy.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {AO_BA, AO_BO, AO_NGAN, Bat, DA_BA, DA_NGAN, DiaComChay, E, MatGach, P, R, Svg, V, rd, tienDo} from './do-ld008';
import {Ai} from './gon';

export const DA_BO = '#e0ab82', AO_ME = '#a58bad', DA_ME = '#f0c9a4';
const GO = '#8a5a34', GO_TOI = '#5b3a22', GO_SANG = '#b98a56', NUOC = '#7fa6bd';
// Bàn tay tròn cận như TayTronCan của kho, nhưng tay áo dài hết khung nên không lộ đầu tay áo. xoay 0: cánh tay từ dưới lên; dương thì vào từ bên trái, âm thì từ bên phải
export const TayTronCan: React.FC<{x: number; y: number; s?: number; xoay?: number; da?: string; mauTay?: string; seed?: string; run?: [number, number][]}> = ({x, y, s = 1, xoay = 0, da = DA_NGAN, mauTay = AO_NGAN, seed = 'tt', run}) => {
  const f = useCurrentFrame(), r = run?.some(([a, b]) => f >= a && f <= b), jx = r ? (rd(`${seed}-x-${f}`) - 0.5) * 7 : 0, jy = r ? (rd(`${seed}-y-${f}`) - 0.5) * 7 : 0;
  return (
    <Svg><g transform={`translate(${x + jx * s} ${y + jy * s}) rotate(${xoay + Math.sin(f / 20) * 1.2}) scale(${s})`}>
      <rect x={-135} y={90} width={270} height={1900} rx={60} fill={mauTay} stroke={V} strokeWidth={10} /><rect x={-95} y={140} width={40} height={1800} rx={20} fill="#fff" opacity={0.06} />
      <circle r={144} fill={da} stroke={V} strokeWidth={10} /><ellipse cx={-50} cy={-55} rx={34} ry={22} fill="#fff" opacity={0.12} />
    </g></Svg>
  );
};
export const Chu: React.FC<{x: number; y: number; co: number; mau?: string; xoay?: number; o?: number; children: React.ReactNode; tay?: boolean; bong?: string}> = ({x, y, co, mau = '#f6e7c4', xoay = 0, o = 1, children, tay = true, bong}) => (
  <text x={x} y={y} textAnchor="middle" fontSize={co} fontFamily={tay ? chuTay : '"Helvetica Neue", Helvetica, Arial, sans-serif'} fontWeight={tay ? 700 : 800} fill={mau} opacity={o} transform={`rotate(${xoay} ${x} ${y})`} style={bong ? {filter: `drop-shadow(0 0 10px ${bong})`} : undefined}>{children}</text>
);
export const Nen: React.FC<{f: string}> = ({f}) => <rect x={-300} y={-300} width={2520} height={1680} fill={f} />;

// ---------------------------------------------------------------- nhìn từ trong hốc ra: Ngần cúi soi đèn pin
export const TrongHoc: React.FC = () => {
  const f = useCurrentFrame(), lx = 960 + 330 * Math.sin(f / 13) + 60 * Math.sin(f / 3.1), ly = 800 + 90 * Math.sin(f / 9 + 1);
  const mieng = 'M 330 900 V 420 Q 960 -60 1590 420 V 900 Z';
  return (
    <>
      <Svg>
        <defs><clipPath id="th-m"><path d={mieng} /></clipPath><radialGradient id="th-d"><stop offset="0" stopColor="#ffe6a8" stopOpacity={0.85} /><stop offset="1" stopColor="#ffe6a8" stopOpacity={0} /></radialGradient></defs>
        <Nen f="#0b090e" />
        <g clipPath="url(#th-m)"><rect width={1920} height={1080} fill="#232c40" /><rect y={760} width={1920} height={300} fill="#2f3340" />
          {Array.from({length: 60}, (_, i) => <path key={i} d={`M ${rd(`thx${i}`) * 1920} ${((rd(`thy${i}`) * 1000 + f * 34) % 1000) - 60} l -8 54`} stroke="#8fa3b8" strokeWidth={4} opacity={0.5} />)}</g>
      </Svg>
      <div style={{position: 'absolute', inset: 0, clipPath: `path('${mieng}')`}}><Ai vai="ld008-ngan" x={960} y={1060} s={1.9} tu="xom" bieu="lo" nhinY={0.3} tayP={64} run /></div>
      <Svg>
        <path d={mieng} fill="none" stroke={V} strokeWidth={16} /><path d="M -300 1380 V 880 Q 960 830 2220 880 V 1380 Z" fill="#3a3029" stroke={V} strokeWidth={8} />
        <g stroke="#c9cdd4" strokeWidth={3} fill="none" opacity={0.6}><path d="M 350 410 L 640 620 M 350 410 L 470 700 M 350 410 L 760 480 M 420 520 Q 470 500 500 440 M 400 610 Q 520 590 610 460 M 560 560 Q 640 520 660 460" /></g>
        {[[420, 960, 360, 6, 0], [640, 1010, 260, -8, 1], [1360, 970, 330, -5, 0], [1540, 1020, 240, 9, 1]].map(([x, y, w, r, k], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><R x={-w / 2} y={-28} w={w} h={56} f={k ? '#6b4a30' : '#7d583a'} r={6} n={7} /></g>)}
        <circle cx={1180} cy={690} r={60} fill="#ffe6a8" opacity={0.7} /><path d={`M 1180 690 L ${lx - 210} ${ly + 160} L ${lx + 210} ${ly + 160} Z`} fill="#ffe6a8" opacity={0.22} /><circle cx={lx} cy={ly + 160} r={300} fill="url(#th-d)" />
      </Svg>
    </>
  );
};

// Đĩa cơm cháy ỉu nước mưa, hai bát vẫn úp
const BatUp: React.FC = () => <g><P d="M -120 40 Q -110 -60 -46 -84 H 46 Q 110 -60 120 40 Z" f="#dfe5e6" n={8} /><E x={0} y={40} a={121} b={34} f="#c9d0d0" n={8} /><E x={0} y={-84} a={48} b={13} f="#f2f4f1" n={7} /><path d="M -104 6 Q 0 44 104 6" stroke="#5b7fa6" strokeWidth={7} fill="none" /></g>;
export const MamUot: React.FC = () => { const f = useCurrentFrame(); return <Svg><MatGach f="#4a3a3a" /><E x={960} y={600} a={840} b={430} f="#8d9196" n={9} /><E x={960} y={580} a={840} b={430} f="#a9aeb2" n={9} /><g transform="translate(640 560) scale(1.5)"><DiaComChay hanh={0.5} /><ellipse cx={0} cy={10} rx={170} ry={104} fill="#8fb0c4" opacity={0.35} /></g><g transform="translate(1170 640) scale(1.35)"><BatUp /></g><g transform="translate(1440 480) scale(1.35)"><BatUp /></g>
  {[0, 1, 2, 3, 4].map((i) => { const t = ((f + i * 11) % 34) / 34; return <ellipse key={i} cx={420 + rd(`mu${i}`) * 1000} cy={430 + rd(`muy${i}`) * 330} rx={60 * t} ry={24 * t} fill="none" stroke="#dbe8f0" strokeWidth={6} opacity={1 - t} />; })}</Svg>; };

// ---------------------------------------------------------------- nửa quả trứng có vết răng, thiếu một chiếc. can: chỉ đúng chỗ thiếu
export const NuaTrung: React.FC<{thieu?: boolean}> = ({thieu}) => {
  const f = useCurrentFrame(), p = thieu ? tienDo(f, 14, 30) : 0;
  // mép cắn: bốn vết răng tròn, giữa vết thứ hai và thứ tư là một mấu lòng trắng còn nguyên
  return (
    <Svg>
      <MatGach f="#5a4038" />
      <E x={960} y={640} a={720} b={400} f="#b7b1a2" n={10} /><E x={960} y={610} a={720} b={400} f="#e6e0d0" n={10} /><E x={960} y={612} a={560} b={290} f="#d6cfbd" n={5} />
      <P d="M 560 640 Q 540 360 820 300 Q 900 286 950 300 Q 968 392 1056 380 Q 1084 376 1092 352 L 1104 330 L 1150 342 L 1152 392 Q 1180 452 1246 430 Q 1268 540 1330 560 Q 1360 800 1010 850 Q 640 860 560 640 Z" f="#fbf6ea" n={11} />
      <P d="M 830 400 Q 900 360 966 372 Q 1010 430 1080 420 L 1140 416 Q 1170 480 1226 486 Q 1236 560 1270 590 Q 1250 700 1080 720 Q 860 730 800 600 Q 780 470 830 400 Z" f="#f2b53a" n={6} />
      {Array.from({length: 26}, (_, i) => <circle key={i} cx={870 + rd(`nt${i}`) * 330} cy={430 + rd(`nty${i}`) * 240} r={5 + rd(`ntr${i}`) * 9} fill={i % 2 ? '#d99a24' : '#ffd36e'} />)}
      {[[700, 900], [1340, 860], [1420, 760], [600, 850]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={24} ry={15} fill="#f2b53a" stroke={V} strokeWidth={6} />)}
      <path d="M 610 600 Q 610 440 760 380" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" />
      {thieu ? <g opacity={p}><ellipse cx={1122} cy={366} rx={84} ry={76} fill="none" stroke="#d8362a" strokeWidth={11} strokeDasharray={480} strokeDashoffset={480 * (1 - p)} /></g> : null}
    </Svg>
  );
};

// ---------------------------------------------------------------- MẶT SAU BÀI VỊ: giấy đỏ dán gồ lên. bong: khung bắt đầu bóc; chu: khung hiện từng dòng khắc
export const MatSauViCan: React.FC<{cham?: boolean; bong?: number; chu?: number[]; sang?: boolean; nam?: boolean}> = ({cham, bong, chu, sang, nam}) => {
  const f = useCurrentFrame(), b = bong === undefined ? (chu ? 1 : 0) : tienDo(f, bong, bong + 46), cx = 860 + 200 * tienDo(f, 6, 60);
  const DONG: [string, number, number][] = [['Đỗ Thị Lụa', 380, 116], ['người làng Hạ', 560, 72], ['mẹ đẻ cháu Bền', 720, 78]];
  return (
    <>
      <Svg>
        {sang ? <><Nen f="#b98a6e" /><path d="M -300 -300 H 900 L 300 1380 H -300 Z" fill="#fff0c0" opacity={0.25} /></> : null}
        <P d="M 560 1010 V 220 Q 960 0 1360 220 V 1010 Z" f={GO_SANG} n={12} /><path d="M 560 1010 V 220 Q 620 176 650 170 V 1010 Z" fill="#000" opacity={0.13} />
        {[720, 850, 1110, 1240].map((x, i) => <path key={x} d={`M ${x} ${150 + i * 10} Q ${x + 22} 560 ${x - 8} 990`} stroke="#8a5f36" strokeWidth={5} fill="none" opacity={0.5} />)}
        {b > 0 ? <rect x={640} y={240} width={640} height={640} fill="#c99a63" opacity={0.7} /> : null}
        {DONG.map(([t, y, co], i) => { const p = chu ? tienDo(f, chu[i], chu[i] + 16) : b > 0.5 ? 0.25 : 0; return <g key={t}><Chu x={962} y={y + 4} co={co} mau="#e8c391" o={p}>{t}</Chu><Chu x={960} y={y} co={co} mau="#4a2614" o={p}>{t}</Chu></g>; })}
        {b < 1 ? (
          <g transform={`translate(${b * 420} ${b * 640}) rotate(${b * 24} 1280 880)`} opacity={b > 0.8 ? (1 - b) * 5 : 1}>
            <P d="M 636 236 L 1284 230 L 1290 884 L 640 890 Z" f="#b3262b" n={8} />
            {[330, 470, 520, 660, 760].map((y, i) => <g key={y}><path d={`M ${710 + (i % 2) * 40} ${y} q 60 -16 120 0 t 120 0 t 120 0 t ${80 + (i % 3) * 30} -4`} stroke="#7d1518" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.75} /><path d={`M ${710 + (i % 2) * 40} ${y - 9} q 60 -16 120 0 t 120 0 t 120 0 t ${80 + (i % 3) * 30} -4`} stroke="#dc5a58" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
            {sang ? <P d="M 636 236 L 800 234 Q 760 330 640 360 Z" f="#e9c9b8" n={7} /> : null}
          </g>
        ) : null}
      </Svg>
      {cham ? <TayTronCan x={cx} y={840} s={0.95} xoay={20} da={DA_NGAN} mauTay={AO_NGAN} seed="ms-cham" /> : null}
      {nam ? <><TayTronCan x={1190} y={760} s={1.0} xoay={64} da={DA_NGAN} mauTay={AO_NGAN} seed="ms-ngan" /><TayTronCan x={1390 - 60 * tienDo(f, 2, 12)} y={880} s={1.02} xoay={-64} da={DA_BA} mauTay={AO_BA} seed="ms-ba" run={[[10, 400]]} /></> : null}
    </>
  );
};

// ---------------------------------------------------------------- VẾT CHÂN ƯỚT nhìn từ trên
export const Chan: React.FC<{trai?: boolean; mau?: string; to?: number}> = ({trai, mau = '#3a2a2a', to = 1}) => (
  <g transform={`scale(${trai ? -to : to} ${to})`} fill={mau}><path d="M -21 6 Q -30 -26 -4 -32 Q 26 -32 25 -6 Q 24 14 17 30 Q 20 58 4 64 Q -16 64 -15 42 Q -14 24 -21 6 Z" />
    {[[-19, -45, 10], [-3, -53, 8], [10, -53, 7], [21, -47, 6.4], [29, -38, 5.6]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 1.25} />)}</g>
);
type Buoc = [number, number, number]; // x, y, góc
const CHAN_UOT = '#4b3634';
export const DayChan: React.FC<{ds: Buoc[]; tu?: number; nhip?: number; to?: number; mau?: string; kho?: number; o?: number}> = ({ds, tu = 0, nhip = 8, to = 1, mau = CHAN_UOT, kho, o = 0.85}) => {
  const f = useCurrentFrame();
  return <>{ds.map(([x, y, g], i) => { const p = tienDo(f, tu + i * nhip, tu + i * nhip + 6) * (kho === undefined ? 1 : 1 - tienDo(f, kho + i * 7, kho + i * 7 + 30)); return p > 0 ? <g key={i} transform={`translate(${x} ${y}) rotate(${g})`} opacity={p * o}><g transform={`translate(${i % 2 ? 34 * to : -34 * to} 0)`}><Chan trai={i % 2 === 0} mau={mau} to={to} /><ellipse cx={-6} cy={-6} rx={5 * to} ry={12 * to} fill="#cfe0ea" opacity={0.6} /></g></g> : null; })}</>;
};
// kieu 'vao': từ bậc thềm lên, đọng vũng chỗ bày mâm, tới ngưỡng cửa thì hết. xong: đã hiện đủ. phan: chỉ chạy tới bước thứ mấy
const VAO: Buoc[] = [[640, 1100, 6], [660, 980, 8], [690, 860, 14], [760, 750, 28], [870, 660, 44], [980, 590, 40], [1060, 500, 20], [1080, 390, 4], [1084, 280, 0]];
export const NenHien: React.FC<{cua?: boolean; toi?: number}> = ({cua = true, toi = 0}) => (
  <g><MatGach f="#a57f70" />{cua ? <><rect x={-300} y={-300} width={2520} height={400} fill="#3a2a22" /><R x={-320} y={84} w={2560} h={94} f="#8a5a34" n={10} /><path d="M -300 118 H 2220" stroke="#5b3a22" strokeWidth={6} opacity={0.6} /></> : null}{toi ? <Nen f={`rgba(14,18,34,${toi})`} /> : null}</g>
);
export const VetChanHien: React.FC<{tu?: number; so?: number; xong?: boolean; soi?: boolean; lau?: boolean}> = ({tu = 0, so = 9, xong, soi, lau}) => {
  const f = useCurrentFrame(), t = xong ? -200 : tu, v = tienDo(f, t + 40, t + 80), L = lau ? tienDo(f, 6, 70) : 0, tx = 700 + 380 * L, ty = 900 - 560 * L + 40 * Math.sin(f / 4);
  return (
    <>
      <Svg><NenHien toi={0.12} />
        {so > 4 ? <P d="M 780 700 Q 800 600 940 580 Q 1080 580 1070 660 Q 1060 740 920 752 Q 800 760 780 700 Z" f={CHAN_UOT} n={0} o={0.42 * v * (1 - L)} /> : null}
        <g opacity={lau ? 1 - 0.9 * L : 1}><DayChan ds={VAO.slice(0, so)} tu={t} nhip={8} to={1.05} /></g>
        {soi ? <circle cx={1080 + 260 * Math.sin(f / 22)} cy={300 + 60 * Math.sin(f / 15)} r={250} fill="#ffe6a8" opacity={0.26} /> : null}
        {lau ? <g transform={`translate(${tx} ${ty}) scale(2.3)`}><P d="M -120 -40 Q -60 -90 40 -76 Q 130 -60 116 10 Q 100 76 -10 70 Q -130 60 -120 -40 Z" f="#d8d2c2" n={8} /><P d="M -70 -30 Q 0 10 70 -20 M -60 30 Q 0 40 60 24" n={5} v="#8f8878" /></g> : null}
      </Svg>
      {lau ? <TayTronCan x={tx + 30} y={ty + 40} s={0.95} xoay={-24} da={DA_NGAN} mauTay={AO_NGAN} seed="lau" /> : null}
    </>
  );
};
// bàn tay Ngần xòe cạnh vết chân để so cỡ
export const SoChan: React.FC = () => <><Svg><NenHien cua={false} toi={0.12} /><g transform="translate(760 560) scale(3.6)" opacity={0.85}><Chan mau={CHAN_UOT} /><ellipse cx={-6} cy={-6} rx={4} ry={10} fill="#cfe0ea" opacity={0.6} /></g></Svg><TayTronCan x={1240 - 60 * tienDo(useCurrentFrame(), 0, 20)} y={620} s={1.35} xoay={0} da={DA_NGAN} mauTay={AO_NGAN} seed="so-chan" /></>;
// ba vòng quanh bộ phản, rồi về phía cửa buồng
export const VetChanPhan: React.FC<{vong?: boolean; buong?: boolean}> = ({vong, buong}) => {
  const ds: Buoc[] = Array.from({length: 48}, (_, i) => { const a = -Math.PI * 0.9 + (i / 16) * Math.PI * 2, k = 1 + Math.floor(i / 16) * 0.17; return [820 + Math.cos(a) * 520 * k, 560 + Math.sin(a) * 310 * k, (Math.atan2(Math.cos(a) * 310, -Math.sin(a) * 520) * 180) / Math.PI + 90] as Buoc; });
  const f = useCurrentFrame();
  return (
    <Svg>
      <Nen f="#8d7350" />{Array.from({length: 40}, (_, i) => <ellipse key={i} cx={rd(`vp${i}`) * 1920} cy={rd(`vpy${i}`) * 1080} rx={40} ry={6} fill="#6f5a3e" opacity={0.4} />)}
      <DayChan ds={ds} tu={vong ? 0 : -900} nhip={2.6} to={0.8} mau="#3f3226" />
      <rect x={452} y={362} width={760} height={420} fill="rgba(0,0,0,0.3)" /><R x={440} y={340} w={760} h={420} f="#9a6a3e" n={9} />{[1, 2, 3, 4].map((i) => <path key={i} d={`M 446 ${340 + i * 84} H 1194`} stroke={GO_TOI} strokeWidth={5} />)}
      <R x={480} y={390} w={120} h={320} f="#d9ccaa" r={30} n={7} />
      <R x={1760} y={300} w={260} h={520} f="#33241c" n={10} /><rect x={1772} y={320} width={240} height={480} fill="#d9a55a" opacity={0.35} />
      {buong ? <g>{[0, 1, 2, 3, 4].map((i) => { const p = tienDo(f, 4 + i * 7, 12 + i * 7); return <circle key={i} cx={1370 + i * 84} cy={560} r={24} fill="none" stroke="#ffd27a" strokeWidth={8} strokeDasharray="14 10" opacity={p} />; })}<Chu x={1540} y={490} co={76} tay={false} o={tienDo(f, 30, 42)} bong="#000">5 bước</Chu></g> : null}
    </Svg>
  );
};

// ---------------------------------------------------------------- hai bàn chân bố dưới chân phản, vệt nước; chau: đã ngâm chậu nước gừng
export const ChanBo: React.FC<{chau?: boolean; xoa?: boolean}> = ({chau, xoa}) => {
  const f = useCurrentFrame(), d = xoa ? 16 * Math.sin(f / 4) : 0;
  const Ban: React.FC<{lat?: boolean}> = ({lat}) => <g transform={lat ? 'scale(-1 1)' : undefined}><P d="M -74 -420 H 74 L 66 -90 Q 120 -40 128 40 Q 130 96 60 100 H -40 Q -94 96 -90 30 Q -86 -40 -66 -90 Z" f={DA_BO} n={11} />{[[-58, 78, 24], [-14, 92, 19], [26, 94, 18], [64, 88, 17], [100, 74, 15]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={DA_BO} stroke={V} strokeWidth={9} />)}<path d="M -84 -10 l 26 8 M -88 16 l 22 4 M 102 -10 l -20 6" stroke="#8f5f3c" strokeWidth={6} strokeLinecap="round" /><path d="M -82 -430 H 82 V -300 Q 0 -280 -82 -300 Z" fill="#5d4a3a" stroke={V} strokeWidth={10} /></g>;
  return (
    <Svg>
      <Nen f="#8a7350" /><rect x={-300} y={-300} width={2520} height={520} fill="#4a3a2c" /><R x={-300} y={90} w={2520} h={90} f="#a8764a" n={9} /><R x={250} y={180} w={90} h={480} f={GO_TOI} n={9} /><R x={1580} y={180} w={90} h={480} f={GO_TOI} n={9} />
      {chau ? null : <P d="M 640 850 Q 700 770 960 780 Q 1260 770 1300 850 Q 1250 920 960 920 Q 660 920 640 850 Z" f="#5d6a6a" n={0} o={0.6} />}
      {chau ? <E x={960} y={760} a={470} b={120} f="#d7a95a" n={11} /> : null}
      <g transform={`translate(${840 - d} ${chau ? 740 : 740})`}><Ban /></g><g transform={`translate(${1080 + d} ${chau ? 740 : 740})`}><Ban lat /></g>
      {chau ? <><path d="M 500 772 Q 960 940 1420 772 L 1420 760 Q 1240 830 960 836 Q 680 830 500 760 Z" fill="#d7a95a" opacity={0.92} /><P d="M 480 760 Q 500 1000 640 1060 H 1280 Q 1420 1000 1440 760 Q 1300 890 960 894 Q 620 890 480 760 Z" f="#8fa3ad" n={12} /><path d="M 560 880 Q 960 1000 1360 880" stroke="#c7d5da" strokeWidth={9} fill="none" opacity={0.7} />
        {[-300, -120, 90, 280].map((x, i) => <path key={x} d={`M ${960 + x} ${700 - ((f * 2 + i * 50) % 200)} q 50 -70 0 -140 q -44 -60 8 -120`} stroke="#fff" strokeWidth={18} opacity={0.26} fill="none" strokeLinecap="round" />)}</> : null}
    </Svg>
  );
};

// ---------------------------------------------------------------- khe cửa ban đêm: bóng tàu lá trên tường, một bóng nhỏ chạy ngang
export const BongTuong: React.FC<{chay?: number}> = ({chay}) => {
  const f = useCurrentFrame(), q = Math.sin(f / 24) * 5, t = chay === undefined ? -1 : (f - chay) / 22;
  return (
    <Svg>
      <Nen f="#232536" /><rect x={-300} y={900} width={2520} height={500} fill="#191a27" />
      <path d="M 520 120 H 1400 V 900 H 520 Z" fill="#4d5a78" /><path d="M 960 120 V 900 M 520 480 H 1400" stroke="#232536" strokeWidth={22} />
      <g fill="#1c1e2d" transform={`rotate(${q} 1300 960)`}><path d="M 1290 980 Q 1240 620 980 420 Q 780 280 560 300 Q 700 380 820 520 Q 700 440 600 460 Q 860 560 1020 740 Q 1180 860 1240 990 Z" /><path d="M 1300 980 Q 1320 560 1460 330 Q 1500 420 1470 560 Q 1540 500 1560 440 Q 1540 720 1360 980 Z" /></g>
      {t > 0 && t < 1.2 ? <g transform={`translate(${380 + 1200 * t} ${900 + 12 * Math.sin(f * 1.1)})`} fill="#0c0d16"><circle cx={0} cy={-330} r={92} /><path d="M -64 -246 H 64 L 84 -90 H -84 Z" /><path d={`M -40 -100 L ${-60 - 50 * Math.sin(f * 0.8)} 0 M 40 -100 L ${50 + 50 * Math.sin(f * 0.8)} 0`} stroke="#0c0d16" strokeWidth={36} strokeLinecap="round" /></g> : null}
    </Svg>
  );
};
// Chăn kéo lên tận cằm, hai tay nắm mép chăn (phủ lên khung nằm nhìn từ trên)
export const KeoChan: React.FC = () => { const f = useCurrentFrame(), y = 170 * (1 - tienDo(f, 2, 24)); return <div style={{position: 'absolute', inset: 0, transform: `translateY(${y}px)`}}><Svg><path d="M -60 640 Q 480 590 960 630 T 1980 620 V 1300 H -60 Z" fill="#6b7c8c" stroke={V} strokeWidth={9} /><path d="M 300 730 Q 360 940 320 1180 M 1380 730 Q 1440 950 1390 1180" stroke="#000" strokeWidth={7} opacity={0.16} fill="none" />{[770, 1150].map((x) => <circle key={x} cx={x} cy={640} r={40} fill={DA_NGAN} stroke={V} strokeWidth={9} />)}</Svg></div>; };

// ---------------------------------------------------------------- khăn đỏ vắt trên dây phơi; gói xôi rơi (đồ đặt trong cảnh)
export const DayPhoi: React.FC<{rong?: number}> = ({rong = 620}) => { const f = useCurrentFrame(), q = 5 * Math.sin(f / 20); return <g><path d={`M ${-rong / 2} -10 Q 0 24 ${rong / 2} -10`} stroke={V} strokeWidth={4} fill="none" /><P d={`M -56 4 L 56 4 L ${62 + q} 118 Q ${30 + q} 104 ${q} 122 Q ${-34 + q} 106 ${-60 + q} 120 Z`} f="#b3262b" n={5} /><path d={`M -24 10 L ${-22 + q} 100 M 20 10 L ${24 + q} 104`} stroke="#7d1518" strokeWidth={4} opacity={0.7} /></g>; };
export const GoiXoi: React.FC<{roi?: number}> = ({roi}) => { const f = useCurrentFrame(), t = roi === undefined ? 1 : Math.min(1, Math.max(0, (f - roi) / 9)); return <g transform={`translate(0 ${-210 * (1 - t * t)}) rotate(${40 * t})`}><P d="M -46 0 Q -52 -40 -20 -50 L 0 -66 L 20 -50 Q 52 -40 46 0 Q 0 14 -46 0 Z" f="#5f8a45" n={5} />{t >= 1 ? <><ellipse cx={58} cy={2} rx={26} ry={10} fill="#e0552c" stroke={V} strokeWidth={4} /><circle cx={86} cy={-2} r={6} fill="#e0552c" /></> : null}<path d="M -30 -36 L 34 -8 M 28 -40 L -34 -6" stroke="#2f4a22" strokeWidth={4} /></g>; };
export const GiaBao: React.FC = () => { const f = useCurrentFrame(), x = 34 * Math.sin(f / 7); return <g><P d="M -150 0 L -120 -110 M 150 0 L 120 -110 M -150 -30 H 150" n={18} /><P d="M -150 0 L -120 -110 M 150 0 L 120 -110 M -150 -30 H 150" n={10} v={GO_TOI} /><R x={-190} y={-136} w={380} h={28} f="#c99a5c" n={5} /><g transform={`translate(${x} -136)`}><P d="M -50 0 V -26 H 30 L 50 0 Z" f={GO} n={5} /><P d="M -20 -26 L -30 -50 H -10 L 0 -26 Z" f="#a9adb4" n={4} /></g>{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${70 + i * 30} -2 q 12 -20 24 -4 q 4 12 -10 8`} stroke="#e3b878" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>; };

// ---------------------------------------------------------------- bàn tay bà run, xâu kim không nổi; đôi đũa trên lòng bàn tay
export const XauKim: React.FC = () => { const f = useCurrentFrame(), r = 13 * Math.sin(f * 1.3) + 7 * Math.sin(f * 0.7); return (
  <><Svg><Nen f="#6f4f3a" /></Svg>
    <Svg><g><path d="M 1130 620 L 1010 330" stroke={V} strokeWidth={18} strokeLinecap="round" /><path d="M 1130 620 L 1010 330" stroke="#dfe3e6" strokeWidth={9} strokeLinecap="round" /><ellipse cx={1016} cy={346} rx={5} ry={18} fill={V} transform="rotate(-22 1016 346)" /></g>
      <path d={`M ${760 + r} ${620 + r * 0.6} Q ${860 + r} ${420 + r} ${968 + r * 1.6} ${352 + r}`} stroke="#b3262b" strokeWidth={8} fill="none" strokeLinecap="round" /></Svg>
    <TayTronCan x={1170} y={700} s={1.0} xoay={-30} da={DA_BA} mauTay={AO_BA} seed="kim-p" run={[[0, 400]]} /><TayTronCan x={730 + r} y={700 + r * 0.6} s={1.0} xoay={30} da={DA_BA} mauTay={AO_BA} seed="kim-t" run={[[0, 400]]} /></>); };
export const DuaTrenTay: React.FC<{lan?: boolean; me?: boolean}> = ({lan, me}) => { const f = useCurrentFrame(), d = lan ? 26 * Math.sin(f / 9) : 0; return (
  <><Svg><Nen f="#5f4632" /></Svg><TayTronCan x={960} y={720} s={1.7} xoay={0} da={me ? DA_ME : DA_NGAN} mauTay={me ? AO_ME : AO_NGAN} seed="dua-tay" />
    <Svg><g transform={`translate(960 ${560 + d}) rotate(-8)`}>{[-22, 22].map((y) => <g key={y}><rect x={-330} y={y - 15} width={660} height={30} rx={8} fill="#f7ecd0" stroke={V} strokeWidth={8} /><path d={`M -300 ${y - 5} H 300`} stroke="#fff" strokeWidth={6} /></g>)}</g></Svg></>); };

// ---------------------------------------------------------------- sổ ký nhận: chấm bút lan. kieu 'cham' chấm đen; 'nguech' Ngần ký một chữ nguệch ngoạc
export const SoKy: React.FC<{kieu?: 'cham' | 'nguech' | 'trong'}> = ({kieu = 'trong'}) => {
  const f = useCurrentFrame(), p = tienDo(f, 6, 80), n = tienDo(f, 6, 26), ngan = kieu === 'nguech';
  return (
    <>
      <Svg><Nen f="#7a5a3a" /><g transform="rotate(-3 960 540)"><R x={330} y={110} w={1260} h={1100} f="#efe3c2" n={11} /><path d="M 960 110 V 1210" stroke="#c9b98e" strokeWidth={9} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M 390 ${290 + i * 120} H 910 M 1010 ${290 + i * 120} H 1540`} stroke="#b8a67c" strokeWidth={5} />)}
        <Chu x={640} y={230} co={66} mau="#3a2a1c">Gỗ xoan, 12 tấm</Chu><Chu x={1270} y={230} co={66} mau="#3a2a1c">Người nhận ký tên</Chu><Chu x={640} y={390} co={54} mau="#6a5236">trả lại 2 tấm mọt</Chu>
        {kieu === 'cham' ? <><circle cx={1200} cy={640} r={8 + 30 * p} fill="#241c1a" /><circle cx={1200} cy={640} r={8 + 62 * p} fill="#241c1a" opacity={0.18} /></> : null}
        {ngan ? <path d="M 1120 660 q 40 -110 70 -20 q 20 70 60 -40 q 30 -60 40 20 q 10 60 70 -30 q 40 -40 60 14" stroke="#241c1a" strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray={620} strokeDashoffset={620 * (1 - n)} /> : null}</g>
        {(() => { const x = ngan ? 1120 + 300 * n : 1200, y = 640; return <g transform={`translate(${x} ${y}) rotate(34)`}><P d="M 0 0 L -16 -50 H 16 Z" f="#e6cf9a" n={6} /><path d="M 0 0 L -6 -20 H 6 Z" fill="#241c1a" /><R x={-16} y={-330} w={32} h={282} f="#c0452f" n={7} /></g>; })()}</Svg>
      <TayTronCan x={(ngan ? 1120 + 300 * n : 1200) + 150} y={500} s={0.95} xoay={-40} da={ngan ? DA_NGAN : DA_BO} mauTay={ngan ? AO_NGAN : AO_BO} seed="ky" run={ngan ? undefined : [[30, 400]]} />
    </>
  );
};

// ---------------------------------------------------------------- cái tên trôi đi: con cá tuột khỏi tay
export const CaTuot: React.FC = () => {
  const f = useCurrentFrame(), t = tienDo(f, 34, 74), u = Math.sin(f / 4) * 6;
  return (
    <>
      <Svg><Nen f="#2f5568" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M ${((rd(`ct${i}`) * 2300 + f * 3) % 2300) - 200} ${rd(`cty${i}`) * 1080} q 60 -16 120 0 t 120 0`} stroke="#8fb6c6" strokeWidth={6} fill="none" opacity={0.4} strokeLinecap="round" />)}</Svg>
      <TayTronCan x={720} y={800} s={1.25} xoay={26} da={DA_NGAN} mauTay={AO_NGAN} seed="ca-t" /><TayTronCan x={1200} y={800} s={1.25} xoay={-26} da={DA_NGAN} mauTay={AO_NGAN} seed="ca-p" />
      <Svg><g transform={`translate(${960 + 1200 * t} ${600 - 260 * Math.sin(t * 2.6) + u}) rotate(${-24 * t + u})`}><P d="M -250 0 Q -150 -112 60 -104 Q 210 -90 270 0 Q 210 90 60 104 Q -150 112 -250 0 Z" f="#c3d2d8" n={11} /><P d="M -236 0 L -370 -96 Q -336 0 -370 96 Z" f="#9fb4bd" n={11} /><circle cx={196} cy={-26} r={15} fill={V} /><path d="M 130 -76 Q 96 0 130 76" stroke={V} strokeWidth={8} fill="none" /><Chu x={-40} y={30} co={84} mau="#2a3d47" o={1 - 0.8 * t}>…Hòa…</Chu></g>
        {t > 0.1 ? Array.from({length: 9}, (_, i) => <circle key={i} cx={960 + 300 * t + rd(`gt${i}`) * 500 - 160} cy={560 - 200 * t * rd(`gty${i}`) + 340 * t * t} r={9 + 9 * rd(`gtr${i}`)} fill="#cfe6f0" stroke={V} strokeWidth={5} opacity={1 - t} />) : null}</Svg>
    </>
  );
};
// Mảnh giấy ghi tên. nhoe: vừa ra khỏi hiên thì chữ trong đầu nhòe đi
export const ManhGiay: React.FC<{gap?: boolean; ten?: boolean; tay?: 'ngan' | 'chat' | 'bo'; viet?: boolean}> = ({gap, ten = true, tay, viet}) => {
  const f = useCurrentFrame(), v = viet ? tienDo(f, 4, 44) : 1, g = gap ? tienDo(f, 20, 44) : 0;
  const [da, ao] = tay === 'chat' ? ['#a9714c', '#5f6f62'] : tay === 'bo' ? [DA_BO, AO_BO] : [DA_NGAN, AO_NGAN];
  return (
    <><Svg><Nen f={tay === 'chat' ? '#6d6a50' : '#6f4f3a'} /><g transform={`translate(960 520) rotate(-4) scale(${1 - 0.5 * g} ${1 - 0.5 * g})`}><P d="M -520 -270 L 510 -286 L 524 270 L -508 284 Z" f="#f3ecd6" n={11} /><path d="M 0 -280 V 276 M -512 0 H 516" stroke="#cbbf9e" strokeWidth={6} strokeDasharray="22 12" />
      {ten ? <g style={{clipPath: v < 1 ? `inset(0 ${100 - v * 100}% 0 0)` : undefined}} opacity={1 - g}><Chu x={0} y={40} co={150} mau="#1d1613">Trần Văn Hòa</Chu></g> : null}</g></Svg>
      {tay ? <TayTronCan x={viet ? 640 + 700 * v : 1400} y={860} s={1.1} xoay={-24} da={da} mauTay={ao} seed="mg" /> : null}</>
  );
};
// Giấy tờ của bố: ảnh, dấu còn nguyên, riêng chỗ tên nhòe nước. ro: chữ đã hiện lại
export const GiayTo: React.FC<{ro?: boolean}> = ({ro}) => {
  const f = useCurrentFrame(), p = ro ? tienDo(f, 6, 40) : 0;
  return (
    <>
      <Svg><Nen f={ro ? '#a8745c' : '#5b3f2c'} /><g transform="rotate(5 1300 560)"><R x={1010} y={230} w={760} h={700} f="#e3d9bd" n={10} /></g><g transform="rotate(-3 900 540)"><R x={330} y={180} w={1080} h={720} f="#efe9d8" n={12} /><Chu x={880} y={280} co={62} mau="#8f2a22" tay={false}>GIẤY TỜ TÙY THÂN</Chu>
        <R x={400} y={350} w={310} h={400} f="#b9c6cc" n={9} />{[[560, 'Sinh: 09 tháng 02'], [670, 'Nghề: thợ mộc'], [780, 'Dân tộc: Kinh']].map(([y, t]) => <text key={y} x={770} y={y as number} fontSize={50} fontFamily="Helvetica" fill="#2a2420">{t}</text>)}
        <text x={770} y={440} fontSize={50} fontFamily="Helvetica" fill="#2a2420">Tên:</text>
        <g opacity={p}><Chu x={1130} y={446} co={78} mau="#1d1613">Trần Văn Hòa</Chu></g>
        <g opacity={1 - p}><path d="M 890 430 q 40 -50 90 -20 q 60 40 120 -6 q 70 -40 130 6 q 50 30 100 -4 q 10 60 -70 66 q -160 20 -300 4 q -80 -6 -70 -46 Z" fill="#7f8aa0" opacity={0.6} /><path d="M 940 440 q 30 -26 60 0 t 60 0 t 70 -6 t 80 6" stroke="#4a5570" strokeWidth={14} fill="none" opacity={0.5} strokeLinecap="round" /><circle cx={1060} cy={480} r={22} fill="#7f8aa0" opacity={0.5} /></g>
        <circle cx={1260} cy={790} r={84} fill="none" stroke="#b3262b" strokeWidth={11} opacity={0.75} /><circle cx={1260} cy={790} r={58} fill="none" stroke="#b3262b" strokeWidth={6} opacity={0.6} /></g></Svg>
      <div style={{position: 'absolute', left: 405, top: 372, width: 300, height: 390, overflow: 'hidden', rotate: '-3deg'}}><Ai vai="ld008-bo" x={150} y={640} s={1.36} as={null} /></div>
    </>
  );
};
// Hai chữ Hòa cạnh nhau: trên bài vị đậm hơn hôm trước
export const ChuDam: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 6, 50); return <Svg><Nen f={GO_SANG} />{[200, 560, 1300, 1700].map((x, i) => <path key={x} d={`M ${x} -200 Q ${x + 40} 560 ${x - 14} 1280`} stroke="#8a5f36" strokeWidth={9} fill="none" opacity={0.5} />)}<g style={{filter: `drop-shadow(0 0 ${16 * p}px rgba(0,0,0,0.8))`}}><Chu x={960} y={620} co={300} mau="#0b0706" xoay={-2} o={0.45 + 0.55 * p}>Trần Văn Hòa</Chu></g><path d={`M 1232 600 v ${150 * p} M 742 606 v ${95 * p}`} stroke="#0b0706" strokeWidth={15} strokeLinecap="round" /></Svg>; };

// ---------------------------------------------------------------- ba tấm ảnh cũ. so: số ảnh đang lộ; trong: khung trống trước năm mười tuổi; lut: lời bà nói nhà lụt
export const AnhCu: React.FC<{loai: 'cuoi' | 'nghe' | 'muoi' | 'trong' | 'ong'}> = ({loai}) => {
  const f = useCurrentFrame(), k = tienDo(f, 0, 14);
  const nhan = {cuoi: 'ngày cưới', nghe: '15 tuổi', muoi: '10 tuổi', trong: '?', ong: 'ông nội'}[loai];
  return (
    <>
      <Svg><Nen f="#4d3626" /><g transform="rotate(8 500 600)"><R x={170} y={260} w={560} h={640} f="#d8cdb0" n={10} /></g><g transform="rotate(-9 1450 560)"><R x={1200} y={230} w={560} h={640} f="#cfc3a4" n={10} /></g></Svg>
      <div style={{position: 'absolute', left: 560, top: 90, width: 800, height: 900, background: '#ece2c6', border: `11px solid ${V}`, boxSizing: 'border-box', transform: `translateY(${(1 - k) * 200}px) rotate(${-2 + 6 * (1 - k)}deg)`, boxShadow: '0 20px 50px rgba(0,0,0,.5)'}}>
        <div style={{position: 'absolute', left: 50, top: 50, width: 678, height: 680, background: loai === 'trong' ? '#bfb290' : '#9a8f78', overflow: 'hidden', border: `7px solid ${V}`, boxSizing: 'border-box', filter: 'sepia(0.75) saturate(0.7)'}}>
          {loai === 'cuoi' ? <><Ai vai="ld008-bo-tre" x={210} y={700} s={1.3} bieu="vui" as={null} /><Ai vai="ld008-me-tre" x={470} y={700} s={1.3} bieu="vui" as={null} /></> : null}
          {loai === 'nghe' ? <><Ai vai="ld008-ben-15" x={330} y={690} s={1.5} as={null} tayP={30} /><Svg><R x={440} y={470} w={300} h={40} f="#c99a5c" n={7} /></Svg></> : null}
          {loai === 'muoi' ? <><Ai vai="ld008-ba-tre" x={220} y={700} s={1.32} as={null} bieu="buon" /><Ai vai="ld008-ben-10" x={470} y={700} s={1.32} as={null} bieu="thuong" /></> : null}
          {loai === 'ong' ? <Ai vai="dv-dan-ong-trung-nien" x={330} y={820} s={1.8} as={null} /> : null}
          {loai === 'trong' ? <Svg><text x={330} y={470} fontSize={360} textAnchor="middle" fontFamily={chuTay} fontWeight={700} fill="#8f8262">?</text></Svg> : null}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 28, textAlign: 'center', fontFamily: chuTay, fontWeight: 700, fontSize: 76, color: '#4a3422'}}>{nhan}</div>
      </div>
    </>
  );
};

// ---------------------------------------------------------------- bản đồ: đò mười phút, đường vòng qua cầu mười hai cây số
export const BanDo: React.FC<{vong?: number; do_?: number; nguoc?: boolean}> = ({vong, do_, nguoc}) => {
  const f = useCurrentFrame(), a = vong === undefined ? 0 : tienDo(f, vong, vong + 70), b = do_ === undefined ? 0 : tienDo(f, do_, do_ + 24);
  const VONG = nguoc ? 'M 1010 210 Q 1500 120 1700 330 Q 1760 540 1560 800 Q 1300 960 1000 880' : 'M 1000 880 Q 1300 960 1560 800 Q 1760 540 1700 330 Q 1500 120 1010 210';
  return (
    <Svg>
      <Nen f="#8fa968" />{Array.from({length: 30}, (_, i) => <circle key={i} cx={rd(`bd${i}`) * 1920} cy={rd(`bdy${i}`) < 0.5 ? rd(`bdz${i}`) * 260 : 860 + rd(`bdz${i}`) * 200} r={20 + 20 * rd(`bdr${i}`)} fill="#6d8a4d" stroke={V} strokeWidth={5} />)}
      <path d="M -300 520 Q 400 400 960 540 T 2220 560" stroke={V} strokeWidth={336} fill="none" /><path d="M -300 520 Q 400 400 960 540 T 2220 560" stroke={NUOC} strokeWidth={318} fill="none" />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${((rd(`bs${i}`) * 2200 + f * 2.4) % 2200) - 140} ${450 + rd(`bsy${i}`) * 170} q 30 -12 60 0 t 60 0`} stroke="#dcecf2" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />)}
      <g transform="rotate(8 1735 560)"><R x={1672} y={330} w={100} h={420} f="#a9adb4" n={9} /><path d="M 1722 340 V 740" stroke="#efe9d8" strokeWidth={6} strokeDasharray="34 24" /></g>
      {([[960, 900, 'NHÀ TÔI', 1010], [960, 200, 'LÀNG VỰC', 130]] as [number, number, string, number][]).map(([x, y, t, ty]) => <g key={t}><path d={`M ${x - 62} ${y} L ${x} ${y - 52} L ${x + 62} ${y} Z`} fill="#b8513a" stroke={V} strokeWidth={8} /><R x={x - 44} y={y} w={88} h={56} f="#efe3c2" n={8} /><text x={x - 260} y={ty - 60 + 20} textAnchor="middle" fontSize={62} fontWeight={800} fontFamily="Helvetica" fill="#fff" stroke={V} strokeWidth={12} paintOrder="stroke">{t}</text></g>)}
      <path d={VONG} stroke="#ffcf4a" strokeWidth={20} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - a} strokeLinecap="round" />
      {vong !== undefined ? <text x={1500} y={500} textAnchor="middle" fontSize={104} fontWeight={800} fontFamily="Helvetica" fill="#ffe08a" stroke={V} strokeWidth={16} paintOrder="stroke" opacity={tienDo(f, vong + 40, vong + 54)}>12 cây số</text> : null}
      {do_ !== undefined ? <g><path d={nguoc ? 'M 960 280 V 830' : 'M 960 830 V 280'} stroke="#fff" strokeWidth={14} strokeDasharray="30 22" opacity={b} /><g transform={`translate(960 ${nguoc ? 300 + 500 * b : 800 - 500 * b})`}><P d="M -90 -20 Q 0 6 90 -20 L 62 26 H -62 Z" f="#8a5a34" n={8} /></g><text x={690} y={560} textAnchor="middle" fontSize={96} fontWeight={800} fontFamily="Helvetica" fill="#fff" stroke={V} strokeWidth={16} paintOrder="stroke" opacity={b}>10 phút</text></g> : null}
    </Svg>
  );
};

// ---------------------------------------------------------------- KHUNG BẺ ĐÔI: hai bàn tay bẻ miếng cơm cháy, một nửa đặt sang bên. Cùng một góc ở 4.7, 6.4, 8.6
export const BeDoi: React.FC<{kieu: 'bep' | 'do' | 'gio'; be?: number; dat?: number}> = ({kieu, be = 8, dat}) => {
  const f = useCurrentFrame(), p = tienDo(f, be, be + 12), q = dat === undefined ? 0 : tienDo(f, dat, dat + 22);
  const nen = {bep: '#33201c', do: '#253648', gio: '#a8764a'}[kieu], [da, ao] = kieu === 'do' ? ['#d9a274', '#b98a5a'] : [DA_BO, kieu === 'bep' ? '#657a8f' : AO_BO];
  const Nua: React.FC<{lat?: boolean}> = ({lat}) => <g transform={lat ? 'scale(-1 1)' : undefined}><P d="M 0 -96 L -18 -40 L 12 0 L -14 44 L 4 92 Q -120 110 -178 60 Q -214 -10 -160 -74 Q -90 -110 0 -96 Z" f="#d99a45" n={10} />{Array.from({length: 18}, (_, i) => <ellipse key={i} cx={-34 - rd(`bd-${i}`) * 126} cy={-60 + rd(`bdq-${i}`) * 124} rx={12} ry={7} fill={i % 3 ? '#f0c479' : '#9b5c22'} transform={`rotate(${i * 40} ${-34 - rd(`bd-${i}`) * 126} ${-60 + rd(`bdq-${i}`) * 124})`} />)}<path d="M -60 -40 h 22 M -110 10 h 22 M -70 50 h 22" stroke="#4f8f3a" strokeWidth={11} strokeLinecap="round" /></g>;
  const x1 = 790 - 60 * p, x2 = 1130 + 60 * p + 220 * q, y2 = 560 + 210 * q;
  return (
    <>
      <Svg><Nen f={nen} />{kieu === 'bep' ? <><rect x={-300} y={760} width={2520} height={620} fill="#4a2c22" /><defs><radialGradient id="bdo-t"><stop offset="0" stopColor="#ff7a3a" stopOpacity={0.5} /><stop offset="1" stopColor="#ff6a2a" stopOpacity={0} /></radialGradient></defs><circle cx={200} cy={860} r={900} fill="url(#bdo-t)" opacity={0.8 + 0.1 * Math.sin(f / 5)} /></> : null}
        {kieu === 'do' ? <>{[820, 960, 1100].map((y) => <path key={y} d={`M -300 ${y} H 2220`} stroke={V} strokeWidth={8} opacity={0.5} />)}<rect x={-300} y={760} width={2520} height={620} fill="#5a4636" opacity={0.75} /></> : null}
        {kieu === 'gio' ? <><E x={960} y={1010} a={900} b={260} f="#c3c7ca" n={11} /><g transform="translate(1400 860) scale(1.5)"><Bat /></g></> : null}</Svg>
      <TayTronCan x={x1 - 130} y={680} s={1.15} xoay={34} da={da} mauTay={ao} seed="be-t" /><TayTronCan x={x2 + 130} y={y2 + 120} s={1.15} xoay={-34} da={da} mauTay={ao} seed="be-p" />
      <Svg><g transform={`translate(${x1 + 160} 540) rotate(${-8 * p})`}><Nua /></g><g transform={`translate(${x2 - 160} ${y2 - 20}) rotate(${8 * p})`}><Nua lat /></g>
        {p > 0.1 && p < 1 ? Array.from({length: 10}, (_, i) => <circle key={i} cx={960 + (rd(`vb${i}`) - 0.5) * 240} cy={560 + 300 * p * rd(`vby${i}`)} r={8} fill="#f0c479" stroke={V} strokeWidth={4} />) : null}</Svg>
    </>
  );
};
// Hai hàng vết ướt song song tới chỗ bố ngồi, dưới ánh than
export const HaiHang: React.FC = () => { const f = useCurrentFrame(); return (
  <Svg><Nen f="#4a3128" /><defs><radialGradient id="hh-t"><stop offset="0" stopColor="#ff7a3a" stopOpacity={0.55} /><stop offset="1" stopColor="#ff6a2a" stopOpacity={0} /></radialGradient></defs><circle cx={960} cy={160} r={980} fill="url(#hh-t)" opacity={0.8 + 0.1 * Math.sin(f / 5)} />
    <DayChan ds={Array.from({length: 7}, (_, i) => [760 + i * 6, 1080 - i * 130, 3] as Buoc)} tu={2} nhip={7} to={1.55} mau="#1f1515" /><DayChan ds={Array.from({length: 7}, (_, i) => [1160 - i * 4, 1060 - i * 126, -2] as Buoc)} tu={12} nhip={7} to={0.86} mau="#1f1515" />
    <g transform="translate(1090 170) scale(0.62)"><DiaComChay hanh={0} /></g></Svg>); };
// Mẹ vắt cái khăn mãi
export const VatKhan: React.FC<{kho?: boolean}> = ({kho}) => { const f = useCurrentFrame(), x = 8 * Math.sin(f / 9), n = Math.min(1, f / 60); return (
  <><Svg><Nen f="#4a3a30" /><E x={960} y={1060} a={560} b={130} f="#8fa3ad" n={12} /><E x={960} y={1046} a={480} b={90} f="#6f99ad" n={6} />
    <P d={`M 560 ${430 + x} Q 760 ${360 - x} 960 ${470 + x} Q 1160 ${560 + x} 1360 ${440 - x} L 1360 ${540 - x} Q 1160 ${650 + x} 960 ${570 + x} Q 760 ${470 - x} 560 ${540 + x} Z`} f="#e9e2d0" n={11} />{[640, 740, 840, 940, 1040, 1140, 1240].map((X, i) => <path key={X} d={`M ${X} ${440 + i * 8} q 60 40 30 110`} stroke="#a89f8a" strokeWidth={8} fill="none" />)}
    {kho ? null : [0, 1, 2].map((i) => { const t = ((f + i * 14) % 42) / 42; return <ellipse key={i} cx={900 + i * 70} cy={600 + 420 * t * t} rx={10} ry={17} fill="#b9d3e4" stroke={V} strokeWidth={5} opacity={1 - n * 0.4} />; })}</Svg>
    <TayTronCan x={520} y={490 + x} s={1.15} xoay={66} da={DA_ME} mauTay={AO_ME} seed="vk-t" /><TayTronCan x={1400} y={490 - x} s={1.15} xoay={-66} da={DA_ME} mauTay={AO_ME} seed="vk-p" /></>); };
// Tủ thấp chặn cửa, chiếu ướt (đồ đặt trong cảnh, gốc giữa đáy)
export const TuThap: React.FC = () => <g><R x={-140} y={-190} w={280} h={180} f="#8a5a34" n={5} /><R x={-150} y={-204} w={300} h={20} f="#a8764a" n={5} /><R x={-122} y={-166} w={114} h={140} f="#6e4526" n={4} /><R x={8} y={-166} w={114} h={140} f="#6e4526" n={4} /><circle cx={-20} cy={-96} r={6} fill="#e3b43c" /><circle cx={20} cy={-96} r={6} fill="#e3b43c" /></g>;
export const CuaBuong: React.FC = () => <g><R x={-120} y={-470} w={240} h={470} f="#4a3222" n={6} /><R x={-104} y={-454} w={208} h={450} f="#7a5434" n={5} /><path d="M 0 -450 V -8" stroke={V} strokeWidth={5} /><R x={-70} y={-250} w={140} h={22} f="#5b3a22" n={4} /></g>;
export const ChieuUot: React.FC = () => { const f = useCurrentFrame(); return <g><P d="M -250 -6 Q -210 -40 0 -38 Q 220 -40 250 -6 Q 120 12 0 10 Q -160 14 -250 -6 Z" f="#6d7f80" n={0} o={0.7} />{[-140, 30, 170].map((x, i) => { const t = ((f + i * 17) % 50) / 50; return <ellipse key={x} cx={x} cy={14 + 120 * t * t} rx={5} ry={9} fill="#b9d3e4" stroke={V} strokeWidth={3} opacity={1 - t * 0.5} />; })}</g>; };
// Bố ngồi xổm quay lưng, cả đĩa cơm cháy và nửa miếng đặt bên cạnh (đồ đặt trên nền bếp)
export const NuaMieng: React.FC = () => <g><P d="M -26 0 Q -30 -20 -6 -22 L 20 -18 Q 28 -4 20 2 Z" f="#d99a45" n={4} /><path d="M -10 -12 h 8 M 6 -8 h 8" stroke="#4f8f3a" strokeWidth={4} strokeLinecap="round" /></g>;

// ---------------------------------------------------------------- ông Chắt: bàn tay úp chén nước; mặt sông đêm, tiếng gọi thành vòng sóng; đò úp, lưới
export const UpChen: React.FC<{up?: number; nhac?: number}> = ({up = 6, nhac}) => {
  const f = useCurrentFrame(), p = tienDo(f, up, up + 16) * (nhac === undefined ? 1 : 1 - tienDo(f, nhac, nhac + 20));
  return (
    <><Svg><Nen f="#6d5a40" />{[300, 620, 940].map((y) => <path key={y} d={`M -300 ${y} H 2220`} stroke={V} strokeWidth={6} opacity={0.35} />)}<E x={960} y={900} a={330} b={60} f="rgba(0,0,0,0.35)" n={0} />
      <P d="M 700 620 Q 720 860 850 900 H 1070 Q 1200 860 1220 620 Z" f="#dfe5e6" n={12} /><path d="M 730 720 Q 960 800 1190 720" stroke="#5b7fa6" strokeWidth={10} fill="none" /><E x={960} y={616} a={262} b={92} f="#f2f4f1" n={12} /><E x={960} y={626} a={218} b={68} f="#8fae9a" n={6} /><path d={`M 860 626 q 50 -16 100 0 t 100 0`} stroke="#e6f4ea" strokeWidth={7} fill="none" opacity={0.7} /></Svg>
      <TayTronCan x={1000 + 260 * (1 - p)} y={560 - 330 * (1 - p)} s={1.75} xoay={-70} da="#a9714c" mauTay="#5f6f62" seed="up" /></>
  );
};
export const TiengGoi: React.FC<{den?: number; ten?: string; it?: boolean}> = ({den, ten, it}) => {
  const f = useCurrentFrame(), tat = den === undefined ? 0 : 1 - tienDo(f, den, den + 6);
  return (
    <Svg>
      <Nen f="#0b1220" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M ${((rd(`tg${i}`) * 2300 + f * 2) % 2300) - 200} ${rd(`tgy${i}`) * 1080} q 50 -10 100 0 t 100 0`} stroke="#33506b" strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" />)}
      {tat > 0 ? <g opacity={tat}><defs><radialGradient id="tg-d"><stop offset="0" stopColor="#ffd58a" stopOpacity={0.75} /><stop offset="1" stopColor="#ffb45a" stopOpacity={0} /></radialGradient></defs><circle cx={960} cy={470} r={560} fill="url(#tg-d)" /><P d="M 900 560 V 420 Q 960 340 1020 420 V 560 Z" f="#ffe39a" n={10} /><R x={880} y={556} w={160} h={36} f="#7a4c2a" n={9} /><path d="M 900 420 Q 960 270 1020 420" stroke={V} strokeWidth={10} fill="none" /></g> : null}
      {den !== undefined && tat <= 0 || den === undefined ? (it ? [[960, 540, 0, 1]] : [[520, 380, 0, 1], [1380, 330, 9, 0.8], [900, 640, 18, 1.2], [1500, 760, 26, 0.9], [380, 800, 34, 0.9], [1100, 240, 42, 0.7]]).map(([x, y, t0, k], i) => [0, 1, 2].map((j) => { const t = (((f - t0 - j * 14 - (den ?? 0)) % 60) + 60) % 60 / 60, on = f - (den ?? 0) > t0 + j * 14; return on ? <ellipse key={`${i}-${j}`} cx={x} cy={y} rx={40 + 260 * t * k} ry={16 + 96 * t * k} fill="none" stroke="#a9cfe6" strokeWidth={8} opacity={0.75 * (1 - t)} /> : null; })) : null}
      {ten ? <Chu x={960} y={560} co={170} mau="#cfe6f4" o={tienDo(f, 4, 16)} bong="#000">{ten}</Chu> : null}
    </Svg>
  );
};
export const DoUp: React.FC = () => <g><P d="M -300 0 Q -280 -110 -120 -134 Q 60 -150 220 -116 Q 300 -86 320 0 Z" f="#7a5638" n={5} /><path d="M -276 -40 Q 0 -84 306 -36 M -230 -84 Q 0 -122 270 -78" stroke="#4a3222" strokeWidth={5} fill="none" /><path d="M -60 -138 V -4 M 100 -138 V -4" stroke="#4a3222" strokeWidth={5} opacity={0.6} /><P d="M -20 -92 L 40 -100 L 44 -60 L -16 -54 Z" f="#9a7650" n={4} /></g>;
export const Luoi: React.FC = () => <g><P d="M -120 0 Q -110 -60 -30 -76 Q 60 -84 120 0 Q 0 22 -120 0 Z" f="#6f8f86" n={4.5} /><path d="M -96 -14 L 0 -76 M -56 4 L 60 -62 M -10 10 L 96 -34 M -80 -50 L -10 10 M -30 -76 L 50 8 M 30 -74 L 96 2" stroke="#d7e2da" strokeWidth={3} opacity={0.8} /></g>;
export const ChongTre: React.FC = () => <g><P d="M -190 0 V -90 M 190 0 V -90" n={20} /><P d="M -190 0 V -90 M 190 0 V -90" n={11} v="#8f6d3a" /><R x={-230} y={-108} w={460} h={26} f="#c9a45e" n={5} />{[-150, -70, 10, 90, 170].map((x) => <path key={x} d={`M ${x} -108 v 26`} stroke={V} strokeWidth={3} opacity={0.5} />)}</g>;

// ---------------------------------------------------------------- hai cụm chân nhang trước hòn gạch, cách một gang tay
export const HaiCum: React.FC<{noi?: 'do' | 'nau'; gang?: boolean}> = ({noi, gang}) => {
  const f = useCurrentFrame(), g = gang ? tienDo(f, 4, 22) : 0;
  const Cum: React.FC<{x: number; mau: string; mo?: boolean; k: string}> = ({x, mau, mo, k}) => <g opacity={mo ? 0.42 : 1}>{Array.from({length: 26}, (_, i) => { const a = rd(`${k}${i}`) * 2 - 1, h = 130 + rd(`${k}h${i}`) * 170; return <g key={i}><path d={`M ${x + a * 84} ${790 + rd(`${k}y${i}`) * 60} l ${a * 46} ${-h}`} stroke={V} strokeWidth={17} strokeLinecap="round" /><path d={`M ${x + a * 84} ${790 + rd(`${k}y${i}`) * 60} l ${a * 46} ${-h}`} stroke={i % 4 === 0 ? '#b9a898' : mau} strokeWidth={9} strokeLinecap="round" /></g>; })}</g>;
  return (
    <><Svg><Nen f="#7d9a57" /><P d="M -320 420 Q 300 250 960 270 Q 1640 260 2240 420 V 740 H -320 Z" f="#6b874a" n={9} /><R x={760} y={420} w={400} h={250} f="#a8523c" n={11} r={6} /><path d="M 790 460 H 1120 M 800 610 H 1100" stroke="#d07a5c" strokeWidth={9} opacity={0.6} /><path d="M -300 740 Q 960 690 2220 740 V 1380 H -300 Z" fill="#7a6040" stroke={V} strokeWidth={9} />
      {noi ? <ellipse cx={noi === 'do' ? 700 : 1220} cy={700} rx={260} ry={260} fill="#ffe9a8" opacity={0.3} /> : null}
      <Cum x={700} mau="#c0322c" mo={noi === 'nau'} k="cd" /><Cum x={1220} mau="#7a4a2a" mo={noi === 'do'} k="cn" />
      {Array.from({length: 26}, (_, i) => <path key={i} d={`M ${rd(`hc${i}`) * 1920} ${1010 + rd(`hcy${i}`) * 90} q -6 -40 ${rd(`hcx${i}`) * 26 - 13} -76`} stroke="#4f6a35" strokeWidth={9} fill="none" strokeLinecap="round" />)}{gang ? <g opacity={g}><path d={`M ${960 - 150 * g} 950 H ${960 + 150 * g}`} stroke="#fff2c4" strokeWidth={13} /><path d={`M ${960 - 150 * g} 920 v 60 M ${960 + 150 * g} 920 v 60`} stroke="#fff2c4" strokeWidth={13} strokeLinecap="round" /><Chu x={960} y={1046} co={80} o={g} tay={false} bong="#000">một gang tay</Chu></g> : null}</Svg></>
  );
};
// Chén nước sánh trong tay Ngần
export const ChenSanh: React.FC = () => { const f = useCurrentFrame(), r = 9 * Math.sin(f * 0.8) * Math.exp(-f / 40); return <><Svg><Nen f="#7f8f6a" /></Svg><TayTronCan x={760} y={760} s={1.3} xoay={40} da={DA_NGAN} mauTay={AO_NGAN} seed="cs-t" /><Svg><g transform={`rotate(${r} 960 700)`}><g transform="translate(960 560) scale(2.5)"><Bat /><ellipse cx={0} cy={-6} rx={84} ry={38} fill="#a9cbb6" stroke={V} strokeWidth={3} /></g></g>{[0, 1, 2, 3, 4].map((i) => { const t = Math.min(1.4, Math.max(0, (f - 6 - i * 3) / 22)); return t > 0 && t < 1.3 ? <ellipse key={i} cx={1200 + i * 30 + 160 * t} cy={520 - 200 * t + 620 * t * t} rx={13} ry={20} fill="#a9cbb6" stroke={V} strokeWidth={6} /> : null; })}</Svg><TayTronCan x={1190} y={800} s={1.3} xoay={-40} da={DA_NGAN} mauTay={AO_NGAN} seed="cs-p" /></>; };
