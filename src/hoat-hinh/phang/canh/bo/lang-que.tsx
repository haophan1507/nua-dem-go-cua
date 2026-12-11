// Nhóm bối cảnh làng quê, ngoài trời. Mỗi mục: mã (kebab-case, không tiền tố nen-) -> BoiCanh. Xem tiem-hang-ma trong ../ds-canh.tsx làm mẫu.
// Người đứng ở y 1030, s 1,2 (cao khoảng 516 px). Đường chân trời khoảng y 600–760. Đồ lớp Truoc chỉ ở mép trái, phải.
import React from 'react';
import type {BoiCanh} from '../kieu';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron, Dat} from '../khoi/ve';
import {San} from '../khoi/nha';
import {QuangSang} from '../khoi/den';
import {Mua, Suong, Troi} from '../khoi/ngoai';
import {
  C, CayCau, CayChuoi, CayDa, CayKho, CayTre, Co, DayCayXa, Da, DomDom, DuongDat, LuyTre,
  MatDat, NuiXa, Nuoc, RaiCo, RuongLua, ThamSen, ThanCay, BuiTreXa,
} from '../khoi/thien-nhien';
import {
  BuNhin, BenGo, BiaMo, CauTre, MoDat, Mieu, NhangDat, SanDo, MuiDo, Gieng, CocTre, CongLang, CotDien, ChumNuoc, DenDa, DenLong, Dinh, GianMuop, HangRao, MoXay, LuHuong, NhaNgoi, NhaTranh, ThuyenDo, TuongGach,
} from '../khoi/lang';

// Đèn bão nhỏ đặt đất hay treo cọc: quầng nhỏ giữ màu gốc
const DenBao: React.FC = () => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-9} y={-6} w={18} h={6} f={M.kimToi} net={2} />
      <Hcn x={-8} y={-34} w={16} h={28} r={5} f={m.dem ? '#ffd88a' : M.giay} sang={m.dem} net={2} />
      <Hcn x={-10} y={-40} w={20} h={7} f={M.kimToi} net={2} />
      <Ke d="M -6 -40 Q 0 -54 6 -40" f={M.kimToi} w={3} o={1} />
    </g>
  );
};

