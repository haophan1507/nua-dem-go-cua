// Chương 9 ld003 (Trong quán), cảnh 68–77. Nhịp chậm dần theo kim phút, chậm nhất ở 9.9. Đồng hồ 12:00 tới 12:05. Mặt bố lộ ở 9.8: mũ và tóc mái tan đi.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CanhNhip, type DanCanh, type Nguoi, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {tinhHinh} from '../../../hoat-hinh/phang/ao';
import {DOAN} from '../../../hoat-hinh/phang/vai';
import {quanA, quanB, Svg, Y} from './chung';
import {AO_THU} from './do-ld003';
import {BatPho, CaiBong, CanMiengCuoi, DongHoCan, MaiCheMat} from './do-quan';
import {
  BoLoMat, BoNhinTay, CaChua, CanHinhNhan, CanMieng, CanTayNhan, CuaLuiXa, DemHan, HinhNhan, HinhNhanAn, HinhNhanCam, HinhNhanPhinh, lopMan, lopMay, LUAT1, LUAT2,
  MuoiCam, NgonTayMoi, NoBong, NuocDang, phuLanh, SuongMu, TayNam, TayVetBong, theLuat, tienDo, TuKhach, UpMuoi, uotNguoi, VoiRoi,
} from './do-sau';
import {GHE_A} from './nen-quan';
import {KHO_X} from './nen-ld003';
import {Ai, C, chu, CN, D, E, GN, H, M, NamGiuong, PHONG} from './gon';

const THU = 'ld003-thu', BO = 'ld003-bo-bep', VU = 'ld003-vu-xan', IM = 'ld003-quan-pho-im';
const BON = ['ld003-ba-ban-rau', 'ld003-giao-hang', 'ld003-xe-om', VU];
const CAM = {T: <HinhNhanCam cham />, P: null}, KHONG = {T: null, P: null};
const SUONG = lopMan(() => <SuongMu mo={0.3} />);
const LANH = phuLanh(0.32);
const MO = [LANH, SUONG];
const nuoc = (cao: number) => lopMay(() => <NuocDang cao={cao} mo={0.5} />);
// Bộ đếm đổi chữ theo giây của cảnh
const canh = (dan: DanCanh, nhip: Nhip[], han: [number, string][] = [], mo?: [boolean, boolean]): React.FC => () => {
  const g = useCurrentFrame() / 30, h = [...han].reverse().find(([t]) => g >= t);
  return <><CanhNhip dan={dan} nhip={nhip} mo={mo} />{h ? <DemHan key={h[1]} chu={h[1]} gap /> : null}</>;
};

// ---------------------------------------------------------------- dàn trong quán
// Khách nhìn từ ngưỡng cửa; quay: đã ngoái đầu ra nhìn Thư
const khach = (quay: boolean): DanCanh => quanA({bep: null, nen: IM, khach: BON, q: {can: 3, con: true, day5: true}, nguoi: quay ? Object.fromEntries(BON.map((vai, i) => [`k${i + 1}`, {vai, x: GHE_A[i], y: Y - 128, tu: 'ghe', h: 0, bieu: 'matTrang'} as Nguoi])) : {}});
const LUNG4 = khach(false), QUAY4 = khach(true);
// Cận Thư: nhìn từ sau quầy ra
const THU9 = (o: Partial<Nguoi> = {}): DanCanh => quanB({nguoi: {thu: {vai: THU, x: 1480, y: 880, s: 1.2, h: -1, ...o}}});
// Ghế thứ năm nhìn từ sau quầy: cái bóng đứng sau lưng, hình nhân ngồi, bát trên quầy
const G5 = 960;
const Hn: React.FC<React.ComponentProps<typeof HinhNhan>> = (p) => <g transform="scale(1.55)"><HinhNhan {...p} /></g>;
const ghe5 = (bong: React.ComponentProps<typeof CaiBong> | null, hn: React.ReactNode, day: number | null = 1, mieng = false): DanCanh => quanB({vat: {
  ...(bong ? {bong: {C: () => <CaiBong seed="b4" {...bong} />, x: G5, y: 812}} : {}),
  ...(hn ? {hn: {C: () => <>{hn}</>, x: G5, y: 900}} : {}),
  ...(day === null ? {} : {bat: {C: () => <g transform="scale(1.05)"><BatPho day={day} mieng={mieng} /></g>, x: G5, y: 905, truoc: true}}),
}});
const MAT4 = {bieu: 'matTrang' as const, nhin: 0, nhinY: 0.1};
const BONC = {k1: MAT4, k2: MAT4, k3: MAT4, k4: MAT4};
const uot4 = (i: number) => uotNguoi([{vai: BON[i], x: GHE_A[i], y: Y - 128, s: 1.1, tu: 'ghe'}]);
const anTru = (i: number) => ['k1', 'k2', 'k3', 'k4'].filter((k) => k !== `k${i + 1}`);

