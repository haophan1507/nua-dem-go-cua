// Chương 4 ld001 bản nét phẳng: rời phủ Tần, hỏi chuyện ở nhà cô Hà và biên lai trước đám cháy một tháng.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {Den, Lua, Tro, Vat} from '../../../hoat-hinh/hieu-ung';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {NguoiPhang, type BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {BatThuoc, DenDau, GheGo, PhongBiNen, ToCatHangMa} from '../../../hoat-hinh/phang/dao-cu';
import {CanhNhip, ketThuc, useNhip, type DanCanh, type Khoang, type Nhip, type NhipChung, type Noi, type Tg, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc, type ThamDungNoi} from '../../../hoat-hinh/phang/khuon';
import {DOAN, type VaiPhang} from '../../../hoat-hinh/phang/vai';
import type {TuThe} from '../../../hoat-hinh/phang/ao';

const DONG = 'dong';
const HA = 'ha';
const LUONG = 'luong';
const QG = 'qg';
const KIEU = 'kieu';
const Y = 1030;
const LOC = 'blur(1.4px) saturate(0.78) contrast(0.92)';
const NEN_KHO = 'kho/nen/nen-kho-dem.webp';
const NEN_TIEM_KY = 'kho/nen/nen-tiem-hang-ma-dem.webp';
const NEN_PHO = 'kho/nen/nen-pho-tran-ngay.webp';
const NEN_SAN_NHA = 'kho/nen/nen-san-nha-que-ngay.webp';
const NEN_BEP = 'kho/nen/nen-bep-dem.webp';
const NEN_NHA = 'kho/nen/nen-gian-tho-dem.webp';
const NEN_NGO = 'kho/nen/nen-nha-ong-ngay.webp';
const NEN_CONG = 'kho/nen/nen-san-dinh-ngay.webp';
const KHO = {nen: NEN_KHO, gio: 'dem' as const, loc: LOC};
const PHO = {nen: NEN_PHO, gio: 'ngay' as const, loc: 'blur(1.4px) saturate(0.65) brightness(0.9) contrast(0.94)'};
const NHA = {nen: NEN_NHA, gio: 'ngay' as const, loc: 'blur(1.4px) saturate(0.72) brightness(1.6) contrast(0.9)'};
const SAN_NHA = {nen: NEN_SAN_NHA, gio: 'ngay' as const, loc: 'blur(1.4px) saturate(0.72) contrast(0.94)'};
const DEN_TREN: Them = {loai: 'den', x: 960, y: 240, r: 730, mau: 'rgba(255,165,65,0.85)', muc: 0.5, seed: 'kho-tren-c4'};
const KIEU_DO: Them = {loai: 'den', x: 1300, y: 760, r: 520, mau: 'rgba(230,40,30,0.5)', muc: 0.3, seed: 'kho-do-c4'};
const DEN_CAM: Them = {loai: 'den', x: 930, y: 760, r: 400, mau: 'rgba(255,170,70,0.9)', muc: 0.45, seed: 'den-cam-c4'};
const DEN_NHA: Them = {loai: 'den', x: 960, y: 520, r: 650, mau: 'rgba(255,190,110,0.65)', muc: 0.24, seed: 'nha-ha-c4'};

// Cô Hà vẫn dùng vai phụ nữ trung niên, nhưng già hơn sau mười năm: tóc bạc, má hóp và nếp mắt sâu.
const VAI_HA: VaiPhang = {
  ...DOAN['dv-phu-nu-trung-nien-gia'],
  dang: {...DOAN['dv-phu-nu-trung-nien-gia'].dang, rong: 0.98},
};
const VAI_THAY: VaiPhang = {
  ...DOAN['dv-thay-cung'],
  ten: 'Thầy Thạch, đạo bào xám tro, mũ vải',
  ao: {...DOAN['dv-thay-cung'].ao, mau: '#625f67', phu: '#77727a'},
  mauMu: '#403c43',
};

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
  const a = atCanh('Cô Hà cố vươn tay');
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

// Cận bàn tay già đặt lên vai Đồng; vẫn là tay tròn, chỉ thêm vài nét gân trên mu bàn tay.
const TayTrenVai: React.FC = () => (
  <>
    <AbsoluteFill style={{background: 'linear-gradient(150deg, transparent 35%, #2e3452 36%, #2e3452 75%, #20263f 76%)'}} />
    <TayTronCan x={965} y={475} s={0.46} xoay={-72} da="#d9a77f" mauTay="#8d8d94" seed="tay-luong-vai" />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <path d="M 928 445 Q 954 458 980 493 M 944 430 Q 969 449 995 480 M 913 463 Q 935 475 951 501" fill="none" stroke="#8f664f" strokeWidth={5} strokeLinecap="round" opacity={0.65} />
    </svg>
  </>
);

