// Bối cảnh ld003 từ chương 2: quán phở sau cửa kho (hai góc), bếp, nhà vệ sinh cắt tường, gian ngoài đóng cửa sắt và đổi giờ đồng hồ.
// Quán phở, số đo giữ cho cả tập:
//   ld003-quan-pho        nhìn TỪ NGƯỠNG CỬA: quầy ngang, đầu bếp sau quầy, khách ngồi quay lưng. Ghế 1 (gần cửa) ở bên trái, ghế 5 kênh ở bên phải.
//   ld003-quan-pho-trong  nhìn TỪ SAU QUẦY ra: khách quay mặt ra, cửa kho (chỗ Thư đứng) ở bên phải. Ghế 1 ở bên phải.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BOI_CANH} from '../../../hoat-hinh/phang/canh/ds-canh';
import type {BoiCanh} from '../../../hoat-hinh/phang/canh/kieu';
import {BongTreo, QuangSang} from '../../../hoat-hinh/phang/canh/khoi/den';
import {CuaSo, OCua, TuongTrong} from '../../../hoat-hinh/phang/canh/khoi/nha';
import {ChanBat} from '../../../hoat-hinh/phang/canh/khoi/noi-that';
import {BonRua} from '../../../hoat-hinh/phang/canh/khoi/noi-that-2';
import {Mua, Troi} from '../../../hoat-hinh/phang/canh/khoi/ngoai';
import {Dat, Hcn, K, Ke, Mang, Tron} from '../../../hoat-hinh/phang/canh/khoi/ve';
import {BangMau, M, useMau} from '../../../hoat-hinh/phang/canh/mau';
import {GachHoa, MatDongHo, SAN0} from './nen-ld003';

// Mặt đồng hồ phóng to cho khung cận
export const MatDongHoCan: React.FC<{h: number; p: number}> = (p) => <BangMau gio="ngay"><MatDongHo r={370} {...p} /></BangMau>;

const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
export const VANG_Q = '#e3bd5c', VANG_TOI = '#c79c3f', XANH_SAN = '#9db39a';
export const GHE_A = [330, 640, 950, 1260, 1570]; // ghế 1..5 nhìn từ ngưỡng cửa
export const GHE_B = [1420, 1100, 780, 460, 140]; // ghế 1..5 nhìn từ sau quầy
export const CUA_B = 1720;

