// Nhóm bối cảnh ngoài trời, thiên nhiên, lô 2 (2026-12-12). Mỗi mục: mã (kebab-case) -> BoiCanh. Mẫu: tiem-hang-ma trong ../ds-canh.tsx.
// Người đứng ở y 1030, s 1,2 (cao khoảng 516 px). Đường chân trời khoảng y 600–760. Đồ lớp Truoc chỉ ở mép trái, phải.
import React from 'react';
import type {BoiCanh} from '../kieu';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron, Dat} from '../khoi/ve';
import {QuangSang} from '../khoi/den';
import {Mua, Suong, Troi} from '../khoi/ngoai';
import {
  C, CayChuoi, CayKho, Co, DayCayXa, Da, DomDom, DuongDat, MatDat, NuiXa, Nuoc, RaiCo, RuongLua, ThanCay, BuiTreXa, TanCay,
} from '../khoi/thien-nhien';
import {
  BenGo, BiaMo, ChumNuoc, CotDien, HangRao, MoDat, MoXay, NhaNgoi, NhaTranh, NhangDat, Rom, ThuyenDo,
} from '../khoi/lang';
import {
  BienChuX, CayGao, CayThong, CoPhuon, CotKm, CuaHang, DoiBac, DoiChe, DongGach, DuongRay, LauSay, LoGach, LuoiPhoi, MatDuong,
  NhaSan, SongBien, ThacNuoc, ThuyenThung, XaXe,
} from '../khoi/thien-nhien-2';

// Cỏ hai mép dưới khung (lớp Truoc)
const CoMep = ({seed, h = 100}: {seed: string; h?: number}) => (
  <g>
    <Dat x={40} y={1128}><Co so={10} h={h} seed={`${seed}-a`} /></Dat>
    <Dat x={1890} y={1130}><Co so={10} h={h} seed={`${seed}-b`} /></Dat>
  </g>
);

// Bèo, lục bình nổi: các mảng xanh dẹt rải theo vùng nước
const Beo: React.FC<{x0: number; x1: number; y0: number; y1: number; so?: number; seed?: string}> = ({x0, x1, y0, y1, so = 30, seed = 'beo'}) => (
  <g>
    {Array.from({length: so}, (_, i) => {
      const t = ((i * 7919) % 100) / 100, u = ((i * 104729) % 100) / 100;
      const x = x0 + u * (x1 - x0), y = y0 + t * (y1 - y0), s = 0.4 + t * 0.9;
      return <Tron key={`${seed}${i}`} cx={x} cy={y} r={34 * s} ry={8 * s} f={i % 2 ? M.la : M.cay} net={1.8} />;
    })}
  </g>
);

// Khói bếp bay lên từ (0,0): mấy cụm tròn mờ
const Khoi: React.FC = () => (
  <g>
    {[0, 1, 2, 3].map((i) => <Tron key={i} cx={i * 8 - 6} cy={-i * 46 - 20} r={22 + i * 8} ry={18 + i * 6} f="#dfe3e6" khongVien o={0.5 - i * 0.1} />)}
  </g>
);

// Chùm đèn xe đến từ xa: hai quầng sáng và dải sáng hắt xuống đường, chỉ có về đêm
const DenXe: React.FC<{x: number; y: number}> = ({x, y}) => {
  const m = useMau();
  if (!m.dem) return null;
  return (
    <g>
      <QuangSang x={x - 20} y={y - 10} r={130} seed="dx1" mau="#fff3d0" />
      <QuangSang x={x + 20} y={y - 10} r={130} seed="dx2" mau="#fff3d0" />
      <K d={`M ${x - 26} ${y} L ${x + 26} ${y} L ${x + 520} 1140 L ${x - 760} 1140 Z`} f="#fff3d0" khongVien o={0.07} />
    </g>
  );
};

