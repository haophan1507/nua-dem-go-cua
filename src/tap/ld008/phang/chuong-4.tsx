// Chương 4 ld008 (Người ngồi trong bếp), cảnh 23–30. Khung bẻ đôi lần 1. Biểu cảm so chỉ dùng ở câu gọi chú Chắt.
import React from 'react';
import {SANG} from '../../../hoat-hinh/phang/anh-sang';
import type {BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import type {DanCanh, Nhip} from '../../../hoat-hinh/phang/nhip';
import {NamGiuong} from '../../ld003/phang/gon';
import {BaiViCan, Svg, V} from './do-ld008';
import {AnhCu, BanDo, BeDoi, CaTuot, ChuDam, CuaBuong, GiayTo, HaiHang, ManhGiay, NuaMieng, SoKy, TuThap, VatKhan} from './do-ld008-b';
import {C, D, E, HIEN_D, M, NHA_DEM, NHA_NGAY, SAN, Y, canh, chu, ng} from './gon';

const NG = 'ngan', BO = 'bo', ME = 'me', LX = 'lai';
const GO_MAT: [number, number][] = [[0, 10], [0.6, 40]];

// ======================================================================== cảnh 23: cái tên tuột đi như con cá
const DAN23: DanCanh = SAN('ngay', {nguoi: {me: ng('me', 300, {h: 1}), ngan: ng('ngan', 760, {h: 1}), bo: ng('bo', 1130, {h: -1}), lai: ng('lai-xe', 1500, {h: -1})}});
// @@canh 23
export const NHIP23: Nhip[] = [
  D('Tôi mở miệng định', 'mở miệng định nhắc, mà không có gì để nói', [NG, BO], [1.25, 1.33], {ngan: {nhin: 1, bieu: [[0, 'thuong'], [1.7, 'lo']], noi: [['Tôi mở miệng định', 0.6, -0.6]], tayP: GO_MAT}, bo: {nhin: -1, bieu: 'cuoiGuong'}}, {an: [ME, LX]}),
  E(NHA_NGAY({nguoi: {bo: ng('bo', 1560, {y: 806, tu: 'bet', h: -1, bieu: 'vui'}), ngan: ng('ngan', 1130, {h: 1, cam: {P: 'batComCung'}})}}), D('Tôi biết bố tôi cao', 'biết bố cao bao nhiêu, dép cỡ nào, canh mặn nhạt', [1340, 640], [1.12, 1.18], {ngan: {nhin: 1, nhinY: -0.2, bieu: 'vui', tayP: 60}, bo: {nhin: -1}})),
  M('Tôi vừa nghe ông Tuất', 'vừa nghe gọi tên bố trưa hôm qua', NG, {nhin: 0.2, nhinY: -0.6, bieu: 'nghiNgo'}),
  C('Vậy mà cái tên ấy', 'cái tên tuột đi như con cá', <CaTuot />, {phong: [1.0, 1.05]}),
  D('Tôi quay sang mẹ', 'tôi quay sang mẹ', [560, 640], [1.15, 1.2], {ngan: {nhin: -1, bieu: 'lo'}, me: {nhin: 1, bieu: 'lo'}}, {an: [BO, LX]}),
  M('Mẹ đứng ở cửa bếp', 'môi mấp máy, mẹ cũng không nhớ', ME, {nhin: 0.5, bieu: 'lo', noi: [['Mẹ đứng ở cửa bếp', 0.8, -0.8]]}, {phong: [1.9, 2.2], cang: true}),
];
export const Canh23 = canh(DAN23, NHIP23);

// ======================================================================== cảnh 24: chữ trên bài vị đậm hơn, giấy tờ nhòe
const DAN24: DanCanh = NHA_NGAY({nguoi: {ngan: ng('ngan', 960, {h: 1})}});
// @@canh 24
export const NHIP24: Nhip[] = [
  C('Tôi ký thay bố', 'ký thay bố một chữ nguệch ngoạc', <SoKy kieu="nguech" />, {phong: [1.0, 1.06]}),
  E(HIEN_D('ngay', {nguoi: {ngan: ng('ngan', 1130, {tu: 'xom', h: 1})}}), D('Tôi ký thay bố', 'chạy ra hiên giở cái khăn đỏ', [1130, 640], [1.25, 1.32], {ngan: {nhin: 0.4, nhinY: 0.7, bieu: 'lo', tayP: 50, tayT: 40}}, {lech: 1.9})),
  C('Tên bố nằm đấy', 'tên bố nằm đấy, từng nét rõ ràng', <BaiViCan noiTen />, {phong: [1.0, 1.1], tam: [960, 460]}),
  C('Tôi còn thấy chữ đậm', 'chữ đậm hơn hôm trước, đen nhánh', <ChuDam />, {phong: [1.0, 1.15], cang: true}),
  E(HIEN_D('ngay', {nguoi: {ngan: ng('ngan', 960, {h: 1})}}), M('Tôi đọc thầm ba lần', 'đọc thầm ba lần cho thuộc', NG, {nhinY: 0.6, noi: [['Tôi đọc thầm ba lần', 0, -0.2]], bieu: 'nghiNgo'})),
  D('Đi vào đến gian giữa', 'vào đến gian giữa thì lại quên sạch', [NG], [1.3, 1.36], {ngan: {nhin: 0.4, bieu: [[0, 'thuong'], [0.9, 'lo']], tayT: [[0, 10], [1.0, 10], [1.4, 60]]}}),
  C('Tôi lấy bút chép ra', 'chép ra mảnh giấy, gấp tư', <ManhGiay viet gap tay="ngan" />, {phong: [1.0, 1.05]}),
  C('Rồi tôi mở tủ tìm', 'ảnh còn, dấu còn, riêng chỗ ghi tên nhòe', <GiayTo />, {phong: [1.0, 1.1]}),
  C('Tờ nào cũng còn', 'như bị ai chấm ngón tay ướt vào', <GiayTo />, {lech: 2.7, phong: [1.6, 1.85], tam: [1040, 450], cang: true}),
];
export const Canh24 = canh(DAN24, NHIP24);

// ======================================================================== cảnh 25: trước năm mười tuổi không có tấm ảnh nào
const DAN25: DanCanh = NHA_NGAY({nguoi: {ngan: ng('ngan', 760, {h: 1}), me: ng('me', 1160, {h: -1})}});
// @@canh 25
export const NHIP25: Nhip[] = [
  D('Nhân thể, tôi lục', 'lục luôn chồng ảnh cũ', [NG], [1.3, 1.35], {ngan: {nhin: 0.3, nhinY: 0.7, tayT: 40, tayP: 50}}, {an: [ME]}),
  C('Có ảnh bố mẹ ngày', 'ảnh ngày cưới', <AnhCu loai="cuoi" />),
  C('Có ảnh bố mười lăm', 'mười lăm tuổi, học nghề ở xưởng mộc', <AnhCu loai="nghe" />),
  C('Lùi nữa thì có một', 'mười tuổi đứng cạnh bà, mặt nghiêm', <AnhCu loai="muoi" />, {phong: [1.0, 1.16]}),
  C('Trước tấm ấy thì', 'trước tấm ấy thì không còn gì', <AnhCu loai="trong" />),
  D('Tôi hỏi mẹ có thấy', 'bà nói nhà lụt, trôi hết', [NG, ME], [1.22, 1.28], {ngan: {nhin: 1, bieu: 'nghiNgo', noi: [['Tôi hỏi mẹ có thấy', 0, -0.3]]}, me: {nhin: -1, noi: [['Mẹ bảo bà nói nhà', 0, -0.3]], bieu: 'thuong'}}),
  C('Nhưng trong hộp vẫn', 'vẫn có ảnh ông nội, mất từ lâu hơn', <AnhCu loai="ong" />),
  M('Lụt gì mà khéo chọn', 'lụt gì mà khéo chọn thế', NG, {nhin: 0.2, bieu: 'nghiNgo'}, {phong: [1.9, 2.05]}),
];
export const Canh25 = canh(DAN25, NHIP25);

// ======================================================================== cảnh 26: đã nghi thì cái gì cũng thấy lạ
const BO_SONG: DanCanh = {nen: 'ld008-ben', gio: 'ngay', y: Y, s: 1.05, nguoi: {bo: ng('bo', 820, {lung: true})}};
// @@canh 26
export const NHIP26: Nhip[] = [
  M('Một khi đã nghi thì', 'đã nghi thì cái gì cũng thấy lạ', NG, {nhin: 0.3, nhinY: 0.2, bieu: 'nghiNgo'}),
  C('Bố đi đâu qua sông', 'sang sông cũng vòng mười hai cây số', <BanDo vong={8} />, {phong: [1.0, 1.04]}),
  E({...BO_SONG, nguoi: {bo: ng('bo', 760, {h: 1}), ngan: ng('ngan', 1130, {h: -1})}}, D('Tôi từng hỏi, bố', 'bố bảo say sóng', [BO, NG], [1.2, 1.26], {bo: {nhin: 1, bieu: 'cuoiGuong', noi: [['Tôi từng hỏi, bố', 0.8, -0.1]]}, ngan: {nhin: -1, bieu: 'nghiNgo'}})),
  C('Đò ngang sang sông có', 'đò sang có mười phút, sóng đâu mà say', <BanDo do_={4} />, {phong: [1.1, 1.18], tam: [900, 540]}),
  E(BO_SONG, D('Rồi bố không biết bơi', 'nhà cạnh sông mà không biết bơi', [900, 640], [1.05, 1.14], {})),
  E(NHA_DEM({nguoi: {bo: ng('bo', 1560, {y: 806, tu: 'bet', h: -1, })}}), D('Rồi vết chân ấy', 'miệng nó hỏi mẹ, mà chân nó tìm đến bố', [1330, 640], [1.1, 1.3], {bo: {bieu: 'nham'}}, {cang: true, tam1: [1500, 640], them: [chu('mẹ cháu đâu?', 1.2, 4.2, 620, 330, 78, -5, '#cfe2f0')]})),
  M('Hay là, tôi nghĩ', 'không dám nghĩ cho hết câu', NG, {nhin: 0, nhinY: [[0, 0], [1.4, 0.6]], bieu: [[0, 'nghiNgo'], [1.2, 'lo']]}, {phong: [2.0, 2.2]}),
  C('Trên bài vị ghi là', 'bài vị ghi mất năm chín tuổi', <BaiViCan noiTen tay={false} />, {phong: [1.35, 1.45], tam: [960, 740]}),
  C('Tấm ảnh sớm nhất chụp', 'ảnh sớm nhất chụp năm bố lên mười', <AnhCu loai="muoi" />, {phong: [1.2, 1.4], tam: [1080, 560], cang: true}),
];
export const Canh26 = canh(DAN24, NHIP26);

// ======================================================================== cảnh 27: ba người trong buồng, tủ chặn cửa
// tay mẹ nắm tay bố trên mặt chăn
const NamTay: React.FC<{mot?: boolean}> = ({mot}) => <Svg><path d="M 470 800 Q 560 720 660 730" stroke={V} strokeWidth={96} strokeLinecap="round" fill="none" /><path d="M 470 800 Q 560 720 660 730" stroke="#a58bad" strokeWidth={78} strokeLinecap="round" fill="none" />{mot ? null : <><path d="M 890 800 Q 820 720 740 742" stroke={V} strokeWidth={96} strokeLinecap="round" fill="none" /><path d="M 890 800 Q 820 720 740 742" stroke="#7f97ad" strokeWidth={78} strokeLinecap="round" fill="none" /><circle cx={722} cy={746} r={50} fill="#e0ab82" stroke={V} strokeWidth={9} /></>}<circle cx={682} cy={728} r={52} fill="#f0c9a4" stroke={V} strokeWidth={9} />{mot ? <path d="M 700 742 q 30 -16 26 -44" stroke={V} strokeWidth={9} fill="none" strokeLinecap="round" /> : null}</Svg>;
const BuongTrong: React.FC<{an?: string[]; nam?: boolean; bieu?: [BieuCam, BieuCam, BieuCam]}> = ({an = [], nam, bieu = ['lo', 'nham', 'lo']}) => (
  <div style={{position: 'absolute', inset: 0}}><NamGiuong ds={[{vai: 'ld008-me', x: 400, bieu: bieu[0], nhin: 0.5}, {vai: 'ld008-bo', x: 960, bieu: bieu[1]}, {vai: 'ld008-ngan', x: 1520, bieu: bieu[2], nhin: -0.5}].filter((d) => !an.includes(d.vai)) as never} chan="#7a6a72" s={1.9} />{nam ? <NamTay /> : null}<Svg><rect x={-300} y={-300} width={2520} height={1680} fill="#10162a" opacity={0.3} /></Svg></div>
);
const DAN27: DanCanh = {nen: 'nha-que', gio: 'dem', y: Y, s: 1.2, anhSang: SANG.denVang, loc: 'sepia(0.55) saturate(1.7) brightness(1.7)', nguoi: {me: ng('me', 660, {h: 1}), ngan: ng('ngan', 1320, {h: -1})},
  vat: {cua: {C: CuaBuong, x: 960, y: 830, tuong: true}, tu: {C: TuThap, x: 960, y: 900, tuong: true}}};
// @@canh 27
export const NHIP27: Nhip[] = [
  D('Tối hai mươi tư, mẹ', 'tối hai mươi tư, mẹ với tôi thức canh', [980, 640], [1.0, 1.06], {me: {nhin: 1, bieu: 'lo'}, ngan: {nhin: -1, bieu: 'lo'}}, {them: [chu('TỐI 24', 0.2, 1.8, 960, 220, 90)]}),
  C('Chúng tôi để bố nằm', 'bố nằm giữa, mẹ một bên, tôi một bên', <BuongTrong />, {phong: [1.0, 1.06]}),
  D('Chúng tôi để bố nằm', 'cửa buồng chặn bằng cái tủ thấp', [960, 760], [1.4, 1.5], {}, {lech: 2.6, an: [ME, NG]}),
  C('Bố ngủ rất ngoan', 'ngủ ngoan, nói mơ dạ một tiếng', <BuongTrong />, {phong: [1.5, 1.6], tam: [960, 470], them: [chu('Dạ…', 3.2, 4.1, 1180, 380, 70, 6)]}),
  C('Mẹ nắm tay bố cả đêm', 'mẹ nắm tay bố, dặn nhau đừng ngủ', <BuongTrong nam bieu={['met', 'nham', 'met']} />, {phong: [1.05, 1.1]}),
  C('Tôi chỉ chợp mắt', 'chỉ chợp mắt một thoáng', <BuongTrong bieu={['nham', 'nham', 'nham']} />, {phong: [1.5, 1.6], tam: [1400, 470], chuyen: {ra: 'den', dai: 0.4}}),
];
export const Canh27 = canh(DAN27, NHIP27);

// ======================================================================== cảnh 28: chỗ bố nằm trống không
const Trong: React.FC = () => <div style={{position: 'absolute', inset: 0}}><NamGiuong ds={[{vai: 'ld008-me', x: 400, bieu: 'nham'}]} goi={[960]} chan="#7a6a72" s={1.9} /><Svg><path d="M 690 300 Q 960 200 1230 300 Q 1290 520 1220 760 Q 960 800 700 760 Q 630 520 690 300 Z" fill="#5f7f8c" opacity={0.6} /><path d="M 760 420 q 60 -20 120 0 M 980 560 q 60 -20 130 0 M 820 660 q 50 -16 110 0" stroke="#cfe2ea" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} /></Svg><NamTay mot /><Svg><rect x={-300} y={-300} width={2520} height={1680} fill="#10162a" opacity={0.3} /></Svg></div>;
// @@canh 28
export const NHIP28: Nhip[] = [
  D('Lúc mở mắt ra, tôi', 'mở mắt ra, nghe tiếng nước nhỏ', [NG], [1.4, 1.5], {ngan: {nhin: -0.6, bieu: [[0, 'met'], [0.7, 'lo']]}}, {an: [ME]}),
  C('Mẹ gục bên thành', 'tay mẹ còn khum như đang nắm tay ai', <Trong />, {phong: [1.25, 1.35], tam: [660, 600]}),
  C('Chỗ bố nằm trống', 'chỗ bố nằm trống không, chiếu ướt đẫm', <Trong />, {phong: [1.1, 1.25], tam: [960, 540], cang: true}),
  D('Cái tủ thấp vẫn chặn', 'tủ vẫn chặn ngay ngắn trước cửa', [960, 760], [1.4, 1.52], {}, {an: [ME, NG]}),
  M('Dưới bếp có tiếng nhai', 'dưới bếp có tiếng nhai', NG, {nhin: -0.6, bieu: 'lo'}, {phong: [1.9, 2.0]}),
  D('[nhai-com-chay]', 'hai mẹ con nhìn nhau', [990, 640], [1.05, 1.15], {me: {nhin: 1, bieu: 'lo'}, ngan: {nhin: -1, bieu: 'lo'}}, {cang: true}),
];
export const Canh28 = canh(DAN27, NHIP28);

