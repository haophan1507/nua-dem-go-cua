// Đồ và khung riêng của ld008 chương 6–8. Khung cận vẽ thẳng trên 1920 x 1080; đồ đặt trong cảnh có gốc giữa đáy.
// Không vẽ người chìm hay vùng vẫy. Tiếng gọi giữa sông không có hình, chỉ là vòng sóng. Mặt Hòa chỉ rõ ở HoaCan (6.4).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {AO_BA, AO_BO, Bat, DA_BA, DoiDua, E, MamHaiBat, MatGach, P, R, Svg, V, rd, tienDo} from './do-ld008';
import {AO_ME, Chan, Chu, DA_BO, DayChan, MatSauViCan, Nen, TayTronCan} from './do-ld008-b';
import {Ai} from './gon';

const DA_UOT = '#a8805f', DAT = '#6b5237';
const NUOC_DEM = '#13243a';
const Phu: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', inset: 0, ...style}}>{children}</div>;
const Mua: React.FC<{k: string; so?: number; mo?: number}> = ({k, so = 70, mo = 0.4}) => { const f = useCurrentFrame(); return <Svg mo={mo}>{Array.from({length: so}, (_, i) => <path key={i} d={`M ${rd(`${k}${i}`) * 2100 - 60} ${((rd(`${k}y${i}`) * 1300 + f * (34 + 14 * rd(`${k}v${i}`))) % 1300) - 120} l -9 58`} stroke="#a9bfd4" strokeWidth={4} strokeLinecap="round" />)}</Svg>; };
const VongSong: React.FC<{x: number; y: number; k?: number; tu?: number; o?: number}> = ({x, y, k = 1, tu = 0, o = 0.7}) => { const f = useCurrentFrame() - tu; return <>{[0, 1, 2].map((j) => { const t = (((f - j * 15) % 45) + 45) % 45 / 45; return f > j * 15 - 1 ? <ellipse key={j} cx={x} cy={y} rx={(40 + 250 * t) * k} ry={(12 + 66 * t) * k} fill="none" stroke="#a9cfe6" strokeWidth={7} opacity={o * (1 - t)} /> : null; })}</>; };

// ---------------------------------------------------------------- mặt sông đêm mưa
const NenSong: React.FC<{w: number; den?: [number, number, number]; mo?: number}> = ({w, den, mo = 1}) => {
  const f = useCurrentFrame(), b = w - 250;
  return (
    <Svg>
      <defs><radialGradient id="c-den"><stop offset="0" stopColor="#ffd58a" stopOpacity={0.62} /><stop offset="0.5" stopColor="#ffc46a" stopOpacity={0.22} /><stop offset="1" stopColor="#ffb45a" stopOpacity={0} /></radialGradient></defs>
      <Nen f="#0d1524" /><path d={`M -300 ${b} V ${b - 60} Q 100 ${b - 120} 500 ${b - 74} T 1300 ${b - 84} T 2220 ${b - 60} V ${b} Z`} fill="#0a0f1b" />
      <rect x={-300} y={b} width={2520} height={1700} fill={NUOC_DEM} />
      {Array.from({length: 34}, (_, i) => { const t = rd(`cs${i}`), y = b + 14 + (1080 - b) * t, l = 40 + 130 * t; return <path key={i} d={`M ${((rd(`csx${i}`) * 2300 + f * (0.8 + 2 * t)) % 2300) - 200} ${y} q ${l / 4} ${-4 - 7 * t} ${l / 2} 0 t ${l / 2} 0`} stroke="#4d6f8e" strokeWidth={3 + 3 * t} fill="none" strokeLinecap="round" opacity={0.55 * mo} />; })}
      {den ? <ellipse cx={den[0]} cy={den[1]} rx={den[2]} ry={den[2] * 0.62} fill="url(#c-den)" /> : null}
    </Svg>
  );
};