// Tường gạch vàng như khối lắp ghép phóng to; mảng góc trên bên trái lệch
const TuongVang: React.FC<{goc?: 'trai' | 'phai'}> = ({goc = 'trai'}) => {
  const m = useMau();
  const gx = goc === 'trai' ? -20 : 1700;
  return (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={SAN0 + 60} f={VANG_Q} khongVien />
      {Array.from({length: 8}, (_, j) => <Ke key={j} d={`M -100 ${-20 + j * 104} H 2020 ${Array.from({length: 11}, (_, i) => `M ${-60 + i * 210 + (j % 2) * 105} ${-20 + j * 104} v 104`).join(' ')}`} f={VANG_TOI} w={4} o={0.55} />)}
      <Mang d="M -100 -60 H 2020 V 20 H -100 Z" o={0.1} />
      <g transform={`rotate(${goc === 'trai' ? -7 : 7} ${gx + 120} 100)`}>
        <rect x={gx + 8} y={40} width={250} height={112} fill="#000" opacity={0.22} />
        <Hcn x={gx - 4} y={24} w={250} h={112} f="#d8b146" net={5} />
        <rect x={gx + 4} y={32} width={234} height={22} fill={m('#f0d080')} opacity={0.7} />
      </g>
    </g>
  );
};
const SanXanh: React.FC = () => (
  <g>
    <Hcn x={-100} y={SAN0} w={2120} h={350} f={XANH_SAN} khongVien />
    <Ke d={`M -100 ${SAN0} H 2020`} w={5} o={0.8} />
    {[0.14, 0.36, 0.68].map((t) => <Ke key={t} d={`M -100 ${SAN0 + 350 * t} H 2020`} w={3} o={0.28} />)}
    {Array.from({length: 13}, (_, i) => <Ke key={i} d={`M ${960 + (i - 6) * 170} ${SAN0} L ${960 + (i - 6) * 310} 1140`} w={3} o={0.28} />)}
    <Mang d={`M -100 ${SAN0} H 2020 V ${SAN0 + 30} H -100 Z`} o={0.14} />
  </g>
);
export const DaiXanh: React.FC<{hat?: boolean}> = ({hat = true}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Ke d="M 60 -96 L 112 -190" w={5} f={M.kim} o={1} />
      <Hcn x={-86} y={-100} w={172} h={100} r={12} f="#3f8f6a" net={4} />
      <Tron cx={-40} cy={-48} r={31} f="#2c5f48" net={3} />
      {[0, 1, 2, 3].map((i) => <Ke key={i} d={`M ${-62} ${-64 + i * 11} H -18`} f="#8fc4a8" w={3} o={0.9} />)}
      <Hcn x={8} y={-84} w={62} h={26} r={4} f="#f2e6bd" net={3} /><Ke d="M 34 -82 V -60" f="#c23b30" w={3} o={1} />
      <Tron cx={22} cy={-30} r={11} f="#e8ddc0" net={3} /><Tron cx={54} cy={-30} r={11} f="#e8ddc0" net={3} />
      {hat ? [0, 1, 2].map((i) => {
        const t = ((f + i * 22) % 66) / 66;
        return <g key={i} opacity={Math.sin(t * Math.PI) * 0.9} transform={`translate(${-60 - t * 60 + Math.sin(t * 9) * 12} ${-110 - t * 90})`}><ellipse cx={0} cy={0} rx={9} ry={7} fill="#3a2c22" /><path d="M 8 0 V -30 L 22 -24" stroke="#3a2c22" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
      }) : null}
    </g>
  );
};
const Khan: React.FC = () => <g><Ke d="M 0 -14 V 4" w={7} f={M.kimToi} o={1} /><K d="M -34 0 Q 0 -10 34 0 L 38 120 Q 4 132 -32 122 Z" f="#f0ece0" /><Ke d="M -30 92 Q 2 102 36 92 M -30 104 Q 2 114 36 104" f="#c2554a" w={4} o={0.9} /></g>;

const bienPho = (
  <g transform="translate(1210 190)">
    <Ke d="M -150 -80 V -260 M 150 -80 V -260" w={5} o={0.9} />
    <Hcn x={-210} y={-84} w={420} h={150} r={8} f="#c23b30" net={5} /><Hcn x={-192} y={-66} w={384} h={114} r={5} f="#a92f27" net={3} />
    <text x={0} y={26} textAnchor="middle" fontFamily={CHU} fontWeight={900} fontSize={104} fill="#ffe08a" letterSpacing={14}>PHỞ</text>
  </g>
);
// Bóng đèn tròn treo lơ lửng, ánh vàng đục như lòng đỏ trứng
const BongTron: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}><Ke d="M 0 -260 V -58" w={6} o={1} /><Hcn x={-17} y={-62} w={34} h={34} r={5} f="#555960" net={4} /><circle cx={0} cy={6} r={60} fill="#ffcf4a" opacity={0.35} /><circle cx={0} cy={6} r={42} fill="#ffc23a" stroke="#4a3420" strokeWidth={4} /><circle cx={0} cy={8} r={24} fill="#fff0b8" /></g>
);
const quanTruoc = (dai: boolean): React.FC => () => (
  <g>
    <TuongVang />
    {/* mảng gạch men trắng sau quầy */}
    <Hcn x={-100} y={330} w={2120} h={460} f="#e6ebe2" khongVien />
    {Array.from({length: 7}, (_, j) => <Ke key={j} d={`M -100 ${330 + j * 66} H 2020 ${Array.from({length: 24}, (_, i) => `M ${-60 + i * 88} ${330 + j * 66} v 66`).join(' ')}`} w={3} o={0.22} />)}
    <Hcn x={-100} y={318} w={2120} h={18} f="#87a084" />
    <Dat x={330} y={420}><Khan /></Dat>
    {bienPho}
    <Hcn x={1520} y={440} w={290} h={16} f={M.go} /><Ke d="M 1550 456 v 30 M 1780 456 v 30" w={8} f={M.goToi} o={1} />
    <Dat x={1664} y={440}><DaiXanh hat={dai} /></Dat>
    <SanXanh />
    <BongTron x={820} y={170} />
  </g>
);
const DEN_QUAN: React.FC = () => <><QuangSang x={820} y={180} r={900} mau="#ffb83e" muc={3.2} /><QuangSang x={1000} y={700} r={1100} mau="#ffc457" muc={1.2} /></>;
const QUAN: BoiCanh = {ten: 'ld003: quán phở nhìn từ ngưỡng cửa, đài đang hát', trong: true, san: SAN0, Sau: quanTruoc(true), Quang: DEN_QUAN};

