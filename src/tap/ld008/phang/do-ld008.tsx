// Đồ vẽ riêng cho ld008 (Bốn đám giỗ). Nét phẳng, viền V như nhân vật, màu phẳng.
// Đồ cận cảnh vẽ thẳng trên khung 1920 x 1080 (bọc <Svg>), đồ đặt trong cảnh có gốc ở giữa đáy.
import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {useNhip, type Tg} from '../../../hoat-hinh/phang/nhip';
import type {ThemCtx} from '../../../hoat-hinh/phang/nhip';

export const V = '#1b1414';
export const DA_NGAN = '#f5d5b8', DA_BA = '#c99a72', AO_NGAN = '#d6a548', AO_BA = '#7a5a3e', AO_BO = '#7f97ad';
const GO = '#8a5a34', GO_TOI = '#5b3a22', GO_SANG = '#b98a56', TRE = '#d2b06c';

export const Svg: React.FC<{children: React.ReactNode; mo?: number}> = ({children, mo = 1}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: mo, overflow: 'visible'}}>{children}</svg>
);
export const P: React.FC<{d: string; f?: string; n?: number; o?: number; v?: string}> = ({d, f = 'none', n = 6, o = 1, v = V}) => (
  <path d={d} fill={f} stroke={v} strokeWidth={n} strokeLinejoin="round" strokeLinecap="round" opacity={o} />
);
export const E: React.FC<{x: number; y: number; a: number; b: number; f: string; n?: number; o?: number}> = ({x, y, a, b, f, n = 6, o = 1}) => (
  <ellipse cx={x} cy={y} rx={a} ry={b} fill={f} stroke={n ? V : 'none'} strokeWidth={n} opacity={o} />
);
export const R: React.FC<{x: number; y: number; w: number; h: number; f: string; r?: number; n?: number}> = ({x, y, w, h, f, r = 0, n = 6}) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={V} strokeWidth={n} strokeLinejoin="round" />
);
export const tienDo = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ease});
export const rd = random;

// Mặt bàn, mặt chiếu, gạch hiên phủ kín khung cho các cảnh nhìn từ trên
export const MatGach: React.FC<{f?: string}> = ({f = '#7d5647'}) => (
  <g>
    <rect x={-300} y={-300} width={2520} height={1680} fill={f} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M -300 ${-200 + i * 210} H 2220`} stroke="#4a3029" strokeWidth={6} opacity={0.6} />)}
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M ${-260 + i * 230} -300 V 1380`} stroke="#4a3029" strokeWidth={6} opacity={0.6} />)}
  </g>
);

// ---------------------------------------------------------------- các món trên mâm (nhìn chếch từ trên), gốc ở tâm món
export const DiaComChay: React.FC<{hanh?: number}> = ({hanh = 1}) => (
  <g>
    <E x={0} y={14} a={236} b={158} f="#cfc9b8" /><E x={0} y={0} a={236} b={158} f="#f1ece0" /><E x={0} y={0} a={178} b={114} f="#e2dccc" n={3} />
    <P d="M -158 -14 Q -150 -78 -84 -84 L -30 -98 Q 34 -106 92 -82 Q 158 -60 160 -8 Q 164 46 104 66 L 34 84 Q -40 94 -96 70 Q -158 50 -158 -14 Z" f="#d99a45" />
    <P d="M -158 -14 Q -150 -78 -84 -84 L -70 -62 Q -122 -52 -128 -8 Q -128 36 -84 58 L -96 70 Q -158 50 -158 -14 Z" f="#b9742c" n={0} />
    {Array.from({length: 54}, (_, i) => { const a = rd(`cc-a${i}`) * 6.28, r = Math.sqrt(rd(`cc-r${i}`)); return <ellipse key={i} cx={Math.cos(a) * r * 132} cy={-8 + Math.sin(a) * r * 70} rx={9} ry={5} transform={`rotate(${rd(`cc-x${i}`) * 180} ${Math.cos(a) * r * 132} ${-8 + Math.sin(a) * r * 70})`} fill={i % 3 ? '#f0c479' : '#9b5c22'} opacity={0.9} />; })}
    <P d="M -40 -96 L -18 -34 L -60 8 L -30 88 M -18 -34 L 60 -20 L 160 -8" n={5} v="#6e3f17" />
    <g opacity={hanh}>{Array.from({length: 30}, (_, i) => { const a = rd(`ha-${i}`) * 6.28, r = Math.sqrt(rd(`hr-${i}`)); return <rect key={i} x={Math.cos(a) * r * 124 - 9} y={-12 + Math.sin(a) * r * 64 - 5} width={18} height={9} rx={4} fill={i % 2 ? '#4f8f3a' : '#86b954'} stroke="#2f5a26" strokeWidth={2} transform={`rotate(${rd(`hx-${i}`) * 180} ${Math.cos(a) * r * 124} ${-12 + Math.sin(a) * r * 64})`} />; })}
      <ellipse cx={-30} cy={-40} rx={46} ry={12} fill="#fff" opacity={0.28} /></g>
  </g>
);
const DiaTrung: React.FC = () => (
  <g><E x={0} y={9} a={112} b={74} f="#cfc9b8" /><E x={0} y={0} a={112} b={74} f="#f1ece0" /><E x={0} y={0} a={78} b={48} f="#e2dccc" n={3} />
    <ellipse cx={0} cy={-18} rx={56} ry={42} fill="#fbf6ea" stroke={V} strokeWidth={6} transform="rotate(-14 0 -18)" /><ellipse cx={-18} cy={-34} rx={18} ry={9} fill="#fff" /></g>
);
export const Bat: React.FC<{com?: boolean}> = ({com}) => (
  <g><P d="M -104 -8 Q -96 82 -40 96 H 40 Q 96 82 104 -8 Z" f="#dfe5e6" /><path d="M -88 30 Q 0 62 88 30" stroke="#5b7fa6" strokeWidth={7} fill="none" /><E x={0} y={-10} a={106} b={56} f="#f2f4f1" /><E x={0} y={-6} a={86} b={42} f={com ? '#fbf8ef' : '#c9d0d0'} n={3} /></g>
);
// một đôi đũa nằm ngang, gốc ở giữa
export const DoiDua: React.FC<{dai: number; f?: string; day?: number; sang?: boolean}> = ({dai, f = '#9a6636', day = 13, sang}) => (
  <g>
    {sang ? <rect x={-dai / 2 - 26} y={-42} width={dai + 52} height={90} rx={44} fill="#ffe9a8" opacity={0.42} /> : null}
    {[-14, 14].map((y, i) => <path key={y} d={`M ${-dai / 2} ${y - day / 2} L ${dai / 2} ${y - day / 3.4 + (i ? -4 : 4)} V ${y + day / 3.4 + (i ? -4 : 4)} L ${-dai / 2} ${y + day / 2} Z`} fill={f} stroke={V} strokeWidth={5} strokeLinejoin="round" />)}
  </g>
);
const MauDua = {dai: '#9a6636', ngan: '#f3e6c4'};

