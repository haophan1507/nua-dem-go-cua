// Chương 4 ld001 bản nét phẳng: cảnh 11–14, rời phủ Tần, nhà cô Hà, biên lai ngày hai mươi tám và lời thú tội của cô.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {Den, Lua, Tro} from '../../../hoat-hinh/hieu-ung';
import {DoCode} from '../../../hoat-hinh/phang/do-code';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {NguoiPhang, type BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {BanTayCan, TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {BatThuoc, BienLai, DenDau, GheGo, PhongBiNen, QuyenSo, ToCatHangMa} from '../../../hoat-hinh/phang/dao-cu';
import {CanhNhip, ketThuc, useNhip, type DanCanh, type Khoang, type Nhip, type NhipChung, type Noi, type Tg, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc, type ThamDungNoi} from '../../../hoat-hinh/phang/khuon';
import {DOAN, type VaiPhang} from '../../../hoat-hinh/phang/vai';
import type {TuThe} from '../../../hoat-hinh/phang/ao';

const DONG = 'dong';
const HA = 'ha';
const QG = 'qg';
const Y = 1030;
const NEN_KHO = 'kho';
const NEN_TIEM_KY = 'tiem-hang-ma';
const NEN_PHO = 'pho-tran';
const NEN_SAN_NHA = 'san-nha-que';
const NEN_BEP = 'bep';
const NEN_NHA = 'gian-tho';
const NEN_NGO = 'pho-tran'; // ngõ nhìn ra ngoài (nền cũ là ảnh phố mờ), không dùng 'nha-ong' vì đó là phòng khách
const NEN_CONG = 'san-dinh';
const NEN_SONG = 'ben-song';
const KHO = {nen: NEN_KHO, gio: 'dem' as const};
const PHO = {nen: NEN_PHO, gio: 'ngay' as const};
const NHA = {nen: NEN_NHA, gio: 'ngay' as const};
const SAN_NHA = {nen: NEN_SAN_NHA, gio: 'ngay' as const};
const DEN_TREN: Them = {loai: 'den', x: 960, y: 240, r: 730, mau: 'rgba(255,165,65,0.85)', muc: 0.5, seed: 'kho-tren-c4'};
const KIEU_DO: Them = {loai: 'den', x: 1300, y: 760, r: 520, mau: 'rgba(230,40,30,0.5)', muc: 0.3, seed: 'kho-do-c4'};
const DEN_CAM: Them = {loai: 'den', x: 930, y: 760, r: 400, mau: 'rgba(255,170,70,0.9)', muc: 0.45, seed: 'den-cam-c4'};
const DEN_NHA_TOI: Them = {loai: 'den', x: 1180, y: 560, r: 600, mau: 'rgba(210,150,95,0.6)', muc: 0.16, seed: 'nha-ha-toi-c4'};
const DEN_NHA_LANH: Them = {loai: 'den', x: 1000, y: 480, r: 700, mau: 'rgba(110,145,225,0.7)', muc: 0.38, seed: 'nha-ha-lanh-c4'};
const DEN_NHA: Them = {loai: 'den', x: 960, y: 520, r: 650, mau: 'rgba(255,190,110,0.65)', muc: 0.24, seed: 'nha-ha-c4'};

// Cô Hà vẫn dùng vai phụ nữ trung niên, nhưng già hơn sau mười năm: tóc bạc, má hóp và nếp mắt sâu.
const VAI_HA: VaiPhang = {
  ...DOAN['dv-phu-nu-trung-nien-gia'],
  dang: {...DOAN['dv-phu-nu-trung-nien-gia'].dang, rong: 0.98},
};
const VAI_THAY = 'ld001-thay-thach';

// Túi vải của Đồng và túi đen của thầy Thạch, gốc ở quai cầm.
const TuiVai: React.FC<{den?: boolean; toc?: boolean}> = ({den = false, toc = false}) => (
  <g>
    <path d="M -35 28 Q -32 -18 0 -18 Q 32 -18 35 28" fill="none" stroke="#1b1414" strokeWidth={10} strokeLinecap="round" />
    <path d="M -44 20 Q 0 7 44 20 L 50 112 Q 0 132 -50 112 Z" fill={den ? '#17171c' : '#4b3c31'} stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" />
    <path d="M -43 22 Q 0 38 43 22" fill="none" stroke={den ? '#4b4650' : '#79614b'} strokeWidth={5} />
    {toc ? (
      <g>
        {[-24, -13, -2, 10, 22].map((x, k) => <path key={x} d={`M ${x} 24 Q ${x - 12 + k * 4} -18 ${x - 5} -64 Q ${x + 5} -28 ${x + 9} 20`} fill="none" stroke="#111117" strokeWidth={9} strokeLinecap="round" />)}
        <path d="M -28 -17 Q 0 -27 28 -17" fill="none" stroke="#b3262b" strokeWidth={7} strokeLinecap="round" />
        <path d="M 19 -18 l 22 20 M 19 -18 l 27 5" stroke="#b3262b" strokeWidth={5} strokeLinecap="round" />
      </g>
    ) : null}
  </g>
);

const DongGiay: React.FC = () => (
  <g>{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-120 + (k % 2) * 10} y={-22 * (k + 1)} width={240} height={24} rx={3} fill={k % 2 ? '#d9d6cf' : '#c9c5bb'} stroke="#1b1414" strokeWidth={5} transform={`rotate(${(k % 3 - 1) * 2} 0 ${-22 * k})`} />)}</g>
);

// Mái rêu và mấy khóm cúc tàn ở sân nhỏ, chỉ dùng cho hai nhịp mở ngoài nhà.
const ChiTietSanNha: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    <path d="M 1180 205 Q 1370 170 1540 215 L 1510 250 Q 1350 218 1190 250 Z" fill="#536044" opacity={0.65} />
    {[[430, 1000], [540, 1015], [650, 1005]].map(([x, y], k) => (
      <g key={k} transform={`translate(${x} ${y})`} stroke="#1b1414" strokeLinecap="round">
        <path d="M 0 0 Q -15 -80 8 -145 M 0 0 Q 35 -75 24 -120 M 0 0 Q -45 -55 -40 -105" fill="none" stroke="#625b43" strokeWidth={7} />
        {[[8, -145], [24, -120], [-40, -105]].map(([dx, dy], j) => <path key={j} d={`M ${dx - 15} ${dy} q 15 -20 30 0 q -15 17 -30 0 Z`} fill={j % 2 ? '#8a7651' : '#75613f'} strokeWidth={4} />)}
      </g>
    ))}
  </svg>
);

// Bàn và hộp gỗ có sẵn trong gian nhà; hộp nằm dưới bàn từ lúc Đồng bước vào.
const BanGo: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
    <rect x={-190} y={-222} width={380} height={42} rx={5} fill="#493022" />
    <rect x={-166} y={-180} width={30} height={180} fill="#312017" />
    <rect x={136} y={-180} width={30} height={180} fill="#312017" />
    <path d="M -178 -202 H 178" stroke="#775038" strokeWidth={5} opacity={0.45} />
  </g>
);
const HopGoVe: React.FC<{goc: number}> = ({goc}) => (
  <g stroke="#1b1414" strokeWidth={6} strokeLinejoin="round">
    <path d="M -82 -82 L 82 -82 L 82 0 L -82 0 Z" fill="#4a3020" />
    <path d="M -72 -72 L 72 -72 L 72 -14 L -72 -14 Z" fill="#211913" />
    <g transform={`translate(0 -82) rotate(${goc})`}><rect x={-88} y={-22} width={176} height={24} rx={4} fill="#614129" /></g>
    <path d="M -58 -55 L 45 -67 L 62 -27 L -45 -18 Z" fill="#d8c9a7" strokeWidth={4} />
    <path d="M -47 -42 L 42 -51 M -39 -31 L 34 -39" stroke="#766a55" strokeWidth={4} opacity={0.55} />
  </g>
);
const HopGo: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh('Cô vươn tay đóng nắp');
  const dong = interpolate(f, [a, a + 22, a + 48], [0, 0.5, 0.25], clamp);
  return <HopGoVe goc={-28 + dong * 20} />;
};
const HopGoHe: React.FC = () => <HopGoVe goc={-23} />;
const VetThuoc: React.FC = () => <path d="M -48 0 Q -32 -13 -4 -7 Q 24 -15 52 -2 Q 29 12 -5 8 Q -34 13 -48 0 Z" fill="#2a1b13" opacity={0.85} />;