type Bo = {muc: [number, number]; x?: number; s?: number; bieu?: BieuCam; quay?: number; nhinY?: number; lung?: boolean; noi?: [number, number][]; bit?: boolean; chong?: boolean; tien?: number; run?: boolean; dai?: number};
// NGƯỜI DƯỚI NƯỚC. muc: phần thân chìm [đầu nhịp, cuối nhịp] (0,36 ngực; 0,44 vai; 0,5 cằm). w: mép nước. be: bóng Hòa (x, muc); bit: hai tay bịt miệng; chong: chồng hình Bền chín tuổi
export const SongDem: React.FC<{bo?: Bo; be?: {x: number; s?: number; muc?: number; sang?: number; di?: [number, number]}; w?: number; sau?: React.ReactNode; goi?: boolean; mua?: number; chu?: React.ReactNode}> = ({bo, be, w = 730, sau, goi, mua = 0.4, chu}) => {
  const f = useCurrentFrame(), s = bo?.s ?? 1.9, x = (bo?.x ?? 960), p = bo ? bo.muc[0] + (bo.muc[1] - bo.muc[0]) * tienDo(f, 6, bo.dai ?? 40) : 0, nhap = 5 * Math.sin(f / 16), wb = w + (bo?.tien ?? 0) * tienDo(f, 0, 110);
  const cat = (m: number): React.CSSProperties => ({clipPath: `inset(-400px -400px ${1080 - m}px -400px)`});
  const mieng: [number, number] = [x + (bo?.quay ?? 0) * 22 * s, wb + p * 430 * s - 244 * s + nhap];
  const xb = be ? be.x + (be.di ? (be.di[0]) * tienDo(f, 0, be.di[1]) : 0) : 0, sb = be?.s ?? s * 0.86;
  const NuocQuanh: React.FC<{cx: number; k: number; y: number}> = ({cx, k, y}) => <g><ellipse cx={cx} cy={y + 6} rx={150 * k} ry={24 * k} fill={NUOC_DEM} /><path d={`M ${cx - 150 * k} ${y + 4} Q ${cx - 70 * k} ${y - 13 * k} ${cx} ${y - 2} T ${cx + 150 * k} ${y + 4}`} stroke="#8fb3cf" strokeWidth={6} fill="none" strokeLinecap="round" /><VongSong x={cx} y={y + 8} k={k} o={0.5} /></g>;
  return (
    <>
      <NenSong w={w} den={[be && !bo ? be.x : x, w - 60, 760]} />
      {goi ? <Svg><VongSong x={1480} y={w - 190} k={0.7} o={0.8} /><VongSong x={520} y={w - 176} k={0.45} tu={12} o={0.6} /></Svg> : null}
      {be ? <Phu style={{...cat(w), filter: `brightness(${be.sang ?? 0.3}) saturate(0.7)`}}><Ai vai="ld008-hoa" x={xb} y={w + (be.muc ?? 0.4) * 400 * sb + nhap} s={sb} lung as={null} /></Phu> : null}
      {bo ? <Phu style={cat(wb)}><Ai vai="ld008-bo-uot" x={x} y={wb + p * 430 * s + nhap} s={s} bieu={bo.bieu} quay={bo.quay} nhinY={bo.nhinY} lung={bo.lung} noi={bo.noi} run={bo.run} /></Phu> : null}
      {bo?.chong ? <Phu style={{...cat(wb), opacity: 0.9 * tienDo(f, 14, 40) * (1 - tienDo(f, 74, 100))}}><Ai vai="ld008-ben" x={x} y={wb + (p - 0.03) * 430 * s + nhap} s={s * 1.1} bieu="khoc" as={null} /></Phu> : null}
      <Svg>{be ? <NuocQuanh cx={xb} k={sb * 0.62} y={w} /> : null}{bo ? <NuocQuanh cx={x} k={s * 0.72} y={wb} /> : null}
        {bo?.bit ? (() => { const q = tienDo(f, 2, 12), [mx, my] = mieng, jx = bo.run ? (rd(`bit${f}`) - 0.5) * 5 : 0; return <><clipPath id="sd-tay"><rect x={-300} y={-300} width={2520} height={wb + 322} /></clipPath><g clipPath="url(#sd-tay)">{[-1, 1].map((d) => <g key={d} transform={`translate(${jx} ${(1 - q) * 260})`}><path d={`M ${mx + d * 128 * s} ${wb + 40} Q ${mx + d * 118 * s} ${my + 60 * s} ${mx + d * 30 * s} ${my + 4 * s}`} stroke={V} strokeWidth={52 * s} fill="none" strokeLinecap="round" /><path d={`M ${mx + d * 128 * s} ${wb + 40} Q ${mx + d * 118 * s} ${my + 60 * s} ${mx + d * 30 * s} ${my + 4 * s}`} stroke="#4d6074" strokeWidth={42 * s} fill="none" strokeLinecap="round" /><circle cx={mx + d * 21 * s} cy={my} r={28 * s} fill={DA_UOT} stroke={V} strokeWidth={5 * s} /></g>)}</g></>; })() : null}
        {bo?.bit ? <ellipse cx={x} cy={wb + 30} rx={176 * s} ry={30} fill={NUOC_DEM} /> : null}
      </Svg>
      {mua ? <Mua k="sd" mo={mua} /> : null}
      {sau}
      {chu ? <Svg>{chu}</Svg> : null}
    </>
  );
};
// Mặt sông không có ai. vong: vòng sóng chỗ bố vừa đứng; quet: vệt đèn đưa từ bên này sang bên kia; vo: nước vỡ; tay: bàn tay nhô lên, be: chồng hình bàn tay trẻ con
export const MatSong: React.FC<{vong?: boolean; quet?: boolean; vo?: boolean; tay?: boolean; be?: boolean; goi?: boolean; chu?: React.ReactNode}> = ({vong, quet, vo, tay, be, goi, chu}) => {
  const f = useCurrentFrame(), x = quet ? 960 + 640 * Math.sin((f - 30) / 26) : 960, q = tay ? tienDo(f, 2, 24) : 0;
  const Ban: React.FC<{da: string; k: number}> = ({da, k}) => <g transform={`scale(${k}) rotate(${7 * Math.sin(f / 6)})`}><path d="M 0 60 V 620" stroke={V} strokeWidth={122} /><path d="M 0 60 V 620" stroke={be ? AO_BO : '#657a8f'} strokeWidth={102} />{[[-58, -70, -34], [-24, -102, -12], [14, -106, 6], [52, -88, 24], [84, -18, 62]].map(([a, b, r]) => <g key={a} transform={`translate(${a} ${b}) rotate(${r})`}><rect x={-20} y={-58} width={40} height={110} rx={20} fill={da} stroke={V} strokeWidth={8} /></g>)}<circle r={82} fill={da} stroke={V} strokeWidth={8} /><circle cx={0} cy={-12} r={64} fill={da} /></g>;
  return (
    <>
      <NenSong w={620} den={quet || tay || vo ? [x, 660, quet ? 520 : 760] : undefined} />
      <Svg>
        {vong ? <VongSong x={960} y={690} k={1.6} /> : null}{goi ? <><VongSong x={960} y={520} k={1.0} o={0.9} /><VongSong x={1480} y={470} k={0.6} tu={10} o={0.7} /></> : null}
        {Array.from({length: 46}, (_, i) => { const t = ((f + rd(`mr${i}`) * 40) % 26) / 26, y = 420 + rd(`mry${i}`) * 640; return <ellipse key={i} cx={rd(`mrx${i}`) * 1920} cy={y} rx={34 * t * (y / 700)} ry={11 * t * (y / 700)} fill="none" stroke="#8fb0c9" strokeWidth={4} opacity={0.6 * (1 - t)} />; })}
        {vo ? <><VongSong x={960} y={700} k={1.9} o={1} />{Array.from({length: 18}, (_, i) => { const t = tienDo(f, 0, 24), a = -Math.PI * (0.1 + 0.8 * rd(`vo${i}`)), l = 160 + 300 * rd(`vol${i}`); return <circle key={i} cx={960 + Math.cos(a) * l * t} cy={690 + Math.sin(a) * l * t + 420 * t * t} r={9 + 12 * rd(`vor${i}`)} fill="#bfe0f2" opacity={1 - 0.7 * t} />; })}</> : null}
      </Svg>
      {tay ? <><Phu style={{clipPath: 'inset(-300px -300px 340px -300px)'}}><Svg><g transform={`translate(960 ${1000 - 530 * q})`}>{be ? <g><g opacity={1 - tienDo(f, 6, 24)}><Ban da={DA_UOT} k={1.7} /></g><g opacity={tienDo(f, 6, 24)}><Ban da="#d9a274" k={1.12} /></g></g> : <Ban da={DA_UOT} k={1.7} />}</g></Svg></Phu><Svg><ellipse cx={960} cy={746} rx={200} ry={30} fill={NUOC_DEM} /><VongSong x={960} y={746} k={1.3} o={0.9} /></Svg></> : null}
      <Mua k="ms" />{chu ? <Svg>{chu}</Svg> : null}
    </>
  );
};

// ---------------------------------------------------------------- chữ Bên rơi mất dấu, dấu huyền rơi vào thành Bền ơi!
export const DauRoi: React.FC<{chot?: boolean}> = ({chot}) => {
  const f = useCurrentFrame(), p = chot ? 1 : 0;
  return <Svg><Nen f="#0d1524" />{!chot ? [[430, 330, 130], [1370, 300, 150], [960, 560, 230], [380, 800, 150], [1450, 830, 170]].map(([x, y, co], i) => <Chu key={i} x={x + 12 * Math.sin(f / 18 + i)} y={y} co={co} mau="#9db4c8" xoay={(i % 2 ? 1 : -1) * 4} o={tienDo(f, i * 16, i * 16 + 12)}>Bên…</Chu>) : <Chu x={960} y={640} co={420} mau="#ffe9b8" xoay={-3} o={1} bong="#ff9a4a">{f > 7 ? 'Bền ơi!' : 'Bên ơi!'}</Chu>}
    {p && f <= 7 ? <path d={`M 640 ${120 + f * 26} l 80 60`} stroke="#ffe9b8" strokeWidth={30} strokeLinecap="round" /> : null}
    {!chot ? <path d={`M ${880 + 30 * Math.sin(f / 14)} ${900 - 40 * Math.sin(f / 21)} l 64 48`} stroke="#ffe0a0" strokeWidth={22} strokeLinecap="round" opacity={tienDo(f, 80, 100)} /> : null}</Svg>;
};

