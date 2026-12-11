// Bối cảnh hàng hiên nhà giàu kiểu cũ (phủ Tần), vẽ bằng code (2026-12-12). Mỗi mục: mã (kebab-case) -> BoiCanh.
// Ghép từ khối chung: cột, xà, sàn gạch, đèn lồng, mái ngói. Người đứng ở y 1030, s 1,2 (cao khoảng 516 px).
import React from 'react';
import {random} from 'remotion';
import type {BoiCanh} from '../kieu';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron, Dat} from '../khoi/ve';
import {San} from '../khoi/nha';
import {QuangSang} from '../khoi/den';
import {Troi} from '../khoi/ngoai';
import {DenLong, MaiNgoi} from '../khoi/le';
import {NguaGiay, NhaGiay, XapGiayMau} from '../khoi/tam-linh';
import {DayCayXa, MatDat, CayDa, C} from '../khoi/thien-nhien';
import {TuongGach} from '../khoi/lang';
import {CauDoi} from '../khoi/noi-that';

const SAN0 = 770;
const XA_Y = 196; // mép dưới xà đỡ mái
const COT_X = [110, 650, 1270, 1810];
const GO_SON = '#6a2d22'; // gỗ sơn đỏ nâu: cột, khung cửa
const GO_SON_TOI = '#4a1f18';

// Mái ngói đua ra phía trước: dải ngói có hàng ngói, diềm đầu ngói tròn, dải gỗ chạm dưới mái.
const MaiDua: React.FC = () => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={188} f={M.ngoi} khongVien />
      {Array.from({length: 7}, (_, i) => <Ke key={i} d={`M -100 ${-20 + i * 24} H 2020`} o={0.28} w={2.5} />)}
      {Array.from({length: 64}, (_, i) => <Ke key={`n${i}`} d={`M ${-100 + i * 34} -60 V 128`} o={0.14} w={2} />)}
      <Mang d="M -100 70 H 2020 V 128 H -100 Z" o={0.12} />
      {/* diềm mái: hàng đầu ngói tròn */}
      <Hcn x={-100} y={128} w={2120} h={14} f={M.ngoiToi} />
      {Array.from({length: 62}, (_, i) => <Tron key={i} cx={-84 + i * 34} cy={150} r={13} ry={11} f={i % 2 ? M.ngoi : M.ngoiToi} net={2} />)}
      {/* xà đỡ mái và dải gỗ chạm */}
      <Hcn x={-100} y={164} w={2120} h={XA_Y - 164} f={GO_SON} />
      <Hcn x={-100} y={XA_Y - 12} w={2120} h={12} f={GO_SON_TOI} khongVien />
      {Array.from({length: 50}, (_, i) => <path key={i} d={`M ${-92 + i * 42} ${XA_Y} q 10 30 21 0 q 10 30 21 0`} fill="none" stroke={m(M.vang)} strokeWidth={2.4} opacity={0.55} />)}
    </g>
  );
};

// Hai cánh cửa bức bàn: khung gỗ sơn, nửa trên chấn song hình quả trám, nửa dưới ván chạm.
const CuaBucBan: React.FC<{x: number; w: number; y1: number; h: number}> = ({x, w, y1, h}) => {
  const m = useMau();
  const y0 = y1 - h, canh = w / 2;
  return (
    <g>
      <Hcn x={x - w / 2 - 14} y={y0 - 14} w={w + 28} h={h + 14} f={GO_SON_TOI} />
      {[0, 1].map((k) => {
        const cx = x - w / 2 + k * canh;
        return (
          <g key={k}>
            <Hcn x={cx + 3} y={y0} w={canh - 6} h={h} f={GO_SON} />
            {/* nửa trên: trám lồng */}
            <Hcn x={cx + 14} y={y0 + 14} w={canh - 28} h={h * 0.52} f={m.dem ? '#3a2a22' : '#7a5a3c'} net={2} />
            {Array.from({length: 4}, (_, i) => <Ke key={`a${i}`} d={`M ${cx + 14} ${y0 + 14 + i * (h * 0.13)} L ${cx + canh - 14} ${y0 + 14 + (i + 1) * (h * 0.13)} M ${cx + canh - 14} ${y0 + 14 + i * (h * 0.13)} L ${cx + 14} ${y0 + 14 + (i + 1) * (h * 0.13)}`} w={2.5} o={0.55} f={M.vang} />)}
            {/* nửa dưới: ván chạm có ô */}
            <Hcn x={cx + 22} y={y0 + h * 0.6} w={canh - 44} h={h * 0.34} f={GO_SON_TOI} net={2} />
            <Tron cx={cx + canh / 2} cy={y0 + h * 0.77} r={canh * 0.2} ry={canh * 0.2} f={GO_SON} net={2} />
            <Ke d={`M ${cx + canh / 2 - 12} ${y0 + h * 0.77} h 24 M ${cx + canh / 2} ${y0 + h * 0.77 - 12} v 24`} f={M.vang} w={2.5} o={0.6} />
          </g>
        );
      })}
      <Ke d={`M ${x} ${y0} V ${y1}`} w={4} o={0.8} />
      <Tron cx={x - 14} cy={y0 + h * 0.5} r={6} f={M.vang} net={2} />
      <Tron cx={x + 14} cy={y0 + h * 0.5} r={6} f={M.vang} net={2} />
      <Mang d={`M ${x - w / 2} ${y0} H ${x + w / 2} V ${y0 + 30} H ${x - w / 2} Z`} o={0.14} />
    </g>
  );
};

