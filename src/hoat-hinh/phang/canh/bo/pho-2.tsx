// Nhóm bối cảnh phố, công trình, lô 2. Mỗi mục: mã (kebab-case) -> BoiCanh. Mẫu: tiem-hang-ma trong ../ds-canh.tsx.
// 15 cảnh: nhà thờ, ga tàu, cổng bệnh viện, cổng trường, chung cư cũ, công trường, nhà máy bỏ hoang, cây xăng, gầm cầu,
// bến cảng, chợ đêm, phố cổ đèn lồng, đường hầm, sân thượng, nhà tang lễ.
import {random} from 'remotion';
import type {BoiCanh} from '../kieu';
import {M, useMau} from '../mau';
import {Dat, Hcn, K, Ke, Mang, Tron} from '../khoi/ve';
import {DayNhaXa, Mua, Suong, Troi} from '../khoi/ngoai';
import {BongTreo, QuangSang} from '../khoi/den';
import {San, TuongTrong} from '../khoi/nha';
import {CayKho, DayCayXa, Nuoc, RaiCo} from '../khoi/thien-nhien';
import {
  BAT_DO, BAT_XANH, BE_TONG, BE_TONG_TOI, BanNuoc, CotDien, ChumDay, DayLop, DayPhoi, DenDuong, DauDenDuong, GheNhua, KetNhua, MatDuong, SapCho,
  ThungMung, ViaHe, XeMay, XeNuoc, CotCo, CayPho,
} from '../khoi/pho';
import {BacThem, DenLong, DayDenLong, HangGhe, LinhCuu, BanTho, TuongRao, VongHoa} from '../khoi/le';
import {
  AngTen, BanCongCop, BangTen, BarieChan, BonChua, BonNuoc, CanCauThap, CauGian, CocNeo, Container, CongSat, CotBienXang, CotDenPha, Chu, CuaCuonGi,
  CuaKinhVo, DayBong, DongCat, DongHo, DuongRayNgang, GianGiao, KhungBeTong, MaiCayXang, MaiRangCua, MaiSanGa, MatTienNhaTho, MayLanh, NhaCauThang,
  NhaPhoCo, OCuaSo, OngKhoi, PalletGach, RaoTon, TauHang, ThapChuong, ThungPhuy, ToaTau, TramGac, TruBom, TruCau,
} from '../khoi/pho-2';