// ======================================================================== cảnh 68: lần đầu nhìn từ trong quán ra
const CUA68 = quanB({nguoi: {thu: {vai: THU, x: 1720, y: 806, s: 0.92, h: -1}}});
const CHAN68 = quanA({bep: null, nen: IM, q: {can: 3, con: true, day5: true}, nguoi: {thu: {vai: THU, x: 480, y: Y + 10, h: 1}}});
// @@canh 68
export const NHIP68: Nhip[] = [
  E(D('[nam-cua]', 'cửa khép lại sau lưng tôi', [1640, 560], [1.6, 1.75], {thu: {nhin: -0.6, bieu: 'lo', cam: CAM}}, {them: MO, rung: [0.9]}), CUA68),
  E(M('Không còn tiếng mưa', 'mọi tiếng động tắt hẳn', 'thu', {liec: [[0, 0.6], [1.2, -0.6]], bieu: 'hoangSo', tayT: 40, cam: CAM}, {phong: [1.5, 1.6], them: MO}), THU9()),
  E(D('Bảy tuần nay tôi', 'bảy tuần nay chỉ đứng ngoài nhìn vào', [960, 600], [1.0, 1.06], {}, {them: [SUONG]}), LUNG4),
  E(D('Đây là lần đầu tiên', 'lần đầu đặt chân lên nền gạch của quán', [480, 940], [2.0, 2.2], {thu: {nhin: 0.2, nhinY: 0.9, bieu: 'lo', tayT: 40, cam: CAM}}, {them: [LANH, lopMay(() => <Svg><ellipse cx={480} cy={1022} rx={240} ry={26} fill="#9fc4cf" opacity={0.6} /></Svg>)]}), CHAN68),
  E(D('Hơi nước dày như', 'bóng đèn tròn tỏa quầng sáng đục', [960, 260], [1.5, 1.35], {}, {them: [SUONG, lopMan(() => <SuongMu mo={0.4} so={20} />)]}), LUNG4),
  E(D('Nhìn từ trong này', 'cái quán dài hơn nhiều', [960, 600], [1.0, 1.05], {}, {them: [SUONG]}), LUNG4),
  E(D('Nhìn từ trong này', 'dãy ghế chạy tít vào phía trong', [1400, 720], [1.3, 1.5], {}, {lech: 2.2, them: [SUONG]}), LUNG4),
  E(M('Tôi bước một bước', 'tôi bước một bước', 'thu', {nhin: -0.6, bieu: 'lo', tayT: 40, cam: CAM}, {phong: [1.5, 1.6], them: MO}), THU9()),
  E(D('Bốn người đang ngồi', 'cùng quay đầu lại', [780, 620], [1.1, 1.22], BONC, {doiMat: false, giuNguoi: true, cang: true, rung: [0.1], them: MO}), QUAY4),
  E(M('Bà bán rau', 'bà bán rau', 'k1', MAT4, {an: anTru(0), phong: [1.6, 1.65], them: [...MO, uot4(0)]}), QUAY4),
  E(M('Anh giao hàng', 'anh giao hàng', 'k2', MAT4, {an: anTru(1), phong: [1.6, 1.65], them: [...MO, uot4(1)]}), QUAY4),
  E(M('Chú xe ôm', 'chú xe ôm', 'k3', MAT4, {an: anTru(2), phong: [1.6, 1.65], them: [...MO, uot4(2)]}), QUAY4),
  E(M('Anh Vũ', 'anh Vũ', 'k4', MAT4, {an: anTru(3), phong: [1.6, 1.65], them: [...MO, uot4(3)]}), QUAY4),
  E(D('Mặt họ trắng bệch', 'nước chảy ròng ròng từ tóc xuống cằm', [780, 560], [1.25, 1.32], BONC, {doiMat: false, giuNguoi: true, them: [...MO, uot4(0), uot4(1), uot4(2), uot4(3)]}), QUAY4),
  E(M('Họ không nhe răng', 'không nhe răng, không gầm gừ', 'thu', {nhin: -0.5, bieu: 'hoangSo', run: true, tayT: 40, cam: CAM}, {phong: [1.6, 1.75], them: MO}), THU9()),
  E(D('Họ chỉ nhìn tôi', 'nhìn chằm chằm, không chớp mắt', [780, 560], [1.3, 1.5], BONC, {doiMat: false, giuNguoi: true, cang: true, them: [...MO, uot4(0), uot4(1), uot4(2), uot4(3)]}), QUAY4),
  E(M('Giá mà họ làm gì', 'giá mà họ làm gì đó', 'thu', {nhin: 0, nhinY: 0.3, bieu: 'buon', tayT: 40, cam: CAM}, {phong: [1.75, 1.9], them: MO}), THU9()),
];
export const Canh68 = canh(LUNG4, NHIP68, [[0, '6 PHÚT']]);

// ======================================================================== cảnh 69: cháu xin lỗi
const CoTong: React.FC = () => { const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 7)) * 12; return <><Ai vai={THU} x={830} y={Y - 170 - b} s={1.0} bieu="khoc" quay={0.3} /><Ai vai="ld003-xe-om" x={960} y={Y - b} s={1.25} bieu="cuoiGan" quay={0.3} tayT={-30} tayP={-30} /></>; };
const QuanDoChoi = quanA({bep: null, nen: IM, khach: BON, q: {can: 3, con: true, day5: true}});
// @@canh 69
export const NHIP69: Nhip[] = [
  H('Sáng nào bà bán rau', 'để dành cho tôi quả cà chua chín', 'quan-nuoc', <><Ai vai="ld003-ba-ban-rau" x={700} bieu="cuoiGan" quay={0.6} tayP={70} cam={<CaChua />} /><Ai vai={THU} x={1120} bieu="vui" quay={-0.6} tayT={60} /></>),
  H('Chú xe ôm từng cõng', 'cõng tôi về hôm tôi ngã trầy đầu gối', 'ngo-hem', <CoTong />),
  E(D('Cái quán họ đang', 'cái quán do tôi lắp, từng mảnh một', [960, 540], [1.1, 1.0], {}, {them: MO}), QuanDoChoi),
  E(M('Tôi đã nhìn họ bước', 'tôi đã nhìn họ bước vào', 'thu', {nhin: -0.4, bieu: 'buon', tayT: 40, cam: CAM}, {phong: [1.7, 1.75], them: MO}), THU9()),
  C('Tôi đã nhìn họ bước', 'nhìn họ húp cạn bát', <CanMiengCuoi />, {lech: 1.4, phong: [1.0, 1.06]}),
  E(M('Tôi đã biết có gì', 'đã biết có gì đó không ổn, mà không nói', 'thu', {nhin: 0, nhinY: 0.6, bieu: 'buon', tayT: 40, cam: CAM}, {phong: [1.8, 1.95], them: MO}), THU9()),
  E(M('Cháu xin lỗi', 'cháu xin lỗi', 'thu', {nhin: -0.4, bieu: 'khoc', tayT: 40, cam: CAM, noi: [['Cháu xin lỗi', 0, -0.4]]}, {phong: [1.95, 2.05], them: MO}), THU9()),
  E(M('Môi tôi mấp máy', 'môi mấp máy mà không ra tiếng', 'thu', {nhin: -0.4, bieu: 'khoc', run: true, tayT: 40, cam: CAM, noi: [['Môi tôi mấp máy', 0, -0.3]]}, {phong: [2.1, 2.2], them: MO}), THU9()),
  E(D('Chân tôi không nhấc', 'chân không nhấc lên được nữa', [480, 940], [2.1, 2.3], {thu: {nhin: 0.2, nhinY: 0.9, bieu: 'hoangSo', run: true, tayT: 40, cam: CAM}}, {them: [LANH, nuoc(1000)]}), CHAN68),
];
export const Canh69 = canh(LUNG4, NHIP69, [[0, '6 PHÚT']]);

