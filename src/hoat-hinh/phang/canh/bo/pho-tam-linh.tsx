// Nhóm bối cảnh phố, chợ, chùa, tang lễ, tiệc. Mỗi mục: mã (kebab-case, không tiền tố nen-) -> BoiCanh. Xem tiem-hang-ma trong ../ds-canh.tsx làm mẫu.
import type {BoiCanh} from '../kieu';
import {M} from '../mau';
import {Dat, Hcn, K, Ke, Tron} from '../khoi/ve';
import {DayNhaXa, Mua, Suong, Troi} from '../khoi/ngoai';
import {QuangSang, BongTreo} from '../khoi/den';
import {San} from '../khoi/nha';
import {
  BAT_DO, BAT_NAU, BAT_XANH, BE_TONG, BE_TONG_TOI, BanNuoc, CayPho, ChumDay, CongCho, CotDien, DauDay, DauDenDuong, Day, DayNhaOng, DenDuong,
  CuaSat, DayLop, DayPhoi, CotCo, MaiBen, XeKhach, GheNhua, HangXe, KetNhua, MatDuong, ODuCho, SapCho, ThungMung, ViaHe, XeMay, XeNuoc, TON_NAU, TON_XANH, HemSau, matHem,
} from '../khoi/pho';
import {
  BAT_HONG, BAT_TRANG, BanTho, BanTiec, CayDai, ChuHy, CoPhuon, CongHoa, DayDenLong, HangGhe, LinhCuu, LuHuong,
  MaiNgoi, NhaChua, RapBat, TamQuan, ThapChua, TuongRao, VongHoa,
} from '../khoi/le';

