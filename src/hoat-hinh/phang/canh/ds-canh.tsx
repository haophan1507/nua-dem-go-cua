// Danh sách bối cảnh vẽ bằng code (2026-12-11). Mỗi bối cảnh ghép từ khối trong khoi/, chia lớp:
// - Sau: tường, sàn, đồ đạc phía sau người (lớp nền, thị sai 0,75).
// - Quang: quầng sáng, vệt đèn (trên nền, dưới người).
// - Truoc: đồ đứng trước người (cùng độ sâu với người), chỉ để ở mép khung để không che mặt.
// Gọi trong dàn cảnh bằng `nen: 'tiem-hang-ma'`, giờ qua `gio`, thời tiết qua `thoiTiet`.
import {Cot, BanGo, KeHang, OCua, San, TranGo, TuongTrong, XaNgang} from './khoi/nha';
import {BoTre, ChongSo, LoBut, NguaGiay, NhaGiay, TranhCatDo, Treo, VatTreo, XapGiayMau} from './khoi/tam-linh';
import {DenBan, QuangSang, VetDen} from './khoi/den';
import {PhoNgoai, Suong} from './khoi/ngoai';
import {Dat} from './khoi/ve';
import {M} from './mau';
import type {BoiCanh} from './kieu';
import {BO_PHA_AN} from './bo/pha-an';
import {BO_PHA_AN_2} from './bo/pha-an-2';
import {BO_TRONG_NHA} from './bo/trong-nha';
import {BO_LANG_QUE} from './bo/lang-que';
import {BO_PHO_TAM_LINH} from './bo/pho-tam-linh';
import {BO_TRONG_NHA_2} from './bo/trong-nha-2';
import {BO_NGOAI_TROI_2} from './bo/ngoai-troi-2';
import {BO_PHO_2} from './bo/pho-2';
import {BO_PHU_TAN} from './bo/phu-tan';

export type {BoiCanh};


// ---------------------------------------------------------------- tiệm hàng mã
const TIEM_SAN = 790, XA = 110;
const TiemHangMa: BoiCanh = {
  ten: 'Tiệm hàng mã: kệ giấy, ngựa giấy, nhà giấy treo, bàn cắt giấy có đèn bàn, cửa ra phố',
  trong: true, san: TIEM_SAN,
  diem: {cua: [200, 1030], ke: [760, 1030], ban: [1250, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={TIEM_SAN} gach={[[1400, 170, 200, 130], [520, 660, 150, 100], [960, 230, 120, 90]]} seed="tiem" />
      <TranGo y={XA} />
      <XaNgang y={XA} />
      <San y={TIEM_SAN} kieu="gach" />
      <OCua x={200} y={TIEM_SAN} w={230} h={480} ma="tiem"><PhoNgoai y={TIEM_SAN} seed="tiem-pho" /></OCua>
      <KeHang x={770} w={400} h={560} tang={4} seed="tiem-ke1" />
      <KeHang x={1800} w={300} h={520} tang={4} seed="tiem-ke2" mau={[M.giay, M.vang, M.do, M.giayToi]} />
      {/* đồ trên nóc kệ */}
      <Dat x={700} y={TIEM_SAN - 570} s={0.5}><NhaGiay tang={2} /></Dat>
      <Dat x={850} y={TIEM_SAN - 570} s={0.42}><NguaGiay /></Dat>
      <Dat x={1800} y={TIEM_SAN - 530} s={0.5}><NhaGiay mai={M.xanh} /></Dat>
      <Cot x={410} y1={TIEM_SAN} />
      <Cot x={1580} y1={TIEM_SAN} />
      <Dat x={410} y={360}><TranhCatDo w={64} h={104} kieu={0} /></Dat>
      <Dat x={410} y={500}><TranhCatDo w={64} h={104} kieu={2} /></Dat>
      <Dat x={1250} y={320}><TranhCatDo w={96} h={130} kieu={1} /></Dat>
      {/* bàn cắt giấy và đồ trên bàn */}
      <BanGo x={1250} y={TIEM_SAN + 10} w={480} cao={260} />
      <Dat x={1120} y={TIEM_SAN - 250}><ChongSo w={150} so={4} /></Dat>
      <Dat x={1235} y={TIEM_SAN - 250} s={0.8}><LoBut /></Dat>
      <Dat x={1340} y={TIEM_SAN - 250}><XapGiayMau w={140} /></Dat>
      <Dat x={1440} y={TIEM_SAN - 250} s={0.9}><DenBan /></Dat>
      <Dat x={320} y={TIEM_SAN + 4} xoay={-7}><BoTre h={380} /></Dat>
      {/* đồ treo trên xà */}
      <Dat x={560} y={XA + 34}><Treo dai={70}><VatTreo cao={210}><NguaGiay /></VatTreo></Treo></Dat>
      <Dat x={1040} y={XA + 34}><Treo dai={40}><VatTreo cao={196}><NhaGiay /></VatTreo></Treo></Dat>
      <Dat x={1760} y={XA + 34} s={0.9} lat><Treo dai={50}><VatTreo cao={210}><NguaGiay /></VatTreo></Treo></Dat>
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1368} y={TIEM_SAN - 444} r={520} seed="tiem-den" />
      <VetDen x={1368} y={TIEM_SAN - 430} w={420} h={200} />
      <Suong y={TIEM_SAN - 100} h={300} />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={-30} y={1110} xoay={8} s={1.3}><BoTre h={520} so={7} /></Dat>
    </g>
  ),
};

export const BOI_CANH: Record<string, BoiCanh> = {
  'tiem-hang-ma': TiemHangMa,
  ...BO_TRONG_NHA,
  ...BO_LANG_QUE,
  ...BO_PHO_TAM_LINH,
  ...BO_TRONG_NHA_2,
  ...BO_NGOAI_TROI_2,
  ...BO_PHO_2,
  ...BO_PHU_TAN,
  ...BO_PHA_AN,
  ...BO_PHA_AN_2,
};
export const laBoiCanhCode = (nen: string) => nen in BOI_CANH;