// ---------------------------------------------------------------- 1. sân đình
const SD = 770;
const SanDinh: BoiCanh = {
  ten: 'Sân đình làng: mái đình cong, cây đa lớn bên phải, tường gạch cũ bên trái, đèn lồng, lư hương',
  trong: false, san: SD,
  diem: {giua: [960, 1030], dinh: [980, 880], goc_da: [1500, 960], long_den: [860, 900]},
  Sau: () => (
    <g>
      <Troi trang={[380, 170]} />
      <DayCayXa y={SD - 20} cao={300} seed="sd-xa" />
      <TuongGach x0={-100} x1={440} y={SD + 12} cao={190} seed="sd-t1" />
      <TuongGach x0={1450} x1={2020} y={SD + 12} cao={160} seed="sd-t2" />
      <MatDat y={SD} f={C.dat} seed="sd" />
      <Hcn x={420} y={SD + 6} w={1120} h={50} f={C.datSang} khongVien o={0.7} />
      <Dat x={990} y={SD + 6}><Dinh w={760} cot={210} /></Dat>
      <Dat x={880} y={SD - 240}><DenLong dai={44} r={32} /></Dat>
      <Dat x={700} y={SD + 100}><DenDa /></Dat>
      <Dat x={1290} y={SD + 74}><LuHuong /></Dat>
      <Dat x={1760} y={SD + 110} s={1.15}><CayDa h={470} bw={170} tanR={430} seed="sd-da" /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={880} y={SD - 170} r={400} lua seed="sd-den" />
      <Mua seed="sd-mua" />
      <Suong y={SD - 140} h={380} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={40} y={1120}><Co so={9} h={90} seed="sd-ct1" /></Dat>
      <Dat x={150} y={1130}><Co so={7} h={70} seed="sd-ct2" /></Dat>
      <Dat x={1880} y={1124}><Co so={9} h={96} seed="sd-ct3" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 2. sân nhà quê
const SN = 740;
const SanNhaQue: BoiCanh = {
  ten: 'Sân nhà quê: nhà ngói ba gian, sân gạch, chum nước, giàn mướp, cây cau và chuối, đèn lồng dưới hiên',
  trong: false, san: SN,
  diem: {giua: [960, 1030], cua: [900, 840], chum: [330, 960], gian: [1600, 900]},
  Sau: () => (
    <g>
      <Troi trang={[1500, 150]} />
      <NuiXa y={SN - 30} cao={130} o={0.4} seed="sn-n" />
      <DayCayXa y={SN - 10} cao={170} seed="sn-xa" />
      <HangRao x0={-100} x1={420} y={SN + 8} h={120} seed="sn-r1" />
      <HangRao x0={1380} x1={2020} y={SN + 8} h={120} seed="sn-r2" />
      <MatDat y={SN} f={C.dat} seed="sn" vetco={false} />
      <Dat x={250} y={SN + 24}><CayChuoi h={340} seed="sn-c1" /></Dat>
      <Dat x={1480} y={SN + 20}><CayCau h={560} seed="sn-cau" /></Dat>
      <Dat x={920} y={SN + 6}><NhaNgoi w={880} cao={220} /></Dat>
      <San y={SN + 26} kieu="gach" mau="#a98a70" />
      <Dat x={330} y={SN + 150}><ChumNuoc r={74} /></Dat>
      <Dat x={1640} y={SN + 130}><GianMuop w={420} h={330} seed="sn-muop" /></Dat>
      <Dat x={660} y={SN - 232}><DenLong dai={38} r={30} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={660} y={SN - 170} r={380} lua seed="sn-den" />
      <Mua seed="sn-mua" />
      <Suong y={SN - 100} h={360} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={30} y={1124} s={1.1}><Co so={9} h={90} seed="sn-ct1" /></Dat>
      <Dat x={1890} y={1126} s={1.1}><Co so={9} h={90} seed="sn-ct2" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 3. đường làng
const DL = 650;
const DuongLang: BoiCanh = {
  ten: 'Đường làng: lũy tre bên trái, đường đất thu về xa, tường gạch và cổng làng bên phải, cột điện nghiêng có đèn',
  trong: false, san: DL,
  diem: {giua: [960, 1030], cot_dien: [1180, 840], cong: [1650, 840], xa: [960, 760]},
  Sau: () => (
    <g>
      <Troi trang={[1040, 170]} />
      <NuiXa y={DL + 10} cao={120} o={0.4} seed="dl-n" />
      <DayCayXa y={DL + 10} cao={150} seed="dl-xa" x0={600} x1={1300} />
      <BuiTreXa x0={500} x1={900} y={DL + 20} cao={260} seed="dl-bt1" o={0.85} />
      <BuiTreXa x0={1010} x1={1400} y={DL + 20} cao={240} seed="dl-bt2" o={0.85} />
      <MatDat y={DL} f={C.dat} seed="dl" vetco={false} />
      <DuongDat yt={DL} wt={70} yb={1140} wb={1720} />
      <LuyTre x0={-80} x1={560} y={800} cao={760} seed="dl-tre" mat={100} />
      <LuyTre x0={380} x1={720} y={720} cao={470} seed="dl-tre2" mat={110} />
      <Dat x={1420} y={800}><CayChuoi h={420} seed="dl-chuoi" ra={1.1} /></Dat>
      <TuongGach x0={1290} x1={2020} y={810} cao={200} seed="dl-tg" />
      <Dat x={1680} y={812}><CongLang w={300} h={340} /></Dat>
      <Dat x={868} y={DL + 6} s={0.32}><CotDien h={640} /></Dat>
      <Ke d="M 868 457 Q 1020 480 1176 250" f={M.kimToi} w={2.5} o={0.9} />
      <Dat x={1180} y={846} xoay={-3}><CotDien h={670} /></Dat>
      <Ke d="M 1120 215 Q 600 330 -100 150 M 1240 215 Q 1700 260 2020 120 M 1180 190 Q 700 280 -100 90" f={M.kimToi} w={2.5} o={0.9} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1262} y={290} r={440} seed="dl-den" muc={0.9} />
      <Mua seed="dl-mua" />
      <Suong y={DL - 60} h={340} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={-10} y={1136} xoay={2}><CayTre h={980} so={4} seed="dl-tt" nghieng={30} w={16} /></Dat>
      <Dat x={1930} y={1130}><Co so={9} h={100} seed="dl-ct" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 4. ruộng lúa
const RL = 650;
const RuongLuaBc: BoiCanh = {
  ten: 'Ruộng lúa: bậc ruộng chạy về xa, lũy tre và núi mờ, bù nhìn giữa đồng, cây đa lẻ, bờ đất phía trước',
  trong: false, san: 900,
  diem: {giua: [960, 1030], bu_nhin: [1480, 830], bo: [700, 960]},
  Sau: () => (
    <g>
      <Troi trang={[300, 160]} h={940} />
      <NuiXa y={RL + 10} cao={210} o={0.45} seed="rl-n1" />
      <NuiXa y={RL + 14} cao={120} o={0.5} seed="rl-n2" f={M.cayToi} buoc={120} />
      <BuiTreXa x0={-100} x1={620} y={RL + 22} cao={160} seed="rl-bt1" o={0.8} />
      <BuiTreXa x0={1340} x1={2020} y={RL + 22} cao={140} seed="rl-bt2" o={0.8} />
      <RuongLua y1={RL + 14} y2={910} seed="rl" />
      <Dat x={1760} y={RL + 70} s={0.42}><CayDa h={440} bw={160} tanR={420} seed="rl-da" /></Dat>
      <Dat x={1480} y={820}><BuNhin /></Dat>
      <MatDat y={900} f={C.dat} seed="rl-bo" />
      <Hcn x={-100} y={896} w={2120} h={10} f={C.coToi} khongVien o={0.8} />
    </g>
  ),
  Quang: () => (
    <g>
      <Mua seed="rl-mua" />
      <Suong y={RL - 40} h={380} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={40} y={1122}><Co so={11} h={120} seed="rl-c1" /></Dat>
      <Dat x={170} y={1134}><Co so={8} h={86} seed="rl-c2" /></Dat>
      <Dat x={1880} y={1128}><Co so={11} h={120} seed="rl-c3" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 5. rừng
const RG = 720;
const Rung: BoiCanh = {
  ten: 'Bìa rừng đêm: thân cây to hai bên, rừng xa tầng tầng, lối mòn, cây khô, đom đóm',
  trong: false, san: RG,
  diem: {giua: [960, 1030], loi_mon: [960, 880], cay_kho: [1500, 900]},
  Sau: () => (
    <g>
      <Troi trang={[1250, 120]} />
      <DayCayXa y={RG - 20} cao={420} seed="rg-xa1" f={M.cayToi} o={0.55} />
      <g opacity={0.55}>
        {[120, 420, 700, 980, 1260, 1560, 1850].map((x, i) => <g key={i} transform={`translate(${x + (i % 2) * 30} ${RG - 10})`}><ThanCay h={760} w={50} seed={`rg-a${i}`} /></g>)}
      </g>
      <MatDat y={RG} f={C.datToi} seed="rg" vetco={false} />
      <DuongDat yt={RG} wt={50} yb={1140} wb={1000} f={C.datSang} />
      <g opacity={0.85}>
        <DayCayXa y={RG + 30} cao={300} seed="rg-xa2" f={M.cayToi} o={1} />
      </g>
      {[300, 700, 1260, 1620].map((x, i) => <g key={i} transform={`translate(${x} ${RG + 70 + (i % 2) * 20})`}><ThanCay h={980} w={84 - (i % 2) * 12} seed={`rg-b${i}`} /></g>)}
      <Dat x={1530} y={RG + 120} s={0.95}><CayKho h={560} seed="rg-kho" w={34} /></Dat>
      <g>
        {Array.from({length: 22}, (_, i) => <Tron key={i} cx={-60 + i * 100} cy={-40 + (i % 3) * 30} r={90} ry={80} f={i % 2 ? M.cayToi : M.cay} />)}
        {Array.from({length: 10}, (_, i) => <Ke key={i} d={`M ${i * 210 - 20} 50 q 8 80 -4 150`} f={M.cayToi} w={3} o={0.8} />)}
      </g>
      <RaiCo x0={-60} x1={2000} y={RG + 140} n={30} h={46} seed="rg-co" dy={380} />
      <Dat x={900} y={1020}><Da r={30} seed="rg-da" /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <DomDom so={18} x0={200} x1={1700} y0={520} y1={960} seed="rg-dd" />
      <Mua seed="rg-mua" />
      <Suong y={RG - 60} h={420} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={-20} y={1160}><ThanCay h={1400} w={170} seed="rg-t1" f={M.goToi} /></Dat>
      <Dat x={1960} y={1170}><ThanCay h={1400} w={190} seed="rg-t2" f={M.goToi} /></Dat>
      <Dat x={260} y={1130}><Co so={9} h={100} seed="rg-c1" /></Dat>
      <Dat x={1690} y={1132}><Co so={9} h={100} seed="rg-c2" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 6. hồ sen
const HS = 660;
const HoSen: BoiCanh = {
  ten: 'Hồ sen: lá và hoa sen phủ mặt nước, thôn xa trong sương, bờ đất bên phải có nhà tranh, bến gỗ nhỏ, đèn dầu',
  trong: false, san: 930,
  diem: {giua: [960, 1030], ben: [1000, 930], nha: [1700, 800]},
  Sau: () => (
    <g>
      <Troi trang={[500, 150]} />
      <NuiXa y={HS + 10} cao={170} o={0.5} seed="hs-n1" />
      <NuiXa y={HS + 14} cao={90} o={0.45} seed="hs-n2" f={M.cayToi} />
      <BuiTreXa x0={-100} x1={260} y={HS + 24} cao={210} seed="hs-bt" o={0.55} />
      <g opacity={0.6}>
        <Dat x={420} y={HS + 40} s={0.34}><NhaTranh w={420} seed="hs-n-a" /></Dat>
        <Dat x={640} y={HS + 38} s={0.28}><NhaTranh w={420} seed="hs-n-b" /></Dat>
      </g>
      <Nuoc y1={HS + 20} y2={940} seed="hs-nuoc" />
      <ThamSen x0={-100} x1={1200} y0={HS + 40} y1={830} so={46} hoa={6} seed="hs-xa" rmax={110} />
      <K d="M 1250 700 Q 1180 750 1120 800 Q 1060 860 1000 940 L 2020 940 L 2020 690 Z" f={C.dat} />
      <Mang d="M 1250 700 Q 1180 750 1120 800 Q 1060 860 1000 940 L 1100 940 Q 1180 860 1250 780 Z" o={0.1} />
      <Dat x={1280} y={706}><DenBao /></Dat>
      <Dat x={1700} y={760}><NhaTranh w={470} seed="hs-nt" /></Dat>
      <Dat x={1930} y={800}><CayTre h={700} so={5} seed="hs-tre1" nghieng={-30} /></Dat>
      <Dat x={1470} y={790}><CayTre h={560} so={4} seed="hs-tre2" nghieng={20} /></Dat>
      <Dat x={1040} y={930}><BenGo w={300} sau={150} cao={26} chan={26} /></Dat>
      <MatDat y={950} f={C.dat} seed="hs-bo" />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1280} y={680} r={300} lua seed="hs-den" muc={0.9} />
      <Mua seed="hs-mua" />
      <Suong y={HS - 20} h={400} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={0} y={0}><ThamSen x0={-60} x1={300} y0={940} y1={1120} so={7} hoa={3} seed="hs-gan" rmax={170} /></Dat>
      <Dat x={1850} y={1126}><Co so={9} h={96} seed="hs-c3" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 7. bến sông
const BS = 640;
const BenSong: BoiCanh = {
  ten: 'Bến sông: sông rộng, bờ xa có cây và núi, thuyền đò neo, bến gỗ nhô ra sông, cọc tre, đèn bão',
  trong: false, san: 900,
  diem: {giua: [960, 1030], ben: [1450, 920], do: [560, 850]},
  Sau: () => (
    <g>
      <Troi trang={[1450, 150]} />
      <NuiXa y={BS + 10} cao={230} o={0.45} seed="bs-n1" />
      <NuiXa y={BS + 14} cao={110} o={0.5} f={M.cayToi} seed="bs-n2" />
      <DayCayXa y={BS + 26} cao={90} seed="bs-xa" o={0.75} />
      <Nuoc y1={BS + 20} y2={905} seed="bs-nuoc" vet={44} />
      <Dat x={500} y={850} s={0.72}><ThuyenDo /></Dat>
      <Dat x={1560} y={802} s={0.4}><ThuyenDo mui={false} /></Dat>
      <K d="M -100 905 Q 400 884 900 898 Q 1400 884 2020 900 L 2020 1140 L -100 1140 Z" f={C.cat} />
      <Dat x={1450} y={900}><BenGo w={380} sau={200} cao={26} chan={26} /></Dat>
      <Dat x={1300} y={926}><CocTre h={130} /></Dat>
      <Dat x={1300} y={812}><DenBao /></Dat>
      <Dat x={780} y={922}><CocTre h={100} /></Dat>
      <Ke d="M 740 860 Q 760 890 778 826" f={M.treToi} w={3} o={0.9} />
      <RaiCo x0={-60} x1={2000} y={1010} n={16} h={40} seed="bs-co" dy={200} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1300} y={795} r={300} lua seed="bs-den" muc={0.9} />
      <Mua seed="bs-mua" />
      <Suong y={BS} h={380} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1900} y={1130}><Co so={10} h={100} seed="bs-c1" /></Dat>
      <Dat x={60} y={1130}><Co so={10} h={100} seed="bs-c2" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 8. giếng làng
const GG = 760;
const GiengLang: BoiCanh = {
  ten: 'Giếng làng cổ: giếng gạch có xà ròng rọc, nhà tranh và lũy tre phía sau, cây đa, đèn bão bên miệng giếng',
  trong: false, san: GG,
  diem: {giua: [960, 1030], gieng: [1500, 920], den: [1300, 930]},
  Sau: () => (
    <g>
      <Troi trang={[330, 160]} />
      <DayCayXa y={GG - 20} cao={280} seed="gg-xa" />
      <BuiTreXa x0={-100} x1={560} y={GG + 10} cao={420} seed="gg-bt" o={0.95} />
      <TuongGach x0={1100} x1={1660} y={GG + 14} cao={150} seed="gg-t" />
      <MatDat y={GG} f={C.dat} seed="gg" />
      <Dat x={820} y={GG + 20}><NhaTranh w={400} seed="gg-nt" /></Dat>
      <Dat x={1830} y={GG + 90} s={0.9}><CayDa h={460} bw={160} tanR={400} seed="gg-da" /></Dat>
      <Dat x={1500} y={930} s={1.3}><Gieng /></Dat>
      <Dat x={1290} y={936}><DenBao /></Dat>
      <Dat x={1400} y={930}><Da r={34} seed="gg-d1" /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1290} y={910} r={340} lua seed="gg-den" muc={0.9} />
      <Mua seed="gg-mua" />
      <Suong y={GG - 60} h={360} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={40} y={1124}><Co so={10} h={100} seed="gg-c1" /></Dat>
      <Dat x={1890} y={1126}><Co so={10} h={100} seed="gg-c2" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 9. cầu tre
const CT = 700;
const CauTreBc: BoiCanh = {
  ten: 'Cầu tre khỉ bắc qua kênh: nước hai bên, bờ xa có tre và nhà, bờ gần phủ cỏ, khóm tre hai mép',
  trong: false, san: 940,
  diem: {giua: [960, 1030], dau_cau: [260, 900], cuoi_cau: [1500, 860]},
  Sau: () => (
    <g>
      <Troi trang={[1500, 150]} />
      <NuiXa y={CT} cao={150} o={0.4} seed="ct-n" />
      <DayCayXa y={CT + 14} cao={150} seed="ct-xa" />
      <BuiTreXa x0={-100} x1={500} y={CT + 22} cao={300} seed="ct-bt1" />
      <BuiTreXa x0={1250} x1={2020} y={CT + 22} cao={260} seed="ct-bt2" />
      <Dat x={900} y={CT + 40} s={0.5}><NhaTranh w={420} seed="ct-nt" /></Dat>
      <Nuoc y1={CT + 22} y2={945} seed="ct-nuoc" vet={34} />
      <Dat x={260} y={870}><CauTre dai={1300} cao={50} nhip={160} /></Dat>
      <MatDat y={940} f={C.dat} seed="ct-bo" />
      <Hcn x={-100} y={934} w={2120} h={10} f={C.coToi} khongVien o={0.8} />
      <Dat x={1850} y={940}><CayTre h={680} so={5} seed="ct-t1" nghieng={-30} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <Mua seed="ct-mua" />
      <Suong y={CT - 20} h={380} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={20} y={1130}><CayTre h={760} so={4} seed="ct-t2" nghieng={24} w={15} /></Dat>
      <Dat x={1880} y={1130}><Co so={10} h={100} seed="ct-c1" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 10. miếu dưới gốc cây
const MG = 780;
const MieuBc: BoiCanh = {
  ten: 'Miếu nhỏ dưới gốc đa: gốc đa lớn quấn dải vải đỏ bên trái, miếu gạch mái ngói, bát nhang cháy dở',
  trong: false, san: MG,
  diem: {giua: [960, 1030], mieu: [1480, 900], goc_da: [400, 900]},
  Sau: () => (
    <g>
      <Troi trang={[1550, 150]} />
      <DayCayXa y={MG - 20} cao={280} seed="mg-xa" />
      <BuiTreXa x0={1300} x1={2020} y={MG} cao={420} seed="mg-bt" />
      <MatDat y={MG} f={C.dat} seed="mg" />
      <Dat x={1500} y={MG + 80} s={1.25}><Mieu /></Dat>
      <Dat x={1500} y={MG + 150}><NhangDat /></Dat>
      <Dat x={380} y={900} s={1.35}>
        <g>
          <CayDa h={440} bw={170} tanR={430} seed="mg-da" />
          <K d="M -96 -190 Q 0 -168 96 -190 V -156 Q 0 -134 -96 -156 Z" f={M.do} net={2.5} />
          <Ke d="M -60 -150 q -4 50 6 90 M 40 -146 q 6 44 -4 80" f={M.do} w={7} o={1} />
        </g>
      </Dat>
      <Dat x={1250} y={990}><Da r={40} seed="mg-d" /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1500} y={MG - 10} r={300} lua seed="mg-nhang" muc={0.55} />
      <Mua seed="mg-mua" />
      <Suong y={MG - 80} h={360} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1890} y={1128}><Co so={10} h={100} seed="mg-c1" /></Dat>
      <Dat x={30} y={1130}><Co so={10} h={100} seed="mg-c2" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 11. nghĩa địa quê
const ND = 700;
const mo = (x: number, y: number, s: number, i: number) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
    <MoDat w={170 + (i % 3) * 20} seed={`nd-${i}`} />
    <Dat x={(i % 2 ? 1 : -1) * 20} y={8}><BiaMo h={120 + (i % 3) * 16} nghieng={((i % 5) - 2) * 3} /></Dat>
  </g>
);
const NghiaDia: BoiCanh = {
  ten: 'Nghĩa địa quê: mộ xây và mộ đất to xếp lớp xa gần, bia đá nghiêng, cây khô, nhang cháy đỏ, ma trơi lạnh, sương',
  trong: false, san: ND,
  diem: {giua: [960, 1030], nhang: [1350, 950]},
  Sau: () => (
    <g>
      <Troi trang={[1250, 150]} />
      <NuiXa y={ND} cao={160} o={0.5} seed="nd-n" f={M.cayToi} />
      <DayCayXa y={ND + 10} cao={170} seed="nd-xa" o={0.95} />
      <MatDat y={ND} f={C.datToi} seed="nd" vet={22} />
      <g opacity={0.95}>
        {[120, 300, 540, 760, 1010, 1230, 1470, 1700, 1900].map((x, i) => mo(x, ND + 60 + (i % 2) * 14, 0.7, i))}
      </g>
      <Dat x={1560} y={ND + 120}><CayKho h={620} seed="nd-kho" w={36} /></Dat>
      <Dat x={110} y={ND + 120} s={0.8} lat><CayKho h={480} seed="nd-kho2" w={30} /></Dat>
      {[420, 1760].map((x, i) => <Dat key={x} x={x} y={ND + 150 + i * 10} s={0.78}><MoXay w={210} h={96} nghieng={i ? 2 : -2} /></Dat>)}
      {[60, 1180, 1620].map((x, i) => mo(x, ND + 170 + (i % 2) * 20, 1.05, i + 20))}
      <Dat x={250} y={985} s={1.6}><MoXay w={220} h={100} nghieng={-3} /></Dat>
      <Dat x={1720} y={1000} s={1.7}><MoXay w={220} h={100} nghieng={3} /></Dat>
      {mo(1380, 960, 1.2, 41)}
      <Dat x={1350} y={990} s={1.6}><NhangDat /></Dat>
      <Dat x={820} y={1010} s={1.4}><NhangDat /></Dat>
      <Dat x={800} y={1050}><Da r={26} seed="nd-d" /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1350} y={920} r={260} lua seed="nd-nhang" muc={0.7} mau="#ff5a2a" />
      <QuangSang x={820} y={940} r={200} lua seed="nd-nhang2" muc={0.6} mau="#ff5a2a" />
      <QuangSang x={250} y={735} r={260} lua seed="nd-nhang3" muc={0.6} mau="#ff5a2a" />
      <QuangSang x={1720} y={735} r={260} lua seed="nd-nhang4" muc={0.6} mau="#ff5a2a" />
      <DomDom so={7} x0={300} x1={1700} y0={700} y1={940} seed="nd-matron" />
      <Mua seed="nd-mua" />
      <Suong y={ND - 40} h={380} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={40} y={1126}><Co so={11} h={110} seed="nd-c1" /></Dat>
      <Dat x={1890} y={1130}><Co so={11} h={110} seed="nd-c2" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 12. đường đèo
const DD = 880;
const DuongDeo: BoiCanh = {
  ten: 'Đường đèo núi: vách đá bên trái, mép đường nhìn xuống thung lũng, núi xa chồng lớp trong mây, cột mốc, cây khô',
  trong: false, san: DD,
  diem: {giua: [960, 1030], mep: [1300, 900]},
  Sau: () => (
    <g>
      <Troi trang={[1500, 160]} h={1000} />
      <NuiXa y={620} cao={260} o={0.35} seed="dd-n1" buoc={260} />
      <NuiXa y={700} cao={240} o={0.5} seed="dd-n2" buoc={220} />
      <g opacity={0.55}>
        {[300, 800, 1400].map((x, i) => <ellipse key={i} cx={x} cy={680 + i * 30} rx={380} ry={34} fill="#f0f2f2" />)}
      </g>
      <NuiXa y={790} cao={200} o={0.8} f={M.cayToi} seed="dd-n3" buoc={200} />
      <MatDat y={DD} f="#9a8a6e" seed="dd" vet={20} />
      <Hcn x={-100} y={DD - 10} w={2120} h={20} f={M.goToi} khongVien o={0.6} />
      {[760, 1060, 1360, 1660, 1960].map((x, i) => (
        <g key={i}>
          <Dat x={x} y={DD + 6}><Hcn x={-12} y={-70} w={24} h={70} f="#e8e4d8" /></Dat>
          <Dat x={x} y={DD + 6}><Hcn x={-12} y={-70} w={24} h={14} f={M.do} /></Dat>
        </g>
      ))}
      <K d="M -100 -54 L 440 -54 Q 540 280 470 560 Q 430 760 380 900 L 180 1134 L -100 1134 Z" f="#6f6a62" />
      <Mang d="M 300 -54 L 440 -54 Q 540 280 470 560 Q 430 760 380 900 L 300 900 Z" o={0.14} />
      {[[80, 200], [260, 460], [150, 760], [330, 620]].map(([x, y], i) => <Ke key={i} d={`M ${x} ${y} l 50 -30 l 30 60 l 50 20`} w={3} o={0.4} />)}
      <Dat x={1640} y={DD + 20}><CayKho h={420} seed="dd-kho" w={28} /></Dat>
      <Dat x={1850} y={1000}><Da r={80} seed="dd-d1" /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <Mua seed="dd-mua" />
      <Suong y={620} h={460} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1930} y={1132}><Co so={10} h={100} seed="dd-c1" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 13. trên đò
const TD = 900;
const TrenDo: BoiCanh = {
  ten: 'Trên đò giữa sông: sàn ván đò, mạn đò cong ở xa, sông rộng, bờ xa mờ, mui tre bên trái, mái chèo bên phải',
  trong: false, san: TD,
  diem: {giua: [960, 1030]},
  Sau: () => (
    <g>
      <Troi trang={[1400, 160]} />
      <NuiXa y={590} cao={190} o={0.4} seed="td-n" />
      <DayCayXa y={606} cao={90} seed="td-xa" o={0.7} />
      <Nuoc y1={596} y2={TD + 10} seed="td-nuoc" vet={50} />
      <Dat x={1250} y={730} s={0.3}><ThuyenDo /></Dat>
      <SanDo y={TD} />
      <Ke d="M 1760 960 L 1900 560" f={M.treToi} w={12} o={1} />
      <K d="M 1884 590 L 1930 570 L 1912 480 L 1862 500 Z" f={M.go} net={2.5} />
    </g>
  ),
  Quang: () => (
    <g>
      <Mua seed="td-mua" />
      <Suong y={560} h={460} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={60} y={1150}><MuiDo h={780} r={210} /></Dat>
      <K d="M -100 1000 Q 300 968 960 984 Q 1600 968 2020 1000 V 1140 H -100 Z" f={M.goToi} net={5} />
      <K d="M -100 1000 Q 300 968 960 984 Q 1600 968 2020 1000 V 1036 Q 1600 1004 960 1020 Q 300 1004 -100 1036 Z" f={M.go} net={4} />
      <Mang d="M -100 1000 Q 300 968 960 984 Q 1600 968 2020 1000 V 1012 Q 1600 982 960 998 Q 300 982 -100 1012 Z" sang o={0.12} />
      {[1068, 1098, 1124].map((y, i) => <Ke key={y} d={`M -100 ${y} Q 960 ${y - 22 + i * 3} 2020 ${y}`} w={3} o={0.5} />)}
      {Array.from({length: 14}, (_, i) => <Ke key={i} d={`M ${40 + i * 150} 1040 v 90`} w={2.5} o={0.3} />)}
      <Tron cx={1500} cy={1010} r={10} f={M.kim} net={2} />
      <Tron cx={420} cy={1010} r={10} f={M.kim} net={2} />
    </g>
  ),
};

export const BO_LANG_QUE: Record<string, BoiCanh> = {
  'san-dinh': SanDinh,
  'san-nha-que': SanNhaQue,
  'duong-lang': DuongLang,
  'ruong-lua': RuongLuaBc,
  'rung': Rung,
  'ho-sen': HoSen,
  'ben-song': BenSong,
  'gieng': GiengLang,
  'cau-tre': CauTreBc,
  'mieu': MieuBc,
  'nghia-dia': NghiaDia,
  'duong-deo': DuongDeo,
  'tren-do': TrenDo,
};