// MÂM HAI BÁT nhìn từ trên. moc: khung hiện của [cơm cháy, trứng, hai bát, đũa dài, đũa ngắn]; noi: đôi đũa đang nhắc tới
export const MamHaiBat: React.FC<{moc?: number[]; noi?: 'ngan' | 'dai'; children?: React.ReactNode}> = ({moc, noi, children}) => {
  const f = useCurrentFrame();
  const hien = (i: number) => { const p = moc ? tienDo(f, moc[i], moc[i] + 9) : 1; return {opacity: p, transform: `translateY(${(1 - p) * -46}px)`}; };
  const mo = noi ? 0.5 : 1;
  return (
    <Svg>
      <MatGach />
      <E x={960} y={590} a={660} b={440} f="rgba(0,0,0,0.35)" n={0} />
      <E x={960} y={556} a={650} b={432} f="#8d9196" /><E x={960} y={540} a={650} b={432} f="#b9bdc0" /><E x={960} y={544} a={586} b={378} f="#a4a9ad" n={4} />
      <path d="M 480 420 Q 620 240 900 206" stroke="#fff" strokeWidth={12} opacity={0.35} fill="none" strokeLinecap="round" />
      <g opacity={mo}>
        <g style={hien(0)}><g transform="translate(690 480)"><DiaComChay /></g></g>
        <g style={hien(1)}><g transform="translate(1040 330)"><DiaTrung /></g></g>
        <g style={hien(2)}><g transform="translate(980 590)"><Bat /></g><g transform="translate(1290 520)"><Bat /></g></g>
      </g>
      <g style={hien(3)} opacity={noi === 'ngan' ? mo : 1}><g transform="translate(900 790) rotate(-3)"><DoiDua dai={500} f={MauDua.dai} day={17} sang={noi === 'dai'} /></g></g>
      <g style={hien(4)} opacity={noi === 'dai' ? mo : 1}><g transform="translate(1326 712) rotate(-8)"><DoiDua dai={270} f={MauDua.ngan} day={15} sang={noi === 'ngan'} /></g></g>
      {children}
    </Svg>
  );
};

