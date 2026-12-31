// Đồ và nền riêng của chương 4 hm001 (nhà ông Tiêu). Khung dùng lại ở chương 6: NhinThungRong, TrangSo, TrangCuoi, MiengCa.
// Nền nạp vào BOI_CANH: hm001-nha-tieu (ngoài biệt thự ven hồ), hm001-cua-sau, hm001-cat-tuong (mặt cắt phòng ngủ và hành lang), hm001-hanh-lang-toi.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import {BOI_CANH} from '../../../hoat-hinh/phang/canh/ds-canh';
import type {BoiCanh} from '../../../hoat-hinh/phang/canh/kieu';
import {QuangSang} from '../../../hoat-hinh/phang/canh/khoi/den';
import {San} from '../../../hoat-hinh/phang/canh/khoi/nha';
import {Troi} from '../../../hoat-hinh/phang/canh/khoi/ngoai';
import {Hcn, K, Ke, Tron} from '../../../hoat-hinh/phang/canh/khoi/ve';
import {Bong, ChuT, Svg, nay} from './do-ch01';
import {DongSon} from './do-hm001';

export const V = {stroke: VIEN, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const PHONT = 'Arial, "Segoe UI", sans-serif';
export const Nen: React.FC<{mau: string; children?: React.ReactNode}> = ({mau, children}) => <AbsoluteFill style={{background: mau}}>{children}</AbsoluteFill>;
const chay = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ease});

