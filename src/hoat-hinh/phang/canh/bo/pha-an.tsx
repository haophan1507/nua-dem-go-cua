// Bối cảnh của series Tiếng Gõ Nửa Đêm (pa001–pa010), 2026-12-21. Danh sách đủ: stories/pha-an/ke-hoach-am-hinh.md mục 3.
import React from 'react';
import {random} from 'remotion';
import type {BoiCanh} from '../kieu';
import {M, useMau} from '../mau';
import {BanGo, CuaSo, OCua, San, TranGo, TuongTrong, XaNgang} from '../khoi/nha';
import {BongTreo, DenBan, QuangSang} from '../khoi/den';
import {Troi} from '../khoi/ngoai';
import {AmChen, DenTuyp, GheBang, GheDau, GiuongSat, MocAo, QuatTran, ThungGo} from '../khoi/noi-that';
import {GheGo} from '../khoi/noi-that-2';
import {AoThoTreo, CuaThen, NapTrenNgua, QuanTaiMo} from '../khoi/pha-an';
import {DienThoaiBan} from '../../kho-do/cong-viec';
import {MuLenDo} from '../../kho-do/pha-an';
import {ChongSo} from '../khoi/tam-linh';
import {Dat, Hcn, K, Ke, Mang, Tron} from '../khoi/ve';

const SAN0 = 790;