// Cận bát thuốc đặt trên mép bàn, hơi bốc lên.
const BatTrenBan: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={860} width={1920} height={220} fill="#39251a" stroke="#1b1414" strokeWidth={9} />
    <path d="M 0 895 H 1920" stroke="#6c4931" strokeWidth={7} opacity={0.45} />
    <g transform="translate(960 875) scale(3.2)"><BatThuoc /></g>
  </svg>
);

// Bàn tay tròn của cô Hà siết rồi thả, bát thuốc đã nguội nên không còn hơi.
const HaiTaySiet: React.FC<{tha?: boolean}> = ({tha = false}) => {
  const f = useCurrentFrame();
  const d = tha ? interpolate(f, [0, 32], [0, 110], {...clamp, easing: ease}) : Math.sin(f / 9) * 7;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={915} width={1920} height={165} fill="#39251a" stroke="#1b1414" strokeWidth={9} />
        <path d="M 0 950 H 1920" stroke="#6c4931" strokeWidth={7} opacity={0.45} />
        <g transform="translate(1420 925) scale(2)"><BatThuoc hoi={false} /></g>
      </svg>
      <TayTronCan x={915 - d} y={730 + d * 0.5} s={0.62} xoay={-22} tuDuoi run={!tha} da="#ead8c8" mauTay="#d9cfae" seed="ha-tay-trai" />
      <TayTronCan x={1005 + d} y={730 + d * 0.5} s={0.62} xoay={22} tuDuoi run={!tha} da="#ead8c8" mauTay="#d9cfae" seed="ha-tay-phai" />
    </>
  );
};


// Thầy Thạch chỉ đi ngang ngõ ở xa, túi vải lắc theo tay; nắm tóc chỉ đọc rõ ở nhịp cận túi.
const ThayDiNgo: React.FC<{tuX: number; denX: number}> = ({tuX, denX}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const x = interpolate(f, [0, dur], [tuX, denX], {...clamp, easing: ease});
  return <NguoiPhang x={x} y={Y} s={0.92} vai={VAI_THAY} seed="thay-ngo-c4" quay={-0.65} nhin={-1} tayP={22 + Math.sin(f / 7) * 10} cam={{P: <TuiVai den toc />, xoayTheoTay: true}} />;
};
const TuiTocCan: React.FC = () => <TayTronCan x={960} y={430} s={0.55} tuDuoi da="#d9a77f" mauTay="#625f67" seed="tui-toc-can"><TuiVai den toc /></TayTronCan>;


// Các mảnh hồi ức trong chương, cùng nét phẳng và tông nâu cũ của hai chương trước.
const KieuChayBong: React.FC = () => <DoCode ten="kieuHoa" x={230} y={430} cao={340} />;
const KieuNguyen: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <DoCode ten="kieuHoaNguyen" x={x + 150 * s} y={y + 400 * s} cao={400 * s} />
);
const ChaLamBong: React.FC = () => <><NguoiPhang x={130} y={430} s={0.62} vai="dv-dan-ong-gay" tu="ngoi" seed="cha-lam-bong-c4" quay={0.5} nhin={1} nhinY={0.5} tayP={48} cam={{P: <ToCatHangMa />}} /><KieuNguyen x={245} y={250} s={0.45} /></>;
const ChaLamKieu: React.FC = () => (
  <>
    <KieuNguyen x={1130} y={570} s={1.15} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(610 1030)"><GheGo lung="T" s={1.2} /></g></svg>
    <NguoiPhang x={610} y={Y - 56 * 1.2} s={1.2} vai="dv-dan-ong-gay" tu="ngoi" seed="cha-lam-kieu-c4" quay={0.65} nhin={1} nhinY={0.45} bieu={[[0, 'buon']]} tayP={52} tayT={38} cam={{P: <ToCatHangMa />}} />
    <Den x={930} y={560} r={540} mau="rgba(255,170,80,0.75)" muc={0.35} seed="cha-lam-den" />
  </>
);
const ChaLamDemHanY: React.FC = () => <><ChaLamKieu /><Lua x={1530} y={930} rong={170} muc={0.7} seed="dem-han-y-chay" /><Tro so={22} seed="dem-han-y-tro" vung={[1150, 300, 1750, 930]} mau="rgba(255,180,100,0.75)" /></>;
const DenDoChay: React.FC = () => {
  const f = useCurrentFrame();
  const goc = interpolate(f, [0, 45], [15, 78], {...clamp, easing: ease});
  const muc = interpolate(f, [25, 70], [0.2, 1.15], clamp);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={760} width={1920} height={320} fill="#39251a" />
        {[720, 850, 1020, 1170].map((x, k) => <rect key={x} x={x} y={705 + (k % 2) * 25} width={150} height={105} fill={k % 2 ? '#d8cdb4' : '#c8b995'} stroke="#1b1414" strokeWidth={6} transform={`rotate(${(k - 1.5) * 7} ${x} ${705 + (k % 2) * 25})`} />)}
        <g transform="translate(950 690) rotate(78)"><g transform={`rotate(${goc - 78})`}><DenDau seed="den-do-han-y" /></g></g>
      </svg>
      <Lua x={940} y={820} rong={250} muc={muc} seed="giay-ben-lua" />
      <Tro so={35} seed="giay-tan-lua" vung={[550, 220, 1350, 800]} mau="rgba(255,180,100,0.85)" />
    </>
  );
};

