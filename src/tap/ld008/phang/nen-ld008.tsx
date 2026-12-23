// Bối cảnh riêng của ld008 (Bốn đám giỗ), nạp vào kho BOI_CANH khi import.
//   ld008-hien      hiên nhà nhìn từ ngoài sân (từ phía sông): hiên xây cao, cái hốc bên dưới. Người đứng trên hiên ở y HIEN, s 1.
//   ld008-nhin-ra   đứng trong hiên nhìn ra: vườn chuối, bờ đê, sông. Người đứng ở y 1030.
//   ld008-buong     buồng bà: giường, tủ kê đầu giường, cửa sổ. Giường ở giữa, mặt nệm y NEM.
//   ld008-ben       bến đò cũ phía nhà mình, nước lớn: bậc đá xuống nước, bờ xa. Người trên bờ ở y 1010, mép nước y MEP.
//   ld008-ben-kia   đứng trên đê bên làng Vực nhìn sang: sông rộng, bờ bên kia có vườn chuối, mái nhà và bến đò.
//   ld008-chan-de   chân đê phía trong đồng: mái đê, bụi tre, nấm đất nhỏ có hòn gạch ở MO.
//   ld008-chan-de-bia   như trên, nấm đất đã có bia.
import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {BOI_CANH} from '../../../hoat-hinh/phang/canh/ds-canh';
import type {BoiCanh} from '../../../hoat-hinh/phang/canh/kieu';
import {BongTreo, QuangSang} from '../../../hoat-hinh/phang/canh/khoi/den';
import {Cot, CuaSo, OCua, San, TranGo, TuongTrong, XaNgang} from '../../../hoat-hinh/phang/canh/khoi/nha';
import {Mua, Troi} from '../../../hoat-hinh/phang/canh/khoi/ngoai';
import {CayChuoi, CayTre, DayCayXa, NuiXa, Nuoc, RaiCo} from '../../../hoat-hinh/phang/canh/khoi/thien-nhien';
import {Dat, Hcn, K, Ke, Mang, Tron} from '../../../hoat-hinh/phang/canh/khoi/ve';
import {M, useMau} from '../../../hoat-hinh/phang/canh/mau';

export const HIEN = 790; // chân người đứng trên hiên
export const DEN_HIEN: [number, number] = [1190, 210];
export const HOC = {x: 960, y0: 868, y1: 1052, w: 340}; // miệng hốc dưới hiên
export const NEM = 838; // mặt nệm giường bà
const SAN0 = 790;

// ---------------------------------------------------------------- mái ngói nhìn từ dưới hiên
const DiemMai: React.FC<{y: number}> = ({y}) => (
  <g>
    <Hcn x={-100} y={-80} w={2120} h={y + 80} f={M.ngoi} khongVien />
    {[0, 1, 2].map((j) => Array.from({length: 38}, (_, i) => (
      <Ke key={`${i}-${j}`} d={`M ${-90 + i * 58 + (j % 2) * 29} ${y - 100 + j * 36} q 29 26 58 0`} f={M.ngoiToi} w={3} o={0.7} />
    )))}
    <K d={`M -100 ${y - 8} ${Array.from({length: 37}, () => 'q 29 34 58 0').join(' ')} V ${y - 30} H -100 Z`} f={M.ngoiToi} />
    <Hcn x={-100} y={y + 12} w={2120} h={26} f={M.goToi} />
  </g>
);