// ======================================================================== cảnh 70: mười hai tiếng, rồi từng phút
const DH = (gio: [number, number][], boong = false) => <div style={{position: 'absolute', inset: 0, filter: 'saturate(0.75) brightness(0.86)'}}><DongHoCan gio={gio} boong={boong} /></div>;
// @@canh 70
export const NHIP70: Nhip[] = [
  C('[dong-ho-boong]', 'đồng hồ điểm mười hai giờ', DH([[0, 12]], true), {phong: [1.0, 1.06], them: [SUONG]}),
  E(M('Trên bức tường sau', 'chiếc đồng hồ của nhà tôi', 'thu', {nhin: -0.4, nhinY: -0.7, bieu: 'haHoc', tayT: 40, cam: CAM}, {phong: [1.7, 1.8], them: MO}), THU9()),
  C('Nó điểm mười hai', 'thong thả, tiếng nào cũng ngân dài', DH([[0, 12]], true), {phong: [1.1, 1.25], them: [SUONG]}),
  E(M('Tôi đứng đếm hết', 'đứng đếm mà không nhúc nhích nổi', 'thu', {nhin: -0.4, nhinY: -0.4, bieu: 'hoangSo', tayT: 40, cam: CAM}, {phong: [1.85, 2.0], cang: true, them: MO}), THU9()),
  C('Kim phút giật một', 'mười hai giờ một phút', DH([[0, 12], [0.25, 12], [0.35, 12.0167]]), {phong: [1.25, 1.35], rung: [0.3]}),
  E(D('Ở cuối dãy', 'cái ghế thứ năm vẫn trống', [1500, 760], [1.6, 1.75], {}, {them: MO}), LUNG4),
  E(D('Trước mặt nó', 'một bát phở đầy', [G5, 820], [1.9, 2.0], {}, {them: MO}), ghe5(null, null)),
  E(D('Sau lưng nó', 'cái bóng cuối cùng đang đứng', [G5, 500], [1.0, 1.1], {}, {cang: true, them: MO}), ghe5({}, null)),
  E(D('Nó cúi xuống', 'cúi như thể trên ghế trống có ai ngồi', [G5, 470], [1.1, 1.18], {}, {cang: true, them: MO}), ghe5({cui: [[0, 0], [80, 0.4]]}, null)),
  C('Mười hai giờ hai', 'mười hai giờ hai phút', DH([[0, 12.0167], [0.2, 12.0167], [0.3, 12.0334]]), {phong: [1.35, 1.4], rung: [0.25]}),
  E(D('Cái bóng cúi thấp', 'cúi thấp thêm một chút', [G5, 470], [1.2, 1.24], {}, {cang: true, them: MO}), ghe5({cui: [[0, 0.4], [26, 0.62]]}, null)),
  C('Mười hai giờ ba', 'mười hai giờ ba phút', DH([[0, 12.0334], [0.2, 12.0334], [0.3, 12.05]]), {phong: [1.4, 1.45], rung: [0.25]}),
  E(M('Tôi nhìn anh Vũ', 'tôi nhìn anh Vũ', 'thu', {nhin: -0.6, bieu: 'buon', tayT: 40, cam: CAM}, {phong: [1.8, 1.85], them: MO}), THU9()),
  C('Trong túi áo tôi', 'cái kẹo dừa dính chặt vào giấy gói', <KeoTay />, {phong: [1.0, 1.1]}),
  E(M('Anh Vũ cũng nhìn', 'anh Vũ cũng nhìn tôi', 'k4', {nhin: 0, nhinY: 0.2, bieu: 'buon'}, {an: anTru(3), phong: [1.75, 1.85], them: [...MO, uot4(3)]}), QUAY4),
  C('Rồi rất chậm', 'giơ một ngón tay ướt sũng lên môi', <NgonTayMoi tu={14} dai={70} lanh />, {phong: [1.0, 1.05]}),
  C('Cái cử chỉ ấy', 'lúc ra hiệu cho tôi giữ bí mật', <div style={{position: 'absolute', inset: 0, filter: 'sepia(0.45) brightness(1.02)'}}><NgonTayMoi tu={0} dai={2} nhay /></div>, {phong: [1.0, 1.05]}),
  C('Lần này tôi hiểu', 'anh bảo tôi đi đi', <NgonTayMoi tu={0} dai={2} lanh />, {phong: [1.05, 1.15], tam: [960, 520]}),
];
function KeoTay() { const f = useCurrentFrame(); return <Svg><rect width={1920} height={1080} fill={AO_THU} /><path d="M 300 420 Q 960 500 1620 420 V 1200 H 300 Z" fill="#d3bd5e" stroke="#1b1414" strokeWidth={10} /><path d="M 300 480 Q 960 560 1620 480" stroke="#1b1414" strokeWidth={5} strokeDasharray="26 18" fill="none" opacity={0.6} /><g transform={`translate(960 ${430 + Math.sin(f / 16) * 6}) rotate(-12) scale(2.1)`}><path d="M -96 -30 L -150 -56 L -138 0 L -152 52 L -96 30 Z M 96 -30 L 150 -56 L 138 0 L 152 52 L 96 30 Z" fill="#f2ead6" stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" /><rect x={-100} y={-42} width={200} height={84} rx={14} fill="#f2ead6" stroke="#1b1414" strokeWidth={5} /><path d="M -70 -42 Q -60 10 -20 22 Q 20 34 30 70 Q 44 40 66 42 V -42 Z" fill="#8a5a2c" stroke="#1b1414" strokeWidth={4} opacity={0.9} /><path d="M -100 -10 H 100" stroke="#4f9a4a" strokeWidth={9} opacity={0.8} /></g></Svg>; }
export const Canh70 = canh(LUNG4, NHIP70, [[0, '5 PHÚT'], [14.0, '4 PHÚT'], [26.9, '3 PHÚT'], [29.8, '2 PHÚT']]);

// ======================================================================== cảnh 71: chạy dọc quầy, đặt hình nhân
const CHAY = (x0: number, x1: number, khung: number) => lopMay(() => <Ai vai={THU} x={x0} y={Y + 50} s={1.15} di={[0, x1, khung]} bieu="dutKhoat" quay={0.7} tayT={50} camT={<HinhNhanCam cham />} />);
const BanNuoc: React.FC = () => { const f = useCurrentFrame(); return <Svg>{Array.from({length: 22}, (_, i) => { const t = ((f * 1.4 + i * 5) % 26) / 26, a = -0.5 - (i % 7) * 0.32, v = 520 + (i % 5) * 120; return <path key={i} d="M 0 -20 Q 14 4 0 14 Q -14 4 0 -20 Z" transform={`translate(${960 + Math.cos(a) * v * t} ${940 + Math.sin(a) * v * t + 420 * t * t}) scale(${1.1 + (i % 3) * 0.5})`} fill="#cfe6ee" stroke="#5f8796" strokeWidth={3} />; })}</Svg>; };
// @@canh 71
export const NHIP71: Nhip[] = [
  E(M('Và từ rất xa', 'tiếng mẹ hét lên từ rất xa', 'thu', {liec: [[0, -0.2], [0.8, 0.8]], bieu: 'haHoc', tayT: 40, cam: CAM}, {phong: [1.7, 1.85], them: MO}), THU9()),
  C('Mẹ hét tên tôi', 'mẹ hét tên tôi', <NamGiuong ds={[{vai: 'ld003-me-uot', x: 960, bieu: 'haHoc', nghieng: 8, run: true}]} toi={0.3} uot />, {phong: [1.4, 1.5], rung: [0.1], tam: [960, 440]}),
  E(D('Chân tôi bật khỏi', 'chân bật khỏi nền gạch', [520, 900], [1.9, 1.8], {}, {cang: true, rung: [0.2], them: [LANH, CHAY(440, 760, 36), nuoc(1010)]}), quanA({bep: null, nen: IM, q: {can: 3, con: true, day5: true}})),
  E(D('Tôi chạy dọc theo', 'sau lưng từng người một', [560, 640], [1.35, 1.35], {}, {tam1: [1300, 640], cang: true, them: [LANH, CHAY(260, 1380, 130), nuoc(1010)]}), LUNG4),
  E(M('Nước bắn lên tận', 'nước bắn lên tận mặt', 'thu', {nhin: -0.7, bieu: 'dutKhoat', tayT: 40, cam: CAM}, {phong: [1.7, 1.8], rung: [0.1, 0.4], them: [LANH, lopMan(BanNuoc)]}), THU9()),
  E(D('Tôi lao tới cái ghế', 'lao tới cái ghế thứ năm', [1380, 660], [1.5, 1.6], {}, {cang: true, them: [LANH, CHAY(1000, 1330, 34), nuoc(1010)]}), LUNG4),
  E(D('Tôi lao tới cái ghế', 'đặt hình nhân ngồi lên đó', [G5, 720], [1.5, 1.65], {}, {lech: 1.6, rung: [0.15], them: [LANH]}), ghe5({cui: 0.62}, <Hn cham ngoeo={4} />)),
  C('Nó ngồi đấy', 'tay dài tay ngắn, đầu ngoẹo sang bên', <CanHinhNhan nen="quan" cham ngoeo={16} />, {phong: [1.0, 1.06]}),
  C('Một con búp bê xấu', 'do một đứa trẻ khâu', <CanHinhNhan nen="quan" cham ngoeo={16} />, {phong: [1.35, 1.45], tam: [960, 480]}),
  E(D('Không có gì xảy ra', 'không có gì xảy ra cả', [G5, 600], [1.1, 1.14], {}, {them: MO}), ghe5({cui: 0.62}, <Hn cham ngoeo={16} />)),
  C('Mười hai giờ bốn', 'mười hai giờ bốn phút', DH([[0, 12.05], [0.2, 12.05], [0.3, 12.0667]]), {phong: [1.45, 1.5], rung: [0.25]}),
  E(M('Ăn đi, tôi nói', 'ăn đi', 'thu', {nhin: -0.6, bieu: 'lo', noi: [['Ăn đi, tôi nói', 0, -0.4]], cam: KHONG}, {phong: [1.8, 1.85], them: MO}), THU9()),
  E(M('Tôi xin mày, ăn đi', 'tôi xin mày, ăn đi', 'thu', {nhin: -0.6, bieu: 'khoc', noi: ['Tôi xin mày, ăn đi'], cam: KHONG}, {phong: [2.0, 2.1], them: MO}), THU9()),
];
export const Canh71 = canh(LUNG4, NHIP71, [[0, '2 PHÚT'], [23.9, '1 PHÚT']]);

// ======================================================================== cảnh 72: hình nhân ăn, đớp nốt miếng cuối
// @@canh 72
export const NHIP72: Nhip[] = [
  C('Chấm đỏ trên mặt', 'chấm đỏ động đậy', <CanMieng rach={[900, 901]} ngang={[0, 40]} />, {phong: [1.0, 1.08], cang: true}),
  C('Nó loang ra', 'rách toạc thành một đường dài', <CanMieng rach={[18, 104]} />, {phong: [1.08, 1.22], cang: true}),
  C('Từ trong đường rách', 'từng cái răng mọc ra, nhọn hoắt', <CanMieng rach={[0, 1]} rang={[10, 80]} />, {phong: [1.2, 1.5], cang: true, rung: [0.4]}),
  C('Cái đầu vải từ từ', 'cái đầu vải từ từ ngẩng lên', <CanHinhNhan nen="quan" mieng={1} ngoeo={2} uot={0.1} />, {phong: [1.15, 1.3], tam: [960, 460], cang: true}),
  C('Nó không có mắt', 'tôi biết nó đang ngửi', <CanHinhNhan nen="quan" mieng={1} ngoeo={-6} uot={0.1} />, {phong: [1.5, 1.65], tam: [960, 430], cang: true}),
  C('Rồi nó vục mặt', 'vục mặt vào bát', <HinhNhanAn day={[[0, 1]]} />, {phong: [1.0, 1.06], rung: [0.1]}),
  C('Tiếng nhai, tiếng', 'tiếng răng va vào thành sứ', <HinhNhanAn day={[[0, 1], [90, 0.82]]} />, {phong: [1.1, 1.25], rung: [0.4, 1.0, 1.6]}),
  C('Bánh phở, thịt', 'biến mất vào cái miệng ấy', <HinhNhanAn day={[[0, 0.82], [110, 0.6]]} />, {phong: [1.0, 1.12]}),
  E(M('Tôi lùi lại, lưng', 'lưng đập vào tường', 'thu', {nhin: -0.6, bieu: 'kinhHai', cam: KHONG}, {phong: [1.5, 1.6], rung: [0.7], them: MO}), THU9()),
  C('Bát còn một nửa', 'bát còn một nửa', <HinhNhanAn day={[[0, 0.5], [20, 0.4]]} />, {phong: [1.12, 1.15], tam: [960, 800]}),
  C('Còn vài sợi', 'còn vài sợi', <HinhNhanAn day={[[0, 0.16], [20, 0.1]]} />, {phong: [1.2, 1.22], tam: [960, 800]}),
  C('Còn một miếng cuối', 'còn một miếng cuối cùng', <CanMiengCuoi dua={false} khoi={false} />, {phong: [1.0, 1.04]}),
  C('Hình nhân dừng lại', 'hình nhân dừng lại', <HinhNhanAn day={[[0, 0.02]]} mieng dung />, {phong: [1.0, 1.02]}),
  E(D('Cái bóng sau lưng', 'cái bóng cũng dừng lại, miệng há ra chờ', [G5, 500], [1.0, 1.06], {}, {cang: true, them: MO}), ghe5({cui: 0.62}, <Hn mieng={1} ngoeo={2} uot={0.1} />, 0.02, true)),
  E(D('Ăn ở quán ấy, phải', 'phải chừa lại một miếng cuối', [G5, 800], [1.45, 1.5], {}, {them: [...MO, theLuat(LUAT1, 0, 3.2, {y: 70})]}), ghe5({cui: 0.62}, <Hn mieng={1} ngoeo={2} uot={0.1} />, 0.02, true)),
  E(M('Tôi nín thở', 'cầu cho có kẻ phạm vào câu ấy', 'thu', {nhin: -0.6, bieu: 'coNen', cam: KHONG}, {phong: [1.9, 2.2], cang: true, them: MO}), THU9()),
  C('Cái miệng vải nhếch', 'cái miệng vải nhếch lên', <CanMieng rach={[0, 1]} rang={[0, 1]} ngang={[4, 18]} />, {phong: [1.3, 1.36]}),
  C('Nó đớp nốt miếng', 'đớp nốt miếng cuối, liếm sạch cái bát', <HinhNhanAn day={[[0, 0.02], [24, 0.02], [30, 0]]} mieng dung liem={30} />, {phong: [1.0, 1.12], rung: [0.9]}),
];
export const Canh72 = canh(LUNG4, NHIP72, [[0, '1 PHÚT']]);

// ======================================================================== cảnh 73: phình ba nấc rồi nổ
const NuocDo: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 0, 22); return <Svg><path d={`M ${G5 - 46} 500 Q ${G5 - 70} 600 ${G5 - 120} ${500 + 420 * p} H ${G5 + 120} Q ${G5 + 70} 600 ${G5 + 46} 500 Z`} fill="#9fb9b4" stroke="#5f7f80" strokeWidth={4} opacity={0.72} />{Array.from({length: 14}, (_, i) => { const t = ((f + i * 3) % 20) / 20; return <circle key={i} cx={G5 + (i - 7) * (12 + 22 * t)} cy={560 + 360 * t} r={6 + (i % 3) * 4} fill="#cfe0dc" stroke="#5f8796" strokeWidth={2.5} opacity={p} />; })}</Svg>; };
const PHINH = (nac: number[], co: [number, number], no?: number) => ghe5({cui: 1}, <HinhNhanPhinh nac={nac} co={co} no={no} />, 0);
// @@canh 73
export const NHIP73: Nhip[] = [
  E(D('[bat-dat-quay]', 'cái bóng đổ ập xuống', [G5, 520], [1.05, 1.15], {}, {cang: true, rung: [0.9], them: [LANH]}), ghe5({cui: [[0, 0.62], [22, 0.62], [34, 1]]}, <Hn mieng={1} ngoeo={2} uot={0.2} />, 0)),
  E(D('Cằm nó tì lên', 'nước tuôn ra như vỡ đập', [G5, 520], [1.15, 1.25], {}, {cang: true, rung: [0.2, 1.0], them: [LANH, lopMay(NuocDo)]}), ghe5({cui: 1}, <Hn mieng={1} ngoeo={2} uot={0.3} />, 0)),
  C('Lớp vải hoa thấm', 'vải hoa thấm nước, sẫm đi', <CanHinhNhan nen="quan" mieng={1} ngoeo={2} uot={0.6} />, {phong: [1.3, 1.4], tam: [960, 640]}),
  E(D('Bông gòn bên trong', 'bông gòn hút nước, phồng lên', [G5, 680], [1.5, 1.55], {}, {them: [LANH]}), PHINH([8, 34], [1.5, 1.8])),
  E(D('Hình nhân to bằng', 'bằng đứa trẻ lên ba, bằng tôi, bằng người lớn', [G5, 600], [1.3, 1.05], {}, {cang: true, rung: [0.4, 1.4, 2.4], them: [LANH]}), PHINH([6, 36, 66], [1.8, 2.9])),
  E(D('Nó mang dáng mẹ', 'mặc áo hoa của mẹ, ngồi đúng chỗ của mẹ', [G5, 560], [1.05, 1.2], {}, {cang: true, them: [LANH]}), PHINH([], [2.9, 2.9])),
  C('Từng đường chỉ tôi', 'đường chỉ đứt phựt, phựt, phựt', <ChiDut />, {phong: [1.0, 1.12], cang: true, rung: [0.5, 0.95, 1.4]}),
  E(D('Rồi nó nổ tung', 'nó nổ tung', [G5, 560], [1.2, 1.1], {}, {rung: [0.2, 0.4, 0.6], them: [LANH, lopMan(() => <NoBong x={G5} y={560} tu={5} />)]}), PHINH([], [2.9, 2.9], 5)),
  E(D('Bông gòn ướt', 'bông gòn, cỏ khô, vải vụn bắn lên tường', [960, 560], [1.0, 1.06], {}, {them: [LANH, lopMan(() => <NoBong x={G5} y={560} tu={-8} dinh />)]}), ghe5(null, null, 0)),
  E(M('Một tiếng thở dài', 'tiếng thở dài lan đi khắp quán', 'thu', {liec: [[0, -0.6], [2.0, 0.4]], nhinY: -0.3, bieu: 'haHoc', cam: KHONG}, {phong: [1.5, 1.6], them: MO}), THU9()),
  E(D('Cái bóng gầy như', 'tan vào trong hơi nước', [G5, 540], [1.3, 1.4], {}, {them: [LANH, lopMan(() => <SuongMu mo={0.45} so={22} />)]}), ghe5({cui: 0.2, mo: 0.35}, null, 0)),
];
function ChiDut() { const f = useCurrentFrame(); return <Svg><rect width={1920} height={1080} fill="#c98f90" />{[[260, 240], [700, 800], [1250, 220], [1650, 760], [420, 620], [1500, 440]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-46} rx={28} ry={40} transform={`rotate(${a})`} fill={i % 2 ? '#5b6fae' : '#b0343c'} stroke="#1b1414" strokeWidth={4} opacity={0.85} />)}<circle r={18} fill="#e0b64a" stroke="#1b1414" strokeWidth={4} /></g>)}
  <path d={`M 940 -40 Q ${900 - Math.min(70, f * 1.2)} 540 940 1120 H 980 Q ${1020 + Math.min(70, f * 1.2)} 540 980 -40 Z`} fill="#f3f0e6" stroke="#1b1414" strokeWidth={8} />
  {Array.from({length: 9}, (_, i) => { const d = [16, 18, 30, 32, 44, 46, 999, 999, 999][(i * 4) % 9], k = Math.max(0, Math.min(1, (f - d) / 5)), y = 80 + i * 120; return k > 0 ? <path key={i} d={`M 860 ${y} q -40 ${-30 * k} -70 ${20 * k} M 1060 ${y + 26} q 44 ${-34 * k} 76 ${16 * k}`} stroke="#b0202a" strokeWidth={13} strokeLinecap="round" fill="none" /> : <path key={i} d={`M 850 ${y} L 1070 ${y + 26}`} stroke="#b0202a" strokeWidth={13} strokeLinecap="round" />; })}</Svg>; }