// ---------------------------------------------------------------- 1. nhà thờ công giáo
const NT_SAN = 850;
const NhaThoCongGiao: BoiCanh = {
  ten: 'Nhà thờ công giáo cổ: tháp chuông mái nhọn, mặt tiền hoa hồng, cửa vòm, bậc đá, cây khô, đèn đường, tường rào thấp',
  trong: false, san: NT_SAN,
  diem: {giua: [960, 1030], cua_nha_tho: [1090, 900], chan_thap: [640, 900], hang_rao: [1700, 1000]},
  Sau: () => (
    <g>
      <Troi trang={[1600, 140]} />
      <DayCayXa y={NT_SAN - 20} cao={230} seed="nt-cx" />
      <Hcn x={730} y={NT_SAN - 360} w={110} h={360} f={M.voiToi} />
      <Dat x={1090} y={NT_SAN}><MatTienNhaTho w={560} cao={400} /></Dat>
      <Dat x={640} y={NT_SAN}><ThapChuong w={230} cao={470} /></Dat>
      <San y={NT_SAN} kieu="dat" mau="#8a8070" />
      <K d={`M 1030 ${NT_SAN} L 1150 ${NT_SAN} L 1380 1140 L 760 1140 Z`} f="#a79e8c" o={0.7} khongVien />
      <Dat x={1090} y={NT_SAN + 20}><BacThem w={260} n={3} cao={20} /></Dat>
      <TuongRao x0={1500} x1={2020} y={NT_SAN + 10} cao={110} />
      <TuongRao x0={-100} x1={430} y={NT_SAN + 10} cao={110} />
      <Dat x={200} y={NT_SAN + 30}><CayKho h={620} seed="nt-kho" w={34} /></Dat>
      <Dat x={1760} y={NT_SAN + 20} s={0.9}><CayKho h={520} seed="nt-kho2" w={30} /></Dat>
      <DenDuong x={1380} y={NT_SAN + 60} cao={400} huong={-1} />
      <Mua seed="nt-mua" />
      <Suong y={NT_SAN - 120} h={360} />
    </g>
  ),
  Quang: () => {
    const [bx, by] = DauDenDuong(1380, NT_SAN + 60, 400, -1);
    return (
      <g>
        <QuangSang x={bx} y={by} r={380} mau="#ffcf7a" muc={0.8} seed="nt-1" />
        <QuangSang x={1090} y={NT_SAN - 120} r={300} mau="#ffd88a" muc={0.5} seed="nt-2" lua />
        <QuangSang x={1090} y={NT_SAN - 290} r={160} mau="#e9b866" muc={0.35} seed="nt-3" />
      </g>
    );
  },
  Truoc: () => (
    <g>
      <Dat x={20} y={1160}><CayKho h={780} seed="nt-kho3" w={44} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 2. sân ga tàu
const GA_SAN = 880;
const GaTau: BoiCanh = {
  ten: 'Sân ga tàu cũ: mái che dài, cột thép, đồng hồ, đường ray, toa tàu đậu, sân ga phía xa, đèn treo',
  trong: false, san: GA_SAN,
  diem: {giua: [960, 1030], mep_san_ga: [960, 930], toa_tau: [420, 930], bang_ghe: [1450, 1000]},
  Sau: () => (
    <g>
      <Troi trang={[1650, 120]} />
      <DayNhaXa y={690} cao={200} seed="ga-xa" />
      <Hcn x={-100} y={700} w={2120} h={70} f={BE_TONG} />
      <Hcn x={-100} y={692} w={2120} h={12} f={BE_TONG_TOI} />
      <MaiSanGa x0={-100} x1={2020} y={700} cao={290} cot={[200, 640, 1080, 1520, 1960]} />
      {/* đường ray và toa tàu */}
      <DuongRayNgang x0={-100} x1={2020} y={860} h={120} />
      <Dat x={440} y={846}><ToaTau w={780} sang /></Dat>
      {/* sân ga gần */}
      <Hcn x={-100} y={856} w={2120} h={34} f={BE_TONG_TOI} />
      <Hcn x={-100} y={890} w={2120} h={250} f={BE_TONG} khongVien />
      <Hcn x={-100} y={896} w={2120} h={12} f={M.vang} khongVien />
      {Array.from({length: 16}, (_, i) => <Ke key={i} d={`M ${-100 + i * 140} 908 L ${-100 + i * 140 + (i - 7.5) * 14} 1140`} o={0.18} />)}
      {/* mái che gần, cột, bảng, đồng hồ */}
      <MaiSanGa x0={-100} x1={2020} y={900} cao={880} cot={[330, 1560]} />
      <Dat x={960} y={20}><DongHo r={56} dai={80} /></Dat>
      <Ke d="M 1270 20 V 190 M 1450 20 V 190" w={4} f={M.kimToi} o={1} />
      <Dat x={1360} y={270}><BangTen w={300} h={80} t="SÂN GA SỐ 2" mau={M.xanh} co={34} /></Dat>
      <Hcn x={1500} y={850} w={300} h={14} r={3} f={M.go} />
      <Hcn x={1510} y={864} w={10} h={30} f={M.goToi} khongVien />
      <Hcn x={1780} y={864} w={10} h={30} f={M.goToi} khongVien />
      <Mua seed="ga-mua" />
      <Suong y={GA_SAN - 100} h={340} />
    </g>
  ),
  Quang: () => (
    <g>
      <Dat x={640} y={20}><BongTreo dai={60} /></Dat>
      <Dat x={1500} y={20}><BongTreo dai={60} /></Dat>
      <QuangSang x={640} y={110} r={420} mau="#ffe3a0" muc={0.7} seed="ga-1" />
      <QuangSang x={1500} y={110} r={420} mau="#ffe3a0" muc={0.7} seed="ga-2" />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1900} y={1150} s={1.1}><ThungMung r={80} mau={M.treToi} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 3. cổng bệnh viện ban đêm
const BV_SAN = 900;
const CongBenhVien: BoiCanh = {
  ten: 'Cổng bệnh viện ban đêm: cổng sắt hé mở giữa hai trụ, trạm gác sáng đèn, toà nhà nhiều tầng, biển cấp cứu đỏ, đèn đường',
  trong: false, san: BV_SAN,
  diem: {giua: [960, 1030], cong: [960, 940], tram_gac: [1650, 960], via_he: [600, 990]},
  Sau: () => (
    <g>
      <Troi trang={[260, 140]} />
      <DayNhaXa y={720} cao={220} seed="bv-xa" />
      {/* toà nhà chính */}
      <Hcn x={300} y={250} w={1320} h={560} f={M.voi} />
      <Hcn x={286} y={236} w={1348} h={22} f={M.voiToi} />
      {Array.from({length: 4}, (_, r) => Array.from({length: 9}, (_, c) => (
        <OCuaSo key={`${r}${c}`} x={350 + c * 140} y={290 + r * 118} w={78} h={70} sang={random(`bv-${r}-${c}`) < 0.3} song={1} />
      )))}
      <Hcn x={780} y={150} w={360} h={100} f={M.voiToi} />
      <Chu x={960} y={215} co={46} t="BỆNH VIỆN" f={M.giay} sang dam={800} />
      <Hcn x={1190} y={156} w={90} h={90} f={M.giay} net={3} />
      <Hcn x={1222} y={168} w={26} h={66} f={M.do} khongVien />
      <Hcn x={1202} y={188} w={66} h={26} f={M.do} khongVien />
      {/* sảnh cấp cứu */}
      <Hcn x={760} y={600} w={400} h={30} f={M.kimToi} />
      <Hcn x={800} y={630} w={320} h={170} f={M.toi} />
      <Hcn x={820} y={560} w={280} h={38} f={M.do} sang net={2.5} />
      <Chu x={960} y={588} co={26} t="CẤP CỨU" f="#fff2c4" sang dam={800} />
      <Hcn x={790} y={800} w={340} h={16} f={BE_TONG_TOI} />
      {/* sân, trạm gác sau tường */}
      <Hcn x={-100} y={806} w={2120} h={110} f="#7d7a72" khongVien />
      <Dat x={1660} y={BV_SAN - 20}><TramGac /></Dat>
      <TuongRao x0={-100} x1={518} y={BV_SAN} cao={210} />
      <TuongRao x0={1402} x1={2020} y={BV_SAN} cao={210} />
      <Dat x={960} y={BV_SAN}><CongSat w={884} cao={340} mo={0.55} /></Dat>
      <Dat x={1280} y={BV_SAN - 4}><BarieChan w={240} nang={0.2} /></Dat>
      {/* đường */}
      <ViaHe y={BV_SAN} dai={70} />
      <MatDuong y={BV_SAN + 70} h={170} />
      <Mua seed="bv-mua" />
      <Suong y={BV_SAN - 100} h={340} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={518} y={BV_SAN - 400} r={380} mau="#ffe3a0" muc={0.7} seed="bv-1" />
      <QuangSang x={1402} y={BV_SAN - 400} r={380} mau="#ffe3a0" muc={0.7} seed="bv-2" />
      <QuangSang x={960} y={590} r={360} mau="#ff7a6a" muc={0.45} seed="bv-3" />
      <QuangSang x={1630} y={BV_SAN - 150} r={280} mau="#ffd88a" muc={0.6} seed="bv-4" />
    </g>
  ),
  Truoc: () => {
    const [bx, by] = DauDenDuong(1900, 1160, 760, -1);
    return (
      <g>
        <DenDuong x={1900} y={1160} cao={760} huong={-1} />
        <QuangSang x={bx} y={by} r={420} mau="#ffcf7a" muc={0.7} seed="bv-5" />
      </g>
    );
  },
};

// ---------------------------------------------------------------- 4. cổng trường học
const TR_SAN = 900;
const CongTruong: BoiCanh = {
  ten: 'Cổng trường học vắng: cổng sắt hé mở, biển tên trường, dãy lớp hai tầng, cột cờ, sân trống, cây phượng, tường rào',
  trong: false, san: TR_SAN,
  diem: {giua: [960, 1030], cong: [960, 940], san_truong: [960, 860], cot_co: [1500, 860]},
  Sau: () => (
    <g>
      <Troi trang={[300, 130]} />
      <DayCayXa y={790} cao={170} seed="tr-cx" />
      <Hcn x={-100} y={812} w={2120} h={100} f="#9a8f78" khongVien />
      <Dat x={960} y={830}><DayLop x={0} y={0} w={1500} h={400} seed="tr" /></Dat>
      <Dat x={1500} y={850}><CotCo cao={620} /></Dat>
      <Dat x={150} y={TR_SAN} s={1.1}><CayPho cao={460} r={190} seed="tr-c1" /></Dat>
      <Dat x={1800} y={TR_SAN} s={1.1}><CayPho cao={480} r={200} seed="tr-c2" /></Dat>
      <TuongRao x0={-100} x1={518} y={TR_SAN} cao={230} />
      <TuongRao x0={1402} x1={2020} y={TR_SAN} cao={230} />
      <Dat x={960} y={TR_SAN}><CongSat w={884} cao={340} mo={0.4} den /></Dat>
      <Dat x={960} y={TR_SAN - 392}><BangTen w={600} h={84} t="TRƯỜNG TIỂU HỌC" mau={M.xanh} co={38} /></Dat>
      <ViaHe y={TR_SAN} dai={70} />
      <MatDuong y={TR_SAN + 70} h={170} />
      <Mua seed="tr-mua" />
      <Suong y={TR_SAN - 100} h={340} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={518} y={TR_SAN - 442} r={340} mau="#ffe3a0" muc={0.6} seed="tr-1" />
      <QuangSang x={1402} y={TR_SAN - 442} r={340} mau="#ffe3a0" muc={0.6} seed="tr-2" />
    </g>
  ),
  Truoc: () => (
    <g>
      <CotDien x={50} y={1170} cao={980} />
    </g>
  ),
};

// ---------------------------------------------------------------- 5. mặt ngoài chung cư cũ
const CC_SAN = 850;
const ChungCuCu: BoiCanh = {
  ten: 'Mặt ngoài khu tập thể cũ năm tầng: ban công chuồng cọp, cửa sổ ố vàng, máy lạnh cũ, dây điện, lối cầu thang tối, xe đạp xe máy',
  trong: false, san: CC_SAN,
  diem: {giua: [960, 1030], cau_thang: [1020, 900], hang_xe: [260, 1000]},
  Sau: () => {
    const bay = Array.from({length: 7}, (_, i) => 60 + i * 320);
    const tang = [670, 490, 310, 130];
    return (
      <g>
        <Troi trang={[1750, 100]} />
        <Hcn x={-100} y={-60} w={2120} h={CC_SAN + 60} f="#b9b2a0" khongVien />
        {/* vết ố, vữa bong */}
        {bay.map((cx, i) => <K key={i} d={`M ${cx - 40} -60 q 14 200 -6 420 q 10 160 4 300 L ${cx + 4} 700 Q ${cx + 10} 400 ${cx + 8} -60 Z`} f={M.gachToi} o={0.1} khongVien />)}
        {[[320, 240, 200, 130], [1300, 520, 240, 110], [1700, 180, 180, 120]].map(([x, y, w, h], i) => <Hcn key={i} x={x} y={y} w={w} h={h} f={M.gach} o={0.14} khongVien />)}
        {/* sàn các tầng */}
        {tang.map((yb) => <Hcn key={yb} x={-100} y={yb - 16} w={2120} h={20} f={BE_TONG} />)}
        {tang.map((yb, r) => bay.map((cx, i) => (
          <g key={`${r}${i}`}>
            <OCuaSo x={cx - 150} y={yb - 150} w={76} h={100} sang={random(`cc-s-${r}-${i}`) < 0.28} song={1} kinh="#6a7a84" />
            <Dat x={cx + 60} y={yb - 16}><BanCongCop w={150 + (i % 2) * 30} h={124} seed={`cc-${r}-${i}`} sang={random(`cc-b-${r}-${i}`) < 0.2} /></Dat>
            {random(`cc-m-${r}-${i}`) < 0.4 ? <Dat x={cx - 112} y={yb - 156}><MayLanh /></Dat> : null}
          </g>
        )))}
        {/* tầng trệt: lối cầu thang tối, cửa hàng, xe */}
        <Hcn x={-100} y={680} w={2120} h={CC_SAN - 680} f="#a39d8d" khongVien />
        <Hcn x={-100} y={CC_SAN - 24} w={2120} h={24} f={BE_TONG_TOI} khongVien />
        {[380, 1020, 1660].map((cx) => (
          <g key={cx}>
            <Hcn x={cx - 90} y={720} w={180} h={CC_SAN - 24 - 720} f={M.toi} />
            <Hcn x={cx - 104} y={706} w={208} h={18} f={BE_TONG} />
            <Ke d={`M ${cx - 90} 790 H ${cx + 90} M ${cx - 90} 840 H ${cx + 90}`} w={2.5} o={0.2} />
          </g>
        ))}
        <Dat x={1020} y={700}><BangTen w={220} h={46} t="KHU TẬP THỂ" mau={M.xanh} co={22} /></Dat>
        {[700, 1340].map((cx) => <g key={cx}><Hcn x={cx - 90} y={730} w={180} h={96} f={M.kimToi} /><Ke d={`M ${cx - 80} 740 V 820 M ${cx - 60} 740 V 820 M ${cx - 40} 740 V 820 M ${cx - 20} 740 V 820 M ${cx} 740 V 820`} w={3} f={M.kim} o={0.8} /></g>)}
        <ViaHe y={CC_SAN} dai={110} />
        <MatDuong y={CC_SAN + 110} h={180} />
        <Dat x={300} y={CC_SAN + 50}><XeMay mau={M.kimToi} /></Dat>
        <Dat x={1500} y={CC_SAN + 56} s={0.95} lat><XeMay mau={M.xanh} /></Dat>
        <ChumDay x1={-100} y1={560} x2={2020} y2={500} n={4} sag={50} seed="cc-day" />
        <Mua seed="cc-mua" />
        <Suong y={CC_SAN - 150} h={380} />
      </g>
    );
  },
  Quang: () => (
    <g>
      <QuangSang x={1020} y={760} r={380} mau="#ffd88a" muc={0.45} seed="cc-1" />
      <QuangSang x={400} y={420} r={300} mau="#e9b866" muc={0.4} seed="cc-2" />
      <QuangSang x={1500} y={240} r={300} mau="#e9b866" muc={0.35} seed="cc-3" />
    </g>
  ),
  Truoc: () => (
    <g>
      <CotDien x={40} y={1160} cao={1000} />
    </g>
  ),
};

// ---------------------------------------------------------------- 6. công trường xây dựng
const CT_SAN = 860;
const CongTruongXayDung: BoiCanh = {
  ten: 'Công trường xây dựng: khung bê tông bốn tầng, giàn giáo, cần cẩu tháp, hàng rào tôn, cát gạch, đèn pha',
  trong: false, san: CT_SAN,
  diem: {giua: [960, 1030], cong_rao: [960, 950], chan_gian_giao: [1200, 960]},
  Sau: () => (
    <g>
      <Troi trang={[320, 130]} />
      <DayNhaXa y={700} cao={280} seed="ct-xa" />
      <Dat x={420} y={CT_SAN}><CanCauThap cao={820} tay={720} moc={300} /></Dat>
      <KhungBeTong x0={1050} x1={1800} y={CT_SAN} tang={4} cao1={150} seed="ct-k" />
      <GianGiao x0={1050} x1={1350} y={CT_SAN} tang={4} cao1={150} />
      <Dat x={1500} y={CT_SAN - 600 - 80}><BongTreo dai={30} /></Dat>
      <Hcn x={-100} y={CT_SAN - 6} w={2120} h={300} f={M.datNen} khongVien />
      <RaoTon x0={-100} x1={2020} y={CT_SAN + 60} h={150} />
      <Dat x={1480} y={CT_SAN - 40}><BangTen w={460} h={70} t="CÔNG TRƯỜNG - CẤM VÀO" mau={M.doToi} co={26} /></Dat>
      <Hcn x={-100} y={CT_SAN + 60} w={2120} h={280} f="#8f6f4c" khongVien />
      {Array.from({length: 12}, (_, i) => <Ke key={i} d={`M ${-60 + i * 180} ${CT_SAN + 100 + (i % 3) * 40} h 60`} o={0.25} />)}
      <Dat x={1300} y={CT_SAN + 200}><PalletGach hang={4} /></Dat>
      <Dat x={1760} y={CT_SAN + 230} s={1.2}><DongCat w={280} /></Dat>
      <Dat x={150} y={CT_SAN + 230}><ThungPhuy /></Dat>
      <Dat x={230} y={CT_SAN + 200}><ThungPhuy mau={M.do} /></Dat>
      <Mua seed="ct-mua" />
      <Suong y={CT_SAN - 80} h={320} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1850} y={CT_SAN - 450} r={520} mau="#fff2c4" muc={0.7} seed="ct-1" />
      <QuangSang x={1500} y={CT_SAN - 680} r={260} mau="#ffe3a0" muc={0.5} seed="ct-2" />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1850} y={CT_SAN + 160}><CotDenPha h={620} huong={-1} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 7. nhà máy bỏ hoang
const NM_SAN = 880;
const NhaMayBoHoang: BoiCanh = {
  ten: 'Nhà máy bỏ hoang: xưởng mái răng cưa, cửa kính vỡ, ống khói cao, bồn chứa gỉ, cửa cuốn kéo dở, cổng sắt hé, cỏ dại mọc um',
  trong: false, san: NM_SAN,
  diem: {giua: [960, 1030], cong: [960, 950], cua_cuon: [520, 900], bon_chua: [1860, 900]},
  Sau: () => (
    <g>
      <Troi trang={[1700, 120]} />
      <DayCayXa y={NM_SAN - 100} cao={200} seed="nm-cx" />
      <Dat x={1560} y={NM_SAN - 40}><OngKhoi cao={800} w={150} /></Dat>
      <Hcn x={1400} y={600} w={400} h={NM_SAN - 640} f={M.voiToi} />
      <Hcn x={1390} y={590} w={420} h={16} f={M.kimToi} />
      <Hcn x={280} y={480} w={1120} h={NM_SAN - 520} f="#8d8678" />
      <MaiRangCua x0={280} x1={1400} y={480} n={5} cao={120} />
      <CuaKinhVo x={330} y={540} n={6} hang={3} c={50} seed="nm-1" />
      <CuaKinhVo x={700} y={540} n={6} hang={3} c={50} seed="nm-2" />
      <CuaKinhVo x={1070} y={540} n={6} hang={3} c={50} seed="nm-3" />
      <K d="M 300 480 Q 330 560 304 700 L 340 700 Q 360 560 340 480 Z" f={M.gachToi} o={0.18} khongVien />
      <Dat x={520} y={NM_SAN - 40}><CuaCuonGi w={300} h={260} cuon={0.35} /></Dat>
      <Dat x={1180} y={NM_SAN - 40}><CuaCuonGi w={240} h={240} cuon={0.1} /></Dat>
      <Dat x={1920} y={NM_SAN - 30}><BonChua r={100} cao={320} /></Dat>
      <K d={`M 1800 700 H 1860 V ${NM_SAN - 360}`} f="none" net={14} />
      <K d={`M 1800 700 H 1860 V ${NM_SAN - 360}`} f="none" net={8} />
      <Hcn x={-100} y={NM_SAN - 40} w={2120} h={300} f={M.datNen} khongVien />
      <TuongRao x0={-100} x1={360} y={NM_SAN + 40} cao={120} />
      <TuongRao x0={1540} x1={2020} y={NM_SAN + 40} cao={120} />
      <Dat x={960} y={NM_SAN + 40}><CongSat w={700} cao={290} mo={0.75} mau="#6b4a3a" den={false} /></Dat>
      <Dat x={1660} y={NM_SAN + 30}><CayKho h={440} seed="nm-kho" w={32} /></Dat>
      <RaiCo x0={-100} x1={2020} y={NM_SAN + 50} n={46} h={80} seed="nm-co" dy={70} />
      <Mua seed="nm-mua" />
      <Suong y={NM_SAN - 150} h={360} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={800} y={620} r={400} mau="#9fc4d8" muc={0.18} seed="nm-1" />
    </g>
  ),
  Truoc: () => (
    <g>
      <RaiCo x0={-100} x1={2020} y={1150} n={26} h={120} seed="nm-co-t" dy={30} />
    </g>
  ),
};

// ---------------------------------------------------------------- 8. cây xăng đêm
const CX_SAN = 880;
const CayXang: BoiCanh = {
  ten: 'Cây xăng đêm: mái sảnh sáng đèn, trụ bơm, cột biển giá, cửa hàng tiện lợi kính sáng, nền bê tông vắng',
  trong: false, san: CX_SAN,
  diem: {giua: [960, 1030], tru_bom: [820, 960], cua_hang: [1660, 960]},
  Sau: () => (
    <g>
      <Troi trang={[1750, 120]} />
      <DayCayXa y={CX_SAN - 120} cao={220} seed="cx-cx" />
      {/* cửa hàng tiện lợi */}
      <Hcn x={1380} y={560} w={600} h={CX_SAN - 560} f={M.voi} />
      <Hcn x={1366} y={540} w={628} h={26} f={M.voiToi} />
      <Hcn x={1420} y={640} w={520} h={190} f="#fff2c4" sang net={4} />
      {[1550, 1680, 1810].map((cx) => <Ke key={cx} d={`M ${cx} 640 V 830`} w={4} f={M.kimToi} o={0.9} />)}
      <Dat x={1560} y={612}><BangTen w={300} h={54} t="TẠP HÓA 24H" mau={M.xanh} co={26} /></Dat>
      <Hcn x={1440} y={760} w={100} h={70} f={M.do} khongVien o={0.8} />
      <Hcn x={1830} y={740} w={80} h={90} f={M.tim} khongVien o={0.7} />
      {/* nền */}
      <Hcn x={-100} y={CX_SAN - 20} w={2120} h={300} f="#6e6c68" khongVien />
      <Hcn x={160} y={CX_SAN - 20} w={1600} h={290} f={BE_TONG} khongVien />
      <Hcn x={160} y={CX_SAN - 20} w={1600} h={14} f={M.vang} khongVien />
      {Array.from({length: 9}, (_, i) => <Ke key={i} d={`M ${160 + i * 200} ${CX_SAN - 6} L ${160 + i * 200 + (i - 4) * 40} 1140`} o={0.16} />)}
      {/* mái sảnh và cột */}
      {[300, 1760].map((cx) => <Hcn key={cx} x={cx - 24} y={330} w={48} h={CX_SAN - 330} f={BE_TONG} />)}
      <MaiCayXang x0={160} x1={1760} y={330} />
      {/* đảo bơm */}
      <Hcn x={240} y={CX_SAN - 40} w={1440} h={44} r={6} f={BE_TONG_TOI} />
      {[420, 820, 1220, 1540].map((cx, i) => <Dat key={cx} x={cx} y={CX_SAN - 36}><TruBom mau={i % 2 ? M.xanh : M.do} /></Dat>)}
      <Dat x={110} y={CX_SAN + 40}><CotBienXang cao={640} /></Dat>
      <Mua seed="cx-mua" />
      <Suong y={CX_SAN - 80} h={300} />
    </g>
  ),
  Quang: () => (
    <g>
      {[420, 960, 1500].map((cx, i) => <QuangSang key={cx} x={cx} y={400} r={440} mau="#eaf3cf" muc={0.65} seed={`cx-${i}`} />)}
      <QuangSang x={1680} y={740} r={420} mau="#fff2c4" muc={0.55} seed="cx-s" />
      <QuangSang x={110} y={240} r={220} mau="#ff8a7a" muc={0.45} seed="cx-b" />
    </g>
  ),
};

// ---------------------------------------------------------------- 9. gầm cầu
const GC_SAN = 900;
const GamCau: BoiCanh = {
  ten: 'Gầm cầu bê tông: mặt dưới cầu có dầm, hai trụ lớn, bờ kè và lan can, sông đen, bờ xa lấp lánh đèn, bóng đèn trần, lều tạm',
  trong: false, san: GC_SAN,
  diem: {giua: [960, 1030], bo_song: [960, 940], tru_trai: [420, 960], tru_phai: [1500, 960]},
  Sau: () => (
    <g>
      <Troi trang={[1100, 300]} />
      <DayNhaXa y={778} cao={170} seed="gc-xa" />
      <Nuoc y1={776} y2={GC_SAN - 30} seed="gc-n" f="#3d5866" vet={30} />
      {[[300, 800], [800, 840], [1400, 810], [1750, 850]].map(([x, y], i) => <Ke key={i} d={`M ${x} ${y} h 120`} w={5} f="#ffd98a" o={0.4} />)}
      {/* trụ xa giữa sông */}
      <Dat x={1000} y={800} s={0.5}><TruCau w={150} cao={1230} seed="gc-xa" /></Dat>
      {/* mặt dưới cầu, dầm */}
      <Hcn x={-100} y={-60} w={2120} h={250} f={BE_TONG_TOI} khongVien />
      <Hcn x={-100} y={190} w={2120} h={34} f={BE_TONG} />
      {Array.from({length: 17}, (_, i) => <Ke key={i} d={`M ${-60 + i * 130} -60 V 190`} o={0.2} />)}
      <Hcn x={-100} y={20} w={2120} h={16} f={BE_TONG} khongVien o={0.6} />
      <Mang d="M -100 190 H 2020 v 40 H -100 Z" o={0.15} />
      {/* bờ kè, lan can */}
      <Hcn x={-100} y={GC_SAN - 34} w={2120} h={300} f="#7a756a" khongVien />
      <Hcn x={-100} y={GC_SAN - 34} w={2120} h={16} f={BE_TONG_TOI} />
      <Hcn x={-100} y={GC_SAN - 96} w={2120} h={9} f={M.kimToi} />
      {Array.from({length: 18}, (_, i) => <Hcn key={i} x={-90 + i * 120} y={GC_SAN - 96} w={9} h={62} f={M.kimToi} khongVien />)}
      {/* trụ lớn hai bên */}
      <Dat x={330} y={GC_SAN + 40}><TruCau w={170} cao={GC_SAN + 40 - 190} seed="gc-1" /></Dat>
      <Dat x={1590} y={GC_SAN + 40}><TruCau w={170} cao={GC_SAN + 40 - 190} seed="gc-2" /></Dat>
      <g transform="rotate(-6 330 560)"><Chu x={330} y={560} co={46} t="ĐI ĐI" f={M.do} /></g>
      <Ke d="M 1560 520 q 20 -30 40 0 q 20 30 40 0 M 1550 600 l 90 -20" w={5} f={M.giay} o={0.5} />
      {/* lều tạm và đồ đạc */}
      <K d={`M 1370 ${GC_SAN + 40} L 1450 ${GC_SAN - 60} L 1570 ${GC_SAN - 20} L 1560 ${GC_SAN + 40} Z`} f={M.xanh} />
      <K d={`M 1450 ${GC_SAN - 60} L 1470 ${GC_SAN + 40} L 1420 ${GC_SAN + 40} Z`} f={M.toi} />
      <Dat x={700} y={GC_SAN + 80}><KetNhua n={3} w={110} /></Dat>
      <Dat x={1230} y={GC_SAN + 60}><ThungMung r={50} /></Dat>
      <Dat x={1000} y={190}><BongTreo dai={60} /></Dat>
      <Mua seed="gc-mua" />
      <Suong y={GC_SAN - 120} h={380} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1000} y={290} r={560} mau="#ffe3a0" muc={0.8} seed="gc-1" lua />
    </g>
  ),
};

// ---------------------------------------------------------------- 10. bến cảng
const BC_SAN = 860;
const BenCang: BoiCanh = {
  ten: 'Bến cảng đêm: cẩu giàn, hàng container xếp chồng, tàu hàng neo bến, cọc neo dây thừng, đèn pha cao, mặt nước đen',
  trong: false, san: BC_SAN,
  diem: {giua: [960, 1030], mep_ben: [960, 920], coc_neo: [1250, 960]},
  Sau: () => (
    <g>
      <Troi trang={[1100, 110]} />
      <DayNhaXa y={650} cao={150} seed="bc-xa" />
      <Nuoc y1={680} y2={BC_SAN} seed="bc-n" f="#34505e" vet={34} />
      <Dat x={1280} y={BC_SAN - 20}><TauHang w={1060} seed="bc-tau" /></Dat>
      <Hcn x={-100} y={BC_SAN - 6} w={2120} h={300} f="#6f6e6a" khongVien />
      <Hcn x={-100} y={BC_SAN - 6} w={2120} h={14} f={M.vang} khongVien o={0.9} />
      {Array.from({length: 14}, (_, i) => <Ke key={i} d={`M ${-100 + i * 180} ${BC_SAN + 10} l ${(i - 6) * 30} 300`} o={0.16} />)}
      <Dat x={330} y={BC_SAN + 40}><CauGian cao={600} w={340} vuon={440} /></Dat>
      {[[690, 0], [690, 1], [690, 2], [940, 0], [940, 1]].map(([cx, r], i) => (
        <Dat key={i} x={cx} y={BC_SAN + 40 - r * 101}><Container w={240} mau={[M.do, M.xanh, M.vang, M.tim, '#3f5a73'][(i * 2 + r) % 5]} /></Dat>
      ))}
      <Dat x={1250} y={BC_SAN + 100}><CocNeo /></Dat>
      <Dat x={1720} y={BC_SAN + 120}><CocNeo /></Dat>
      <Dat x={1860} y={BC_SAN + 40}><CotDenPha h={640} huong={-1} /></Dat>
      <Mua seed="bc-mua" />
      <Suong y={BC_SAN - 120} h={340} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={1860} y={BC_SAN - 620} r={640} mau="#fff2c4" muc={0.7} seed="bc-1" />
      <QuangSang x={1500} y={BC_SAN - 330} r={220} mau="#e9b866" muc={0.4} seed="bc-2" />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={2060} y={1170}><Container w={520} mau={M.xanh} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 11. chợ đêm
const CD_SAN = 850;
const ChoDem: BoiCanh = {
  ten: 'Chợ đêm: các sạp bạt dưới dây bóng đèn tròn, xe nước, bàn ghế nhựa, dãy nhà xa, thúng mủng, nền đường thấp',
  trong: false, san: CD_SAN,
  diem: {giua: [960, 1030], sap_trai: [300, 960], sap_phai: [1650, 960], ban_ghe: [1340, 990]},
  Sau: () => (
    <g>
      <Troi trang={[1700, 110]} />
      <DayNhaXa y={CD_SAN - 120} cao={360} seed="cd-xa" />
      <MatDuong y={CD_SAN} h={300} />
      {/* cột tre và dây bóng */}
      {[60, 960, 1860].map((cx) => <Hcn key={cx} x={cx - 8} y={100} w={16} h={CD_SAN - 60} f={M.tre} />)}
      <DayBong x1={60} y1={110} x2={960} y2={120} n={14} sag={60} />
      <DayBong x1={960} y1={120} x2={1860} y2={110} n={14} sag={60} />
      <DayBong x1={60} y1={260} x2={960} y2={270} n={12} sag={50} mau="#ff9a5a" />
      <DayBong x1={960} y1={270} x2={1860} y2={260} n={12} sag={50} mau="#ff9a5a" />
      {/* sạp xa */}
      {[560, 1260].map((cx, i) => <Dat key={cx} x={cx} y={CD_SAN + 10} s={0.62}><SapCho w={340} cao={330} bat={i ? BAT_XANH : BAT_DO} seed={`cd-f${i}`} hang="ket" /></Dat>)}
      {/* sạp gần */}
      <Dat x={250} y={CD_SAN + 80}><SapCho w={380} cao={340} bat={BAT_DO} seed="cd-1" /></Dat>
      <Dat x={960} y={CD_SAN + 90}><SapCho w={380} cao={340} bat="#d4a34a" seed="cd-2" hang="ket" /></Dat>
      <Dat x={1700} y={CD_SAN + 80}><SapCho w={380} cao={340} bat={BAT_XANH} seed="cd-3" /></Dat>
      <Dat x={1380} y={CD_SAN + 150} s={0.9}><XeNuoc /></Dat>
      <Dat x={1500} y={CD_SAN + 180}><BanNuoc /></Dat>
      <Dat x={1420} y={CD_SAN + 180}><GheNhua /></Dat>
      <Mua seed="cd-mua" />
      <Suong y={CD_SAN - 120} h={340} />
    </g>
  ),
  Quang: () => (
    <g>
      {[300, 960, 1620].map((cx, i) => <QuangSang key={cx} x={cx} y={200} r={560} mau="#ffcf7a" muc={0.7} seed={`cd-${i}`} />)}
      <QuangSang x={960} y={700} r={500} mau="#ffb066" muc={0.35} seed="cd-4" />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={40} y={1160}><ThungMung r={120} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 12. phố cổ đèn lồng
const PC_SAN = 870;
const PhoCoDenLong: BoiCanh = {
  ten: 'Phố cổ đèn lồng đêm: dãy nhà tường vàng mái ngói, cửa chớp gỗ, dây đèn lồng đỏ chằng ngang phố, đường lát đá',
  trong: false, san: PC_SAN,
  diem: {giua: [960, 1030], cua_hang: [1090, 940], ngang_pho: [700, 1000]},
  Sau: () => (
    <g>
      <Troi trang={[1000, 110]} />
      {[[230, 460, 640, 3, '#d9b45a'], [660, 420, 520, 2, '#cda24a'], [1090, 440, 600, 3, '#d4ad52'], [1520, 440, 540, 2, '#c99f48'], [1940, 420, 640, 3, '#d9b45a']].map(([cx, w, h, t, mau], i) => (
        <Dat key={i} x={cx as number} y={PC_SAN}><NhaPhoCo w={w as number} cao={h as number} tang={t as number} mau={mau as string} seed={`pc-${i}`} /></Dat>
      ))}
      <Hcn x={-100} y={PC_SAN} w={2120} h={300} f="#8f8374" khongVien />
      <Ke d={`M -100 ${PC_SAN} H 2020`} w={4} o={0.7} />
      {Array.from({length: 22}, (_, i) => <Ke key={i} d={`M ${-100 + (i % 11) * 200 + (Math.floor(i / 11) * 100)} ${PC_SAN + 40 + (i % 5) * 60} h 80`} o={0.2} />)}
      <DayDenLong x1={-100} y1={300} x2={960} y2={330} n={9} sag={70} r={28} />
      <DayDenLong x1={960} y1={330} x2={2020} y2={300} n={9} sag={70} r={28} />
      <DayDenLong x1={-100} y1={430} x2={960} y2={450} n={7} sag={50} r={24} />
      <DayDenLong x1={960} y1={450} x2={2020} y2={430} n={7} sag={50} r={24} />
      <Mua seed="pc-mua" />
      <Suong y={PC_SAN - 100} h={320} />
    </g>
  ),
  Quang: () => (
    <g>
      {[200, 700, 1200, 1700].map((cx, i) => <QuangSang key={cx} x={cx} y={450} r={420} mau="#ff9a5a" muc={0.55} seed={`pc-${i}`} />)}
      <QuangSang x={960} y={760} r={500} mau="#ffcf7a" muc={0.3} seed="pc-5" />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={90} y={-20} s={1.5}><DenLong r={46} bat /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 13. đường hầm đi bộ
const HAM_VP: [number, number] = [960, 550];
const HAM_GOC = {t: -610, d: 584, l: -1060, r: 1060};
const hamD = (d: number) => 1 / (1 + d);
const hamTr = (d: number): [number, number][] => { // bốn góc khung ở độ sâu d: trên-trái, trên-phải, dưới-phải, dưới-trái
  const s = hamD(d);
  return [[HAM_VP[0] + HAM_GOC.l * s, HAM_VP[1] + HAM_GOC.t * s], [HAM_VP[0] + HAM_GOC.r * s, HAM_VP[1] + HAM_GOC.t * s], [HAM_VP[0] + HAM_GOC.r * s, HAM_VP[1] + HAM_GOC.d * s], [HAM_VP[0] + HAM_GOC.l * s, HAM_VP[1] + HAM_GOC.d * s]];
};
const poly = (p: [number, number][]) => `M ${p.map(([x, y]) => `${x} ${y}`).join(' L ')} Z`;
const HAM_XA = 5.62;
const DuongHam: BoiCanh = {
  ten: 'Đường hầm đi bộ dưới đường: hai vách gạch men, trần thấp có đèn tuýp, sàn ẩm, đầu hầm xa tối hoặc sáng nhòe',
  trong: true, san: 640,
  diem: {giua: [960, 1030], xa: [960, 700], giua_ham: [960, 820]},
  Sau: () => {
    const g0 = hamTr(0), g1 = hamTr(HAM_XA);
    const ds = Array.from({length: 11}, (_, k) => k * 0.55);
    const den: [number, number][] = [[0.9, 1.4], [2.4, 2.9], [3.9, 4.4]];
    const m = useMau();
    const trai = poly([g0[0], g1[0], g1[3], g0[3]]), phai = poly([g0[1], g1[1], g1[2], g0[2]]);
    const tran = poly([g0[0], g0[1], g1[1], g1[0]]), san = poly([g0[3], g0[2], g1[2], g1[3]]);
    const xa = poly([g1[0], g1[1], g1[2], g1[3]]);
    const ngang = (f: number, mat: 0 | 1) => { // đường ngang trên vách ở độ cao f (0 trần, 1 sàn)
      const a = mat === 0 ? g0[0] : g0[1], b = mat === 0 ? g0[3] : g0[2], c = mat === 0 ? g1[0] : g1[1], d = mat === 0 ? g1[3] : g1[2];
      return `M ${a[0] + (b[0] - a[0]) * f} ${a[1] + (b[1] - a[1]) * f} L ${c[0] + (d[0] - c[0]) * f} ${c[1] + (d[1] - c[1]) * f}`;
    };
    return (
      <g>
        <K d={xa} f={m.dem ? '#1b2436' : '#e6efe2'} />
        <K d={trai} f="#a9b5ad" />
        <K d={phai} f="#9fada5" />
        <K d={tran} f="#8c928f" />
        <K d={san} f="#7a7468" />
        {/* mạch gạch men: đường đứng ở từng độ sâu, đường ngang trên vách */}
        {ds.map((d) => { const t = hamTr(d); return <g key={d}><Ke d={`M ${t[0][0]} ${t[0][1]} L ${t[3][0]} ${t[3][1]} M ${t[1][0]} ${t[1][1]} L ${t[2][0]} ${t[2][1]}`} o={0.25} /><Ke d={`M ${t[0][0]} ${t[0][1]} L ${t[1][0]} ${t[1][1]} M ${t[3][0]} ${t[3][1]} L ${t[2][0]} ${t[2][1]}`} o={0.18} /></g>; })}
        {[0.2, 0.4, 0.6, 0.8].map((f) => <g key={f}><Ke d={ngang(f, 0)} o={0.2} /><Ke d={ngang(f, 1)} o={0.2} /></g>)}
        <Mang d={ngang(0.78, 0) + ` L ${g1[3][0]} ${g1[3][1]} L ${g0[3][0]} ${g0[3][1]} Z`} o={0.1} />
        <Mang d={trai} o={0.08} />
        {/* bảng chỉ dẫn và ống trên trần */}
        <K d={ngang(0.08, 0)} f="none" net={7} />
        <K d={ngang(0.08, 1)} f="none" net={7} />
        {/* vệt ố, vũng nước trên sàn */}
        <Tron cx={900} cy={940} r={260} ry={34} f="#5d6b73" khongVien o={0.28} />
        <Tron cx={1060} cy={730} r={70} ry={9} f="#5d6b73" khongVien o={0.25} />
        {/* đèn tuýp trên trần */}
        {den.map(([a, b], i) => {
          const sa = hamD(a), sb = hamD(b), ya = HAM_VP[1] + HAM_GOC.t * sa, yb = HAM_VP[1] + HAM_GOC.t * sb, wa = 230 * sa, wb = 230 * sb;
          return <path key={i} d={`M ${HAM_VP[0] - wa} ${ya} L ${HAM_VP[0] + wa} ${ya} L ${HAM_VP[0] + wb} ${yb} L ${HAM_VP[0] - wb} ${yb} Z`} fill={m.sang('#f4f1d2')} stroke={m.vien} strokeWidth={2.5} />;
        })}
        {/* mép tường gần, vết nứt */}
        <Ke d="M 120 300 l 40 80 l -20 60 l 44 90" w={4} o={0.4} />
        <Ke d="M 1760 240 l -30 70 l 24 50" w={4} o={0.4} />
        <Mua seed="ham-mua" />
      </g>
    );
  },
  Quang: () => (
    <g>
      <QuangSang x={960} y={190} r={520} mau="#f4f1d2" muc={0.65} seed="ham-1" />
      <QuangSang x={960} y={380} r={300} mau="#f4f1d2" muc={0.5} seed="ham-2" />
      <QuangSang x={960} y={470} r={170} mau="#e9efd8" muc={0.4} seed="ham-3" />
      <QuangSang x={960} y={550} r={200} mau="#cfe0e8" muc={0.35} seed="ham-4" />
    </g>
  ),
};

// ---------------------------------------------------------------- 14. sân thượng
const ST_SAN = 850;
const SanThuong: BoiCanh = {
  ten: 'Sân thượng nhà cao tầng: bồn nước inox, dây phơi, nhà cầu thang, ăng ten, tường chắn mái, thành phố xa lấp lánh',
  trong: false, san: ST_SAN,
  diem: {giua: [960, 1030], ben_bon: [320, 960], cau_thang: [1640, 900], tuong_chan: [1000, 880]},
  Sau: () => (
    <g>
      <Troi trang={[1750, 120]} />
      <DayNhaXa y={730} cao={420} seed="st-1" />
      <DayNhaXa y={790} cao={230} seed="st-2" x0={-200} />
      {/* tường chắn mái */}
      <Hcn x={-100} y={760} w={2120} h={110} f={BE_TONG} />
      <Hcn x={-100} y={752} w={2120} h={16} f={BE_TONG_TOI} />
      {Array.from({length: 14}, (_, i) => <Ke key={i} d={`M ${-100 + i * 160} 768 v 100`} o={0.18} />)}
      <Hcn x={-100} y={ST_SAN + 16} w={2120} h={300} f="#8a877e" khongVien />
      {Array.from({length: 12}, (_, i) => <Ke key={i} d={`M ${-100 + i * 190} ${ST_SAN + 20} L ${-100 + i * 190 + (i - 5.5) * 36} 1140`} o={0.16} />)}
      <Tron cx={700} cy={1000} r={200} ry={22} f="#5d6b73" khongVien o={0.25} />
      <Dat x={1200} y={756}><AngTen cao={300} /></Dat>
      <Dat x={270} y={ST_SAN + 20}><BonNuoc r={130} cao={330} chan={150} /></Dat>
      <Dat x={1660} y={ST_SAN + 20}><NhaCauThang w={360} cao={330} /></Dat>
      <Hcn x={554} y={ST_SAN - 400} w={12} h={420} f={M.kimToi} net={2.5} />
      <Hcn x={1374} y={ST_SAN - 400} w={12} h={420} f={M.kimToi} net={2.5} />
      <DayPhoi x1={560} y1={ST_SAN - 390} x2={1380} y2={ST_SAN - 380} n={7} seed="st-ph" />
      {[[1080, 1], [1180, 0.8], [880, 0.7]].map(([cx, k], i) => <g key={i}><Hcn x={(cx as number) - 22 * (k as number)} y={ST_SAN + 30 - 30 * (k as number)} w={44 * (k as number)} h={30 * (k as number)} f={M.ngoi} net={2} /><Tron cx={cx as number} cy={ST_SAN + 6 - 34 * (k as number)} r={30 * (k as number)} ry={24 * (k as number)} f={M.cayToi} /></g>)}
      <Mua seed="st-mua" />
      <Suong y={ST_SAN - 120} h={320} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={400} y={690} r={520} mau="#ffcf7a" muc={0.35} seed="st-1" />
      <QuangSang x={1250} y={640} r={460} mau="#ff9a7a" muc={0.3} seed="st-2" />
      <QuangSang x={1600} y={560} r={260} mau="#ffd88a" muc={0.35} seed="st-3" />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={30} y={1160}><ThungMung r={110} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 15. nhà tang lễ thành phố
const TL_SAN = 800;
const NhaTangLe: BoiCanh = {
  ten: 'Nhà tang lễ thành phố: sảnh rộng tường nhạt, rèm trắng dải băng đen, bàn thờ ảnh nến, linh cữu, vòng hoa, hàng ghế, đèn tuýp trần',
  trong: true, san: TL_SAN,
  diem: {giua: [960, 1030], ban_tho: [960, 880], linh_cuu: [1500, 900], hang_ghe: [200, 980]},
  Sau: () => (
    <g>
      <TuongTrong y1={TL_SAN} mau="#d9d4c4" mauToi="#bdb7a4" seed="tl" />
      <Hcn x={-100} y={-60} w={2120} h={110} f="#bfb8a6" />
      <Hcn x={-100} y={44} w={2120} h={10} f={M.voiToi} khongVien />
      <San y={TL_SAN} kieu="gach" mau="#9a958a" />
      {/* rèm trắng sau bàn thờ, dải băng đen */}
      <Hcn x={480} y={120} w={960} h={TL_SAN - 120} f="#ebe7da" />
      {Array.from({length: 13}, (_, i) => <Ke key={i} d={`M ${480 + 40 + i * 70} 140 V ${TL_SAN - 6}`} w={3} o={0.2} />)}
      <Hcn x={480} y={120} w={960} h={34} f={M.toi} />
      <K d="M 480 154 L 480 330 L 560 154 Z" f={M.toi} />
      <K d="M 1440 154 L 1440 330 L 1360 154 Z" f={M.toi} />
      <Hcn x={470} y={110} w={980} h={14} f={M.kimToi} />
      <Dat x={960} y={TL_SAN + 70} s={1.45}><BanTho w={340} /></Dat>
      {/* vòng hoa hai bên */}
      <Dat x={250} y={TL_SAN + 100} s={1}><VongHoa seed="tl-1" /></Dat>
      <Dat x={420} y={TL_SAN + 80} s={0.9}><VongHoa seed="tl-2" mau="#f1e0a8" /></Dat>
      <Dat x={1500} y={TL_SAN + 70} s={0.85}><LinhCuu /></Dat>
      <Dat x={1790} y={TL_SAN + 100} s={1}><VongHoa seed="tl-3" /></Dat>
      <Dat x={1280} y={TL_SAN + 70} s={0.85}><VongHoa seed="tl-4" mau="#f1e0a8" /></Dat>
      <Dat x={120} y={TL_SAN + 200}><HangGhe n={4} gian={86} /></Dat>
      {/* đèn tuýp trần */}
      {[360, 960, 1560].map((cx) => <Hcn key={cx} x={cx - 130} y={54} w={260} h={14} f="#fff2c4" sang net={2.5} />)}
      {[560, 1360].map((cx) => <g key={cx}><Dat x={cx} y={54}><BongTreo dai={60} /></Dat></g>)}
    </g>
  ),
  Quang: () => (
    <g>
      {[360, 960, 1560].map((cx, i) => <QuangSang key={cx} x={cx} y={100} r={620} mau="#fff0d0" muc={0.55} seed={`tl-${i}`} />)}
      <QuangSang x={910} y={500} r={260} mau="#ffcf7a" muc={0.7} seed="tl-n" lua />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1900} y={1170} s={1.2}><VongHoa seed="tl-5" /></Dat>
    </g>
  ),
};

export const BO_PHO_2: Record<string, BoiCanh> = {
  'nha-tho-cong-giao': NhaThoCongGiao,
  'ga-tau': GaTau,
  'cong-benh-vien': CongBenhVien,
  'cong-truong': CongTruong,
  'chung-cu-cu': ChungCuCu,
  'cong-truong-xay-dung': CongTruongXayDung,
  'nha-may-bo-hoang': NhaMayBoHoang,
  'cay-xang': CayXang,
  'gam-cau': GamCau,
  'ben-cang': BenCang,
  'cho-dem': ChoDem,
  'pho-co-den-long': PhoCoDenLong,
  'duong-ham': DuongHam,
  'san-thuong': SanThuong,
  'nha-tang-le': NhaTangLe,
};