// ======================================================================== cảnh 29: người ngồi trong bếp
const S_THAN = {...SANG.denBan, nen: '#c9a595', mau: '#ff9a5a', nguon: [1480, 860] as [number, number]};
const BEP_THAN = (nguoi: DanCanh['nguoi'], vat: DanCanh['vat'] = {}): DanCanh => ({nen: 'bep', gio: 'dem', y: Y, s: 1.2, loc: 'sepia(0.5) hue-rotate(-18deg) saturate(1.5) brightness(1.15)', anhSang: S_THAN, nguoi, vat});
const DAN29: DanCanh = BEP_THAN({me: ng('me', 330, {h: 1}), ngan: ng('ngan', 700, {h: 1}), bo: ng('bo-uot', 1180, {tu: 'xom', lung: true})});
const BO_TRUOC: DanCanh = BEP_THAN({bo: ng('bo-uot', 1130, {tu: 'xom', h: -1})}, {nua: {C: NuaMieng, x: 960, y: 1022}});
// @@canh 29
export const NHIP29: Nhip[] = [
  E(DAN27, D('Tôi lay mẹ dậy, rồi', 'hai mẹ con đẩy tủ đi xuống', [980, 640], [1.05, 1.1], {me: {nhin: 1, bieu: 'lo', tayP: 80}, ngan: {nhin: -1, bieu: 'lo', tayT: 80}})),
  D('Bếp còn đỏ than, chỉ', 'bếp còn đỏ than, soi một khoảng nền', [1200, 700], [1.0, 1.1], {}, {an: [ME, NG]}),
  D('Bố ngồi xổm quay lưng', 'bố ngồi xổm quay lưng, đầu gối chạm cằm', [1180, 800], [1.35, 1.5], {}, {an: [ME, NG], cang: true}),
  M('Cả đời tôi chưa thấy', 'chưa thấy bố ngồi như thế bao giờ', NG, {nhin: 0.8, bieu: 'lo'}),
  D('Đó là kiểu ngồi của', 'kiểu ngồi của một đứa trẻ đang đói', [980, 720], [1.05, 1.12], {me: {nhin: 1, bieu: 'lo'}, ngan: {nhin: 1, bieu: 'lo'}}),
  E(BO_TRUOC, D('Tay bố cầm đôi đũa', 'tay cầm đũa ngắn, đang ăn cơm cháy', [1130, 800], [1.4, 1.48], {bo: {nhin: 0, nhinY: 0.8, bieu: 'dai', noi: [['Tay bố cầm đôi đũa', 0, 1.2]], tayP: [[0, 60], [0.5, 108], [1, 60], [1.5, 108], [2, 60]]}})),
  E(BO_TRUOC, M('Bố ăn hết miếng này', 'ăn hết miếng này đến miếng khác', BO, {nhin: 0, nhinY: 0.8, bieu: 'dai', noi: [['Bố ăn hết miếng này', 0, 0]]}, {phong: [1.7, 1.85]})),
  E(NHA_NGAY({nguoi: {bo: ng('bo', 1100, {h: 1}), ngan: ng('ngan', 700, {h: 1})}}), D('Người đàn ông hai mươi', 'người cứ thấy cơm cháy là xua tay', [BO], [1.25, 1.3], {bo: {nhin: -0.8, bieu: 'cuoiGuong', tayT: [[0, 60], [0.3, 84], [0.6, 60], [0.9, 84], [1.2, 60], [1.5, 84]]}, ngan: {nhin: 1}})),
  C('Riêng miếng ấy thì', 'riêng miếng cuối, bố bẻ đôi', <BeDoi kieu="bep" be={50} />, {phong: [1.0, 1.06]}),
  C('Bố bẻ đôi ra, đặt', 'đặt một nửa xuống nền, ngay bên cạnh', <BeDoi kieu="bep" be={-20} dat={26} />, {phong: [1.06, 1.12]}),
  C('Tôi nhìn xuống chỗ', 'dưới ánh than có hai hàng vết ướt', <HaiHang />, {phong: [1.0, 1.08]}),
  C('Chúng đi song song', 'một to, một nhỏ, cùng dừng ở chỗ bố ngồi', <HaiHang />, {phong: [1.1, 1.35], tam: [980, 300]}),
  D('Mình ơi, mẹ gọi', 'mình ơi, tiếng mẹ vỡ ra', [640, 640], [1.15, 1.22], {me: {nhin: 1, bieu: 'khoc', noi: [['Mình ơi, mẹ gọi', 0, -0.9]], tayP: 60}, ngan: {nhin: 1, bieu: 'lo'}}),
  E(BO_TRUOC, D('Bố quay lại', 'bố quay lại, vệt cháy dính trên mép', [BO], [1.3, 1.42], {bo: {nhin: -0.5, bieu: 'dai'}})),
  E(BO_TRUOC, M('Nhưng đôi mắt thì', 'mắt tròn xoe, như nhìn lên từ chỗ rất sâu', BO, {nhin: -0.4, nhinY: -0.8, bieu: 'dai'}, {phong: [2.0, 2.3], cang: true})),
  E(BO_TRUOC, D('Bố giơ một tay ra', 'giơ một tay ra, giọng một đứa trẻ', [1040, 760], [1.35, 1.45], {bo: {nhin: -0.8, nhinY: -0.6, bieu: 'dai', tayT: [[0, 10], [0.8, 104]]}})),
  E(BO_TRUOC, M('Chú Chắt ơi, cho', 'chú Chắt ơi, cho cháu lên với', BO, {nhin: -0.5, nhinY: -0.8, bieu: 'lo', noi: ['Chú Chắt ơi, cho'], tayT: 104}, {phong: [1.9, 2.1], cang: true, them: [chu('Chú Chắt ơi!', 0, 1.8, 960, 960, 92, -3)]})),
  M('Rồi bố đổ nghiêng', 'bố đổ nghiêng, ngủ thiếp đi', NG, {nhin: 0.7, bieu: 'so', run: true}, {phong: [2.0, 2.15]}),
];
export const Canh29 = canh(DAN29, NHIP29);