const QuanTrong: React.FC = () => (
  <g>
    <TuongVang goc="phai" />
    <Hcn x={-100} y={600} w={2120} h={190} f="#87a084" khongVien /><Ke d="M -100 600 H 2020" w={5} o={0.6} />
    <SanXanh />
    {/* cửa kho nhìn từ trong quán: bên ngoài là cuối nhà, sáng lạnh */}
    <g transform={`translate(${CUA_B} ${SAN0})`}>
      <Hcn x={-140} y={-620} w={280} h={620} f="#8a5a34" net={5} />
      <Hcn x={-116} y={-596} w={232} h={596} f="#b9c7c4" net={4} />
      <Hcn x={-116} y={-110} w={232} h={110} f="#93a3a0" khongVien />
      <K d="M 116 -596 L 178 -640 V 46 L 116 0 Z" f="#5d7a5c" /><Tron cx={158} cy={-270} r={11} f="#b08a3e" />
    </g>
    <BongTron x={640} y={150} />
  </g>
);
const QUAN_TRONG: BoiCanh = {
  ten: 'ld003: quán phở nhìn từ sau quầy ra cửa kho', trong: true, san: SAN0, Sau: QuanTrong,
  Quang: () => <><QuangSang x={640} y={160} r={1000} mau="#ffb83e" muc={2.8} /><QuangSang x={960} y={800} r={1000} mau="#ffc457" muc={1} /></>,
};