// Hai mâm giỗ của nhà người ta: mâm người già (thịt mỏng, canh nhừ), mâm ông hay uống (chén rượu đầy, chén nước chấm vơi)
export const MamNguoiTa: React.FC<{kieu: 'gia' | 'ruou'}> = ({kieu}) => {
  const f = useCurrentFrame();
  const Chen: React.FC<{muc: number; mau: string}> = ({muc, mau}) => (
    <g><P d="M -92 -30 Q -86 66 -40 84 H 40 Q 86 66 92 -30 Z" f="#eef0ec" /><E x={0} y={-32} a={94} b={44} f="#dfe3df" /><ellipse cx={0} cy={-32 + (1 - muc) * 34} rx={84 - (1 - muc) * 22} ry={36 - (1 - muc) * 13} fill={mau} />{muc > 0.95 ? <path d="M -60 -44 Q 0 -66 50 -50" stroke="#fff" strokeWidth={7} opacity={0.8} fill="none" strokeLinecap="round" /> : null}</g>
  );
  return (
    <Svg>
      <MatGach f="#7a5a3a" />
      <E x={960} y={556} a={680} b={440} f="#8a5f2c" /><E x={960} y={540} a={680} b={440} f="#b98740" /><E x={960} y={544} a={610} b={384} f="#a87935" n={4} />
      {kieu === 'gia' ? (
        <>
          <g transform="translate(690 520)"><E x={0} y={12} a={240} b={160} f="#cfc9b8" /><E x={0} y={0} a={240} b={160} f="#f1ece0" />
            {Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${-150 + i * 30} ${Math.abs(i - 5) * 5 - 12}) rotate(${-10 + i * 2})`}><rect x={-22} y={-62} width={46} height={118} rx={14} fill="#f0d3b8" stroke={V} strokeWidth={4} /><rect x={-22} y={-62} width={46} height={26} rx={12} fill="#c98a5c" /></g>)}</g>
          <g transform="translate(1210 560)"><P d="M -200 -20 Q -186 110 -80 136 H 80 Q 186 110 200 -20 Z" f="#dfe5e6" /><E x={0} y={-24} a={204} b={104} f="#f2f4f1" /><E x={0} y={-18} a={176} b={84} f="#d9b56a" n={4} />
            {[[-90, -30, '#e08a3c'], [-20, -56, '#f0e2b8'], [60, -20, '#e08a3c'], [-40, 8, '#6f9a4a'], [96, -44, '#f0e2b8'], [16, -4, '#6f9a4a']].map(([x, y, c], i) => <ellipse key={i} cx={x as number} cy={y as number} rx={30} ry={17} fill={c as string} stroke={V} strokeWidth={4} />)}
            {[-70, 0, 70].map((x, i) => <path key={x} d={`M ${x} ${-90 - ((f * 1.4 + i * 26) % 80)} q 22 -34 0 -62 q -20 -28 4 -56`} stroke="#fff" strokeWidth={9} opacity={0.32} fill="none" strokeLinecap="round" />)}</g>
        </>
      ) : (
        <>
          <g transform="translate(700 420)"><E x={0} y={12} a={210} b={130} f="#cfc9b8" /><E x={0} y={0} a={210} b={130} f="#f1ece0" />
            <P d="M -130 10 Q -120 -70 -20 -76 Q 110 -80 132 0 Q 110 56 0 60 Q -110 60 -130 10 Z" f="#d9a04e" /><P d="M -60 -50 Q -20 0 -50 46 M 20 -68 Q 50 -10 26 50" n={5} /></g>
          <g transform="translate(860 700) scale(1.24)"><Chen muc={1} mau="#f7f3dc" /></g>
          <g transform="translate(1230 660) scale(1.24)"><Chen muc={0.35} mau="#8a4a1e" /></g>
          <g transform="translate(1210 360)"><P d="M -56 90 V -30 Q -56 -66 -22 -76 V -130 H 22 V -76 Q 56 -66 56 -30 V 90 Z" f="#7ea08c" /><P d="M -20 -130 H 20 V -166 H -20 Z" f="#d8c9a0" /><path d="M -34 -20 V 70" stroke="#fff" strokeWidth={9} opacity={0.35} strokeLinecap="round" /></g>
        </>
      )}
    </Svg>
  );
};

// Mâm nhỏ nhìn ngang, đặt trên hiên hoặc bưng. Gốc ở giữa đáy; rộng 210. trong: chưa có gì
export const MamNho: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <E x={0} y={-10} a={112} b={17} f="#8d9196" n={4} /><E x={0} y={-16} a={112} b={17} f="#c3c7ca" n={4} />
    <E x={-52} y={-26} a={40} b={10} f="#f1ece0" n={3.5} /><P d="M -84 -28 Q -78 -44 -52 -44 Q -24 -44 -20 -28 Z" f="#d99a45" n={3.5} /><path d="M -70 -38 h 8 M -52 -41 h 8 M -36 -37 h 7" stroke="#4f8f3a" strokeWidth={4} strokeLinecap="round" />
    <E x={2} y={-34} a={11} b={13} f="#fbf6ea" n={3.5} />
    {[34, 76].map((x) => <g key={x} transform={`translate(${x} -16)`}><P d="M -19 -22 Q -16 0 -8 2 H 8 Q 16 0 19 -22 Z" f="#dfe5e6" n={3.5} /><E x={0} y={-22} a={19} b={5} f="#f2f4f1" n={3} /></g>)}
    <path d="M 4 -10 L 62 -14" stroke={V} strokeWidth={8} strokeLinecap="round" /><path d="M 4 -10 L 62 -14" stroke="#9a6636" strokeWidth={4} strokeLinecap="round" />
    <path d="M 72 -8 L 102 -12" stroke={V} strokeWidth={8} strokeLinecap="round" /><path d="M 72 -8 L 102 -12" stroke="#f3e6c4" strokeWidth={4} strokeLinecap="round" />
  </g>
);

// Bài vị bọc khăn đỏ cỡ thật, gốc giữa đáy, cao 84; mo: đã gỡ khăn
export const BaiViNho: React.FC<{mo?: boolean; uot?: boolean}> = ({mo, uot}) => mo ? (
  <g><P d="M -22 0 V -62 Q 0 -80 22 -62 V 0 Z" f={GO_SANG} n={4.5} /><path d="M -8 -56 V -12 M 2 -58 V -10 M 11 -54 V -20" stroke="#2a1c18" strokeWidth={3} strokeLinecap="round" strokeDasharray="7 5" /></g>
) : (
  <g><P d="M -30 0 Q -34 -40 -22 -66 Q -8 -88 4 -84 Q 24 -82 26 -58 Q 34 -28 30 0 Z" f={uot ? '#86191f' : '#b3262b'} n={4.5} /><P d="M -20 -54 Q 0 -40 24 -58 M -8 -46 Q -14 -20 -10 -2 M 12 -48 Q 16 -24 12 -2" n={3} v="#5e1216" /><P d="M -6 -84 L -20 -100 L 0 -94 L 16 -102 L 8 -84 Z" f={uot ? '#86191f' : '#b3262b'} n={4} /></g>
);
// Bát gạo cắm ba nén nhang cỡ thật; chay: mấy nén còn đỏ
export const NhangNho: React.FC<{chay?: number}> = ({chay = 3}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[-9, 0, 9].map((x, i) => { const do_ = i < chay; return <g key={x}><path d={`M ${x * 0.5} -22 L ${x} -78`} stroke="#8a3a2a" strokeWidth={3.4} /><circle cx={x} cy={-79} r={3.6} fill={do_ ? '#ff7a2a' : '#6b6460'} />{do_ ? <><circle cx={x} cy={-79} r={9} fill="#ff9a4a" opacity={0.35 + 0.12 * Math.sin(f / 5 + i)} /><path d={`M ${x} -86 q ${7 * Math.sin(f / 16 + i)} -20 0 -40 q ${-9 * Math.sin(f / 19 + i)} -20 3 -42`} stroke="#d8dade" strokeWidth={3} opacity={0.4} fill="none" /></> : null}</g>; })}
      <P d="M -26 -24 Q -22 0 -10 2 H 10 Q 22 0 26 -24 Z" f="#dfe5e6" n={4} /><E x={0} y={-24} a={26} b={7} f="#fbf8ef" n={3.5} />
    </g>
  );
};

// ---------------------------------------------------------------- ba ảnh thờ, chỗ thứ tư để trống. sang: khung ảnh sáng lên của từng ảnh
export const BaAnhTho: React.FC<{sang?: number[]; ten?: boolean}> = ({sang, ten}) => {
  const f = useCurrentFrame();
  const ds: [string, string, number][] = [['dv-ong-do-nho', 'THÁNG GIÊNG', 360], ['dv-ba-cu-mom', 'THÁNG BA', 760], ['dv-cu-ong-chong-gay', 'THÁNG SÁU', 1160]];
  return (
    <>
      <Svg>
        <rect x={-200} y={-200} width={2320} height={1480} fill="#3a271e" />
        {Array.from({length: 16}, (_, i) => <path key={i} d={`M ${-160 + i * 150} -200 V 850`} stroke="#241610" strokeWidth={5} opacity={0.7} />)}
        <R x={-200} y={800} w={2320} h={60} f="#8a5a34" /><rect x={-200} y={860} width={2320} height={420} fill="#5b3a22" />
      </Svg>
      {ds.map(([vai, , x], i) => {
        const p = sang ? tienDo(f, sang[i], sang[i] + 12) : 0.42;
        return (
          <div key={vai} style={{position: 'absolute', left: x - 145, top: 330, width: 290, height: 380, background: '#c9c2b2', border: `20px solid ${GO_TOI}`, outline: `6px solid ${V}`, boxSizing: 'content-box', overflow: 'hidden', filter: `grayscale(0.85) brightness(${0.42 + 0.58 * p})`}}>
            <NguoiPhang x={145} y={640} s={1.42} vai={vai} seed={`tho-${i}`} bieu={[[0, 'thuong']]} anhSang={null} vienSang="rgba(0,0,0,0)" />
          </div>
        );
      })}
      <Svg>
        <defs><radialGradient id="nen-tho"><stop offset="0" stopColor="#ffb45a" stopOpacity={0.8} /><stop offset="1" stopColor="#ffb45a" stopOpacity={0} /></radialGradient></defs>
        {ds.map(([, , x], i) => {
          const p = sang ? tienDo(f, sang[i], sang[i] + 12) : 0.3;
          return <g key={x}><rect x={x + 196} y={690} width={26} height={110} rx={5} fill="#b3262b" stroke={V} strokeWidth={5} /><g opacity={p}><circle cx={x + 209} cy={650} r={260} fill="url(#nen-tho)" opacity={0.6 + 0.06 * Math.sin(f / 4 + i)} /><path d={`M ${x + 209} 688 q -20 -22 0 -${54 + 5 * Math.sin(f / 3 + i)} q 20 34 0 54 Z`} fill="#ffb03a" stroke="#d9641e" strokeWidth={4} /></g></g>;
        })}
        {/* chỗ thứ tư: vệt vuông sạch bụi, một cái đinh */}
        <rect x={1410} y={310} width={330} height={420} fill="#4d3529" stroke="#6b4c3a" strokeWidth={5} strokeDasharray="26 20" />
        <circle cx={1575} cy={350} r={9} fill="#a9adb4" stroke={V} strokeWidth={4} />
        <text x={1575} y={590} textAnchor="middle" fontSize={190} fontFamily={chuTay} fontWeight={700} fill="#8a6a55" opacity={0.75}>?</text>
      </Svg>
      {ten ? ds.map(([, t, x], i) => <div key={t} style={{position: 'absolute', left: x - 200, width: 400, top: 230, textAlign: 'center', fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontWeight: 800, fontSize: 42, letterSpacing: 2, color: '#f3e3bd', opacity: tienDo(f, (sang ?? [0, 0, 0])[i], (sang ?? [0, 0, 0])[i] + 10)}}>{t}</div>) : null}
    </>
  );
};

// ---------------------------------------------------------------- bàn tay bà nắm vạt áo bố
export const TayNamAo: React.FC = () => {
  const f = useCurrentFrame(), keo = tienDo(f, 4, 26);
  return (
    <>
      <Svg>
        <path d={`M 760 -200 H 2120 V 1280 H 880 Q 800 900 ${770 - 50 * keo} 640 Q 740 300 760 -200 Z`} fill={AO_BO} stroke={V} strokeWidth={10} />
        <path d="M 1500 -200 V 1280" stroke={V} strokeWidth={6} opacity={0.5} />{[120, 470, 820].map((y) => <circle key={y} cx={1536} cy={y} r={20} fill="#e6e2d6" stroke={V} strokeWidth={6} />)}
        {[[1080, 330], [1190, 520], [1190, 720], [1060, 890]].map(([x, y], i) => <path key={i} d={`M ${800 - 40 * keo} 640 Q ${(x + 780) / 2} ${(y + 640) / 2 - 30} ${x + 60 * keo} ${y}`} stroke="#4f657a" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.4 + 0.5 * keo} />)}
        {Array.from({length: 22}, (_, i) => <ellipse key={i} cx={900 + rd(`mc-${i}`) * 900} cy={rd(`mcy-${i}`) * 1080} rx={11} ry={5} fill="#e3b878" stroke="#8a5a34" strokeWidth={2} transform={`rotate(${rd(`mcr-${i}`) * 180} ${900 + rd(`mc-${i}`) * 900} ${rd(`mcy-${i}`) * 1080})`} />)}
      </Svg>
      <TayTronCan x={760 - 46 * keo} y={650} s={1.05} xoay={-84} da={DA_BA} mauTay={AO_BA} seed="ba-nam" run={[[20, 400]]} />
      <Svg><path d={`M ${800 - 46 * keo} 560 q 74 44 70 96 q -6 60 -74 92`} stroke={V} strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M ${716 - 46 * keo} 600 q 30 6 58 0 M ${706 - 46 * keo} 650 q 34 6 62 0`} stroke="#8f6a4a" strokeWidth={6} fill="none" strokeLinecap="round" /></Svg>
    </>
  );
};

// ---------------------------------------------------------------- bếp: đĩa cơm cháy phết mỡ hành, ống đũa, so đũa
export const PhetMoHanh: React.FC = () => {
  const f = useCurrentFrame(), p = tienDo(f, 6, 64), x = 700 + 520 * p, y = 470 + 46 * Math.sin(f / 5);
  return (
    <>
      <Svg><MatGach f="#6a4c32" /><g transform="translate(960 610) scale(2.35)"><DiaComChay hanh={0.15 + 0.85 * p} /></g>
        {[-150, 20, 190].map((d, i) => <path key={d} d={`M ${960 + d} ${360 - ((f * 1.8 + i * 40) % 120)} q 40 -60 0 -120 q -36 -50 6 -110`} stroke="#fff" strokeWidth={14} opacity={0.22} fill="none" strokeLinecap="round" />)}
        <g transform={`translate(${x} ${y}) rotate(24)`}><path d="M 0 0 L 40 -330" stroke={V} strokeWidth={34} strokeLinecap="round" /><path d="M 0 0 L 40 -330" stroke="#a9adb4" strokeWidth={21} strokeLinecap="round" /><E x={-6} y={26} a={56} b={74} f="#c3c7ca" n={8} /><ellipse cx={-6} cy={34} rx={36} ry={46} fill="#7da64c" opacity={0.85} /></g></Svg>
      <TayTronCan x={x + 176} y={y - 300} s={0.72} xoay={42} da={DA_NGAN} mauTay={AO_NGAN} seed="phet" />
    </>
  );
};
export const OngDua: React.FC = () => (
  <Svg>
    <E x={960} y={1010} a={330} b={46} f="rgba(0,0,0,0.4)" n={0} />
    {[[-120, -16, 420], [-84, -9, 470], [-40, -5, 440], [96, 9, 460], [130, 15, 430], [60, 6, 480]].map(([x, r, h], i) => <g key={i} transform={`translate(${960 + x} 640) rotate(${r})`}><rect x={-13} y={-h} width={26} height={h + 80} rx={8} fill={i % 2 ? '#8a5a34' : '#7a4c2a'} stroke={V} strokeWidth={7} /></g>)}
    {[[2, -3], [40, 3]].map(([x, r], i) => <g key={i} transform={`translate(${956 + x} 640) rotate(${r})`}><rect x={-15} y={-270} width={30} height={330} rx={8} fill="#f7ecd0" stroke={V} strokeWidth={7} /><path d="M -5 -250 V -20" stroke="#fff" strokeWidth={6} /><path d="M 6 -236 V 10" stroke="#d9c28e" strokeWidth={3} /></g>)}
    <P d="M 770 590 H 1150 L 1128 1000 Q 960 1034 792 1000 Z" f={TRE} n={9} /><E x={960} y={592} a={190} b={38} f="#3a2a1c" n={9} />
    <path d="M 779 590 Q 960 660 1141 590 L 1140 650 Q 960 712 782 650 Z" fill="#b8934c" stroke={V} strokeWidth={7} /><path d="M 830 700 V 984 M 900 716 V 1000 M 1040 716 V 1000 M 1096 700 V 984" stroke="#9a7738" strokeWidth={6} opacity={0.7} />
  </Svg>
);
export const SoDua: React.FC = () => {
  const f = useCurrentFrame(), p = tienDo(f, 4, 30);
  return (
    <>
      <Svg><MatGach f="#6a4c32" /><g transform="translate(960 420) scale(1.7)"><DoiDua dai={620} f={MauDua.dai} day={19} /></g><g transform={`translate(${680 + 40 * (1 - p)} ${680 + 90 * (1 - p)}) scale(1.7)`}><DoiDua dai={330} f={MauDua.ngan} day={17} /></g></Svg>
      <TayTronCan x={1120 + 60 * (1 - p)} y={720 + 90 * (1 - p)} s={0.92} xoay={118} da={DA_NGAN} mauTay={AO_NGAN} seed="so-dua" />
    </>
  );
};

// ---------------------------------------------------------------- ngăn tủ: bọc khăn đỏ
export const NganTu: React.FC = () => {
  const f = useCurrentFrame(), k = tienDo(f, 0, 20);
  return (
    <Svg>
      <rect x={-200} y={-200} width={2320} height={1480} fill={GO} /><path d="M -200 180 H 2120 M -200 930 H 2120" stroke={V} strokeWidth={9} />
      <g transform={`translate(0 ${(1 - k) * -120})`}>
        <R x={330} y={250} w={1260} h={560} f="#2c1a10" n={10} /><R x={390} y={300} w={1140} h={470} f="#4a2f1c" n={6} />
        <g transform="translate(960 760) scale(4.6)"><BaiViNho /></g>
        <R x={300} y={770} w={1320} h={190} f="#a8764a" n={10} /><E x={960} y={862} a={36} b={36} f="#e3b43c" n={8} />
      </g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#0c0a14" opacity={0.28 * (1 - k)} />
    </Svg>
  );
};

// Bài vị còn bọc khăn dựng ở chân cột, sau hai cái bát. uot: khung bắt đầu ngấm nước (nước nhỏ xuống gạch đỏ hồng)
export const KhanDuoiCot: React.FC<{uot?: number}> = ({uot}) => {
  const f = useCurrentFrame(), p = uot === undefined ? 0 : tienDo(f, uot, uot + 40);
  return (
    <Svg>
      <rect x={-200} y={-200} width={2320} height={980} fill="#1b2030" /><rect x={-200} y={760} width={2320} height={520} fill="#6e4a3c" />{[850, 960].map((y) => <path key={y} d={`M -200 ${y} H 2120`} stroke="#3f2820" strokeWidth={6} />)}
      <R x={900} y={-200} w={250} h={990} f={GO} n={10} /><rect x={1070} y={-195} width={75} height={980} fill="#000" opacity={0.16} /><R x={876} y={760} w={298} h={50} f={GO_TOI} n={9} />
      {p > 0 ? <ellipse cx={1010} cy={908} rx={330 * p} ry={52 * p} fill="#c4545c" opacity={0.75} /> : null}
      <g transform="translate(1010 880) scale(5.4)"><BaiViNho uot={p > 0.5} /></g>
      {p > 0 ? [0, 1, 2, 3].map((i) => { const t = ((f + i * 9) % 26) / 26; return <ellipse key={i} cx={900 + i * 72} cy={790 + 110 * t * t} rx={8} ry={14} fill="#d9626a" stroke="#7f1b1f" strokeWidth={3} opacity={p} />; }) : null}
      <g transform="translate(560 900) scale(1.35)"><Bat /></g><g transform="translate(1440 890) scale(1.35)"><Bat /></g>
    </Svg>
  );
};

// Ba nén nhang cận. tat: khung tắt của từng nén (bỏ trống: đang cháy). thap: khung que diêm chạm vào
export const BaNhang: React.FC<{tat?: (number | undefined)[]; thap?: boolean}> = ({tat = [], thap}) => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <defs><radialGradient id="than"><stop offset="0" stopColor="#ff9a4a" stopOpacity={0.9} /><stop offset="1" stopColor="#ff9a4a" stopOpacity={0} /></radialGradient></defs>
      {[-150, 0, 150].map((x, i) => {
        const chay = thap ? tienDo(f, 4 + i * 5, 9 + i * 5) : tat[i] === undefined ? 1 : 1 - tienDo(f, tat[i]!, tat[i]! + 5);
        const X = 960 + x, sau = tat[i] === undefined ? 0 : f - tat[i]!;
        return (
          <g key={x}>
            <path d={`M ${960 + x * 0.42} 850 L ${X} 330`} stroke={V} strokeWidth={25} strokeLinecap="round" /><path d={`M ${960 + x * 0.42} 850 L ${X} 330`} stroke="#a0482f" strokeWidth={14} strokeLinecap="round" />
            <circle cx={X} cy={322} r={19} fill={chay > 0.5 ? '#ff7a2a' : '#5e5854'} stroke={V} strokeWidth={6} />
            <circle cx={X} cy={322} r={150} fill="url(#than)" opacity={chay * (0.85 + 0.08 * Math.sin(f / 4 + i))} />
            <path d={`M ${X} 292 q ${34 * Math.sin(f / 18 + i)} -80 0 -150 q ${-40 * Math.sin(f / 21 + i)} -80 10 -180`} stroke="#dfe2e6" strokeWidth={11} opacity={0.34 * chay} fill="none" strokeLinecap="round" />
            {sau > 0 && sau < 40 ? <circle cx={X - sau * 5} cy={300 - sau * 3} r={16 + sau * 1.6} fill="#b9bcc2" opacity={0.5 * (1 - sau / 40)} /> : null}
          </g>
        );
      })}
      <P d="M 700 800 Q 720 1080 860 1130 H 1060 Q 1200 1080 1220 800 Z" f="#dfe5e6" n={10} /><E x={960} y={804} a={260} b={66} f="#f5f1e4" n={10} />
      {Array.from({length: 46}, (_, i) => { const a = rd(`g-${i}`) * 6.28, r = Math.sqrt(rd(`gr-${i}`)); return <ellipse key={i} cx={960 + Math.cos(a) * r * 226} cy={806 + Math.sin(a) * r * 48} rx={11} ry={6} fill="#fff" stroke="#c9bf9f" strokeWidth={2} />; })}
    </Svg>
  );
};