// ======================================================================== cảnh 30: ông Chắt là ai hả mẹ
const DAN30: DanCanh = {...DAN27, vat: {cua: DAN27.vat!.cua}, nguoi: {me: ng('me', 1130, {h: -1}), ngan: ng('ngan', 740, {h: 1})}};
const BoSot: React.FC = () => <div style={{position: 'absolute', inset: 0}}><NamGiuong ds={[{vai: 'ld008-bo', x: 960, bieu: 'met'}]} chan="#7a6a72" s={2.1} /><Svg><path d="M -60 690 Q 480 650 960 690 T 1980 680 V 1140 H -60 Z" fill="#6b7c8c" stroke={V} strokeWidth={9} /><rect x={-300} y={-300} width={2520} height={1680} fill="#10162a" opacity={0.26} /></Svg></div>;
// @@canh 30
export const NHIP30: Nhip[] = [
  C('Hai mẹ con dìu bố', 'thay quần áo khô, đắp hai lần chăn', <BoSot />, {phong: [1.0, 1.08]}),
  D('Mãi lúc ngồi được', 'mãi mới hỏi được mẹ', [ME, NG], [1.15, 1.2], {ngan: {nhin: 1, bieu: 'met'}, me: {nhin: -0.4, nhinY: 0.7, bieu: 'met', tayT: 50, tayP: 50}}),
  D('Ông Chắt là ai hả', 'ông Chắt là ai hả mẹ', [ME, NG], [1.28, 1.32], {ngan: {nhin: 1, bieu: 'nghiNgo', noi: ['Ông Chắt là ai hả']}, me: {nhin: -0.6, nhinY: 0.6, bieu: 'met'}}),
  C('Mẹ vắt cái khăn', 'vắt đến không còn giọt nào vẫn vắt', <VatKhan />, {phong: [1.0, 1.08]}),
  M('Người lái đò ở làng', 'người lái đò ở làng cũ của bà', ME, {nhin: -0.6, bieu: 'buon', noi: [['Người lái đò ở làng', 0, -0.5], ['Bà có nhắc một lần', 0, -0.4]]}, {phong: [1.75, 1.9]}),
  D('Mẹ hỏi bố con, bố', 'bố con bảo chưa gặp ông ấy bao giờ', [ME, NG], [1.25, 1.3], {me: {nhin: -1, bieu: 'lo', noi: [['Mẹ hỏi bố con, bố', 0, -0.2]]}, ngan: {nhin: 1, bieu: 'lo'}}),
  C('Mẹ hỏi bố con, bố', 'bàn tay vẫn vắt khăn', <VatKhan kho />, {lech: 2.3, phong: [1.1, 1.2]}),
];
export const Canh30 = canh(DAN30, NHIP30, [false, true]);
