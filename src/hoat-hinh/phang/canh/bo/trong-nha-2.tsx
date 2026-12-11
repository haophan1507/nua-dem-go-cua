// Nhóm bối cảnh trong nhà, lô 2 (2026-12-12): 15 cảnh. Mỗi mục: mã (kebab-case) -> BoiCanh. Mẫu: tiem-hang-ma trong ../ds-canh.tsx.
// Đồ nội thất mới ở ../khoi/noi-that-2.tsx; khối cũ ở ../khoi/nha.tsx, noi-that.tsx.
import React from 'react';
import {BanGo, Cot, CuaSo, KeHang, OCua, QuayHang, San, TranGo, TuongTrong, XaNgang} from '../khoi/nha';
import {BongTreo, DenBan, QuangSang} from '../khoi/den';
import {PhoNgoai, Suong, Troi, DayNhaXa} from '../khoi/ngoai';
import {Dat, Hcn, K, Ke, Mang, Tron} from '../khoi/ve';
import {BangDen, Chum, DenTho, DenTuyp, KhungAnh, MangNhen, PhuBat, QuatTran, ThungGo, Tivi, TuHoSo, XAM_KHO, CauDoi} from '../khoi/noi-that';
import {XapGiayMau} from '../khoi/tam-linh';
import {DenLong} from '../khoi/le';
import {
  BanCafe, BanNho, BonRua, BonTam, BoThuocTreo, CanTieuLy, CauThangGo, CayCanh, ChieuHoa, CongTac, CuaPhong, CuaSoTron, DanGuitar, DenChum, DenDo, DenDungDua, DenNgu, DenTha, DepLe,
  DoTrenBan, DongHoQuaLac, DongHoTuong, GauBong, GheGo, GheNho, GheXoay, GiuongDoi, GiuongTang, GuongPhuVai, GuongTam, HoanhPhi, KeDoChoi, KeLy, KetSat, KhamTho, KhoiChu,
  LoThuoc, LuDong, LuoiSat, MayPhaCaPhe, NganInox, OngNuoc, KhopOng, RadioCu, Rem, RemTam, Ruong, SofaDa, TranhSonDau, TranhTre, TuDauGiuong, TuKinh, TuLocker, TuThuoc, TuongGachMen, VachNgan,
  VanNuoc, VoiSen, XeDay, BupBe, NguaBapBenh,
} from '../khoi/noi-that-2';
import {M} from '../mau';
import type {BoiCanh} from '../kieu';

const SAN0 = 790, XA0 = 110;