// ---------------------------------------------------------------- câu luật; vo: khung bắt đầu vỡ
export const LuatVo: React.FC<{vo?: number}> = ({vo}) => {
  const f = useCurrentFrame(), q = vo === undefined ? 0 : tienDo(f, vo, vo + 22), a = vo === undefined ? tienDo(f, 0, 12) : 1, b = vo === undefined ? tienDo(f, 46, 58) : 1;
  const Dong = <><Chu x={960} y={470} co={170} mau="#f0d9b0" o={a} tay={false}>GIỖ THỨ TƯ</Chu><Chu x={960} y={680} co={108} mau="#f0d9b0" o={b} tay={false}>KHÔNG AI ĐƯỢC GỌI TÊN BỐ</Chu></>;
  const nut = 'M 1010 200 L 930 380 L 1030 500 L 900 640 L 990 860';
  return <Svg><defs><clipPath id="lv-t"><path d="M -300 -300 H 1010 V 200 L 930 380 L 1030 500 L 900 640 L 990 860 V 1380 H -300 Z" /></clipPath><clipPath id="lv-p"><path d="M 2220 -300 H 1010 V 200 L 930 380 L 1030 500 L 900 640 L 990 860 V 1380 H 2220 Z" /></clipPath></defs><Nen f="#16121a" />
    {vo === undefined ? Dong : <><g transform={`translate(${-190 * q} ${360 * q * q}) rotate(${-13 * q} 500 900)`} opacity={1 - 0.85 * q}><g clipPath="url(#lv-t)">{Dong}</g></g><g transform={`translate(${190 * q} ${420 * q * q}) rotate(${15 * q} 1420 900)`} opacity={1 - 0.85 * q}><g clipPath="url(#lv-p)">{Dong}</g></g>{q < 0.5 ? <path d={nut} stroke="#fff3d0" strokeWidth={12} fill="none" strokeLinejoin="round" opacity={1 - 2 * q} /> : null}</>}</Svg>;
};

// ---------------------------------------------------------------- CHIA ĐÔI: hai người, hai hôm, cùng quỳ trước một nấm đất
const NuaQuy: React.FC<{vai: string; troi: string; co: string; toi?: boolean; khoc?: boolean}> = ({vai, troi, co, toi, khoc}) => <><Svg><Nen f={troi} /><path d="M -300 560 Q 300 500 960 570 Q 1600 610 2220 580 V 1380 H -300 Z" fill={co} /><path d="M -300 700 H 2220 V 1380 H -300 Z" fill={toi ? '#33472f' : '#86a05c'} /><P d="M 560 890 Q 590 770 740 760 Q 900 770 940 890 Z" f={toi ? '#4d3b2b' : '#8a6b48'} n={9} /><R x={520} y={850} w={78} h={48} f={toi ? '#743a2c' : '#a8523c'} n={8} /></Svg><Ai vai={vai} x={330} y={980} s={1.85} tu="quy" quay={0.7} nhinY={0.6} bieu={khoc ? 'khoc' : 'buon'} as={toi ? undefined : null} />{toi ? <Svg><rect x={-300} y={-300} width={2520} height={1700} fill="#101a34" opacity={0.36} /></Svg> : null}</>;
export const ChiaDoi: React.FC<{ben: 'trai' | 'phai' | 'ca'}> = ({ben}) => { const f = useCurrentFrame(), k = ben === 'ca' ? tienDo(f, 0, 14) : 1; const w = ben === 'ca' ? 960 : 1920; const lech = ben === 'ca' ? 0 : 420; return <><Svg><Nen f="#141018" /></Svg>{ben !== 'phai' ? <div style={{position: 'absolute', left: -(1 - k) * 960, top: 0, width: w, height: 1080, overflow: 'hidden', background: '#1c2740'}}><div style={{position: 'absolute', left: lech, top: 0, width: 1920, height: 1080}}><NuaQuy vai="ld008-ba-tre" troi="#1c2740" co="#2c3d2c" toi khoc /></div></div> : null}{ben !== 'trai' ? <div style={{position: 'absolute', left: ben === 'ca' ? 960 + (1 - k) * 960 : 0, top: 0, width: w, height: 1080, overflow: 'hidden', background: '#bcd6e2'}}><div style={{position: 'absolute', left: lech, top: 0, width: 1920, height: 1080}}><NuaQuy vai="ld008-ben-15" troi="#bcd6e2" co="#7b9757" khoc /></div></div> : null}{ben === 'ca' ? <Svg><path d="M 960 -20 V 1100" stroke="#f6ecd6" strokeWidth={14} /></Svg> : null}</>; };

// ---------------------------------------------------------------- hai bàn tay bố vót tre. nac 0 thanh tre thô … 3 chiếc đũa trắng; dung: dao đứng yên
export const VotTre: React.FC<{nac: 0 | 1 | 2 | 3; dung?: boolean}> = ({nac, dung}) => {
  const f = useCurrentFrame(), t = dung ? 0.35 : (f % 26) / 26, day = [74, 56, 40, 26][nac], mau = ['#a9b25e', '#cdbb74', '#e6d29a', '#f7ecd0'][nac], kx = 860 + 420 * t, xong = nac === 3;
  return (
    <>
      <Svg><Nen f="#4a3428" />{[760, 900, 1040].map((y) => <path key={y} d={`M -300 ${y} H 2220`} stroke="#2e1f18" strokeWidth={8} opacity={0.6} />)}
        {Array.from({length: 4 + nac * 5}, (_, i) => <path key={i} d={`M ${500 + rd(`vt${i}`) * 900} ${900 + rd(`vty${i}`) * 130} q 30 -44 70 -14 q 20 22 -8 28`} stroke="#e6d29a" strokeWidth={11} fill="none" strokeLinecap="round" />)}
        <g transform="rotate(-7 960 560)"><path d={`M ${xong ? 560 : 470} ${560 - day / 2} L ${xong ? 1380 : 1500} ${560 - day / (xong ? 3.4 : 2)} V ${560 + day / (xong ? 3.4 : 2)} L ${xong ? 560 : 470} ${560 + day / 2} Z`} fill={mau} stroke={V} strokeWidth={9} strokeLinejoin="round" />{nac < 2 ? <path d={`M 760 ${560 - day / 2} V ${560 + day / 2} M 1240 ${560 - day / 2} V ${560 + day / 2}`} stroke="#7c8440" strokeWidth={9} /> : null}</g>
        {!xong ? <g transform={`translate(${kx} ${548 - (kx - 960) * 0.12 - day / 2}) rotate(-20)`}><P d="M -30 -6 L 190 -34 Q 206 -16 190 0 L -20 26 Z" f="#c9d0d5" n={8} />{!dung ? <path d={`M -36 0 q -40 -70 -90 ${-30 - 40 * t} q -30 40 10 52`} stroke="#f1e2ae" strokeWidth={13} fill="none" strokeLinecap="round" /> : null}</g> : null}</Svg>
      <TayTronCan x={500} y={650} s={0.98} xoay={26} da={DA_BO} mauTay="#657a8f" seed="vt-t" /><TayTronCan x={xong ? 1420 : kx + 270} y={xong ? 560 : 520 - (kx - 960) * 0.12} s={0.98} xoay={-38} da={DA_BO} mauTay="#657a8f" seed="vt-p" />
    </>
  );
};
export const DuaRoi: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 0, 58), b = [0, 1, 2], y = 250 + 560 * p, x = 620 + 620 * p; return <Svg><Nen f="#241c28" />{b.map((i) => <g key={i}><R x={-100} y={330 + i * 250} w={2120} h={90} f={['#5f5560', '#544a56', '#493f4b'][i]} n={9} /><rect x={-100} y={420 + i * 250} width={2120} height={160} fill={['#40374a', '#383042', '#30293a'][i]} /></g>)}<ellipse cx={x} cy={y + 60} rx={190} ry={18} fill="#000" opacity={0.3} /><g transform={`translate(${x} ${y - 60 * Math.abs(Math.sin(p * 9.4)) * (1 - p)}) rotate(${-10 + 250 * p})`}><path d="M -210 -14 L 210 -8 V 8 L -210 14 Z" fill="#f7ecd0" stroke={V} strokeWidth={8} strokeLinejoin="round" /></g><rect x={-300} y={-300} width={2520} height={1700} fill="#0a0c18" opacity={0.2 + 0.35 * tienDo(f, 20, 90)} /></Svg>; };