// ---------------------------------------------------------------- 1. phố nhà ống
const PHO_SAN = 840;
const PhoTran: BoiCanh = {
  ten: 'Phố nhà ống: dãy mặt tiền cửa cuốn, mái tôn hiên, cột điện dây chằng chịt, đèn đường, vỉa hè và mặt đường',
  trong: false, san: PHO_SAN,
  diem: {giua: [960, 1030], trai: [520, 1030], phai: [1400, 1030], via_he: [1100, 930]},
  Sau: () => (
    <g>
      <Troi trang={[1500, 150]} />
      <DayNhaXa y={PHO_SAN - 200} cao={360} seed="pho-xa" />
      <DayNhaOng x0={-120} y={PHO_SAN} seed="pho" ds={[
        {w: 330, h: 600, tang: 3, bien: 'TẠP HÓA', cuon: 0.5, mauBien: M.do, sang: true},
        {w: 300, h: 500, tang: 2, cua: 'kin', hien: TON_NAU},
        {w: 360, h: 680, tang: 4, bien: 'ĐIỆN MÁY', cuon: 0.35, mauBien: M.xanh, sang: true},
        {w: 290, h: 470, tang: 2, cuon: 0.6, hien: TON_NAU},
        {w: 330, h: 560, tang: 3, bien: 'CẦM ĐỒ', cuon: 0.2, mauBien: M.tim},
        {w: 300, h: 640, tang: 3, cua: 'mo', mai: 'doc'},
        {w: 340, h: 520, tang: 3, bien: 'SỬA XE', cuon: 0.45, mauBien: M.doToi, sang: true},
        {w: 300, h: 460, tang: 2, cuon: 0.7},
      ]} />
      <ViaHe y={PHO_SAN} dai={110} />
      <MatDuong y={PHO_SAN + 110} h={330} />
      {/* đèn đường và cột điện phía sau người */}
      <DenDuong x={560} y={PHO_SAN + 90} cao={470} huong={1} />
      <DenDuong x={1470} y={PHO_SAN + 90} cao={470} huong={-1} />
      <CotDien x={300} y={PHO_SAN + 90} cao={620} />
      <CotDien x={1670} y={PHO_SAN + 90} cao={620} />
      {/* dây điện chằng chịt */}
      {(() => {
        const a = DauDay(300, PHO_SAN + 90, 620), b = DauDay(1670, PHO_SAN + 90, 620);
        return (
          <g>
            {a.map(([ax, ay], i) => <Day key={i} x1={ax} y1={ay} x2={b[i][0]} y2={b[i][1]} sag={60 + i * 8} />)}
            <ChumDay x1={-100} y1={a[0][1] + 20} x2={a[0][0]} y2={a[0][1]} n={6} sag={40} seed="pho-t" />
            <ChumDay x1={b[3][0]} y1={b[3][1]} x2={2020} y2={b[3][1] + 20} n={6} sag={40} seed="pho-p" />
            <ChumDay x1={a[1][0]} y1={a[1][1]} x2={1000} y2={a[1][1] - 60} n={4} sag={30} seed="pho-g" />
          </g>
        );
      })()}
      <HangXe x={1120} y={PHO_SAN + 96} n={2} gian={150} seed="pho-xe" />
      <Mua seed="pho-mua" />
      <Suong y={PHO_SAN - 120} h={360} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={DauDenDuong(560, PHO_SAN + 90, 470, 1)[0]} y={DauDenDuong(560, PHO_SAN + 90, 470, 1)[1]} r={340} seed="pho-d1" lua />
      <QuangSang x={DauDenDuong(1470, PHO_SAN + 90, 470, -1)[0]} y={DauDenDuong(1470, PHO_SAN + 90, 470, -1)[1]} r={340} seed="pho-d2" lua />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={40} y={1134}><CotDien x={0} y={0} cao={1100} hop={false} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 2. sân tiệc cưới
const TIEC_SAN = 800;
const SanTiec: BoiCanh = {
  ten: 'Sân tiệc cưới quê dưới rạp bạt: dây đèn lồng, bàn tiệc phủ khăn đỏ, cổng hoa chữ Hỷ, nhà chính phía sau',
  trong: false, san: TIEC_SAN,
  diem: {giua: [960, 1030], cong: [960, 900], ban_trai: [480, 1000], ban_phai: [1440, 1000]},
  Sau: () => (
    <g>
      <Troi trang={[260, 150]} />
      {/* nhà chính phía sau */}
      <Hcn x={300} y={400} w={1320} h={TIEC_SAN - 400} f={M.gach} />
      {Array.from({length: 8}, (_, j) => <Ke key={j} d={`M 300 ${430 + j * 46} h 1320`} f={M.vua} w={2.5} o={0.5} />)}
      <MaiNgoi x0={300} x1={1620} y={400} cao={190} hang={5} />
      {[420, 640, 960, 1280, 1500].map((cx, i) => <Hcn key={i} x={cx - 24} y={400} w={48} h={TIEC_SAN - 400} f={M.go} />)}
      <Hcn x={760} y={520} w={400} h={TIEC_SAN - 520} f={M.toi} />
      {[780, 940, 1100].map((cx) => <Hcn key={cx} x={cx} y={540} w={64} h={TIEC_SAN - 560} f={M.goToi} o={0.6} khongVien />)}
      <Dat x={960} y={500}><ChuHy kich={110} /></Dat>
      <San y={TIEC_SAN} kieu="gach" />
      {/* bàn tiệc hàng sau */}
      <Dat x={420} y={TIEC_SAN + 130} s={0.95}><BanTiec w={380} seed="t1" /></Dat>
      <Dat x={1500} y={TIEC_SAN + 130} s={0.95}><BanTiec w={380} seed="t2" /></Dat>
      <Dat x={830} y={TIEC_SAN + 70} s={0.7}><BanTiec w={340} seed="t3" khan={M.do} /></Dat>
      <Dat x={1090} y={TIEC_SAN + 70} s={0.7}><BanTiec w={340} seed="t4" khan={M.do} /></Dat>
      <Dat x={960} y={TIEC_SAN + 70} s={0.7}><CongHoa w={420} cao={560} seed="tc" /></Dat>
      {/* rạp bạt */}
      <RapBat x0={110} x1={1810} y={1010} cao={880} bat={BAT_HONG} diem={BAT_TRANG} />
      <DayDenLong x1={150} y1={160} x2={960} y2={140} n={8} sag={70} r={32} />
      <DayDenLong x1={960} y1={140} x2={1770} y2={160} n={8} sag={70} r={32} />
      <DayDenLong x1={150} y1={230} x2={1770} y2={230} n={14} sag={50} r={26} />
      <Suong y={TIEC_SAN - 80} h={300} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={480} y={300} r={560} mau="#ff9a68" muc={0.8} seed="tiec-1" />
      <QuangSang x={1440} y={300} r={560} mau="#ff9a68" muc={0.8} seed="tiec-2" />
      <QuangSang x={960} y={260} r={520} mau="#ffb08a" muc={0.7} seed="tiec-3" />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={-10} y={1134}><HangGhe n={2} gian={90} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 3. chợ quê
const CHO_SAN = 820;
const Cho: BoiCanh = {
  ten: 'Chợ quê: sạp bạt tre, ô dù, thúng mủng, cổng chợ phía xa, nền đất lác đác lá rau',
  trong: false, san: CHO_SAN,
  diem: {giua: [960, 1030], trai: [560, 1030], phai: [1380, 1030]},
  Sau: () => (
    <g>
      <Troi trang={[1620, 130]} />
      {Array.from({length: 12}, (_, i) => <Tron key={i} cx={i * 190} cy={CHO_SAN - 70 - (i % 3) * 22} r={120} ry={86} f={i % 2 ? M.cayToi : M.cay} />)}
      {[160, 540, 900, 1300, 1700].map((cx, i) => <g key={i}><Hcn x={cx - 90} y={CHO_SAN - 130 + (i % 2) * 20} w={180} h={130 - (i % 2) * 20} f={M.voi} /><K d={`M ${cx - 110} ${CHO_SAN - 130 + (i % 2) * 20} L ${cx - 50} ${CHO_SAN - 190} H ${cx + 50} L ${cx + 110} ${CHO_SAN - 130 + (i % 2) * 20} Z`} f={M.ngoi} /></g>)}
      <San y={CHO_SAN} kieu="dat" />
      <Dat x={960} y={CHO_SAN + 10} s={0.9}><CongCho /></Dat>
      {/* sạp xa */}
      <Dat x={700} y={CHO_SAN + 40} s={0.62}><SapCho w={340} bat={BAT_NAU} hang="trong" seed="cs1" /></Dat>
      <Dat x={1230} y={CHO_SAN + 40} s={0.62}><SapCho w={340} bat={BAT_XANH} hang="ket" seed="cs2" /></Dat>
      <Dat x={1760} y={CHO_SAN + 20} s={0.7}><ODuCho r={150} cao={300} mau={BAT_DO} /></Dat>
      <Dat x={130} y={CHO_SAN + 20} s={0.7}><ODuCho r={150} cao={300} mau={BAT_XANH} /></Dat>
      {/* sạp gần, hai bên */}
      <Dat x={330} y={CHO_SAN + 170} s={1.5}><SapCho w={420} cao={400} bat={BAT_XANH} hang="thung" seed="cs3" /></Dat>
      <Dat x={1620} y={CHO_SAN + 170} s={1.5}><SapCho w={420} cao={400} bat={BAT_NAU} hang="ket" seed="cs4" /></Dat>
      <Dat x={1020} y={CHO_SAN + 70} s={0.9}><ThungMung r={70} /></Dat>
      <Dat x={640} y={CHO_SAN + 90} s={0.8}><KetNhua n={2} /></Dat>
      {/* lá rau rụng */}
      {Array.from({length: 12}, (_, i) => <Tron key={i} cx={200 + i * 150} cy={900 + (i * 37) % 200} r={14} ry={7} f={M.la} khongVien o={0.7} />)}
      <Mua seed="cho-mua" />
      <Suong y={CHO_SAN - 60} h={360} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={330} y={420} r={500} mau="#ffcf7a" muc={0.5} seed="cho-1" lua />
      <QuangSang x={1620} y={420} r={500} mau="#ffcf7a" muc={0.5} seed="cho-2" lua />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={90} y={1140} s={1.35}><KetNhua n={3} w={120} /></Dat>
      <Dat x={1850} y={1140} s={1.4}><ThungMung r={90} /></Dat>
      <Dat x={1760} y={1090} s={1.2}><ThungMung r={90} mau={M.treToi} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 4. sân chùa
const CHUA_SAN = 850;
const Chua: BoiCanh = {
  ten: 'Sân chùa: tam quan, chính điện nhỏ treo đèn lồng, tháp đá, lư hương lớn khói bay, cây đại hai bên',
  trong: false, san: CHUA_SAN,
  diem: {giua: [960, 1030], thap: [1560, 1030], bac: [1000, 930], tam_quan: [380, 1000]},
  Sau: () => (
    <g>
      <Troi trang={[1480, 160]} />
      <San y={CHUA_SAN} kieu="dat" mau="#8e8068" />
      {/* nhà chính phía sau */}
      {Array.from({length: 9}, (_, i) => <Tron key={i} cx={60 + i * 240} cy={CHUA_SAN - 250 - (i % 3) * 30} r={150} ry={120} f={i % 2 ? M.cayToi : M.cay} />)}
      <TuongRao x0={-100} x1={2020} y={CHUA_SAN} cao={170} />
      <Dat x={250} y={CHUA_SAN + 8} s={1.1}><TamQuan /></Dat>
      <Dat x={1030} y={CHUA_SAN + 4} s={1.25}><NhaChua /></Dat>
      <Dat x={1640} y={CHUA_SAN + 140} s={1.25}><ThapChua tang={4} /></Dat>
      <Dat x={1400} y={CHUA_SAN + 110} s={1.2}><LuHuong /></Dat>
      <Dat x={90} y={CHUA_SAN + 150}><CayDai cao={520} seed="cd1" /></Dat>
      <Dat x={1850} y={CHUA_SAN + 150} s={1.05}><CayDai cao={500} seed="cd2" /></Dat>
      <Mua seed="chua-mua" />
      <Suong y={CHUA_SAN - 100} h={340} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={843} y={513} r={380} mau="#ff9a68" muc={0.9} seed="chua-1" lua />
      <QuangSang x={1217} y={513} r={380} mau="#ff9a68" muc={0.9} seed="chua-2" lua />
      <QuangSang x={149} y={627} r={300} mau="#ff9a68" muc={0.7} seed="chua-3" lua />
      <QuangSang x={351} y={627} r={300} mau="#ff9a68" muc={0.7} seed="chua-4" lua />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={-40} y={1170}><CayDai cao={640} seed="cd3" hoa={false} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 5. đám tang quê
const TANG_SAN = 840;
const DamTang: BoiCanh = {
  ten: 'Đám tang quê dưới rạp bạt trắng: linh cữu, bàn thờ ảnh nến, vòng hoa, cờ phướn, ghế nhựa, nhà gỗ phía sau',
  trong: false, san: TANG_SAN,
  diem: {giua: [960, 1030], linh_cuu: [1400, 1000], ban_tho: [420, 1000], ghe: [800, 1000]},
  Sau: () => (
    <g>
      <Troi trang={[1700, 140]} />
      {/* nhà gỗ ba gian phía sau */}
      <Hcn x={380} y={360} w={1160} h={TANG_SAN - 360} f={M.goToi} />
      {Array.from({length: 7}, (_, i) => <Hcn key={i} x={380 + i * 193 - 22} y={360} w={44} h={TANG_SAN - 360} f={M.go} />)}
      <Hcn x={760} y={500} w={400} h={TANG_SAN - 500} f={M.toi} />
      {[430, 1250].map((cx) => <Hcn key={cx} x={cx} y={520} w={130} h={200} f={M.toi} />)}
      <MaiNgoi x0={380} x1={1540} y={360} cao={170} hang={5} />
      <Hcn x={330} y={TANG_SAN - 40} w={1260} h={40} f={M.sanToi} />
      <San y={TANG_SAN} kieu="dat" />
      {/* rạp trắng */}
      <RapBat x0={150} x1={1770} y={1000} cao={820} bat={BAT_TRANG} />
      <BongTreo dai={30} />
      {[480, 960, 1440].map((cx, i) => <g key={i}><Dat x={cx} y={290}><BongTreo dai={50} /></Dat></g>)}
      {/* linh cữu và bàn thờ */}
      <Dat x={1400} y={TANG_SAN + 90} s={0.9}><LinhCuu /></Dat>
      <Dat x={400} y={TANG_SAN + 90} s={1}><BanTho /></Dat>
      <Dat x={190} y={TANG_SAN + 150} s={0.85}><VongHoa seed="v1" /></Dat>
      <Dat x={1760} y={TANG_SAN + 150} s={0.85}><VongHoa seed="v2" mau="#f1e0a8" /></Dat>
      <Dat x={1700} y={TANG_SAN + 70} s={0.65}><VongHoa seed="v3" /></Dat>
      <Dat x={730} y={TANG_SAN + 60} s={0.75}><HangGhe n={4} gian={80} /></Dat>
      <Mua seed="tang-mua" />
      <Suong y={TANG_SAN - 80} h={320} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={480} y={380} r={380} mau="#ffd88a" muc={0.75} seed="tang-1" />
      <QuangSang x={960} y={380} r={380} mau="#ffd88a" muc={0.75} seed="tang-2" />
      <QuangSang x={1440} y={380} r={380} mau="#ffd88a" muc={0.75} seed="tang-3" />
      <QuangSang x={305} y={TANG_SAN - 180} r={220} mau="#ffb060" lua seed="tang-n1" />
      <QuangSang x={276} y={TANG_SAN - 160} r={200} mau="#ffb060" lua seed="tang-n2" />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={90} y={1134} s={1.2}><CoPhuon cao={760} dai={360} /></Dat>
      <Dat x={1850} y={1134} s={1.2}><CoPhuon cao={760} dai={360} mau="#d8cf9a" /></Dat>
    </g>
  ),
};


// ---------------------------------------------------------------- 6. ngõ hẻm phố cổ
// Ngõ sâu nhìn thẳng: hai tường cao chạy về điểm tụ, khoảng trời hẹp trên đầu, cửa gỗ cuối ngõ (khối HemSau trong ../khoi/pho).
const NGO_SAN = 850;
const NgoHem: BoiCanh = {
  ten: 'Ngõ hẻm sâu phố cổ: hai tường cao tiến về điểm tụ, trời hẹp phía trên, dây điện, rêu nhiều lớp, cửa gỗ cuối ngõ, đèn tường',
  trong: false, san: NGO_SAN,
  diem: {giua: [960, 1030], cuoi_ngo: [960, 900], trai: [560, 1030], phai: [1380, 1030]},
  Sau: () => {
    const [lx, ly] = matHem(1, 0.3, 0.31), [dx, dy] = matHem(1, 0.3, 0.2);
    return (
      <g>
        <HemSau seed="ngo" />
        {/* cửa gỗ cuối ngõ */}
        <Hcn x={880} y={470} w={160} h={177} f={M.goToi} />
        <Hcn x={890} y={480} w={66} h={167} f={M.go} khongVien />
        <Hcn x={964} y={480} w={66} h={167} f={M.go} khongVien />
        <Hcn x={872} y={460} w={176} h={14} f={M.ngoi} />
        <Tron cx={948} cy={570} r={4} f={M.vang} net={1.5} />
        <Tron cx={972} cy={570} r={4} f={M.vang} net={1.5} />
        {/* đèn tường bên phải */}
        <Hcn x={lx - 5} y={ly - 18} w={10} h={26} f={M.kimToi} net={2} />
        <K d={`M ${lx - 22} ${ly + 8} L ${lx - 12} ${ly - 8} L ${lx + 12} ${ly - 8} L ${lx + 22} ${ly + 8} Z`} f={M.xanh} net={2} />
        <ellipse cx={lx} cy={ly + 12} rx={11} ry={6} fill="#ffcf7a" />
        <Hcn x={dx - 4} y={dy} w={8} h={14} f={M.kimToi} khongVien />
        <Dat x={250} y={1070} s={1.15}><XeMay mau={M.kimToi} /></Dat>
        <Dat x={1560} y={1080} s={0.9} lat><KetNhua n={3} w={120} /></Dat>
        <Mua seed="ngo-mua" />
        <Suong y={NGO_SAN - 200} h={420} />
      </g>
    );
  },
  Quang: () => {
    const [lx, ly] = matHem(1, 0.3, 0.31);
    return (
      <g>
        <QuangSang x={lx - 20} y={ly + 20} r={360} mau="#ffcf7a" muc={0.85} seed="ngo-1" lua />
        <QuangSang x={960} y={560} r={260} mau="#bcd0e6" muc={0.35} seed="ngo-2" />
      </g>
    );
  },
  Truoc: () => (
    <g>
      <Dat x={20} y={1150} s={1.5}><KetNhua n={3} w={120} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 7. quán nước vỉa hè
const QN_SAN = 840;
const QuanNuoc: BoiCanh = {
  ten: 'Quán nước chè vỉa hè dưới gốc cây: ghế nhựa, bàn thấp, xe nước, ô che, dãy nhà ống phía sau',
  trong: false, san: QN_SAN,
  diem: {giua: [960, 1030], ban_trai: [420, 960], ban_phai: [1380, 960], gioi_cay: [1560, 1010]},
  Sau: () => (
    <g>
      <Troi trang={[330, 120]} />
      <DayNhaOng x0={-100} y={QN_SAN} seed="qn" ds={[
        {w: 380, h: 520, tang: 3, bien: 'GIẶT LÀ', mauBien: M.xanh, cuon: 0.6},
        {w: 330, h: 440, tang: 2, cua: 'kin', hien: TON_NAU},
        {w: 360, h: 560, tang: 3, cua: 'mo', bien: 'QUÁN CƠM', mauBien: M.doToi},
        {w: 330, h: 470, tang: 2, cuon: 0.3},
        {w: 360, h: 600, tang: 3, bien: 'NHÀ THUỐC', mauBien: M.xanh, sang: true, cuon: 0.5},
        {w: 330, h: 450, tang: 2, cuon: 0.7},
      ]} />
      <ViaHe y={QN_SAN} dai={130} />
      <MatDuong y={QN_SAN + 130} h={300} />
      <CotDien x={760} y={QN_SAN + 100} cao={640} />
      <ChumDay x1={-100} y1={300} x2={760} y2={QN_SAN + 100 - 640 + 20} n={6} sag={50} seed="qn-1" />
      <ChumDay x1={760} y1={QN_SAN + 100 - 640 + 20} x2={2020} y2={250} n={7} sag={60} seed="qn-2" />
      <Dat x={1560} y={QN_SAN + 110} s={1.2}><CayPho cao={420} r={210} seed="qn" /></Dat>
      {/* quán: bàn ghế */}
      <Dat x={1300} y={QN_SAN + 110}><BanNuoc /></Dat>
      <Dat x={1210} y={QN_SAN + 112} s={1}><GheNhua mau="#2f6a74" /></Dat>
      <Dat x={1400} y={QN_SAN + 112} s={1}><GheNhua mau="#b3383c" lat /></Dat>
      <Dat x={360} y={QN_SAN + 110}><BanNuoc /></Dat>
      <Dat x={270} y={QN_SAN + 112}><GheNhua mau="#b3383c" /></Dat>
      <Dat x={470} y={QN_SAN + 112}><GheNhua mau="#2f6a74" lat /></Dat>
      <Dat x={150} y={QN_SAN + 120}><XeNuoc /></Dat>
      <Dat x={1760} y={QN_SAN + 112} s={0.9}><XeMay mau={M.kimToi} lat /></Dat>
      <DenDuong x={1050} y={QN_SAN + 100} cao={460} huong={-1} />
      <Mua seed="qn-mua" />
      <Suong y={QN_SAN - 100} h={340} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={DauDenDuong(1050, QN_SAN + 100, 460, -1)[0]} y={DauDenDuong(1050, QN_SAN + 100, 460, -1)[1]} r={380} seed="qn-d" lua />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={-20} y={1130} s={1.6}><GheNhua mau="#b3383c" /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 8. hành lang chung cư cũ
const CC_SAN = 840;
const HanhLangChungCu: BoiCanh = {
  ten: 'Hành lang chung cư cũ: dãy cửa sắt, tường ố, dây phơi quần áo, ống nước, bóng đèn trần, lan can',
  trong: true, san: CC_SAN,
  diem: {giua: [960, 1030], cua1: [300, 1030], cua2: [960, 1030], cua3: [1620, 1030]},
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={CC_SAN + 60} f={M.voi} khongVien />
      <Hcn x={-100} y={CC_SAN - 140} w={2120} h={140} f={M.voiToi} khongVien />
      <Ke d={`M -100 ${CC_SAN - 140} H 2020`} w={3} o={0.6} />
      {[[200, 200, 160, 140], [1150, 350, 200, 120], [1720, 180, 140, 160]].map(([x, y, w, h], i) => <K key={i} d={`M ${x} ${y} q ${w * 0.4} ${-h * 0.2} ${w} 0 q ${w * 0.15} ${h * 0.5} 0 ${h} q ${-w * 0.5} ${h * 0.2} ${-w} 0 q ${-w * 0.1} ${-h * 0.5} 0 ${-h} Z`} f={M.voiToi} o={0.5} khongVien />)}
      {/* trần dầm */}
      <Hcn x={-100} y={-60} w={2120} h={190} f={M.voiToi} khongVien />
      <Hcn x={-100} y={124} w={2120} h={16} f={BE_TONG_TOI} />
      {[330, 960, 1590].map((cx, i) => <Hcn key={i} x={cx - 18} y={140} w={36} h={CC_SAN - 140} f={M.voiToi} khongVien o={0.5} />)}
      {/* cửa sắt */}
      {[330, 960, 1590].map((cx, i) => <Dat key={i} x={cx} y={CC_SAN} s={1.25}><CuaSat so={['302', '304', '306'][i]} mau={[TON_XANH, M.doToi, M.tim][i]} he={i === 1} /></Dat>)}
      {/* ống nước và hộp điện */}
      <Hcn x={644} y={130} w={22} h={CC_SAN - 130} f={M.kim} />
      <Hcn x={1274} y={130} w={22} h={CC_SAN - 130} f={M.kim} />
      <Hcn x={1020} y={430} w={50} h={90} r={4} f={M.kim} />
      {/* dây phơi */}
      <DayPhoi x1={-60} y1={290} x2={1960} y2={300} n={10} seed="cc" />
      <ChumDay x1={-100} y1={170} x2={2020} y2={190} n={4} sag={30} seed="cc-d" />
      {/* sàn */}
      <Hcn x={-100} y={CC_SAN} w={2120} h={300} f={M.san} khongVien />
      <Ke d={`M -100 ${CC_SAN} H 2020`} w={4} o={0.7} />
      {Array.from({length: 14}, (_, i) => <Ke key={i} d={`M ${-100 + i * 160} ${CC_SAN} L ${-100 + (i - 6.5) * 330 + 960} 1134`} o={0.2} />)}
      <Dat x={150} y={CC_SAN + 70}><KetNhua n={2} /></Dat>
      <Dat x={1790} y={CC_SAN + 60} s={0.9}><ThungMung r={60} mau={M.treToi} /></Dat>
      <Mua seed="cc-mua" />
    </g>
  ),
  Quang: () => (
    <g>
      <Dat x={960} y={140}><BongTreo dai={80} /></Dat>
      <QuangSang x={960} y={260} r={620} muc={0.9} seed="cc-den" lua />
    </g>
  ),
  Truoc: () => (
    <g>
      <Hcn x={-100} y={1020} w={260} h={140} f={BE_TONG_TOI} />
      <Hcn x={-100} y={1000} w={270} h={30} f={BE_TONG} />
    </g>
  ),
};

// ---------------------------------------------------------------- 9. sân trường
const TRUONG_SAN = 820;
const SanTruong: BoiCanh = {
  ten: 'Sân trường: dãy lớp học hai tầng, hành lang lan can, cột cờ, cây phượng, sân xi măng',
  trong: false, san: TRUONG_SAN,
  diem: {giua: [960, 1030], cot_co: [1500, 1000], goc_phuong: [330, 1000], cua_lop: [960, 880]},
  Sau: () => (
    <g>
      <Troi trang={[1750, 120]} />
      {Array.from({length: 10}, (_, i) => <Tron key={i} cx={i * 220} cy={TRUONG_SAN - 460} r={120} ry={80} f={i % 2 ? M.cayToi : M.cay} />)}
      <DayLop x={960} y={TRUONG_SAN} w={1900} h={460} seed="lop" />
      <Hcn x={-100} y={TRUONG_SAN} w={2120} h={320} f={BE_TONG} khongVien />
      <Ke d={`M -100 ${TRUONG_SAN} H 2020`} w={4} o={0.7} />
      {Array.from({length: 8}, (_, i) => <Ke key={i} d={`M ${-100 + i * 300} ${TRUONG_SAN + 100} H ${200 + i * 300}`} o={0.2} />)}
      <Hcn x={-100} y={TRUONG_SAN + 6} w={2120} h={30} f={BE_TONG_TOI} khongVien o={0.5} />
      <Dat x={1500} y={TRUONG_SAN + 120}><CotCo cao={760} /></Dat>
      <Dat x={250} y={TRUONG_SAN + 150} s={1.3}>
        <CayPho cao={420} r={190} seed="phuong" />
        {Array.from({length: 8}, (_, i) => <Tron key={i} cx={-160 + i * 46} cy={-560 + (i % 3) * 40} r={18} ry={14} f={M.do} khongVien o={0.9} />)}
      </Dat>
      <Mua seed="truong-mua" />
      <Suong y={TRUONG_SAN - 120} h={340} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={600} y={440} r={300} mau="#ffcf7a" muc={0.5} seed="tr-1" />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1850} y={1134} s={1}><Hcn x={-60} y={-80} w={140} h={80} f={BE_TONG_TOI} /></Dat>
    </g>
  ),
};

// ---------------------------------------------------------------- 10. bến xe khách
const BEN_SAN = 830;
const BenXe = (tuyen: [string, string], xeX = 1330): BoiCanh => ({
  ten: 'Bến xe khách tỉnh: mái tôn dài, xe khách đậu, ghế chờ, cột đèn, nền xi măng vạch vàng',
  trong: false, san: BEN_SAN,
  diem: {giua: [960, 1030], ghe: [350, 1000], xe: [1500, 1010]},
  Sau: () => (
    <g>
      <Troi trang={[260, 120]} />
      <DayNhaXa y={BEN_SAN - 40} cao={300} seed="ben-xa" />
      <Hcn x={-100} y={BEN_SAN} w={2120} h={320} f="#76736c" khongVien />
      <Ke d={`M -100 ${BEN_SAN} H 2020`} w={4} o={0.7} />
      {Array.from({length: 5}, (_, i) => <Hcn key={i} x={-60 + i * 420} y={BEN_SAN + 150} w={300} h={12} f={M.vang} khongVien o={0.8} />)}
      <Dat x={xeX} y={BEN_SAN + 100} s={1.4}><XeKhach mau={M.xanh} tuyen={tuyen[0]} den /></Dat>
      <Dat x={230} y={BEN_SAN + 50} s={1.0}><XeKhach mau={M.doToi} tuyen={tuyen[1]} /></Dat>
      <MaiBen x0={-100} x1={1250} y={BEN_SAN + 40} cao={640} />
      <Hcn x={500} y={BEN_SAN - 690} w={440} h={64} r={4} f={M.xanh} />
      <text x={720} y={BEN_SAN - 645} textAnchor="middle" fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif' fontWeight={800} fontSize={40} fill="#f4ead0" letterSpacing={3}>BẾN XE</text>
      <Dat x={700} y={BEN_SAN + 110}><HangGhe n={4} gian={80} mau="#4a5668" /></Dat>
      <DenDuong x={1780} y={BEN_SAN + 120} cao={520} huong={-1} />
      <Mua seed="ben-mua" />
      <Suong y={BEN_SAN - 100} h={340} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={DauDenDuong(1780, BEN_SAN + 120, 520, -1)[0]} y={DauDenDuong(1780, BEN_SAN + 120, 520, -1)[1]} r={400} seed="ben-d" lua />
      <QuangSang x={1740} y={BEN_SAN - 100} r={300} mau="#ffe9a8" muc={0.6} seed="ben-fa" />
    </g>
  ),
  Truoc: () => (
    <g>
      <Dat x={1860} y={1134} s={1.2}><GheNhua mau="#2f6a74" lat /></Dat>
    </g>
  ),
});

export const BO_PHO_TAM_LINH: Record<string, BoiCanh> = {
  'pho-tran': PhoTran,
  'san-tiec': SanTiec,
  'cho': Cho,
  'chua': Chua,
  'dam-tang': DamTang,
  'ngo-hem': NgoHem,
  'quan-nuoc': QuanNuoc,
  'hanh-lang-chung-cu': HanhLangChungCu,
  'san-truong': SanTruong,
  'ben-xe': BenXe(['HÀ NỘI', 'NAM ĐỊNH']),
  'ben-xe-huyen': BenXe(['TỈNH', 'HUYỆN'], 1240),
};