// ================================================================ nền
const CayVuong: React.FC<{x: number; y: number; s?: number; n?: number}> = ({x, y, s = 1, n = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Hcn x={-9} y={-70} w={18} h={70} f="#6b4a32" />
    {Array.from({length: n}, (_, i) => <g key={i}><Hcn x={-58 + i * 14} y={-180 - i * 104} w={116 - i * 28} h={112 - i * 10} f="#5f9a54" /><Ke d={`M ${-40 + i * 14} ${-160 - i * 104} h ${40 - i * 8}`} w={5} f="#8cc07c" o={0.9} /></g>)}
  </g>
);
const NhaTieu: BoiCanh = {
  ten: 'hm001: biệt thự nhà họ Tiêu ven hồ, tường trắng, cây cắt vuông', trong: false, san: 800, diem: {giua: [960, 880]},
  Sau: () => (
    <g>
      <Troi h={740} trang={[1640, 150]} />
      <K d="M -100 640 Q 200 540 520 610 T 1200 580 T 2020 610 V 760 H -100 Z" f="#8fb58a" khongVien />
      <Hcn x={-100} y={690} w={2120} h={230} f="#7fb06e" khongVien />
      {/* nhà chính, hai cánh */}
      <Hcn x={470} y={400} w={980} h={320} f="#f4f1e8" /><Hcn x={700} y={270} w={520} h={450} f="#fbf9f2" />
      <Hcn x={450} y={376} w={1020} h={30} f="#cfc8b8" /><Hcn x={676} y={244} w={568} h={32} f="#cfc8b8" />
      {[540, 640, 1280, 1380].map((x) => <g key={x}><Hcn x={x - 32} y={470} w={64} h={130} f="#86a9bd" /><Ke d={`M ${x} 470 v 130 M ${x - 32} 530 h 64`} w={5} o={0.9} /></g>)}
      {[790, 960, 1130].map((x) => <g key={x}><Hcn x={x - 40} y={320} w={80} h={110} f="#86a9bd" /><Ke d={`M ${x} 320 v 110`} w={5} o={0.9} /></g>)}
      <Hcn x={890} y={500} w={140} h={220} f="#5b3a2a" /><Ke d="M 960 500 V 720" w={5} o={0.9} /><Tron cx={942} cy={614} r={7} f="#e3b43c" /><Tron cx={978} cy={614} r={7} f="#e3b43c" />
      {[770, 850, 1070, 1150].map((x) => <Hcn key={x} x={x - 14} y={470} w={28} h={250} f="#fdfcf7" />)}
      <Hcn x={740} y={452} w={440} h={26} f="#cfc8b8" />
      <CayVuong x={330} y={750} s={1.15} n={3} /><CayVuong x={1590} y={750} s={1.15} n={3} /><CayVuong x={130} y={760} s={1} n={2} /><CayVuong x={1790} y={760} s={1} n={2} />
      {[500, 620, 1300, 1420].map((x) => <Hcn key={x} x={x - 50} y={690} w={100} h={60} f="#5f9a54" />)}
      <Hcn x={-100} y={770} w={2120} h={110} f="#cbbfa6" /><Ke d="M -100 792 H 2020 M -100 862 H 2020" w={3} o={0.35} />
      {/* hồ */}
      <Hcn x={-100} y={880} w={2120} h={300} f="#7fb4c9" /><Hcn x={-100} y={880} w={2120} h={16} f="#e8e2d2" />
      {Array.from({length: 13}, (_, i) => <Ke key={i} d={`M ${(i * 311) % 1850} ${930 + (i % 4) * 38} q 34 -11 68 0 t 68 0`} w={5} f="#dff0f5" o={0.8} />)}
    </g>
  ),
};
const CuaSau: BoiCanh = {
  ten: 'hm001: cửa sau biệt thự', trong: false, san: 800, diem: {cua: [1240, 1010]},
  Sau: () => (
    <g>
      <Troi h={820} trang={[330, 170]} />
      <CayVuong x={150} y={800} s={1.5} n={2} />
      <Hcn x={620} y={-80} w={1500} h={880} f="#e9e4d8" /><Hcn x={620} y={690} w={1500} h={110} f="#bdb5a3" />
      <Hcn x={1090} y={330} w={310} h={470} f="#5b3a2a" /><Hcn x={1112} y={352} w={266} h={448} f="#2a1f1a" />
      <Hcn x={1060} y={290} w={370} h={34} f="#8f8573" />
      <Hcn x={1520} y={420} w={180} h={130} f="#33404f" /><Ke d="M 1610 420 v 130" w={6} o={0.9} />
      <Hcn x={1770} y={620} w={130} h={180} r={12} f="#4c6b58" /><Hcn x={1758} y={600} w={154} h={26} r={8} f="#3b5546" />
      <Tron cx={1010} cy={420} r={26} f="#ffe7a8" sang /><Hcn x={1000} y={380} w={20} h={20} f="#3b3a40" />
      <San y={800} kieu="gach" mau="#a49d90" />
    </g>
  ),
  Quang: () => <QuangSang x={1010} y={430} r={460} muc={0.8} seed="cs" />,
};
// Mặt cắt: bên trái là phòng ngủ, bên phải là hành lang; bức tường và cánh cửa nhìn nghiêng ở giữa (x 960)
const CatTuong: BoiCanh = {
  ten: 'hm001: mặt cắt phòng ngủ và hành lang', trong: true, san: 850, diem: {trong: [560, 1010], ngoai: [1360, 1010]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={1060} h={920} f="#d9ccb0" khongVien />
      {Array.from({length: 9}, (_, i) => <Hcn key={i} x={-40 + i * 120} y={-60} w={56} h={920} f="#cdbe9e" khongVien o={0.7} />)}
      <Hcn x={960} y={-60} w={1060} h={920} f="#b9b7a6" khongVien /><Hcn x={960} y={560} w={1060} h={300} f="#8f8a78" khongVien /><Ke d="M 960 560 H 2020" w={5} o={0.7} />
      <Hcn x={110} y={230} w={230} h={170} f="#8a5a34" /><Hcn x={130} y={250} w={190} h={130} f="#9fc3cf" /><K d="M 130 380 q 60 -80 110 -30 q 40 -40 80 30 Z" f="#7fa86a" />
      <Hcn x={1560} y={220} w={250} h={180} f="#8a5a34" /><Hcn x={1580} y={240} w={210} h={140} f="#e8d9b0" /><Tron cx={1685} cy={305} r={42} f="#c98a4a" />
      <Hcn x={-100} y={850} w={1060} h={300} f="#6a4a34" /><Hcn x={960} y={850} w={1060} h={300} f="#7a2f38" />
      <Ke d="M -100 930 H 900 M 1020 930 H 2020" w={3} o={0.35} />
      <Hcn x={-100} y={-80} w={2120} h={170} f="#5e3d28" />
      <Hcn x={918} y={-20} w={84} h={330} f="#8f8573" /><Hcn x={904} y={296} w={112} h={26} f="#5e3d28" />
      <Hcn x={904} y={1000} w={112} h={26} f="#5e3d28" />
    </g>
  ),
};
const TUONG_HL = '#4a5a52';
const HanhLangToi: BoiCanh = {
  ten: 'hm001: hành lang sâu trong biệt thự, tối dần về phía cánh cửa đen', trong: true, san: 790, diem: {cua: [1500, 1010]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={860} f={TUONG_HL} khongVien /><Hcn x={-100} y={-60} w={2120} h={150} f="#2f3a35" />
      <Hcn x={-100} y={560} w={2120} h={230} f="#35423c" khongVien /><Ke d="M -100 560 H 2020" w={6} o={0.9} />
      {Array.from({length: 12}, (_, i) => <Hcn key={i} x={-70 + i * 180} y={590} w={140} h={170} f="none" net={2.5} o={0.6} />)}
      {[[250, 250], [660, 250]].map(([x, y]) => <g key={x}><Hcn x={x - 80} y={y - 60} w={160} h={200} f="#8a6a34" /><Hcn x={x - 60} y={y - 40} w={120} h={160} f="#3b4a52" /><Tron cx={x} cy={y + 26} r={30} f="#a98b6a" /><K d={`M ${x - 48} ${y + 118} q 48 -80 96 0 Z`} f="#22282c" /></g>)}
      {[455, 910].map((x) => <g key={x}><Hcn x={x - 8} y={330} w={16} h={50} f="#8a6a34" /><K d={`M ${x - 32} 330 L ${x - 20} 276 H ${x + 20} L ${x + 32} 330 Z`} f="#f3dfa6" sang /></g>)}
      <Hcn x={-100} y={790} w={2120} h={360} f="#4b1f28" khongVien /><Ke d="M -100 790 H 2020" w={6} o={0.9} />
      <Ke d="M -100 830 H 2020 M -100 1062 H 2020" w={6} f="#8a6a34" o={0.6} />
    </g>
  ),
  Quang: () => <g><QuangSang x={455} y={310} r={420} muc={0.8} seed="hl1" /><QuangSang x={910} y={310} r={330} muc={0.45} seed="hl2" /></g>,
};
Object.assign(BOI_CANH, {'hm001-nha-tieu': NhaTieu, 'hm001-cua-sau': CuaSau, 'hm001-cat-tuong': CatTuong, 'hm001-hanh-lang-toi': HanhLangToi});

// ================================================================ xe
export const XeDen: React.FC<{mo?: boolean}> = ({mo}) => (
  <g>
    <ellipse cx={0} cy={0} rx={380} ry={16} fill="#000" opacity={0.25} />
    <path d="M -370 -40 Q -384 -122 -290 -132 L -196 -142 Q -130 -234 -20 -238 H 90 Q 180 -236 246 -146 L 330 -132 Q 380 -120 372 -40 Z" fill="#23242c" {...V} strokeWidth={6} />
    <path d="M -168 -144 Q -112 -214 -26 -216 V -144 Z M 0 -216 H 84 Q 156 -212 208 -144 H 0 Z" fill="#5d7a8c" {...V} />
    <path d="M -340 -96 H 350" stroke="#565a68" strokeWidth={6} /><path d="M -12 -138 V -46" {...V} /><path d="M -60 -116 h 28 M 24 -116 h 28" stroke="#c9ccd2" strokeWidth={8} strokeLinecap="round" />
    <ellipse cx={360} cy={-96} rx={12} ry={18} fill="#ffe7a8" {...V} strokeWidth={4} />
    {mo ? <path d="M 0 -216 H 84 Q 156 -212 208 -144 V -46 H 0 Z" fill="#14141a" {...V} /> : null}
    {[-230, 230].map((x) => <g key={x}><circle cx={x} cy={-40} r={52} fill="#17161b" {...V} /><circle cx={x} cy={-40} r={22} fill="#c9ccd2" {...V} /></g>)}
  </g>
);
// dòng son trên ghế xô pha, áo khoác phủ lên
export const PhuAo: React.FC<{tu?: number; den?: number}> = ({tu = 14, den = 34}) => {
  const f = useCurrentFrame(), k = chay(f, tu, den);
  return (
    <Nen mau="#c4568a"><Svg>
      <path d="M 0 130 Q 960 70 1920 130" fill="none" stroke="#93315f" strokeWidth={14} />{[330, 960, 1590].map((x) => <path key={x} d={`M ${x} 110 Q ${x + 14} 460 ${x} 800`} stroke="#93315f" strokeWidth={9} fill="none" opacity={0.7} />)}
      <path d="M 0 830 Q 960 780 1920 830 V 1080 H 0 Z" fill="#d56d9c" {...V} strokeWidth={8} />
      <g transform="translate(960 480) scale(3)"><DongSon /></g>
      <g transform={`translate(960 ${-620 + 1080 * k}) rotate(${-10 + 8 * k})`}>
        <path d="M -560 -190 Q 0 -260 560 -190 L 690 130 L 560 190 L 500 40 L 520 260 Q 0 330 -520 260 L -500 40 L -560 190 L -690 130 Z" fill="#262833" {...V} strokeWidth={9} />
        <path d="M -480 -190 Q 0 -244 480 -190 L 470 -50 Q 0 -90 -470 -50 Z" fill="#f4c531" {...V} strokeWidth={6} /><path d="M 0 -222 V 292" {...V} strokeWidth={7} />
        <path d="M -330 80 l 90 60 M 330 80 l -90 60" stroke="#4a4d5c" strokeWidth={10} strokeLinecap="round" />
      </g>
      {k < 1 || f < den + 12 ? <>{[-1, 1].map((b) => <g key={b} transform={`translate(${960 + b * 610} ${-700 + 1080 * k - chay(f, den, den + 12) * -700})`}><path d={`M 0 0 Q ${b * 40} -300 ${b * 160} -700`} stroke={VIEN} strokeWidth={116} fill="none" /><path d={`M 0 0 Q ${b * 40} -300 ${b * 160} -700`} stroke="#f3d2b2" strokeWidth={100} fill="none" /><circle r={66} fill="#f3d2b2" {...V} strokeWidth={8} /></g>)}</> : null}
    </Svg></Nen>
  );
};
// khung cửa kính xe đè lên cảnh ngoài phố
export const KinhXe: React.FC = () => (
  <Svg>
    <path fillRule="evenodd" d="M -20 -20 H 1940 V 1100 H -20 Z M 260 90 Q 180 96 176 180 L 150 830 Q 150 900 230 900 H 1690 Q 1770 900 1770 830 L 1744 180 Q 1740 96 1660 90 Z" fill="#1c1b22" stroke="#0e0d12" strokeWidth={10} />
    <path d="M 330 180 L 560 130 L 330 560 Z M 620 130 L 690 126 L 360 700 L 350 610 Z" fill="#fff" opacity={0.16} />
    <rect x={840} y={960} width={240} height={34} rx={14} fill="#8a8f9a" {...V} />
  </Svg>
);
// ghế trước nhìn từ kính chắn gió vào: Tủ Lạnh lái xe, hai người ngồi băng sau rất nhỏ
export const GheTruoc: React.FC<{noi?: [number, number][]; nhin?: Moc}> = ({noi, nhin = [[0, 0]]}) => {
  const f = useCurrentFrame();
  return (
    <Nen mau="#1b1a20">
      <Svg><rect x={230} y={150} width={1460} height={420} rx={60} fill="#a9cbdc" {...V} /><path d="M 230 470 h 160 v -150 h 170 v 90 h 190 v -170 h 210 v 230 h 220 v -160 h 190 v 90 h 320 v 90 H 1690 V 530 Q 1690 570 1640 570 H 280 Q 230 570 230 530 Z" fill="#b9ab8c" {...V} /><path d="M -10 520 H 1930 V 1090 H -10 Z" fill="#4a3328" {...V} /></Svg>
      <NguoiPhang x={1180} y={860} s={0.62} vai="hm001-quy-ao-thun" seed="quy" tu="ghe" bieu={[[0, 'thuong']]} quay={-0.2} /><NguoiPhang x={1520} y={860} s={0.62} vai="hm001-khang-dung-toc" seed="khang" tu="ghe" bieu={[[0, 'buon']]} quay={-0.4} />
      <Svg><rect x={-20} y={800} width={1960} height={320} fill="#33241c" {...V} /><rect x={360} y={330} width={560} height={800} rx={80} fill="#5a3f30" {...V} /></Svg>
      <NguoiPhang x={640} y={1240} s={1.55} vai="hm001-tu-lanh" seed="tl" noi={noi} bieu={[[0, 'cuoiGan']]} quay={theoMoc(f, nhin)} nhin={theoMoc(f, nhin)} tayT={50} tayP={50} cui={theoMoc(f, [[0, 0], [12, 0.12], [24, 0]])} />
      <Svg><path d="M -20 1010 Q 960 930 1940 1010 V 1100 H -20 Z" fill="#22212a" {...V} strokeWidth={7} /><g transform="translate(640 1090)" fill="none"><circle r={210} stroke={VIEN} strokeWidth={48} /><circle r={210} stroke="#3a3842" strokeWidth={34} /></g>
        <g transform="translate(960 70)"><path d="M 0 -90 V 0" {...V} strokeWidth={12} /><rect x={-170} y={-10} width={340} height={96} rx={34} fill="#2b2a33" {...V} /><rect x={-150} y={6} width={300} height={64} rx={24} fill="#8fb0c0" /></g></Svg>
    </Nen>
  );
};
// giọt nước rơi trên ghế da
export const GiotGhe: React.FC = () => {
  const f = useCurrentFrame() % 26, y = interpolate(f, [0, 15], [-40, 690], {...clamp, easing: Easing.in(Easing.quad)}), k = interpolate(f, [15, 26], [0, 1], clamp);
  return (
    <Nen mau="#3a281f"><Svg>
      <rect x={-60} y={-60} width={2040} height={700} fill="#5a3f30" {...V} />{[360, 960, 1560].map((x) => <path key={x} d={`M ${x} 0 V 620`} stroke="#3c2a20" strokeWidth={10} />)}
      <path d="M -40 640 Q 960 590 1960 640 V 1120 H -40 Z" fill="#6b4a38" {...V} strokeWidth={8} /><path d="M -40 700 Q 960 650 1960 700" stroke="#8a6550" strokeWidth={8} strokeDasharray="26 16" fill="none" />
      <ellipse cx={960} cy={790} rx={330} ry={44} fill="#9fd0e2" {...V} /><ellipse cx={870} cy={778} rx={90} ry={10} fill="#e4f5fb" />
      {f < 15 ? <path transform={`translate(960 ${y}) scale(3)`} d="M 0 -14 Q 11 4 0 10 Q -11 4 0 -14 Z" fill="#8fd0ea" {...V} strokeWidth={3} /> : <g opacity={1 - k}><ellipse cx={960} cy={788} rx={60 + 230 * k} ry={8 + 30 * k} fill="none" stroke="#fff" strokeWidth={8} />{[-1, 0, 1].map((b) => <circle key={b} cx={960 + b * 130 * k} cy={760 - Math.sin(Math.PI * k) * (110 + 40 * (b === 0 ? 1 : 0))} r={15} fill="#8fd0ea" {...V} strokeWidth={4} />)}</g>}
    </Svg></Nen>
  );
};

// ================================================================ biệt thự
export const ThoCatCay: React.FC = () => {
  const f = useCurrentFrame(), k = Math.floor(f / 7) % 2;
  return (
    <>
      <Svg><rect x={1040} y={700} width={26} height={180} fill="#6b4a32" {...V} /><rect x={820} y={330} width={466} height={400} fill="#5f9a54" {...V} strokeWidth={7} /><path d="M 860 372 h 180 M 860 412 h 90" stroke="#8cc07c" strokeWidth={14} strokeLinecap="round" />
        {/* thước vuông áp vào tán cây */}
        <path d="M 1306 312 V 640 H 1346 V 352 H 1470 V 312 Z" fill="#f0c84a" {...V} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M 1306 ${390 + i * 42} h 18`} {...V} strokeWidth={4} />)}
        {[0, 1, 2, 3].map((i) => { const t = ((f + i * 11) % 40) / 40; return <rect key={i} x={800 - i * 26 - t * 30} y={470 + t * 400} width={18} height={18} fill="#7fb86e" {...V} strokeWidth={3} transform={`rotate(${t * 200} ${800 - i * 26} ${470 + t * 400})`} />; })}
      </Svg>
      <NguoiPhang x={620} y={870} s={1.12} vai="dv-dan-lang-nam" seed="lv" quay={0.7} bieu={[[0, 'dutKhoat']]} tayP={96} cam={{P: <g transform="rotate(92)"><path d={k ? 'M 0 -14 L -34 -130 M 0 -14 L 34 -130' : 'M 0 -14 L -9 -134 M 0 -14 L 9 -134'} stroke="#c9ccd2" strokeWidth={13} strokeLinecap="round" /><path d="M -10 30 L 0 -14 L 10 30" stroke="#c2362e" strokeWidth={12} fill="none" strokeLinecap="round" /></g>}} />
    </>
  );
};
export const DepVai: React.FC = () => {
  const f = useCurrentFrame();
  const chan = (pha: number, x0: number) => { const t = ((f / 34 + pha) % 1), n = t < 0.5 ? Math.sin(t * 2 * Math.PI) * 54 : 0, x = x0 + f * 5 + (t < 0.5 ? (t * 2 - 0.5) * 120 : (1.5 - t * 2) * 120); return (
    <g transform={`translate(${x} ${820 - n})`}><rect x={-46} y={-900} width={92} height={860} fill="#2f3348" {...V} strokeWidth={8} /><path d="M -80 30 Q -90 -60 -10 -64 Q 90 -60 190 -10 Q 214 30 180 40 H -70 Z" fill="#e6a7b8" {...V} strokeWidth={8} /><path d="M -84 38 H 190" stroke="#fff" strokeWidth={16} strokeLinecap="round" /><circle cx={104} cy={-20} r={20} fill="#fff6d8" {...V} /></g>
  ); };
  return <Nen mau="#e3d8bd"><Svg><rect x={-20} y={520} width={1960} height={120} fill="#cdbf9c" {...V} /><rect x={-20} y={640} width={1960} height={460} fill="#7a5638" {...V} /><path d="M 0 760 H 1920 M 0 900 H 1920" stroke="#5e4028" strokeWidth={6} />{chan(0, 640)}{chan(0.5, 700)}</Svg></Nen>;
};
export const BienSuyt: React.FC = () => <g><rect x={-8} y={-170} width={16} height={170} fill="#8a5a34" {...V} /><rect x={-120} y={-270} width={240} height={120} rx={10} fill="#fbf8ee" {...V} /><ChuT x={0} y={-192} s={52} f="#c2362e">SUỴT!</ChuT></g>;
// cánh cửa nhìn nghiêng trong mặt cắt; goc 0 đóng; ổ khóa nằm bên phải (hành lang)
export const CuaNghieng: React.FC<{rung?: boolean}> = ({rung}) => {
  const f = useCurrentFrame(), l = rung ? Math.sin(f * 2.1) * 5 : 0;
  return (
    <Svg><g transform={`translate(${l} 0)`}>
      <rect x={940} y={320} width={40} height={684} fill="#c9a06a" {...V} strokeWidth={6} />
      <path d="M 940 690 h -44 v 26" fill="none" stroke={VIEN} strokeWidth={22} /><path d="M 940 690 h -44 v 26" fill="none" stroke="#d9b43a" strokeWidth={12} />
      <rect x={980} y={600} width={36} height={22} fill="#7c8088" {...V} /><path d="M 1012 616 v -30 q 28 -34 56 0 v 30" fill="none" stroke={VIEN} strokeWidth={18} /><path d="M 1012 616 v -30 q 28 -34 56 0 v 30" fill="none" stroke="#c9ccd2" strokeWidth={9} />
      <rect x={994} y={612} width={92} height={82} rx={12} fill="#d9a23a" {...V} strokeWidth={6} /><circle cx={1040} cy={644} r={11} fill={VIEN} /><path d="M 1040 648 v 22" {...V} strokeWidth={8} />
    </g></Svg>
  );
};
// cửa phòng nhìn thẳng từ trong phòng ra: mở dần, mặt Tủ Lạnh hiện ra lấp hết khung cửa
export const CuaMat: React.FC<{mo: Moc; bieu?: string; children?: React.ReactNode}> = ({mo, children}) => {
  const f = useCurrentFrame(), k = theoMoc(f, mo), l = k < 0.01 ? Math.sin(f * 1.7) * 3 : 0;
  return (
    <Nen mau="#d9ccb0">
      <Svg>{Array.from({length: 9}, (_, i) => <rect key={i} x={40 + i * 240} y={0} width={110} height={1080} fill="#cdbe9e" opacity={0.7} />)}<rect x={520} y={40} width={880} height={1100} fill="#8a5a34" {...V} strokeWidth={8} /><rect x={580} y={100} width={760} height={1040} fill="#6a6656" /><rect x={580} y={640} width={760} height={500} fill="#4d493c" /></Svg>
      <div style={{position: 'absolute', left: 580, top: 100, width: 760, height: 980, overflow: 'hidden'}}><div style={{position: 'absolute', left: -580, top: -100, width: 1920, height: 1080}}>{children}</div></div>
      <Svg><g transform={`translate(${580 + l} 100) scale(${1 - 0.86 * k} 1) skewY(${-6 * k})`}><rect width={760} height={1040} fill="#c9a06a" {...V} strokeWidth={8} /><rect x={90} y={90} width={580} height={360} fill="#b98d58" {...V} /><rect x={90} y={540} width={580} height={420} fill="#b98d58" {...V} /><circle cx={690} cy={500} r={26} fill="#d9b43a" {...V} strokeWidth={7} /></g>
        <path d="M 580 1080 V 100 H 1340 V 1080" fill="none" {...V} strokeWidth={8} /></Svg>
    </Nen>
  );
};
export const TuLanhCua: React.FC<{so?: boolean; noi?: [number, number][]; cui?: Moc; bieu?: 'thuong' | 'cuoiGan'; tay?: Moc; nhinY?: Moc}> = ({so, noi, cui = [[0, 0]], bieu = 'thuong', tay = [[0, 8]], nhinY = [[0, 0]]}) => {
  const f = useCurrentFrame();
  return <NguoiPhang x={960} y={1330} s={2} vai="hm001-tu-lanh" seed="tl" noi={noi} cui={theoMoc(f, cui)} nhinY={theoMoc(f, nhinY)} bieu={[[0, bieu]]} tayT={theoMoc(f, tay)} tayP={so ? 60 + Math.sin(f / 2) * 5 : 8} cam={so ? {T: <g transform="scale(.62)"><rect x={-70} y={-92} width={140} height={184} rx={10} fill="#2f4a6e" {...V} /></g>, P: 'butBi'} : undefined} />;
};
// cửa mơ ước: mỗi vạn tệ thêm một ổ khóa
export const NhieuKhoa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Nen mau="#d9ccb0"><Svg>
      <rect x={1010} y={40} width={620} height={1100} fill="#8a5a34" {...V} strokeWidth={8} /><rect x={1060} y={90} width={520} height={1050} fill="#c9a06a" {...V} strokeWidth={7} />
      {Array.from({length: 12}, (_, i) => { const t = 8 + i * 6, x = 1160 + (i % 3) * 160, y = 200 + Math.floor(i / 3) * 210; return f < t ? null : <g key={i} transform={`translate(${x} ${y}) scale(${nay(f, t) * 1.1}) rotate(${(random(`k${i}`) - 0.5) * 16})`}><path d="M -26 0 v -34 q 26 -34 52 0 v 34" fill="none" stroke={VIEN} strokeWidth={20} /><path d="M -26 0 v -34 q 26 -34 52 0 v 34" fill="none" stroke="#c9ccd2" strokeWidth={10} /><rect x={-46} y={-4} width={92} height={78} rx={12} fill="#d9a23a" {...V} /><circle cx={0} cy={28} r={10} fill={VIEN} /></g>; })}
    </Svg>
      <NguoiPhang x={560} y={1150} s={1.75} vai="hm001-quy" seed="quy" quay={0.4} nhin={theoMoc(f, [[0, 0.8], [40, 0.8], [50, 0]])} nhinY={theoMoc(f, [[0, -0.3], [40, -0.3], [50, 0.6]])} bieu={[[0, 'vui'], [46, 'cuoiToe']]} tayT={theoMoc(f, [[0, 60], [50, 60], [58, 74], [66, 60], [74, 74], [82, 60]])} tayP={60} cam={{T: <TienXap />}} />
    </Nen>
  );
};
export const TienXap: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}>{[2, 1, 0].map((i) => <rect key={i} x={-58 + i * 5} y={-34 - i * 9} width={116} height={62} rx={5} fill={i ? '#e88a8a' : '#f2a0a0'} {...V} strokeWidth={4} />)}<circle cx={0} cy={-3} r={17} fill="#fbe0d0" {...V} strokeWidth={3} /><ChuT x={0} y={5} s={22} f="#a3242f">100</ChuT></g>;

// ================================================================ bữa trưa
export const DiaDua: React.FC<{n?: number}> = ({n = 4}) => (
  <g transform="translate(0 -200)"><ellipse cx={0} cy={0} rx={100} ry={15} fill="#fdfdfa" {...V} strokeWidth={4} />{Array.from({length: n}, (_, i) => <g key={i} transform={`translate(${-54 + i * 36} -6)`}><path d="M -26 0 Q 0 16 26 0 L 2 -58 Z" fill="#e8434a" {...V} strokeWidth={4} /><path d="M -26 0 Q 0 16 26 0" fill="none" stroke="#4f9a4a" strokeWidth={8} /><circle cx={-4} cy={-18} r={3} fill={VIEN} /><circle cx={8} cy={-22} r={3} fill={VIEN} /></g>)}</g>
);
// KHUNG LẶP (6.5): đôi đũa của ông Tiêu gắp miếng cá thả vào bát của Quý
export const MiengCa: React.FC<{tha?: [number, number]}> = ({tha = [4, 26]}) => {
  const f = useCurrentFrame(), k = chay(f, tha[0], tha[1]), l = chay(f, tha[1] + 6, tha[1] + 24);
  const cx = 420 + 540 * k, cy = 210 + 320 * k;
  const ca = <g><path d="M -150 0 Q -70 -90 90 -66 Q 170 -40 150 20 Q 60 74 -60 56 Q -130 44 -150 0 Z" fill="#d98a4a" {...V} strokeWidth={8} /><path d="M -80 -20 Q 0 -50 80 -28 M -70 18 Q 10 -6 100 8" fill="none" stroke="#f3c99a" strokeWidth={13} strokeLinecap="round" /></g>;
  const dua = <g transform={`translate(${-l * 760} ${-l * 420})`}><path d="M 130 -20 L -520 -430 M 90 46 L -560 -360" stroke={VIEN} strokeWidth={34} strokeLinecap="round" /><path d="M 130 -20 L -520 -430 M 90 46 L -560 -360" stroke="#b9854a" strokeWidth={20} strokeLinecap="round" /><path d="M -560 -400 L -960 -680" stroke={VIEN} strokeWidth={190} /><path d="M -560 -400 L -960 -680" stroke="#1b1b22" strokeWidth={170} /><path d="M -566 -404 L -606 -432" stroke="#f4f1ea" strokeWidth={178} /><circle cx={-500} cy={-370} r={92} fill="#f0d2b4" {...V} strokeWidth={8} /></g>;
  return (
    <Nen mau="#f6ecd6"><Svg>
      <path d="M 0 700 H 1920" stroke="#e2d3b2" strokeWidth={12} /><path d="M 0 860 H 1920" stroke="#e2d3b2" strokeWidth={12} />
      <ellipse cx={960} cy={960} rx={330} ry={44} fill="#000" opacity={0.18} />
      <path d="M 640 600 Q 960 330 1280 600 Z" fill="#fff" {...V} strokeWidth={9} />{[[820, 520], [900, 470], [1010, 460], [1100, 520], [960, 530]].map(([x, y]) => <path key={x} d={`M ${x} ${y} q 18 -12 34 2`} stroke="#d9d4c4" strokeWidth={9} fill="none" strokeLinecap="round" />)}
      {l > 0 ? <g transform="translate(960 512)">{ca}</g> : null}
      <path d="M 590 590 H 1330 Q 1290 930 960 946 Q 630 930 590 590 Z" fill="#7fb3d0" {...V} strokeWidth={10} /><path d="M 640 690 Q 960 740 1280 690" stroke="#f4f8fb" strokeWidth={16} fill="none" />
      <g transform={`translate(${cx} ${cy})`}>{l > 0 ? null : ca}{dua}</g>
    </Svg></Nen>
  );
};
// Bảng đếm câu hỏi: hỏi Quý bốn, hỏi Khang không
export const CauHoi: React.FC<{x: number; y: number; n: number; tu: number; ten: string; mau: string}> = ({x, y, n, tu, ten, mau}) => {
  const f = useCurrentFrame(); if (f < tu) return null;
  return <Svg><g transform={`translate(${x} ${y}) scale(${nay(f, tu)})`}><rect x={-190} y={-66} width={380} height={132} rx={26} fill="#fffdf4" {...V} strokeWidth={7} /><ChuT x={-54} y={14} s={42}>{ten}</ChuT><ChuT x={128} y={32} s={92} f={mau}>{n}</ChuT></g></Svg>;
};
// camera thứ hai, trên xe
export const HaiCamera: React.FC = () => {
  const f = useCurrentFrame(), z = f % 30 < 12;
  return (
    <Nen mau="#20242c">
      {[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 70 + i * 910, top: 190, width: 870, height: 640, overflow: 'hidden', background: i ? '#4a3f3a' : '#5d7276', border: `10px solid ${VIEN}`, borderRadius: 24}}>
        <Svg>{i ? <rect x={-20} y={360} width={920} height={300} fill="#33241c" /> : <rect x={-20} y={470} width={920} height={200} fill="#46565a" />}</Svg>
        <NguoiPhang x={280} y={i ? 520 : 590} s={1} tu={i ? 'ghe' : 'dung'} vai={i ? 'hm001-quy-ao-thun' : 'hm001-quy'} seed="quy" quay={0.8} tayP={z ? 84 : 60} bieu={[[0, 'dutKhoat']]} cam={{P: <g transform="rotate(84)"><rect x={-10} y={-150} width={20} height={190} rx={8} fill="#3b3d48" {...V} /><rect x={-14} y={-168} width={28} height={26} rx={6} fill="#e3b43c" {...V} /></g>}} />
        <NguoiPhang x={620} y={(i ? 520 : 590) - (z ? 40 : 0)} s={1} tu={i ? 'ghe' : 'dung'} vai="hm001-khang-dung-toc" seed="khang" quay={0} tayT={z ? 100 : 8} tayP={z ? 100 : 8} bieu={[[0, z ? 'kinhHai' : 'dai']]} />
        <Svg>{Array.from({length: 20}, (_, j) => <path key={j} d={`M 0 ${j * 34} H 870`} stroke="#000" strokeWidth={3} opacity={0.14} />)}<circle cx={50} cy={48} r={14} fill={f % 30 < 16 ? '#ff3b30' : '#5a2020'} /><text x={80} y={64} fontFamily={PHONT} fontWeight={800} fontSize={42} fill="#fff">{i ? 'TRÊN XE  05:41' : 'KIM ĐỈNH  02:17'}</text></Svg>
      </div>)}
    </Nen>
  );
};

// ================================================================ hành lang
export const SoDoNha: React.FC = () => {
  const f = useCurrentFrame(), p: [number, number][] = [[380, 880], [380, 640], [820, 640], [820, 330], [1240, 330], [1240, 560], [1530, 560]];
  const dai = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), tong = dai.reduce((a, b) => a + b, 0);
  let d = chay(f, 2, 52) * tong, i = 0; while (i < dai.length - 1 && d > dai[i]) { d -= dai[i]; i++; }
  const u = Math.min(1, d / dai[i]), x = p[i][0] + (p[i + 1][0] - p[i][0]) * u, y = p[i][1] + (p[i + 1][1] - p[i][1]) * u;
  return (
    <Nen mau="#e9dfc4"><Svg>
      <g fill="#fbf8ee" {...V} strokeWidth={9}><rect x={220} y={130} width={1480} height={860} /></g>
      <g stroke={VIEN} strokeWidth={16} strokeLinecap="round" fill="none"><path d="M 540 990 V 760 M 220 520 H 660 M 660 130 V 520 M 660 760 H 1080 M 1080 760 V 470 M 980 130 V 210 M 1080 990 V 880 M 1390 130 V 440 M 1390 680 V 990 M 1390 680 H 1700" /></g>
      <g transform="translate(420 300)"><rect x={-110} y={-70} width={220} height={130} rx={12} fill="#9ccf9a" {...V} strokeWidth={7} /><ChuT x={0} y={26} s={84}>WC</ChuT></g>
      <path d={`M ${p.slice(0, i + 1).map((q) => q.join(' ')).join(' L ')} L ${x} ${y}`} fill="none" stroke="#c2362e" strokeWidth={16} strokeDasharray="4 34" strokeLinecap="round" />
      {f > 50 ? <g transform={`translate(1530 400) scale(${nay(f, 50)})`}><ChuT x={0} y={40} s={150} f="#c2362e">?</ChuT></g> : null}
    </Svg><NguoiPhang x={x} y={y + 60} s={0.42} vai="hm001-quy" seed="quy" quay={0} bieu={[[0, 'lo']]} /></Nen>
  );
};
// bàn chân lún trong thảm dày, tiếng bước nhỏ dần
export const ChanTham: React.FC = () => {
  const f = useCurrentFrame();
  const chan = (pha: number, x0: number) => { const t = (f / 30 + pha) % 1, n = t < 0.5 ? Math.sin(t * 2 * Math.PI) * 70 : 0, x = x0 + f * 5 + (t < 0.5 ? (t * 2 - 0.5) * 150 : (1.5 - t * 2) * 150); return <g transform={`translate(${x} ${790 - n})`}><rect x={-50} y={-900} width={100} height={850} fill="#4a5474" {...V} strokeWidth={8} /><path d="M -84 40 Q -96 -70 -6 -72 Q 100 -66 176 -10 Q 210 40 170 44 H -70 Z" fill="#c63a30" {...V} strokeWidth={8} /></g>; };
  return (
    <Nen mau="#2a352f"><Svg><rect x={-20} y={0} width={1960} height={560} fill="#35423c" /><path d="M 0 560 H 1920" {...V} strokeWidth={9} /><rect x={-20} y={560} width={1960} height={540} fill="#4b1f28" />
      {chan(0, 640)}{chan(0.5, 700)}
      {Array.from({length: 66}, (_, i) => <path key={i} d={`M ${i * 30 - 20} 1090 Q ${i * 30 - 10 + (i % 3) * 7} 860 ${i * 30 - 24 + (i % 5) * 9} ${770 + (i % 4) * 14} Q ${i * 30 + 26} 870 ${i * 30 + 26} 1090 Z`} fill={i % 2 ? '#6e2c38' : '#5e2530'} stroke="#2e1218" strokeWidth={4} />)}</Svg></Nen>
  );
};
export const NamBuoc: React.FC<{x0: number; x1: number; y: number; tu: number}> = ({x0, x1, y, tu}) => {
  const f = useCurrentFrame();
  return <Svg>{[1, 2, 3, 4, 5].map((i) => { const t = tu + i * 6, x = x0 + ((x1 - x0) * (i - 0.5)) / 5; return f < t ? null : <g key={i} transform={`translate(${x} ${y}) scale(${nay(f, t)})`}><ellipse rx={46} ry={18} fill="#fff6d8" opacity={0.92} {...V} strokeWidth={4} /><ChuT x={0} y={12} s={36} f="#c2362e">{i}</ChuT></g>; })}</Svg>;
};

// ================================================================ ga ra, thùng rỗng
// KHUNG LẶP (6.4): nhìn từ trên xuống lòng thùng Phi Tốc. bong: bóng đầu Quý ghé vào
export const NhinThungRong: React.FC<{bong?: boolean}> = ({bong = true}) => {
  const f = useCurrentFrame(), A = [[330, 50], [1590, 50], [1590, 1030], [330, 1030]], B = [[610, 270], [1310, 270], [1310, 800], [610, 800]];
  const mat = (a: number, b: number, mau: string) => { const p = (P: number[][], i: number) => P[i].join(' '), t = (i: number, k: number) => [0, 1].map((j) => A[i][j] + (B[i][j] - A[i][j]) * k).join(' '); return <g key={mau}><path d={`M ${p(A, a)} L ${p(A, b)} L ${p(B, b)} L ${p(B, a)} Z`} fill={mau} {...V} strokeWidth={7} />{[0.33, 0.66].map((k) => <path key={k} d={`M ${t(a, k)} L ${t(b, k)}`} stroke={VIEN} strokeWidth={4} opacity={0.5} />)}</g>; };
  return (
    <Nen mau="#77767a"><Svg>
      <path d="M 0 300 H 1920 M 0 700 H 1920 M 200 0 V 1080 M 1720 0 V 1080" stroke="#5d5c61" strokeWidth={6} />
      <rect x={290} y={10} width={1340} height={1060} fill="#cfa06a" {...V} strokeWidth={9} />
      {mat(0, 1, '#a8764a')}{mat(1, 2, '#8a6136')}{mat(3, 0, '#9c7040')}{mat(2, 3, '#b98650')}
      <path d="M 610 270 H 1310 V 800 H 610 Z" fill="#c79a62" {...V} strokeWidth={7} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${727 + i * 117} 270 V 800`} stroke={VIEN} strokeWidth={4} opacity={i < 5 ? 0.45 : 0} />)}
      {[[650, 310], [1270, 310], [650, 760], [1270, 760]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={7} fill={VIEN} />)}
      {bong ? <g opacity={0.42} transform={`translate(${960 + Math.sin(f / 16) * 70} 1090) scale(1.7)`}><Bong gay /></g> : null}
      {/* nhãn cam trên vành thùng */}
      <g transform="translate(1500 1010) rotate(-4)"><rect x={-150} y={-62} width={300} height={112} rx={8} fill="#f28a2e" {...V} strokeWidth={7} /><ChuT x={0} y={18} s={62} f="#fff">PHI TỐC</ChuT></g>
    </Svg></Nen>
  );
};
// gạch từng thứ không có trong thùng
export const KhongCo: React.FC<{ds: [number, string, number, number][]}> = ({ds}) => {
  const f = useCurrentFrame();
  return <Svg>{ds.map(([t, c, x, y]) => f < t ? null : <g key={c} transform={`translate(${x} ${y}) scale(${nay(f, t)})`}><ChuT x={0} y={24} s={96} f="#fff6d8" vien="#1b1414">{c}</ChuT><path d={`M ${-c.length * 30} -6 H ${-c.length * 30 + c.length * 60 * chay(f, t + 8, t + 18)}`} stroke="#d0262e" strokeWidth={14} strokeLinecap="round" opacity={f < t + 8 ? 0 : 1} /></g>)}</Svg>;
};