// Tường ván gỗ đứng
const TuongVan: React.FC<{y1?: number; mau?: string}> = ({y1 = SAN0, mau = M.goToi}) => (
  <g>
    <Hcn x={-100} y={-60} w={2120} h={y1 + 60} f={mau} khongVien />
    {Array.from({length: 24}, (_, i) => <Ke key={i} d={`M ${-100 + i * 92} -60 V ${y1}`} w={3} o={0.4} />)}
    <Mang d={`M -100 ${y1 - 120} H 2020 V ${y1} H -100 Z`} o={0.1} />
  </g>
);
// Dải tường dưới sơn màu
const DaiSon: React.FC<{y0: number; y1?: number; mau: string}> = ({y0, y1 = SAN0, mau}) => (
  <g>
    <Hcn x={-100} y={y0} w={2120} h={y1 - y0} f={mau} khongVien />
    <Ke d={`M -100 ${y0} H 2020`} w={4} o={0.6} />
  </g>
);
// Vệt sáng ngoài cửa sổ hắt vào (mờ, không gradient)
const VetTrang: React.FC<{x: number; y: number; w: number; h: number; lech?: number; mau?: string}> = ({x, y, w, h, lech = 120, mau = '#bcd0f0'}) => (
  <path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x + w / 2 + lech} ${y + h} L ${x - w / 2 + lech} ${y + h} Z`} fill={mau} opacity={0.1} style={{mixBlendMode: 'screen'}} />
);
// Vết ố loang trên tường: ba lớp chồng nhau mờ dần ra mép (không mảng đặc)
const Vet: React.FC<{x: number; y: number; w: number; h: number; mau?: string; o?: number}> = ({x, y, w, h, mau = XAM_KHO.than, o = 0.8}) => {
  const cx = x + w / 2;
  const loang = (k: number) => `M ${cx - w * 0.5 * k} ${y + h * 0.55} Q ${cx - w * 0.52 * k} ${y + h * (0.5 - 0.42 * k)} ${cx - w * 0.1 * k} ${y + h * (0.5 - 0.48 * k)} Q ${cx + w * 0.45 * k} ${y + h * (0.5 - 0.5 * k)} ${cx + w * 0.5 * k} ${y + h * 0.45} Q ${cx + w * 0.48 * k} ${y + h * (0.5 + 0.5 * k)} ${cx} ${y + h * (0.5 + 0.46 * k)} Q ${cx - w * 0.44 * k} ${y + h * (0.5 + 0.5 * k)} ${cx - w * 0.5 * k} ${y + h * 0.55} Z`;
  return <g>{[1, 0.78, 0.55].map((k) => <K key={k} d={loang(k)} f={mau} khongVien o={o * 0.3} />)}</g>;
};
// Rui mè mái dốc gác xép: mảng mái và đường rui song song
const MaiDoc: React.FC<{ridge: number}> = ({ridge}) => {
  const dk = 0.4833;
  const ylt = (x: number) => 520 - dk * (x + 100), yrt = (x: number) => -60 + dk * (x - ridge);
  return (
    <g>
      <K d={`M -100 -60 L ${ridge} -60 L -100 ${ylt(-100) + 0} Z`} f="#4a3626" khongVien />
      <K d={`M ${ridge} -60 L 2020 -60 L 2020 ${yrt(2020)} Z`} f="#4a3626" khongVien />
      {[1, 2, 3, 4, 5, 6, 7].map((k) => <Ke key={k} d={`M -100 ${520 - 70 * k} L ${-100 + (580 - 70 * k) / dk} -60`} w={3} o={0.35} />)}
      {[1, 2, 3, 4, 5, 6].map((k) => <Ke key={'r' + k} d={`M ${ridge + (70 * k) / dk} -60 L 2020 ${yrt(2020) - 70 * k}`} w={3} o={0.35} />)}
      <Ke d={`M -100 520 L ${ridge} -60 L 2020 ${yrt(2020)}`} w={22} f={M.goToi} o={1} />
      <Ke d={`M -100 520 L ${ridge} -60 L 2020 ${yrt(2020)}`} w={14} f={M.go} o={1} />
      <Mang d={`M -100 -60 L ${ridge} -60 L -100 520 Z`} o={0.12} />
    </g>
  );
};

// ---------------------------------------------------------------- 1. biệt thự
const BIET_THU: BoiCanh = {
  ten: 'Phòng khách biệt thự: đèn chùm, cầu thang gỗ, tranh sơn dầu, sofa da, rèm cửa sổ lớn, đồng hồ quả lắc',
  trong: true, san: SAN0,
  diem: {sofa: [420, 1030], cuaso: [960, 1030], thang: [1500, 1030], giua: [900, 1030]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={SAN0 + 60} f="#e3d8bd" khongVien />
      <Hcn x={-100} y={-60} w={2120} h={170} f="#efe6d0" khongVien />
      <Hcn x={-100} y={96} w={2120} h={24} f="#cdbf9c" />
      <Hcn x={-100} y={540} w={2120} h={250} f="#cdbf9c" khongVien />
      <Ke d="M -100 540 H 2020" w={5} o={0.7} />
      {Array.from({length: 14}, (_, i) => <Hcn key={i} x={-60 + i * 150} y={568} w={120} h={190} f="none" net={2.5} o={0.5} />)}
      <San y={SAN0} kieu="go" mau="#7a5638" />
      <K d="M 540 850 H 1380 L 1580 1030 H 340 Z" f="#7a2f38" />
      <K d="M 590 866 H 1330 L 1500 1012 H 410 Z" f="none" net={2.5} />
      <CuaSo x={960} y={640} w={300} h={400} ma="bt" song={3}><Troi y={0} h={700} trang={[900, 200]} /></CuaSo>
      <Dat x={766} y={740}><Rem w={150} h={600} /></Dat>
      <Dat x={1154} y={740}><Rem w={150} h={600} /></Dat>
      <Dat x={420} y={530}><TranhSonDau w={320} h={220} kieu={0} /></Dat>
      <Dat x={420} y={SAN0 + 14}><SofaDa w={580} /></Dat>
      <Dat x={1260} y={SAN0 + 10}><DongHoQuaLac h={420} /></Dat>
      <Dat x={1640} y={SAN0 + 6}><CauThangGo w={620} h={520} n={10} /></Dat>
      <Hcn x={1940} y={262} w={120} h={16} f={M.go} />
      <Dat x={960} y={110}><DenChum r={170} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={960} y={260} r={720} mau="#fff0cf" muc={0.75} />
      <VetTrang x={960} y={640} w={260} h={260} lech={160} />
    </g>
  ),
  Truoc: () => <g><Dat x={30} y={1130} s={1.3}><CayCanh h={300} /></Dat></g>,
};

// ---------------------------------------------------------------- 2. cầu thang tối nhà ống
const CAU_THANG: BoiCanh = {
  ten: 'Cầu thang tối trong nhà ống: tay vịn, công tắc điện, bóng đèn trần, cửa ra phố, dép nằm lộn xộn',
  trong: true, san: SAN0,
  diem: {chanThang: [560, 1030], giua: [960, 1030], cua: [300, 1030], congTac: [480, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#a09680" mauToi="#7b7260" gach={[[1500, 130, 200, 150]]} seed="ct" />
      <Hcn x={-100} y={-60} w={2120} h={150} f="#bdb4a0" khongVien />
      <Hcn x={-100} y={88} w={2120} h={14} f="#9c9480" />
      <San y={SAN0} kieu="gach" mau="#7d7466" />
      <OCua x={250} y={SAN0} w={220} h={440} ma="ct"><PhoNgoai y={SAN0} seed="ct-pho" /></OCua>
      <Dat x={1180} y={SAN0 + 8}><CauThangGo w={1300} h={560} n={11} /></Dat>
      <Dat x={500} y={470}><CongTac /></Dat>
      <Hcn x={640} y={300} w={90} h={110} f="#8a8a80" /><Ke d="M 652 330 h 66 M 652 356 h 66" w={3} o={0.5} />
      <Dat x={1080} y={420}><KhungAnh w={110} h={150} /></Dat>
      <Dat x={860} y={88}><BongTreo dai={130} /></Dat>
      <Dat x={470} y={SAN0 + 46} xoay={-6}><DepLe /></Dat>
      <Dat x={600} y={SAN0 + 70} xoay={14}><DepLe mau={M.do} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={860} y={250} r={560} muc={0.95} />
      <Suong y={SAN0 - 100} h={300} />
    </g>
  ),
  Truoc: () => <g><Dat x={50} y={1100} s={1.4}><DepLe mau={M.xanh} /></Dat></g>,
};

// ---------------------------------------------------------------- 3. gác xép
const GAC_XEP: BoiCanh = {
  ten: 'Gác xép áp mái: mái dốc có rui, cửa sổ tròn, rương, gương phủ vải, ngựa gỗ, thùng đồ cũ, mạng nhện',
  trong: true, san: SAN0,
  diem: {cuaso: [720, 1030], ruong: [1250, 1030], guong: [330, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <TuongVan mau="#7a6244" />
      <MaiDoc ridge={1100} />
      <Hcn x={355} y={300} w={1490} h={32} f={M.go} />
      <Mang d="M 355 322 H 1845 V 332 H 355 Z" />
      <San y={SAN0} kieu="go" mau="#5a4630" />
      <Dat x={720} y={520}><CuaSoTron r={120} ma="gx"><Troi y={-200} h={500} trang={[700, 100]} /></CuaSoTron></Dat>
      <Dat x={372} y={334}><MangNhen r={150} /></Dat>
      <Dat x={1828} y={334} lat><MangNhen r={150} /></Dat>
      <Dat x={330} y={SAN0 + 6}><GuongPhuVai h={400} /></Dat>
      <Dat x={1230} y={SAN0 + 8}><Ruong w={280} h={160} /></Dat>
      <Dat x={1230} y={SAN0 - 152}><ThungGo w={150} h={100} /></Dat>
      <Dat x={1560} y={SAN0 + 16} s={1.05}><NguaBapBenh /></Dat>
      <Dat x={1800} y={SAN0 + 22}><ThungGo w={190} h={140} nap /></Dat>
      <Dat x={1790} y={SAN0 - 118} xoay={4}><ThungGo w={140} h={100} /></Dat>
      <Dat x={940} y={SAN0 + 20} xoay={-5}><PhuBat w={240} h={150} mau="#8a9494" /></Dat>
      <Dat x={150} y={SAN0 + 10} xoay={-9}><KhungAnh w={140} h={190} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <VetTrang x={720} y={520} w={240} h={280} lech={240} />
      <QuangSang x={720} y={520} r={460} mau="#9db8e0" muc={0.5} />
    </g>
  ),
};

// ---------------------------------------------------------------- 4. tầng hầm
const TANG_HAM: BoiCanh = {
  ten: 'Tầng hầm: tường bê tông, ống nước chạy trần, van, bóng đèn đung đưa, cầu thang xuống, thùng đồ, vũng nước',
  trong: true, san: SAN0,
  diem: {thang: [560, 1030], giua: [900, 1030], ong: [1650, 1030]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={SAN0 + 60} f="#8b8d8a" khongVien />
      {Array.from({length: 8}, (_, j) => Array.from({length: 17}, (_, i) => <Hcn key={`${i}-${j}`} x={-100 + i * 140 + (j % 2) * 70} y={120 + j * 84} w={140} h={84} f="none" net={2} o={0.22} />))}
      <Vet x={1420} y={230} w={380} h={320} mau="#4d5a58" o={0.8} />
      <Vet x={820} y={440} w={300} h={230} mau="#4d5a58" o={0.6} />
      <Hcn x={-100} y={-60} w={2120} h={180} f="#6f716f" khongVien />
      <Hcn x={-100} y={110} w={2120} h={46} f="#797b78" />
      <Mang d="M -100 140 H 2020 V 156 H -100 Z" />
      <San y={SAN0} kieu="gach" mau="#6a6c6a" />
      <Hcn x={-100} y={360} w={360} h={SAN0 - 360} f="#7f817e" />
      <Ke d="M -100 360 H 260" w={5} o={0.8} />
      <OCua x={90} y={360} w={200} h={300} ma="th"><Hcn x={-20} y={40} w={300} h={330} f="#d8c89a" khongVien /></OCua>
      <Dat x={482} y={SAN0 + 4} lat><CauThangGo w={460} h={430} n={8} mau="#7a7c79" tay={false} /></Dat>
      <OngNuoc d="M 252 232 L 706 664" w={10} mau={M.kimToi} />
      <OngNuoc d="M -100 76 H 2020" w={24} />
      <OngNuoc d="M 1560 76 V 520 Q 1560 560 1600 560 H 2020" w={20} />
      {[300, 760, 1240, 1560].map((x) => <KhopOng key={x} x={x} y={76} w={24} />)}
      <KhopOng x={1560} y={300} ngang={false} w={20} />
      <Dat x={1780} y={558}><VanNuoc /></Dat>
      <ellipse cx={1760} cy={SAN0 + 90} rx={150} ry={22} fill="#4a5860" opacity={0.55} />
      <ellipse cx={1730} cy={SAN0 + 84} rx={70} ry={8} fill="#fff" opacity={0.1} />
      <KeHang x={1230} w={260} h={400} tang={3} seed="th-ke" mau={[XAM_KHO.vai, M.kimToi, M.goSang, M.giayToi]} />
      <Dat x={900} y={SAN0 + 20}><ThungGo w={170} h={130} nap /></Dat>
      <Dat x={900} y={SAN0 - 110}><ThungGo w={130} h={100} /></Dat>
      <Dat x={1450} y={SAN0 + 24} s={0.95}><PhuBat w={240} h={170} mau="#7a8484" /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <DenDungDuaQuang />
      <Suong y={SAN0 - 80} h={300} />
    </g>
  ),
};
// Bóng đèn đung đưa của tầng hầm đặt ở lớp Quang để nằm trên nền; quầng sáng nhịp theo bóng
const DenDungDuaQuang: React.FC = () => (
  <g>
    <QuangSang x={900} y={380} r={620} muc={1} />
    <Dat x={900} y={110}><DenDungDua dai={230} bien={6} /></Dat>
  </g>
);

// ---------------------------------------------------------------- 5. nhà xác
const NHA_XAC: BoiCanh = {
  ten: 'Nhà xác bệnh viện: tường gạch men, tủ ngăn kéo inox một ngăn hé, xe đẩy phủ vải trắng, đèn tuýp chập chờn, cửa đôi',
  trong: true, san: SAN0,
  diem: {xe: [430, 1030], cua: [960, 1030], tu: [1500, 1030], giua: [900, 1030]},
  Sau: () => (
    <g>
      <TuongGachMen y0={-60} y1={SAN0} mau="#cfdad6" o={70} seed="nx" />
      <TuongGachMen y0={500} y1={SAN0} mau="#9fbdb4" o={70} seed="nx2" />
      <Ke d="M -100 500 H 2020" w={5} o={0.7} />
      <Hcn x={-100} y={-60} w={2120} h={130} f="#dfe3dc" khongVien />
      <Ke d="M -100 70 H 2020" w={4} o={0.6} />
      <San y={SAN0} kieu="gach" mau="#9aa6a2" />
      <ellipse cx={1000} cy={SAN0 + 220} rx={42} ry={11} fill="#4a5250" stroke="#3a2e30" strokeWidth={3} />
      <OCua x={960} y={SAN0} w={250} h={450} ma="nx" />
      <Tron cx={960} cy={SAN0 - 310} r={36} f="#9db8b0" net={4} />
      <Hcn x={860} y={SAN0 - 150} w={200} h={24} f={M.kimToi} net={2.5} />
      <Dat x={700} y={260}><DongHoTuong r={42} gio={2} /></Dat>
      <Hcn x={1090} y={190} w={80} h={110} f="#e4e4dc" /><Ke d="M 1102 220 h 56 M 1102 242 h 40 M 1102 264 h 48" w={3} o={0.4} />
      <Dat x={1500} y={SAN0 + 6}><NganInox cot={4} hang={3} o={140} c={100} he={[2, 1]} /></Dat>
      <Dat x={320} y={SAN0 + 16}><XeDay w={420} /></Dat>
      <Dat x={560} y={70}><DenTuyp w={260} /></Dat>
      <Dat x={1380} y={70}><DenTuyp w={260} bat={false} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={560} y={150} r={560} mau="#dff0e8" muc={0.7} />
      <Suong y={SAN0 - 80} h={300} />
    </g>
  ),
};

// ---------------------------------------------------------------- 6. phòng tắm cũ
const PHONG_TAM: BoiCanh = {
  ten: 'Phòng tắm cũ: gạch men ố, gương nứt mờ hơi nước, bồn rửa, bồn tắm có rèm, vòi sen, bóng đèn trần',
  trong: true, san: SAN0,
  diem: {bonRua: [300, 1030], giua: [960, 1030], bonTam: [1500, 1030]},
  Sau: () => (
    <g>
      <TuongGachMen y0={-60} y1={SAN0} mau="#d9e2dc" o={58} seed="pt" />
      <TuongGachMen y0={440} y1={SAN0} mau="#7fa89a" o={58} seed="pt2" />
      <Ke d="M -100 440 H 2020" w={5} o={0.7} />
      <Vet x={760} y={80} w={380} h={300} mau="#6a6a50" o={0.55} />
      <Vet x={1480} y={450} w={300} h={260} mau="#6a6a50" o={0.5} />
      <Hcn x={-100} y={-60} w={2120} h={110} f="#d0d4cc" khongVien />
      <San y={SAN0} kieu="gach" mau="#7e8a88" />
      <OCua x={1000} y={SAN0} w={200} h={440} ma="pt" />
      <Dat x={300} y={520}><GuongTam w={220} h={300} /></Dat>
      <Dat x={300} y={SAN0 + 8}><BonRua w={230} /></Dat>
      <Dat x={1500} y={SAN0 + 8}><BonTam w={560} /></Dat>
      <Dat x={1790} y={250}><VoiSen /></Dat>
      <Dat x={1380} y={130}><RemTam w={220} h={520} /></Dat>
      <Dat x={1650} y={130}><RemTam w={190} h={520} mau="#9bbab4" /></Dat>
      <Dat x={960} y={50}><BongTreo dai={90} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={960} y={210} r={620} mau="#ffe9b8" muc={0.75} />
      <Suong y={SAN0 - 120} h={300} />
    </g>
  ),
};

// ---------------------------------------------------------------- 7. nhà thờ họ
const NHA_THO_HO: BoiCanh = {
  ten: 'Nhà thờ họ: hoành phi, câu đối, khám thờ tổ, lư đồng, cột gỗ lim, đèn lồng, chiếu hoa trước bàn thờ',
  trong: true, san: SAN0,
  diem: {banTho: [960, 1030], trai: [560, 1030], phai: [1400, 1030]},
  Sau: () => (
    <g>
      <TuongVan mau="#4e3528" />
      <TranGo y={XA0} />
      <XaNgang y={XA0} />
      <San y={SAN0} kieu="gach" mau="#9b5f42" />
      {[200, 540, 1380, 1720].map((x) => <Cot key={x} x={x} y1={SAN0} w={66} />)}
      <Dat x={960} y={310}><HoanhPhi w={620} h={140} so={4} /></Dat>
      <Dat x={700} y={720}><CauDoi h={380} /></Dat>
      <Dat x={1220} y={720}><CauDoi h={380} /></Dat>
      <Dat x={960} y={SAN0 + 6}><KhamTho w={380} h={440} /></Dat>
      <BanGo x={960} y={SAN0 + 44} w={420} cao={160} mau={M.do} />
      <Dat x={850} y={SAN0 - 116}><DenTho /></Dat>
      <Dat x={1070} y={SAN0 - 116}><DenTho /></Dat>
      <Dat x={960} y={SAN0 - 116}><LuDong r={46} /></Dat>
      <Dat x={960} y={SAN0 + 150}><ChieuHoa w={620} h={70} /></Dat>
      <Dat x={400} y={144}><DenLong r={30} /></Dat>
      <Dat x={1520} y={144}><DenLong r={30} /></Dat>
      <Dat x={1750} y={SAN0 + 14}><ThungGo w={130} h={110} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={960} y={500} r={720} mau="#ff9a4a" muc={0.28} />
      <QuangSang x={850} y={SAN0 - 150} r={340} mau="#ff9a4a" lua seed="thoho1" muc={0.8} />
      <QuangSang x={1070} y={SAN0 - 150} r={340} mau="#ff9a4a" lua seed="thoho2" muc={0.8} />
      <Suong y={SAN0 - 60} h={260} />
    </g>
  ),
};

// ---------------------------------------------------------------- 8. ký túc xá
const KY_TUC_XA: BoiCanh = {
  ten: 'Phòng ký túc xá: hai giường tầng sắt, tủ sắt cá nhân, bàn học, dây phơi áo, cửa sổ, quạt trần',
  trong: true, san: SAN0,
  diem: {giuongTrai: [330, 1030], giua: [960, 1030], giuongPhai: [1630, 1030], ban: [690, 1030]},
  Sau: () => {
    const quad = (t: number): [number, number] => [(1 - t) * (1 - t) * 520 + 2 * t * (1 - t) * 960 + t * t * 1440, (1 - t) * (1 - t) * 260 + 2 * t * (1 - t) * 340 + t * t * 260];
    return (
      <g>
        <TuongTrong y1={SAN0} mau="#d9d2b8" mauToi="#b3ab90" seed="ktx" />
        <DaiSon y0={480} mau="#7ea08e" />
        <Hcn x={-100} y={-60} w={2120} h={110} f="#e3dfd0" khongVien />
        <San y={SAN0} kieu="gach" mau="#a39e8e" />
        <CuaSo x={960} y={600} w={260} h={270} ma="ktx" song={3}><Troi y={0} h={700} trang={[900, 260]} /></CuaSo>
        <Dat x={330} y={SAN0 + 14}><GiuongTang w={420} h={540} /></Dat>
        <Dat x={1630} y={SAN0 + 14} lat><GiuongTang w={420} h={540} chan={['#8c6b6b', '#6f8a78']} /></Dat>
        <Dat x={1230} y={SAN0 + 8}><TuLocker w={270} h={440} cot={2} /></Dat>
        <BanGo x={700} y={SAN0 + 8} w={240} cao={190} />
        <Dat x={700} y={SAN0 - 182} s={0.55}><DoTrenBan bat /></Dat>
        <path d="M 520 260 Q 960 420 1440 260" fill="none" stroke="#3a2e30" strokeWidth={3} opacity={0.7} />
        {[0.18, 0.4, 0.62, 0.82].map((t, i) => {
          const [x, y] = quad(t);
          const c = [M.xanh, M.tim, M.giayToi, M.doToi][i];
          return <K key={i} d={`M ${x - 14} ${y} L ${x - 40} ${y + 22} L ${x - 30} ${y + 36} L ${x - 18} ${y + 30} V ${y + 92} H ${x + 18} V ${y + 30} L ${x + 30} ${y + 36} L ${x + 40} ${y + 22} L ${x + 14} ${y} Q ${x} ${y + 12} ${x - 14} ${y} Z`} f={c} net={2.5} />;
        })}
        <Dat x={960} y={110}><QuatTran /></Dat>
        <Dat x={1500} y={110}><DenTuyp w={240} /></Dat>
        <Dat x={560} y={SAN0 + 70} xoay={-8}><DepLe /></Dat>
      </g>
    );
  },
  Quang: () => (
    <g>
      <VetTrang x={960} y={600} w={240} h={220} lech={-120} />
      <QuangSang x={1500} y={150} r={520} mau="#eaf3e8" muc={0.45} />
      <QuangSang x={960} y={560} r={420} mau="#b6c8ea" muc={0.3} />
    </g>
  ),
};

// ---------------------------------------------------------------- 9. văn phòng
const VAN_PHONG: BoiCanh = {
  ten: 'Văn phòng công ty: hai ô bàn máy tính có vách ngăn, ghế xoay, cửa kính lớn nhìn ra phố, tủ hồ sơ, đèn tuýp, đồng hồ',
  trong: true, san: SAN0,
  diem: {banTrai: [380, 1030], giua: [960, 1030], banPhai: [1600, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#d6d6cc" mauToi="#b9b9ae" seed="vp" />
      <Hcn x={-100} y={-60} w={2120} h={130} f="#e3e3da" khongVien />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <Ke key={i} d={`M ${-100 + i * 260} -60 V 70`} w={2} o={0.25} />)}
      <Ke d="M -100 70 H 2020" w={4} o={0.6} />
      <San y={SAN0} kieu="gach" mau="#6f7f86" />
      <CuaSo x={960} y={610} w={640} h={400} ma="vp" song={3}><Troi y={0} h={700} trang={[1100, 280]} /><DayNhaXa y={640} cao={380} seed="vp-nx" /></CuaSo>
      <Dat x={380} y={SAN0 + 6}><VachNgan w={440} h={340} /></Dat>
      <BanGo x={380} y={SAN0 + 36} w={380} cao={200} mau="#9a8466" />
      <Dat x={380} y={SAN0 - 164}><DoTrenBan bat /></Dat>
      <Dat x={380} y={SAN0 + 96}><GheXoay /></Dat>
      <Dat x={1600} y={SAN0 + 6}><VachNgan w={440} h={340} mau="#8a8f7a" /></Dat>
      <BanGo x={1600} y={SAN0 + 36} w={380} cao={200} mau="#9a8466" />
      <Dat x={1600} y={SAN0 - 164}><DoTrenBan bat={false} /></Dat>
      <Dat x={1600} y={SAN0 + 96}><GheXoay mau="#5a4652" /></Dat>
      <Dat x={1310} y={SAN0 + 8}><TuHoSo w={170} h={360} ngan={3} /></Dat>
      <Dat x={730} y={SAN0 + 6}><CayCanh h={240} /></Dat>
      <Dat x={1400} y={250}><DongHoTuong r={40} gio={6} /></Dat>
      <Dat x={560} y={70}><DenTuyp w={260} /></Dat>
      <Dat x={1400} y={70}><DenTuyp w={260} bat={false} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={560} y={150} r={520} mau="#eaf3e8" muc={0.55} />
      <QuangSang x={960} y={560} r={600} mau="#b6c8ea" muc={0.3} />
    </g>
  ),
};

// ---------------------------------------------------------------- 10. tiệm cầm đồ
const TIEM_CAM_DO: BoiCanh = {
  ten: 'Tiệm cầm đồ: tủ kính bày đồng hồ máy ảnh, quầy có lưới sắt, két sắt, đàn guitar treo, radio cũ, bảng hiệu đỏ',
  trong: true, san: SAN0,
  diem: {tuKinh: [420, 1030], giua: [900, 1030], quay: [1300, 1030], ket: [1830, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#bfae7e" mauToi="#8f8058" gach={[[1000, 420, 200, 130]]} seed="cd" />
      <TranGo y={XA0} />
      <XaNgang y={XA0} />
      <San y={SAN0} kieu="go" mau="#6b573a" />
      <Dat x={420} y={SAN0 + 8}><TuKinh w={400} h={500} tang={3} /></Dat>
      <Dat x={800} y={590} xoay={7}><DanGuitar h={290} /></Dat>
      <Hcn x={1090} y={160} w={440} h={80} f="#7a1f22" />
      <Hcn x={1102} y={172} w={416} h={56} f="none" net={2.5} />
      {[1170, 1310, 1450].map((x) => <g key={x}><Tron cx={x} cy={200} r={22} f={M.vang} net={3} /><Hcn x={x - 6} y={194} w={12} h={12} f="#7a1f22" net={2} /></g>)}
      <QuayHang x={1300} y={SAN0 + 30} w={760} cao={300} />
      <Dat x={1060} y={SAN0 - 270}><RadioCu w={150} /></Dat>
      <Dat x={1520} y={SAN0 - 270} s={0.6}><DenBan /></Dat>
      <Dat x={1300} y={SAN0 - 270}><LuoiSat w={720} h={300} /></Dat>
      <Dat x={1830} y={SAN0 + 6}><KetSat w={230} h={320} /></Dat>
      <Dat x={960} y={XA0 + 34}><BongTreo dai={130} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={960} y={310} r={640} muc={0.8} />
      <QuangSang x={1560} y={SAN0 - 380} r={280} muc={0.7} />
    </g>
  ),
};

// ---------------------------------------------------------------- 11. tiệm thuốc bắc
const TIEM_THUOC_BAC: BoiCanh = {
  ten: 'Tiệm thuốc bắc: tủ trăm ngăn kéo, quầy có cân tiểu ly, lọ thuốc, bó thuốc treo xà, đèn lồng đỏ, hũ rượu sâm',
  trong: true, san: SAN0,
  diem: {quay: [400, 1030], giua: [900, 1030], tu: [1250, 1030]},
  Sau: () => (
    <g>
      <TuongVan mau="#6a4630" />
      <TranGo y={XA0} />
      <XaNgang y={XA0} />
      <San y={SAN0} kieu="go" mau="#6e4c30" />
      <Dat x={1230} y={SAN0 + 4}><TuThuoc cot={11} hang={7} o={72} c={66} /></Dat>
      <Hcn x={80} y={400} w={620} h={16} f={M.go} />
      {[0, 1, 2, 3, 4].map((k) => <Dat key={k} x={150 + k * 120} y={400}><LoThuoc r={36} mau={k % 2 ? '#b79a6a' : '#8a9a7a'} /></Dat>)}
      <Hcn x={80} y={270} w={620} h={16} f={M.go} />
      {[0, 1, 2, 3, 4, 5].map((k) => <Dat key={k} x={130 + k * 100} y={270}><LoThuoc r={28} mau={k % 2 ? '#8a9a7a' : '#a8866a'} /></Dat>)}
      <QuayHang x={400} y={SAN0 + 30} w={600} cao={260} />
      <Dat x={250} y={SAN0 - 230}><CanTieuLy /></Dat>
      <Dat x={470} y={SAN0 - 230}><XapGiayMau w={110} /></Dat>
      <Dat x={560} y={SAN0 - 230} s={0.8}><LoThuoc r={34} mau="#b79a6a" /></Dat>
      {[[640, 150], [1000, 190], [1740, 170], [60, 130]].map(([x, d]) => <Dat key={x} x={x} y={XA0 + 34}><BoThuocTreo dai={d} /></Dat>)}
      <Dat x={900} y={XA0 + 34}><DenLong r={34} /></Dat>
      <Dat x={1820} y={XA0 + 34}><DenLong r={28} /></Dat>
      <Dat x={1860} y={SAN0 + 12}><Chum r={64} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={960} y={300} r={720} mau="#ffb066" muc={0.45} />
      <QuangSang x={900} y={230} r={320} mau="#ff7a4a" muc={0.7} />
    </g>
  ),
};

// ---------------------------------------------------------------- 12. hành lang nhà nghỉ
const HANH_LANG_NHA_NGHI: BoiCanh = {
  ten: 'Hành lang nhà nghỉ: bốn cửa phòng đánh số, đèn tường đỏ mờ, thảm đỏ sờn, tường ố, dép trước cửa',
  trong: true, san: SAN0,
  diem: {cua201: [260, 1030], cua202: [740, 1030], giua: [960, 1030], cua204: [1660, 1030]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={SAN0 + 60} f="#b8a374" khongVien />
      <Vet x={300} y={120} w={360} h={280} mau="#6a5a38" o={0.55} />
      <Vet x={1250} y={60} w={420} h={300} mau="#6a5a38" o={0.5} />
      <Hcn x={-100} y={-60} w={2120} h={150} f="#cbbf9f" khongVien />
      <Ke d="M -100 90 H 2020" w={4} o={0.6} />
      <Hcn x={-100} y={620} w={2120} h={170} f="#6e5a40" khongVien />
      <Ke d="M -100 620 H 2020" w={5} o={0.7} />
      <Hcn x={-100} y={SAN0} w={2120} h={350} f="#5a2a2e" khongVien />
      <K d="M 300 800 H 1620 L 2000 1130 H -80 Z" f="#6e3036" khongVien />
      <Ke d="M 300 812 H 1620 M 160 900 H 1760" w={3} f={M.vang} o={0.5} />
      <Ke d="M -100 790 H 2020" w={4} o={0.7} />
      {[['201', 260], ['202', 740], ['203', 1180], ['204', 1660]].map(([so, x], i) => <Dat key={so} x={Number(x)} y={SAN0}><CuaPhong w={190} h={450} so={String(so)} sang={i === 2} /></Dat>)}
      {[500, 960, 1420].map((x) => <Dat key={x} x={x} y={360}><DenDo /></Dat>)}
      <Hcn x={1800} y={150} w={120} h={46} f="#2c6a48" sang />
      <Ke d="M 1818 172 h 84" w={4} f="#cfe8d8" o={0.8} />
      <Dat x={780} y={SAN0 + 50} xoay={-10}><DepLe mau={M.kimToi} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      {[500, 960, 1420].map((x) => <QuangSang key={x} x={x} y={320} r={400} mau="#ff3a2a" muc={0.6} />)}
      <QuangSang x={1180} y={SAN0} r={200} mau="#ffd9a0" muc={0.4} />
    </g>
  ),
};

// ---------------------------------------------------------------- 13. phòng khách sạn cũ
const PHONG_KHACH_SAN: BoiCanh = {
  ten: 'Phòng khách sạn cũ: giường đôi, rèm dày hở khe, đèn ngủ, tivi, tranh, thảm',
  trong: true, san: SAN0,
  diem: {giuong: [1450, 1030], rem: [440, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={SAN0 + 60} f="#d9ccb0" khongVien />
      {Array.from({length: 18}, (_, i) => <Hcn key={i} x={-100 + i * 120 + 60} y={-60} w={60} h={SAN0 + 60} f="#cdbe9e" khongVien o={0.6} />)}
      <Hcn x={-100} y={-60} w={2120} h={170} f="#efe6d0" khongVien />
      <Hcn x={-100} y={96} w={2120} h={22} f="#cdbf9c" />
      <Hcn x={-100} y={696} w={2120} h={94} f="#5e3d28" khongVien />
      <Ke d="M -100 696 H 2020" w={5} o={0.7} />
      <San y={SAN0} kieu="go" mau="#6a4a34" />
      <K d="M 400 830 H 1560 L 1720 1020 H 260 Z" f="#5b3641" />
      <Hcn x={406} y={150} w={60} h={610} f="#a9c8dc" khongVien />
      <Dat x={310} y={760}><Rem w={230} h={620} /></Dat>
      <Dat x={570} y={760}><Rem w={230} h={620} /></Dat>
      <Dat x={1450} y={400}><TranhSonDau w={320} h={170} kieu={0} /></Dat>
      <Dat x={1450} y={SAN0 + 14}><GiuongDoi w={680} /></Dat>
      <Dat x={1040} y={SAN0 + 8}><TuDauGiuong w={130} h={160} /></Dat>
      <Dat x={1040} y={SAN0 - 160}><DenNgu /></Dat>
      <Dat x={1880} y={SAN0 + 8}><TuDauGiuong w={130} h={160} /></Dat>
      <Dat x={1880} y={SAN0 - 160}><DenNgu /></Dat>
      <BanGo x={850} y={SAN0 + 10} w={220} cao={150} />
      <Dat x={850} y={SAN0 - 140} s={0.7}><Tivi /></Dat>
      <Dat x={960} y={110}><DenTha dai={60} r={60} mau="#cfc8b4" /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1040} y={SAN0 - 200} r={320} mau="#ffd9a0" muc={0.8} />
      <QuangSang x={1880} y={SAN0 - 200} r={320} mau="#ffd9a0" muc={0.8} />
      <QuangSang x={436} y={400} r={300} mau="#9db8e0" muc={0.3} />
    </g>
  ),
};

// ---------------------------------------------------------------- 14. quán cà phê cũ
const QUAN_CA_PHE: BoiCanh = {
  ten: 'Quán cà phê cũ: quầy và máy pha, kệ ly, bàn ghế gỗ, cửa kính nhìn ra phố, ba đèn thả vàng, bảng menu',
  trong: true, san: SAN0,
  diem: {ban: [420, 1030], giua: [900, 1030], quay: [1560, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau="#b79a72" mauToi="#8a7050" gach={[[250, 300, 260, 200]]} seed="cf" />
      <TranGo y={XA0} />
      <XaNgang y={XA0} />
      <San y={SAN0} kieu="go" mau="#5e4630" />
      <CuaSo x={900} y={620} w={360} h={360} ma="cf" song={2}><PhoNgoai y={620} seed="cf-pho" /></CuaSo>
      <Dat x={1222} y={470}><BangDen w={230} h={170} /></Dat>
      <Dat x={1120} y={SAN0 - 10} s={0.85}><BanCafe w={200} cao={170} /></Dat>
      <Dat x={1020} y={SAN0 - 10} s={0.85}><GheGo /></Dat>
      <Dat x={1230} y={SAN0 - 10} s={0.85} lat><GheGo /></Dat>
      <Dat x={1580} y={500}><KeLy w={440} h={340} tang={3} /></Dat>
      <QuayHang x={1580} y={SAN0 + 30} w={640} cao={310} />
      <Dat x={1700} y={SAN0 - 280}><MayPhaCaPhe w={220} /></Dat>
      <Dat x={300} y={SAN0 + 24}><GheGo /></Dat>
      <Dat x={540} y={SAN0 + 24} lat><GheGo /></Dat>
      <Dat x={420} y={SAN0 + 30}><BanCafe w={220} cao={170} /></Dat>
      <Dat x={730} y={SAN0 + 8}><CayCanh h={230} /></Dat>
      <Dat x={420} y={XA0 + 34}><DenTha dai={200} r={42} /></Dat>
      <Dat x={960} y={XA0 + 34}><DenTha dai={150} r={38} /></Dat>
      <Dat x={1580} y={XA0 + 34}><DenTha dai={170} r={40} /></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      {[[420, 400], [960, 340], [1580, 360]].map(([x, y]) => <QuangSang key={x} x={x} y={y} r={340} muc={0.85} />)}
    </g>
  ),
};

// ---------------------------------------------------------------- 15. lớp mẫu giáo cũ
const SAC = [M.do, M.vang, M.xanh, '#4a7aa8'];
const LOP_MAU_GIAO: BoiCanh = {
  ten: 'Lớp mẫu giáo cũ: tranh trẻ con, chữ cái dán, bàn ghế nhỏ, kệ đồ chơi, thảm xốp, gấu bông, búp bê',
  trong: true, san: SAN0,
  diem: {banTrai: [200, 1030], giua: [960, 1030], banPhai: [1560, 1030], tham: [700, 1030]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={SAN0 + 60} f="#eddca0" khongVien />
      <TuongTrong y1={SAN0} mau="#eddca0" mauToi="#c4b27a" seed="mg" />
      <DaiSon y0={540} mau="#8fc2b0" />
      <Hcn x={-100} y={-60} w={2120} h={110} f="#f0e8d0" khongVien />
      <San y={SAN0} kieu="go" mau="#b88a5a" />
      {Array.from({length: 2}, (_, r) => Array.from({length: 9}, (_, c) => <Hcn key={`${r}-${c}`} x={320 + c * 150} y={850 + r * 82} w={148} h={80} f={SAC[(c + r) % 4]} net={2.5} o={0.9} />))}
      <Dat x={960} y={700}><BangDen w={560} h={240} /></Dat>
      {['A', 'B', 'C', '1', '2', '3'].map((ch, i) => <text key={i} x={730 + i * 80} y={250} textAnchor="middle" fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif' fontWeight={800} fontSize={72} fill={SAC[i % 4]} stroke="#3a2e30" strokeWidth={3} strokeLinejoin="round">{ch}</text>)}
      <Dat x={330} y={430}><TranhTre w={130} h={160} kieu={0} /></Dat>
      <Dat x={490} y={410} xoay={-3}><TranhTre w={120} h={150} kieu={1} /></Dat>
      <Dat x={1400} y={420}><TranhTre w={110} h={140} kieu={2} /></Dat>
      <Dat x={1530} y={440} xoay={4}><TranhTre w={110} h={140} kieu={1} /></Dat>
      <Dat x={1650} y={420}><TranhTre w={110} h={150} kieu={0} /></Dat>
      <Dat x={240} y={SAN0 + 4}><GheNho mau={M.do} /></Dat>
      <Dat x={240} y={SAN0 - 72} s={0.8}><BupBe /></Dat>
      <Dat x={120} y={SAN0 + 10}><GheNho mau={M.vang} /></Dat>
      <Dat x={180} y={SAN0 + 30}><BanNho w={240} /></Dat>
      <Dat x={1560} y={SAN0 + 4}><GheNho mau={M.xanh} /></Dat>
      <Dat x={1700} y={SAN0 + 4}><GheNho mau="#4a7aa8" /></Dat>
      <Dat x={1640} y={SAN0 + 30}><BanNho w={260} mau="#c98a5a" /></Dat>
      <Dat x={1230} y={SAN0 + 8}><KeDoChoi w={380} h={260} /></Dat>
      <Dat x={500} y={SAN0 + 90}><KhoiChu hang={['AB', 'C']} kich={50} /></Dat>
      <Dat x={820} y={SAN0 + 70}><GauBong /></Dat>
      <CuaSo x={1850} y={620} w={180} h={220} ma="mg" song={1}><Troi y={0} h={700} /></CuaSo>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={960} y={200} r={800} mau="#fff0cf" muc={0.35} />
      <VetTrang x={1850} y={620} w={160} h={200} lech={-260} />
    </g>
  ),
};

export const BO_TRONG_NHA_2: Record<string, BoiCanh> = {
  'biet-thu': BIET_THU,
  'cau-thang': CAU_THANG,
  'gac-xep': GAC_XEP,
  'tang-ham': TANG_HAM,
  'nha-xac': NHA_XAC,
  'phong-tam': PHONG_TAM,
  'nha-tho-ho': NHA_THO_HO,
  'ky-tuc-xa': KY_TUC_XA,
  'van-phong': VAN_PHONG,
  'tiem-cam-do': TIEM_CAM_DO,
  'tiem-thuoc-bac': TIEM_THUOC_BAC,
  'hanh-lang-nha-nghi': HANH_LANG_NHA_NGHI,
  'phong-khach-san': PHONG_KHACH_SAN,
  'quan-ca-phe': QUAN_CA_PHE,
  'lop-mau-giao': LOP_MAU_GIAO,
};