// ---------------------------------------------------------------- bếp nhà ống
const BEP_LD3: BoiCanh = {
  ten: 'ld003: bếp nhà ống, bếp ga, chạn bát, bồn rửa, cửa ra sân sau', trong: true, san: SAN0,
  Sau: () => {
    const m = useMau();
    return (
      <g>
        <TuongTrong y1={SAN0} mau="#d2cdb2" mauToi="#aca686" gach={[[1260, 130, 120, 90]]} seed="ld3-bep" />
        <Hcn x={-100} y={-60} w={2120} h={110} f="#c9bea2" /><Ke d="M -100 50 H 2020" w={4} o={0.6} />
        <Hcn x={560} y={470} w={900} h={320} f="#dfe5da" net={3} />
        {[0, 1, 2, 3].map((j) => <Ke key={j} d={`M 560 ${534 + j * 64} H 1460 ${Array.from({length: 13}, (_, i) => `M ${560 + i * 70} ${470 + j * 64} v 64`).join(' ')}`} w={2} o={0.25} />)}
        <GachHoa />
        <OCua x={1680} y={SAN0} w={230} h={520} ma="ld3-san-sau"><Hcn x={1500} y={200} w={400} h={600} f="#b7ad92" khongVien /><Troi y={100} h={300} /><Hcn x={1500} y={520} w={400} h={300} f="#a99d80" net={3} /><Mua x={1540} y={240} w={280} h={580} so={30} seed="ld3-mua3" /></OCua>
        <Dat x={260} y={SAN0 + 16}><ChanBat w={300} h={460} /></Dat>
        {/* kệ bếp xây */}
        <Hcn x={560} y={600} w={900} h={24} f="#b9b1a0" net={4} /><Hcn x={580} y={624} w={860} h={180} f="#c7a98c" net={4} />
        <Hcn x={620} y={650} w={170} h={140} f="#8a5a34" /><Hcn x={810} y={650} w={170} h={140} f="#8a5a34" />
        <Hcn x={690} y={560} w={250} h={40} r={8} f="#7c8088" net={4} /><Ke d="M 730 556 H 790 M 840 556 H 900" w={8} o={0.9} />
        <Hcn x={712} y={484} w={96} h={70} r={8} f="#b9c1c8" net={4} /><Hcn x={704} y={476} w={112} h={14} r={6} f="#9aa3ab" net={3} />
        <Dat x={1240} y={604} s={0.9}><BonRua w={220} /></Dat>
        <CuaSo x={1080} y={300} w={240} h={190} ma="ld3-bep" song={4}><Troi y={100} h={400} trang={[1110, 250]} /></CuaSo>
        <Dat x={1000} y={50}><BongTreo dai={80} bat={m.dem} /></Dat>
      </g>
    );
  },
  Quang: () => { const m = useMau(); return m.dem ? <QuangSang x={960} y={240} r={1150} muc={1.7} /> : <QuangSang x={1600} y={300} r={800} mau="#fff3d6" muc={0.9} />; },
};

// ---------------------------------------------------------------- cắt xuyên tường: trái là cái kho tối om, phải là nhà vệ sinh
const CAT_TUONG: BoiCanh = {
  ten: 'ld003: cắt xuyên tường, trái kho, phải nhà vệ sinh', trong: true, san: SAN0,
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={1000} h={1200} f="#1c1a20" khongVien />
      {Array.from({length: 11}, (_, j) => <Ke key={j} d={`M 60 ${70 + j * 66} H 880 ${Array.from({length: 7}, (_, i) => `M ${110 + i * 130 + (j % 2) * 65} ${70 + j * 66} v 66`).join(' ')}`} f="#4a423f" w={3} o={0.8} />)}
      {[300, 500].map((y) => <g key={y}><Hcn x={120} y={y} w={660} h={16} f="#4c3626" /><Hcn x={180} y={y - 70} w={130} h={70} f="#43403c" /><Hcn x={420} y={y - 54} w={90} h={54} f="#3c3a42" /><Tron cx={650} cy={y - 40} r={38} f="#3f3d44" /></g>)}
      <Hcn x={-100} y={SAN0} w={1000} h={350} f="#2a2523" khongVien />
      {/* nhà vệ sinh */}
      <Hcn x={960} y={-60} w={1060} h={850} f="#dfe8e3" khongVien /><Hcn x={960} y={420} w={1060} h={370} f="#8fb3a6" khongVien />
      {Array.from({length: 11}, (_, j) => <Ke key={j} d={`M 960 ${40 + j * 76} H 2020 ${Array.from({length: 14}, (_, i) => `M ${1000 + i * 76} ${40 + j * 76} v 76`).join(' ')}`} w={2} o={0.2} />)}
      <Hcn x={960} y={SAN0} w={1060} h={350} f="#9aa8a2" khongVien /><Ke d={`M 960 ${SAN0} H 2020`} w={4} o={0.7} />
      {/* bồn cầu và bồn rửa */}
      <g transform={`translate(1740 ${SAN0 + 70})`}><Hcn x={-70} y={-270} w={140} h={130} r={10} f="#f2f2ec" net={4} /><K d="M -92 -140 H 92 Q 92 -60 44 -50 L 50 0 H -50 L -44 -50 Q -92 -60 -92 -140 Z" f="#f2f2ec" net={4} /><Hcn x={-98} y={-156} w={196} h={20} r={9} f="#dcdcd2" net={4} /></g>
      <Dat x={1130} y={570} s={0.8}><BonRua w={200} /></Dat>
      <Dat x={1450} y={-60}><BongTreo dai={210} /></Dat>
      {/* bức tường ngăn cắt đôi */}
      <Hcn x={880} y={-60} w={84} h={1200} f={M.gach} net={5} />
      {Array.from({length: 19}, (_, j) => <Ke key={j} d={`M 880 ${-40 + j * 62} H 964 M ${j % 2 ? 908 : 936} ${-40 + j * 62} v 62`} f={M.vua} w={4} o={0.7} />)}
    </g>
  ),
  Quang: () => <QuangSang x={1450} y={220} r={520} muc={1.1} />,
};

