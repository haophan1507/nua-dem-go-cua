// Chương 2 ld008 (Cúng người còn sống), cảnh 8–14. Lối viết gọn: gon.tsx.
// Giấu: giấy đỏ ở mặt sau bài vị chưa bóc, bà không nói lý do; bóng nhỏ chỉ là bóng trên tường.
import React from 'react';
import {SANG} from '../../../hoat-hinh/phang/anh-sang';
import type {BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import type {DanCanh, Nhip} from '../../../hoat-hinh/phang/nhip';
import {BaiViNho, CaiHoc, KhanDuoiCot, NganTu, Svg, V} from './do-ld008';
import {BongTuong, ChanBo, KeoChan, DayPhoi, MamUot, MatSauViCan, NuaTrung, SoChan, TrongHoc, VetChanHien} from './do-ld008-b';
import {BUONG_D, C, D, E, HIEN_D, M, MAM_HIEN, NHA_DEM, canh, chu, ng, Y} from './gon';
import {NamGiuong} from '../../ld003/phang/gon';

const N = 'ngan', BA = 'ba', BO = 'bo';
const ViCam: React.FC = () => <g transform="translate(0 30)"><BaiViNho mo /></g>;
const DenPin: React.FC = () => <g><path d="M 10 -16 L 230 -96 V 96 L 10 16 Z" fill="#ffe6a8" opacity={0.28} /><rect x={-34} y={-12} width={46} height={24} rx={6} fill="#4a4f58" stroke={V} strokeWidth={4.5} /></g>;

// ======================================================================== cảnh 8: soi đèn xuống hốc
const DAN8: DanCanh = HIEN_D('dem', {thoiTiet: 'mua', nguoi: {ngan: ng('ngan', 1330, {y: 1066, s: 1.05, h: -1, bieu: 'lo', cam: {T: <g transform="scale(-1 1)"><DenPin /></g>}})}});
const BO_NHA = NHA_DEM({thoiTiet: 'mua', nguoi: {bo: ng('bo', 1180, {h: -1})}});
// @@canh 8
export const NHIP8: Nhip[] = [
  D('Tôi không nhớ mình đã', 'đã ở dưới sân, đèn pin soi vào hốc', [1130, 860], [1.2, 1.3], {ngan: {nhin: -1, nhinY: 0.3, tayT: 74, run: true}}),
  C('Chỉ nhớ lúc soi', 'từ trong hốc nhìn ra: vệt đèn chạy lung tung', <TrongHoc />, {phong: [1.0, 1.05], locNen: 'brightness(0.3)'}),
  C('Trong ấy không có ai', 'hốc trống, đất khô ráo, gỗ vụn', <CaiHoc />, {phong: [1.1, 1.25], tam: [960, 720], locNen: 'brightness(0.4)'}),
  M('Mưa to như thế', 'không một giọt nào hắt được vào', N, {nhin: -0.6, nhinY: 0.4, bieu: 'nghiNgo', tayT: 74}),
  E(BO_NHA, D('Ngần ơi, bố lại', 'bố gọi ra: con gọi gì bố thế', [BO], [1.3, 1.35], {bo: {nhin: -1, bieu: 'thuong', noi: ['Con gọi gì bố thế'], tayT: [[0, 8], [0.6, 40]]}})),
  D('Không ạ, tôi đáp', 'con đọc nhầm tờ sớ thôi', [1230, 830], [1.35, 1.4], {ngan: {nhin: -0.4, nhinY: -0.5, bieu: 'cuoiGuong', noi: [['Không ạ, tôi đáp', 0, -0.6], 'Con đọc nhầm'], tayT: 20}}),
];
export const Canh8 = canh(DAN8, NHIP8);

// ======================================================================== cảnh 9: nửa quả trứng
const DAN9: DanCanh = HIEN_D('dem', {thoiTiet: 'mua', nguoi: {ngan: ng('ngan', 850, {tu: 'xom', h: 1, bieu: 'lo'})}, vat: MAM_HIEN(1090)});
const TRONG_NHA3: DanCanh = NHA_DEM({thoiTiet: 'mua', nguoi: {ngan: ng('ngan', 620, {h: 1}), bo: ng('bo', 1560, {y: 806, tu: 'bet', h: -1})}});
// @@canh 9
export const NHIP9: Nhip[] = [
  D('Tôi leo lên hiên', 'leo lên hiên thu dọn mâm', [980, 640], [1.25, 1.32], {ngan: {nhin: 0.8, nhinY: 0.6, tayP: [[0, 10], [0.8, 54]]}}),
  C('Đĩa cơm cháy ỉu', 'cơm cháy ỉu vì mưa, hai bát vẫn úp', <MamUot />, {phong: [1.0, 1.12]}),
  C('Nhưng quả trứng luộc', 'quả trứng chỉ còn một nửa', <NuaTrung />, {phong: [1.0, 1.12]}),
  C('Hàm răng ấy nhỏ', 'hàm răng nhỏ, thiếu một cái răng cửa', <NuaTrung thieu />, {phong: [1.35, 1.5], tam: [1080, 430]}),
  M('Tôi làm nghề nấu nướng', 'chuột gặm mèo tha thế nào tôi biết hết', N, {nhin: 0.5, nhinY: 0.6, bieu: 'nghiNgo'}),
  D('Tôi đứng nhìn nửa', 'đứng nhìn một lúc rồi trút cả vào xô', [N], [1.3, 1.36], {ngan: {nhin: 0.5, nhinY: 0.7, bieu: 'coNen', tayP: [[0, 40], [2.4, 40], [3.0, 84]]}}, {doi: {ngan: {tu: 'dung', x: 1000}, mam: {an: true}}}),
  E(TRONG_NHA3, D('Mẹ tôi hôm ấy sang', 'mẹ đi ăn cưới, trong nhà chỉ còn ba người', [1100, 640], [1.0, 1.06], {ngan: {nhin: 1, bieu: 'lo'}, bo: {nhin: -0.6}})),
];
export const Canh9 = canh(DAN9, NHIP9);

// ======================================================================== cảnh 10: đưa bài vị cho bà xem
const DAN10: DanCanh = BUONG_D('dem', {thoiTiet: 'mua', nguoi: {ngan: ng('ngan', 590, {h: 1})}});
const PHAN: DanCanh = NHA_DEM({nguoi: {bo: ng('bo', 1560, {y: 806, tu: 'bet', h: -1, bieu: 'vui'})}});
// @@canh 10
export const NHIP10: Nhip[] = [
  D('Tôi giấu bài vị', 'giấu bài vị trong vạt áo, khép cửa', [760, 640], [1.1, 1.18], {ngan: {di: {x: 590, tu: 0, den: 2.0}, nhin: 1, bieu: 'lo', tayT: 46, tayP: 40}, ba: {nhin: -0.6}}, {doi: {ngan: {x: 260}}}),
  D('Bà ơi, cái này', 'bà ơi, cái này là thế nào ạ', [BA, N], [1.2, 1.26], {ngan: {nhin: 1, noi: [['Bà ơi, cái này', 0, -0.6]], bieu: 'nghiNgo', tayP: [[0, 20], [0.5, 84]]}, ba: {nhin: -1}}, {doi: {ngan: {cam: {P: <ViCam />}}}}),
  M('Bà nhìn miếng gỗ', 'bà nhìn miếng gỗ không còn khăn bọc', BA, {nhin: -0.8, nhinY: 0.2, bieu: 'liet'}, {phong: [1.9, 2.1]}),
  M('Tôi chưa bao giờ', 'chưa thấy ai sợ đến như vậy', BA, {nhin: -0.6, bieu: 'liet', run: true}, {phong: [2.1, 2.3], cang: true}),
  D('Bà nhìn qua vai tôi', 'bà nhìn qua vai tôi, về phía cửa', [760, 620], [1.15, 1.25], {ba: {nhin: -1, nhinY: -0.6}, ngan: {bieu: 'lo'}}, {tam1: [560, 600]}),
  M('Cháu đọc lên rồi', 'cháu đọc lên rồi, cháu lỡ miệng', N, {nhin: 0.7, nhinY: 0.2, bieu: 'buon', noi: [['Cháu đọc lên rồi', 0, -0.5], 'Cháu lỡ miệng'], tayP: 40}),
  M('Nước mắt bà chảy', 'nước mắt chảy xuống hai bên thái dương', BA, {nhin: -0.4, bieu: 'lietKhoc'}, {phong: [2.0, 2.1]}),
  D('Bà lắc đầu, bàn tay', 'bàn tay lành đập xuống chiếu: bên, bên', [BA], [1.3, 1.4], {ba: {nhin: -0.5, bieu: 'lietKhoc', liec: [[0, -0.6], [0.5, 0.5], [1, -0.6]], tayT: [[0, 60], [0.3, 14], [0.7, 60], [1.0, 14], [1.4, 60], [1.7, 14]], noi: ['Bên…', 'bên…#2']}}, {an: [N], rung: [0.3, 1.0, 1.7]}),
  E(PHAN, D('Bố cháu vẫn đang ngồi', 'bố vẫn đang ngồi ngoài kia', [1360, 640], [1.15, 1.22], {bo: {nhin: -0.6, nhinY: 0.4}})),
  M('Sao bà lại cúng', 'sao bà lại cúng bố cháu', N, {nhin: 0.7, nhinY: 0.2, bieu: 'lo', noi: ['Sao bà lại cúng', 'Năm nào bà cũng'], tayP: 40}),
  M('Bà nhắm mắt lại', 'nhắm mắt một lúc lâu, rồi gật đầu', BA, {bieu: 'nham', nhinY: [[0, 0], [1.2, 0], [1.6, 0.9], [2.0, 0]], cui: [[0, 0], [1.3, 0], [1.7, 0.4], [2.2, 0]]}, {phong: [1.8, 1.9]}),
  D('Tôi không giận bà', 'không giận, chỉ không hiểu nổi', [BA, N], [1.15, 1.2], {ngan: {nhin: 1, bieu: 'buon', tayP: 10}, ba: {nhin: -0.6, bieu: 'liet'}}),
  E({...PHAN, nguoi: {...PHAN.nguoi, ba: ng('ba', 1180, {h: 1, cam: {P: 'batComUp'}, bieu: 'vui'})}}, D('Bà thương bố nhất nhà', 'miếng ngon nào cũng để phần bố', [1330, 640], [1.12, 1.18], {ba: {nhin: 1, nhinY: 0.2, tayP: 66}, bo: {nhin: -1, bieu: 'vui'}})),
  E(HIEN_D('dem', {nguoi: {ba: ng('ba', 780, {tu: 'quy', h: 1})}, vat: MAM_HIEN(960)}), D('Vậy mà năm nào bà', 'năm nào cũng nấu mâm cơm, mời về ăn giỗ', [900, 640], [1.18, 1.3], {ba: {nhin: 0.7, nhinY: 0.5, bieu: 'buon', tayT: 40, tayP: 40}})),
  C('Vậy mà năm nào bà', 'giỗ của người đang ngồi trong nhà', <KhanDuoiCot />, {lech: 2.7, phong: [1.0, 1.1], tam: [1010, 700]}),
];
export const Canh10 = canh(DAN10, NHIP10);

// ======================================================================== cảnh 11: mặt sau có giấy đỏ
const DAN11: DanCanh = BUONG_D('dem', {thoiTiet: 'mua', nguoi: {ngan: ng('ngan', 590, {h: -1})}});
// @@canh 11
export const NHIP11: Nhip[] = [
  C('Tôi mở cái tủ kê', 'mở tủ, định cất về chỗ cũ', <NganTu />, {phong: [1.0, 1.1], locNen: 'brightness(0.4)'}),
  C('Đầu ngón tay tôi', 'đầu ngón tay chạm phải mặt sau', <MatSauViCan cham />, {phong: [1.0, 1.06], locNen: 'brightness(0.4)'}),
  C('Ở đấy có dán', 'giấy đỏ gồ lên từng gờ', <MatSauViCan cham />, {phong: [1.4, 1.6], tam: [960, 540], locNen: 'brightness(0.4)'}),
  C('Tôi định bóc ra', 'bà nắm lấy cổ tay tôi, rất chặt', <MatSauViCan nam />, {phong: [1.1, 1.2], tam: [1160, 700], locNen: 'brightness(0.4)', cang: true}),
  M('Tôi định bóc ra', 'bà lắc đầu', BA, {nhin: -0.8, bieu: 'liet', liec: [[0, -1], [0.4, 0.2], [0.8, -1], [1.2, 0.2], [1.6, -1]]}, {lech: 2.2, phong: [2.0, 2.15]}),
  D('Vâng, cháu không xem', 'vâng, cháu không xem nữa', [BA, N], [1.2, 1.26], {ngan: {nhin: 1, bieu: 'buon', noi: [['Vâng, cháu không xem', 0, -0.5]], tayP: 60}, ba: {nhin: -1, tayT: [[0, 66], [2.4, 66], [2.9, 10]]}}),
];
export const Canh11 = canh(DAN11, NHIP11);

// ======================================================================== cảnh 12: bố lạnh chân
const DAN12: DanCanh = NHA_DEM({thoiTiet: 'mua', nguoi: {ngan: ng('ngan', 1160, {h: 1}), bo: ng('bo', 1560, {y: 806, tu: 'bet', h: -1})}});
// @@canh 12
export const NHIP12: Nhip[] = [
  E(HIEN_D('dem', {thoiTiet: 'mua', nguoi: {ngan: ng('ngan', 820, {h: 1})}, vat: {day: {C: DayPhoi, x: 980, y: 470, truoc: true}}}), D('Tôi đem cái khăn đỏ', 'vắt khăn đỏ lên dây phơi', [940, 580], [1.2, 1.28], {ngan: {nhin: 0.6, nhinY: -0.4, tayP: [[0, 40], [0.8, 128]]}})),
  C('Lúc quay vào gian', 'hai bàn chân xoa vào nhau, có vệt nước', <ChanBo xoa />, {phong: [1.0, 1.1], tam: [960, 640]}),
  D('Trở trời hay sao', 'trở trời hay sao, tự nhiên lạnh chân thế', [BO, N], [1.12, 1.18], {bo: {nhin: -1, bieu: 'cuoiGuong', noi: [['Trở trời hay sao', 0, -0.4], 'Tự nhiên lạnh chân']}, ngan: {nhin: 1, bieu: 'lo'}}),
  D('Tôi bóp chân cho bố', 'chân lạnh như ngâm dưới nước đã lâu', [1420, 760], [1.3, 1.4], {ngan: {nhin: 1, nhinY: 0.4, bieu: [[0, 'thuong'], [2.4, 'lo']], tayP: [[0, 60], [0.5, 74], [1, 60], [1.5, 74], [2, 60]]}, bo: {nhin: -0.8, nhinY: 0.6}}, {doi: {ngan: {tu: 'xom', x: 1250}}}),
  C('Tôi đi đun ấm nước', 'ngâm chân nước gừng bốc hơi nghi ngút', <ChanBo chau />, {phong: [1.0, 1.1], tam: [960, 640]}),
  M('Nước bốc hơi nghi ngút', 'mà bố vẫn cứ rùng mình', BO, {bieu: 'met', nhinY: 0.3, run: true}),
  M('Bố ho mấy tiếng', 'ho mấy tiếng, cười bảo chắc bố già rồi', BO, {nhin: -0.6, bieu: [[0, 'coNen'], [1.0, 'cuoiGuong']], giat: [0.2, 0.6], noi: [['Bố ho mấy tiếng', 1.4, -0.1]]}, {phong: [1.7, 1.78]}),
  D('Năm mươi tuổi mà già', 'năm mươi tuổi mà già gì', [BO, N], [1.12, 1.16], {ngan: {nhin: 1, bieu: 'vui', noi: [['Năm mươi tuổi mà già', 0, -0.4]]}, bo: {nhin: -1, bieu: 'vui', noi: [['Ừ nhỉ, bố đáp', 0, -0.4]]}}, {doi: {ngan: {tu: 'dung', x: 1160}}}),
  M('Rồi bố ngồi im', 'như đang tính lại có đúng năm mươi không', BO, {nhin: 0, nhinY: -0.4, bieu: [[0, 'thuong'], [0.6, 'nghiNgo']], liec: [[0, 0], [1, -0.7], [2, 0.6]]}, {phong: [1.9, 2.15]}),
];
export const Canh12 = canh(DAN12, NHIP12);

// ======================================================================== cảnh 13: tiếng chân ngoài hiên
const DAN13: DanCanh = BUONG_D('dem', {nguoi: {}});
const Nam: React.FC<{bieu: BieuCam; nhin?: number; keo?: boolean}> = ({bieu, nhin = 0, keo}) => <div style={{position: 'absolute', inset: 0}}><NamGiuong ds={[{vai: 'ld008-ngan', x: 960, bieu, nhin}]} chan="#6b7c8c" s={2.3} />{keo ? <KeoChan /> : null}<Svg><rect x={-300} y={-300} width={2520} height={1680} fill="#10162a" opacity={0.3} /></Svg></div>;
// @@canh 13
export const NHIP13: Nhip[] = [
  C('Đêm ấy tôi ngủ', 'ngủ chập chờn', <Nam bieu="nham" />, {phong: [1.0, 1.04]}),
  C('Tôi nghe mưa, nghe', 'nghe mưa, nghe tiếng sông, nghe bà đập tay', <Nam bieu="met" nhin={-0.7} />, {phong: [1.04, 1.12], tam: [960, 460]}),
  C('Rồi ngoài hiên có', 'ngoài hiên có tiếng chân', <Nam bieu="lo" nhin={0.9} />, {phong: [1.25, 1.35], tam: [960, 430]}),
  C('[chan-tran-uot]', 'bóng tàu lá, một bóng nhỏ chạy ngang', <BongTuong chay={34} />, {phong: [1.0, 1.05], locNen: 'brightness(0.3)'}),
  C('Tôi nằm im, kéo chăn', 'kéo chăn lên tận cằm, tự nhủ là tàu lá', <Nam bieu="coNen" nhin={0.4} keo />, {phong: [1.1, 1.2], tam: [960, 460]}),
];
export const Canh13 = canh(DAN13, NHIP13);

// ======================================================================== cảnh 14: vết chân tới ngưỡng cửa thì hết
const DAN14: DanCanh = HIEN_D('dem', {nguoi: {ngan: ng('ngan', 960, {h: 0})}});
// @@canh 14
export const NHIP14: Nhip[] = [
  E({nen: 'bep', gio: 'dem', y: Y, s: 1.2, anhSang: {...SANG.denBan, nguon: [1480, 800]}, nguoi: {ngan: ng('ngan', 1130, {h: 1})}}, D('Bốn giờ sáng, tôi', 'bốn giờ sáng dậy nhóm bếp, hẹn mười mâm cỗ', [1230, 660], [1.1, 1.2], {ngan: {nhin: 0.7, nhinY: 0.4, tayP: [[0, 50], [0.7, 66], [1.4, 50], [2.1, 66], [2.8, 50]], bieu: 'met'}}, {them: [chu('4 GIỜ SÁNG', 0.3, 2.8, 700, 220, 90)]})),
  D('Trời đã tạnh hẳn', 'kéo cửa, bật bóng đèn hiên', [960, 580], [1.05, 1.15], {ngan: {nhin: 0, nhinY: 0.2, tayP: [[0, 10], [1.0, 60], [1.6, 20]]}}),
  C('Nền gạch đã khô', 'trên nền gạch khô có một hàng vết chân', <VetChanHien so={5} tu={20} />, {phong: [1.0, 1.05], locNen: 'brightness(0.5)'}),
  C('Vết chân bé tí', 'ngắn chưa bằng bàn tay tôi xòe ra', <SoChan />, {phong: [1.0, 1.08]}),
  C('Chúng đi từ phía', 'từ vườn chuối lên, đứng lại chỗ bày mâm', <VetChanHien so={6} tu={4} />, {phong: [1.0, 1.1], tam: [860, 680]}),
  C('Rồi chúng đi tiếp', 'tới sát ngưỡng cửa thì hết', <VetChanHien so={9} tu={-40} />, {phong: [1.05, 1.25], tam: [1060, 340]}),
  C('Tôi cúi soi đi soi', 'soi đi soi lại, tìm dấu chân quay ra', <VetChanHien xong soi />, {phong: [1.3, 1.36], tam: [1060, 340]}),
  M('Không có.', 'không có', N, {nhin: 0, nhinY: [[0, 0.7], [0.9, 0]], bieu: 'lo'}, {phong: [2.0, 2.3], cang: true}),
];
export const Canh14 = canh(DAN14, NHIP14);

