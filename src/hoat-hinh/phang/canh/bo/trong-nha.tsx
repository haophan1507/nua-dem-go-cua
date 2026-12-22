// Nhóm bối cảnh trong nhà vẽ bằng code (2026-12-11). Mỗi mục: mã (kebab-case, không tiền tố nen-) -> BoiCanh.
// Xem tiem-hang-ma trong ../ds-canh.tsx làm mẫu. Đồ nội thất ở ../khoi/noi-that.tsx.
import React from 'react';
import {Cot, CuaSo, BanGo, KeHang, OCua, San, TranGo, TuongTrong, XaNgang} from '../khoi/nha';
import {BongTreo, DenBan, QuangSang} from '../khoi/den';
import {PhoNgoai, Troi, Suong} from '../khoi/ngoai';
import {Hcn, K, Ke, Mang, Dat, Tron} from '../khoi/ve';
import {
  AmChen, BanHoc, BanTho, BangDen, BaoTai, BatHuong, BepCui, BoCui, CauDoi, ChanBat, Chum, CoQuoc, CotTruyen, DenTho, DenTuyp, GheBang, GheDau, Giuong, GiuongSat,
  KhungAnh, LoThung, MangNhen, MocAo, Noi, Phan, PhuBat, QuatTran, SanTre, Sofa, ThungGo, Tivi, Tro, TuHoSo, VachNua, VanBit, XAM_KHO,
} from '../khoi/noi-that';
import {ChongSo} from '../khoi/tam-linh';
import {M} from '../mau';
import type {BoiCanh} from '../kieu';

const SAN0 = 790, XA0 = 110;