const TayLenVai: React.FC = () => {
  const f = useCurrentFrame();
  const {at} = useNhip();
  const len = interpolate(f, [at('Một bàn tay già'), at('Một bàn tay già') + 14], [260, 0], {...clamp, easing: ease});
  return <TayTronCan x={720 - len} y={880 - len * 0.6} s={0.8} xoay={-60} da="#d9a77f" mauTay="#8d8d94" seed="tay-luong-vai" />;
};
const ThemTayLenVai: Them = {loai: 'C', C: TayLenVai, lop: 'man'};
const NuocMatLuong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {[875, 1045].map((x, k) => {
        const y = 545 + ((f * 1.4 + k * 60) % 135);
        const o = Math.sin(Math.PI * ((f * 1.4 + k * 60) % 135) / 135);
        return <path key={x} d={`M ${x} ${y - 22} Q ${x - 10} ${y} ${x} ${y + 12} Q ${x + 10} ${y} ${x} ${y - 22} Z`} fill="#b9d9e8" opacity={o * 0.78} />;
      })}
    </svg>
  );
};
const ThemNuocMatLuong: Them = {loai: 'C', C: NuocMatLuong, lop: 'man'};
const MoiRunLuong: React.FC = () => {
  const f = useCurrentFrame();
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}><ellipse cx={960} cy={663} rx={17} ry={5 + Math.abs(Math.sin(f * 1.3)) * 8} fill="#5d1c1f" stroke="#1b1414" strokeWidth={5} /></svg>;
};
const ThemMoiRunLuong: Them = {loai: 'C', C: MoiRunLuong, lop: 'man'};
const TayUpMatHa: React.FC = () => {
  const f = useCurrentFrame();
  const len = interpolate(f, [0, 8], [120, 0], {...clamp, easing: ease});
  return (
    <>
      <TayTronCan x={885 - len * 0.25} y={720 + len} s={0.72} xoay={-34} tuDuoi da="#f5d5b8" mauTay="#d9cfae" seed="ha-up-mat-trai" />
      <TayTronCan x={1035 + len * 0.25} y={720 + len} s={0.72} xoay={34} tuDuoi da="#f5d5b8" mauTay="#d9cfae" seed="ha-up-mat-phai" />
    </>
  );
};
const ThemUpMatHa: Them = {loai: 'C', C: TayUpMatHa, lop: 'man'};

// Thầy Thạch chỉ đi ngang ngõ ở xa, túi vải lắc theo tay; nắm tóc chỉ đọc rõ ở nhịp cận túi.
const ThayDiNgo: React.FC<{tuX: number; denX: number}> = ({tuX, denX}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const x = interpolate(f, [0, dur], [tuX, denX], {...clamp, easing: ease});
  return <NguoiPhang x={x} y={Y} s={0.92} vai={VAI_THAY} seed="thay-ngo-c4" quay={-0.65} nhin={-1} tayP={22 + Math.sin(f / 7) * 10} cam={{P: <TuiVai den toc />, xoayTheoTay: true}} />;
};
const TuiTocCan: React.FC = () => <TayTronCan x={960} y={430} s={0.55} tuDuoi da="#d9a77f" mauTay="#625f67" seed="tui-toc-can"><TuiVai den toc /></TayTronCan>;

// Các mảnh hồi ức trong chương, cùng nét phẳng và tông nâu cũ của hai chương trước.
const AoGiay: React.FC = () => <path d="M -45 -70 L -15 -88 L 0 -72 L 15 -88 L 45 -70 L 70 -25 L 42 -8 L 30 -30 L 30 55 L -30 55 L -30 -30 L -42 -8 L -70 -25 Z" fill="#d8cdb4" stroke="#1b1414" strokeWidth={6} strokeLinejoin="round" />;
const DotAoGiayBong: React.FC = () => <><svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(230 250) scale(1.2)"><AoGiay /></g><path d="M 145 405 Q 130 350 180 320 Q 170 365 210 330 Q 205 375 230 345 Q 250 300 270 350 Q 300 320 305 370 Q 340 350 325 405 Z" fill="#e88535" opacity={0.9} /><path d="M 185 405 Q 180 370 215 355 Q 225 385 245 360 Q 275 385 265 405 Z" fill="#ffd37a" /></svg><Lua x={230} y={390} rong={105} muc={0.8} seed="ao-giay-han-y" /><Tro so={12} seed="tro-ao-giay" vung={[120, 120, 340, 390]} mau="rgba(255,190,110,0.8)" /></>;
const KieuChayBong: React.FC = () => <Vat src="ld001/kieu-hoa.webp" x={230} y={430} cao={340} loc="brightness(0.85) saturate(0.85)" />;
const KieuNguyen: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300 * s, height: 400 * s, overflow: 'hidden'}}><Img src={staticFile('ld001/kieu-hoa.webp')} style={{position: 'absolute', left: 0, top: 0, width: 640 * s}} /></div>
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
const TienHangNamBong: React.FC = () => <><NguoiPhang x={125} y={430} s={0.62} vai="dv-phu-nu-trung-nien" seed="ha-tra-tien-bong" quay={0.5} nhin={1} tayP={55} cam={{P: <PhongBiNen />}} /><NguoiPhang x={340} y={430} s={0.52} vai="dv-co-gai-tre" seed="dong-nho-tien-bong" lat quay={-0.5} nhin={-1} bieu={[[0, 'buon']]} /></>;
const TienHangNam: React.FC = () => <><NguoiPhang x={620} y={Y} s={1.2} vai="dv-phu-nu-trung-nien" seed="ha-tra-tien" quay={0.6} nhin={1} tayP={58} cam={{P: <PhongBiNen />}} /><NguoiPhang x={1120} y={Y} s={1.0} vai="dv-co-gai-tre" seed="dong-nho-tien" lat quay={-0.6} nhin={-1} bieu={[[0, 'buon']]} tayP={48} /></>;
const HocNghe: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(730 1030)"><GheGo lung="T" s={1.2} /></g><g transform="translate(1210 990)"><BanGo /></g><g transform="translate(1210 760) scale(1.3)"><PhongBiNen /></g></svg>
    <NguoiPhang x={730} y={Y - 56 * 1.2} s={1.2} vai="dv-co-gai-tre" tu="ngoi" seed="dong-hoc-nghe" quay={0.6} nhin={1} nhinY={0.7} tayP={50} tayT={42} cam={{P: <ToCatHangMa />}} />
  </>
);