export const Canh73 = canh(LUNG4, NHIP73);

// ======================================================================== cảnh 74: quán đi, cửa lùi xa
const SUP = quanA({bep: null, nen: 'ld003-quan-sup'}), SUP2 = quanA({bep: null, nen: 'ld003-quan-sup-2'});
const TOI = phuLanh(0.45, '#3d5262');
const DUC = [TOI, lopMan(() => <VoiRoi />)];
const ToiDan: React.FC = () => { const f = useCurrentFrame(), k = 100 - 95 * tienDo(f, 0, 76); return <div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, rgba(6,5,9,0) ${k - 22}%, rgba(6,5,9,0.96) ${k + 8}%)`}} />; };
const thuNuoc = (bieu: 'hoangSo' | 'kinhHai' | 'haHoc' | 'khoc' | 'nheNhom', nhin: number, o: Record<string, unknown> = {}) => ({nhin, bieu, cam: KHONG, ...o});
// @@canh 74
export const NHIP74: Nhip[] = [
  E(D('Quán ăn đủ năm mạng', 'quán ăn đủ năm mạng thì quán đi', [960, 560], [1.0, 1.04], {}, {them: [LANH, theLuat(LUAT2, 0.05, 3.2, {y: 330})]}), SUP),
  E(D('Nền gạch dưới chân', 'nền gạch nghiêng hẳn đi', [960, 700], [1.1, 1.2], {thu: {...thuNuoc('hoangSo', 0.4), tayT: 80, tayP: 80}}, {rung: [0.1, 0.5, 0.9], them: [...DUC, theLuat(LUAT2, -1, 1.3, {y: 330})]}), {...SUP, nguoi: {thu: {vai: THU, x: 620, y: Y + 10, h: 1}}}),
  E(D('Vôi vàng trên tường', 'vôi bong ra từng mảng lớn', [800, 300], [1.4, 1.5], {}, {rung: [0.3, 1.0], them: [TOI, lopMan(() => <VoiRoi so={30} />)]}), SUP),
  E(D('Đèn tối dần từ phía', 'bóng tối nuốt từng cái ghế một', [1060, 640], [1.05, 1.1], {}, {them: [...DUC, lopMan(ToiDan)]}), SUP),
  C('Đèn tối dần từ phía', 'cánh cửa cứ lùi xa mãi', <><CuaLuiXa dai={80} nuoc={1000} /><VoiRoi so={10} /></>, {lech: 2.6, phong: [1.0, 1.05]}),
  C('Tôi chạy mà không', 'tôi chạy mà không tới', <CuaLuiXa dai={30} nuoc={900} />, {phong: [1.05, 1.12], rung: [0.2, 0.6]}),
  E(D('Nước đã lên đến', 'nước đã lên đến đầu gối', [760, 780], [1.5, 1.6], {thu: {...thuNuoc('hoangSo', 0.6), tayT: 70, tayP: 70}}, {them: [TOI, nuoc(930)]}), {...SUP2, nguoi: {thu: {vai: THU, x: 760, y: Y + 10, h: 1}}}),
  E(M('Hơi nước mù mịt', 'không biết đâu là lối ra nữa', 'thu', thuNuoc('kinhHai', 0, {liec: [[0, -0.8], [0.8, 0.8], [1.6, -0.4]]}), {phong: [1.5, 1.6], them: [TOI, lopMan(() => <SuongMu mo={0.5} so={24} />)]}), THU9()),
  E(M('[go-muoi-ba-tieng]', 'ba tiếng gõ muôi', 'thu', thuNuoc('haHoc', 0, {liec: [[0, -0.4], [0.9, 0.6]]}), {phong: [1.7, 1.8], them: [TOI, lopMan(() => <SuongMu mo={0.4} so={20} />), chu('KENG', 0.1, 1.0, 420, 300, 92, -8), chu('KENG', 1.1, 2.0, 1480, 260, 92, 6), chu('KENG', 2.1, 3.1, 1400, 720, 92, -5)]}), THU9()),
  E(D('Tiếng muôi gõ vào', 'tiếng muôi gõ vào thành nồi', [380, 560], [1.9, 2.0], {}, {them: [LANH]}), SUP2),
];
export const Canh74 = canh(SUP, NHIP74);

// ======================================================================== cảnh 75: mặt bố
const MAI = <MaiCheMat toc={DOAN[BO].toc} mu />;
type PBo = React.ComponentProps<typeof BoLoMat>;
const bo = (p: PBo = {}, nguoi: DanCanh['nguoi'] = {}): DanCanh => quanA({nen: 'ld003-quan-sup-2', bep: <BoLoMat tayP={56} cam={<MuoiCam />} {...p} />, nguoi});
const AM = lopMan(() => <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 46% 44%, rgba(255,206,120,0.2), rgba(20,30,50,0.42) 72%)'}} />);
const MAT_BO = 812 + tinhHinh(DOAN[BO], 'dung').face * 1.2;
const THU75 = (x = 1480): DanCanh => THU9({x});
// @@canh 75
export const NHIP75: Nhip[] = [
  E(M('Tôi quay lại', 'tôi quay lại', 'thu', thuNuoc('haHoc', -0.8), {phong: [1.8, 1.85], them: [LANH]}), THU75()),
  E(D('Sau quầy có người', 'sau quầy có người', [860, 560], [1.1, 1.15], {}, {them: [AM]}), bo({tu: 9999, che: MAI})),
  E(D('Tôi nhìn người ấy', 'một giây, hai giây, ba giây, và tôi không quên', [800, MAT_BO + 40], [1.5, 2.0], {}, {them: [AM]}), bo({tu: 18, dai: 72, che: MAI, bieu: [[0, 'thuong']]})),
  E(D('Tôi thấy mái tóc', 'mái tóc lấm tấm bạc dính bết vào trán', [800, MAT_BO - 60], [2.3, 2.4], {}, {them: [AM]}), bo({bieu: [[0, 'thuong']]})),
  C('Tôi thấy chiếc sơ', 'sơ mi kẻ ô xanh, đường chỉ mẹ khâu', <KhuyuAo />, {phong: [1.0, 1.14], tam: [1000, 600]}),
  C('Tôi thấy bàn tay', 'trên mu có một mảng da sáng màu', <TayMuoi />, {phong: [1.0, 1.12]}),
  E(D('Thư à, bố nói', 'Thư à', [800, MAT_BO + 20], [1.8, 1.85], {}, {them: [AM]}), bo({noi: [[0, 12]], bieu: [[0, 'thuong']], nhin: 0.4})),
  E(D('Mặt bố ngơ ngác', 'ngơ ngác như người vừa ngủ dậy', [800, MAT_BO + 20], [1.85, 1.95], {}, {them: [AM]}), bo({bieu: [[0, 'lo']], nhin: 0.2, nhinY: [[0, 0], [20, 0.4], [40, 0]]})),
  E(D('Bố về rồi đây', 'bố về rồi đây', [800, MAT_BO + 30], [1.7, 1.72], {}, {them: [AM]}), bo({noi: [[0, 18]], bieu: [[0, 'nheNhom']], nhin: 0.4})),
  E(D('Sao gọi mãi mà', 'sao gọi mãi mà không ai ra ăn cơm', [860, 600], [1.35, 1.42], {}, {them: [AM]}), bo({noi: [[0, 56]], bieu: [[0, 'nheNhom']], nhin: 0.4, tayT: [[0, 30], [16, 70], [44, 64], [56, 30]]})),
  E(D('Tôi đứng giữa dòng', 'tôi đứng giữa dòng nước mà khóc', [1200, 640], [1.5, 1.6], {thu: thuNuoc('khoc', -0.7)}, {them: [LANH, nuoc(930)]}), {...SUP2, nguoi: {thu: {vai: THU, x: 1200, y: Y + 10, h: -1}}}),
  E(D('Tôi đã tập câu này', 'đã tập câu này cả ngày', [960, 620], [1.1, 1.2], {thu: thuNuoc('khoc', -0.8)}, {doiMat: false, them: [AM, nuoc(930)]}), bo({nhin: 0.8, bieu: [[0, 'nheNhom']]}, {thu: {vai: THU, x: 1230, y: Y + 10, h: -1}})),
  E(M('Bố ơi, tôi nói', 'bố ơi', 'thu', thuNuoc('khoc', -0.6, {noi: [['Bố ơi, tôi nói', 0, -0.4]]}), {phong: [1.9, 1.95], them: [LANH]}), THU75()),
  E(M('Bố mất rồi', 'bố mất rồi', 'thu', thuNuoc('khoc', -0.6, {noi: ['Bố mất rồi']}), {phong: [2.15, 2.2], them: [LANH]}), THU75()),
];
// Khuỷu tay áo sơ mi kẻ ô xanh, miếng vải sờn và đường chỉ khâu đi khâu lại
function KhuyuAo() { return <Svg><rect width={1920} height={1080} fill="#4b5a5c" /><circle cx={960} cy={520} r={760} fill="#ffc24a" opacity={0.14} /><clipPath id="khuyu"><path d="M 300 -80 H 900 L 1010 470 L 1990 640 V 1010 L 1000 930 Q 640 900 560 640 Z" /></clipPath>
  <g clipPath="url(#khuyu)"><rect x={-100} y={-100} width={2200} height={1300} fill="#a9c6de" />{Array.from({length: 22}, (_, i) => <path key={i} d={`M ${i * 100} -100 V 1200 M -100 ${i * 100} H 2100`} stroke="#4f7fb0" strokeWidth={26} opacity={0.42} />)}<path d="M 640 520 Q 800 560 1000 930" stroke="#1b1414" strokeWidth={6} opacity={0.35} fill="none" /></g>
  <path d="M 300 -80 H 900 L 1010 470 L 1990 640 V 1010 L 1000 930 Q 640 900 560 640 Z" fill="none" stroke="#1b1414" strokeWidth={11} strokeLinejoin="round" />
  <path d="M 690 560 Q 820 600 930 800" stroke="#2f5d8c" strokeWidth={9} fill="none" />{Array.from({length: 11}, (_, i) => { const t = i / 10, x = 690 + 240 * t, y = 560 + 240 * t * t; return <path key={i} d={`M ${x - 30} ${y + 24} L ${x + 30} ${y - 24} M ${x - 20} ${y - 22} L ${x + 22} ${y + 26}`} stroke="#f7f2e2" strokeWidth={8} strokeLinecap="round" />; })}</Svg>; }
function TayMuoi() { const f = useCurrentFrame(); return <Svg><rect width={1920} height={1080} fill="#4b5a5c" /><circle cx={960} cy={520} r={700} fill="#ffc24a" opacity={0.14} /><g transform={`translate(960 600) rotate(${Math.sin(f / 28) * 2})`}><g transform="translate(0 -40) scale(4.2)"><MuoiCam /></g><g transform="translate(0 60)"><TayVetBong ao="#8fb0cf" /></g></g></Svg>; }
export const Canh75 = canh(SUP2, NHIP75);

// ======================================================================== cảnh 76: ở đây để bố dọn
const HAI76 = (xb: number, xt: number, nen = 'ld003-quan-sup-2'): DanCanh => quanA({bep: null, nen, q: {up: true}, nguoi: {bo: {vai: BO, x: xb, y: Y + 6, s: 1.25, h: 1}, thu: {vai: THU, x: xt, y: Y + 20, h: -1}}});
// Hai trán áp vào nhau ở ngưỡng cửa
const HaiTran: React.FC<{noi?: [number, number][]; thu?: 'khoc' | 'nham'}> = ({noi, thu = 'nham'}) => {
  const f = useCurrentFrame(), k = 1 - tienDo(f, 0, 34), s = 2.15, my = (v: string) => 520 - tinhHinh(DOAN[v], 'dung').face * s;
  return <><Svg><rect width={1920} height={1080} fill="#3d4c52" /><rect x={1500} y={-60} width={300} height={1300} fill="#f0d79a" opacity={0.5} /><circle cx={960} cy={520} r={760} fill="#ffcf7a" opacity={0.2} /></Svg>
    <div style={{position: 'absolute', inset: 0, transform: `translate(${-120 * k}px, ${-60 * k}px) rotate(7deg)`, transformOrigin: '700px 520px'}}><Ai vai={BO} x={712} y={my(BO)} s={s} bieu={noi ? 'nheNhom' : 'nham'} quay={0.5} nhinY={0.3} noi={noi} /></div>
    <div style={{position: 'absolute', inset: 0, transform: 'rotate(-7deg)', transformOrigin: '1200px 520px'}}><Ai vai={THU} x={1216} y={my(THU) + 20} s={s} bieu={thu} quay={-0.5} /></div></>;
};
// @@canh 76
export const NHIP76: Nhip[] = [
  E(D('Bố nhìn tôi', 'bố nhìn tôi', [800, MAT_BO + 30], [1.7, 1.74], {}, {them: [AM]}), bo({nhin: 0.5, bieu: [[0, 'thuong']]})),
  E(D('Bố nhìn xuống bàn', 'nhìn xuống bàn tay mình', [800, MAT_BO + 60], [1.6, 1.66], {}, {them: [AM]}), bo({nhinY: 0.8, bieu: [[0, 'lo']], cam: undefined, tayT: 60, tayP: 60})),
  C('Bố nhìn xuống bàn', 'lật qua lật lại, nước nhỏ từ đầu ngón tay', <BoNhinTay />, {lech: 1.7, phong: [1.0, 1.06]}),
  E(D('Bố nhìn chiếc áo', 'nhìn chiếc áo đang mặc', [800, 640], [1.7, 1.75], {}, {them: [AM]}), bo({nhinY: 0.9, bieu: [[0, 'buon']]})),
  E(D('Bố nhìn chiếc áo', 'nhìn những cái ghế', [900, 880], [1.3, 1.35], {}, {lech: 1.3, them: [AM]}), SUP2),
  E(D('Bố nhìn chiếc áo', 'mảng tường vôi lệch ở góc trên bên trái', [260, 200], [1.8, 1.9], {}, {lech: 2.3}), quanA({bep: null, nen: IM})),
  E(D('Rất lâu', 'rất lâu', [800, MAT_BO + 30], [1.8, 1.86], {}, {them: [AM]}), bo({nhinY: 0.2, bieu: [[0, 'buon']]})),
  E(D('Bố không khóc', 'bố không khóc', [800, MAT_BO + 30], [1.9, 1.92], {}, {them: [AM]}), bo({nhin: 0.4, bieu: [[0, 'nheNhom']]})),
  C('Bố đặt cái muôi', 'úp muôi lên miệng nồi cho ngay ngắn', <UpMuoi />, {phong: [1.0, 1.06]}),
  E(D('Bố bước ra khỏi', 'bố bước ra khỏi quầy', [960, 620], [1.15, 1.2], {bo: {di: {x: 830, tu: 0, den: 1.3}, nhin: 0.8, nhinY: 0.2, bieu: 'nheNhom'}, thu: thuNuoc('khoc', -0.8)}, {doiMat: false, them: [AM, nuoc(940)]}), HAI76(640, 1230)),
  C('Bố bước ra khỏi', 'nắm lấy tay trái của tôi', <TayNam />, {lech: 1.4, phong: [1.0, 1.1]}),
  E(D('Bố kéo tôi đi', 'đi ngược dòng nước, bước nào chắc bước ấy', [760, 640], [1.2, 1.2], {bo: {di: {x: 1280, tu: 0, den: 3.6}, nhin: 1, bieu: 'dutKhoat', tayT: 60}, thu: {di: {x: 880, tu: 0, den: 3.6}, nhin: 0.8, bieu: 'khoc', tayP: 60, cam: KHONG}}, {tam1: [1080, 640], doiMat: false, them: [AM, nuoc(930)]}), HAI76(860, 460)),
  C('Đến ngưỡng cửa', 'áp trán vào trán tôi', <HaiTran />, {phong: [1.0, 1.06]}),
  C('Con về ăn cơm với', 'con về ăn cơm với mẹ đi', <HaiTran noi={[[0, 34]]} thu="khoc" />, {phong: [1.06, 1.1]}),
  E(M('Ở đây để bố dọn', 'ở đây để bố dọn', 'bo', {nhin: 0.4, nhinY: 0.2, bieu: 'nheNhom', noi: ['Ở đây để bố dọn']}, {phong: [1.7, 1.75], them: [AM]}), HAI76(960, 1500)),
  E(D('Rồi bố đẩy tôi', 'bố đẩy tôi một cái thật mạnh', [1100, 600], [1.2, 1.35], {bo: {nhin: 1, bieu: 'dutKhoat', tayP: [[0, 20], [0.2, 92], [1.4, 92]]}, thu: {di: {x: 1760, tu: 0.2, den: 0.9, chay: true}, nhin: -1, bieu: 'haHoc', tayT: 80, cam: KHONG}}, {doiMat: false, rung: [0.25, 0.4], them: [AM, nuoc(930)]}), HAI76(820, 1180)),
];
export const Canh76 = canh(SUP2, NHIP76);

// ======================================================================== cảnh 77: mảng da sáng
const NGA77 = CN('', {gio: 'dem', nguoi: {thu: {vai: THU, x: 820, y: Y - 10, tu: 'bet', h: 1}, khai: {vai: 'ld003-khai', x: 1220, h: -1}}});
const DUNG77 = CN('', {gio: 'dem', nguoi: {thu: {vai: THU, x: 820, h: 1}, khai: {vai: 'ld003-khai', x: 1160, h: -1}}});
const TU77 = GN('-toi', 23, {gio: 'dem', nguoi: {}, vat: {tu: {C: () => <TuKhach />, x: 1430, y: Y - 100}}});
const GIUONG77 = (bieu: 'haHoc' | 'khoc' | 'met', run = false) => <NamGiuong ds={[{vai: 'ld003-me-uot', x: 960, bieu, run, nghieng: 4}]} toi={0.12} uot />;
const TAYTHU = {mot: true, da: '#e9e4da', tay: AO_THU, nen: '#4d5566'};
// @@canh 77
export const NHIP77: Nhip[] = [
  E(D('Tôi ngã nhào ra nền', 'ngã nhào ra nền gạch hoa của nhà mình', [960, 720], [1.2, 1.28], {thu: {nhin: 0.3, nhinY: -0.4, bieu: 'haHoc'}, khai: {nhin: -1, nhinY: 0.6, bieu: 'haHoc'}}, {doiMat: false, rung: [0.1, 0.25], them: [nuoc(1030)]}), NGA77),
  E(D('Sau lưng tôi, cánh', 'cánh cửa kho sập lại', [KHO_X, 560], [1.7, 1.8], {}, {an: ['thu', 'khai'], rung: [0.9, 1.05], them: [chu('RẦM', 0.9, 1.9, 1060, 400, 110, -6)]}), NGA77),
  E(D('Tiếng sập ấy vừa', 'những cánh cửa khác cùng im', [1000, 600], [1.0, 1.05], {}, {}), TU77),
  E(D('Vòi nước ngừng chảy', 'vòi nước ngừng chảy', [1215, 470], [2.2, 2.25], {}, {}), PHONG('ld003-bep', {nguoi: {}})),
  E(D('Mưa ngớt dần', 'mưa ngớt dần', [420, 520], [1.5, 1.55], {}, {}), TU77),
  C('Chiếc đồng hồ treo', 'mười hai giờ năm phút', <DongHoCan gio={[[0, 12.0833]]} />, {phong: [1.1, 1.2]}),
  C('Trên gác có tiếng', 'mẹ ho rũ rượi', GIUONG77('met', true), {phong: [1.3, 1.36], tam: [960, 460], rung: [0.2, 0.7, 1.2]}),
  C('Trên gác có tiếng', 'mẹ hít vào một hơi thật dài', GIUONG77('haHoc'), {lech: 2.0, phong: [1.4, 1.55], tam: [960, 440]}),
  C('Rồi mẹ khóc', 'khóc òa lên như trẻ con', GIUONG77('khoc', true), {phong: [1.3, 1.36], tam: [960, 460]}),
  E(M('Tôi chưa bao giờ', 'chưa bao giờ mừng khi nghe mẹ khóc như đêm ấy', 'thu', {nhin: 0.2, nhinY: -0.6, bieu: 'nheNhom'}, {phong: [1.6, 1.7]}), NGA77),
  E(D('Anh Khải đỡ tôi', 'anh Khải đỡ tôi dậy', [980, 620], [1.3, 1.35], {khai: {nhin: -1, nhinY: 0.3, bieu: 'lo', tayT: 62}, thu: {nhin: 0.8, bieu: 'met', tayP: 40}}, {doiMat: false}), DUNG77),
  E(D('Anh cầm lấy bàn tay', 'cầm lấy bàn tay trái của tôi', [980, 700], [1.5, 1.6], {khai: {nhin: -1, nhinY: 0.6, bieu: [[0, 'lo'], [2.2, 'haHoc']], tayT: 74}, thu: {nhin: 0.8, bieu: 'met', tayP: 8, tayT: 40}}, {doiMat: false}), DUNG77),
  E(M('Sao tay em lạnh', 'sao tay em lạnh thế này', 'khai', {nhin: -0.7, nhinY: 0.3, bieu: 'lo', noi: [['Sao tay em lạnh', 0, -0.5]]}), DUNG77),
  E(M('Tôi nhìn xuống', 'tôi nhìn xuống', 'thu', {nhin: -0.4, nhinY: 0.9, bieu: 'lo'}, {phong: [1.8, 1.85]}), DUNG77),
  C('Bàn tay trái của tôi', 'trắng bệch, nhăn lại như ngâm nước đã lâu', <CanTayNhan {...TAYTHU} />, {phong: [1.0, 1.08]}),
  C('Và trên mu bàn tay', 'một mảng da sáng màu', <CanTayNhan {...TAYTHU} vet />, {phong: [1.1, 1.5], cang: true, chuyen: {ra: 'den', dai: 0.6}}),
];
export const Canh77 = canh(NGA77, NHIP77, [], [false, true]);