// Tường ván gỗ đứng (gian thờ, nhà quê)
const TuongVan: React.FC<{y1?: number; mau?: string}> = ({y1 = SAN0, mau = M.goToi}) => (
  <g>
    <Hcn x={-100} y={-60} w={2120} h={y1 + 60} f={mau} khongVien />
    {Array.from({length: 24}, (_, i) => <Ke key={i} d={`M ${-100 + i * 92} -60 V ${y1}`} w={3} o={0.4} />)}
    <Mang d={`M -100 ${y1 - 120} H 2020 V ${y1} H -100 Z`} o={0.1} />
  </g>
);
// Dải tường dưới sơn màu (phòng làm việc, bệnh viện, lớp học)
const DaiSon: React.FC<{y0: number; y1?: number; mau: string}> = ({y0, y1 = SAN0, mau}) => (
  <g>
    <Hcn x={-100} y={y0} w={2120} h={y1 - y0} f={mau} khongVien />
    <Ke d={`M -100 ${y0} H 2020`} w={4} o={0.6} />
  </g>
);
// Vệt sáng trăng hắt từ cửa sổ xuống sàn/tường (mờ, không gradient)
const VetTrang: React.FC<{x: number; y: number; w: number; h: number; lech?: number}> = ({x, y, w, h, lech = 120}) => (
  <path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x + w / 2 + lech} ${y + h} L ${x - w / 2 + lech} ${y + h} Z`} fill="#bcd0f0" opacity={0.1} style={{mixBlendMode: 'screen'}} />
);
// Vệt ám khói (mặc định) hoặc vết ố loang (khi truyền mau) trên tường: ba lớp chồng nhau mờ dần ra mép.
// Khói: hình ngọn lửa loe lên từ đáy (x + w/2, y + h), mép trên gợn; ố: mảng méo.
const Oi: React.FC<{x: number; y: number; w: number; h: number; mau?: string; o?: number}> = ({x, y, w, h, mau, o = 0.8}) => {
  const cx = x + w / 2, day = y + h;
  const khoi = (k: number) => `M ${cx - w * 0.12 * k} ${day} C ${cx - w * 0.3 * k} ${day - h * 0.4} ${cx - w * 0.55 * k} ${y + h * 0.35} ${cx - w * 0.5 * k} ${y + h * (1 - k) * 0.5}`
    + ` Q ${cx - w * 0.3 * k} ${y - h * 0.04 * k} ${cx - w * 0.1 * k} ${y + h * 0.12 + h * (1 - k) * 0.5} Q ${cx + w * 0.1 * k} ${y - h * 0.06 * k + h * (1 - k) * 0.5} ${cx + w * 0.28 * k} ${y + h * 0.1 + h * (1 - k) * 0.5}`
    + ` Q ${cx + w * 0.5 * k} ${y + h * 0.05 + h * (1 - k) * 0.5} ${cx + w * 0.5 * k} ${y + h * 0.4} C ${cx + w * 0.52 * k} ${day - h * 0.35} ${cx + w * 0.28 * k} ${day - h * 0.3} ${cx + w * 0.12 * k} ${day} Z`;
  const loang = (k: number) => `M ${cx - w * 0.5 * k} ${y + h * 0.55} Q ${cx - w * 0.52 * k} ${y + h * (0.5 - 0.42 * k)} ${cx - w * 0.1 * k} ${y + h * (0.5 - 0.48 * k)} Q ${cx + w * 0.45 * k} ${y + h * (0.5 - 0.5 * k)} ${cx + w * 0.5 * k} ${y + h * 0.45} Q ${cx + w * 0.48 * k} ${y + h * (0.5 + 0.5 * k)} ${cx} ${y + h * (0.5 + 0.46 * k)} Q ${cx - w * 0.44 * k} ${y + h * (0.5 + 0.5 * k)} ${cx - w * 0.5 * k} ${y + h * 0.55} Z`;
  const d = mau ? loang : khoi;
  return <g>{[1, 0.78, 0.55].map((k) => <K key={k} d={d(k)} f={mau ?? XAM_KHO.than} khongVien o={o * 0.3} />)}</g>;
};
const Cay: React.FC<{y: number}> = ({y}) => (
  <g>
    <Hcn x={-100} y={y - 50} w={2120} h={300} f={M.cayToi} khongVien />
    {Array.from({length: 9}, (_, i) => <Tron key={i} cx={i * 250} cy={y - 40} r={150} ry={110} f={i % 2 ? M.cay : M.cayToi} khongVien />)}
  </g>
);

// ---------------------------------------------------------------- 1. tiệm cháy
const TIEM_CHAY: BoiCanh = {
  ten: 'Tiệm hàng mã bị cháy: tường ám khói, mái thủng thấy trời, xà gãy, tro trên sàn',
  trong: true, san: SAN0,
  diem: {cua: [200, 1030], tro: [960, 1030], ke: [1500, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#a8997e" mauToi="#6e6050" gach={[[1250, 160, 260, 200], [380, 420, 200, 230], [1600, 480, 180, 200]]} seed="tchay" />
      <Oi x={1580} y={-40} w={440} h={830} o={1} />
      <Oi x={560} y={-40} w={380} h={830} o={0.9} />
      <Oi x={-60} y={60} w={300} h={300} o={0.7} />
      <TranGo y={XA0} />
      <LoThung d="M 560 -60 L 1300 -60 L 1380 120 L 1000 190 L 620 130 Z"><Troi y={-60} h={300} trang={[960, 40]} /></LoThung>
      <Ke d="M 700 -60 L 800 150 M 960 -60 L 1010 190 M 1180 -60 L 1300 120" w={14} f={XAM_KHO.than} o={1} />
      <XaNgang y={XA0} x0={-100} x1={700} />
      <K d="M 1500 110 L 1920 110 L 1920 144 L 1520 144 Z" f={XAM_KHO.than} />
      {/* xà gãy chống xuống */}
      <K d="M 700 110 L 1180 560 L 1148 592 L 676 144 Z" f={XAM_KHO.than} />
      <K d="M 1148 592 L 1200 600 L 1184 556 Z" f={M.goToi} />
      <San y={SAN0} kieu="gach" mau="#5d534b" />
      <OCua x={200} y={SAN0} w={230} h={480} ma="tchay"><PhoNgoai y={SAN0} seed="tchay-pho" /></OCua>
      <Cot x={450} y1={SAN0} /><Hcn x={427} y={-60} w={46} h={600} f={XAM_KHO.than} khongVien o={0.7} />
      <Cot x={1580} y1={SAN0} /><Hcn x={1557} y={200} w={46} h={600} f={XAM_KHO.than} khongVien o={0.6} />
      {/* kệ cháy sém */}
      <KeHang x={1800} w={300} h={520} tang={4} seed="tchay-ke" mau={[XAM_KHO.than, '#5a3a2e', '#7a6a58', XAM_KHO.tro]} />
      <Dat x={1100} y={SAN0 + 30}><Tro w={440} /></Dat>
      <Dat x={600} y={SAN0 + 80}><Tro w={260} /></Dat>
      <Dat x={1500} y={SAN0 + 120}><Tro w={320} /></Dat>
      <Dat x={800} y={SAN0 + 14} xoay={-8}><ThungGo w={110} h={80} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={960} y={120} r={640} mau="#9db8e0" muc={0.55} />
      <Suong y={SAN0 - 60} h={300} />
    </g>
  ),
  Truoc: () => <g><Dat x={-10} y={1120} xoay={-6} s={1.2}><Tro w={380} /></Dat></g>,
};

// ---------------------------------------------------------------- 2. kho
const KHO: BoiCanh = {
  ten: 'Nhà kho: thùng gỗ, bao tải, đồ cũ phủ bạt, cửa sổ nhỏ trên cao',
  trong: true, san: SAN0,
  diem: {thung: [560, 1030], giua: [960, 1030], bat: [1400, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#a39880" mauToi="#756a56" gach={[[1200, 150, 220, 160], [300, 470, 180, 130]]} seed="kho" />
      <TranGo y={XA0} />
      <XaNgang y={XA0} /><XaNgang y={XA0 + 560} h={26} x0={-100} x1={700} />
      <San y={SAN0} kieu="go" mau="#70603f" />
      <CuaSo x={960} y={400} w={200} h={130} ma="kho" song={3}><Troi y={0} h={400} trang={[940, 240]} /></CuaSo>
      <Cot x={620} y1={SAN0} /><Cot x={1380} y1={SAN0} />
      <KeHang x={1700} w={320} h={500} tang={3} seed="kho-ke" mau={[M.goSang, '#8d8570', M.xanh, M.giayToi]} />
      <Dat x={240} y={SAN0 + 20}><ThungGo w={200} h={150} nap /></Dat>
      <Dat x={240} y={SAN0 - 130}><ThungGo w={160} h={120} /></Dat>
      <Dat x={420} y={SAN0 + 24}><ThungGo w={150} h={110} /></Dat>
      <Dat x={1470} y={SAN0 + 26}><PhuBat w={300} h={210} /></Dat>
      <Dat x={1240} y={SAN0 + 20} s={1}><BaoTai /></Dat>
      <Dat x={1330} y={SAN0 + 26} s={0.9}><BaoTai w={110} h={120} /></Dat>
      <Dat x={820} y={SAN0 + 18} xoay={4}><ThungGo w={120} h={90} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <VetTrang x={960} y={400} w={160} h={420} lech={-90} />
      <QuangSang x={960} y={380} r={420} mau="#9db8e0" muc={0.4} />
    </g>
  ),
  Truoc: () => <g><Dat x={1920} y={1120} s={1.3}><ThungGo w={200} h={160} nap /></Dat></g>,
};

// ---------------------------------------------------------------- 3. phòng ngủ
const PHONG_NGU: BoiCanh = {
  ten: 'Phòng ngủ: giường gỗ buông màn, cửa sổ ánh trăng, đèn ngủ, khung ảnh',
  trong: true, san: SAN0,
  diem: {giuong: [1300, 1030], cuaso: [620, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#c9b78f" mauToi="#a28f68" seed="pngu" />
      <TranGo y={XA0 - 20} />
      <XaNgang y={XA0 - 20} />
      <San y={SAN0} kieu="go" />
      <CuaSo x={560} y={520} w={240} h={290} ma="pngu" song={3}><Troi y={0} h={700} trang={[600, 200]} /></CuaSo>
      <Hcn x={420} y={200} w={34} h={470} f="#7a5a6a" /><Hcn x={666} y={200} w={34} h={470} f="#7a5a6a" />
      <Hcn x={400} y={190} w={320} h={14} f={M.goToi} />
      <Dat x={1000} y={420}><KhungAnh w={110} h={140} /></Dat>
      <Dat x={1500} y={SAN0 + 14}><Giuong w={480} mung /></Dat>
      <BanGo x={1850} y={SAN0 + 6} w={140} cao={170} />
      <Dat x={1850} y={SAN0 - 164} s={0.5}><DenBan /></Dat>
      <Dat x={250} y={SAN0 + 6}><ChanBat w={240} h={470} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <VetTrang x={560} y={520} w={220} h={290} lech={200} />
      <QuangSang x={1810} y={SAN0 - 240} r={380} muc={0.9} />
    </g>
  ),
};

// ---------------------------------------------------------------- 4. nhà ống
const NHA_ONG: BoiCanh = {
  ten: 'Phòng khách nhà ống: sofa gỗ, tivi, ảnh treo, cửa ra hành lang, quạt trần',
  trong: true, san: SAN0,
  diem: {sofa: [1380, 1030], tivi: [420, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#d3c6a3" mauToi="#b3a583" seed="nong" />
      <Hcn x={-100} y={-60} w={2120} h={120} f="#d8d2c0" />
      <San y={SAN0} kieu="gach" mau="#9c8f7b" />
      <OCua x={960} y={SAN0} w={200} h={440} ma="nong" />
      <Dat x={620} y={400}><KhungAnh w={120} h={150} /></Dat>
      <Dat x={1300} y={320} s={1.1}><KhungAnh w={170} h={120} chan={false} /></Dat>
      <Dat x={1600} y={340}><KhungAnh w={80} h={110} den /></Dat>
      <Dat x={420} y={SAN0 + 6}><ThungGo w={300} h={110} /></Dat>
      <Dat x={420} y={SAN0 - 104}><Tivi bat={false} /></Dat>
      <Dat x={1400} y={SAN0 + 14}><Sofa w={520} /></Dat>
      <Dat x={1800} y={SAN0 + 6} s={0.9}><BanGo x={0} y={0} w={200} cao={150} /></Dat>
      <Dat x={960} y={60}><QuatTran /></Dat>
    </g>
  ),
  Quang: () => <QuangSang x={960} y={160} r={700} mau="#fff0cf" muc={0.35} />,
};

// ---------------------------------------------------------------- 5. gian thờ
const GIAN_THO: BoiCanh = {
  ten: 'Gian thờ: bàn thờ hai cấp, ảnh thờ, bát hương, hai đèn thờ đỏ, câu đối, cột gỗ',
  trong: true, san: SAN0,
  diem: {banTho: [960, 1030], trai: [560, 1030], phai: [1400, 1030]},
  Sau: () => (
    <g>
      <TuongVan mau="#5c4030" />
      <TranGo y={XA0} />
      <XaNgang y={XA0} />
      <San y={SAN0} kieu="go" mau="#7a5a3a" />
      <Cot x={500} y1={SAN0} w={56} /><Cot x={1420} y1={SAN0} w={56} />
      <Dat x={660} y={680}><CauDoi h={380} /></Dat>
      <Dat x={1260} y={680}><CauDoi h={380} /></Dat>
      <Hcn x={800} y={140} w={320} h={14} f={M.do} />
      <Dat x={960} y={SAN0 + 8} s={1.1}>
        <BanTho w={520} tang={2} />
        <Dat x={0} y={-392}><BatHuong /></Dat>
        <Dat x={-150} y={-392}><DenTho /></Dat>
        <Dat x={150} y={-392}><DenTho /></Dat>
        <Dat x={-80} y={-392}><KhungAnh w={110} h={140} den /></Dat>
      </Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={810} y={220} r={360} mau="#ff9a4a" lua seed="tho1" muc={0.8} />
      <QuangSang x={1110} y={220} r={360} mau="#ff9a4a" lua seed="tho2" muc={0.8} />
    </g>
  ),
};

// ---------------------------------------------------------------- 6. đồn công an
// co: treo cờ và ảnh. Truyện ở Trung Quốc (series pa) dùng bản không cờ, mã 'don-khong-co'.
const DON_CONG_AN = (co: boolean): BoiCanh => ({
  ten: 'Phòng làm việc đồn công an: bàn, tủ hồ sơ, cờ, quạt trần, đèn tuýp',
  trong: true, san: SAN0,
  diem: {ban: [1250, 1030], giua: [900, 1030], tu: [1650, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#d2c9ad" mauToi="#a9a083" seed="dca" />
      <DaiSon y0={520} mau="#7f9a8a" />
      <Hcn x={-100} y={-60} w={2120} h={130} f="#d8d2c0" />
      <San y={SAN0} kieu="gach" mau="#a09a88" />
      <CuaSo x={330} y={520} w={240} h={200} ma="dca" song={3}><Troi y={0} h={700} trang={[300, 200]} /></CuaSo>
      {co ? <g><Dat x={800} y={400} s={1}><CoQuoc w={220} /></Dat><Dat x={1020} y={360}><KhungAnh w={100} h={130} /></Dat></g> : (
        <g><Hcn x={690} y={200} w={330} h={190} f="#e6dcc0" /><Ke d="M 800 200 V 390 M 910 200 V 390 M 690 262 H 1020 M 690 326 H 1020" f={M.goToi} w={2.5} o={0.45} /><Ke d="M 716 300 Q 780 240 850 300 T 1000 270" f="#6f8fa0" w={6} o={0.8} /><Tron cx={846} cy={298} r={8} f={M.do} net={2} /></g>
      )}
      <Hcn x={1130} y={210} w={170} h={120} f="#cfc4a2" /><Ke d="M 1150 240 h 130 M 1150 266 h 100 M 1150 292 h 120" f={M.goToi} w={3} o={0.5} />
      <Dat x={1700} y={SAN0 + 10}><TuHoSo h={440} /></Dat>
      <Dat x={1520} y={SAN0 + 10}><TuHoSo w={190} h={360} ngan={3} /></Dat>
      <BanGo x={1180} y={SAN0 + 18} w={500} cao={240} />
      <Dat x={1040} y={SAN0 - 222}><ChongSo w={140} so={4} /></Dat>
      <Dat x={1210} y={SAN0 - 222} s={0.55}><DenBan /></Dat>
      <Dat x={420} y={SAN0 + 6}><GheBang w={300} /></Dat>
      <Dat x={960} y={70}><QuatTran /></Dat>
      <Dat x={1500} y={70}><DenTuyp w={240} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1500} y={140} r={520} mau="#eaf3e8" muc={0.45} />
      <QuangSang x={1190} y={SAN0 - 300} r={300} muc={0.8} />
    </g>
  ),
});

// ---------------------------------------------------------------- 7. bếp
const BEP: BoiCanh = {
  ten: 'Bếp quê: bếp củi kiềng ba chân đỏ lửa, chạn bát, chum, nồi niêu, tường ám khói',
  trong: true, san: SAN0,
  diem: {bep: [1480, 1030], giua: [900, 1030], chan: [450, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#a0906f" mauToi="#6e6048" seed="bep" gach={[[1300, 300, 220, 150]]} />
      <Oi x={1200} y={-40} w={520} h={560} o={0.4} />
      <Oi x={100} y={60} w={420} h={340} o={0.4} />
      <TranGo y={XA0} />
      <XaNgang y={XA0} />
      <Ke d="M 1360 144 V 220 M 1500 144 V 260" w={3} o={0.8} />
      <Hcn x={1346} y={220} w={30} h={48} r={14} f={M.vang} /><Hcn x={1486} y={260} w={28} h={44} r={13} f={M.vang} />
      <San y={SAN0} kieu="dat" />
      <Dat x={330} y={SAN0 + 8}><ChanBat w={300} h={460} /></Dat>
      <Dat x={660} y={SAN0 + 10}><Chum r={64} /></Dat>
      <Dat x={780} y={SAN0 + 4} s={0.7}><Chum r={50} /></Dat>
      <Dat x={1480} y={SAN0 + 70} s={1.3}><BepCui /></Dat>
      <Dat x={1790} y={SAN0 + 12}><BoCui h={190} /></Dat>
      <Dat x={1700} y={SAN0 + 16} s={0.9}><Noi r={40} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1480} y={SAN0 - 20} r={560} mau="#ff8a3a" lua seed="bep" muc={0.9} />
      <Suong y={SAN0 - 200} h={300} />
    </g>
  ),
};

// ---------------------------------------------------------------- 8. bệnh viện
const BENH_VIEN: BoiCanh = {
  ten: 'Hành lang, phòng bệnh viện đêm: giường bệnh, cột truyền, ghế băng, đèn tuýp',
  trong: true, san: SAN0,
  diem: {giuong: [1500, 1030], ghe: [560, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#cfd8d0" mauToi="#a9b6ad" seed="bv" />
      <DaiSon y0={500} mau="#8fb0a0" />
      <Hcn x={-100} y={-60} w={2120} h={120} f="#dfe3dc" />
      <San y={SAN0} kieu="gach" mau="#b4bab2" />
      <OCua x={320} y={SAN0} w={200} h={440} ma="bv" />
      <Hcn x={300} y={200} w={80} h={38} f="#e9eee8" net={2.5} />
      <Hcn x={640} y={260} w={180} h={110} f="#cfd8c8" /><Ke d="M 660 290 h 140 M 660 316 h 100" w={3} o={0.5} />
      <Dat x={1500} y={SAN0 + 16}><GiuongSat w={420} benh /></Dat>
      <Dat x={1290} y={SAN0 + 16}><CotTruyen /></Dat>
      <Dat x={1020} y={SAN0 + 8}><GheBang w={360} cao={96} /></Dat>
      <Dat x={560} y={60}><DenTuyp w={240} /></Dat>
      <Dat x={1300} y={60}><DenTuyp w={240} bat={false} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={560} y={150} r={520} mau="#dff0e8" muc={0.6} />
      <Suong y={SAN0 - 80} h={300} />
    </g>
  ),
};

// ---------------------------------------------------------------- 9. lớp học
const LOP_HOC: BoiCanh = {
  ten: 'Lớp học cũ: bảng đen, bàn ghế gỗ, cửa sổ chấn song, quạt trần',
  trong: true, san: SAN0,
  diem: {bang: [960, 1030], ban: [1500, 1030], cua: [300, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#cfc09a" mauToi="#a8986f" seed="lop" />
      <DaiSon y0={540} mau="#7e9a86" />
      <TranGo y={XA0 - 20} />
      <XaNgang y={XA0 - 20} />
      <San y={SAN0} kieu="go" mau="#7f6544" />
      <Dat x={960} y={640}><BangDen w={760} h={300} /></Dat>
      <Dat x={420} y={420}><CoQuoc w={150} /></Dat>
      <CuaSo x={1700} y={560} w={220} h={220} ma="lop" song={4}><Troi y={0} h={700} trang={[1650, 260]} /></CuaSo>
      <Dat x={170} y={SAN0 + 22}><BanHoc w={230} /></Dat>
      <Dat x={1850} y={SAN0 + 30} s={1.1}><BanHoc w={250} /></Dat>
      <Dat x={1560} y={SAN0 + 4} s={0.85}><BanHoc w={250} /></Dat>
      <Dat x={1020} y={SAN0 + 6}><BanHoc w={260} /></Dat>
      <Dat x={960} y={XA0 - 20}><QuatTran /></Dat>
    </g>
  ),
  Quang: () => <VetTrang x={1700} y={560} w={200} h={380} lech={-300} />,
};

// ---------------------------------------------------------------- 10. nhà hoang
const NHA_HOANG: BoiCanh = {
  ten: 'Nhà bỏ hoang: tường bong tróc, mạng nhện, ván bịt cửa sổ, đồ đổ, mái dột',
  trong: true, san: SAN0,
  diem: {giua: [960, 1030], cuaso: [520, 1030], dongdo: [1500, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#8e8570" mauToi="#5f5848" gach={[[260, 100, 360, 260], [1250, 200, 300, 300], [700, 520, 200, 160]]} seed="hoang" />
      <Oi x={900} y={-30} w={500} h={260} mau="#3a3830" />
      <TranGo y={XA0} />
      <LoThung d="M 1300 -60 L 1620 -60 L 1560 110 L 1360 90 Z"><Troi y={-60} h={300} trang={[1480, 20]} /></LoThung>
      <XaNgang y={XA0} x0={-100} x1={1200} />
      <K d="M 1200 110 L 1500 330 L 1470 360 L 1170 144 Z" f={M.goToi} />
      <San y={SAN0} kieu="go" mau="#5e4d34" />
      <Cot x={760} y1={SAN0} /><Cot x={1650} y1={SAN0} w={52} />
      <CuaSo x={520} y={520} w={240} h={260} ma="hoang" song={0}><Troi y={0} h={700} trang={[500, 240]} /></CuaSo>
      <Dat x={520} y={390}><VanBit w={250} h={280} /></Dat>
      <Dat x={-96} y={XA0 + 34}><MangNhen r={170} /></Dat>
      <Dat x={1920} y={XA0 + 34} lat><MangNhen r={150} /></Dat>
      <Dat x={1480} y={SAN0 + 24} s={1.05}><PhuBat w={300} h={190} mau="#6f7a78" /></Dat>
      <Dat x={1800} y={SAN0 + 30} xoay={82}><GheDau /></Dat>
      <Dat x={1760} y={SAN0 + 16} xoay={-12}><ThungGo w={140} h={100} /></Dat>
      <Dat x={250} y={SAN0 + 20} xoay={10}><ThungGo w={170} h={120} nap /></Dat>
      <Dat x={1100} y={SAN0 + 70}><Tro w={240} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <VetTrang x={520} y={520} w={220} h={300} lech={220} />
      <VetTrang x={1480} y={110} w={180} h={680} lech={-120} />
    </g>
  ),
};

// ---------------------------------------------------------------- 11. nhà sàn
const NHA_SAN: BoiCanh = {
  ten: 'Trong nhà sàn: sàn tre, vách nứa, bếp lửa kiềng ở góc, ống tre, bắp treo, cửa ra rừng',
  trong: true, san: SAN0,
  diem: {bepLua: [420, 1030], giua: [960, 1030], cua: [1500, 1030]},
  Sau: () => (
    <g>
      <VachNua x={-100} y={-60} w={2120} h={SAN0 + 60} />
      <Hcn x={-100} y={-60} w={2120} h={170} f={M.treToi} khongVien />
      {Array.from({length: 14}, (_, i) => <Ke key={i} d={`M ${-100 + i * 160} 110 L ${-20 + i * 160} -60`} w={4} o={0.4} />)}
      <XaNgang y={XA0} />
      <SanTre y={SAN0} />
      <OCua x={1500} y={SAN0} w={230} h={470} ma="nsan"><Troi y={0} h={700} /><Cay y={SAN0 - 160} /></OCua>
      <Cot x={760} y1={SAN0} w={56} /><Cot x={1180} y1={SAN0} w={56} />
      {[400, 640, 1000, 1700].map((x, i) => <g key={x}><Ke d={`M ${x} 144 V ${200 + i * 20}`} w={3} o={0.8} /><Hcn x={x - 14} y={200 + i * 20} w={28} h={54} r={13} f={M.vang} /></g>)}
      <Dat x={1800} y={SAN0 + 50}><Chum r={58} /></Dat>
      <Dat x={150} y={SAN0 + 30}><BoCui h={200} /></Dat>
      <Dat x={300} y={SAN0 + 120} s={1.1}><BepCui noi /></Dat>
      <Dat x={1050} y={440} xoay={0}><KhungAnh w={90} h={120} chan={false} /></Dat>
    </g>
  ),
  Quang: () => <QuangSang x={300} y={SAN0 + 40} r={560} mau="#ff8a3a" lua seed="nsan" muc={0.9} />,
};

// ---------------------------------------------------------------- 12. phòng trọ
const PHONG_TRO: BoiCanh = {
  ten: 'Phòng trọ chật: giường sắt, móc áo, bóng đèn trần, bàn gấp, cửa sổ nhỏ',
  trong: true, san: SAN0,
  diem: {giuong: [1450, 1030], ban: [420, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#c9c2a8" mauToi="#8f8a70" gach={[[1150, 380, 200, 160]]} seed="tro" />
      <Oi x={180} y={420} w={300} h={240} mau="#7d7d62" />
      <Hcn x={-100} y={-60} w={2120} h={110} f="#cfc8b8" />
      <San y={SAN0} kieu="gach" mau="#8d8574" />
      <CuaSo x={1500} y={450} w={170} h={200} ma="tro" song={2}><Troi y={0} h={600} trang={[1480, 200]} /></CuaSo>
      <Dat x={650} y={260}><MocAo w={240} /></Dat>
      <Dat x={1450} y={SAN0 + 14}><GiuongSat w={420} /></Dat>
      <Dat x={420} y={SAN0 + 10}><BanGo x={0} y={0} w={300} cao={200} /></Dat>
      <Dat x={420} y={SAN0 - 190} s={0.9}><AmChen /></Dat>
      <Dat x={1860} y={SAN0 + 8} s={0.9}><ThungGo w={150} h={140} /></Dat>
      <Dat x={960} y={50}><BongTreo dai={300} /></Dat>
    </g>
  ),
  Quang: () => <QuangSang x={960} y={382} r={640} muc={0.85} />,
};

// ---------------------------------------------------------------- 13. nhà quê
const NHA_QUE: BoiCanh = {
  ten: 'Gian giữa nhà quê ba gian: cột gỗ, phản, ấm chén, bàn thờ nhỏ, cửa ra sân',
  trong: true, san: SAN0,
  diem: {phan: [1500, 1030], cua: [960, 1030], tho: [380, 1030]},
  Sau: () => (
    <g>
      <TuongVan mau="#6b4a32" />
      <TranGo y={XA0} />
      <XaNgang y={XA0} />
      <San y={SAN0} kieu="dat" />
      <OCua x={960} y={SAN0} w={300} h={520} ma="nque"><Troi y={0} h={700} trang={[900, 220]} /><Cay y={SAN0 - 200} /></OCua>
      <Cot x={620} y1={SAN0} w={58} /><Cot x={1300} y1={SAN0} w={58} />
      <Dat x={1560} y={SAN0 + 14}><Phan w={460} /></Dat>
      <Dat x={1640} y={SAN0 - 114}><AmChen /></Dat>
      <Dat x={290} y={SAN0 + 8} s={0.85}><BanTho w={460} tang={2} />
        <Dat x={0} y={-392}><BatHuong /></Dat>
        <Dat x={-130} y={-392}><DenTho /></Dat><Dat x={130} y={-392}><DenTho /></Dat>
      </Dat>
      <Dat x={1850} y={560}><CauDoi h={300} w={56} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={190} y={SAN0 - 360} r={340} mau="#ff9a4a" lua seed="nque" muc={0.7} />
      <QuangSang x={960} y={SAN0 - 260} r={520} mau="#b6c8ea" muc={0.35} />
    </g>
  ),
};

export const BO_TRONG_NHA: Record<string, BoiCanh> = {
  'tiem-chay': TIEM_CHAY,
  kho: KHO,
  'phong-ngu': PHONG_NGU,
  'nha-ong': NHA_ONG,
  'gian-tho': GIAN_THO,
  'don-cong-an': DON_CONG_AN(true),
  'don-khong-co': {...DON_CONG_AN(false), ten: 'Phòng làm việc của đồn, không cờ không ảnh: bản đồ huyện, bàn, tủ hồ sơ, quạt trần'},
  bep: BEP,
  'benh-vien': BENH_VIEN,
  'lop-hoc': LOP_HOC,
  'nha-hoang': NHA_HOANG,
  'nha-san': NHA_SAN,
  'phong-tro': PHONG_TRO,
  'nha-que': NHA_QUE,
};