// Hộp mở và tờ biên lai viết tay; mọi dòng chữ đều có trong kịch bản và hiện theo neo câu.
const HopGiayMo: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <g transform="translate(960 790) scale(3.2)"><HopGoVe goc={-48} /></g>
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${770 + k * 155} ${530 - k * 28}) rotate(${-12 + k * 11}) scale(2.1)`}><rect x={-36} y={-120} width={72} height={120} fill={k % 2 ? '#dfd1af' : '#eee2c4'} stroke="#1b1414" strokeWidth={5} /><path d="M -24 -94 H 24 M -24 -72 H 18 M -24 -50 H 22" stroke="#766a55" strokeWidth={4} /></g>)}
  </svg>
);
const BienLaiCan: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const hien = (neo: string) => interpolate(f, [atCanh(neo), atCanh(neo) + 26], [0, 1], {...clamp, easing: ease});
  const nhanNgay = interpolate(f, [atCanh('Ba ngày trước đêm hàn y'), atCanh('Ba ngày trước đêm hàn y') + 24], [0, 1], clamp);
  const dong = (neo: string): React.CSSProperties => ({clipPath: `inset(-10% ${100 - hien(neo) * 100}% -10% 0)`, opacity: hien(neo) > 0 ? 1 : 0});
  return (
    <>
      <div style={{position: 'absolute', left: 390, top: 150, width: 1140, height: 850, rotate: '1deg', background: 'linear-gradient(165deg, #f0e5c9, #d8c49a)', border: '7px solid #1b1414', boxShadow: '0 25px 65px rgba(0,0,0,0.55)', fontFamily: chuTay, color: '#211a16'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 55, textAlign: 'center', fontSize: 74, fontWeight: 700, ...dong('Tờ trên cùng viết tay')}}>Biên lai</div>
        <div style={{position: 'absolute', left: 105, top: 245, fontSize: 57, fontWeight: 600, ...dong('Số tiền: hai mươi triệu đồng.')}}>Số tiền: hai mươi triệu đồng</div>
        <div style={{position: 'absolute', left: 105, top: 385, fontSize: 57, fontWeight: 600, ...dong('Người nhận: Mạc Hà.')}}>Người nhận: Mạc Hà</div>
        <div style={{position: 'absolute', left: 610, top: 535, fontSize: 64, fontWeight: 600, rotate: '-5deg', color: '#44352d', ...dong('Chữ ký bên dưới')}}>Mạc Hà</div>
        <div style={{position: 'absolute', left: 105, top: 730, fontSize: 58, fontWeight: 700, color: `rgb(${33 + 125 * nhanNgay}, ${26 - 8 * nhanNgay}, ${20 - 5 * nhanNgay})`, ...dong('Ngày hai mươi tám tháng chín.')}}>Ngày hai mươi tám tháng chín</div>
        <div style={{position: 'absolute', right: 90, bottom: 75, width: 180, height: 180, border: '8px solid rgba(175,35,35,0.85)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(175,35,35,0.85)', fontFamily: 'serif', fontSize: 37, fontWeight: 700, rotate: '-13deg', ...dong('Tờ trên cùng viết tay')}}>TẦN THỊ</div>
      </div>
      <TayTronCan x={1500} y={970} s={0.38} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="tay-giu-bien-lai" />
    </>
  );
};

// Riêng cô Hà cần vai tóc bạc nhưng vẫn giữ máy quay và trạng thái của bộ khung.
type HaDang = {
  x?: number; y?: number; tu?: TuThe; noi?: Noi[]; bieu?: BieuCam;
  tayT?: number | [Tg, number][]; tayP?: number | [Tg, number][];
  cui?: number | [Tg, number][]; nhinY?: number | [Tg, number][]; quay?: number; nhin?: number;
  camP?: React.ReactNode; camT?: React.ReactNode; run?: Khoang; giat?: Tg[];
};
const CoHa: React.FC<HaDang> = ({x = 1320, y = Y - 56 * 1.2, tu = 'ngoi', noi = [], bieu = 'buon', tayT = 8, tayP = 45, cui = 0, nhinY = 0, quay = -0.55, nhin = -1, camP, camT, run, giat = []}) => {
  const {moc, noi: docNoi, khoang, at} = useNhip();
  return <NguoiPhang x={x} y={y} s={1.2} vai={VAI_HA} tu={tu} seed="co-ha-c4" quay={quay} nhin={nhin} nhinY={moc(nhinY, 0)} bieu={[[0, bieu]]} noi={noi.map(docNoi)} tayT={moc(tayT, 8)} tayP={moc(tayP, 45)} cui={moc(cui, 0)} run={khoang(run)} giat={giat.map(at)} cam={{T: camT ?? <g />, P: camP ?? <g />}} />;
};
const HA_NGOI: HaDang = {camP: <BatThuoc />, tayP: 48};
const HA_DAT_BAT: HaDang = {camP: <g />, tayP: 22};
const haDung = (p: NhipChung & ThamDungNoi & {ha?: HaDang}): Nhip => {
  const {ha = HA_DAT_BAT, ...rest} = p;
  return dungNoi({...rest, an: [...(rest.an ?? []), HA], giua: <>{rest.giua}<CoHa {...ha} /></>});
};


// ---------------------------------------------------------------- phần dùng cho cảnh 11 và cảnh 14
// Bộ đếm ngày ở góc hình và thẻ ngày trong hồi ức: số lấy đúng trong lời kể.
const TheChu: React.FC<{chu: string; kieu?: 'dem' | 'ngay'; x?: number; y?: number}> = ({chu, kieu = 'ngay', x = 90, y = 70}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 14], [0, 1], {...clamp, easing: ease});
  const pos = kieu === 'dem' ? {right: 70, top: 56} : {left: x, top: y};
  return <div style={{position: 'absolute', ...pos, padding: '8px 28px', background: 'rgba(239,227,194,0.93)', border: '6px solid #1b1414', borderRadius: 8, fontFamily: chuTay, fontWeight: 700, fontSize: 58, color: '#7f1b1f', opacity: o, rotate: kieu === 'dem' ? '2deg' : '-2deg', boxShadow: '0 10px 26px rgba(0,0,0,0.45)'}}>{chu}</div>;
};
const themDem = (chu: string): Them => ({loai: 'C', C: () => <TheChu chu={chu} kieu="dem" />, lop: 'man'});

// Cận bàn có xấp giấy bạc cũ và phong bì: "mùi tiền cũ của giấy bạc bị tay nhiều người cầm".
const TienCuTrenBan: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={860} width={1920} height={220} fill="#39251a" stroke="#1b1414" strokeWidth={9} />
    <path d="M 0 895 H 1920" stroke="#6c4931" strokeWidth={7} opacity={0.45} />
    <g transform="translate(700 870) scale(3.1)"><DongGiay /></g>
    <g transform="translate(1180 760) scale(2.6)"><PhongBiNen /></g>
  </svg>
);

const ChaDungTrongLua: React.FC = () => (
  <>
    <Lua x={95} y={430} rong={110} muc={0.85} seed="lua-trai-c4" />
    <Lua x={370} y={430} rong={100} muc={0.8} seed="lua-phai-c4" />
    <NguoiPhang x={230} y={430} s={0.62} vai="dv-dan-ong-gay" seed="cha-dung-lua-c4" quay={0.1} nhin={0.2} bieu={[[0, 'buon']]} />
    <Tro so={14} seed="tro-cha-lua-c4" vung={[40, 120, 420, 420]} mau="rgba(255,190,110,0.8)" />
  </>
);

const SongBacBong: React.FC = () => (
  <>
    <NguoiPhang x={140} y={425} s={0.55} vai="dv-phu-nu-trung-nien" seed="ha-bac-bong" quay={0.45} nhin={1} bieu={[[0, 'lo']]} tayP={55} />
    <NguoiPhang x={335} y={425} s={0.55} vai="dv-dan-lang-nam" lat seed="tay-bac-bong" quay={-0.45} nhin={-1} bieu={[[0, 'thuong']]} />
    <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={60} y={338} width={340} height={26} rx={4} fill="#493022" stroke="#1b1414" strokeWidth={6} />
      <rect x={90} y={364} width={22} height={70} fill="#312017" stroke="#1b1414" strokeWidth={5} /><rect x={350} y={364} width={22} height={70} fill="#312017" stroke="#1b1414" strokeWidth={5} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={130 + k * 52} y={318 + (k % 2) * 6} width={34} height={22} fill="#efe3c2" stroke="#1b1414" strokeWidth={4} transform={`rotate(${(k - 1.5) * 9} ${147 + k * 52} 330)`} />)}
      {[0, 1, 2].map((k) => <circle key={k} cx={190 + k * 40} cy={312 - k * 5} r={11} fill="#b08a3e" stroke="#1b1414" strokeWidth={4} />)}
    </svg>
  </>
);

const ThayTimHa: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(560 1030)"><GheGo lung="T" s={1.2} /></g><g transform="translate(900 1000)"><BanGo /></g></svg>
    <NguoiPhang x={560} y={Y - 56 * 1.2} s={1.2} vai="dv-phu-nu-trung-nien" tu="ngoi" seed="ha-ngoi-hoi-uc" quay={0.55} nhin={1} bieu={[[0, 'lo']]} tayP={50} />
    <NguoiPhang x={1400} y={Y} s={1.2} vai={VAI_THAY} seed="thay-den-tim-ha" quay={-0.65} nhin={-1} bieu={[[0, 'thuong']]} tayP={22} cam={{P: <TuiVai den />}} />
    <TheChu chu="Đêm 28/9" />
  </>
);
const ThayDuaBienLai: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(560 1030)"><GheGo lung="T" s={1.2} /></g><g transform="translate(900 1000)"><BanGo /></g></svg>
    <NguoiPhang x={560} y={Y - 56 * 1.2} s={1.2} vai="dv-phu-nu-trung-nien" tu="ngoi" seed="ha-nhan-giay" quay={0.55} nhin={1} bieu={[[0, 'buon']]} tayP={60} />
    <NguoiPhang x={1250} y={Y} s={1.2} vai={VAI_THAY} seed="thay-dua-giay" quay={-0.6} nhin={-1} bieu={[[0, 'thuong']]} tayP={62} cam={{P: <BienLai />}} />
    <TheChu chu="Nợ xóa sạch" />
  </>
);
const ChepGiayDoBong: React.FC = () => (
  <>
    <NguoiPhang x={165} y={430} s={0.62} vai="dv-phu-nu-trung-nien" tu="ngoi" seed="ha-chep-giay-do" quay={0.5} nhin={1} nhinY={0.7} bieu={[[0, 'buon']]} tayP={55} />
    <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(330 400) rotate(-5)">
        <rect x={-85} y={-130} width={170} height={130} fill="#b3262b" stroke="#1b1414" strokeWidth={6} />
        <rect x={-74} y={-119} width={148} height={108} fill="none" stroke="#e3b43c" strokeWidth={4} />
        <path d="M -48 -92 H 48 M -48 -66 H 30 M -48 -40 H 42" stroke="#160d0c" strokeWidth={5} strokeLinecap="round" />
      </g>
    </svg>
  </>
);
const NgonUtDong: React.FC = () => <BanTayCan x={800} y={840} s={0.95} xoay={18} dang="ut" ngonUtCong da="#f5d5b8" mauTay="#2e3452" seed="ut-dong-c4" />;
const SoHoTichBong: React.FC = () => <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(230 330) scale(2.3)"><QuyenSo mo={0} /></g></svg>;

// ---- hồi ức Kiều Hạnh, cha và cô Hà trong lời thú tội
const BienLaiNho: React.FC = () => (
  <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
    <g transform="translate(230 405) scale(2.15)">
      <BienLai>
        <text x={0} y={-86} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d1a17">hai mươi triệu</text>
        <text x={0} y={-64} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1d1a17">Mạc Hà</text>
      </BienLai>
    </g>
  </svg>
);
const HanhBong: React.FC = () => <NguoiPhang x={230} y={440} s={0.82} vai="dv-co-gai-lang" seed="kieu-hanh-c4" bieu={[[0, 'buon']]} nhin={-0.3} nhinY={0.35} />;
const KieuLeBong: React.FC = () => <><KieuNguyen x={55} y={30} s={0.95} /><svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}><path d="M 60 420 H 400" stroke="#5b3a22" strokeWidth={8} opacity={0.5} /></svg></>;
export const HanhBenHo: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const y = interpolate(f, [dur * 0.45, dur], [1010, 1160], {...clamp, easing: ease});
  const mo = interpolate(f, [dur * 0.55, dur], [1, 0.35], clamp);
  return (
    <>
      <NguoiPhang x={1260} y={y} s={1.2} vai="dv-co-gai-lang" seed="hanh-duoi-ho-c4" ma={0.35} bieu={[[0, 'buon']]} nhinY={0.5} />
      <AbsoluteFill style={{top: 760, background: 'linear-gradient(180deg, rgba(36,61,79,0.15), rgba(25,48,68,0.95))', opacity: 1 - mo * 0.25}} />
      <TheChu chu="24/9" />
    </>
  );
};
const ChaVaLuong: React.FC = () => (
  <>
    <NguoiPhang x={610} y={Y} s={1.2} vai="dv-dan-ong-gay" seed="cha-ke-hanh-c4" nhin={1} quay={0.55} bieu={[[0, 'buon']]} />
    <NguoiPhang x={1280} y={Y} s={1.2} vai="dv-ong-cu" seed="luong-nghe-hanh-c4" lat nhin={-1} bieu={[[0, 'buon']]} />
  </>
);
const ChaNgoiLang: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(680 1030)"><GheGo lung="T" s={1.2} /></g></svg>
    <NguoiPhang x={680} y={Y - 56 * 1.2} s={1.2} vai="dv-dan-ong-gay" tu="ngoi" seed="cha-ngoi-lang-c4" quay={0.45} nhin={1} nhinY={0.5} bieu={[[0, 'buon']]} />
    <NguoiPhang x={1250} y={Y} s={1.2} vai="dv-phu-nu-trung-nien" lat seed="ha-khoc-truoc-cha" quay={-0.5} nhin={-1} nhinY={0.6} bieu={[[0, 'buon']]} tayP={48} />
  </>
);
const HaNhinTu: React.FC = () => (
  <>
    <NguoiPhang x={420} y={Y} s={1.1} vai="dv-phu-nu-trung-nien" seed="ha-nhin-tu-xa" quay={0.5} nhin={1} bieu={[[0, 'buon']]} tayP={52} />
    <NguoiPhang x={1500} y={Y - 10} s={0.6} vai="dv-co-gai-tre" lat seed="dong-xa-nhin-tu" quay={-0.4} nhin={-1} bieu={[[0, 'thuong']]} />
  </>
);

// Hai cánh tay tròn chống xuống nền nhà khi cô Hà quỳ gục.
const HaiTayChongDat: React.FC<{x?: number}> = ({x = 1320}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    {[-1, 1].map((b) => (
      <g key={b}>
        <path d={`M ${x + b * 60} 810 Q ${x + b * 90} 885 ${x + b * 135} 975`} fill="none" stroke="#1b1414" strokeWidth={55} strokeLinecap="round" />
        <path d={`M ${x + b * 60} 810 Q ${x + b * 90} 885 ${x + b * 135} 975`} fill="none" stroke="#d9cfae" strokeWidth={39} strokeLinecap="round" />
        <circle cx={x + b * 135} cy={980} r={31} fill="#f5d5b8" stroke="#1b1414" strokeWidth={7} />
      </g>
    ))}
  </svg>
);

// ======================================================================== cảnh 11: rời phủ Tần buổi sớm
const DAN11: DanCanh = {
  ...KHO, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 880, lat: true, h: 1, cam: {T: 'denDau'}},
    qg: {vai: 'dv-quan-gia', x: 1700, h: -1, phu: true},
  },
  vat: {
    kieu: {do: 'kieuHoa', x: 1290, y: Y, cao: 640, bong: 820},
    giayBac: {C: DongGiay, x: 330, y: Y},
  },
};

// @@canh 11
export const NHIP11: Nhip[] = [
  hoiUc({kieu: 'khung', neo: 'Với nhà làm hàng mã', ten: 'hàn y là đêm bận nhất năm của nhà làm hàng mã', nenKy: NEN_TIEM_KY, canh: <ChaLamKieu />, tam: [1000, 650], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Cha tôi mất đúng vào đêm ấy', ten: 'đúng đêm ấy cha mất, lửa bén vào kiệu', nenKy: NEN_TIEM_KY, canh: <ChaLamDemHanY />, tam: [960, 650], phong: [1.0, 1.1]}),
  dungNoi({neo: 'Sáng ra, quản gia mở cửa kho', ten: 'quản gia mở kho mặt tỉnh bơ', ...KHO, tam: [DONG, QG], phong: [1.08, 1.14],
    nguoi: {qg: {tayT: [[0, 8], [0.8, 65], [2.2, 20]], nhin: -1}, dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Ông chủ dặn cô sang khách phòng', ten: 'quản gia truyền lời nghỉ cho lại sức', ...KHO, tam: [DONG, QG], phong: [1.18, 1.26],
    nguoi: {qg: {noi: ['Ông chủ dặn cô sang khách phòng'], nhin: -1}, dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Tôi gật đầu, cầm túi', ten: 'gật đầu cầm túi', ...KHO, tam: [DONG], phong: [1.3, 1.4],
    doi: {dong: {cam: {T: <TuiVai />, P: <g />}}, qg: {an: true}},
    nguoi: {dong: {cui: [[0.1, 0], [0.5, 0.35], [1.0, 0]], bieu: 'thuong', nhin: 1}}, them: [DEN_TREN, KIEU_DO]}),
  diQua({neo: 'Tôi gật đầu, cầm túi', lech: 1.2, ten: 'bước ra khỏi phủ trời nhập nhoạng', ...PHO,
    doi: {kieu: {an: true}, giayBac: {an: true}, dong: {x: 120, y: Y, tu: 'dung'}},
    nguoi: {dong: {di: {x: 1450, tu: 0.1, den: 1.9}, nhin: 1, bieu: 'thuong'}},
    them: [{loai: 'tro', so: 16, mau: 'rgba(220,225,220,0.35)', seed: 'suong-som-c4', vung: [0, 500, 1920, 1050]}]}),
  canMat({neo: 'Một đêm không ngủ', ten: 'mắt khô sau một đêm không ngủ', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhinY: 0.45, nhin: 0.4}}}),
  dungNoi({neo: 'Còn mười một ngày nữa', ten: 'còn mười một ngày nữa là đến hạ nguyên', ...PHO, tam: [DONG], phong: [1.15, 1.22],
    doi: {dong: {x: 900}}, nguoi: {dong: {bieu: 'lo', nhin: 1, nhinY: -0.3}}, them: [themDem('Còn 11 ngày')]}),
  diQua({neo: 'Tôi không về khách phòng', ten: 'không về khách phòng, đi tìm cô Hà', ...PHO,
    nguoi: {dong: {di: {x: 1350, tu: 0.1, den: 2.0}, nhin: 1, bieu: 'dutKhoat'}}}),
];
export const Canh11: React.FC = () => <CanhNhip dan={DAN11} nhip={NHIP11} mo={[true, false]} />;

// ======================================================================== cảnh 12: nhà cô Hà
const DAN12: DanCanh = {
  ...NHA, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 640, lat: true, h: 1, an: true},
    ha: {vai: 'ld001-co-ha', x: 1320, y: Y - 56 * 1.2, tu: 'ngoi', h: -1, an: true, cam: {P: <BatThuoc />}},
  },
  vat: {
    ban: {C: BanGo, x: 1110, y: Y - 40, an: true},
    ghe: {C: () => <GheGo lung="P" s={1.2} />, x: 1320, y: Y, an: true},
    hop: {C: HopGo, x: 1030, y: Y - 5, an: true},
    bat: {C: () => <g transform="scale(1.1)"><BatThuoc hoi={false} /></g>, x: 1060, y: Y - 262, an: true},
    vet: {C: VetThuoc, x: 1085, y: Y - 255, an: true},
  },
};

// @@canh 12
export const NHIP12: Nhip[] = [
  dungNoi({neo: 'Cô sống ở khu nhà thấp', ten: 'căn nhà hai gian sau chợ', ...SAN_NHA, an: [DONG, HA], tam: [960, 600], tam1: [1250, 520], phong: [1.0, 1.06], giua: <ChiTietSanNha />}),
  dungNoi({neo: 'Cô sống ở khu nhà thấp', lech: 2.8, ten: 'mái ngói rêu và khóm cúc tàn', ...SAN_NHA, an: [DONG, HA], tam: [700, 760], tam1: [500, 820], phong: [1.3, 1.45], giua: <ChiTietSanNha />}),
  haDung({neo: 'Cửa mở sẵn', ten: 'Đồng bước tới cửa nhà cô Hà', ...NHA, tam: [DONG, HA], phong: [1.0, 1.08],
    doi: {ha: {an: false}, ban: {an: false}, ghe: {an: false}, hop: {an: false}, dong: {x: 360}},
    ha: HA_NGOI, nguoi: {dong: {di: {x: 640, tu: 0.05, den: 0.75, vao: true}, nhin: 1}}, them: [DEN_NHA]}),
  canVat({neo: 'Mùi thuốc sắc nồng nặc', ten: 'mùi thuốc sắc nồng nặc', nen: NEN_BEP, locNen: 'blur(10px) brightness(1.65) saturate(0.72)', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <BatTrenBan />}],
    them: [{loai: 'mui', tu: 0, x0: 960, y0: 560, x1: 960, y1: 170, mau: 'rgba(220,220,205,0.55)', day: 7, so: 3, bien: 25, mo: 0.7}]}),
  canMat({neo: 'Mùi thuốc sắc nồng nặc', lech: 2.3, ten: 'mùi cam thảo rễ đắng', ai: DONG, phong: [1.9, 2.05],
    nguoi: {dong: {bieu: 'ngui', ngui: [[0, 2.2]], nhin: 0.4}},
    them: [{loai: 'mui', tu: 0, x0: 200, y0: 850, x1: 900, y1: 670, mau: 'rgba(190,170,115,0.5)', day: 5, so: 2, bien: 18, mo: 0.65}, {loai: 'mui', tu: 0.3, x0: 1700, y0: 850, x1: 1020, y1: 670, mau: 'rgba(120,105,85,0.5)', day: 5, so: 2, bien: 18, mo: 0.65}]}),
  canVat({neo: 'Mùi thuốc sắc nồng nặc', lech: 4.6, ten: 'mùi chua chua của tiền cũ', nen: NEN_NHA, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TienCuTrenBan />}],
    them: [{loai: 'mui', tu: 0, x0: 700, y0: 800, x1: 900, y1: 300, mau: 'rgba(150,130,90,0.5)', day: 6, so: 2, bien: 20, mo: 0.6}]}),
  haDung({neo: 'Cô ngồi bên bàn', ten: 'cô cầm bát thuốc tay run', ...NHA, tam: [HA], phong: [1.55, 1.68], an: [DONG], ha: {...HA_NGOI, run: [[0, 2.1]]}, them: [DEN_NHA]}),
  haDung({neo: 'Nghe tiếng chân tôi', ten: 'cô ngẩng đầu nhìn Đồng', ...NHA, tam: [DONG, HA], phong: [1.15, 1.23],
    ha: {...HA_NGOI, nhinY: [[0, 0.8], [0.7, 0]], bieu: 'lo'}, nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_NHA]}),
  haDung({neo: 'Mười năm không gặp', ten: 'mười năm cô Hà già đi', ...NHA, tam: [HA], phong: [1.8, 1.95], an: [DONG], ha: HA_NGOI}),
  haDung({neo: 'Mười năm không gặp', lech: 2.4, ten: 'má hóp mắt trũng tóc bạc', ...NHA, tam: [HA], phong: [2.0, 2.12], an: [DONG], ha: {...HA_NGOI, bieu: 'buon'}}),
  haDung({neo: 'Cô nhìn tôi, và trong mắt', ten: 'ánh mắt đầu tiên nhẹ nhõm', ...NHA, tam: [DONG, HA], phong: [1.25, 1.35], ha: {...HA_NGOI, bieu: 'thuong'}, nguoi: {dong: {nhin: 1, bieu: 'buon'}}}),
  haDung({neo: 'Cô nhìn tôi, và trong mắt', lech: 2.2, ten: 'ngay sau đó là sợ', ...NHA, tam: [HA], phong: [1.85, 2.0], an: [DONG], ha: {...HA_NGOI, bieu: 'lo', run: true}}),
  haDung({neo: 'Đồng, cô Hà nói', ten: 'cô hỏi sao con ở đây', ...NHA, tam: [DONG, HA], phong: [1.2, 1.28],
    ha: {...HA_NGOI, noi: ['Đồng, cô Hà nói', 'Sao con ở đây?', 'Con đang ở phủ Tần mà'], bieu: 'lo'}, nguoi: {dong: {nhin: 1}}}),
  haDung({neo: 'Con muốn hỏi chuyện đêm hàn y', ten: 'Đồng hỏi chuyện đêm hàn y', ...NHA, tam: [DONG, HA], phong: [1.28, 1.36],
    ha: HA_NGOI, nguoi: {dong: {noi: ['Con muốn hỏi chuyện đêm hàn y'], bieu: 'dutKhoat', nhin: 1}}}),
  haDung({neo: 'Cô bảo cha con không kịp chạy', ten: 'Đồng nhắc lời cô kể cũ', ...NHA, tam: [DONG, HA], phong: [1.3, 1.38],
    ha: {...HA_NGOI, bieu: 'lo'}, nguoi: {dong: {noi: ['Cô bảo cha con không kịp chạy'], bieu: 'buon', nhin: 1}}}),
  hoiUc({kieu: 'bong', neo: 'Nhưng con nhớ lúc ấy cửa vẫn mở', ten: 'cha đứng trong lửa và không chạy', ...NHA, quanh: DONG, tam: [DONG, HA], phong: [1.15, 1.24], dx: 300, dy: -330, r: 200,
    an: [HA], giua: <CoHa {...HA_NGOI} bieu="lo" />, noi: <ChaDungTrongLua />, nguoi: {dong: {noi: ['Nhưng con nhớ lúc ấy cửa vẫn mở'], bieu: 'lo', nhin: 1}}}),
  hoiUc({kieu: 'bong', neo: 'Đêm qua con lại thấy chiếc kiệu', ten: 'kiệu cháy dở và chữ của cha', ...NHA, quanh: DONG, tam: [DONG, HA], phong: [1.15, 1.24], dx: 300, dy: -330, r: 200,
    an: [HA], giua: <CoHa {...HA_NGOI} bieu="lo" />, noi: <KieuChayBong />, nguoi: {dong: {noi: ['Đêm qua con lại thấy chiếc kiệu'], bieu: 'lo', nhin: 1}}}),
  canMat({neo: 'Đêm qua con lại thấy chiếc kiệu', lech: 2.3, ten: 'con cần biết', ai: DONG, phong: [2.0, 2.16],
    nguoi: {dong: {noi: [['Đêm qua con lại thấy chiếc kiệu', 2.3, 0]], bieu: 'dutKhoat', nhin: 1}}}),
  haDung({neo: 'Cô đặt bát thuốc xuống', ten: 'bát va vào bàn thuốc sánh ra', ...NHA, tam: [HA, 'ban'], phong: [1.1, 1.22],
    doi: {bat: {an: false}, vet: {an: false}}, ha: {...HA_DAT_BAT, tayP: [[0, 48], [1.0, 20]]},
    nguoi: {bat: {rung: [[0.8, 12, 0.8]]}, vet: {mo: [[0, 0], [1.5, 1]]}, dong: {nhin: 1, nhinY: 0.6}},
    them: [{loai: 'chu', chu: 'cạch', tu: 0.8, den: 1.8, x: 1100, y: 790, co: 64, mau: '#d7cdb8'}]}),
  haDung({neo: 'Cô kể, nhưng cô kể như người', ten: 'cô kể như đi trên cầu mục', ...NHA, tam: [HA], phong: [1.6, 1.75], an: [DONG],
    ha: {...HA_DAT_BAT, noi: ['Cô kể, nhưng cô kể như người'], nhinY: 0.4}}),
  canVat({neo: 'Cô kể, nhưng cô kể như người', lech: 2.7, ten: 'hai tay siết, dò từng bước', nen: NEN_NHA, phong: [1.0, 1.05], vat: [{loai: 'node', node: <HaiTaySiet />}]}),
  hoiUc({kieu: 'bong', neo: 'Cha tôi là thợ riêng', ten: 'cha là thợ riêng của nhà họ Tần', ...NHA, quanh: HA, tam: [DONG, HA], phong: [1.15, 1.22], dx: -330, dy: -330, r: 190,
    an: [HA], giua: <CoHa {...HA_DAT_BAT} noi={['Cha tôi là thợ riêng']} />, noi: <ChaLamBong />, nguoi: {dong: {nhin: 1, bieu: 'buon'}}}),
  hoiUc({kieu: 'khung', neo: 'Cha tôi là thợ riêng', lech: 2.2, ten: 'đêm hàn y đèn dầu đổ, lửa bén vào đống giấy', nenKy: NEN_TIEM_KY, canh: <DenDoChay />, tam: [960, 650], phong: [1.0, 1.1]}),
  haDung({neo: 'Cô nói đến đó thì ngừng lại', ten: 'cô ngừng lại nuốt nước bọt', ...NHA, tam: [HA], phong: [1.85, 2.0], an: [DONG],
    ha: {...HA_DAT_BAT, bieu: 'lo', nhinY: 0.7, cui: [[0.4, 0], [0.9, 0.2], [1.5, 0]]}}),
  canVat({neo: 'Đúng lúc ấy, qua cánh cửa mở', ten: 'người đàn ông đạo bào xám tro', nen: NEN_NGO, phong: [1.0, 1.05], tam: [1100, 620], vat: [{loai: 'node', node: <ThayDiNgo tuX={1750} denX={1200} />}]}),
  canVat({neo: 'Đúng lúc ấy, qua cánh cửa mở', lech: 2.8, ten: 'đi nhanh ngang ngõ', nen: NEN_NGO, phong: [1.15, 1.25], tam: [1000, 680], vat: [{loai: 'node', node: <ThayDiNgo tuX={1200} denX={760} />}]}),
  canVat({neo: 'Tay ông ta xách một cái túi vải đen', ten: 'túi vải đen lắc theo bước đi', nen: NEN_NGO, phong: [1.05, 1.12], tam: [700, 680], vat: [{loai: 'node', node: <ThayDiNgo tuX={760} denX={350} />}]}),
  canVat({neo: 'Tay ông ta xách một cái túi vải đen', lech: 2.5, ten: 'nắm tóc đen bó bằng chỉ đỏ', nen: NEN_NGO, phong: [1.0, 1.06], vat: [{loai: 'node', node: <TuiTocCan />}]}),
  haDung({neo: 'Đó là thầy Thạch, cô Hà nói', ten: 'cô Hà nhận ra thầy Thạch', ...NHA, tam: [HA], phong: [1.8, 1.95], an: [DONG],
    ha: {...HA_DAT_BAT, noi: ['Đó là thầy Thạch, cô Hà nói'], bieu: 'lo', nhinY: 0.4}}),
  haDung({neo: 'Thầy cúng nhà họ Tần', ten: 'thầy cúng nhà họ Tần', ...NHA, tam: [DONG, HA], phong: [1.35, 1.46],
    ha: {...HA_DAT_BAT, noi: ['Thầy cúng nhà họ Tần'], bieu: 'lo'}, nguoi: {dong: {nhin: 1, bieu: 'lo'}}}),
  canVat({neo: 'Ông ta rẽ vào cổng sau phủ Tần', ten: 'rẽ vào cổng sau phủ Tần', nen: NEN_CONG, phong: [1.0, 1.08], tam: [1000, 650], vat: [{loai: 'node', node: <ThayDiNgo tuX={500} denX={1300} />}]}),
  haDung({neo: 'Tôi quay lại bàn', ten: 'Đồng quay lại bàn', ...NHA, tam: [DONG, HA], phong: [1.12, 1.2],
    ha: HA_DAT_BAT, nguoi: {dong: {di: {x: 900, tu: 0.1, den: 1.6}, nhin: 1, nhinY: 0.7}}}),
  haDung({neo: 'Tôi quay lại bàn', lech: 1.7, ten: 'nhìn bát thuốc và hộp gỗ nắp hé', ...NHA, tam: [1080, 850], phong: [1.25, 1.5], an: [DONG], ha: HA_DAT_BAT}),
  haDung({neo: 'Cô vươn tay đóng nắp', ten: 'cô vươn tay đóng nắp quá muộn', ...NHA, tam: [HA, 'hop'], phong: [1.15, 1.35],
    ha: {...HA_DAT_BAT, tayT: [[0, 8], [0.6, 80], [1.7, 70]], giat: [0], bieu: 'lo'},
    nguoi: {hop: {rung: [[0.7, 12, 0.5]]}, dong: {nhin: 1, nhinY: 0.8}}}),
];
export const Canh12: React.FC = () => <CanhNhip dan={DAN12} nhip={NHIP12} mo={[false, false]} />;

// ======================================================================== cảnh 13: hộp biên lai
const DAN12_CUOI = ketThuc(DAN12, NHIP12);
const DAN13: DanCanh = {
  ...DAN12_CUOI,
  vat: {...DAN12_CUOI.vat, hop: {...DAN12_CUOI.vat!.hop!, C: HopGoHe}},
};

// @@canh 13
export const NHIP13: Nhip[] = [
  canVat({neo: 'Trong hộp là một xấp biên lai', ten: 'xấp giấy cũ biên lai và giấy nợ', nen: NEN_NHA, phong: [1.0, 1.06], tam: [960, 600], vat: [{loai: 'node', node: <HopGiayMo />}]}),
  canVat({neo: 'Tờ trên cùng viết tay', ten: 'tờ biên lai viết tay', nen: NEN_NHA, phong: [1.0, 1.04], vat: [{loai: 'node', node: <BienLaiCan />}]}),
  canVat({neo: 'Tờ trên cùng viết tay', lech: 1.3, ten: 'con dấu đỏ Tần Thị', nen: NEN_NHA, phong: [1.08, 1.16], tam: [1120, 690], vat: [{loai: 'node', node: <BienLaiCan />}]}),
  canVat({neo: 'Số tiền hai mươi triệu đồng', ten: 'đọc số tiền và người nhận', nen: NEN_NHA, phong: [1.04, 1.1], tam: [900, 460], vat: [{loai: 'node', node: <BienLaiCan />}]}),
  canVat({neo: 'Chữ ký bên dưới', ten: 'nhận nét chữ run của cô', nen: NEN_NHA, phong: [1.15, 1.25], tam: [1050, 650], vat: [{loai: 'node', node: <BienLaiCan />}]}),
  canVat({neo: 'Tôi nhìn ngày ký', ten: 'tìm ngày ký ở cuối tờ', nen: NEN_NHA, phong: [1.2, 1.3], tam: [850, 770], vat: [{loai: 'node', node: <BienLaiCan />}]}),
  canVat({neo: 'Ngày hai mươi tám tháng chín', ten: 'ngày hai mươi tám tháng chín', nen: NEN_NHA, phong: [1.25, 1.34], tam: [850, 770], vat: [{loai: 'node', node: <BienLaiCan />}], them: [{loai: 'mach', nhip: 40}]}),
  canVat({neo: 'Ba ngày trước đêm hàn y', ten: 'ba ngày trước khi cha ra đi', nen: NEN_NHA, phong: [1.3, 1.4], tam: [850, 770], vat: [{loai: 'node', node: <BienLaiCan />}], them: [{loai: 'mach', nhip: 36}]}),
  canMat({neo: 'Ba ngày trước đêm hàn y', lech: 1.5, ten: 'Đồng tính ngày', ai: DONG, phong: [2.0, 2.15], nguoi: {dong: {bieu: 'lo', nhinY: 0.5}}}),
  haDung({neo: 'Cô nhận tiền nhà họ Tần trước khi', ten: 'Đồng hỏi cô nhận để làm gì', ...NHA, tam: [DONG, HA], phong: [1.2, 1.3],
    ha: {...HA_DAT_BAT, bieu: 'lo'}, nguoi: {dong: {noi: ['Cô nhận tiền nhà họ Tần trước khi', 'Cô nhận để làm gì?'], bieu: 'dutKhoat', nhin: 1}}}),
  haDung({neo: 'Cô Hà không trả lời', ten: 'cô Hà không trả lời', ...NHA, tam: [HA], phong: [1.8, 1.95], an: [DONG],
    ha: {...HA_DAT_BAT, bieu: 'nham'}}),
];
export const Canh13: React.FC = () => <CanhNhip dan={DAN13} nhip={NHIP13} mo={[false, false]} />;

// ======================================================================== cảnh 14: cô Hà quỳ và thú tội
const DAN14: DanCanh = ketThuc(DAN13, NHIP13);
const QUY = (cui: number) => ({cui, nhinY: 0.8, bieu: 'buon' as const});

// @@canh 14
export const NHIP14: Nhip[] = [
  dungNoi({neo: 'Cô quỳ xuống nền nhà', ten: 'cô quỳ xuống hai tay chống đất', ...NHA, tam: [DONG, HA], phong: [1.05, 1.12],
    doi: {ghe: {an: true}, ha: {tu: 'quy', y: Y, cam: {P: null, T: null}}}, giua: <HaiTayChongDat />,
    nguoi: {ha: {...QUY(0.65), nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_NHA]}),
  canMat({neo: 'Cô Hà nghẹn giọng', ten: 'cô nghẹn giọng thú nợ', ai: HA, phong: [1.95, 2.1],
    nguoi: {ha: {noi: ['Cô Hà nghẹn giọng'], bieu: 'buon', nhin: -1}}}),
  hoiUc({kieu: 'bong', neo: 'Hồi ấy cô đánh bài', ten: 'đánh bài ở sòng nhà họ Tần, thua hai mươi triệu', ...NHA, quanh: HA, tam: [DONG, HA], phong: [1.1, 1.18], dx: -300, dy: -250, r: 190,
    giua: <HaiTayChongDat />, noi: <SongBacBong />, nguoi: {ha: {...QUY(0.6), noi: ['Hồi ấy cô đánh bài'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}}),
  canMat({neo: 'Hồi ấy cô đánh bài', lech: 2.4, ten: 'cô sợ họ lấy mạng', ai: HA, phong: [1.95, 2.1],
    nguoi: {ha: {bieu: 'lo', run: true, nhin: -1}}}),
  hoiUc({kieu: 'khung', neo: 'Đêm hai mươi tám tháng chín', ten: 'thầy Thạch đến tìm cô', nenKy: NEN_NHA, canh: <ThayTimHa />, tam: [960, 650], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Ông ta nói nợ xóa sạch', ten: 'nợ xóa sạch chỉ cần ký một tờ biên lai', nenKy: NEN_NHA, canh: <ThayDuaBienLai />, tam: [960, 650], phong: [1.0, 1.1]}),
  dungNoi({neo: 'Chỉ ký thôi sao cô', ten: 'Đồng hỏi chỉ ký thôi sao', ...NHA, tam: [DONG], phong: [1.45, 1.55],
    nguoi: {dong: {noi: ['Chỉ ký thôi sao cô?'], nhin: 1, bieu: 'lo'}, ha: {...QUY(0.6), nhin: -1}}}),
  dungNoi({neo: 'Còn phải nói giờ sinh của con', ten: 'còn phải nói giờ sinh và dấu riêng', ...NHA, tam: [HA], phong: [1.4, 1.52], giua: <HaiTayChongDat />, them: [DEN_NHA_TOI],
    nguoi: {ha: {...QUY(0.6), noi: ['Còn phải nói giờ sinh của con'], nhin: -1}, dong: {nhin: 1, bieu: 'buon'}}}),
  hoiUc({kieu: 'bong', neo: 'Rồi ông ta bắt cô tự tay chép', ten: 'cô tự tay chép ra giấy đỏ', ...NHA, quanh: HA, tam: [DONG, HA], phong: [1.12, 1.2], dx: -300, dy: -250, r: 190,
    giua: <HaiTayChongDat />, noi: <ChepGiayDoBong />, nguoi: {ha: {...QUY(0.6), noi: ['Rồi ông ta bắt cô tự tay chép'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}}),
  canVat({neo: 'Cô nói con cong ngón út', ten: 'ngón út cong bên tay trái', nen: NEN_NHA, phong: [1.0, 1.06], vat: [{loai: 'node', node: <NgonUtDong />}]}),
  canMat({neo: 'Cô Hà ngẩng lên, nước mắt', ten: 'cô ngẩng lên nước mắt chảy dọc má', ai: HA, phong: [2.0, 2.14],
    nguoi: {ha: {bieu: 'khoc', nhin: -1, nhinY: -0.25, cui: [[0, 0.65], [0.8, 0.1]]}}}),
  hoiUc({kieu: 'bong', neo: 'Sổ hộ tịch chỉ có ngày sinh', ten: 'sổ hộ tịch chỉ có ngày sinh', ...NHA, quanh: HA, tam: [DONG, HA], phong: [1.1, 1.18], dx: -300, dy: -250, r: 190,
    noi: <SoHoTichBong />, nguoi: {ha: {...QUY(0.3), noi: ['Sổ hộ tịch chỉ có ngày sinh'], nhin: -1}, dong: {nhin: 1}}}),
  dungNoi({neo: 'Chỉ người nhà mới biết', ten: 'chỉ người nhà mới biết giờ sinh', ...NHA, tam: [DONG, HA], phong: [1.15, 1.25], doi: {dong: {x: 740}}, giua: <HaiTayChongDat />,
    nguoi: {ha: {...QUY(0.55), noi: ['Chỉ người nhà mới biết'], nhin: -1}, dong: {nhin: 1, bieu: 'buon'}}}),
  canMat({neo: 'Thầy ấy bảo chữ ký của cô', ten: 'cô tin lời thầy', ai: HA, phong: [1.95, 2.1],
    nguoi: {ha: {noi: ['Thầy ấy bảo chữ ký của cô'], bieu: 'khoc', nhin: -1}}}),
  canVat({neo: 'Nhưng tờ biên lai gốc họ giữ', ten: 'tờ trong hộp chỉ là bản sao', nen: NEN_NHA, phong: [1.0, 1.06], vat: [{loai: 'node', node: <HopGiayMo />}]}),
  canVat({neo: 'Nợ trên giấy thì xóa được', ten: 'bàn tay đã ký thì họ nắm cả đời', nen: NEN_NHA, phong: [1.0, 1.06], vat: [{loai: 'node', node: <HaiTaySiet />}], them: [{loai: 'mach', nhip: 38}]}),
  dungNoi({neo: 'Họ cần ngày sinh của con để làm gì', ten: 'Đồng hỏi họ cần ngày sinh làm gì', ...NHA, tam: [DONG], phong: [1.5, 1.6],
    nguoi: {dong: {noi: ['Họ cần ngày sinh của con để làm gì hả cô?'], nhin: 1, bieu: 'dutKhoat'}, ha: {...QUY(0.6), nhin: -1}}}),
  dungNoi({neo: 'Mười năm trước họ chọn một người', ten: 'mười năm trước họ chọn một người trước con', ...NHA, tam: [HA], phong: [1.45, 1.55], giua: <HaiTayChongDat />,
    nguoi: {ha: {...QUY(0.5), noi: ['Mười năm trước họ chọn một người'], nhin: -1}, dong: {nhin: 1}}}),
  hoiUc({kieu: 'bong', neo: 'Một cô hầu trong phủ', ten: 'cô hầu Kiều Hạnh cùng giờ sinh', ...NHA, quanh: HA, tam: [DONG, HA], phong: [1.12, 1.18], dx: -300, dy: -250, r: 190,
    giua: <HaiTayChongDat />, noi: <HanhBong />, nguoi: {ha: {...QUY(0.5), noi: ['Một cô hầu trong phủ'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}}),
  hoiUc({kieu: 'bong', neo: 'Họ định làm lễ vào đêm hàn y', ten: 'định làm lễ vào đêm hàn y nhưng hỏng', ...NHA, quanh: HA, tam: [DONG, HA], phong: [1.1, 1.18], dx: -300, dy: -250, r: 190,
    giua: <HaiTayChongDat />, noi: <KieuLeBong />, nguoi: {ha: {...QUY(0.5), noi: ['Họ định làm lễ vào đêm hàn y'], nhin: -1}, dong: {nhin: 1}}}),
  hoiUc({kieu: 'khung', neo: 'Con bé chìm dưới hồ', ten: 'Kiều Hạnh chìm dưới hồ sau phủ', nenKy: NEN_SONG, canh: <HanhBenHo />, tam: [1150, 650], phong: [1.0, 1.1]}),
  dungNoi({neo: 'Họ bảo nó dại dột', ten: 'họ bảo nó dại dột', ...NHA, tam: [HA], phong: [1.5, 1.62], them: [DEN_NHA_LANH], giua: <HaiTayChongDat />,
    nguoi: {ha: {...QUY(0.55), bieu: 'khoc', noi: ['Họ bảo nó dại dột'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}}),
  canMat({neo: 'Tôi lặng đi', ten: 'Đồng lặng đi khi nghe tên Kiều Hạnh', ai: DONG, phong: [2.0, 2.14], nguoi: {dong: {bieu: 'lo', nhin: 1}}}),
  hoiUc({kieu: 'khung', neo: 'Tôi chỉ nghe nhắc đến cái tên ấy', ten: 'cha nói khẽ với bác Lương về cô bé tội nghiệp', nenKy: NEN_TIEM_KY, canh: <ChaVaLuong />, tam: [960, 650], phong: [1.0, 1.08]}),
  canMat({neo: 'Tôi chỉ nghe nhắc đến cái tên ấy', lech: 3.8, ten: 'Đồng nhớ lời cha rất khẽ', ai: DONG, phong: [1.95, 2.08], nguoi: {dong: {bieu: 'buon', nhin: 1}}}),
  dungNoi({neo: 'Lễ hỏng nên họ lục sổ cả huyện', ten: 'lễ hỏng nên họ lục sổ ra tên con', ...NHA, tam: [DONG, HA], phong: [1.15, 1.24], doi: {dong: {x: 760}}, them: [DEN_NHA_LANH], giua: <HaiTayChongDat />,
    nguoi: {ha: {...QUY(0.55), noi: ['Lễ hỏng nên họ lục sổ cả huyện'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}}),
  canMat({neo: 'Cô thú với cha con ngay đêm ấy', ten: 'cô thú với cha ngay đêm ấy', ai: HA, phong: [1.95, 2.1],
    nguoi: {ha: {noi: ['Cô thú với cha con ngay đêm ấy'], bieu: 'khoc', nhin: -1}}}),
  hoiUc({kieu: 'khung', neo: 'Cha con không mắng cô', ten: 'cha không mắng, chỉ ngồi lặng', nenKy: NEN_TIEM_KY, canh: <ChaNgoiLang />, tam: [960, 650], phong: [1.0, 1.08]}),
  dungNoi({neo: 'Rồi sau đám cháy thì sao ạ', ten: 'Đồng hỏi rồi sau đám cháy thì sao', ...NHA, tam: [DONG], phong: [1.5, 1.6], them: [DEN_NHA_LANH],
    nguoi: {dong: {noi: ['Rồi sau đám cháy thì sao ạ'], nhin: 1, bieu: 'lo'}, ha: {...QUY(0.6), nhin: -1}}}),
  hoiUc({kieu: 'bong', neo: 'Họ gửi tiền cho cô mỗi năm', ten: 'mỗi năm họ gửi tiền để cô nhớ còn nợ', ...NHA, quanh: HA, tam: [DONG, HA], phong: [1.12, 1.2], dx: -300, dy: -250, r: 190,
    giua: <HaiTayChongDat />, noi: <BienLaiNho />, nguoi: {ha: {...QUY(0.6), noi: ['Họ gửi tiền cho cô mỗi năm'], nhin: -1}, dong: {nhin: 1, bieu: 'buon'}}}),
  hoiUc({kieu: 'khung', neo: 'Mỗi năm họ bắt cô lên thành phố', ten: 'mỗi năm lên thành phố đứng xa nhìn con', nenKy: NEN_PHO, canh: <HaNhinTu />, tam: [960, 650], phong: [1.0, 1.1]}),
  canMat({neo: 'Mỗi năm họ bắt cô lên thành phố', lech: 3.6, ten: 'Đồng nghe cô nhìn mình từ xa', ai: DONG, phong: [1.95, 2.08], nguoi: {dong: {bieu: 'buon', nhin: 1}}}),
  dungNoi({neo: 'Cô chưa dám lại gần lần nào', ten: 'cô chưa dám lại gần lần nào', ...NHA, tam: [HA], phong: [1.5, 1.62], them: [DEN_NHA_LANH], giua: <HaiTayChongDat />,
    nguoi: {ha: {...QUY(0.6), noi: ['Cô chưa dám lại gần lần nào'], nhin: -1}, dong: {nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Mười năm đến hạn', ten: 'mười năm đến hạn gọi con về', ...NHA, tam: [DONG, HA], phong: [1.15, 1.25], doi: {dong: {x: 740}}, them: [DEN_NHA_TOI], giua: <HaiTayChongDat />,
    nguoi: {ha: {...QUY(0.65), noi: ['Mười năm đến hạn'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}}),
  canMat({neo: 'Cô không dám không gọi', ten: 'cô không dám không gọi', ai: HA, phong: [1.95, 2.1],
    nguoi: {ha: {noi: ['Cô không dám không gọi'], bieu: 'khoc', nhin: -1}}}),
  dungNoi({neo: 'Tôi không đỡ cô dậy', ten: 'Đồng không đỡ cũng không bỏ đi', ...NHA, tam: [DONG, HA], phong: [1.05, 1.12], them: [DEN_NHA_TOI], giua: <HaiTayChongDat />,
    nguoi: {ha: {cui: 1, nhinY: 1, bieu: 'buon', nhin: -1}, dong: {nhin: 1, bieu: 'buon'}}}),
  canMat({neo: 'Tôi đứng đó, nhìn mái đầu bạc', ten: 'không thể hận không thể tha', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.65}}}),
  dungNoi({neo: 'Tôi đứng đó, nhìn mái đầu bạc', lech: 3.6, ten: 'cũng không thể bỏ mặc cô', ...NHA, tam: [DONG, HA], phong: [1.08, 1.18], giua: <HaiTayChongDat />, chuyen: {ra: 'den', dai: 0.8},
    nguoi: {ha: {cui: 1, nhinY: 1, bieu: 'buon', nhin: -1}, dong: {nhin: 1, bieu: 'buon'}}}),
];
export const Canh14: React.FC = () => <CanhNhip dan={DAN14} nhip={NHIP14} mo={[false, false]} />;