// ---------------------------------------------------------------- 1. bãi biển đêm
const BB = 560;
const BaiBien: BoiCanh = {
  ten: 'Bãi biển: sóng bạc đầu vỗ vào cát, đảo xa mờ, thuyền thúng úp trên cát, thuyền chài ngoài khơi, lưới phơi, dừa',
  trong: false, san: 880,
  diem: {giua: [960, 1030], thung: [330, 960], luoi: [1750, 975]},
  Sau: () => (
    <g>
      <Troi trang={[420, 150]} h={BB + 80 + 140} />
      <NuiXa y={BB + 6} cao={90} o={0.5} seed="bb-dao" buoc={420} />
      <SongBien y1={BB} y2={880} seed="bb" />
      <Dat x={1250} y={BB + 170} s={0.36}><ThuyenDo /></Dat>
      <Dat x={620} y={BB + 90} s={0.2}><ThuyenDo mui={false} /></Dat>
      <K d="M -100 870 Q 300 846 700 866 T 1400 862 T 2020 866 V 1140 H -100 Z" f="#b19c78" />
      <K d="M -100 890 Q 300 872 700 888 T 1400 884 T 2020 888 V 1140 H -100 Z" f={C.cat} khongVien />
      <Dat x={330} y={965}><ThuyenThung r={115} /></Dat>
      <Dat x={1520} y={950} s={0.85} lat><ThuyenThung r={105} /></Dat>
      <Dat x={1790} y={985}><LuoiPhoi w={340} h={240} /></Dat>
      <RaiCo x0={-60} x1={2000} y={1060} n={10} h={36} seed="bb-co" dy={140} />
    </g>
  ),
  Quang: () => (
    <g>
      <Mua seed="bb-mua" />
      <Suong y={BB - 20} h={380} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={40} y={1130}><Da r={46} seed="bb-d1" f="#8d8678" /></Dat>
      <Dat x={1880} y={1134}><Co so={9} h={80} seed="bb-c" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 2. bản làng vùng cao
const BL = 720;
const BanLangVungCao: BoiCanh = {
  ten: 'Bản làng vùng cao: nhà sàn mái cọ trên sườn đồi, ruộng bậc thang xa, núi chồng lớp, khói bếp, chuối',
  trong: false, san: 800,
  diem: {giua: [960, 1030], nha_san: [1500, 880], thang: [460, 880]},
  Sau: () => (
    <g>
      <Troi trang={[300, 150]} h={BL + 140 + 140} />
      <NuiXa y={BL - 30} cao={300} o={0.4} seed="bl-n1" buoc={300} />
      <NuiXa y={BL} cao={190} o={0.55} seed="bl-n2" f={M.cayToi} buoc={240} />
      <DoiBac y={BL + 60} cao={330} xc={460} sig={400} bac={8} seed="bl-b1" />
      <DoiBac y={BL + 60} cao={260} xc={1560} sig={470} bac={7} seed="bl-b2" chin />
      <DayCayXa y={BL + 50} cao={110} seed="bl-xa" o={0.9} />
      <MatDat y={800} f={C.dat} seed="bl" />
      <Dat x={930} y={812} s={0.36}><NhaSan w={520} cao={130} /></Dat>
      <Dat x={1080} y={810} s={0.3}><NhaSan w={520} cao={130} /></Dat>
      <Dat x={380} y={880} s={0.62}><NhaSan w={540} cao={150} /></Dat>
      <Dat x={1520} y={888}><NhaSan w={560} cao={150} /></Dat>
      <Dat x={1520} y={878 - 520}><Khoi /></Dat>
      <Dat x={196} y={900}><CayChuoi h={300} seed="bl-c" /></Dat>
      <Dat x={1880} y={900} s={0.9}><CayChuoi h={300} seed="bl-c2" bap /></Dat>
      <Dat x={1110} y={900} s={0.8}><ChumNuoc r={50} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1450} y={760} r={200} lua seed="bl-lua" muc={0.7} />
      <Mua seed="bl-mua" />
      <Suong y={BL - 60} h={400} />
    </g>
  ),
  Truoc: () => <CoMep seed="bl" />,
};

// ---------------------------------------------------------------- 3. suối đá trong rừng
const SU = 720;
const SuoiBc: BoiCanh = {
  ten: 'Suối đá trong rừng: dòng suối cắt ngang, đá rêu xanh, thân cây rừng, dương xỉ, bờ sỏi phía trước',
  trong: false, san: 910,
  diem: {giua: [960, 1030], suoi: [960, 850], da: [1500, 900]},
  Sau: () => (
    <g>
      <Troi trang={[1500, 130]} h={SU + 140} />
      <DayCayXa y={SU - 10} cao={420} seed="su-xa1" f={M.cayToi} o={0.6} />
      <MatDat y={SU + 10} f={C.coToi} seed="su-bo" vetco={false} />
      <g opacity={0.6}>{[160, 480, 900, 1240, 1600, 1900].map((x, i) => <g key={i} transform={`translate(${x} ${SU + 40})`}><ThanCay h={720} w={50} seed={`su-a${i}`} /></g>)}</g>
      <DayCayXa y={SU + 40} cao={300} seed="su-xa2" f={M.cayToi} o={1} />
      {[240, 760, 1320, 1700].map((x, i) => <g key={i} transform={`translate(${x} ${SU + 90})`}><ThanCay h={900} w={78 - (i % 2) * 10} seed={`su-b${i}`} /></g>)}
      <RaiCo x0={-60} x1={2000} y={SU + 90} n={26} h={64} seed="su-co1" dy={100} />
      <Hcn x={-100} y={SU + 90} w={2120} h={70} f={C.coToi} khongVien />
      <Nuoc y1={790} y2={940} seed="su" f={C.nuoc} vet={30} />
      {Array.from({length: 22}, (_, i) => <Ke key={`dong${i}`} d={`M ${-40 + i * 100 + (i % 3) * 20} ${810 + (i % 5) * 26} q 30 -10 ${60 + (i % 4) * 20} 0`} f="#ffffff" w={3} o={0.55} />)}
      {[[140, 900, 90], [470, 840, 56], [820, 930, 44], [1180, 830, 64], [1560, 925, 84], [1860, 850, 104]].map(([x, y, r], i) => (
        <g key={i}>
          <Dat x={x} y={y}><Da r={r} seed={`su-d${i}`} f={i % 2 ? C.da : C.daToi} /></Dat>
          <Dat x={x} y={y - r * 0.8}><Hcn x={-r * 0.6} y={-r * 0.14} w={r * 1.2} h={r * 0.22} r={r * 0.1} f={M.cay} khongVien o={0.8} /></Dat>
          <Ke d={`M ${x - r * 1.1} ${y - 4} q ${-30} 6 ${-60} 0 M ${x + r * 1.1} ${y - 4} q 30 6 60 0`} f="#ffffff" w={3} o={0.6} />
        </g>
      ))}
      <K d="M -100 940 Q 400 955 960 945 T 2020 952 V 1140 H -100 Z" f="#a79f8a" />
      <Mang d="M -100 940 Q 400 955 960 945 T 2020 952 V 975 H -100 Z" o={0.1} />
      {Array.from({length: 26}, (_, i) => <Tron key={i} cx={60 + i * 75 + (i % 3) * 14} cy={985 + (i % 5) * 32} r={9 + (i % 4) * 3} ry={6 + (i % 3) * 2} f={i % 2 ? C.da : C.daToi} net={1.8} />)}
      <Dat x={1500} y={1040}><Da r={62} seed="su-g1" f={C.daToi} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <DomDom so={10} x0={200} x1={1800} y0={500} y1={800} seed="su-dd" />
      <Mua seed="su-mua" />
      <Suong y={SU - 60} h={420} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={-10} y={1160}><ThanCay h={1400} w={150} seed="su-t1" f={M.goToi} /></Dat>
      <Dat x={1930} y={1134}><Co so={11} h={130} seed="su-c1" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 4. thác nước
const TN = 780;
const ThacNuocBc: BoiCanh = {
  ten: 'Thác nước: vách đá cao bên phải, dòng thác trắng đổ xuống hồ, bọt nước, rừng trên đỉnh, đá bờ',
  trong: false, san: 800,
  diem: {giua: [960, 1030], ho: [1400, 880], chan_thac: [1500, 830]},
  Sau: () => (
    <g>
      <Troi trang={[500, 140]} h={TN + 140} />
      <DayCayXa y={TN - 90} cao={300} seed="tn-xa" f={M.cayToi} o={0.55} x1={1000} />
      <K d="M 900 800 L 900 360 Q 960 240 1120 210 Q 1240 120 1420 150 Q 1560 90 1720 130 Q 1900 120 2020 190 V 800 Z" f={M.kimToi} />
      <K d="M 900 800 L 900 360 Q 960 240 1120 210 L 1180 800 Z" f={M.kim} />
      <Mang d="M 1700 130 Q 1900 120 2020 190 V 800 H 1760 Z" o={0.15} />
      {[[1000, 400], [1100, 560], [1680, 330], [1850, 560], [1260, 330]].map(([x, y], i) => <Ke key={i} d={`M ${x} ${y} l 50 -30 l 30 60 l 50 20`} w={3} o={0.4} />)}
      <DayCayXa y={170} cao={90} seed="tn-top" f={M.cayToi} o={1} x0={1000} x1={2020} />
      <Dat x={1470} y={TN + 20}><ThacNuoc w={230} cao={640} /></Dat>
      <MatDat y={TN + 30} f={C.coToi} seed="tn-bo" vetco={false} />
      <Nuoc y1={TN + 40} y2={905} seed="tn-ho" f={C.nuoc} vet={24} />
      <Tron cx={1480} cy={TN + 42} r={300} ry={30} f="#eef3f4" khongVien o={0.5} />
      {[[300, 850, 70], [640, 890, 40], [1000, 820, 55], [1850, 860, 80], [1180, 900, 36]].map(([x, y, r], i) => <Dat key={i} x={x} y={y}><Da r={r} seed={`tn-d${i}`} f={i % 2 ? C.da : C.daToi} /></Dat>)}
      <K d="M -100 910 Q 500 922 1000 912 T 2020 916 V 1140 H -100 Z" f="#a79f8a" />
      {Array.from({length: 18}, (_, i) => <Tron key={i} cx={80 + i * 110 + (i % 3) * 14} cy={970 + (i % 4) * 40} r={9 + (i % 4) * 3} ry={6 + (i % 3) * 2} f={i % 2 ? C.da : C.daToi} net={1.8} />)}
      {[100, 360].map((x, i) => <g key={x} transform={`translate(${x} ${TN + 100})`}><ThanCay h={900} w={90 - i * 20} seed={`tn-t${i}`} /></g>)}
    </g>
  ),
  Quang: () => (
    <g>
      <Tron cx={1480} cy={TN - 20} r={260} ry={90} f="#e6eef0" khongVien o={0.28} />
      <Mua seed="tn-mua" />
      <Suong y={TN - 80} h={360} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1990} y={1150}><Da r={120} seed="tn-g" f={C.daToi} /></Dat>
      <Dat x={40} y={1132}><Co so={10} h={110} seed="tn-c" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 5. cửa hang động
const HD = 800;
const HangDong: BoiCanh = {
  ten: 'Cửa hang động: khối núi đá, miệng hang vòm tối om, nhũ đá rủ, măng đá, dây leo, hơi lạnh phả ra',
  trong: false, san: HD,
  diem: {giua: [960, 1030], mieng: [960, 840], cua: [960, 800]},
  Sau: () => (
    <g>
      <Troi trang={[260, 130]} h={HD + 140} />
      <DayCayXa y={HD - 430} cao={200} seed="hd-xa" f={M.cayToi} o={0.95} />
      <MatDat y={HD} f={C.datToi} seed="hd" vetco={false} vet={20} />
      <Dat x={960} y={HD + 30}><CuaHang w={760} h={560} /></Dat>
      <Dat x={250} y={HD + 100}><Da r={150} seed="hd-d1" f={C.daToi} /></Dat>
      <Dat x={1700} y={HD + 110}><Da r={170} seed="hd-d2" f={C.daToi} /></Dat>
      <Dat x={1450} y={HD + 120}><Da r={70} seed="hd-d3" f={C.da} /></Dat>
      {Array.from({length: 18}, (_, i) => <Tron key={i} cx={60 + i * 110 + (i % 3) * 18} cy={960 + (i % 4) * 44} r={9 + (i % 4) * 3} ry={6 + (i % 3) * 2} f={i % 2 ? C.da : C.daToi} net={1.8} />)}
      <RaiCo x0={-60} x1={2000} y={HD + 80} n={16} h={50} seed="hd-co" dy={90} />
    </g>
  ),
  Quang: () => (
    <g>
      <Tron cx={960} cy={HD - 40} r={340} ry={70} f="#dfe5e8" khongVien o={0.3} />
      <Tron cx={900} cy={HD + 30} r={420} ry={40} f="#dfe5e8" khongVien o={0.22} />
      <Mua seed="hd-mua" />
      <Suong y={HD - 120} h={380} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={-20} y={1150}><Da r={130} seed="hd-g1" f={C.daToi} /></Dat>
      <Dat x={1900} y={1132}><Co so={10} h={100} seed="hd-c" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 6. đồi chè
const DC = 700;
const DoiCheBc: BoiCanh = {
  ten: 'Đồi chè: đồi nối đồi trải hàng chè xanh, đất đỏ, núi xa trong sương, cây che bóng, lối mòn đất đỏ',
  trong: false, san: 900,
  diem: {giua: [960, 1030], loi_mon: [960, 940], cay: [1650, 900]},
  Sau: () => (
    <g>
      <Troi trang={[1500, 140]} h={DC + 100 + 140} />
      <NuiXa y={DC - 20} cao={220} o={0.4} seed="dc-n1" buoc={300} />
      <NuiXa y={DC + 20} cao={130} o={0.5} seed="dc-n2" f={M.cayToi} buoc={220} />
      <DoiChe y={DC + 80} cao={250} xc={560} sig={650} hang={9} seed="dc-a" />
      <DoiChe y={DC + 150} cao={190} xc={1500} sig={560} hang={7} seed="dc-b" />
      <MatDat y={900} f="#9a5f42" seed="dc-d" vetco={false} vet={20} />
      {Array.from({length: 28}, (_, i) => <Tron key={i} cx={-40 + i * 76} cy={900} r={46} ry={34} f={i % 3 ? M.cay : M.la} net={2} />)}
      <Hcn x={-100} y={900} w={2120} h={14} f="#9a5f42" khongVien />
      <Dat x={1660} y={908}><ThanCay h={380} w={44} seed="dc-tc" f={M.goToi} /></Dat>
      <Dat x={1660} y={908}><TanCay h={380} r={240} seed="dc-tan" reTha={0} /></Dat>
      <Dat x={380} y={940} s={0.6}><NhaTranh w={420} seed="dc-nt" /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <Mua seed="dc-mua" />
      <Suong y={DC - 40} h={400} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={30} y={1134}><Co so={11} h={110} seed="dc-c1" /></Dat>
      <Dat x={1900} y={1134}><Co so={11} h={110} seed="dc-c2" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 7. rừng thông sương mù
const RT = 740;
const RungThong: BoiCanh = {
  ten: 'Rừng thông sương mù: hàng thông xa gần chìm trong sương, thân thông gần hai bên, lối mòn, thảm lá kim',
  trong: false, san: RT,
  diem: {giua: [960, 1030], loi_mon: [960, 880]},
  Sau: () => (
    <g>
      <Troi trang={[1450, 110]} h={RT + 140} />
      <g opacity={0.5}>
        {Array.from({length: 10}, (_, i) => <Dat key={i} x={60 + i * 210 + (i % 3) * 30} y={RT - 40}><CayThong h={420 + (i % 4) * 60} seed={`rt-a${i}`} /></Dat>)}
      </g>
      <Hcn x={-100} y={500} w={2120} h={260} f="#dfe5e8" khongVien o={0.35} />
      <MatDat y={RT} f={C.datToi} seed="rt" vetco={false} vet={18} />
      <DuongDat yt={RT} wt={60} yb={1140} wb={1000} f={C.datSang} />
      <g opacity={0.8}>
        {Array.from({length: 7}, (_, i) => <Dat key={i} x={140 + i * 300 + (i % 2) * 50} y={RT + 50}><CayThong h={700 + (i % 3) * 80} seed={`rt-b${i}`} /></Dat>)}
      </g>
      <Hcn x={-100} y={620} w={2120} h={180} f="#dfe5e8" khongVien o={0.28} />
      {[260, 1340, 1700].map((x, i) => <Dat key={x} x={x} y={RT + 120 + i * 10}><CayThong h={980 + i * 40} seed={`rt-c${i}`} tang={10} /></Dat>)}
      {Array.from({length: 26}, (_, i) => <Ke key={i} d={`M ${-60 + i * 85 + (i % 3) * 20} ${RT + 70 + (i % 5) * 60} h ${26 + (i % 3) * 10}`} f={M.goToi} w={3} o={0.5} />)}
      <RaiCo x0={-60} x1={2000} y={RT + 160} n={22} h={46} seed="rt-co" dy={300} />
    </g>
  ),
  Quang: () => (
    <g>
      <Tron cx={500} cy={RT + 20} r={600} ry={60} f="#e6eaec" khongVien o={0.2} />
      <Tron cx={1500} cy={RT + 100} r={600} ry={60} f="#e6eaec" khongVien o={0.18} />
      <Mua seed="rt-mua" />
      <Suong y={RT - 120} h={460} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={-20} y={1160}><ThanCay h={1400} w={150} seed="rt-t1" f={M.goToi} /></Dat>
      <Dat x={1960} y={1170}><ThanCay h={1400} w={170} seed="rt-t2" f={M.goToi} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 8. đầm lầy lau sậy
const DL2 = 700;
const DamLay: BoiCanh = {
  ten: 'Đầm lầy lau sậy: mặt nước tối phủ bèo, bụi lau bông trắng, gốc cây chết, bờ bùn lầy phía trước',
  trong: false, san: 960,
  diem: {giua: [960, 1030], goc_kho: [1500, 880]},
  Sau: () => (
    <g>
      <Troi trang={[1400, 140]} h={DL2 + 40 + 140} />
      <NuiXa y={DL2} cao={110} o={0.4} seed="dm-n" f={M.cayToi} />
      <DayCayXa y={DL2 + 20} cao={110} seed="dm-xa" o={0.8} />
      <Nuoc y1={DL2 + 10} y2={985} seed="dm" f={C.nuocToi} vet={34} />
      <Beo x0={-60} x1={2000} y0={DL2 + 50} y1={960} so={38} seed="dm-beo" />
      {Array.from({length: 16}, (_, i) => {
        const t = ((i * 37) % 16) / 16;
        return <Dat key={i} x={((i * 331) % 2100) - 80} y={DL2 + 40 + t * 230}><LauSay h={130 + t * 220} so={7} seed={`dm-l${i}`} /></Dat>;
      })}
      <Dat x={1500} y={900} s={0.95}><CayKho h={460} seed="dm-kho" w={34} /></Dat>
      <Dat x={420} y={840} s={0.55}><CayKho h={420} seed="dm-kho2" w={30} /></Dat>
      <Dat x={900} y={850}><Da r={36} seed="dm-d" f={C.daToi} /></Dat>
      <K d="M -100 985 Q 300 960 700 982 T 1400 978 T 2020 984 V 1140 H -100 Z" f={C.datToi} />
      <Mang d="M -100 985 Q 300 960 700 982 T 1400 978 T 2020 984 V 1010 H -100 Z" sang o={0.08} />
      {Array.from({length: 14}, (_, i) => <Ke key={i} d={`M ${40 + i * 140} ${1040 + (i % 3) * 30} h ${50 + (i % 4) * 20}`} w={3} o={0.35} />)}
    </g>
  ),
  Quang: () => (
    <g>
      <DomDom so={14} x0={100} x1={1800} y0={640} y1={960} seed="dm-dd" />
      <Mua seed="dm-mua" />
      <Suong y={DL2 - 20} h={420} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={40} y={1150}><LauSay h={620} so={9} seed="dm-t1" /></Dat>
      <Dat x={1890} y={1150}><LauSay h={560} so={9} seed="dm-t2" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 9. đường đê ven sông
const DE = 640;
const DeSong: BoiCanh = {
  ten: 'Đường đê ven sông: mặt đê đất thẳng tắp, mái đê cỏ thoải xuống sông, bờ xa có phi lao, cột mốc, chòi canh đê, cột điện',
  trong: false, san: 880,
  diem: {giua: [960, 1030], moc: [1700, 950], choi: [1500, 840]},
  Sau: () => (
    <g>
      <Troi trang={[400, 150]} h={DE + 40 + 140} />
      <NuiXa y={DE + 6} cao={140} o={0.4} seed="de-n" />
      <DayCayXa y={DE + 20} cao={80} seed="de-xa" o={0.75} />
      {[120, 400, 760, 1100, 1480, 1800].map((x, i) => <Dat key={x} x={x} y={DE + 24} s={0.55 + (i % 2) * 0.1}><CayThong h={420} seed={`de-pl${i}`} tang={7} /></Dat>)}
      <Nuoc y1={DE + 20} y2={780} seed="de-nuoc" vet={30} />
      <K d="M -100 780 Q 500 770 1000 784 T 2020 776 V 905 Q 1000 890 -100 912 Z" f={C.co} />
      <K d="M -100 800 Q 500 790 1000 804 T 2020 796" f="none" net={3} o={0.4} />
      {Array.from({length: 18}, (_, i) => <Ke key={i} d={`M ${i * 120 - 40} ${830 + (i % 3) * 18} q 30 -20 44 -8`} f={C.coToi} w={3} o={0.55} />)}
      <MatDat y={905} f={C.datSang} seed="de" vet={12} vetco={false} />
      <Hcn x={-100} y={900} w={2120} h={12} f={C.coToi} khongVien o={0.85} />
      <Dat x={1500} y={850} s={0.6}><NhaTranh w={420} seed="de-choi" /></Dat>
      <Dat x={1250} y={900}><CotDien h={560} /></Dat>
      <Dat x={1760} y={968}><CotKm h={170} /></Dat>
      <Dat x={150} y={960} s={1.1}><CayThong h={760} seed="de-gan" tang={9} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1330} y={350} r={420} seed="de-den" muc={0.8} />
      <Mua seed="de-mua" />
      <Suong y={DE - 40} h={400} />
    </g>
  ),
  Truoc: () => <CoMep seed="de" />,
};

// ---------------------------------------------------------------- 10. lò gạch bỏ hoang
const LG = 800;
const LoGachBc: BoiCanh = {
  ten: 'Lò gạch bỏ hoang: thân lò vòm gạch ba cửa tối, ống khói cao, đống gạch vỡ, cỏ mọc, cây khô, trời đục',
  trong: false, san: LG,
  diem: {giua: [960, 1030], lo: [1400, 880], dong_gach: [330, 960]},
  Sau: () => (
    <g>
      <Troi trang={[300, 140]} h={LG + 40 + 140} />
      <DayCayXa y={LG - 20} cao={190} seed="lg-xa" f={M.cayToi} o={0.8} />
      <MatDat y={LG} f="#9a6a4c" seed="lg" vet={22} />
      <Dat x={1450} y={880} s={1.2}><LoGach /></Dat>
      <Dat x={420} y={940}><DongGach w={300} h={132} seed="lg-g1" /></Dat>
      <Dat x={1850} y={980} s={0.9}><DongGach w={230} h={110} seed="lg-g2" /></Dat>
      <Dat x={180} y={900} lat s={0.8}><CayKho h={480} seed="lg-kho" w={30} /></Dat>
      {[[760, 1060], [1500, 1050], [1000, 1105], [300, 1080]].map(([x, y], i) => <Hcn key={i} x={x} y={y} w={40} h={18} r={2} f={M.gach} net={2} />)}
      <RaiCo x0={-60} x1={2000} y={LG + 90} n={20} h={58} seed="lg-co" dy={150} />
    </g>
  ),
  Quang: () => (
    <g>
      <Mua seed="lg-mua" />
      <Suong y={LG - 120} h={380} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={30} y={1134}><Co so={11} h={120} seed="lg-c1" /></Dat>
      <Dat x={1900} y={1134}><Co so={11} h={120} seed="lg-c2" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 11. đường tàu hỏa qua cánh đồng
const DR = 650;
const DuongRayBc: BoiCanh = {
  ten: 'Đường tàu hỏa qua cánh đồng: hai thanh ray thu về chân trời, tà vẹt, ruộng hai bên, cột điện, biển chữ X',
  trong: false, san: 900,
  diem: {giua: [960, 1030], ray: [960, 900], bien: [1760, 1040]},
  Sau: () => (
    <g>
      <Troi trang={[300, 130]} h={DR + 20 + 140} />
      <NuiXa y={DR + 6} cao={120} o={0.4} seed="dr-n" />
      <DayCayXa y={DR + 14} cao={90} seed="dr-xa" o={0.75} />
      <RuongLua y1={DR + 10} y2={1140} seed="dr" chin />
      <DuongRay vy={DR + 10} />
      <Dat x={1180} y={724} s={0.2}><CotDien h={640} /></Dat>
      <Dat x={1380} y={810} s={0.42}><CotDien h={640} /></Dat>
      <Dat x={1680} y={930} s={0.82}><CotDien h={640} /></Dat>
      <Dat x={520} y={730} s={0.2}><CotDien h={640} /></Dat>
      <Dat x={300} y={810} s={0.42}><CotDien h={640} /></Dat>
      <Dat x={1760} y={1040}><BienChuX h={380} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <Mua seed="dr-mua" />
      <Suong y={DR - 40} h={360} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={30} y={1134}><Co so={11} h={120} seed="dr-c1" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 12. quốc lộ đêm
const QV = 660;
const QuocLoDem: BoiCanh = {
  ten: 'Quốc lộ vắng: mặt đường nhựa vạch trắng thu về xa, cột cây số, cột điện, đèn xe từ xa tiến tới, ruộng hai bên',
  trong: false, san: 900,
  diem: {giua: [960, 1030], cot_km: [380, 990], xe: [1300, 670]},
  Sau: () => (
    <g>
      <Troi trang={[500, 130]} h={QV + 20 + 140} />
      <NuiXa y={QV + 6} cao={110} o={0.45} seed="ql-n" f={M.cayToi} />
      <DayCayXa y={QV + 16} cao={80} seed="ql-xa" o={0.85} />
      <Hcn x={-100} y={QV + 10} w={2120} h={500} f={C.coToi} khongVien />
      <Hcn x={-100} y={QV + 10} w={2120} h={500} f={C.dat} khongVien o={0.45} />
      <MatDuong vx={1300} vy={QV + 10} wb={900} />
      <Dat x={1300} y={QV + 20} s={0.24}><XaXe /></Dat>
      <Dat x={1010} y={800} s={0.36}><CotDien h={640} /></Dat>
      <Dat x={760} y={915} s={0.6}><CotDien h={640} /></Dat>
      <Dat x={1640} y={800} s={0.36}><CotDien h={640} /></Dat>
      <Dat x={390} y={1000}><CotKm h={190} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <DenXe x={1300} y={QV + 12} />
      <Mua seed="ql-mua" />
      <Suong y={QV - 40} h={360} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1900} y={1134}><Co so={11} h={120} seed="ql-c1" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 13. bãi tha ma ven đồi
const TM = 700;
const mo2 = (x: number, y: number, s: number, i: number) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
    <MoDat w={160 + (i % 3) * 20} seed={`tm-${i}`} />
    <Dat x={(i % 2 ? 1 : -1) * 16} y={8}><BiaMo h={110 + (i % 3) * 14} nghieng={((i % 5) - 2) * 3} /></Dat>
  </g>
);
const BaiThaMa: BoiCanh = {
  ten: 'Bãi tha ma ven đồi: sườn đồi dốc rải mộ đất hoang, bia xiêu, cây khô, cờ phướn rách, nhang tàn, cỏ dại',
  trong: false, san: TM,
  diem: {giua: [960, 1030], co_phuon: [1500, 900]},
  Sau: () => (
    <g>
      <Troi trang={[1500, 130]} h={TM + 100 + 140} />
      <NuiXa y={TM - 20} cao={240} o={0.4} seed="tm-n" buoc={280} />
      <K d={`M -100 ${TM - 60} Q 300 ${TM - 130} 800 ${TM - 100} Q 1300 ${TM - 80} 1700 ${TM - 150} Q 1900 ${TM - 170} 2020 ${TM - 130} V 1140 H -100 Z`} f={C.datToi} />
      <Mang d={`M 1300 ${TM - 80} Q 1700 ${TM - 150} 2020 ${TM - 130} V 1140 H 1500 Z`} o={0.12} />
      <DayCayXa y={TM - 100} cao={90} seed="tm-xa" f={M.cayToi} o={0.8} x0={600} x1={1400} />
      {[[330, 640, 0.42], [560, 690, 0.5], [900, 650, 0.42], [1180, 660, 0.5], [1440, 630, 0.4], [1680, 570, 0.38], [1900, 610, 0.46], [120, 650, 0.45]].map(([x, y, s], i) => mo2(x, y, s, i))}
      <Dat x={1000} y={640} s={0.5}><CayKho h={560} seed="tm-k1" w={30} /></Dat>
      {[[110, 800, 0.95], [880, 860, 0.85], [1330, 800, 0.9], [1780, 830, 1.0], [560, 790, 0.8]].map(([x, y, s], i) => mo2(x, y, s, i + 10))}
      <Dat x={330} y={830} s={0.95}><MoXay w={210} h={96} nghieng={-2} /></Dat>
      <Dat x={1560} y={900}><CayKho h={600} seed="tm-k2" w={36} /></Dat>
      <Dat x={90} y={940} lat><CayKho h={520} seed="tm-k3" w={32} /></Dat>
      <Dat x={250} y={1060} s={1.45}><MoXay w={210} h={96} nghieng={3} /></Dat>
      {mo2(1480, 1040, 1.35, 31)}
      {mo2(1860, 1080, 1.5, 33)}
      <Dat x={420} y={770}><CoPhuon h={300} mau={M.giay} seed="tm-p1" /></Dat>
      <Dat x={1280} y={850}><CoPhuon h={400} mau={M.giayToi} seed="tm-p2" /></Dat>
      <Dat x={1830} y={990} s={1.1}><CoPhuon h={480} mau={M.do} seed="tm-p3" /></Dat>
      <Dat x={810} y={1010} s={1.4}><NhangDat /></Dat>
      <Dat x={1240} y={1020} s={1.4}><NhangDat /></Dat>
      <RaiCo x0={-60} x1={2000} y={TM + 140} n={34} h={80} seed="tm-co" dy={380} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={810} y={950} r={220} lua seed="tm-nh1" muc={0.65} mau="#ff5a2a" />
      <QuangSang x={1240} y={960} r={220} lua seed="tm-nh2" muc={0.65} mau="#ff5a2a" />
      <Mua seed="tm-mua" />
      <Suong y={TM - 50} h={400} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={30} y={1134}><Co so={12} h={130} seed="tm-c1" /></Dat>
      <Dat x={1900} y={1134}><Co so={12} h={130} seed="tm-c2" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 14. ao làng có cây gạo
const AG = 740;
const AoCayGao: BoiCanh = {
  ten: 'Ao làng có cây gạo lớn: cây gạo thân gai trơ cành đầy hoa đỏ bên trái, mặt ao phủ bèo, mái nhà xa, bến ao, hoa gạo rụng',
  trong: false, san: 920,
  diem: {giua: [960, 1030], goc_gao: [380, 940], ben_ao: [1500, 905]},
  Sau: () => (
    <g>
      <Troi trang={[1500, 140]} h={AG + 40 + 140} />
      <NuiXa y={AG} cao={110} o={0.4} seed="ag-n" />
      <DayCayXa y={AG + 14} cao={120} seed="ag-xa" o={0.9} />
      <BuiTreXa x0={1200} x1={1800} y={AG + 24} cao={260} seed="ag-bt" />
      <Dat x={900} y={AG + 40} s={0.4}><NhaNgoi w={700} cao={200} /></Dat>
      <Nuoc y1={AG + 30} y2={915} seed="ag" f={C.nuocToi} vet={30} />
      <Beo x0={400} x1={2000} y0={AG + 60} y1={890} so={30} seed="ag-beo" />
      {Array.from({length: 10}, (_, i) => <Tron key={i} cx={560 + i * 140} cy={800 + (i % 4) * 28} r={10} ry={7} f="#b8382c" net={1.8} />)}
      <Dat x={1500} y={915}><BenGo w={300} sau={120} cao={14} chan={30} /></Dat>
      <K d="M -100 905 Q 400 884 760 912 T 2020 920 V 1140 H -100 Z" f={C.dat} />
      <Hcn x={-100} y={900} w={2120} h={8} f={C.coToi} khongVien o={0.7} />
      <Dat x={330} y={960}><CayGao h={780} seed="ag" /></Dat>
      {Array.from({length: 9}, (_, i) => <Tron key={i} cx={120 + i * 56 + (i % 3) * 14} cy={1004 + (i % 3) * 16} r={11} ry={8} f="#b8382c" net={2} />)}
      <RaiCo x0={-60} x1={2000} y={1070} n={12} h={44} seed="ag-co" dy={110} />
    </g>
  ),
  Quang: () => (
    <g>
      <Mua seed="ag-mua" />
      <Suong y={AG - 60} h={400} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1900} y={1134}><Co so={10} h={110} seed="ag-c" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 15. vườn chuối sau nhà
const VC = 760;
const VuonChuoi: BoiCanh = {
  ten: 'Vườn chuối sau nhà: rặng chuối tàu lá to rách mép, buồng chuối, hàng rào tre, bếp rơm, chum nước, lối mòn đất',
  trong: false, san: VC,
  diem: {giua: [960, 1030], chum: [1560, 930], bep: [300, 930]},
  Sau: () => (
    <g>
      <Troi trang={[1550, 130]} h={VC + 20 + 140} />
      <DayCayXa y={VC - 20} cao={230} seed="vc-xa" f={M.cayToi} o={0.9} />
      <HangRao x0={-100} x1={2020} y={VC + 20} h={120} seed="vc-rao" />
      <MatDat y={VC} f={C.dat} seed="vc" vetco={false} />
      <Dat x={1480} y={VC + 90} s={0.6}><NhaTranh w={460} seed="vc-nt" /></Dat>
      {[160, 420, 700, 960, 1240, 1760].map((x, i) => <Dat key={x} x={x} y={VC + 60 + (i % 2) * 12} s={0.6}><CayChuoi h={330} seed={`vc-s${i}`} /></Dat>)}
      <K d="M 760 1140 Q 900 960 1000 860 Q 1060 800 1120 780 L 1190 790 Q 1100 880 1080 960 Q 1070 1040 1180 1140 Z" f={C.datSang} khongVien o={0.8} />
      {[[300, 900, 0.95, false], [1000, 880, 0.9, true], [1700, 900, 1.0, false]].map(([x, y, s, b], i) => (
        <Dat key={i} x={x as number} y={y as number} s={s as number}><CayChuoi h={380} seed={`vc-g${i}`} bap={b as boolean} /></Dat>
      ))}
      <Dat x={1480} y={950}><ChumNuoc r={72} /></Dat>
      <Dat x={250} y={950}><Rom w={200} seed="vc-rom" /></Dat>
      <RaiCo x0={-60} x1={2000} y={VC + 160} n={24} h={54} seed="vc-co" dy={300} />
    </g>
  ),
  Quang: () => (
    <g>
      <Mua seed="vc-mua" />
      <Suong y={VC - 80} h={380} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={10} y={1150}><CayChuoi h={460} seed="vc-t1" ra={0.7} /></Dat>
      <Dat x={1930} y={1140}><Co so={11} h={120} seed="vc-c1" /></Dat>
    </g>
  ),
};

export const BO_NGOAI_TROI_2: Record<string, BoiCanh> = {
  'bai-bien': BaiBien,
  'ban-lang-vung-cao': BanLangVungCao,
  'suoi': SuoiBc,
  'thac-nuoc': ThacNuocBc,
  'hang-dong': HangDong,
  'doi-che': DoiCheBc,
  'rung-thong': RungThong,
  'dam-lay': DamLay,
  'de-song': DeSong,
  'lo-gach-bo-hoang': LoGachBc,
  'duong-ray': DuongRayBc,
  'quoc-lo-dem': QuocLoDem,
  'bai-tha-ma': BaiThaMa,
  'ao-cay-gao': AoCayGao,
  'vuon-chuoi': VuonChuoi,
};