// Hai khung quán và kho cho khung chia đôi dạy luật cửa: vẽ trong ô 860 x 820, gốc góc trên trái
export const OQuan: React.FC = () => {
  const C = BOI_CANH['ld003-quan-pho'].Sau;
  return <g transform="translate(-250 -20) scale(0.78)"><C /></g>;
};
export const OKho: React.FC = () => {
  const C = BOI_CANH['ld003-kho'].Sau;
  return <g transform="translate(-330 -10) scale(0.8)"><C /></g>;
};

// Quán đang sụp (9.7–9.9): nền nghiêng dần, vôi bong, bóng tối nuốt từ cuối quán (bên phải) vào. toi: mức tối lúc đầu
const quanSup = (toi0: number, toi1: number): React.FC => () => {
  const f = useCurrentFrame(), C = quanTruoc(false), t = Math.min(1, f / 150), toi = toi0 + (toi1 - toi0) * t;
  return (
    <g transform={`rotate(${2.2 + Math.sin(f / 13) * 0.5} 960 540)`}>
      <g transform="translate(-60 -40) scale(1.06)"><C /></g>
      <path d="M 120 40 L 210 160 L 150 250 L 260 330 M 900 -20 L 960 110 L 890 190 L 1000 300 M 1500 20 L 1440 140 L 1530 230 M 620 60 l 60 80 l -50 60" fill="none" stroke="#5e4320" strokeWidth={8} />
      {[[60, 120, 170, 120], [1010, 60, 210, 150], [1420, 180, 160, 130], [520, 230, 130, 90]].map(([x, y, w, h]) => <path key={x} d={`M ${x} ${y} l ${w * 0.4} -18 l ${w * 0.5} 22 l 12 ${h * 0.6} l ${-w * 0.5} ${h * 0.35} l ${-w * 0.45} -12 Z`} fill="#8d8577" stroke="#5e4320" strokeWidth={5} />)}
      <defs><linearGradient id="q-toi" x1="0" x2="1"><stop offset={Math.max(0, 1 - toi - 0.22)} stopColor="#07060a" stopOpacity={0} /><stop offset={Math.min(1, 1 - toi + 0.12)} stopColor="#07060a" stopOpacity={0.97} /></linearGradient></defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#q-toi)" />
    </g>
  );
};

Object.assign(BOI_CANH, {
  'ld003-quan-sup': {...QUAN, ten: 'ld003: quán phở đang sụp', Sau: quanSup(0.05, 0.4)}, 'ld003-quan-sup-2': {...QUAN, ten: 'ld003: quán phở sắp tan', Sau: quanSup(0.42, 0.42)},
  'ld003-quan-pho': QUAN, 'ld003-quan-pho-im': {...QUAN, ten: 'ld003: quán phở, đài tắt', Sau: quanTruoc(false)},
  'ld003-quan-pho-trong': QUAN_TRONG, 'ld003-bep': BEP_LD3, 'ld003-cat-tuong': CAT_TUONG,
});