// ================================================================ sổ của Tủ Lạnh. KHUNG LẶP (6.5)
const KhungSo: React.FC<{children: React.ReactNode; lat?: number}> = ({children, lat = 0}) => (
  <Nen mau="#7d8a8c"><Svg>
    <path d="M 0 180 Q 960 90 1920 200 M 0 940 Q 960 860 1920 960" stroke="#5f6b6d" strokeWidth={12} fill="none" />
    <g transform="rotate(-1.5 960 540)">
      <rect x={390} y={30} width={1140} height={1060} rx={34} fill="#2f4a6e" {...V} strokeWidth={10} /><rect x={470} y={76} width={1020} height={980} rx={12} fill="#f6f1e2" {...V} strokeWidth={7} />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M 560 ${236 + i * 108} H 1440`} stroke="#c9c1ac" strokeWidth={4} />)}
      {children}
      {lat > 0 && lat < 1 ? <path d={`M 470 76 Q ${470 + 1020 * (1 - lat)} ${20 - 60 * Math.sin(lat * Math.PI)} ${470 + 1020 * (1 - 2 * lat)} ${76 - 40 * Math.sin(lat * Math.PI)} V ${1056 - 40 * Math.sin(lat * Math.PI)} Q ${470 + 1020 * (1 - lat)} ${1000} 470 1056 Z`} fill="#e9e2cc" {...V} strokeWidth={6} /> : null}
      {Array.from({length: 7}, (_, i) => <g key={i}><circle cx={452} cy={140 + i * 140} r={26} fill="none" stroke={VIEN} strokeWidth={20} /><circle cx={452} cy={140 + i * 140} r={26} fill="none" stroke="#c9ccd2" strokeWidth={10} /></g>)}
    </g>
  </Svg></Nen>
);
const Viet: React.FC<{x: number; y: number; s: number; tu: number; chu: string; dam?: boolean; mau?: string}> = ({x, y, s, tu, chu, dam, mau = '#1f3f8a'}) => {
  const f = useCurrentFrame(), id = React.useId().replace(/:/g, ''), k = interpolate(f, [tu, tu + Math.max(8, chu.length * 0.9)], [0, 1], clamp);
  return <g><clipPath id={id}><rect x={x - 20} y={y - s * 1.2} width={(chu.length * s * 0.6 + 60) * k} height={s * 1.8} /></clipPath><text clipPath={`url(#${id})`} x={x} y={y} fontFamily={chuTay} fontWeight={700} fontSize={s} fill={mau} stroke={dam ? mau : undefined} strokeWidth={dam ? 4 : 0}>{chu}</text></g>;
};
export const TrangSo: React.FC<{tieuDe?: string; dong: [number, string][]; lat?: [number, number]}> = ({tieuDe, dong, lat}) => {
  const f = useCurrentFrame();
  return <KhungSo lat={lat ? interpolate(f, lat, [0.001, 1], clamp) : 0}>{tieuDe ? <text x={970} y={208} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={60} fill={VIEN}>{tieuDe}</text> : null}{dong.map(([t, c], i) => <Viet key={i} x={580} y={328 + i * 108} s={70} tu={t} chu={c} />)}</KhungSo>;
};
export const LatTrang: React.FC<{T?: number; nguoc?: number}> = ({T = 11, nguoc = 1e9}) => {
  const f = useCurrentFrame(), n = Math.floor(f / T), p = (f % T) / T, D = ['06:21  ngủ say', '08:15  trở mình', '10:00  ngáy to', '12:10  dậy', '12:30  ba bát cơm', '13:00  hai cốc nước', 'mạch: tám mươi'];
  return <KhungSo lat={Math.max(0.001, Math.min(0.999, f >= nguoc ? 1 - p : p))}><text x={970} y={208} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={60} fill={VIEN}>ĐẠI SƯ</text>{Array.from({length: 7}, (_, i) => <text key={i} x={580} y={328 + i * 108} fontFamily={chuTay} fontWeight={700} fontSize={70} fill="#1f3f8a">{D[(i + n * 3) % 7]}</text>)}</KhungSo>;
};
// trang cuối: hai câu, viết đậm. hien: khung hiện của từng câu (âm: có sẵn)
export const TrangCuoi: React.FC<{hien?: [number, number]}> = ({hien = [-100, -100]}) => <KhungSo><Viet x={570} y={446} s={104} tu={hien[0]} chu="Rằm: Bích Vân quán." dam mau="#16264f" /><Viet x={570} y={660} s={104} tu={hien[1]} chu="Không cần đưa về." dam mau="#16264f" /></KhungSo>;
export const SoGap: React.FC<{mo?: boolean}> = ({mo}) => mo ? <g><path d="M -96 0 L -70 -30 H 70 L 96 0 Z" fill="#f6f1e2" {...V} /><path d="M 0 -30 V 0" {...V} strokeWidth={4} /></g> : <g><path d="M -58 0 L -44 -26 H 60 L 48 0 Z" fill="#2f4a6e" {...V} /><path d="M -58 0 H 48 V 9 H -58 Z" fill="#f6f1e2" {...V} strokeWidth={4} /></g>;