// Giọt nước rơi từ diềm mái khi mưa
const GiotMai: React.FC<{y0: number; y1: number}> = ({y0, y1}) => {
  const m = useMau(), f = useCurrentFrame();
  if (m.tt !== 'mua') return null;
  return (
    <g opacity={0.6}>
      {Array.from({length: 24}, (_, i) => {
        const t = ((f * (0.035 + random(`gm-v-${i}`) * 0.02) + random(`gm-${i}`)) % 1);
        return <ellipse key={i} cx={(i < 12 ? -60 : 1396) + (i % 12) * 58} cy={y0 + (y1 - y0) * t * t} rx={3.4} ry={10 + 10 * t} fill="#cfdae4" />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- hiên nhìn từ ngoài sân
const HienSau: React.FC = () => {
  const m = useMau();
  return (
    <g>
      <TuongTrong y1={770} mau="#c9b88e" mauToi="#a8946a" seed="ld8h" gach={[[140, 560, 170, 120]]} />
      <CuaSo x={330} y={640} w={210} h={220} ma="ld8h1" song={4}><rect x={100} y={300} width={500} height={500} fill={m.dem ? '#3a3040' : m(M.toi)} /></CuaSo>
      <CuaSo x={1610} y={640} w={210} h={220} ma="ld8h2" song={4}><rect x={1400} y={300} width={500} height={500} fill={m.dem ? '#3a3040' : m(M.toi)} /></CuaSo>
      <OCua x={960} y={768} w={300} h={500} ma="ld8h">
        <rect x={780} y={200} width={360} height={600} fill={m.dem ? '#c98a45' : m('#4a3a34')} />
        {m.dem ? <rect x={780} y={200} width={360} height={600} fill="#ffcf7a" opacity={0.35} /> : null}
        <Hcn x={1010} y={600} w={150} h={16} f={M.goToi} /><Hcn x={1020} y={616} w={14} h={160} f={M.goToi} />
      </OCua>
      <DiemMai y={92} />
      <Dat x={DEN_HIEN[0]} y={120}><BongTreo dai={56} /></Dat>
      {/* mặt hiên, chân hiên xây cao, cái hốc */}
      <Hcn x={-100} y={762} w={2120} h={62} f="#a8745c" />
      {Array.from({length: 17}, (_, i) => <Ke key={i} d={`M ${i * 130 - 60} 764 L ${(i * 130 - 60 - 960) * 1.06 + 960} 822`} o={0.3} />)}
      <Hcn x={-100} y={822} w={2120} h={20} f="#c08a6e" />
      <Hcn x={-100} y={842} w={2120} h={230} f="#8f8271" />
      {[0, 1, 2, 3].map((j) => <Ke key={j} d={`M -100 ${888 + j * 46} H 2020`} o={0.28} />)}
      {[0, 1, 2, 3, 4].map((j) => Array.from({length: 14}, (_, i) => <Ke key={`${i}-${j}`} d={`M ${i * 160 - 80 + (j % 2) * 80} ${842 + j * 46} v 46`} o={0.22} />))}
      <Mang d="M -100 842 H 2020 V 872 H -100 Z" o={0.22} />
      <K d="M 230 1072 V 1010 H 300 V 948 H 370 V 886 H 440 V 824 H 640 V 1072 Z" f="#a1917c" />
      <Ke d="M 300 1010 H 640 M 370 948 H 640 M 440 886 H 640" w={3} o={0.5} />
      <Cot x={560} y0={128} y1={824} w={44} /><Cot x={1380} y0={128} y1={824} w={44} />
      <path d={`M ${HOC.x - HOC.w / 2} ${HOC.y1 + 20} V ${HOC.y0 + 50} Q ${HOC.x} ${HOC.y0 - 34} ${HOC.x + HOC.w / 2} ${HOC.y0 + 50} V ${HOC.y1 + 20} Z`} fill="#0c0a10" stroke={m.vien} strokeWidth={5} />
      <g opacity={m.dem ? 0.4 : 0.85}>
        {[[-120, 62, 12], [-80, 84, -8], [-104, 40, 4]].map(([x, w, xo], i) => <g key={i} transform={`translate(${HOC.x + x} ${HOC.y1 + 6 - i * 16}) rotate(${xo})`}><Hcn x={-w / 2} y={-14} w={w} h={14} f={M.go} net={2} /></g>)}
      </g>
      <Hcn x={-100} y={1070} w={2120} h={80} f="#6f6352" />
    </g>
  );
};
const HIEN_NGOAI: BoiCanh = {
  ten: 'ld008: hiên nhà nhìn từ phía sông, hiên xây cao, cái hốc bên dưới, đèn hiên, gian giữa sáng',
  trong: false, san: HIEN, diem: {giua: [960, HIEN], cot: [1380, HIEN]},
  Sau: HienSau,
  Quang: () => (
    <g>
      <QuangSang x={DEN_HIEN[0]} y={DEN_HIEN[1]} r={560} muc={0.75} />
      <QuangSang x={960} y={560} r={360} muc={0.35} />
    </g>
  ),
  Truoc: () => <g><Mua seed="ld8h" so={90} /><GiotMai y0={120} y1={1080} /></g>,
};

// ---------------------------------------------------------------- đứng trong hiên nhìn ra
const NHIN_RA: BoiCanh = {
  ten: 'ld008: từ trong hiên nhìn ra vườn chuối, bờ đê, con sông',
  trong: false, san: 850, diem: {giua: [960, 1030]},
  Sau: () => (
    <g>
      <Troi trang={[1450, 220]} h={700} />
      <NuiXa y={470} cao={90} o={0.4} seed="ld8r-n" />
      <DayCayXa y={480} cao={70} seed="ld8r-xa" o={0.7} />
      <Nuoc y1={476} y2={580} seed="ld8r-nuoc" vet={44} />
      <K d="M -100 590 Q 500 552 960 562 T 2020 578 V 870 H -100 Z" f="#6d8a4d" />
      <Ke d="M -100 604 Q 500 566 960 576 T 2020 592" f="#c9b184" w={10} o={0.7} />
      {[-20, 150, 330, 520, 700, 860, 1190, 1350, 1540, 1730, 1910].map((x, i) => <Dat key={x} x={x} y={770 + (i % 3) * 22} s={0.86 + (i % 2) * 0.14}><CayChuoi h={182} seed={`ld8r-c${i}`} bap={i === 3 || i === 7} /></Dat>)}
      <Hcn x={-100} y={790} w={2120} h={70} f="#7c6547" khongVien />
      <Mua seed="ld8r" h={920} />
      <Hcn x={-100} y={850} w={2120} h={300} f="#a8745c" />
      {[0.2, 0.5, 0.85].map((t) => <Ke key={t} d={`M -100 ${850 + 230 * t} H 2020`} o={0.28} />)}
      {Array.from({length: 15}, (_, i) => { const x = i * 150 - 90; return <Ke key={i} d={`M ${x} 850 L ${(x - 960) * 1.7 + 960} 1140`} o={0.24} />; })}
      <Hcn x={-100} y={846} w={2120} h={16} f="#c08a6e" />
      <DiemMai y={52} />
      <Cot x={210} y0={86} y1={880} w={58} /><Cot x={1710} y0={86} y1={880} w={58} />
    </g>
  ),
  Quang: () => <QuangSang x={960} y={1120} r={760} muc={0.42} />,
};

// ---------------------------------------------------------------- buồng bà
const BUONG: BoiCanh = {
  ten: 'ld008: buồng bà, giường gỗ, tủ kê đầu giường, cửa sổ nhìn ra vườn chuối',
  trong: true, san: SAN0, diem: {giuong: [1000, NEM], tu: [480, 1030], cua: [1560, 1030]},
  Sau: () => {
    return (
      <g>
        <TuongTrong y1={SAN0} mau="#b9ad8e" mauToi="#8f8467" seed="ld8b" gach={[[1660, 230, 170, 110]]} />
        <TranGo y={110} /><XaNgang y={110} />
        <San y={SAN0} kieu="dat" />
        <CuaSo x={960} y={470} w={270} h={210} ma="ld8b" song={5}><Troi y={0} h={700} trang={[1010, 300]} /><Dat x={900} y={560}><CayChuoi h={260} seed="ld8b-c" /></Dat><Mua seed="ld8b" /></CuaSo>
        {/* tủ kê đầu giường */}
        <Hcn x={330} y={560} w={230} h={270} f={M.go} />
        <Hcn x={318} y={546} w={254} h={20} f={M.goSang} />
        <Hcn x={350} y={586} w={190} h={64} f={M.goToi} /><Tron cx={445} cy={618} r={8} f={M.vang} />
        <Hcn x={350} y={668} w={90} h={144} f={M.goToi} /><Hcn x={450} y={668} w={90} h={144} f={M.goToi} />
        <Hcn x={372} y={500} w={38} h={46} f="#e8e2d2" r={5} /><Hcn x={430} y={516} w={48} h={30} f="#7a94a0" r={6} />
        {/* giường: đầu giường, nệm, gối */}
        <Hcn x={660} y={620} w={26} h={370} f={M.goToi} /><Hcn x={1374} y={700} w={26} h={290} f={M.goToi} />
        <Hcn x={672} y={650} w={716} h={220} r={8} f={M.go} />
        {Array.from({length: 11}, (_, i) => <Ke key={i} d={`M ${722 + i * 62} 664 V 800`} f={M.goToi} w={6} o={0.7} />)}
        <Hcn x={760} y={724} w={290} h={120} r={44} f="#e6dcc2" />
        <Hcn x={676} y={800} w={708} h={74} r={18} f="#d9ccaa" />
        <Hcn x={664} y={866} w={732} h={56} f={M.goSang} />
        <Dat x={1500} y={110}><BongTreo dai={70} /></Dat>
      </g>
    );
  },
  Quang: () => <QuangSang x={1500} y={216} r={760} muc={0.8} />,
};

// ---------------------------------------------------------------- bến đò cũ, nước lớn
export const MEP = 850; // mép nước ở bến phía nhà mình
const SongLon: React.FC<{y1: number; y2: number; seed: string}> = ({y1, y2, seed}) => {
  const m = useMau(), f = useCurrentFrame();
  return (
    <g>
      <Nuoc y1={y1} y2={y2} seed={seed} vet={26} />
      {Array.from({length: 30}, (_, i) => {
        const t = random(`${seed}-s${i}`), y = y1 + (y2 - y1) * (0.06 + 0.92 * t), len = 50 + 170 * t, x = ((random(`${seed}-x${i}`) * 2300 + f * (0.8 + 2.2 * t)) % 2300) - 200;
        return <path key={i} d={`M ${x} ${y} q ${len / 4} ${-5 - 7 * t} ${len / 2} 0 t ${len / 2} 0`} fill="none" stroke={m.dem ? '#8fa6bd' : '#e6f0f2'} strokeWidth={2 + 2.4 * t} strokeLinecap="round" opacity={m.dem ? 0.3 : 0.5} />;
      })}
    </g>
  );
};
const BEN: BoiCanh = {
  ten: 'ld008: bến đò cũ mùa nước lớn, bậc đá chìm gần hết, bờ xa mờ',
  trong: false, san: 900, diem: {giua: [960, 1010]},
  Sau: () => (
    <g>
      <Troi trang={[1450, 150]} h={560} />
      <NuiXa y={474} cao={120} o={0.4} seed="ld8bn-n" /><DayCayXa y={486} cao={80} seed="ld8bn-xa" o={0.8} />
      <SongLon y1={480} y2={900} seed="ld8bn" />
      <K d="M -100 880 Q 260 848 560 862 L 700 868 L 720 1140 H -100 Z" f="#6b5a40" /><K d="M 1220 868 L 1370 862 Q 1680 846 2020 876 V 1140 H 1200 Z" f="#6b5a40" />
      {[0, 1, 2, 3].map((i) => <g key={i}><Hcn x={690 - i * 34} y={846 + i * 58} w={540 + i * 68} h={64} f={i ? '#9a8f80' : '#6f7780'} /><Ke d={`M ${720 - i * 34} ${862 + i * 58} h ${480 + i * 68}`} o={0.25} /></g>)}
      <Hcn x={-100} y={1074} w={2120} h={80} f="#59492f" khongVien />
      <Dat x={500} y={900}><g><K d="M -16 0 L -10 -210 H 12 L 16 0 Z" f={M.goToi} /><Ke d="M -13 -120 q 14 12 27 0 M -13 -104 q 14 12 27 0" f={M.treToi} w={7} o={0.9} /></g></Dat>
      <RaiCo x0={-60} x1={600} y={960} n={9} h={60} seed="ld8bn-c1" dy={90} /><RaiCo x0={1330} x1={2000} y={960} n={9} h={60} seed="ld8bn-c2" dy={90} />
    </g>
  ),
  Quang: () => <Mua seed="ld8bn" so={70} />,
};
const BEN_KIA: BoiCanh = {
  ten: 'ld008: đứng trên đê bên làng Vực nhìn sang bên nhà, sông rộng, vườn chuối, bến đò',
  trong: false, san: 900, diem: {giua: [960, 1010], ben: [1300, 560]},
  Sau: () => (
    <g>
      <Troi trang={[1450, 150]} h={600} />
      <NuiXa y={440} cao={90} o={0.35} seed="ld8bk-n" /><DayCayXa y={452} cao={64} seed="ld8bk-xa" o={0.7} />
      <K d="M -100 500 Q 500 470 1000 474 T 2020 488 V 566 H -100 Z" f="#6d8a4d" /><Ke d="M -100 510 Q 500 480 1000 484 T 2020 498" f="#c9b184" w={7} o={0.8} />
      <Dat x={1020} y={506}><g><K d="M -100 -58 L -74 -96 H 74 L 100 -58 Z" f={M.ngoi} net={2.5} /><Hcn x={-82} y={-58} w={164} h={58} f="#c9b88e" net={2.5} /><Hcn x={-22} y={-42} w={44} h={42} f={M.toi} net={2} /></g></Dat>
      {[640, 720, 806, 1160, 1236, 1420, 1500, 1590].map((x, i) => <Dat key={x} x={x} y={536 + (i % 2) * 8} s={0.3}><CayChuoi h={190} seed={`ld8bk-${i}`} /></Dat>)}
      <SongLon y1={556} y2={916} seed="ld8bk" />
      <Hcn x={1262} y={548} w={92} h={12} f="#9a8f80" net={2.5} /><Hcn x={1252} y={560} w={112} h={10} f="#7d776d" net={2.5} />
      <K d="M -100 906 Q 500 872 960 880 T 2020 900 V 1160 H -100 Z" f="#6d8a4d" /><K d="M -100 966 Q 500 936 960 942 T 2020 958 V 1160 H -100 Z" f="#b79c6c" />
      <Ke d="M -100 1040 Q 700 1010 2020 1034" o={0.3} />
      <RaiCo x0={-60} x1={2000} y={930} n={16} h={36} seed="ld8bk-c" dy={24} />
    </g>
  ),
  Quang: () => <Mua seed="ld8bk" so={70} />,
};

// ---------------------------------------------------------------- chân đê phía đồng, nấm đất
export const MO: [number, number] = [1240, 930];
const NamDat: React.FC<{bia?: boolean}> = ({bia}) => (
  <g>
    <K d="M -150 0 Q -130 -62 -20 -70 Q 110 -66 150 0 Q 0 22 -150 0 Z" f="#8d7247" />
    {Array.from({length: 22}, (_, i) => { const t = random(`nd-${i}`) * 2 - 1; return <Ke key={i} d={`M ${t * 126} ${-6 - 52 * (1 - t * t) * random(`ndy-${i}`)} l ${random(`ndx-${i}`) * 8 - 4} -13`} f="#4f6a35" w={3.4} o={0.8} />; })}
    {bia ? <g><K d="M -172 6 V -128 Q -128 -168 -84 -128 V 6 Z" f="#b7b3aa" /><Ke d="M -152 -106 h 48 M -152 -84 h 48 M -146 -62 h 36" f="#5b2320" w={5} o={0.9} /><Hcn x={-188} y={0} w={120} h={18} f="#8f8a80" /></g>
      : <Hcn x={-176} y={-30} w={58} h={34} f="#a8523c" />}
  </g>
);
const chanDe = (bia: boolean): BoiCanh => ({
  ten: `ld008: chân đê phía trong đồng, bụi tre, nấm đất nhỏ ${bia ? 'đã có bia' : 'chỉ có hòn gạch'}`,
  trong: false, san: 800, diem: {mo: MO},
  Sau: () => (
    <g>
      <Troi trang={[1450, 150]} h={700} />
      <DayCayXa y={560} cao={90} seed="ld8cd-xa" o={0.6} />
      <K d="M -100 760 L -100 420 Q 500 396 1100 440 Q 1560 520 2020 640 V 800 H -100 Z" f="#7b9757" /><K d="M -100 420 Q 500 396 1100 440 L 1130 456 Q 500 420 -100 446 Z" f="#c9b184" />
      {Array.from({length: 26}, (_, i) => <Ke key={i} d={`M ${random(`cd-${i}`) * 1700} ${500 + random(`cdy-${i}`) * 230} q 6 -18 12 0`} f="#55713a" w={3} o={0.6} />)}
      <Hcn x={-100} y={756} w={2120} h={400} f="#86a05c" khongVien /><Ke d="M -100 758 Q 900 744 2020 762" o={0.4} />
      {[70, 170, 290].map((x, i) => <Dat key={x} x={x} y={830 + i * 14}><CayTre h={640 - i * 60} so={7} seed={`ld8cd-t${i}`} /></Dat>)}
      <Dat x={MO[0]} y={MO[1]}><NamDat bia={bia} /></Dat>
      <RaiCo x0={-60} x1={2000} y={800} n={22} h={54} seed="ld8cd-c1" dy={50} />
    </g>
  ),
  Quang: () => <Mua seed="ld8cd" />,
  Truoc: () => <g><RaiCo x0={-60} x1={2000} y={1090} n={20} h={74} seed="ld8cd-c2" dy={30} /></g>,
});

Object.assign(BOI_CANH, {'ld008-hien': HIEN_NGOAI, 'ld008-nhin-ra': NHIN_RA, 'ld008-buong': BUONG, 'ld008-ben': BEN, 'ld008-ben-kia': BEN_KIA, 'ld008-chan-de': chanDe(false), 'ld008-chan-de-bia': chanDe(true)});
