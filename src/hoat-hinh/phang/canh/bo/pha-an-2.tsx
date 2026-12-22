// Bối cảnh bổ sung của pa001 sau lần rà soát 2026-12-21: phòng tạm giữ, nhà họ Tôn (mặt ngoài, phòng khách, bếp), nấm đất trên đồi thông.
import React from 'react';
import {random} from 'remotion';
import type {BoiCanh} from '../kieu';
import {M, useMau} from '../mau';
import {BO_NGOAI_TROI_2} from './ngoai-troi-2';
import {BanGo, CuaSo, San, TuongTrong} from '../khoi/nha';
import {BongTreo, QuangSang} from '../khoi/den';
import {Suong, Troi} from '../khoi/ngoai';
import {GheDau, GiuongSat} from '../khoi/noi-that';
import {CauThangGo, GheGo} from '../khoi/noi-that-2';
import {TuLanhCu} from '../khoi/do-lon-2';
import {CauDoi} from '../khoi/pha-an-2';
import {HuTroCot} from '../../kho-do/ma-quy';
import {AnhCuTon, BangKhen, ChanGap, DiaHatDua} from '../../kho-do/pha-an-2';
import {BatHuong} from '../../kho-do/thay-anh';
import {Dat, Hcn, K, Ke, Mang, Tron} from '../khoi/ve';

const SAN0 = 790;