// Bác Lương câm: hai nhịp ra hiệu dùng mặt và bàn tay tròn, tuyệt đối không truyền khoảng `noi`.
const LuongRaHieu: React.FC<{chi?: boolean}> = ({chi = false}) => {
  const {moc, khoang} = useNhip();
  return <NguoiPhang x={340} y={Y} s={1.2} vai="dv-ong-cu" seed={chi ? 'luong-chi-ngoai' : 'luong-giat-dau'} quay={chi ? 0.75 : moc([[0, 0.75], [0.6, 0.35], [1.2, 0.75], [1.8, 0.35], [2.4, 0.75]], 0.75)} nhin={1} bieu={[[0, 'buon']]} tayP={chi ? 92 : moc([[0, 15], [0.7, 58], [1.3, 20], [2.0, 58], [2.7, 15]], 15)} run={chi ? [] : khoang([[0, 3]])} cam={{T: <g />, P: <g />}} />;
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
  const nhanNgay = interpolate(f, [atCanh('Biên lai này ký trước'), atCanh('Biên lai này ký trước') + 24], [0, 1], clamp);
  const dong = (neo: string): React.CSSProperties => ({clipPath: `inset(-10% ${100 - hien(neo) * 100}% -10% 0)`, opacity: hien(neo) > 0 ? 1 : 0});
  return (
    <>
      <div style={{position: 'absolute', left: 390, top: 150, width: 1140, height: 850, rotate: '1deg', background: 'linear-gradient(165deg, #f0e5c9, #d8c49a)', border: '7px solid #1b1414', boxShadow: '0 25px 65px rgba(0,0,0,0.55)', fontFamily: chuTay, color: '#211a16'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 55, textAlign: 'center', fontSize: 74, fontWeight: 700, ...dong('Tôi nhón lấy tờ trên cùng')}}>Biên lai</div>
        <div style={{position: 'absolute', left: 105, top: 245, fontSize: 57, fontWeight: 600, ...dong('Số tiền: hai mươi triệu đồng.')}}>Số tiền: hai mươi triệu đồng</div>
        <div style={{position: 'absolute', left: 105, top: 385, fontSize: 57, fontWeight: 600, ...dong('Người nhận: Mạc Hà.')}}>Người nhận: Mạc Hà</div>
        <div style={{position: 'absolute', left: 610, top: 535, fontSize: 64, fontWeight: 600, rotate: '-5deg', color: '#44352d', ...dong('Chữ ký bên dưới')}}>Mạc Hà</div>
        <div style={{position: 'absolute', left: 105, top: 730, fontSize: 58, fontWeight: 700, color: `rgb(${33 + 125 * nhanNgay}, ${26 - 8 * nhanNgay}, ${20 - 5 * nhanNgay})`, ...dong('Ngày mồng một tháng chín.')}}>Ngày mồng một tháng chín</div>
        <div style={{position: 'absolute', right: 90, bottom: 75, width: 180, height: 180, border: '8px solid rgba(175,35,35,0.85)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(175,35,35,0.85)', fontFamily: 'serif', fontSize: 37, fontWeight: 700, rotate: '-13deg', ...dong('Tôi nhón lấy tờ trên cùng')}}>TẦN THỊ</div>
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

// ======================================================================== cảnh 11: rời phủ Tần buổi sớm
const DAN11: DanCanh = {
  ...KHO, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 1000, lat: true, h: 1, cam: {T: 'denDau'}},
    qg: {vai: 'dv-quan-gia', x: 1480, h: -1, phu: true},
  },
  vat: {
    kieu: {src: 'ld001/kieu-hoa.webp', x: 1300, y: Y, cao: 640, bong: 820, loc: 'brightness(0.85) saturate(0.9)'},
    giayBac: {C: DongGiay, x: 330, y: Y},
  },
};

// @@canh 11
export const NHIP11: Nhip[] = [
  dungNoi({neo: 'Sáng hôm sau, quản gia mở cửa kho', ten: 'quản gia mở kho mặt tỉnh bơ', ...KHO, tam: [DONG, QG], phong: [1.08, 1.14],
    nguoi: {qg: {tayT: [[0, 8], [0.8, 65], [2.2, 20]], nhin: -1}, dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Ông chủ dặn cô sang khách phòng', ten: 'quản gia truyền lời nghỉ cho lại sức', ...KHO, tam: [DONG, QG], phong: [1.18, 1.26],
    nguoi: {qg: {noi: ['Ông chủ dặn cô sang khách phòng'], nhin: -1}, dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Tôi gật đầu, cầm túi', ten: 'gật đầu cầm túi rồi bước đi', ...KHO, tam: [DONG], phong: [1.3, 1.4],
    doi: {dong: {cam: {T: <TuiVai />, P: <g />}}, qg: {an: true}},
    nguoi: {dong: {cui: [[0.1, 0], [0.5, 0.35], [1.0, 0]], bieu: 'thuong', nhin: 1}}, them: [DEN_TREN, KIEU_DO]}),
  diQua({neo: 'Tôi gật đầu, cầm túi', lech: 2.6, ten: 'bước ra khỏi phủ trời nhập nhoạng', ...PHO,
    doi: {kieu: {an: true}, giayBac: {an: true}, dong: {x: 120, y: Y, tu: 'dung'}},
    nguoi: {dong: {di: {x: 1450, tu: 0.1, den: 2.4}, nhin: 1, bieu: 'thuong'}},
    them: [{loai: 'tro', so: 16, mau: 'rgba(220,225,220,0.35)', seed: 'suong-som-c4', vung: [0, 500, 1920, 1050]}]}),
  canMat({neo: 'Một đêm không ngủ', ten: 'mắt khô sau một đêm không ngủ', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhinY: 0.45, nhin: 0.4}}}),
  diQua({neo: 'Tôi không đi về khách phòng', ten: 'rẽ đi tìm cô Hà', ...PHO,
    doi: {dong: {x: 250}}, nguoi: {dong: {di: {x: 850, tu: 0.1, den: 1.9}, nhin: 1, bieu: 'dutKhoat'}}}),
  hoiUc({kieu: 'bong', neo: 'Hàn y là ngày mồng một', ten: 'đốt áo giấy gửi người đã khuất', ...PHO, quanh: DONG, tam: [DONG], phong: [1.25, 1.35], dx: 300, dy: -250, r: 195,
    noi: <DotAoGiayBong />, nguoi: {dong: {bieu: 'buon', nhinY: -0.4}}}),
  hoiUc({kieu: 'khung', neo: 'Với nhà làm hàng mã', ten: 'đêm bận nhất năm là đêm cha mất', nenKy: NEN_TIEM_KY, canh: <ChaLamDemHanY />, tam: [960, 650], phong: [1.0, 1.1], chuyen: {ra: 'den', dai: 0.8}}),
];
export const Canh11: React.FC = () => <CanhNhip dan={DAN11} nhip={NHIP11} mo={[true, false]} />;