// Chậu cảnh sứ xanh trên đôn gỗ: tán tròn nhiều tầng như cây thế.
const ChauCanh: React.FC<{cao?: number; seed?: string}> = ({cao = 230, seed = 'cc'}) => {
  const m = useMau();
  const r = (s: string) => random(`${seed}-${s}`);
  return (
    <g>
      {/* đôn gỗ */}
      <Hcn x={-46} y={-86} w={92} h={14} f={M.goToi} />
      <Hcn x={-34} y={-72} w={68} h={72} f={M.go} />
      <Hcn x={-46} y={-12} w={92} h={12} f={M.goToi} />
      {/* chậu sứ */}
      <K d="M -52 -184 H 52 Q 56 -124 38 -92 H -38 Q -56 -124 -52 -184 Z" f="#4f7f8c" />
      <Hcn x={-58} y={-196} w={116} h={16} r={6} f="#3f6a76" />
      <Ke d="M -40 -160 Q 0 -146 40 -160 M -34 -128 Q 0 -114 34 -128" f="#cfe3e4" w={3} o={0.55} />
      {/* thân và tán */}
      <path d={`M -4 -196 Q -16 ${-196 - cao * 0.3} 14 ${-196 - cao * 0.5} Q 30 ${-196 - cao * 0.62} 6 ${-196 - cao * 0.76}`} fill="none" stroke={m(M.goToi)} strokeWidth={6} strokeLinecap="round" />
      {[[-46, 0.4, 62], [38, 0.62, 56], [-10, 0.82, 66], [52, 0.38, 40], [-58, 0.62, 40]].map(([dx, t, rr], i) => (
        <Tron key={i} cx={dx + (r(`x${i}`) - 0.5) * 12} cy={-196 - cao * t + (r(`y${i}`) - 0.5) * 10} r={rr} ry={rr * 0.62} f={i % 2 ? M.cay : M.cayToi} net={2.5} />
      ))}
    </g>
  );
};

// Chậu lan/ trúc thấp đặt sàn: chậu sứ nhỏ, vài lá dài.
const ChauLa: React.FC<{seed?: string}> = ({seed = 'cl'}) => (
  <g>
    <K d="M -40 -96 H 40 Q 42 -50 30 -2 H -30 Q -42 -50 -40 -96 Z" f="#5a6f86" />
    <Hcn x={-44} y={-106} w={88} h={14} r={5} f="#46586d" />
    {Array.from({length: 9}, (_, i) => {
      const a = -70 + i * 17.5 + (random(`${seed}-${i}`) - 0.5) * 8, d = 90 + random(`${seed}-h${i}`) * 70;
      return <K key={i} d={`M 0 -104 Q ${Math.sin((a * Math.PI) / 180) * d * 0.5} ${-104 - d * 0.7} ${Math.sin((a * Math.PI) / 180) * d} ${-104 - d * 0.9} Q ${Math.sin((a * Math.PI) / 180) * d * 0.45} ${-104 - d * 0.45} 6 -102 Z`} f={i % 2 ? M.cay : M.la} net={2} />;
    })}
  </g>
);