// Phòng tạm giữ: song sắt bên trái (cửa mở hé, không khóa), giường, chăn gấp ở đầu giường, bàn và hai ghế
const PHONG_TAM_GIU = (chan: boolean): BoiCanh => ({
  ten: 'Phòng tạm giữ: vách song sắt, giường sắt, bàn gỗ hai ghế đẩu, ô cửa sổ cao' + (chan ? ', chăn gấp đầu giường' : ''),
  trong: true, san: SAN0,
  diem: {cua: [240, 1030], ban: [860, 1030], ngoiCanh: [1090, 1030], giuong: [1500, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#c6c1ae" mauToi="#8f8b7b" seed="pa-tg" gach={[[1080, 250, 160, 100]]} />
      <Hcn x={-100} y={540} w={2120} h={SAN0 - 540} f="#87998f" khongVien /><Ke d="M -100 540 H 2020" w={4} o={0.6} /><Hcn x={-100} y={-60} w={2120} h={110} f="#bdb8a6" />
      <San y={SAN0} kieu="gach" mau="#8b867a" />
      <CuaSo x={1500} y={300} w={260} h={130} ma="pa-tg" song={5}><Troi y={0} h={600} trang={[1470, 260]} /></CuaSo>
      <Hcn x={30} y={110} w={420} h={SAN0 - 104} f="#5c6a62" khongVien />
      <Mang d={`M 30 110 H 450 V ${SAN0} H 30 Z`} o={0.25} />
      {Array.from({length: 5}, (_, i) => <Hcn key={i} x={44 + i * 40} y={120} w={12} h={SAN0 - 116} r={5} f={M.kimToi} net={2} />)}
      <Hcn x={24} y={100} w={434} h={22} f={M.kimToi} /><Hcn x={236} y={110} w={18} h={SAN0 - 104} f={M.kimToi} /><Hcn x={444} y={110} w={18} h={SAN0 - 104} f={M.kimToi} />
      <g><K d={`M 250 130 L 372 176 V ${SAN0 + 66} L 250 ${SAN0 + 2} Z`} f="none" net={9} />{[0.25, 0.5, 0.75].map((t) => <Ke key={t} d={`M ${250 + 122 * t} ${130 + 46 * t} V ${SAN0 + 2 + 64 * t}`} f={M.kimToi} w={10} o={1} />)}<Ke d={`M 250 470 L 372 510`} f={M.kimToi} w={10} o={1} /><Hcn x={344} y={478} w={34} h={42} r={4} f={M.kim} /></g>
      <Dat x={740} y={SAN0 + 20} s={1.05}><GheDau /></Dat><Dat x={1090} y={SAN0 + 20} s={1.05}><GheDau /></Dat>
      <BanGo x={900} y={SAN0 + 34} w={360} cao={200} />
      <Dat x={1560} y={SAN0 + 18}><GiuongSat w={460} /></Dat>
      {chan ? <Dat x={1400} y={SAN0 - 84} s={0.75}><ChanGap /></Dat> : null}
      <Dat x={930} y={50}><BongTreo dai={130} /></Dat>
    </g>
  ),
  Quang: () => <QuangSang x={930} y={215} r={680} muc={0.8} />,
});

// Mặt ngoài nhà họ Tôn: ba tầng gạch đỏ của chính xưởng nhà, cổng cao, đôi câu đối hai bên
const GACH = '#a9543f', GACH_TOI = '#7d392b';
const NHA_TON_NGOAI: BoiCanh = {
  ten: 'Mặt ngoài nhà họ Tôn: nhà ba tầng gạch đỏ, cổng sắt cao, đôi câu đối chữ hiếu hai trụ cổng',
  trong: false, san: 830,
  diem: {cong: [960, 1030], trai: [560, 1030], phai: [1360, 1030]},
  Sau: () => (
    <g>
      <Troi trang={[260, 130]} />
      <K d="M -100 700 Q 300 560 700 660 T 1500 600 T 2020 660 V 840 H -100 Z" f="#6f8a62" khongVien />
      <Hcn x={420} y={70} w={1080} h={760} f={GACH} />
      {Array.from({length: 23}, (_, j) => <Ke key={j} d={`M 420 ${102 + j * 32} H 1500 ${Array.from({length: 14}, (_, i) => `M ${460 + i * 76 + (j % 2) * 38} ${102 + j * 32} v 32`).join(' ')}`} f={GACH_TOI} w={2.5} o={0.45} />)}
      <Hcn x={384} y={40} w={1152} h={36} f="#d8cdb2" />{[312, 566].map((y) => <Hcn key={y} x={404} y={y} w={1112} h={24} f="#d8cdb2" />)}
      {[130, 378].map((y) => [520, 790, 1060, 1310].map((x) => <g key={`${x}${y}`}><Hcn x={x - 12} y={y - 12} w={134} h={162} f="#d8cdb2" /><Hcn x={x} y={y} w={110} h={138} f="#6d8791" /><Ke d={`M ${x + 55} ${y} v 138 M ${x} ${y + 50} h 110`} w={5} o={0.9} /><Mang d={`M ${x + 6} ${y + 6} h 34 l -26 124 h -8 Z`} sang o={0.18} /></g>))}
      <Hcn x={-100} y={620} w={760} h={214} f="#95493a" /><Hcn x={1260} y={620} w={760} h={214} f="#95493a" /><Hcn x={-100} y={604} w={760} h={22} f="#d8cdb2" /><Hcn x={1260} y={604} w={760} h={22} f="#d8cdb2" />
      <Hcn x={620} y={340} w={680} h={52} f="#d8cdb2" /><K d="M 590 344 L 640 296 H 1280 L 1330 344 Z" f="#5a4038" />
      {[620, 1180].map((x) => <Hcn key={x} x={x} y={390} w={120} h={446} f="#c9bda0" />)}
      <Hcn x={740} y={392} w={440} h={440} f="#2c2a2e" />
      {[740, 962].map((x) => <g key={x}><Hcn x={x} y={400} w={218} h={432} f="#4a3a36" />{[0, 1, 2, 3].map((i) => <Hcn key={i} x={x + 18 + i * 48} y={420} w={36} h={250} f="#5d4a44" net={2} />)}<Hcn x={x + 18} y={694} w={180} h={116} f="#5d4a44" net={2} /></g>)}
      {[936, 984].map((x) => <g key={x}><Tron cx={x} cy={620} r={15} f="none" net={6} /><Tron cx={x} cy={604} r={9} f={M.vang} /></g>)}
      <Dat x={960} y={404} s={1}><CauDoi rong={560} /></Dat>
      <Hcn x={-100} y={830} w={2120} h={320} f="#9a8f7c" khongVien /><Ke d="M -100 830 H 2020" w={4} o={0.7} /><K d="M 700 832 H 1220 L 1380 1140 H 540 Z" f="#b5aa94" /><Ke d="M 664 900 H 1256 M 620 984 H 1300" w={3} o={0.4} />
      <Suong y={740} h={240} />
    </g>
  ),
};

// Phòng khách nhà họ Tôn: bàn thờ giữa nhà có hũ tro, ảnh cụ, nhang cắm dày, KHÔNG có bát cơm; bằng khen trên tường
const NHA_TON_KHACH: BoiCanh = {
  ten: 'Phòng khách nhà họ Tôn: bàn thờ có hũ tro, ảnh cụ Tôn mặc áo thọ, nhang dày, bằng khen hiếu thuận, cầu thang gỗ',
  trong: true, san: SAN0,
  diem: {banTho: [900, 1030], trai: [420, 1030], thang: [1480, 1030]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={SAN0 + 60} f="#ddd0b2" khongVien /><Hcn x={-100} y={-60} w={2120} h={130} f="#ece2ca" /><Hcn x={-100} y={570} w={2120} h={SAN0 - 570} f="#a87f5c" khongVien /><Ke d="M -100 570 H 2020" w={5} o={0.7} />
      {Array.from({length: 14}, (_, i) => <Hcn key={i} x={-60 + i * 150} y={594} w={120} h={170} f="none" net={2.5} o={0.5} />)}
      <San y={SAN0} kieu="gach" mau="#b09a80" />
      <CuaSo x={150} y={520} w={230} h={330} ma="pa-nt" song={2}><Troi y={0} h={700} trang={[130, 260]} /></CuaSo>
      <Dat x={440} y={330} s={1.15}><BangKhen /></Dat>
      <Hcn x={700} y={130} w={440} h={330} f="#8a2f2c" /><Hcn x={716} y={146} w={408} h={298} f="none" net={3} />
      <Hcn x={640} y={484} w={560} h={26} f={M.go} /><Hcn x={664} y={510} w={512} h={92} f={M.goToi} />{[0, 1, 2].map((i) => <Hcn key={i} x={684 + i * 162} y={526} w={146} h={60} f={M.go} net={2.5} />)}<Hcn x={664} y={602} w={36} h={SAN0 - 586} f={M.goToi} /><Hcn x={1140} y={602} w={36} h={SAN0 - 586} f={M.goToi} />
      <Dat x={905} y={472} s={1.2}><AnhCuTon /></Dat>
      <Dat x={1112} y={430} s={0.95}><HuTroCot /></Dat>
      <Dat x={764} y={484} s={0.95}><BatHuong /></Dat>
      {Array.from({length: 22}, (_, i) => { const x = 730 + random(`nh${i}`) * 68; return <Ke key={i} d={`M ${x} 396 l ${(x - 764) * 0.3} ${-54 - random(`nd${i}`) * 44}`} f="#a4382a" w={3.5} o={0.95} />; })}
      <Dat x={1640} y={SAN0 + 6}><CauThangGo w={560} h={520} n={10} /></Dat>
      <Dat x={420} y={SAN0 + 18} s={1.15}><GheGo /></Dat>
      <Dat x={920} y={70}><BongTreo dai={20} /></Dat>
    </g>
  ),
  Quang: () => <QuangSang x={920} y={360} r={640} mau="#ffe2ae" muc={0.7} />,
};

// Bếp nhà họ Tôn: tường gạch men, bếp có nồi canh cá, phích nước, bàn tách hạt dưa
const NHA_TON_BEP: BoiCanh = {
  ten: 'Bếp nhà họ Tôn: tường gạch men trắng, bệ bếp có nồi canh, phích nước, tủ lạnh, bàn có đĩa hạt dưa',
  trong: true, san: SAN0,
  diem: {ban: [700, 1030], bep: [1400, 1030]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={SAN0 + 60} f="#e4dfd0" khongVien /><Hcn x={-100} y={330} w={2120} h={SAN0 - 330} f="#e9eeea" khongVien />
      <Ke d={`${Array.from({length: 8}, (_, j) => `M -100 ${330 + j * 60} H 2020`).join(' ')} ${Array.from({length: 27}, (_, i) => `M ${-80 + i * 80} 330 V ${SAN0}`).join(' ')}`} f="#9fb0ab" w={2.5} o={0.6} /><Hcn x={-100} y={318} w={2120} h={16} f="#6f9a94" />
      <San y={SAN0} kieu="gach" mau="#a2a398" />
      <CuaSo x={690} y={500} w={360} h={300} ma="pa-nb" song={2}><Troi y={0} h={700} trang={[640, 260]} /></CuaSo>
      <Dat x={260} y={SAN0 + 12}><TuLanhCu /></Dat>
      <Hcn x={1130} y={SAN0 - 210} w={720} h={236} f="#c2b79e" /><Hcn x={1110} y={SAN0 - 232} w={760} h={26} f="#7a7f80" />{[1310, 1490, 1670].map((x) => <Ke key={x} d={`M ${x} ${SAN0 - 204} V ${SAN0 + 24}`} w={3} />)}{[1290, 1330, 1650].map((x) => <Hcn key={x} x={x} y={SAN0 - 110} w={8} h={36} r={4} f={M.kim} net={2} />)}
      <Hcn x={1200} y={SAN0 - 256} w={260} h={26} r={5} f={M.kimToi} /><Tron cx={1330} cy={SAN0 - 258} r={62} ry={9} f="#2a2a30" />
      <Hcn x={1256} y={SAN0 - 350} w={148} h={92} r={10} f={M.kim} /><Tron cx={1330} cy={SAN0 - 350} r={74} ry={15} f="#e6d9ae" /><K d={`M 1290 ${SAN0 - 352} q 26 -14 52 0 l 16 -9 v 18 l -16 -9 q -26 12 -52 0 Z`} f="#8d9aa0" net={2.5} /><Hcn x={1232} y={SAN0 - 330} w={26} h={12} r={4} f={M.kimToi} net={2} /><Hcn x={1402} y={SAN0 - 330} w={26} h={12} r={4} f={M.kimToi} net={2} />
      <Hcn x={1560} y={SAN0 - 372} w={70} h={140} r={14} f="#b8453a" /><Hcn x={1572} y={SAN0 - 398} w={46} h={28} r={6} f={M.kim} /><Ke d={`M 1630 ${SAN0 - 340} q 30 6 26 44 q -2 24 -26 26`} f={M.kimToi} w={8} o={1} />
      {[0, 1, 2, 3].map((i) => <Hcn key={i} x={1710} y={SAN0 - 248 - i * 14} w={92} h={15} r={6} f="#f0ede2" net={2} />)}
      <Hcn x={1130} y={150} w={720} h={150} f="#a87f5c" />{[1310, 1490, 1670].map((x) => <Ke key={x} d={`M ${x} 152 V 298`} w={4} o={0.8} />)}
      <Dat x={500} y={SAN0 + 16} s={1.1}><GheGo /></Dat><Dat x={920} y={SAN0 + 16} s={1.1}><GheGo /></Dat>
      <BanGo x={710} y={SAN0 + 36} w={400} cao={205} /><Dat x={710} y={SAN0 - 165}><DiaHatDua /></Dat>
      <Dat x={710} y={-10}><BongTreo dai={90} /></Dat>
    </g>
  ),
  Quang: () => <g><QuangSang x={710} y={140} r={620} muc={0.6} /></g>,
};

// Nấm đất không bia, một vòng gạch đỏ lành lặn xếp quanh. Gốc: giữa đáy
const NamDatVongGach: React.FC = () => {
  const m = useMau(), v = (tu: number, den: number) => Array.from({length: 22}, (_, i) => (i / 22) * Math.PI * 2).filter((a) => Math.sin(a) >= tu && Math.sin(a) < den).sort((a, b) => Math.sin(a) - Math.sin(b)).map((a) => (
    <g key={a} transform={`translate(${(Math.cos(a) * 300).toFixed(1)} ${(-60 + Math.sin(a) * 74).toFixed(1)}) rotate(${(-Math.cos(a) * Math.sin(a) * 24).toFixed(1)})`}><Hcn x={-34} y={-20} w={68} h={30} r={3} f="#b5523c" /><path d="M -34 -20 l 8 -10 H 42 l -8 10 Z" fill={m('#cc6b52')} stroke={m.vien} strokeWidth={3} strokeLinejoin="round" /></g>
  ));
  return (
    <g>
      <Tron cx={0} cy={-60} r={330} ry={92} f="#6d5640" khongVien o={0.6} />{v(-2, 0)}
      <K d="M -230 -38 Q -200 -120 -110 -176 Q -10 -226 90 -186 Q 190 -140 232 -38 Q 120 6 0 4 Q -130 6 -230 -38 Z" f="#8a6a4a" />
      <Mang d="M -200 -60 Q -150 -140 -60 -182 Q -110 -120 -120 -30 Q -170 -34 -200 -60 Z" sang o={0.1} />{Array.from({length: 20}, (_, i) => <Ke key={i} d={`M ${-160 + random(`nx${i}`) * 320} ${-30 - random(`ny${i}`) * 100} q 9 -8 18 0`} f="#5c432c" w={4} o={0.7} />)}{v(0, 2)}
    </g>
  );
};
const RUNG = BO_NGOAI_TROI_2['rung-thong'];

export const BO_PHA_AN_2: Record<string, BoiCanh> = {
  'phong-tam-giu': PHONG_TAM_GIU(false),
  'phong-tam-giu-chan': PHONG_TAM_GIU(true),
  'nha-ton-ngoai': NHA_TON_NGOAI, 'nha-ton-khach': NHA_TON_KHACH, 'nha-ton-bep': NHA_TON_BEP,
  'doi-thong-nam-dat': {...RUNG, ten: 'Đồi thông sau xưởng gạch: nấm đất mới không bia, vòng gạch đỏ xếp quanh', diem: {...RUNG.diem, nam: [1180, 960], quy: [760, 1030]}, Sau: () => <g><RUNG.Sau /><Dat x={1240} y={960}><NamDatVongGach /></Dat></g>},
};