// ======================================================================== cảnh 12: nhà cô Hà
const DAN12: DanCanh = {
  ...NHA, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 640, lat: true, h: 1, an: true},
    ha: {vai: 'dv-phu-nu-trung-nien', x: 1320, y: Y - 56 * 1.2, tu: 'ngoi', h: -1, an: true, cam: {P: <BatThuoc />}},
    luong: {vai: 'dv-ong-cu', x: 340, h: 1, an: true},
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
  dungNoi({neo: 'Cô sống ở khu nhà thấp', ten: 'căn nhà hai gian sau chợ', ...SAN_NHA, an: [DONG, HA, LUONG], tam: [960, 600], tam1: [1250, 520], phong: [1.0, 1.06], giua: <ChiTietSanNha />}),
  dungNoi({neo: 'Cô sống ở khu nhà thấp', lech: 2.8, ten: 'mái ngói rêu và khóm cúc tàn', ...SAN_NHA, an: [DONG, HA, LUONG], tam: [700, 760], tam1: [500, 820], phong: [1.3, 1.45], giua: <ChiTietSanNha />}),
  haDung({neo: 'Cửa mở sẵn', ten: 'Đồng bước vào nhà cô Hà', ...NHA, tam: [DONG, HA], phong: [1.0, 1.08],
    doi: {ha: {an: false}, ban: {an: false}, ghe: {an: false}, hop: {an: false}, dong: {x: -120}},
    ha: HA_NGOI, nguoi: {dong: {di: {x: 640, tu: 0.1, den: 2.4, vao: true}, nhin: 1}}, them: [DEN_NHA]}),
  canVat({neo: 'Cửa mở sẵn', lech: 2.6, ten: 'mùi thuốc sắc nồng nặc', nen: NEN_BEP, locNen: 'blur(10px) brightness(1.65) saturate(0.72)', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <BatTrenBan />}],
    them: [{loai: 'mui', tu: 0, x0: 960, y0: 560, x1: 960, y1: 170, mau: 'rgba(220,220,205,0.55)', day: 7, so: 3, bien: 25, mo: 0.7}]}),
  canMat({neo: 'Cửa mở sẵn', lech: 5.6, ten: 'mùi cam thảo rễ đắng và tiền cũ', ai: DONG, phong: [1.9, 2.05],
    nguoi: {dong: {bieu: 'ngui', ngui: [[0, 3.0]], nhin: 0.4}},
    them: [{loai: 'mui', tu: 0, x0: 200, y0: 850, x1: 900, y1: 670, mau: 'rgba(190,170,115,0.5)', day: 5, so: 2, bien: 18, mo: 0.65}, {loai: 'mui', tu: 0.3, x0: 1700, y0: 850, x1: 1020, y1: 670, mau: 'rgba(120,105,85,0.5)', day: 5, so: 2, bien: 18, mo: 0.65}]}),
  haDung({neo: 'Cô ngồi bên bàn', ten: 'cô cầm bát thuốc tay run', ...NHA, tam: [HA], phong: [1.55, 1.68], an: [DONG, LUONG], ha: {...HA_NGOI, run: [[0, 2.1]]}, them: [DEN_NHA]}),
  haDung({neo: 'Nghe tiếng chân tôi', ten: 'cô ngẩng đầu nhìn Đồng', ...NHA, tam: [DONG, HA], phong: [1.15, 1.23],
    ha: {...HA_NGOI, nhinY: [[0, 0.8], [0.7, 0]], bieu: 'lo'}, nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_NHA]}),
  haDung({neo: 'Mười năm không gặp', ten: 'mười năm cô Hà già đi', ...NHA, tam: [HA], phong: [1.8, 1.95], an: [DONG, LUONG], ha: HA_NGOI}),
  haDung({neo: 'Mười năm không gặp', lech: 2.4, ten: 'má hóp mắt trũng tóc bạc', ...NHA, tam: [HA], phong: [2.0, 2.12], an: [DONG, LUONG], ha: {...HA_NGOI, bieu: 'buon'}}),
  haDung({neo: 'Cô nhìn tôi và tôi thấy', ten: 'ánh mắt đầu tiên nhẹ nhõm', ...NHA, tam: [DONG, HA], phong: [1.25, 1.35], ha: {...HA_NGOI, bieu: 'thuong'}, nguoi: {dong: {nhin: 1, bieu: 'buon'}}}),
  haDung({neo: 'Cô nhìn tôi và tôi thấy', lech: 2.2, ten: 'ngay sau đó là sợ', ...NHA, tam: [HA], phong: [1.85, 2.0], an: [DONG, LUONG], ha: {...HA_NGOI, bieu: 'so', run: true}}),
  haDung({neo: 'Đồng, cô nói', ten: 'cô hỏi sao con ở đây', ...NHA, tam: [DONG, HA], phong: [1.2, 1.28],
    ha: {...HA_NGOI, noi: ['Đồng, cô nói.', 'Sao con ở đây?', 'Con đang ở phủ Tần mà.'], bieu: 'lo'}, nguoi: {dong: {nhin: 1}}}),
  haDung({neo: 'Con muốn hỏi chuyện đêm hàn y', ten: 'Đồng hỏi chuyện đêm hàn y', ...NHA, tam: [DONG, HA], phong: [1.28, 1.36],
    ha: HA_NGOI, nguoi: {dong: {noi: ['Con muốn hỏi chuyện đêm hàn y'], bieu: 'dutKhoat', nhin: 1}}}),
  haDung({neo: 'Cô đặt bát thuốc xuống', ten: 'bát va vào bàn thuốc sánh ra', ...NHA, tam: [HA, 'ban'], phong: [1.1, 1.22],
    doi: {bat: {an: false}, vet: {an: false}}, ha: {...HA_DAT_BAT, tayP: [[0, 48], [1.0, 20]]},
    nguoi: {bat: {rung: [[0.8, 12, 0.8]]}, vet: {mo: [[0, 0], [1.5, 1]]}, dong: {nhin: 1, nhinY: 0.6}},
    them: [{loai: 'chu', chu: 'cạch', tu: 0.8, den: 1.8, x: 1100, y: 790, co: 64, mau: '#d7cdb8'}]}),
  haDung({neo: 'Đừng, con đừng nhắc chuyện ấy nữa', ten: 'cô ngăn đừng nhắc chuyện ấy', ...NHA, tam: [HA], phong: [1.8, 1.95], an: [DONG, LUONG],
    ha: {...HA_DAT_BAT, noi: ['Đừng, con đừng nhắc chuyện ấy nữa.'], bieu: 'so'}}),
  canMat({neo: 'Cô Hà, tôi nói', ten: 'Đồng nói giọng chùng cha con mất', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {noi: ['Cô Hà, tôi nói', 'Cha con mất trong đám cháy.'], bieu: 'buon', nhin: 1}}}),
  haDung({neo: 'Cô bảo con rằng ông không kịp chạy', ten: 'Đồng nhắc lời cô kể cũ', ...NHA, tam: [DONG, HA], phong: [1.3, 1.38],
    ha: HA_DAT_BAT, nguoi: {dong: {noi: ['Cô bảo con rằng ông không kịp chạy.'], bieu: 'buon', nhin: 1}}}),
  hoiUc({kieu: 'bong', neo: 'Nhưng con vừa thấy chiếc kiệu', ten: 'kiệu cháy dở và chữ của cha', ...NHA, quanh: DONG, tam: [DONG, HA], phong: [1.15, 1.24], dx: 300, dy: -330, r: 200,
    an: [HA], giua: <CoHa {...HA_DAT_BAT} />, noi: <KieuChayBong />, nguoi: {dong: {noi: ['Nhưng con vừa thấy chiếc kiệu'], bieu: 'lo', nhin: 1}}}),
  canMat({neo: 'Nhưng con vừa thấy chiếc kiệu', lech: 2.6, ten: 'con cần biết', ai: DONG, phong: [2.0, 2.16],
    nguoi: {dong: {noi: ['Nhưng con vừa thấy chiếc kiệu', 'Con cần biết.'], bieu: 'dutKhoat', nhin: 1}}}),
  haDung({neo: 'Cô Hà nhìn tôi', ten: 'môi cô run nhìn Đồng', ...NHA, tam: [HA], phong: [1.85, 2.0], an: [DONG, LUONG], ha: {...HA_DAT_BAT, bieu: 'so', run: [[0, 1.7]]}}),
  canVat({neo: 'Cô nắm hai tay vào nhau', ten: 'hai tay siết đến trắng bệch', nen: NEN_NHA, phong: [1.0, 1.05], vat: [{loai: 'node', node: <HaiTaySiet />}]}),
  canVat({neo: 'Cô nắm hai tay vào nhau', lech: 2.5, ten: 'bát thuốc nguội tay chậm rãi thả', nen: NEN_NHA, phong: [1.04, 1.1], vat: [{loai: 'node', node: <HaiTaySiet tha />}]}),
  haDung({neo: 'Cô kể.', ten: 'cô kể như đi trên cầu mục', ...NHA, tam: [HA], phong: [1.6, 1.75], an: [DONG, LUONG],
    ha: {...HA_DAT_BAT, noi: ['Cô kể.', 'Nhưng cô kể như người đi trên cầu mục'], nhinY: 0.4}}),
  hoiUc({kieu: 'bong', neo: 'Cô nói cha tôi đã quen biết', ten: 'cha làm thợ riêng cho nhà Tần', ...NHA, quanh: HA, tam: [DONG, HA], phong: [1.15, 1.22], dx: -330, dy: -330, r: 190,
    an: [HA], giua: <CoHa {...HA_DAT_BAT} noi={['Cô nói cha tôi đã quen biết']} />, noi: <ChaLamBong />, nguoi: {dong: {nhin: 1, bieu: 'buon'}}}),
  hoiUc({kieu: 'khung', neo: 'Hồi ấy, ông Tần đặt', ten: 'ông Tần đặt kiệu gấp dịp hàn y', nenKy: NEN_TIEM_KY, canh: <ChaLamKieu />, tam: [1000, 650], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Ông làm không kịp', ten: 'thức nhiều đêm rồi đèn dầu đổ', nenKy: NEN_TIEM_KY, canh: <DenDoChay />, tam: [960, 650], phong: [1.0, 1.1]}),
  haDung({neo: 'Cô nói đến đó thì ngừng lại', ten: 'cô ngừng lại nuốt nước bọt', ...NHA, tam: [HA], phong: [1.85, 2.0], an: [DONG, LUONG],
    ha: {...HA_DAT_BAT, bieu: 'so', nhinY: 0.7, cui: [[0.4, 0], [0.9, 0.2], [1.5, 0]]}}),
  haDung({neo: 'Sau đó thì sao?', ten: 'Đồng hỏi cô kể tiếp', ...NHA, tam: [DONG, HA], phong: [1.2, 1.3],
    ha: {...HA_DAT_BAT, noi: ['Sau đó nhà họ Tần giúp.', 'Họ lo ma chay.']}, nguoi: {dong: {noi: ['Sau đó thì sao?'], nhin: 1, bieu: 'lo'}}}),
  haDung({neo: 'Họ gửi tiền cho cô nuôi con', ten: 'mỗi năm gửi tiền một lần', ...NHA, tam: [DONG, HA], phong: [1.3, 1.38],
    ha: {...HA_DAT_BAT, noi: ['Họ gửi tiền cho cô nuôi con.', 'Mỗi năm một lần.']}, nguoi: {dong: {nhin: 1, bieu: 'buon'}}}),
  canMat({neo: 'Tôi chợt nhớ', ten: 'Đồng chợt nhớ những khoản tiền', ai: DONG, phong: [1.95, 2.08], nguoi: {dong: {bieu: 'buon', nhinY: 0.5}}}),
  hoiUc({kieu: 'bong', neo: 'Tôi nhớ các khoản tiền', ten: 'cô đưa phong bì mỗi tháng Mười', ...NHA, quanh: DONG, tam: [DONG], phong: [1.25, 1.34], dx: 300, dy: -250, r: 195,
    an: [HA], giua: <CoHa {...HA_DAT_BAT} />, noi: <TienHangNamBong />, nguoi: {dong: {bieu: 'buon', nhinY: -0.3}}}),
  hoiUc({kieu: 'khung', neo: 'Tôi nhớ các khoản tiền', lech: 2.4, ten: 'tiền thợ nợ ơn cha cô chuyển giùm', nenKy: NEN_TIEM_KY, canh: <TienHangNam />, tam: [960, 650], phong: [1.05, 1.12]}),
  hoiUc({kieu: 'khung', neo: 'Tôi nhớ tôi đã đi học nghề', ten: 'học nghề thuê nhà bằng những khoản tiền', nenKy: NEN_TIEM_KY, canh: <HocNghe />, tam: [960, 650], phong: [1.0, 1.1]}),
  haDung({neo: 'Mỗi dịp hàn y, tôi nói', ten: 'Đồng nói đúng ngày hàn y', ...NHA, tam: [DONG, HA], phong: [1.25, 1.35],
    ha: {...HA_DAT_BAT, bieu: 'so'}, nguoi: {dong: {noi: ['Mỗi dịp hàn y, tôi nói.', 'Mỗi năm, đúng ngày hàn y.'], bieu: 'dutKhoat', nhin: 1}}}),
  canMat({neo: 'Cô Hà không đáp', ten: 'bàn tay già đặt lên vai từ phía sau', ai: DONG, phong: [2.0, 2.1],
    nguoi: {dong: {bieu: 'lo', nhin: 1}}, them: [ThemTayLenVai]}),
  dungNoi({neo: 'Tôi giật mình, quay lại', ten: 'Đồng giật mình quay lại', ...NHA, an: [HA], tam: [DONG, LUONG], phong: [1.15, 1.22],
    doi: {luong: {x: -100}}, nguoi: {luong: {di: {x: 340, tu: 0, den: 1.3, vao: true}, nhin: 1}, dong: {giat: [0], nhin: -1, bieu: 'so'}}}),
  dungNoi({neo: 'Bác Lương đứng ngay sau lưng', ten: 'bác Lương mắt đỏ thở dốc', ...NHA, an: [HA], tam: [DONG, LUONG], phong: [1.2, 1.3],
    nguoi: {luong: {bieu: 'buon', run: [[0, 3.5]], nhin: 1}, dong: {nhin: -1, bieu: 'lo'}}}),
  haDung({neo: 'Bác không nhìn tôi', ten: 'bác nhìn cô Hà', ...NHA, tam: [LUONG, HA], phong: [1.12, 1.2],
    ha: {...HA_DAT_BAT, bieu: 'so'}, nguoi: {luong: {nhin: 1, bieu: 'buon'}, dong: {nhin: -1}}}),
  dungNoi({neo: 'Bác nhìn cô Hà, bằng cái nhìn', lech: 2, ten: 'bác giật tay áo và lắc đầu', ...NHA, an: [HA, LUONG], giua: <LuongRaHieu />, tam: [DONG, LUONG], phong: [1.15, 1.25],
    nguoi: {dong: {nhin: -1, bieu: 'lo'}}}),
  dungNoi({neo: 'Bác nhìn cô Hà, bằng cái nhìn', lech: 5, ten: 'bác chỉ ra sân về hướng phủ Tần', ...NHA, an: [DONG, HA, LUONG], giua: <LuongRaHieu chi />, tam: [LUONG], phong: [1.5, 1.65]}),
  canMat({neo: 'Môi bác mấp máy', ten: 'môi bác run không thành tiếng', ai: LUONG, phong: [2.1, 2.25],
    nguoi: {luong: {bieu: 'so', run: [[0, 2.0]], nhin: 0.4}}, them: [ThemMoiRunLuong]}),
  dungNoi({neo: 'Đừng hỏi nữa, tôi hiểu', ten: 'bác van nài đừng hỏi nữa', ...NHA, an: [HA], tam: [DONG, LUONG], phong: [1.2, 1.3],
    nguoi: {luong: {bieu: 'buon', run: true, tayP: 60}, dong: {nhin: -1, bieu: 'buon'}}}),
  canMat({neo: 'Đừng hỏi cô Hà', ten: 'Đồng hiểu bác bảo đừng ở lại', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {bieu: 'buon', nhin: -0.5}}}),
  dungNoi({neo: 'Tôi gỡ tay bác ra', ten: 'gỡ tay nhẹ và nói con cần biết', ...NHA, an: [HA], tam: [DONG, LUONG], phong: [1.18, 1.28],
    nguoi: {dong: {tayP: [[0, 15], [0.8, 55], [1.6, 20]], noi: ['Con cần biết, bác Lương.'], bieu: 'dutKhoat', nhin: -1}, luong: {tayP: [[0, 55], [1.4, 8]], bieu: 'buon'}}}),
  canMat({neo: 'Bác nhắm mắt lại', ten: 'hai hàng nước mắt bác buông tay', ai: LUONG, phong: [2.05, 2.2],
    nguoi: {luong: {bieu: [[0, 'nham'], [{e: 'Bác buông tay', lech: -0.2}, 'buon']], tayP: [[0, 45], [2.8, 8]], nhin: 0.2}}, them: [ThemNuocMatLuong]}),
  canMat({neo: 'Đúng lúc ấy, có tiếng bước chân', ten: 'tiếng bước nhanh ngoài ngõ', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {giat: [0], liec: [[0, 0], [0.5, 1], [1.8, 1]], bieu: 'lo'}}}),
  canVat({neo: 'Tôi liếc ra ngoài, và thấy', ten: 'người đàn ông đạo bào xám tro', nen: NEN_NGO, phong: [1.0, 1.05], tam: [1100, 620], vat: [{loai: 'node', node: <ThayDiNgo tuX={1750} denX={1200} />}]}),
  canVat({neo: 'Tôi liếc ra ngoài, và thấy', lech: 3.8, ten: 'túi vải đen trong tay thầy', nen: NEN_NGO, phong: [1.15, 1.25], tam: [1000, 680], vat: [{loai: 'node', node: <ThayDiNgo tuX={1200} denX={760} />}]}),
  canVat({neo: 'Ông ta đi ngang ngõ', ten: 'bước nhanh túi vải lúc lắc', nen: NEN_NGO, phong: [1.05, 1.12], tam: [700, 680], vat: [{loai: 'node', node: <ThayDiNgo tuX={760} denX={350} />}]}),
  canVat({neo: 'Từ miệng túi hé ra', ten: 'nắm tóc đen bó bằng chỉ đỏ', nen: NEN_NGO, phong: [1.0, 1.06], vat: [{loai: 'node', node: <TuiTocCan />}]}),
  canVat({neo: 'Ông ta rẽ vào cổng sau phủ Tần', ten: 'rẽ vào cổng sau phủ Tần', nen: NEN_CONG, phong: [1.0, 1.08], tam: [1000, 650], vat: [{loai: 'node', node: <ThayDiNgo tuX={500} denX={1300} />}]}),
  haDung({neo: 'Đó là thầy Thạch, cô Hà nói', ten: 'cô Hà nhận ra thầy Thạch', ...NHA, tam: [HA], phong: [1.8, 1.95], an: [DONG, LUONG],
    ha: {...HA_DAT_BAT, noi: ['Đó là thầy Thạch, cô Hà nói'], bieu: 'so', nhinY: 0.4}}),
  haDung({neo: 'Đó là thầy Thạch, cô Hà nói', lech: 2.2, ten: 'thầy cúng nhà họ Tần', ...NHA, tam: [DONG, HA], phong: [1.35, 1.46],
    ha: {...HA_DAT_BAT, noi: ['Thầy cúng nhà họ Tần.'], bieu: 'so'}, nguoi: {dong: {nhin: 1, bieu: 'lo'}}}),
  haDung({neo: 'Tôi nhìn cô.', ten: 'cô cúi đầu tránh mắt Đồng', ...NHA, tam: [DONG, HA], phong: [1.25, 1.34],
    ha: {...HA_DAT_BAT, cui: [[0.2, 0], [0.7, 0.55], [2.3, 0.55]], nhinY: 0.8, bieu: 'so'}, nguoi: {dong: {nhin: 1, bieu: 'lo'}}}),
  haDung({neo: 'Tôi bước lại bàn', ten: 'Đồng bước lại bàn', ...NHA, tam: [DONG, HA], phong: [1.12, 1.2],
    ha: HA_DAT_BAT, nguoi: {dong: {di: {x: 900, tu: 0.1, den: 2.2}, nhin: 1, nhinY: 0.7}}}),
  haDung({neo: 'Tôi bước lại bàn', lech: 2.4, ten: 'nhìn bát thuốc và hộp gỗ nắp hé', ...NHA, tam: [1080, 850], phong: [1.25, 1.5], an: [DONG, LUONG], ha: HA_DAT_BAT}),
  haDung({neo: 'Cô Hà cố vươn tay', ten: 'cô vươn tay đóng nắp quá muộn', ...NHA, tam: [HA, 'hop'], phong: [1.15, 1.35],
    ha: {...HA_DAT_BAT, tayT: [[0, 8], [0.6, 80], [1.7, 70]], giat: [0], bieu: 'so'},
    nguoi: {hop: {rung: [[0.7, 12, 0.5]]}, dong: {nhin: 1, nhinY: 0.8}}}),
];
export const Canh12: React.FC = () => <CanhNhip dan={DAN12} nhip={NHIP12} mo={[true, false]} />;