const PhuTanHien: BoiCanh = {
  ten: 'Hàng hiên nhà giàu kiểu cũ (phủ Tần): hiên lát gạch, cột gỗ sơn, mái ngói đua, cửa bức bàn, câu đối đỏ, đèn lồng, chậu cảnh',
  trong: false, san: SAN0,
  diem: {giua: [960, 1030], ban: [960, 1000], trai: [560, 1030], phai: [1370, 1030], cua: [960, SAN0]},
  Sau: () => {
    const m = useMau();
    return (
      <g>
        <Troi h={900} trang={[1650, 90]} />
        {/* tường sau hiên, vôi cũ */}
        <Hcn x={-100} y={XA_Y} w={2120} h={SAN0 - XA_Y} f={M.voi} khongVien />
        <Hcn x={-100} y={SAN0 - 90} w={2120} h={90} f={M.voiToi} khongVien />
        <Ke d={`M -100 ${SAN0 - 90} H 2020`} w={3} o={0.4} />
        {/* ba gian: mỗi gian hai cánh cửa bức bàn */}
        <CuaBucBan x={380} w={330} y1={SAN0} h={470} />
        <CuaBucBan x={960} w={460} y1={SAN0} h={500} />
        <CuaBucBan x={1540} w={330} y1={SAN0} h={470} />
        {/* bậc thềm đá */}
        <Hcn x={-100} y={SAN0} w={2120} h={40} f="#a8a193" />
        <Hcn x={-100} y={SAN0 + 40} w={2120} h={10} f="#8c867a" khongVien />
        <San y={SAN0 + 50} kieu="gach" mau="#8a7d6c" />
        {/* cột gỗ sơn */}
        {COT_X.map((x) => (
          <g key={x}>
            <Hcn x={x - 30} y={XA_Y - 6} w={60} h={SAN0 - XA_Y + 6} f={GO_SON} />
            <Mang d={`M ${x + 8} ${XA_Y} H ${x + 30} V ${SAN0} H ${x + 8} Z`} o={0.2} />
            <Hcn x={x - 44} y={SAN0 - 36} w={88} h={36} r={4} f="#8f8a7e" />
            <Hcn x={x - 38} y={XA_Y} w={76} h={22} f={GO_SON_TOI} />
          </g>
        ))}
        {/* câu đối đỏ treo ở hai cột giữa */}
        {[650, 1270].map((x, i) => <Dat key={x} x={x + (i ? -22 : 22)} y={SAN0 - 150}><CauDoi h={400} w={58} /></Dat>)}
        {/* biển ngang trên gian giữa */}
        <Hcn x={800} y={XA_Y + 24} w={320} h={58} f="#2a1a16" />
        <Hcn x={808} y={XA_Y + 32} w={304} h={42} f="none" net={2} />
        <path d={`M 850 ${XA_Y + 53} h 70 M 960 ${XA_Y + 40} v 26 M 1010 ${XA_Y + 53} h 50`} stroke={m(M.vang)} strokeWidth={5} opacity={0.8} strokeLinecap="round" />
        <MaiDua />
        {/* chậu cảnh */}
        <Dat x={330} y={SAN0 + 34}><ChauCanh cao={240} seed="pt-c1" /></Dat>
        <Dat x={1600} y={SAN0 + 34}><ChauCanh cao={210} seed="pt-c2" /></Dat>
        <Dat x={1000} y={SAN0 + 30} s={0.8}><ChauLa seed="pt-l1" /></Dat>
        {/* đèn lồng treo dưới xà */}
        {[380, 960, 1540].map((x, i) => <Dat key={x} x={x} y={XA_Y + 4}><DenLong r={i === 1 ? 44 : 36} bat={m.gio !== 'ngay'} /></Dat>)}
      </g>
    );
  },
  Quang: () => (
    <g>
      {[380, 960, 1540].map((x, i) => <QuangSang key={x} x={x} y={XA_Y + (i === 1 ? 80 : 66)} r={i === 1 ? 460 : 360} mau="#ffb066" seed={`pt-den-${i}`} />)}
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={30} y={1130} s={1.0}><ChauLa seed="pt-lt" /></Dat>
    </g>
  ),
};