// ---------------------------------------------------------------- BÀI VỊ mặt trước
// moc: neo hiện của từng dòng (tính từ câu mở cảnh); bỏ trống thì chữ còn chìm trong bóng tối, chưa đọc được. noiTen: dòng tên đỏ lên
const DONG_BV: [string, number, number][] = [['Trần Văn Hòa', 330, 104], ['sinh mùng 9 tháng Hai', 500, 60], ['mất 22 tháng Tám', 640, 60], ['hưởng dương 9 tuổi', 780, 60]];
export const BaiViCan: React.FC<{moc?: Tg[]; noiTen?: boolean; tay?: boolean}> = ({moc, noiTen, tay = true}) => {
  const f = useCurrentFrame(), {atCanh} = useNhip();
  return (
    <>
      {tay ? <TayTronCan x={960} y={1010} s={1.1} xoay={180} da={DA_NGAN} mauTay={AO_NGAN} seed="bv" /> : null}
      <Svg>
        <P d="M 640 960 V 220 Q 960 20 1280 220 V 960 Z" f={GO_SANG} n={12} /><path d="M 640 960 V 220 Q 700 176 720 172 V 960 Z" fill="#000" opacity={0.14} />
        {[760, 850, 1090, 1190].map((x, i) => <path key={x} d={`M ${x} ${180 + i * 12} Q ${x + 22} 560 ${x - 8} 940`} stroke="#8a5f36" strokeWidth={5} fill="none" opacity={0.5} />)}
        {/* dòng chưa đọc tới: nét mực run, chưa ra chữ */}
        {DONG_BV.map(([, y, co], i) => { const p = moc ? tienDo(f, atCanh(moc[i]) - 4, atCanh(moc[i]) + 14) : noiTen ? 1 : 0, w = [210, 200, 170, 180][i]; return <path key={y} d={`M ${960 - w} ${y} ${Array.from({length: Math.round(w / 15)}, (_, k) => `q ${7 + rd(`sq-${i}-${k}`) * 6} ${-co * (0.2 + rd(`sh-${i}-${k}`) * 0.5)} 12 0 t ${k % 4 === 3 ? 22 : 13} ${rd(`sy-${i}-${k}`) * 6 - 3}`).join(' ')}`} fill="none" stroke="#2a1c18" strokeWidth={i ? 5 : 8} strokeLinecap="round" opacity={0.42 * (1 - p)} />; })}
        <path d="M 682 930 V 250 Q 960 82 1238 250 V 930 Z" fill="none" stroke="#6e4526" strokeWidth={6} opacity={0.7} />
      </Svg>
      {DONG_BV.map(([chu, y, co], i) => {
        const p = moc ? tienDo(f, atCanh(moc[i]), atCanh(moc[i]) + (i ? 24 : 26)) : noiTen ? 1 : 0;
        return <div key={chu} style={{position: 'absolute', left: 640, width: 640, top: y - co * 0.7, textAlign: 'center', fontFamily: chuTay, fontWeight: 700, fontSize: co, lineHeight: 1.3, whiteSpace: 'nowrap', rotate: `${[-1.6, 1.1, -0.8, 1.4][i]}deg`,
          color: noiTen && i === 0 ? '#8f1218' : '#1d1613', opacity: p > 0 ? 1 : 0, clipPath: p < 1 ? `inset(-30% ${100 - p * 100}% -30% -5%)` : undefined, textShadow: noiTen && i === 0 ? '0 0 26px rgba(200,30,20,0.55)' : undefined}}>{chu}</div>;
      })}
    </>
  );
};