// ======================================================================== cảnh 13: hộp biên lai
const DAN12_CUOI = ketThuc(DAN12, NHIP12);
const DAN13: DanCanh = {
  ...DAN12_CUOI,
  nguoi: {...DAN12_CUOI.nguoi, luong: {...DAN12_CUOI.nguoi!.luong!, an: true}},
  vat: {...DAN12_CUOI.vat, hop: {...DAN12_CUOI.vat!.hop!, C: HopGoHe}},
};

// @@canh 13
export const NHIP13: Nhip[] = [
  canVat({neo: 'Trong hộp là một xấp giấy', ten: 'xấp giấy cũ biên lai và giấy nợ', nen: NEN_NHA, phong: [1.0, 1.06], tam: [960, 600], vat: [{loai: 'node', node: <HopGiayMo />}]}),
  canVat({neo: 'Tôi nhón lấy tờ trên cùng', ten: 'nhón tờ biên lai viết tay', nen: NEN_NHA, phong: [1.0, 1.04], vat: [{loai: 'node', node: <BienLaiCan />}]}),
  canVat({neo: 'Tôi nhón lấy tờ trên cùng', lech: 2.8, ten: 'con dấu đỏ Tần Thị', nen: NEN_NHA, phong: [1.08, 1.16], tam: [1120, 690], vat: [{loai: 'node', node: <BienLaiCan />}]}),
  canVat({neo: 'Số tiền: hai mươi triệu đồng.', ten: 'đọc số tiền và người nhận', nen: NEN_NHA, phong: [1.04, 1.1], tam: [900, 460], vat: [{loai: 'node', node: <BienLaiCan />}]}),
  canVat({neo: 'Chữ ký bên dưới', ten: 'nhận nét chữ run của cô', nen: NEN_NHA, phong: [1.15, 1.25], tam: [1050, 650], vat: [{loai: 'node', node: <BienLaiCan />}]}),
  canVat({neo: 'Tôi nhìn ngày ký', ten: 'ngày mồng một tháng chín', nen: NEN_NHA, phong: [1.2, 1.3], tam: [850, 770], vat: [{loai: 'node', node: <BienLaiCan />}]}),
  canMat({neo: 'Tôi nhẩm trong đầu', ten: 'Đồng tính ngày hàn y', ai: DONG, phong: [2.0, 2.15], nguoi: {dong: {bieu: 'lo', nhinY: 0.5}}}),
  canVat({neo: 'Biên lai này ký trước', ten: 'biên lai ký trước hàn y một tháng', nen: NEN_NHA, phong: [1.22, 1.32], tam: [850, 770], vat: [{loai: 'node', node: <BienLaiCan />}], them: [{loai: 'mach', nhip: 40}]}),
  haDung({neo: 'Trước đám cháy một tháng.', ten: 'trước đêm cha ra đi cô ngồi bất động', ...NHA, tam: [DONG, HA], tam1: [HA], phong: [1.25, 1.75],
    ha: {...HA_DAT_BAT, bieu: 'so'}, nguoi: {dong: {bieu: 'so', nhin: 1}}}),
  haDung({neo: 'Tôi nghe tiếng thở của cô', ten: 'tiếng thở nặng và dài của cô', ...NHA, tam: [HA], phong: [1.85, 2.0], an: [DONG, LUONG],
    ha: {...HA_DAT_BAT, bieu: 'buon', nhinY: 0.7}}),
  haDung({neo: 'Cô, tôi nói', ten: 'Đồng hỏi về khoản tiền trước một tháng', ...NHA, tam: [DONG, HA], phong: [1.2, 1.3],
    ha: {...HA_DAT_BAT, bieu: 'nham'}, nguoi: {dong: {noi: ['Cô, tôi nói'], bieu: 'buon', nhin: 1}}}),
  haDung({neo: 'Cô, tôi nói', lech: 3.5, ten: 'cô nhận tiền để làm gì', ...NHA, tam: [DONG, HA], phong: [1.35, 1.48],
    ha: {...HA_DAT_BAT, bieu: 'buon'}, nguoi: {dong: {noi: ['Cô nhận để làm gì?'], bieu: 'lo', nhin: 1}}}),
  // Ba câu mở chương 5 vẫn thuộc cảnh 13 vì cảnh 14 mới neo vào lúc quản gia chở khung cô dâu tới.
  haDung({neo: 'Cô Hà không trả lời câu hỏi', ten: 'cô Hà không trả lời', ...NHA, tam: [DONG, HA], phong: [1.3, 1.4],
    ha: {...HA_DAT_BAT, bieu: 'nham'}, nguoi: {dong: {nhin: 1, bieu: 'buon'}}}),
  haDung({neo: 'Cô nói, giọng khô khốc', ten: 'cô xin một đêm rồi úp mặt', ...NHA, tam: [HA], phong: [1.8, 1.95], an: [DONG, LUONG],
    ha: {...HA_DAT_BAT, noi: ['Cô nói, giọng khô khốc'], bieu: 'buon', cui: 0.45}, them: [ThemUpMatHa]}),
  haDung({neo: 'Tôi để cô ở đó', ten: 'Đồng bỏ đi làm việc', ...NHA, tam: [DONG, HA], phong: [1.1, 1.18], chuyen: {ra: 'den', dai: 0.9},
    ha: {...HA_DAT_BAT, bieu: 'buon', cui: 0.45}, nguoi: {dong: {di: {x: 120, tu: 0.4, den: 4.0, ra: true}, nhinY: 0.4, bieu: 'buon'}}}),
];
export const Canh13: React.FC = () => <CanhNhip dan={DAN13} nhip={NHIP13} mo={[false, true]} />;