// ---------------------------------------------------------------- trên đò: hai đứa trẻ giữa chân người lớn
const ChanLon: React.FC<{x: number; mau: string; s?: number}> = ({x, mau, s = 1}) => <g transform={`translate(${x} 0) scale(${s} 1)`}><rect x={-78} y={-300} width={156} height={1190} fill={mau} stroke={V} strokeWidth={10} /><path d="M -84 880 H 84 Q 110 960 60 970 H -90 Z" fill="#8a6245" stroke={V} strokeWidth={9} strokeLinejoin="round" /><path d="M -30 -300 V 860" stroke="#000" strokeWidth={9} opacity={0.18} /></g>;
export const GiuaChan: React.FC<{hoa?: boolean}> = ({hoa}) => <><Svg><Nen f="#16233a" /><rect x={-300} y={820} width={2520} height={560} fill="#4a3a2e" />{[880, 980].map((y) => <path key={y} d={`M -300 ${y} H 2220`} stroke={V} strokeWidth={8} opacity={0.5} />)}<g opacity={0.75}><ChanLon x={420} mau="#2f3a48" /><ChanLon x={620} mau="#2f3a48" /><ChanLon x={1330} mau="#3b3038" /><ChanLon x={1520} mau="#3b3038" /></g></Svg><Ai vai="ld008-ben" x={hoa ? 800 : 960} y={985} s={1.5} tu="boGoi" bieu={hoa ? 'thuong' : 'met'} quay={hoa ? 0.7 : 0} nhinY={hoa ? 0 : 0.3} />{hoa ? <Ai vai="ld008-hoa" x={1150} y={985} s={1.5} tu="boGoi" bieu="thuong" quay={-0.7} /> : null}<Svg><ChanLon x={130} mau="#4d463c" s={1.3} /><ChanLon x={1800} mau="#4a3f35" s={1.3} /><rect x={-300} y={-300} width={2520} height={1700} fill="#0d1830" opacity={0.26} /></Svg></>;
// Mặt Hòa, chỗ duy nhất nhìn rõ: cười, sún một chiếc răng cửa
export const HoaCan: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 24, 36); return <><Svg><Nen f="#1b2c46" /><circle cx={960} cy={420} r={640} fill="#ffb45a" opacity={0.08} /></Svg><Ai vai="ld008-hoa" x={960} y={1390} s={3.1} bieu="vui" as={null} /><Svg><g opacity={p} transform="translate(0 124)"><path d="M 868 742 Q 960 770 1052 742 Q 1040 852 960 856 Q 880 852 868 742 Z" fill="#5a1f22" stroke={V} strokeWidth={11} strokeLinejoin="round" /><path d="M 884 752 Q 920 762 940 763 V 796 Q 906 794 888 780 Z M 982 763 Q 1010 760 1036 752 L 1031 780 Q 1010 794 982 796 Z" fill="#fff" /></g><rect x={-300} y={-300} width={2520} height={1700} fill="#0d1830" opacity={0.22} /></Svg></>; };

// ---------------------------------------------------------------- dưới nước tối: chỉ đôi mắt; tieng: hai lần Hòa ơi; da: tiếng dạ là một chấm sáng; tum: bàn tay túm tóc
export const DuoiNuoc: React.FC<{mat?: boolean; tieng?: boolean; da?: boolean; tum?: boolean}> = ({mat, tieng, da, tum}) => {
  const f = useCurrentFrame(), nh = f % 74 > 68 ? 0.12 : 1, l = Math.sin(f / 19) * 14, q = tum ? tienDo(f, 6, 22) : 0;
  const Mat = <g transform={`translate(960 ${640 + 10 * Math.sin(f / 22) - 70 * q * tienDo(f, 24, 48)})`}>{tum ? <path d="M -230 60 Q -260 -170 0 -200 Q 260 -170 230 60 Z" fill="#0b121e" stroke="#2b4460" strokeWidth={9} /> : null}{[-96, 96].map((x) => <g key={x} transform={`translate(${x} 0) scale(1 ${nh})`}><ellipse rx={58} ry={62} fill="#dfeaf2" stroke="#0a0f18" strokeWidth={8} /><circle cx={l} cy={tum ? -20 : -6} r={26} fill="#0a0f18" /><circle cx={l - 8} cy={tum ? -30 : -16} r={8} fill="#fff" /></g>)}</g>;
  return (
    <>
      <Svg><defs><radialGradient id="dn-s"><stop offset="0" stopColor="#ffe2a0" stopOpacity={0.95} /><stop offset="1" stopColor="#ffe2a0" stopOpacity={0} /></radialGradient><linearGradient id="dn-n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12283f" /><stop offset="1" stopColor="#04070d" /></linearGradient></defs>
        <rect x={-300} y={-300} width={2520} height={1700} fill="url(#dn-n)" />
        {Array.from({length: 22}, (_, i) => <circle key={i} cx={rd(`bb${i}`) * 1920} cy={1180 - ((rd(`bby${i}`) * 1300 + f * (2 + 3 * rd(`bbv${i}`))) % 1300)} r={5 + 13 * rd(`bbr${i}`)} fill="none" stroke="#5f86a6" strokeWidth={4} opacity={0.45} />)}
        {tieng ? <><VongSong x={960} y={120} k={2} /><Chu x={700} y={420} co={210} mau="#cfe6f4" o={tienDo(f, 0, 8) * (1 - 0.6 * tienDo(f, 24, 40))} xoay={-5}>Hòa ơi</Chu><Chu x={1230} y={720} co={250} mau="#e6f3fb" o={tienDo(f, 22, 30)} xoay={4}>Hòa ơi</Chu></> : null}
        {mat || da || tum ? Mat : null}
        {da ? <g opacity={tienDo(f, 52, 60)}><circle cx={960} cy={860} r={230} fill="url(#dn-s)" /><circle cx={960} cy={860} r={16} fill="#fff6dc" /><Chu x={960} y={1020} co={120} mau="#ffe9b8">Dạ</Chu></g> : null}</Svg>
      {tum ? <><TayTronCan x={960} y={-220 + 640 * q - 70 * tienDo(f, 24, 48)} s={0.95} xoay={180} da="#b48a68" mauTay={AO_BA} seed="tum" /></> : null}
    </>
  );
};
// Bà trẻ ôm Bền dưới ánh đèn bão. run: bà run; om: tay bà vòng lại ôm; soi: đèn đưa tới
export const OmCo: React.FC<{run?: boolean; om?: boolean; soi?: boolean; bieu?: BieuCam}> = ({run, om, soi, bieu = 'dai'}) => {
  const f = useCurrentFrame(), q = om ? tienDo(f, 4, 20) : 0, d = soi ? 1 - tienDo(f, 0, 26) : 0, j = run ? (rd(`om${f}`) - 0.5) * 7 : 0;
  return <><Svg><defs><radialGradient id="om-d"><stop offset="0" stopColor="#ffd58a" stopOpacity={0.8} /><stop offset="1" stopColor="#ffb45a" stopOpacity={0} /></radialGradient></defs><Nen f="#111b2e" /><rect x={-300} y={840} width={2520} height={560} fill="#2b2a2a" /><circle cx={1500 + 500 * d} cy={420} r={900} fill="url(#om-d)" opacity={0.6} /></Svg>
    <Ai vai="ld008-ba-tre" x={850} y={1290} s={2.3} tu="quy" quay={0.4} nhinY={0.3} bieu={bieu} run={run} /><Ai vai="ld008-ben" x={1090} y={1330} s={1.9} lung />
    <Svg><g transform={`translate(${j} ${(1 - q) * 460})`} opacity={om ? 1 : 0}><path d="M 700 1080 Q 760 960 1110 985" stroke={V} strokeWidth={130} fill="none" strokeLinecap="round" /><path d="M 700 1080 Q 760 960 1110 985" stroke={AO_BA} strokeWidth={110} fill="none" strokeLinecap="round" /><circle cx={1150} cy={985} r={70} fill="#d9a77e" stroke={V} strokeWidth={10} /></g>
      <g transform={`translate(${1560 + 500 * d} 330)`}><path d="M -60 -150 Q 0 -260 60 -150" stroke={V} strokeWidth={12} fill="none" /><R x={-60} y={-160} w={120} h={34} f="#7a4c2a" n={9} /><P d="M -56 -126 Q -86 -20 -50 70 H 50 Q 86 -20 56 -126 Z" f="#ffe39a" n={9} /><path d="M 0 50 q -34 -40 0 -100 q 34 60 0 100 Z" fill="#ff9a3a" /><R x={-66} y={70} w={132} h={44} f="#7a4c2a" n={9} /></g><TayTronCanTrong x={1600 + 500 * d} /></Svg></>;
};
const TayTronCanTrong: React.FC<{x: number}> = ({x}) => <g transform={`translate(${x} 60)`}><path d="M 10 0 L 330 -90" stroke={V} strokeWidth={120} strokeLinecap="round" /><path d="M 10 0 L 330 -90" stroke="#4f6152" strokeWidth={100} strokeLinecap="round" /><circle r={64} cx={-30} cy={10} fill="#b97f58" stroke={V} strokeWidth={10} /></g>;