// ---------------------------------------------------------------- mặt tiền tiệm hàng mã ban đêm (đêm hàn y)
// Tiệm ở nửa phải khung: tường vôi cũ, mái ngói, cửa hai cánh mở hé, hai ô cửa sổ, hàng mã treo trước hiên.
// Lửa trong tiệm do dàn nhịp vẽ chồng lên đúng chỗ cửa (1450, 850), hai cửa sổ (1180, 1760; y 640) và mái (1450, 560).
const MT = 800;
const MatTienTiem: BoiCanh = {
  ten: 'Mặt tiền tiệm hàng mã ban đêm: tiệm ở nửa phải (mái ngói, cửa gỗ hé mở, hai cửa sổ), đường đất, tường rào và cây bên trái',
  trong: false, san: MT,
  diem: {giua: [700, 1030], cua: [1450, 1030], trai: [300, 1030], phai: [1750, 1030]},
  Sau: () => {
    const m = useMau();
    return (
      <g>
        <Troi trang={[420, 150]} />
        <DayCayXa y={MT - 30} cao={260} seed="mt-xa" />
        {/* dãy nhà thấp phía xa bên trái */}
        <Hcn x={-100} y={MT - 250} w={560} h={250} f={M.voiToi} />
        <MaiNgoi x0={-130} x1={480} y={MT - 250} cao={110} hang={3} />
        <Hcn x={120} y={MT - 170} w={90} h={120} f={M.toi} />
        <MatDat y={MT} f={C.dat} seed="mt" vetco={false} />
        <TuongGach x0={470} x1={1000} y={MT + 12} cao={150} seed="mt-t" />
        <Dat x={250} y={MT + 40}><CayDa h={520} bw={150} tanR={380} seed="mt-da" /></Dat>
        {/* thân tiệm */}
        <Hcn x={1040} y={MT - 500} w={1000} h={500} f={M.voi} />
        <Hcn x={1040} y={MT - 130} w={1000} h={130} f={M.voiToi} khongVien />
        <Ke d={`M 1040 ${MT - 130} H 2040`} w={3} o={0.4} />
        {/* hai ô cửa sổ chấn song */}
        {[1180, 1760].map((x) => (
          <g key={x}>
            <Hcn x={x - 90} y={MT - 420} w={180} h={210} f={M.toi} />
            {[-45, 0, 45].map((dx) => <Hcn key={dx} x={x + dx - 5} y={MT - 420} w={10} h={210} f={M.goToi} khongVien />)}
            <Hcn x={x - 104} y={MT - 436} w={208} h={18} f={M.go} />
            <Hcn x={x - 104} y={MT - 214} w={208} h={14} f={M.go} />
          </g>
        ))}
        {/* cửa chính hai cánh mở hé, ngưỡng đá */}
        <Hcn x={1310} y={MT - 470} w={280} h={470} f={M.toi} />
        <K d={`M 1296 ${MT} V ${MT - 486} H 1604 V ${MT} H 1590 V ${MT - 470} H 1310 V ${MT} Z`} f={M.go} />
        <K d={`M 1310 ${MT} L 1250 ${MT - 18} L 1250 ${MT - 450} L 1310 ${MT - 470} Z`} f={M.goToi} />
        <K d={`M 1590 ${MT} L 1648 ${MT - 18} L 1648 ${MT - 450} L 1590 ${MT - 470} Z`} f={M.goToi} />
        <Ke d={`M 1262 ${MT - 380} L 1262 ${MT - 60} M 1636 ${MT - 380} L 1636 ${MT - 60}`} w={3} o={0.5} />
        <Hcn x={1280} y={MT} w={340} h={26} f="#8f8a7e" />
        {/* biển hiệu trên cửa */}
        <Hcn x={1260} y={MT - 540} w={380} h={56} f="#2a1a16" />
        <path d={`M 1320 ${MT - 512} h 60 M 1450 ${MT - 526} v 28 M 1520 ${MT - 512} h 56`} stroke={m(M.vang)} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
        {/* mái ngói đua ra */}
        <MaiNgoi x0={1000} x1={2080} y={MT - 500} cao={170} hang={5} />
        {/* hàng mã trưng trước tiệm */}
        <Dat x={1120} y={MT + 36}><NguaGiay /></Dat>
        <Dat x={1800} y={MT + 30} s={0.9}><NhaGiay /></Dat>
        <Dat x={1680} y={MT + 22}><XapGiayMau w={110} /></Dat>
        {/* đèn lồng giấy dưới mái */}
        <Dat x={1240} y={MT - 492}><DenLong r={30} bat={m.gio !== 'ngay'} /></Dat>
        <Dat x={1660} y={MT - 492}><DenLong r={30} bat={m.gio !== 'ngay'} /></Dat>
      </g>
    );
  },
  Quang: () => (
    <g>
      <QuangSang x={1240} y={MT - 430} r={300} mau="#ffb066" seed="mt-den-1" />
      <QuangSang x={1660} y={MT - 430} r={300} mau="#ffb066" seed="mt-den-2" />
    </g>
  ),
};

export const BO_PHU_TAN: Record<string, BoiCanh> = {
  'hien-phu-tan': PhuTanHien,
  'mat-tien-tiem': MatTienTiem,
};