// ---------------------------------------------------------------- phòng Khương Dực ở khu tập thể
const CUA_X = 470;
export const PHONG_TAP_THE = (bong: boolean, nap = true): BoiCanh => ({
  ten: 'Phòng tập thể của Dực: cửa gỗ cài then treo nắp chai, khe sáng dưới cửa, giường sắt, bàn có đèn',
  trong: true, san: SAN0,
  diem: {cua: [CUA_X, 1030], giua: [900, 1030], ban: [1010, 1030], giuong: [1540, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#cdc6ad" mauToi="#93907a" gach={[[1240, 330, 130, 95]]} seed="pa-tt" />
      <Hcn x={-100} y={560} w={2120} h={SAN0 - 560} f="#8fa79a" khongVien />
      <Ke d="M -100 560 H 2020" w={4} o={0.6} />
      <Hcn x={-100} y={-60} w={2120} h={110} f="#cfc8b8" />
      <San y={SAN0} kieu="gach" mau="#8a8373" />
      <Dat x={CUA_X} y={SAN0}><CuaThen bong={bong} napChai={nap} /></Dat>
      <CuaSo x={1500} y={420} w={210} h={210} ma="pa-tt" song={3}><Troi y={0} h={600} trang={[1470, 330]} /></CuaSo>
      <Dat x={790} y={330}><MocAo w={190} mau={['#5a6640', M.giayToi]} /></Dat>
      <BanGo x={1030} y={SAN0 + 12} w={330} cao={210} />
      <Dat x={920} y={SAN0 - 198} s={0.55}><DenBan /></Dat>
      <Dat x={1120} y={SAN0 - 198} s={0.7}><ChongSo w={110} so={3} /></Dat>
      <Dat x={1025} y={SAN0 - 198} s={0.7}><AmChen /></Dat>
      <Dat x={1560} y={SAN0 + 14}><GiuongSat w={440} /></Dat>
      <Dat x={1030} y={50}><BongTreo dai={190} bat={false} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={880} y={SAN0 - 310} r={470} muc={0.8} />
      <QuangSang x={CUA_X} y={SAN0 + 6} r={190} mau="#ffd27a" muc={0.45} />
    </g>
  ),
});

// ---------------------------------------------------------------- kho lưu trữ của chú Hứa
const BIA = ['#b9a177', '#a88b5e', '#c9b68d', '#8f7a57', '#7f8f86', '#a5695a'];
// Kệ hồ sơ cao tới trần: gáy bìa dựng sát nhau, xen bó giấy nằm. x: giữa, y: sàn
const KeHoSo: React.FC<{x: number; y: number; w: number; h: number; tang?: number; seed: string}> = ({x, y, w, h, tang = 6, seed}) => {
  const x0 = x - w / 2, b = h / tang;
  return (
    <g>
      <Hcn x={x0} y={y - h} w={w} h={h} f={M.goToi} />
      {Array.from({length: tang}, (_, i) => {
        const yt = y - h + (i + 1) * b - 12, ds: React.ReactNode[] = [];
        let cx = x0 + 18, k = 0;
        while (cx < x0 + w - 44) {
          const r = random(`${seed}${i}-${k}`), r2 = random(`${seed}m${i}-${k}`), f = BIA[Math.floor(r2 * BIA.length)];
          if (r < 0.1) cx += 22;
          else if (r < 0.26 && cx < x0 + w - 100) {
            const cao = 2 + Math.floor(r2 * 3);
            for (let j = 0; j < cao; j++) ds.push(<Hcn key={`${k}-${j}`} x={cx + (j % 2) * 4} y={yt - 14 * (j + 1)} w={70} h={14} f={BIA[(j + k) % BIA.length]} net={2} />);
            cx += 82;
          } else {
            const ww = 18 + r * 14, hh = b * (0.62 + r2 * 0.18);
            ds.push(<g key={k}><Hcn x={cx} y={yt - hh} w={ww} h={hh} f={f} net={2} /><Hcn x={cx + 4} y={yt - hh + 12} w={ww - 8} h={20} f={M.giay} net={1.5} /></g>);
            cx += ww;
          }
          k++;
        }
        return <g key={i}>{ds}<Hcn x={x0 - 5} y={yt} w={w + 10} h={12} f={M.go} /></g>;
      })}
      <Hcn x={x0} y={y - h} w={14} h={h} f={M.go} /><Hcn x={x0 + w - 14} y={y - h} w={14} h={h} f={M.go} />
      <Hcn x={x - 34} y={y - h + 8} w={68} h={26} f={M.giay} net={2} />
    </g>
  );
};
// Bếp dầu có ấm. Gốc: đáy bếp.
const BepDau: React.FC = () => (
  <g>
    <Hcn x={-34} y={-22} w={68} h={22} r={6} f={M.xanh} /><Hcn x={-26} y={-48} w={52} h={26} f={M.kimToi} />
    <Ke d="M -14 -44 V -26 M 0 -44 V -26 M 14 -44 V -26" f="#ffb04a" w={5} o={0.9} />
    <K d="M -36 -52 Q -44 -100 0 -102 Q 44 -100 36 -52 Z" f={M.kim} /><K d="M 34 -76 Q 54 -82 58 -98 L 50 -100 Q 46 -90 34 -88 Z" f={M.kim} />
    <path d="M -24 -100 Q 0 -146 24 -100" fill="none" stroke="#2b2620" strokeWidth={6} /><Tron cx={0} cy={-105} r={6} f={M.kimToi} />
  </g>
);
const KHO_LUU_TRU: BoiCanh = {
  ten: 'Kho lưu trữ của chú Hứa: kệ hồ sơ cao tới trần, bàn làm việc một ngọn đèn, bếp dầu, hòm gỗ đựng trà',
  trong: true, san: SAN0,
  diem: {cua: [220, 1030], giua: [760, 1030], ban: [1130, 1030], hom: [1700, 1030]},
  Sau: () => {
    const m = useMau();
    return (
      <g>
        <TuongTrong y1={SAN0} mau="#a9b0a0" mauToi="#7d877b" seed="pa-kho" />
        <San y={SAN0} kieu="gach" mau="#8b867a" />
        <OCua x={210} y={SAN0} w={220} h={440} ma="pa-kho">
          <Hcn x={90} y={300} w={240} h={500} f="#c7b98e" khongVien /><Hcn x={90} y={620} w={240} h={180} f="#8fa79a" khongVien />
        </OCua>
        <Hcn x={92} y={232} w={236} h={88} f={M.go} /><rect x={104} y={243} width={212} height={66} fill={m.sang(m.dem ? '#d9b562' : '#e9cf87')} /><Ke d="M 210 243 V 309" w={6} o={0.8} />
        <KeHoSo x={560} y={SAN0} w={360} h={760} seed="k1" /><KeHoSo x={960} y={SAN0} w={360} h={760} seed="k2" /><KeHoSo x={1360} y={SAN0} w={360} h={760} seed="k3" /><KeHoSo x={1760} y={SAN0} w={360} h={760} seed="k4" />
        <Mang d={`M 380 30 H 1940 V 210 H 380 Z`} o={0.22} />
        <BanGo x={1130} y={SAN0 + 26} w={470} cao={225} />
        <Dat x={960} y={SAN0 - 199} s={0.6}><DenBan /></Dat>
        <Dat x={1105} y={SAN0 - 199} s={0.85}><AmChen /></Dat>
        <Dat x={1270} y={SAN0 - 199} s={0.9}><ChongSo w={130} so={4} /></Dat>
        <Dat x={1640} y={SAN0 + 26}><ThungGo w={230} h={130} nap /></Dat>
        <Dat x={1640} y={SAN0 - 106} s={0.9}><BepDau /></Dat>
        <Dat x={800} y={SAN0 + 26}><GheDau /></Dat>
      </g>
    );
  },
  Quang: () => (
    <g>
      <QuangSang x={915} y={SAN0 - 320} r={560} muc={0.9} />
      <QuangSang x={210} y={SAN0 - 240} r={300} mau="#ffe0a0" muc={0.35} />
    </g>
  ),
};

// ================================================================ đợt 2, tập 1
const TuongDon: React.FC<{seed: string; day?: number}> = ({seed, day = 540}) => (
  <g>
    <TuongTrong y1={SAN0} mau="#d2c9ad" mauToi="#a9a083" seed={seed} />
    <Hcn x={-100} y={day} w={2120} h={SAN0 - day} f="#7f9a8a" khongVien /><Ke d={`M -100 ${day} H 2020`} w={4} o={0.6} />
    <Hcn x={-100} y={-60} w={2120} h={110} f="#d8d2c0" />
  </g>
);
// Hành lang đồn: ghế băng giữa tường, phòng trực có ô kính và điện thoại bàn, cửa phòng hỏi cung bên phải
const HANH_LANG_DON: BoiCanh = {
  ten: 'Hành lang đồn: phòng trực có ô kính và điện thoại bàn, ghế băng kê sát tường, đèn tuýp',
  trong: true, san: SAN0,
  diem: {truc: [370, 1030], ghe: [1040, 1030], cua: [1620, 1030]},
  Sau: () => {
    const m = useMau();
    return (
      <g>
        <TuongDon seed="pa-hl" />
        <San y={SAN0} kieu="gach" mau="#a09a88" />
        <Hcn x={120} y={270} w={500} h={300} f={M.go} /><rect x={138} y={288} width={464} height={264} fill={m.sang(m.dem ? '#c9b272' : '#e6dcb4')} />
        <Hcn x={170} y={320} w={90} h={130} f={M.giay} net={2} /><Ke d="M 182 346 h 64 M 182 366 h 64 M 182 386 h 46" w={2} /><Tron cx={520} cy={352} r={36} f={M.giay} /><Ke d="M 520 352 V 328 M 520 352 L 538 360" w={4} o={0.9} />
        <Ke d="M 370 288 V 552" f={M.goToi} w={8} o={1} />
        <Hcn x={100} y={552} w={540} h={26} f={M.goSang} /><Hcn x={120} y={578} w={500} h={SAN0 - 578} f={M.go} /><Ke d="M 286 592 V 780 M 452 592 V 780" w={3} />
        <Dat x={480} y={556} s={0.95}><DienThoaiBan /></Dat>
        <Hcn x={290} y={222} w={160} h={40} f="#2f4f7a" /><text x={370} y={251} textAnchor="middle" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight={700} fontSize={25} fill={m('#f3ecd8')}>TRỰC BAN</text>
        <Dat x={1050} y={SAN0 + 14}><GheBang w={520} cao={112} /></Dat>
        <Hcn x={950} y={330} w={200} h={130} f="#cfc4a2" /><Ke d="M 972 360 h 156 M 972 386 h 120 M 972 412 h 144" f={M.goToi} w={3} />
        <Hcn x={1490} y={266} w={260} h={SAN0 - 266} f={M.go} /><Hcn x={1512} y={288} w={216} h={SAN0 - 288} f="#6f7f66" /><Hcn x={1538} y={320} w={164} h={130} f="#5f6e57" net={2} /><Hcn x={1538} y={500} w={164} h={250} f="#5f6e57" net={2} /><Tron cx={1702} cy={476} r={10} f={M.kim} />
        <Dat x={760} y={50}><DenTuyp w={260} /></Dat><Dat x={1360} y={50}><DenTuyp w={260} /></Dat>
      </g>
    );
  },
  Quang: () => <g><QuangSang x={760} y={120} r={520} mau="#eaf3e8" muc={0.45} /><QuangSang x={1360} y={120} r={520} mau="#eaf3e8" muc={0.45} /><QuangSang x={370} y={420} r={300} muc={0.35} /></g>,
};
// Phòng hỏi cung: một bàn hai ghế đối nhau, quạt trần, cửa sổ cao có chấn song
const PHONG_HOI_CUNG: BoiCanh = {
  ten: 'Phòng hỏi cung: bàn giữa phòng, hai ghế đối nhau, ghế góc tường, quạt trần, cửa sổ cao có chấn song',
  trong: true, san: SAN0,
  diem: {trai: [610, 1030], phai: [1310, 1030], goc: [1720, 1030]},
  Sau: () => (
    <g>
      <TuongDon seed="pa-hc" day={600} />
      <San y={SAN0} kieu="gach" mau="#8f8a7c" />
      <CuaSo x={960} y={330} w={340} h={130} ma="pa-hc" song={7}><Troi y={0} h={600} trang={[900, 310]} /></CuaSo>
      <Hcn x={90} y={280} w={240} h={SAN0 - 280} f={M.go} /><Hcn x={110} y={300} w={200} h={SAN0 - 300} f="#66715f" /><Hcn x={160} y={360} w={100} h={74} f="#2a3038" /><Ke d="M 185 360 V 434 M 210 360 V 434 M 235 360 V 434" f={M.kim} w={5} o={1} /><Tron cx={290} cy={560} r={10} f={M.kim} />
      <Dat x={620} y={SAN0 + 16} s={1.15}><GheGo /></Dat><Dat x={1300} y={SAN0 + 16} s={1.15}><GheGo /></Dat><Dat x={1720} y={SAN0 + 8} s={1.05}><GheGo /></Dat>
      <BanGo x={960} y={SAN0 + 34} w={520} cao={215} />
      <Dat x={800} y={SAN0 - 176} s={0.5}><DenBan /></Dat><Dat x={1090} y={SAN0 - 176} s={0.75}><AmChen /></Dat>
      <Dat x={960} y={50}><QuatTran dai={60} /></Dat>
    </g>
  ),
  Quang: () => <QuangSang x={790} y={SAN0 - 280} r={560} muc={0.85} />,
};
// Xưởng bị người ta kéo tới đập phá: cánh cửa vỡ làm đôi dựng tựa tường, ván hất tung, áo thọ rơi dưới đất
const DoVo: React.FC = () => (
  <g>
    <g transform="translate(66 806) rotate(-9)"><K d="M 0 0 V -430 H 92 L 70 -330 L 98 -240 L 64 -130 L 86 0 Z" f="#8a6442" /><Ke d="M 32 -4 V -424 M 62 -10 V -424" w={3} /><Hcn x={6} y={-370} w={78} h={22} f={M.go} net={2} /></g>
    <g transform="translate(330 1010) rotate(-83)"><K d="M 0 0 L 22 -120 L -10 -220 L 14 -330 L 0 -400 H 96 V 0 Z" f="#8a6442" /><Ke d="M 40 -6 V -394 M 68 -6 V -394" w={3} /></g>
    {[[1130, 960, 8, 380], [1420, 900, -14, 320], [1240, 1040, -5, 420]].map(([x, y, a, w]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><Hcn x={0} y={-26} w={w} h={26} f={M.goSang} /><Ke d={`M 14 -13 H ${w - 20}`} w={2} /></g>)}
    <g transform="translate(1760 905) rotate(78) scale(0.95)"><AoThoTreo /></g>
  </g>
);
// Xưởng mộc: quan tài mới đóng ở giữa, nắp kê trên hai ngựa gỗ, móc mũ đỏ, hàng áo thọ, kệ hai cái bát úp
export const XUONG_MOC = (mu: boolean, pha = false): BoiCanh => ({
  ten: 'Xưởng mộc: quan tài mở nắp, nắp kê trên hai con ngựa gỗ đóng sẵn sáu đinh, hàng áo thọ, mũ đỏ trên móc, mạt cưa',
  trong: true, san: SAN0,
  diem: {cua: [190, 1030], quan: [760, 1030], nap: [1440, 1030], ban: [430, 1030]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={SAN0 + 60} f="#7c5a3e" khongVien />
      {Array.from({length: 18}, (_, i) => <Ke key={i} d={`M ${-100 + i * 122} -60 V ${SAN0}`} w={3} o={0.4} />)}
      <TranGo y={90} /><XaNgang y={90} />
      <San y={SAN0} kieu="dat" />
      <OCua x={180} y={SAN0} w={210} h={480} ma="pa-xm"><Troi y={0} h={700} /><Hcn x={60} y={600} w={240} h={200} f="#8d8a80" khongVien /></OCua>
      {/* giá dụng cụ, móc mũ, kệ hai bát úp */}
      <Hcn x={350} y={250} w={330} h={150} f={M.goToi} /><g>{[380, 430].map((x) => <g key={x}><Hcn x={x} y={272} w={12} h={64} f={M.goSang} net={2} /><Hcn x={x - 14} y={330} w={40} h={24} f={M.kim} net={2} /></g>)}</g>
      <K d="M 476 276 L 560 296 V 318 L 476 372 Z" f={M.kim} /><Ke d="M 560 296 l 34 -4 v 34 l -34 -4" f={M.goSang} w={9} o={1} />
      <Hcn x={624} y={272} w={22} h={86} f={M.kimToi} net={2} /><Hcn x={615} y={264} w={40} h={20} r={8} f={M.goSang} net={2} />
      <Hcn x={734} y={300} w={42} h={12} f={M.kimToi} net={2} />{mu ? <Dat x={756} y={384} s={0.85}><MuLenDo /></Dat> : null}
      <Hcn x={680} y={470} w={170} h={14} f={M.goSang} />{[724, 806].map((x) => <g key={x}><K d={`M ${x - 32} 470 Q ${x - 28} 438 ${x - 12} 436 H ${x + 12} Q ${x + 28} 438 ${x + 32} 470 Z`} f="#dfe3dd" /><Hcn x={x - 11} y={428} w={22} h={9} f="#dfe3dd" net={2} /><Ke d={`M ${x - 30} 460 H ${x + 30}`} f="#4b6f9c" w={3} o={0.9} /></g>)}
      {pha ? <g><g transform="rotate(16 930 220)"><Hcn x={930} y={214} w={760} h={12} f={M.goSang} /></g>{[1010, 1150].map((x, i) => <Dat key={x} x={x} y={262 + i * 40} s={0.92} xoay={-6}><AoThoTreo /></Dat>)}</g>
        : <g><Hcn x={930} y={214} w={920} h={12} f={M.goSang} />{[1010, 1200, 1390, 1580, 1770].map((x) => <Dat key={x} x={x} y={236} s={0.92}><AoThoTreo /></Dat>)}</g>}
      <Dat x={740} y={SAN0 + 24}><QuanTaiMo /></Dat>
      <Dat x={1470} y={SAN0 + 36}><NapTrenNgua /></Dat>
      <BanGo x={330} y={SAN0 + 34} w={210} cao={190} /><Dat x={290} y={SAN0 - 152} s={0.5}><DenBan /></Dat><Dat x={375} y={SAN0 - 152} s={0.6}><AmChen /></Dat>
      {pha ? <DoVo /> : null}
      {Array.from({length: 26}, (_, i) => <path key={i} d={`M ${430 + random(`mc${i}`) * 1420} ${SAN0 + 50 + random(`my${i}`) * 190} q 10 -12 20 0 q -6 8 -12 2`} fill="none" stroke="#d9b27a" strokeWidth={3.5} opacity={0.6} strokeLinecap="round" />)}
    </g>
  ),
  Quang: () => <QuangSang x={255} y={SAN0 - 250} r={760} muc={0.95} />,
});
// Nhìn từ trong quan tài lên: nắp ngay trước mặt, khe viền hắt sáng, sáu đinh lòi xuống. kin: đóng kín, chỉ còn vệt mờ
const TRONG_QUAN = (kin: boolean): BoiCanh => ({
  ten: kin ? 'Trong quan tài đã đậy kín: khe nắp chỉ còn sợi sáng mờ' : 'Nhìn từ trong quan tài lên: tối, khe nắp hắt viền sáng, mũi đinh lòi xuống',
  trong: true, san: 1080, diem: {giua: [960, 1000]},
  Sau: () => {
    const m = useMau(), s = kin ? '#5d5136' : '#ffe1a0';
    return (
      <g>
        <rect x={-100} y={-60} width={2120} height={1240} fill="#0b090a" />
        <path d="M -100 -60 L 330 190 H 1590 L 2020 -60 Z" fill="#21170f" /><path d="M -100 1180 L 330 890 H 1590 L 2020 1180 Z" fill="#1a120c" /><path d="M -100 -60 L 330 190 V 890 L -100 1180 Z" fill="#17100b" /><path d="M 2020 -60 L 1590 190 V 890 L 2020 1180 Z" fill="#17100b" />
        <rect x={330} y={190} width={1260} height={700} fill={m.sang(s)} opacity={kin ? 0.75 : 1} />
        <rect x={kin ? 333 : 342} y={kin ? 193 : 200} width={kin ? 1254 : 1236} height={kin ? 694 : 672} fill="#3a281a" />
        {[340, 480, 620, 760].map((y, i) => <path key={y} d={`M 345 ${y - 20} Q 800 ${y - 30 + i * 8} 1575 ${y - 16}`} fill="none" stroke="#1d130c" strokeWidth={i === 1 ? 5 : 3} opacity={0.8} />)}
        {[[420, 270], [960, 262], [1500, 270], [420, 812], [960, 820], ...(kin ? [[1500, 812]] : [])].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={13} fill="#1a110a" /><path d={`M ${x - 5} ${y - 4} L ${x + 3} ${y + 24} L ${x + 7} ${y - 3} Z`} fill="#a9adb4" stroke="#0b090a" strokeWidth={2.5} /></g>)}
        {[-1, 1].map((b) => [0, 1, 2].map((i) => <path key={`${b}${i}`} d={`M ${960 + b * 940} ${300 + i * 210} L ${960 + b * 660} ${350 + i * 180}`} stroke="#0d0907" strokeWidth={4} />))}
      </g>
    );
  },
  Quang: kin ? undefined : () => <g><QuangSang x={960} y={190} r={520} muc={0.35} /><QuangSang x={960} y={890} r={520} muc={0.3} /></g>,
});
const CucVang: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Dat x={x} y={y} s={s}><Ke d="M 0 0 V -44 M 0 -16 L -14 -26 M 0 -10 L 13 -22" f="#4f7a3f" w={5} o={1} />{Array.from({length: 9}, (_, i) => <Tron key={i} cx={Math.cos(i * 0.698) * 11} cy={-54 + Math.sin(i * 0.698) * 8} r={7} f="#e8b93c" net={1.5} />)}<Tron cx={0} cy={-54} r={7} f="#c98a24" net={1.5} /></Dat>
);
// Sân sau nhà hỏa táng: nhà lò và ống khói, thùng tôn chất túi vải có nhãn, luống cúc vàng, tấm bạt trải
const SAN_HOA_TANG: BoiCanh = {
  ten: 'Sân sau nhà hỏa táng: ống khói, thùng tôn chất túi vải buộc nhãn, luống cúc vàng, tấm bạt trải',
  trong: false, san: 740,
  diem: {bat: [980, 1030], thung: [560, 1030], cua: [1450, 1030]},
  Sau: () => (
    <g>
      <Troi y={0} h={740} trang={[300, 170]} />
      <K d="M -100 600 Q 300 480 700 570 T 1400 540 T 2020 590 V 760 H -100 Z" f="#7f917c" khongVien />
      <Hcn x={1610} y={60} w={110} h={420} f="#a89a8c" /><Hcn x={1598} y={46} w={134} h={26} f="#8d8074" /><Hcn x={1610} y={110} w={110} h={26} f="#9a4a3c" net={2} />
      <Hcn x={1080} y={360} w={840} h={390} f="#cfc9ba" /><K d="M 1050 370 L 1110 290 H 1900 L 1960 370 Z" f="#7d7a76" /><Hcn x={1080} y={650} w={840} h={100} f="#9aa39a" net={2} />
      <Hcn x={1340} y={470} w={200} h={280} f="#4a4f55" /><Ke d="M 1440 470 V 750" w={4} o={0.9} /><Hcn x={1640} y={480} w={180} h={110} f="#39414a" /><Ke d="M 1700 480 V 590 M 1760 480 V 590" f="#cfc9ba" w={6} o={1} />
      <Hcn x={-100} y={560} w={1180} h={190} f="#b9b3a4" /><Hcn x={-100} y={548} w={1180} h={18} f="#8d877a" /><Ke d="M 200 566 V 750 M 500 566 V 750 M 800 566 V 750" />
      <Hcn x={-100} y={740} w={2120} h={440} f="#9c9686" khongVien /><Ke d="M -100 740 H 2020" w={4} o={0.7} /><Ke d="M 60 860 h 120 M 1500 900 h 160 M 300 1010 h 90 M 1300 830 h 70" w={3} o={0.25} />
      {/* luống cúc */}
      <K d="M 20 740 Q 20 716 60 716 H 380 Q 420 716 420 740 L 440 772 H 0 Z" f="#6a5138" />
      {Array.from({length: 13}, (_, i) => <CucVang key={i} x={26 + i * 32} y={i % 2 ? 768 : 742} s={0.95 + (i % 3) * 0.12} />)}
      {/* thùng tôn chất túi */}
      <Dat x={640} y={830}>
        {[[-90, -186], [-30, -204], [36, -196], [92, -184], [-60, -170], [4, -178], [62, -168]].map(([x, y], i) => <g key={i}><K d={`M ${x - 34} ${y + 44} Q ${x - 40} ${y + 6} ${x - 10} ${y - 2} L ${x - 14} ${y - 20} H ${x + 14} L ${x + 10} ${y - 2} Q ${x + 40} ${y + 6} ${x + 34} ${y + 44} Z`} f={i % 2 ? '#c9bd9c' : '#b8ab8a'} /><Ke d={`M ${x - 12} ${y - 3} H ${x + 12}`} f="#8a3a30" w={5} o={1} /><Hcn x={x + 4} y={y + 8} w={24} h={15} f="#f1ead6" net={1.5} /></g>)}
        <K d="M -146 -150 H 146 L 130 0 H -130 Z" f="#8f989e" /><Hcn x={-154} y={-160} w={308} h={18} r={6} f="#a9b2b8" />{[-90, -45, 0, 45, 90].map((x) => <Ke key={x} d={`M ${x * 1.05} -138 L ${x * 0.95} -8`} w={3} o={0.4} />)}
        <Mang d="M 70 -142 H 144 L 130 0 H 60 Z" />
      </Dat>
      <K d="M 860 850 L 1330 842 L 1400 960 L 800 972 Z" f="#6f7a58" /><Ke d="M 880 862 L 1318 854 M 826 958 L 1378 948" w={2.5} o={0.5} />
    </g>
  ),
};
// Tiệm ảnh: tủ kính ảnh cưới bên trái, ảnh thờ bên phải, ti vi trên quầy, đèn chụp và phông
const AnhCuoi: React.FC<{w: number; h: number}> = ({w, h}) => <g><Hcn x={-w / 2} y={-h} w={w} h={h} f="#d9b25a" /><Hcn x={-w / 2 + 8} y={-h + 8} w={w - 16} h={h - 16} f="#e9b7b4" net={2} /><Tron cx={-w * 0.15} cy={-h * 0.58} r={w * 0.11} f="#f2cfb0" net={2} /><Tron cx={w * 0.15} cy={-h * 0.54} r={w * 0.11} f="#f5d5b8" net={2} /><K d={`M ${-w * 0.33} ${-9} Q ${-w * 0.33} ${-h * 0.44} ${-w * 0.15} ${-h * 0.44} Q 0 ${-h * 0.44} 0 -9 Z`} f="#2c2c36" net={2} /><K d={`M 0 -9 Q 0 ${-h * 0.4} ${w * 0.15} ${-h * 0.4} Q ${w * 0.35} ${-h * 0.4} ${w * 0.35} -9 Z`} f="#fff" net={2} /></g>;
const AnhTho: React.FC<{w: number; h: number; toc: string}> = ({w, h, toc}) => <g><Hcn x={-w / 2} y={-h} w={w} h={h} f="#1d1b20" /><Hcn x={-w / 2 + 10} y={-h + 10} w={w - 20} h={h - 20} f="#c9cacb" net={2} /><K d={`M ${-w * 0.3} -11 Q ${-w * 0.3} ${-h * 0.38} 0 ${-h * 0.38} Q ${w * 0.3} ${-h * 0.38} ${w * 0.3} -11 Z`} f="#55565c" net={2} /><Tron cx={0} cy={-h * 0.54} r={w * 0.17} f="#e3e1dd" net={2} /><K d={`M ${-w * 0.18} ${-h * 0.57} Q ${-w * 0.16} ${-h * 0.76} 0 ${-h * 0.76} Q ${w * 0.16} ${-h * 0.76} ${w * 0.18} ${-h * 0.57} Q 0 ${-h * 0.68} ${-w * 0.18} ${-h * 0.57} Z`} f={toc} net={2} /></g>;
const TIEM_ANH: BoiCanh = {
  ten: 'Tiệm chụp ảnh gần bến xe: tủ kính bày ảnh cưới bên trái, ảnh thờ bên phải, ti vi trên quầy, đèn và phông chụp',
  trong: true, san: SAN0,
  diem: {tuKinh: [620, 1030], quay: [1260, 1030], phong: [1700, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#cbb7a4" mauToi="#94806f" seed="pa-ta" /><Hcn x={-100} y={-60} w={2120} h={110} f="#d8cfc0" />
      <San y={SAN0} kieu="gach" mau="#93877a" />
      <Hcn x={60} y={210} w={920} h={SAN0 - 200} f={M.go} /><Hcn x={84} y={234} w={872} h={410} f="#7d8f94" /><Hcn x={510} y={234} w={20} h={410} f={M.go} net={2} />
      <Hcn x={84} y={432} w={426} h={12} f={M.goSang} net={2} /><Hcn x={530} y={432} w={426} h={12} f={M.goSang} net={2} />
      {[170, 300, 430].map((x, i) => <Dat key={x} x={x} y={432}><AnhCuoi w={110} h={i === 1 ? 170 : 146} /></Dat>)}{[200, 390].map((x) => <Dat key={x} x={x} y={640}><AnhCuoi w={140} h={176} /></Dat>)}
      {[612, 742, 872].map((x, i) => <Dat key={x} x={x} y={432}><AnhTho w={104} h={150} toc={['#d6d6dc', '#6d6d76', '#e9e9ec'][i]} /></Dat>)}{[650, 836].map((x, i) => <Dat key={x} x={x} y={640}><AnhTho w={126} h={172} toc={i ? '#2b2b30' : '#cfcfd4'} /></Dat>)}
      <path d="M 120 640 L 280 236 H 340 L 180 640 Z M 640 640 L 800 236 H 830 L 670 640 Z" fill="#fff" opacity={0.13} />
      <Hcn x={84} y={660} w={872} h={116} f={M.goToi} net={2} />
      <Hcn x={1500} y={150} w={400} h={18} r={8} f={M.kimToi} /><Hcn x={1516} y={166} w={368} h={SAN0 - 110} f="#7f9fb4" /><K d={`M 1516 ${SAN0 - 10} H 1884 L 1920 ${SAN0 + 100} H 1470 Z`} f="#7594a8" />
      <Ke d={`M 1450 ${SAN0 + 40} L 1470 420 M 1470 640 L 1420 ${SAN0 + 50} M 1470 640 L 1510 ${SAN0 + 50}`} f={M.kimToi} w={8} o={1} /><K d="M 1420 330 L 1520 372 L 1500 452 L 1396 410 Z" f="#e9e6dc" />
      <BanGo x={1210} y={SAN0 + 22} w={390} cao={215} day={60} /><Dat x={1210} y={SAN0 - 190}><g transform="translate(0 120)"><g><Hcn x={-150} y={-304} w={300} h={172} r={6} f="#17171c" /><Hcn x={-138} y={-292} w={276} h={148} r={3} f="#9fb7b4" sang /><K d="M -100 -144 L -92 -210 H -40 L -34 -144 Z M -10 -144 L -2 -226 H 60 L 66 -144 Z" f="#4d5a5c" khongVien /><Hcn x={-18} y={-134} w={36} h={14} f="#17171c" net={2} /></g></g></Dat>
      <Dat x={1240} y={50}><BongTreo dai={130} /></Dat>
    </g>
  ),
  Quang: () => <g><QuangSang x={1240} y={215} r={640} muc={0.8} /><QuangSang x={1210} y={SAN0 - 290} r={300} mau="#bcd6d6" muc={0.45} /></g>,
};

// Quán mì đối diện đồn: cửa sổ lớn nhìn sang cổng đồn, bàn hai ghế, quầy nồi nước dùng bốc hơi
const BatMi: React.FC = () => <g><K d="M -40 -30 H 40 Q 36 0 16 0 H -16 Q -36 0 -40 -30 Z" f="#eceae0" /><Tron cx={0} cy={-30} r={40} ry={9} f="#c98a4a" net={2.5} /><Ke d="M -24 -32 q 8 -6 16 0 t 16 0 t 16 0" f="#f3dfa0" w={4} o={1} /><Ke d="M -36 -16 H 36" f="#a4382a" w={3} o={0.9} /><Ke d="M 10 -34 L 52 -62 M 16 -32 L 58 -56" f={M.goToi} w={4} o={1} /></g>;
const QUAN_MI: BoiCanh = {
  ten: 'Quán mì đối diện đồn: cửa sổ nhìn sang cổng đồn, bàn hai bát mì, quầy nồi nước dùng, bảng giá',
  trong: true, san: SAN0,
  diem: {trai: [560, 1030], phai: [1080, 1030], quay: [1600, 1030]},
  Sau: () => {
    const m = useMau();
    return (
      <g>
        <TuongTrong y1={SAN0} mau="#d9c7a2" mauToi="#a48f6b" seed="pa-qm" /><Hcn x={-100} y={-60} w={2120} h={110} f="#cbbd9e" />
        <Hcn x={-100} y={590} w={2120} h={SAN0 - 590} f="#a8674c" khongVien /><Ke d="M -100 590 H 2020" w={4} o={0.6} />
        <San y={SAN0} kieu="gach" mau="#94877a" />
        <CuaSo x={620} y={400} w={720} h={300} ma="pa-qm" song={2}>
          <Troi y={0} h={600} trang={[380, 300]} />
          <g transform="translate(0 -164)"><Hcn x={420} y={330} w={400} h={240} f="#c9bf9e" /><Hcn x={404} y={316} w={432} h={18} f="#8a8574" /><Hcn x={420} y={500} w={400} h={70} f="#7f9a8a" net={2} />
          <Hcn x={520} y={344} w={200} h={36} f="#2f4f7a" net={2} /><text x={620} y={370} textAnchor="middle" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight={700} fontSize={24} fill={m('#f3ecd8')}>CÔNG AN</text>
          {[455, 735].map((x) => <rect key={x} x={x} y={404} width={50} height={64} fill={m.sang(m.dem ? '#d9b562' : '#8fa3ab')} stroke={m.vien} strokeWidth={3} />)}<Hcn x={572} y={400} w={96} h={170} f="#5b5148" />
          <Hcn x={200} y={544} w={840} h={40} f="#8d8a80" khongVien /></g>
        </CuaSo>
        <Hcn x={1110} y={250} w={190} h={230} f="#3a4a42" /><text x={1205} y={292} textAnchor="middle" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight={700} fontSize={30} fill={m('#f3ecd8')}>MÌ BÒ</text><Ke d="M 1136 326 h 90 M 1254 326 h 22 M 1136 362 h 74 M 1254 362 h 22 M 1136 398 h 96 M 1254 398 h 22 M 1136 434 h 60 M 1254 434 h 22" f="#e9e3d0" w={4} o={0.8} />
        <Hcn x={1390} y={300} w={450} h={14} f={M.goSang} />{[1430, 1490, 1550, 1660, 1720, 1780].map((x, i) => <Hcn key={x} x={x - 22} y={300 - 18 - (i % 3) * 14} w={44} h={18 + (i % 3) * 14} r={5} f={i % 2 ? '#eceae0' : '#7a9a8c'} net={2} />)}
        <Hcn x={1380} y={SAN0 - 210} w={480} h={236} f={M.go} /><Hcn x={1362} y={SAN0 - 226} w={516} h={20} f={M.goSang} /><Ke d={`M 1540 ${SAN0 - 200} V ${SAN0 + 16} M 1700 ${SAN0 - 200} V ${SAN0 + 16}`} w={3} />
        <Hcn x={1430} y={SAN0 - 330} w={170} h={104} r={10} f={M.kim} /><Tron cx={1515} cy={SAN0 - 330} r={85} ry={13} f={M.kimToi} />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${1475 + i * 40} ${SAN0 - 350} q -16 -30 0 -56 t 0 -56`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.28} />)}
        {[0, 1, 2, 3].map((i) => <Hcn key={i} x={1690} y={SAN0 - 242 - i * 15} w={90} h={16} r={7} f="#eceae0" net={2} />)}
        <Dat x={540} y={SAN0 + 16} s={1.1}><GheGo /></Dat><Dat x={1100} y={SAN0 + 16} s={1.1}><GheGo /></Dat>
        <BanGo x={820} y={SAN0 + 34} w={440} cao={210} />
        <Dat x={700} y={SAN0 - 172}><BatMi /></Dat><Dat x={940} y={SAN0 - 172}><BatMi /></Dat>
        <Hcn x={806} y={SAN0 - 216} w={24} h={44} r={5} f="#a4382a" net={2} /><Hcn x={840} y={SAN0 - 204} w={20} h={32} r={4} f="#e9e3d0" net={2} />
        <Dat x={820} y={50}><BongTreo dai={90} /></Dat><Dat x={1600} y={50}><BongTreo dai={90} /></Dat>
      </g>
    );
  },
  Quang: () => <g><QuangSang x={820} y={175} r={600} muc={0.8} /><QuangSang x={1600} y={175} r={460} muc={0.6} /></g>,
};

export const BO_PHA_AN: Record<string, BoiCanh> = {
  'quan-mi': QUAN_MI,
  'hanh-lang-don': HANH_LANG_DON,
  'phong-hoi-cung': PHONG_HOI_CUNG,
  'xuong-moc': XUONG_MOC(true),
  'xuong-moc-bi-pha': {...XUONG_MOC(true, true), ten: 'Xưởng mộc sau khi bị đập phá: cửa vỡ làm đôi, ván hất ra, giá áo thọ đổ; mũ đỏ còn trên móc'},
  'xuong-moc-khong-mu': {...XUONG_MOC(false), ten: 'Xưởng mộc, cái mũ đỏ đã được lấy xuống khỏi móc'},
  'trong-quan-tai': TRONG_QUAN(false),
  'trong-quan-tai-kin': TRONG_QUAN(true),
  'san-hoa-tang': SAN_HOA_TANG,
  'tiem-anh': TIEM_ANH,
  'phong-tap-the': PHONG_TAP_THE(false),
  'phong-tap-the-bong-chan': {...PHONG_TAP_THE(true), ten: 'Phòng tập thể của Dực, khe sáng dưới cửa bị hai bóng chân cắt làm ba khúc'},
  // trước tối cuối của pa001 (cảnh 10.10) then cửa chưa treo nắp chai
  'phong-tap-the-chua-nap': {...PHONG_TAP_THE(false, false), ten: 'Phòng tập thể của Dực trước tối cuối của tập 1: then cửa chưa treo nắp chai'},
  'kho-luu-tru': KHO_LUU_TRU,
};