// ---------------------------------------------------------------- KHUNG KHE CỬA: nhìn từ trong nhà qua khe ra cổng. 6.9 cậu đứng ngoài, 8.4 bố đứng ngoài
export const KheCua: React.FC<{ngoai: 'cau' | 'bo'; bieu?: BieuCam; noi?: [number, number][]; to?: number; dong?: boolean; ba?: boolean; ben?: boolean; cauGia?: boolean; chu?: React.ReactNode}> = ({ngoai, bieu = 'buon', noi, to = 1, dong, ba, ben, cauGia, chu}) => {
  const rong = 330, W1 = 960 - rong, W2 = 960 + rong;
  return (
    <>
      <Svg><Nen f={dong ? '#c9d3da' : '#d9c79a'} /><path d="M -300 560 Q 960 480 2220 560 V 1400 H -300 Z" fill={dong ? '#a9a48c' : '#b79c6c'} />{[700, 1220].map((x) => <g key={x}><R x={x - 34} y={250} w={68} h={500} f="#a8745a" n={8} /><R x={x - 50} y={220} w={100} h={40} f="#8f5a44" n={8} /></g>)}<path d="M -100 520 H 660 M -100 640 H 660 M 1260 520 H 2000 M 1260 640 H 2000" stroke="#7a5a34" strokeWidth={18} /></Svg>
      <Ai vai={ngoai === 'cau' ? 'ld008-cau' : 'ld008-bo'} x={960 + (ba ? 110 : 0)} y={790 + 260 * (to - 1)} s={1.12 * to} bieu={bieu} noi={noi} as={null} quay={ba ? -0.6 : 0} />
      {ba ? <Ai vai="ld008-ba-tre" x={800} y={900} s={1.3} lung as={null} /> : null}
      <Svg>{[0, 1].map((k) => <g key={k} transform={k ? 'translate(1920 0) scale(-1 1)' : undefined}><rect x={-300} y={-300} width={W1 + 300} height={1700} fill="#33211a" stroke={V} strokeWidth={14} />{[120, 330, 520].map((x) => <path key={x} d={`M ${x} -300 V 1400`} stroke="#1f130f" strokeWidth={10} />)}<rect x={W1 - 24} y={-300} width={24} height={1700} fill="#5b3a28" /><rect x={-300} y={250} width={W1 + 276} height={56} fill="#2a1a14" /><rect x={-300} y={800} width={W1 + 276} height={56} fill="#2a1a14" /></g>)}<path d={`M ${W1} 1080 L ${W1 - 260} 1400 H ${W2 + 260} L ${W2} 1080 Z`} fill="#fff" opacity={0.08} /></Svg>
      {ben ? <Phu style={{filter: 'brightness(0.55)'}}><Ai vai="ld008-ben" x={620} y={1220} s={1.75} lung as={null} /></Phu> : null}
      {cauGia ? <Phu style={{filter: 'brightness(0.62)'}}><Ai vai="ld008-cau-gia" x={600} y={1330} s={2.0} lung as={null} /></Phu> : null}
      {chu ? <Svg>{chu}</Svg> : null}
    </>
  );
};
// Bền nín thinh sau cánh cửa, một vệt sáng rọi ngang mặt
export const SauCua: React.FC = () => <><Svg><Nen f="#2a1c17" />{[200, 520, 1400, 1720].map((x) => <path key={x} d={`M ${x} -300 V 1400`} stroke="#1a100d" strokeWidth={12} />)}</Svg><Phu style={{filter: 'brightness(0.6)'}}><Ai vai="ld008-ben" x={960} y={1420} s={2.9} bieu="buon" quay={0.3} as={null} /></Phu><Svg><path d="M 1010 -300 H 1120 L 1090 1400 H 960 Z" fill="#ffe9b8" opacity={0.36} /></Svg></>;
export const DepDut: React.FC = () => <Svg><Nen f="#b79c6c" />{Array.from({length: 26}, (_, i) => <ellipse key={i} cx={rd(`dd${i}`) * 1920} cy={rd(`ddy${i}`) * 1080} rx={22} ry={9} fill="#9a8256" />)}{[620, 1240].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><rect x={-92} y={-300} width={184} height={640} fill="#4d463c" stroke={V} strokeWidth={11} /><rect x={-58} y={330} width={116} height={190} fill="#d9a77e" stroke={V} strokeWidth={10} /><P d="M -140 760 Q -160 500 0 490 Q 160 500 140 760 Q 100 860 0 864 Q -100 860 -140 760 Z" f="#4a3a2c" n={11} /><P d="M -96 700 Q -110 500 0 500 Q 110 500 96 700 Q 60 786 0 790 Q -60 786 -96 700 Z" f="#d9a77e" n={9} />{i ? <><path d="M -128 620 Q -80 560 -10 640" stroke="#241a12" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M 130 640 Q 190 610 214 690" stroke="#241a12" strokeWidth={34} fill="none" strokeLinecap="round" /></> : <path d="M -132 640 Q 0 540 132 640" stroke="#241a12" strokeWidth={36} fill="none" strokeLinecap="round" />}</g>)}</Svg>;

// ---------------------------------------------------------------- bố bé xíu dưới bến bên kia (gốc ở mặt nước); buoc: khung bước thêm một bước
export const BoXa: React.FC<{buoc?: number}> = ({buoc}) => { const f = useCurrentFrame(), p = buoc === undefined ? 0 : tienDo(f, buoc, buoc + 14); return <g><g transform={`translate(${6 * p} ${8 * p})`}><rect x={-13} y={-40} width={26} height={40} rx={8} fill="#7a5a3e" stroke={V} strokeWidth={3} /><circle cx={0} cy={-54} r={17} fill="#c08a64" stroke={V} strokeWidth={3} /><path d="M -17 -56 Q -16 -73 0 -73 Q 16 -73 17 -56 Q 0 -64 -17 -56 Z" fill="#1c1a1f" /></g><rect x={-40} y={0} width={80} height={16} fill="#7f9fb2" /><ellipse cx={6 * p} cy={1} rx={24 + ((f % 40) / 40) * 26} ry={4 + ((f % 40) / 40) * 4} fill="none" stroke="#fff" strokeWidth={2.4} opacity={1 - (f % 40) / 40} /><path d={`M ${-22 + 6 * p} 1 H ${22 + 6 * p}`} stroke="#e6f0f2" strokeWidth={3} strokeLinecap="round" /></g>; };

// ---------------------------------------------------------------- xe kéo gỗ (đặt trước người ngồi), dài 420
export const XeKeo: React.FC<{lac?: boolean}> = ({lac}) => { const f = useCurrentFrame(); return <g transform={lac ? `rotate(${1.6 * Math.sin(f / 4)})` : undefined}><path d="M -200 -96 L -430 -128" stroke={V} strokeWidth={22} strokeLinecap="round" /><path d="M -200 -96 L -430 -128" stroke="#a8764a" strokeWidth={13} strokeLinecap="round" /><P d="M -206 -86 Q -214 -170 -120 -186 Q 0 -206 130 -184 Q 214 -166 206 -86 Z" f="#5f7f8c" n={5} /><path d="M -150 -160 q 60 26 130 6 M 40 -170 q 50 26 120 8" stroke="#a9c6d2" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} /><R x={-220} y={-106} w={440} h={50} f="#8a5a34" n={6} /><path d="M -210 -82 H 210" stroke="#5b3a22" strokeWidth={5} />{[-130, 130].map((x) => <g key={x} transform={`translate(${x} -40) rotate(${lac ? -f * 6 : 0})`}><circle r={52} fill="#2b2830" stroke={V} strokeWidth={6} /><circle r={36} fill="#8a7a66" stroke={V} strokeWidth={5} /><path d="M -36 0 H 36 M 0 -36 V 36" stroke={V} strokeWidth={6} /></g>)}</g>; };
export const BanhLun: React.FC = () => { const f = useCurrentFrame(), l = 14 * Math.sin(f / 5); return <><Svg><Nen f="#1b2233" /><g transform={`translate(960 560) rotate(${l})`}><circle r={330} fill="#2b2830" stroke={V} strokeWidth={14} /><circle r={250} fill="#1b2233" stroke={V} strokeWidth={11} />{[0, 45, 90, 135].map((a) => <path key={a} d="M -250 0 H 250" stroke="#8a5a34" strokeWidth={34} transform={`rotate(${a})`} />)}<circle r={60} fill="#8a5a34" stroke={V} strokeWidth={11} /></g><path d="M -300 760 Q 300 700 620 770 Q 960 860 1300 770 Q 1640 700 2220 760 V 1400 H -300 Z" fill={DAT} stroke={V} strokeWidth={11} />{Array.from({length: 12}, (_, i) => { const t = ((f + i * 7) % 24) / 24; return <circle key={i} cx={960 + (i % 2 ? 1 : -1) * (200 + 260 * t)} cy={780 - 170 * Math.sin(t * 3.1) * (0.5 + rd(`bl${i}`))} r={13} fill={DAT} stroke={V} strokeWidth={5} />; })}</Svg><Mua k="bl" /></>; };
export const TayThanhXe: React.FC<{chong?: boolean}> = ({chong}) => { const f = useCurrentFrame(), q = chong ? tienDo(f, 20, 60) : 0; return <><Svg><Nen f="#1b2233" /><R x={-300} y={640} w={2520} h={150} f="#8a5a34" n={12} /><path d="M -300 700 H 2220 M -300 752 H 2220" stroke="#5b3a22" strokeWidth={7} /><rect x={-300} y={790} width={2520} height={600} fill="#33261f" /></Svg><TayTronCan x={960} y={600 + 20 * q} s={1.25} xoay={chong ? -34 + 26 * q : -40} da={DA_BA} mauTay={AO_BA} seed="thanh-xe" run={[[0, 900]]} /><Mua k="tx" /></>; };
export const TayDap: React.FC = () => { const f = useCurrentFrame(), n = [2, 20, 38, 56], g = n.reduce((m, a) => Math.max(m, f >= a ? 1 - tienDo(f, a, a + 9) : 0), 0), nh = n.some((a) => f >= a - 8 && f < a) ? 1 : 0; return <><Svg><Nen f="#2a2230" /><R x={-300} y={650} w={2520} h={190} f="#7a4c2a" n={12} /><path d="M -300 720 H 2220" stroke="#5b3a22" strokeWidth={8} /><g opacity={g} stroke="#ffe0a0" strokeWidth={15} strokeLinecap="round"><path d="M 700 560 L 580 480 M 1220 560 L 1340 480 M 960 420 V 330 M 760 460 L 690 370 M 1160 460 L 1230 370" /></g></Svg><TayTronCan x={960} y={590 - 150 * nh} s={1.3} xoay={-34} da={DA_BA} mauTay={AO_BA} seed="dap" /></>; };
export const ManTuot: React.FC = () => { const f = useCurrentFrame(), g = 2.2 * Math.sin(f / 16); return <g transform={`rotate(${g} 250 -330)`}><path d="M 238 -330 Q 200 -90 90 60 Q 40 150 60 300 Q 200 360 330 296 Q 390 100 330 -70 Q 280 -200 262 -330 Z" fill="#dfe8ea" opacity={0.42} stroke="#f4f8f8" strokeWidth={5} strokeLinejoin="round" /><path d="M 248 -320 Q 230 -60 130 300 M 252 -320 Q 270 -40 210 324 M 256 -320 Q 320 -20 280 312" stroke="#f4f8f8" strokeWidth={4} fill="none" opacity={0.5} /><circle cx={250} cy={-330} r={10} fill="#8a7a66" stroke={V} strokeWidth={4} /></g>; };

// ---------------------------------------------------------------- vết chân nhìn từ trên. ra: hai hàng xuống bậc thềm; vuon: hai hàng qua vườn chuối; len: một hàng nhỏ từ nước lên bậc đá (kho: khô dần); mot: một hàng to trên đường bùn
export const VetRa: React.FC<{kieu: 'ra' | 'vuon' | 'len' | 'mot'; kho?: boolean}> = ({kieu, kho}) => {
  const f = useCurrentFrame();
  const hang = (x: number, n: number, y0: number, b: number, g = 0): [number, number, number][] => Array.from({length: n}, (_, i) => [x + (i % 3) * 5, y0 + b * i, g]);
  return (
    <>
      <Svg><Nen f={kieu === 'ra' ? '#4a4650' : kieu === 'len' ? '#3d3a3c' : '#54432f'} />
        {kieu === 'ra' ? [-60, 240, 540, 840].map((y, i) => <g key={y}><rect x={-300} y={y} width={2520} height={290} fill={['#3c3a48', '#474454', '#55505c', '#625b64'][i]} /><path d={`M -300 ${y + 290} H 2220`} stroke={V} strokeWidth={12} /></g>) : null}
        {kieu === 'len' ? <><rect x={-300} y={-300} width={2520} height={520} fill={NUOC_DEM} /><path d="M -300 220 Q 100 190 500 220 T 1300 220 T 2220 220" stroke="#8fb3cf" strokeWidth={9} fill="none" />{[230, 430].map((y, i) => <R key={y} x={420 - i * 60} y={y} w={1080 + i * 120} h={190} f={i ? '#8a8078' : '#747a80'} n={10} />)}<rect x={-300} y={640} width={2520} height={760} fill="#54432f" /></> : null}
        {kieu === 'vuon' || kieu === 'mot' ? <>{Array.from({length: 20}, (_, i) => <ellipse key={i} cx={rd(`vr${i}`) * 1920} cy={rd(`vry${i}`) * 1080} rx={50 + 90 * rd(`vrr${i}`)} ry={16 + 14 * rd(`vrr${i}`)} fill="#43351f" opacity={0.7} />)}</> : null}
        {kieu === 'vuon' ? [[120, 200, 30], [200, 760, -20], [1780, 320, 200], [1720, 880, 160]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><P d="M -40 0 Q 160 -130 460 -30 Q 200 90 -40 0 Z" f="#3f5f38" n={9} /><path d="M -30 0 Q 200 -40 430 -28" stroke="#2a4226" strokeWidth={9} fill="none" /></g>) : null}
        {kieu === 'ra' || kieu === 'vuon' ? <><DayChan ds={hang(800, 7, 1010, -156)} tu={-6} nhip={10} to={1.7} mau="#17141c" /><DayChan ds={hang(1190, 8, 1020, -138)} tu={0} nhip={9} to={0.95} mau="#17141c" /></> : null}
        {kieu === 'len' ? <DayChan ds={hang(940, 7, 290, 124, 180)} tu={kho ? -90 : 2} nhip={kho ? 1 : 12} to={1.15} mau="#15141a" kho={kho ? 14 : undefined} /> : null}
        {kieu === 'mot' ? <DayChan ds={hang(960, 8, 1030, -148)} tu={-20} nhip={7} to={1.75} mau="#2a1f15" /> : null}
        {kieu === 'mot' ? <><defs><radialGradient id="vr-d"><stop offset="0" stopColor="#ffd58a" stopOpacity={0.6} /><stop offset="1" stopColor="#ffb45a" stopOpacity={0} /></radialGradient></defs><circle cx={960} cy={620} r={800} fill="url(#vr-d)" opacity={0.85} /></> : null}
        <rect x={-300} y={-300} width={2520} height={1700} fill="#0d1428" opacity={0.18} />{f < 0 ? <Chan /> : null}</Svg>
      {kieu === 'mot' || kho ? null : <Mua k="vr" mo={0.3} />}
    </>
  );
};

// ---------------------------------------------------------------- bố cõng: hai người một khối, đi từ x0 tới x1. be: cõng Ngần hồi bé
export const Cong: React.FC<{x: number; den?: number; s?: number; y?: number; dai?: number; be?: boolean; guc?: boolean; bieu?: BieuCam}> = ({x, den = x, s = 1.2, y = 1010, dai = 150, be, guc, bieu = 'met'}) => {
  const f = useCurrentFrame(), di = den !== x, nhac = guc && f > 60 && f < 74 ? -12 * Math.sin(((f - 60) / 14) * Math.PI) : 0, t: [number, number, number] | undefined = di ? [0, den, dai] : undefined, b = be ? 0.92 : 0.94;
  return <><Phu style={{transform: `translateY(${nhac + (di ? 3 * Math.sin(f / 4) : 0)}px)`}}><Ai vai={be ? 'ld008-ngan-be' : 'ld008-ba'} x={x - 88 * s} y={y - (be ? 176 : 116) * s} s={s * b} di={t ? [0, den - 88 * s, dai] : undefined} bieu={be ? 'vui' : 'nham'} quay={0.4} tu="treo" /></Phu><Ai vai={be ? 'ld008-bo-tre' : 'ld008-bo-uot'} x={x} y={y} s={s} di={t} bieu={bieu} quay={0.5} tayT={44} tayP={44} /></>;
};

// ---------------------------------------------------------------- chương 8
export const ViLan: React.FC = () => { const f = useCurrentFrame(), t = (f % 64) / 64; return <><MatSauViCan sang chu={[-60, -60, -60]} /><TayTronCan x={700 + 560 * t} y={520 + 10 * Math.sin(f / 5)} s={0.72} xoay={-12} da={DA_BO} mauTay={AO_BO} seed="vi-lan" /></>; };
const CaKho: React.FC = () => <g><E x={0} y={8} a={170} b={84} f="#dfe5e6" n={7} /><E x={0} y={0} a={140} b={64} f="#7a3f1e" n={5} /><P d="M -108 0 Q -40 -56 50 -14 L 104 -44 L 96 34 L 50 12 Q -40 48 -108 0 Z" f="#b06a34" n={7} /><circle cx={-70} cy={-8} r={7} fill={V} /><path d="M -30 -24 q 12 24 0 46 M 6 -26 q 12 24 0 48" stroke="#6b3818" strokeWidth={6} fill="none" /><path d="M -20 46 h 26 M 60 40 h 20 M -90 34 h 18" stroke="#4f8f3a" strokeWidth={9} strokeLinecap="round" /></g>;
export const MamCa: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 4, 18); return <MamHaiBat><g transform={`translate(1290 ${372 - (1 - p) * 60}) scale(0.72)`} opacity={p}><CaKho /></g></MamHaiBat>; };
// bóng một người đàn bà tóc buộc thấp ngả xuống mâm, cạnh đôi đũa dài
export const MamLua: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 6, 40); return <MamHaiBat noi="dai"><g transform="translate(900 1330) rotate(-5) scale(1.55)" opacity={0.42 * p} fill="#1c1218"><path d="M -150 -330 A 150 150 0 1 1 62 -194 Q 0 -170 -62 -194 A 150 150 0 0 1 -150 -330 Z M 120 -300 a 62 62 0 1 1 60 60 Z" /><path d="M -230 60 Q -220 -170 0 -186 Q 220 -170 230 60 Z" /></g></MamHaiBat>; };
export const DuaCham: React.FC<{go?: boolean}> = ({go}) => { const f = useCurrentFrame(); return <Svg><MatGach f="#6b4a3a" /><circle cx={960} cy={480} r={820} fill="#ffcf7a" opacity={0.1} /><E x={960} y={820} a={900} b={250} f="#b9bdc0" n={11} />{[[560, 1.0, '#9a6636', 620, 0], [1360, 1.0, '#f7ecd0', 420, 16]].map(([x, s, m, d, t0], i) => { const t = go ? (f + (t0 as number)) % 32 : 99, c = go ? Math.max(0, 1 - Math.abs(t - 8) / 7) : 0.5 + 0.5 * Math.sin(f / 9 + i * 2); return <g key={i} transform={`translate(${x} 700) scale(${2.1 * (s as number)})`}><Bat com /><g transform={`translate(${20 - 0.04 * (d as number)} ${-66 + 14 * c}) rotate(${-24 + 5 * c})`}><DoiDua dai={(d as number) / 1.7} f={m as string} day={13} /></g>{go && t >= 8 && t < 24 ? [0, 1].map((k) => <path key={k} d={`M ${-130 - k * 26} ${-60 - k * 14} q -26 40 0 84 M ${130 + k * 26} ${-60 - k * 14} q 26 40 0 84`} stroke="#ffe0a0" strokeWidth={6} fill="none" opacity={1 - (t - 8) / 16} strokeLinecap="round" />) : null}</g>; })}</Svg>; };
// năm người mất: ba ảnh thờ, thêm Hòa và Lụa; du: hiện đủ năm
export const NamNguoi: React.FC<{du?: boolean}> = ({du}) => {
  const f = useCurrentFrame(), ds: [string, string][] = [['dv-ong-do-nho', 'THÁNG GIÊNG'], ['dv-ba-cu-mom', 'THÁNG BA'], ['dv-cu-ong-chong-gay', 'THÁNG SÁU'], ['ld008-hoa', 'HÒA'], ['ld008-lua', 'LỤA']];
  return <><Svg><Nen f="#5b3c2a" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M ${-160 + i * 150} -300 V 800`} stroke="#432a1d" strokeWidth={5} />)}<R x={-300} y={790} w={2520} h={60} f="#a8764a" /><rect x={-300} y={850} width={2520} height={560} fill="#7a5030" /><circle cx={960} cy={480} r={900} fill="#ffcf7a" opacity={0.1} /></Svg>
    {ds.map(([vai, t], i) => { const x = 270 + i * 345, p = i < 3 ? 1 : du ? tienDo(f, (i - 3) * 10, (i - 3) * 10 + 12) : 0; return <React.Fragment key={vai}><div style={{position: 'absolute', left: x - 125, top: 360, width: 250, height: 330, background: '#d3cbb8', border: '18px solid #5b3a22', outline: `6px solid ${V}`, boxSizing: 'border-box', overflow: 'hidden', filter: 'sepia(0.5) saturate(0.8)', opacity: p, transform: `translateY(${(1 - p) * -40}px)`}}><Ai vai={vai} x={107} y={i === 3 ? 500 : 560} s={i === 3 ? 1.24 : 1.26} as={null} bieu={i > 2 ? 'nheNhom' : 'thuong'} /></div><div style={{position: 'absolute', left: x - 170, width: 340, top: 716, textAlign: 'center', fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontWeight: 800, fontSize: 38, color: '#ffe9b8', opacity: p}}>{t}</div></React.Fragment>; })}
    <Svg>{[270, 615, 960, 1305, 1650].map((x, i) => <g key={x} opacity={i < 3 || du ? 1 : 0}><g transform={`translate(${x} 930)`}><path d="M 0 -40 V -120" stroke="#8a3a2a" strokeWidth={8} /><circle cy={-122} r={8} fill="#ff7a2a" /><P d="M -46 -44 Q -40 0 -18 4 H 18 Q 40 0 46 -44 Z" f="#dfe5e6" n={6} /></g></g>)}{du ? <Chu x={960} y={230} co={150} mau="#ffe9b8" o={tienDo(f, 4, 14)}>năm người</Chu> : <Chu x={960} y={230} co={150} mau="#ffe9b8" o={tienDo(f, 10, 24)}>bốn đám giỗ</Chu>}</Svg></>;
};
export const BiaCan: React.FC = () => { const f = useCurrentFrame(); return <><Svg><Nen f="#a9c7d4" /><rect x={-300} y={700} width={2520} height={700} fill="#86a05c" /><P d="M 560 1000 V 300 Q 960 -20 1360 300 V 1000 Z" f="#c3bfb4" n={13} /><P d="M 620 960 V 340 Q 960 80 1300 340 V 960 Z" f="#b3aea2" n={6} /><Chu x={960} y={500} co={106} mau="#5b2320" o={tienDo(f, 4, 18)}>Trần Văn Hòa</Chu><Chu x={960} y={650} co={76} mau="#5b2320" o={tienDo(f, 16, 30)}>làng Vực</Chu><Chu x={960} y={780} co={76} mau="#5b2320" o={tienDo(f, 24, 38)}>hưởng dương 9 tuổi</Chu><rect x={440} y={990} width={1040} height={60} fill="#8f8a80" stroke={V} strokeWidth={11} /></Svg></>; };
export const ChuoiGa: React.FC = () => <g><P d="M -10 -150 Q 0 -170 14 -150 L 10 -20 H -6 Z" f="#6d7a3a" n={5} />{[0, 1, 2, 3].map((r) => [-1, 0, 1].map((k) => <path key={`${r}${k}`} d={`M ${k * 16} ${-120 + r * 28} q ${k * 26 || 5} 6 ${k * 34 || 4} 28`} stroke={V} strokeWidth={24} strokeLinecap="round" fill="none" />))}{[0, 1, 2, 3].map((r) => [-1, 0, 1].map((k) => <path key={`${r}${k}v`} d={`M ${k * 16} ${-120 + r * 28} q ${k * 26 || 5} 6 ${k * 34 || 4} 28`} stroke={r % 2 ? '#9bb24a' : '#b3c65a'} strokeWidth={15} strokeLinecap="round" fill="none" />))}<g transform="translate(-92 -58)"><P d="M -40 10 Q -52 -34 -10 -36 Q 26 -34 40 -66 Q 60 -72 58 -46 Q 56 6 16 22 Q -20 30 -40 10 Z" f="#b5542a" n={5} /><P d="M -36 0 Q -84 -10 -76 -56 Q -60 -30 -30 -26 Z" f="#2f4a3a" n={5} /><path d="M 40 -68 q 6 -18 14 -4 q 8 -14 12 4" fill="#d8362a" stroke={V} strokeWidth={4} /><circle cx={49} cy={-54} r={3.5} fill={V} /><path d="M 60 -52 l 14 5 l -14 5 Z" fill="#e8b03a" stroke={V} strokeWidth={3} /></g></g>;
export const GocKet: React.FC<{chu: string[]}> = ({chu}) => { const f = useCurrentFrame(), k = tienDo(f, 4, 20); return <><Svg><defs><radialGradient id="gk"><stop offset="0" stopColor="#8a5a34" /><stop offset="1" stopColor="#1d1a22" /></radialGradient></defs><Nen f="#1d1a22" /><circle cx={520} cy={560} r={820} fill="url(#gk)" /><rect x={-300} y={850} width={2520} height={560} fill="#5e3d24" stroke={V} strokeWidth={8} /><E x={500} y={850} a={400} b={64} f="#b9bdc0" n={8} />{[330, 660].map((x, i) => <g key={x} transform={`translate(${x} 760) scale(1.15)`}><Bat com /><g transform="translate(10 -62) rotate(-16)"><DoiDua dai={i ? 210 : 320} f={i ? '#f7ecd0' : '#9a6636'} /></g></g>)}{[330, 660].map((x, i) => <path key={x} d={`M ${x} 640 q ${22 * Math.sin(f / 15 + i)} -60 0 -120 q ${-22 * Math.sin(f / 17 + i)} -50 0 -110`} stroke="#fff" strokeWidth={11} opacity={0.22} fill="none" strokeLinecap="round" />)}</Svg><div style={{position: 'absolute', left: 1000, top: 300, width: 900, fontFamily: '"Be Vietnam Pro", "Helvetica Neue", Helvetica, Arial, sans-serif', fontWeight: 700, color: '#f6ecd6', fontSize: 60, lineHeight: 1.4, whiteSpace: 'nowrap', opacity: k, transform: `translateY(${16 * (1 - k)}px)`}}>{chu.map((c) => <div key={c}>{c}</div>)}</div></>; };
export const NuocDang: React.FC = () => { const f = useCurrentFrame(), y = 1100 - 420 * tienDo(f, 10, 80); return <Svg><path d={`M -300 ${y} q 80 -22 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 t 160 0 V 1500 H -300 Z`} fill="#2f5872" opacity={0.55} stroke="#bcd9e8" strokeWidth={6} /></Svg>; };
export const BongToi: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 0, 70); return <Svg><defs><linearGradient id="bt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0a0e1c" stopOpacity={0.92} /><stop offset="0.75" stopColor="#0a0e1c" stopOpacity={0.75} /><stop offset="1" stopColor="#0a0e1c" stopOpacity={0} /></linearGradient></defs><rect x={-2700 + 2300 * p} y={-300} width={2700} height={1700} fill="url(#bt)" /></Svg>; };
export {AO_ME};