// ---------------------------------------------------------------- CÁI HỐC dưới hiên, nhìn thẳng. be: Ngần bé nằm trốn ngủ trưa bên trong; giot: nước nhỏ từ mép hiên
export const CaiHoc: React.FC<{be?: boolean; giot?: number[]; dem?: boolean}> = ({be, giot = [], dem}) => {
  const f = useCurrentFrame();
  const mieng = 'M 420 1090 V 520 Q 960 130 1500 520 V 1090 Z';
  return (
    <>
      <Svg>
        <defs><radialGradient id="hoc-t" cx="50%" cy="62%" r="62%"><stop offset="0" stopColor={be ? '#6b5240' : '#050408'} /><stop offset="1" stopColor={be ? '#33241c' : '#141019'} /></radialGradient></defs>
        <rect x={-200} y={-200} width={2320} height={1480} fill={dem ? '#3a3d49' : '#9a8c79'} />
        {Array.from({length: 9}, (_, j) => <React.Fragment key={j}><path d={`M -200 ${110 + j * 124} H 2120`} stroke={V} strokeWidth={5} opacity={0.35} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-140 + i * 270 + (j % 2) * 135} ${110 + j * 124} v 124`} stroke={V} strokeWidth={5} opacity={0.28} />)}</React.Fragment>)}
        <rect x={-200} y={-200} width={2320} height={250} fill={dem ? '#5a4038' : '#b57e66'} /><rect x={-200} y={50} width={2320} height={44} fill={dem ? '#6b4c42' : '#cf977b'} stroke={V} strokeWidth={8} />
        <path d={mieng} fill="url(#hoc-t)" stroke={V} strokeWidth={14} />
      </Svg>
      {be ? <div style={{position: 'absolute', inset: 0, clipPath: `path('${mieng}')`}}><NguoiPhang x={1010} y={1110} s={1.75} vai="ld008-ngan-be" tu="bet" seed="be-hoc" bieu={[[0, 'nham']]} tayT={20} tayP={20} anhSang={null} /></div> : null}
      <Svg>
        <g opacity={be ? 1 : dem ? 0.34 : 0.8}>{[[560, 1040, 230, 5], [600, 984, 190, -7], [540, 930, 150, 9], [1370, 1046, 210, -6], [1400, 990, 150, 8]].map(([x, y, w, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><R x={-w / 2} y={-24} w={w} h={48} f={i % 2 ? '#8a5a34' : '#a8764a'} r={5} /><path d={`M ${-w / 2 + 20} -4 h ${w - 60}`} stroke={GO_TOI} strokeWidth={4} /></g>)}</g>
        {giot.map((g, i) => { const t = (f - g) / 15; if (t < -0.9 || t > 2) return null; const x = 960 + (i % 2 ? 46 : -30); return t < 1 ? <path key={g} d={`M ${x} ${94 + 900 * Math.max(0, t) ** 2} q -18 34 0 46 q 18 -12 0 -46 Z`} fill="#b9d3e4" stroke={V} strokeWidth={5} /> : <ellipse key={g} cx={x} cy={1040} rx={130 * (t - 1)} ry={24 * (t - 1)} fill="none" stroke="#b9d3e4" strokeWidth={6} opacity={2 - t} />; })}
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- xôi gấc sinh nhật bố
export const XoiGac: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><E x={0} y={-6} a={96} b={18} f="#f1ece0" n={4.5} /><P d="M -76 -12 Q -70 -74 0 -80 Q 70 -74 76 -12 Q 0 10 -76 -12 Z" f="#e0552c" n={4.5} />{Array.from({length: 26}, (_, i) => <ellipse key={i} cx={-58 + rd(`xg-${i}`) * 116} cy={-22 - rd(`xgy-${i}`) * 40} rx={6} ry={3.4} fill={i % 2 ? '#f58a4e' : '#b83a1a'} />)}</g>
);
// Ghế đẩu gỗ, mặt ghế cao 96
export const GheDau: React.FC = () => <g><P d="M -44 -84 L -56 0 M 44 -84 L 56 0" n={20} /><P d="M -44 -84 L -56 0 M 44 -84 L 56 0" n={11} v={GO} /><P d="M -50 -36 H 50" n={12} v={GO_TOI} /><R x={-66} y={-98} w={132} h={20} f="#a8764a" r={5} n={5} /></g>;
// Chăn phủ chân bà: đặt trước người, gốc giữa đáy
export const ChanBa: React.FC = () => <g><P d="M -250 8 Q -262 -64 -190 -92 Q -90 -120 10 -104 Q 140 -112 236 -70 Q 262 -30 250 8 Z" f="#8c6b6b" n={5} /><P d="M -190 -92 Q -120 -60 -60 -64 Q 30 -72 110 -58 Q 180 -52 236 -70" n={4} v="#5f4646" /><path d="M -170 -30 H 200 M -120 -8 H 180" stroke="#a98585" strokeWidth={7} opacity={0.6} /></g>;
// Bát cháo và thìa cầm tay (gốc ở lòng tay)
export const BatChao: React.FC = () => <g><P d="M -40 -22 Q -34 20 -14 26 H 14 Q 34 20 40 -22 Z" f="#dfe5e6" n={5} /><E x={0} y={-22} a={40} b={11} f="#f7f1df" n={4.5} /></g>;
export const Thia: React.FC = () => <g><path d="M 0 0 L -42 -26" stroke={V} strokeWidth={12} strokeLinecap="round" /><path d="M 0 0 L -42 -26" stroke="#c3c7ca" strokeWidth={6} strokeLinecap="round" /><E x={-52} y={-31} a={16} b={9} f="#f7f1df" n={4} /></g>;
// Giếng: gàu lăn, đôi dép tuột (không vẽ người ngã)
export const DepRoi: React.FC = () => <g>{[[0, 0, -24], [96, 22, 38]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><E x={0} y={0} a={46} b={17} f="#6b4a34" n={5} /><P d="M -8 -12 Q 14 -26 26 -2" n={8} v="#2b1d16" /></g>)}</g>;
export const GauLan: React.FC = () => { const f = useCurrentFrame(); return <g transform={`rotate(${78 + 10 * Math.exp(-f / 14) * Math.sin(f / 3)})`}><P d="M -44 0 L -34 -84 H 34 L 44 0 Z" f="#8a9aa0" n={5} /><E x={0} y={-84} a={34} b={9} f="#5e6b70" n={4.5} /></g>; };
// Bụi mùn cưa rơi theo bố
export const MunCua: React.FC<ThemCtx> = () => { const f = useCurrentFrame(); return <Svg>{Array.from({length: 34}, (_, i) => { const t = (f * (0.012 + rd(`mv-${i}`) * 0.012) + rd(`mt-${i}`)) % 1; const x = 560 + rd(`mx-${i}`) * 800 + 26 * Math.sin(f / 12 + i); return <ellipse key={i} cx={x} cy={420 + 680 * t} rx={10} ry={5} fill="#f0c988" stroke="#8a5a34" strokeWidth={2} opacity={Math.min(1, 4 * (1 - t))} transform={`rotate(${f * 4 + i * 40} ${x} ${420 + 680 * t})`} />; })}</Svg>; };
// Mưa tạt ngang vào hiên
export const MuaTat: React.FC<ThemCtx> = () => { const f = useCurrentFrame(); return <Svg mo={0.6}>{Array.from({length: 90}, (_, i) => { const v = 46 + rd(`tv-${i}`) * 26, x = 2100 - ((rd(`tx-${i}`) * 2300 + f * v) % 2300), y = ((rd(`ty-${i}`) * 1300 + f * v * 0.6) % 1300) - 100; return <path key={i} d={`M ${x} ${y} l -74 42`} stroke="#d4dde6" strokeWidth={4} strokeLinecap="round" />; })}</Svg>; };
// Chỗ trống trong câu khấn: vạch gạch dưới nhấp nháy rồi mới tới "về ăn đi con"
export const KhanHut: React.FC<ThemCtx> = ({dur}) => { const f = useCurrentFrame(); const o = tienDo(f, 6, 18), p = tienDo(f, dur - 34, dur - 20); return (
  <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', fontFamily: chuTay, fontWeight: 700, fontSize: 92, color: '#f6e7c4', textShadow: '0 0 22px #000, 0 0 8px #000', opacity: o}}>
    <span style={{display: 'inline-block', width: 330, height: 90, borderBottom: `9px solid rgba(255,104,80,${0.7 + 0.4 * Math.sin(f / 5)})`, marginRight: 34}} /><span style={{opacity: p}}>về ăn đi con</span>
  </div>); };
// Bóng bố in trên khung cửa gian giữa sáng đèn (đặt trong cảnh hiên, gốc giữa đáy)
export const BongBo: React.FC = () => <g opacity={0.72}><path d="M -62 0 V -150 Q -62 -196 0 -200 Q 62 -196 62 -150 V 0 Z" fill="#2a1a14" /><circle cx={0} cy={-250} r={78} fill="#2a1a14" /></g>;
