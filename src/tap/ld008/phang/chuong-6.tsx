// Chương 6 ld008 (Hai cụm nhang), cảnh 38–47. Hai mạch: hiện tại bố ngồi vót tre (thanh tre thêm một nấc mỗi lần cắt về), hồi ức đò đêm xanh đen. Biểu cảm so chỉ ở lúc đèn soi mặt bà.
import React from 'react';
import type {DanCanh, Nhip} from '../../../hoat-hinh/phang/nhip';
import {MamHaiBat, V} from './do-ld008';
import {BanDo, BeDoi, HaiCum, HaiHang, ManhGiay, TiengGoi} from './do-ld008-b';
import {BoXa, BongToi, ChiaDoi, DepDut, DuaRoi, DuoiNuoc, GiuaChan, HoaCan, KheCua, NuocDang, OmCo, SauCua, VotTre} from './do-ld008-c';
import {BEN_D, BEP_D, C, CHAN_DE, D, DO_D, E, HIEN_D, M, MAM_HIEN, SAN, Y, canh, chu, man, ng} from './gon';
import {NHA_CHAT, XeMay} from './chuong-5';

const NG = 'ngan', CH = 'chat', BO = 'bo', ME = 'me', BE = 'ben';
const DE: DanCanh = CHAN_DE({nguoi: {chat: ng('chat', 660, {h: 1}), ngan: ng('ngan', 1000, {h: -1})}});

// ======================================================================== cảnh 38: hai người, hai hôm, cùng một chỗ quỳ
// @@canh 38
export const NHIP38: Nhip[] = [
  D('Hai người ấy là ai', 'hai người ấy là ai hả ông', [CH, NG], [1.15, 1.22], {ngan: {nhin: -1, bieu: 'nghiNgo', noi: [['Hai người ấy là ai', 0, -1.9]]}, chat: {nhin: 1, bieu: 'buon'}}),
  M('Một người là mẹ nó', 'một người là mẹ nó', CH, {nhin: 0.6, bieu: 'buon', noi: [['Một người là mẹ nó', 0, -0.7]]}, {phong: [1.75, 1.82]}),
  C('Bà ấy ra đây ngay', 'bà ra đây ngay trong đêm', <ChiaDoi ben="trai" />, {phong: [1.0, 1.04]}),
  C('Bà ấy nhìn mặt con', 'xin chôn giúp, đừng ghi tên, đừng nói với ai', <ChiaDoi ben="trai" />, {phong: [1.25, 1.4], tam: [760, 560]}),
  M('Vì ở nhà còn một', 'vì ở nhà còn một đứa nữa', CH, {nhin: 0.5, bieu: 'buon', noi: ['Vì ở nhà còn một']}),
  M('Đứa nữa là đứa nào', 'đứa nữa là đứa nào ạ', NG, {nhin: -0.6, bieu: 'nghiNgo', noi: ['Đứa nữa là đứa nào']}),
  C('Đứa mà đêm đắm đò', 'đứa bà bế được lên bờ', <OmCo bieu="met" />, {phong: [1.0, 1.05]}),
  M('Bế nhầm.', 'bế nhầm', CH, {nhin: 0.5, nhinY: 0.4, bieu: 'buon', noi: ['Bế nhầm.']}, {phong: [2.0, 2.15], cang: true}),
  M('Ông nói hai chữ ấy', 'như có người vừa đẩy một cánh cửa', NG, {nhin: -0.4, bieu: [[0, 'nghiNgo'], [1.2, 'lo']]}, {lech: 0.7, phong: [1.8, 2.05], cang: true}),
  E(DO_D({nguoi: {lua: ng('lua', 860, {h: 1}), be: ng('ben', 1170, {h: -1})}}), D('Con của một chị đi', 'con của một chị đi cùng chuyến', [1010, 640], [1.2, 1.28], {lua: {nhin: 1, nhinY: 0.3, bieu: 'nheNhom', tayP: 60}, be: {nhin: -1, nhinY: -0.4, bieu: 'vui'}})),
  M('Tôi biết mà tôi không', 'tôi chở quá người, còn mặt mũi nào mà nói', CH, {nhin: 0.2, nhinY: 0.6, bieu: 'buon', noi: ['Tôi biết mà tôi không', 'Tôi chở quá người']}, {phong: [1.8, 1.95]}),
  E({nen: 'duong-lang', gio: 'ngay', y: Y, s: 1.2, nguoi: {be: ng('ben-15', 760, {h: 1})}, vat: {xe: {do: 'xeDapCu', x: 1010, y: 1030, truoc: true}}}, D('Rồi sáu năm sau', 'thằng bé mười lăm, tay dính mùn cưa, đạp xe tới', [900, 660], [1.15, 1.25], {be: {nhin: 0.8, bieu: 'dutKhoat', tayP: 60, tayT: 30}}, {them: [chu('6 NĂM SAU', 0.2, 2.2, 960, 260, 84)]})),
  E(NHA_CHAT({be: ng('ben-15', 800, {h: 1}), chat: ng('chat-tre', 1240, {y: 930, tu: 'bet', h: -1})}), D('Nó hỏi năm ấy chú', 'chú có vớt được đứa bé nào không', [1020, 640], [1.2, 1.26], {be: {nhin: 1, bieu: 'lo', noi: [['Nó hỏi năm ấy chú', 0, -0.2]]}, chat: {nhin: -1, bieu: 'buon'}})),
  E(CHAN_DE({nguoi: {be: ng('ben-15', 880, {h: 1}), chat: ng('chat-tre', 560, {h: 1})}}), D('Tôi dẫn nó ra đây', 'tôi dẫn nó ra đây', [860, 680], [1.15, 1.2], {be: {nhin: 1, nhinY: 0.6, bieu: 'buon'}, chat: {nhin: 1, bieu: 'buon'}})),
  C('Nó quỳ xuống khóc', 'chú đừng nói với mẹ cháu', <ChiaDoi ben="phai" />, {phong: [1.0, 1.12], tam: [860, 560]}),
  D('Tôi ngẩng lên nhìn', 'phải, ông gật đầu', [CH, NG], [1.2, 1.25], {ngan: {nhin: -1, bieu: 'lo'}, chat: {nhin: 1, bieu: 'buon', cui: [[0, 0], [1.2, 0], [1.5, 0.35], [1.9, 0]]}}),
  C('Nó tưởng bà ấy', 'nó tưởng bà không biết, bà tưởng nó đã quên', <ChiaDoi ben="ca" />, {phong: [1.0, 1.04]}),
  C('Ai hỏi cụm nhang', 'ai hỏi, ông đều nhận là nhang của ông', <HaiCum />, {phong: [1.05, 1.15], tam: [960, 760]}),
  C('Mấy chục năm nay', 'mấy chục năm, người nào ra cũng khóc', <ChiaDoi ben="ca" />, {phong: [1.04, 1.12], tam: [960, 640]}),
  M('Mà chưa một ai dám', 'chưa một ai dám gọi tên thằng bé', CH, {nhin: 0.4, bieu: 'buon', noi: ['Mà chưa một ai dám']}, {phong: [1.9, 2.05]}),
  D('Thế đứa kia tên', 'đứa kia tên thật là gì hả ông', [CH, NG], [1.2, 1.25], {ngan: {nhin: -1, bieu: 'nghiNgo', noi: [['Thế đứa kia tên', 0, -0.5]]}, chat: {nhin: 1}}),
  M('Ông lắc đầu', 'khách sang sông, chỉ thuộc tên người làng', CH, {nhin: 0.2, liec: [[0, 0.8], [0.3, -0.8], [0.6, 0.8], [0.9, 0]], bieu: 'buon'}, {phong: [1.7, 1.78]}),
  D('Rồi ông hỏi lại tôi', 'bố cô mấy hôm nay có làm sao không', [CH, NG], [1.28, 1.36], {chat: {nhin: 1, bieu: 'lo', noi: [['Bố cô mấy hôm nay', 0, 0]]}, ngan: {nhin: -1, bieu: 'lo'}}),
  C('Tôi kể vết chân', 'kể vết chân, kể miếng cơm cháy', <HaiHang />, {phong: [1.1, 1.25], tam: [980, 400]}),
  D('Ông Chắt nghe chưa', 'ông túm lấy tay áo tôi', [CH, NG], [1.35, 1.45], {chat: {nhin: 1, bieu: 'lo', tayP: [[0, 20], [0.7, 84]]}, ngan: {nhin: -1, bieu: 'lo', giat: [0.9]}}, {cang: true}),
];
export const Canh38 = canh(DE, NHIP38);

// ======================================================================== cảnh 39: hai bờ sông
const BO_KIA = (buoc?: number): DanCanh => ({nen: 'ld008-ben-kia', gio: 'chieu', y: Y, s: 1.1, nguoi: {ngan: ng('ngan', 700, {h: 1})}, vat: {boXa: {C: () => <BoXa buoc={buoc} />, x: 1308, y: 604, tuong: true}}});
// @@canh 39
export const NHIP39: Nhip[] = [
  M('Hôm nay hai mươi lăm', 'dưới ấy giữ chỗ thì không để trống', CH, {nhin: 0.7, bieu: 'lo', noi: [['Hôm nay hai mươi lăm', 0, -0.4], 'Dưới ấy đã giữ chỗ']}, {phong: [1.8, 1.95]}),
  M('Một người lên bờ', 'một người lên bờ, một người xuống thay', CH, {nhin: 0.7, bieu: 'dutKhoat', noi: ['Một người lên bờ']}, {phong: [2.0, 2.2], cang: true}),
  D('Cô về ngay đi', 'về ngay đi, trước khi trời tối', [CH, NG], [1.3, 1.36], {chat: {nhin: 1, bieu: 'dutKhoat', noi: ['Cô về ngay đi'], tayP: [[0, 20], [0.4, 100]]}, ngan: {nhin: -1, bieu: 'lo'}}),
  E(BO_KIA(), D('Tôi chạy ngược lên', 'chạy ngược lên mặt đê', [700, 660], [1.1, 1.16], {ngan: {nhin: 1, bieu: 'lo', di: {x: 700, tu: 0, den: 1.4}}}, {giuNguoi: true})),
  E({...BO_KIA(), nguoi: {ngan: ng('ngan', 640, {lung: true})}}, D('Từ trên ấy nhìn sang', 'bên kia sông là nhà tôi, là bến đò cũ', [960, 620], [1.0, 1.12])),
  E({...BO_KIA(), nguoi: {}}, D('Có một người đang', 'có một người đứng ở bến', [1290, 580], [1.7, 2.1], {}, {cang: true})),
  E({...BO_KIA(), nguoi: {}}, D('Người ấy mặc áo nâu', 'đứng ngay dưới nước, ngập đến đầu gối', [1300, 590], [3.2, 3.8], {}, {cang: true})),
  E(BO_KIA(), D('Bố ơi, tôi gào lên', 'bố ơi, lên bờ đi', [NG], [1.35, 1.42], {ngan: {nhin: 0.8, bieu: 'lo', noi: ['Bố ơi, tôi gào lên', 'Bố ơi, lên bờ đi'], tayT: 118, tayP: 118}}, {them: [chu('Bố ơi!', 0, 2.8, 1230, 270, 130, -5)]})),
  E({...BO_KIA(), nguoi: {ngan: ng('ngan', 640, {lung: true})}}, D('Gió thổi ngược', 'gió thổi ngược, tiếng rơi xuống sông', [900, 640], [1.0, 1.04], {}, {them: [chu('bố ơi…', 0.1, 2.1, 760, 640, 64, 14)]})),
  E(BO_KIA(), M('Tôi gọi điện cho mẹ', 'chuông đổ mãi, không ai nghe', NG, {nhin: 0.6, bieu: 'lo', cam: {T: 'dienThoai'}, tayT: 134}, {phong: [1.7, 1.8]})),
  C('Ngày xưa đò sang', 'ngày xưa đò sang mất mười phút', <BanDo do_={2} nguoc />, {phong: [1.0, 1.04]}),
  C('Còn tôi thì có', 'còn tôi thì có mười hai cây số', <BanDo vong={-20} nguoc />, {phong: [1.0, 1.05]}),
  E({...BO_KIA(8), nguoi: {}}, D('Người ấy bước thêm', 'người ấy bước thêm một bước', [1300, 590], [3.9, 4.3], {}, {cang: true})),
];
export const Canh39 = canh(DE, NHIP39);

// ======================================================================== cảnh 40: bố ngồi hiên, mảnh giấy, con dao và thanh tre
const DaoTre: React.FC = () => <g><path d="M 0 10 V -40" stroke={V} strokeWidth={17} strokeLinecap="round" /><path d="M 0 10 V -40" stroke="#7a4c2a" strokeWidth={10} strokeLinecap="round" /><path d="M -8 -40 L -4 -110 L 10 -40 Z" fill="#c9d0d5" stroke={V} strokeWidth={5} strokeLinejoin="round" /></g>;
const ThanhTre: React.FC = () => <g><path d="M 0 40 V -90" stroke={V} strokeWidth={20} strokeLinecap="round" /><path d="M 0 40 V -90" stroke="#cdbb74" strokeWidth={12} strokeLinecap="round" /></g>;
const DAN40: DanCanh = HIEN_D('chieu', {nguoi: {ngan: ng('ngan', 740, {tu: 'bet', h: 1}), bo: ng('bo-uot', 1080, {tu: 'bet', h: -1})}});
const VOT40: DanCanh = {...DAN40, nguoi: {...DAN40.nguoi, bo: ng('bo-uot', 1080, {tu: 'bet', h: -1, cam: {P: <DaoTre />, T: <ThanhTre />}})}};
const MO40: DanCanh = {...DAN40, nguoi: {me: ng('me', 760, {tu: 'bet', h: 1}), bo: ng('bo-uot', 1080, {tu: 'bet', h: -1})}};
// @@canh 40
export const NHIP40: Nhip[] = [
  E({nen: 'ld008-ben-kia', gio: 'chieu', y: Y, s: 1, nguoi: {ngan: ng('ngan', 700, {y: 975, h: 1})}, vat: {xe: {C: XeMay, x: 740, y: 1012, truoc: true}}}, D('Tôi không nhớ mình', 'không nhớ đã chạy xe thế nào', [760, 700], [1.25, 1.32], {ngan: {nhin: 1, bieu: 'dutKhoat', tayP: 62}}, {rung: [0.3, 0.9, 1.4]})),
  E(SAN('chieu', {nguoi: {ngan: ng('ngan', 1100, {h: 1})}, vat: {xe: {C: () => <g transform="rotate(-74)"><XeMay /></g>, x: 560, y: 1010}}}), D('Chỉ nhớ lúc ngoặt', 'quăng cả xe xuống đất mà chạy', [900, 640], [1.05, 1.12], {ngan: {nhin: 1, bieu: 'lo', di: {x: 1100, tu: 0, den: 2.6}}})),
  E(MO40, D('Bố ngồi ngoài hiên', 'bố vịn cột, hai ống quần ướt sũng', [BO, ME], [1.2, 1.28], {bo: {nhin: -0.4, bieu: 'ngui', tayP: 40}, me: {nhin: 1, bieu: 'met'}})),
  E(MO40, M('Mẹ ngồi chắn ngay', 'mẹ ngồi chắn bậc thềm, mặt còn tái', ME, {nhin: 0.3, bieu: 'met'}, {phong: [1.8, 1.9]})),
  E(MO40, M('Mẹ bảo mẹ vừa quay', 'vừa quay vào bón thuốc thì bố đi mất', ME, {nhin: -0.4, bieu: 'lo', noi: [['Mẹ bảo mẹ vừa quay', 0, -2.4]]}, {phong: [1.7, 1.78]})),
  E({nen: 'ld008-ben', gio: 'chieu', y: Y, s: 1.05, nguoi: {tuat: ng('tuat', 640, {h: 1}), bo: ng('bo-uot', 960, {h: 1}), me: ng('me', 1280, {h: -1})}}, D('Mẹ bảo mẹ vừa quay', 'hai người kéo mãi bố mới về', [960, 640], [1.15, 1.22], {tuat: {nhin: 1, bieu: 'dutKhoat', tayP: 80}, me: {nhin: -1, bieu: 'lo', tayT: 80}, bo: {nhin: 0, bieu: 'matTrang'}}, {lech: 2.7})),
  D('Giờ có tôi ở nhà', 'mẹ mới dám vào với bà', [NG, BO], [1.05, 1.1], {ngan: {nhin: 1, bieu: 'thuong'}, bo: {nhin: -0.4, bieu: 'ngui'}}),
  D('Trời đã xế chiều', 'trời đã xế chiều', [960, 560], [1.0, 1.03], {ngan: {nhin: 1}, bo: {nhin: -0.5}}),
  M('Bố thấy tôi thì cười', 'Ngần đấy à, con đi đâu mà lấm lem thế', BO, {nhin: -0.7, bieu: 'vui', noi: [['Ngần đấy à, bố nói', 0, -0.4], 'Con đi đâu mà quần áo']}, {phong: [1.7, 1.82]}),
  M('Bố đang tỉnh', 'bố đang tỉnh', NG, {nhin: 0.6, bieu: 'buon'}, {phong: [1.8, 1.85]}),
  D('Tôi không biết sẽ', 'đặt mảnh giấy vào tay bố', [NG, BO], [1.35, 1.42], {ngan: {nhin: 1, nhinY: 0.3, bieu: 'buon', tayP: [[0, 20], [2.0, 20], [2.8, 70]]}, bo: {nhin: -1, nhinY: 0.4}}),
  C('Bố đọc rất chậm', 'bố đọc rất chậm', <ManhGiay tay="bo" />, {phong: [1.0, 1.06]}),
  D('Đọc xong, vai bố', 'vai xuôi xuống, như được đặt gánh nặng', [BO], [1.45, 1.6], {bo: {nhin: 0, nhinY: 0.6, bieu: [[0, 'thuong'], [1.0, 'ngui']], cui: [[0, 0], [1.0, 0], [2.6, 0.45]]}}),
  D('Con sang bên Vực', 'con ra chỗ có hai cụm nhang', [NG, BO], [1.3, 1.35], {ngan: {nhin: 1, bieu: 'buon', noi: [['Con sang bên Vực', 0, -0.4], 'Con ra chỗ có hai']}, bo: {nhin: 0, nhinY: 0.6, bieu: 'ngui'}}),
  M('Bố không chối', 'bố không chối', BO, {nhin: 0, nhinY: 0.6, bieu: 'ngui'}, {phong: [1.85, 1.92]}),
  C('Bố gấp mảnh giấy', 'gấp lại đúng nếp cũ, đặt xuống nền hiên', <ManhGiay gap tay="bo" />, {phong: [1.0, 1.04]}),
  E(VOT40, D('Rồi như người cần có', 'với lấy con dao nhỏ và thanh tre', [NG, BO], [1.25, 1.32], {bo: {nhin: 0.3, nhinY: 0.5, bieu: 'thuong', tayP: 50, tayT: 40}, ngan: {nhin: 1, bieu: 'buon'}})),
  C('Rồi như người cần có', 'vừa vót vừa kể', <VotTre nac={0} />, {lech: 3.0, phong: [1.0, 1.06]}),
];
export const Canh40 = canh(DAN40, NHIP40);

// ======================================================================== cảnh 41: trên đò, miếng cơm cháy bẻ đôi
const VOT_TOI: DanCanh = VOT40;
// @@canh 41
export const NHIP41: Nhip[] = [
  D('Trên đò hôm ấy đông', 'trên đò hôm ấy đông lắm', [BO], [1.4, 1.46], {bo: {nhin: 0, nhinY: 0.5, bieu: 'ngui', noi: [['Trên đò hôm ấy đông', 0, -0.5]], tayP: 50, tayT: 40}}),
  C('Bố ngồi lọt thỏm', 'lọt thỏm giữa chân người lớn, đói hoa mắt', <GiuaChan />, {phong: [1.0, 1.12]}),
  C('Có một thằng bé ngồi', 'có một thằng bé ngồi bên cạnh', <GiuaChan hoa />, {phong: [1.05, 1.12], tam: [980, 620]}),
  C('Nó bằng tuổi bố', 'sún một cái răng cửa', <HoaCan />, {phong: [1.0, 1.08]}),
  C('Nó có miếng cơm cháy', 'bẻ đôi, đưa cho bố một nửa', <BeDoi kieu="do" be={62} dat={88} />, {phong: [1.0, 1.08]}),
  C('Một dăm tre cong', 'một dăm tre cong lên, rơi xuống', <VotTre nac={1} />, {phong: [1.0, 1.05]}),
  M('Bố mới cắn được', 'mới cắn được một miếng thì đò lật', BO, {nhin: 0, nhinY: 0.5, bieu: 'ngui', noi: [['Bố mới cắn được', 0, -0.3]]}, {phong: [1.85, 2.0]}),
  C('[hoi-uc-duoi-nuoc]', 'mặt nước khép lại, tối dần', <DuoiNuoc />, {phong: [1.0, 1.15], cang: true}),
];
export const Canh41 = canh(VOT_TOI, NHIP41);

// ======================================================================== cảnh 42: dưới nước tối đen
// @@canh 42
export const NHIP42: Nhip[] = [
  C('Dưới nước tối đen', 'không biết đâu là trên, đâu là dưới', <DuoiNuoc mat />, {phong: [1.0, 1.1]}),
  C('Rồi bố nghe thấy', 'tiếng một người mẹ gọi con', <TiengGoi it />, {phong: [1.0, 1.08]}),
  C('Hòa ơi.', 'Hòa ơi, Hòa ơi', <DuoiNuoc tieng />, {phong: [1.0, 1.06]}),
  M('Bố biết là không', 'biết là không phải gọi mình', BO, {nhin: 0, nhinY: 0.4, bieu: 'ngui', noi: ['Bố biết là không']}, {phong: [1.9, 2.0]}),
  C('Nhưng tối quá', 'tối quá, sợ quá, nên bố dạ', <DuoiNuoc mat da />, {phong: [1.1, 1.2], tam: [960, 700]}),
  C('Có một bàn tay', 'một bàn tay túm được tóc bố', <DuoiNuoc tum />, {phong: [1.0, 1.06]}),
];
export const Canh42 = canh(VOT_TOI, NHIP42);

// ======================================================================== cảnh 43: đèn bão soi mặt
const BEN43: DanCanh = {...BEN_D({nguoi: {ba: ng('ba-tre', 860, {tu: 'quy', h: 1}), ben: ng('ben', 1170, {h: -1})}})};
// @@canh 43
export const NHIP43: Nhip[] = [
  C('Lúc lên bờ, người ta', 'người ta giơ cái đèn bão lại gần', <OmCo soi bieu="met" />, {phong: [1.0, 1.06]}),
  E(BEN43, M('Bà nhìn thấy mặt bố', 'bà nhìn thấy mặt bố', 'ba', {nhin: 0.6, bieu: 'so'}, {phong: [2.0, 2.15], cang: true})),
  E(BEN43, M('Bố cũng nhìn thấy', 'bố cũng nhìn thấy mặt bà', BE, {nhin: -0.6, nhinY: -0.4, bieu: 'lo'}, {phong: [2.0, 2.1]})),
  C('Bố ôm chặt lấy cổ', 'ôm chặt lấy cổ bà, gọi mẹ', <OmCo bieu="dai" />, {phong: [1.05, 1.15], tam: [980, 560], them: [chu('Mẹ ơi!', 0.6, 4.2, 1130, 250, 120, -4)]}),
  C('Bà cứ run lên', 'bà run lên bần bật', <OmCo run bieu="dai" />, {phong: [1.15, 1.2], tam: [960, 560]}),
  C('Rồi bà ôm lại bố', 'rồi bà ôm lại bố', <OmCo om bieu="khoc" />, {phong: [1.2, 1.26], tam: [960, 600]}),
  C('Con dao dừng lại', 'con dao dừng lại một lúc lâu', <VotTre nac={2} dung />, {phong: [1.0, 1.08]}),
  M('Hồi ấy bố nghĩ', 'bà mất trí vì sợ nên nhận nhầm', BO, {nhin: -0.4, nhinY: 0.3, bieu: 'ngui', noi: [['Hồi ấy bố nghĩ', 0, -0.4]]}, {phong: [1.75, 1.85]}),
  D('Rồi năm này qua năm', 'bà chẳng nhắc, bố cũng không dám hỏi', [NG, BO], [1.25, 1.32], {bo: {nhin: 0, nhinY: 0.5, bieu: 'ngui', noi: ['Rồi năm này qua năm', 'Bố không dám hỏi'], tayP: 40, tayT: 40}, ngan: {nhin: 1, bieu: 'buon'}}),
  M('Con ạ, có ai được', 'được cứu rồi, ai dám hỏi có cứu nhầm không', BO, {nhin: -0.8, bieu: 'cuoiGuong', noi: ['Con ạ, có ai được']}, {phong: [1.9, 2.1]}),
];
export const Canh43 = canh(VOT_TOI, NHIP43);

// ======================================================================== cảnh 44: mâm cơm thứ tư; chiếc đũa ngắn
const HIEN44 = (ds: DanCanh['nguoi']): DanCanh => HIEN_D('dem', {nguoi: ds, vat: MAM_HIEN(960)});
// @@canh 44
export const NHIP44: Nhip[] = [
  D('Còn mâm cơm thứ tư', 'còn mâm cơm thứ tư thì sao ạ', [NG, BO], [1.2, 1.28], {ngan: {nhin: 1, bieu: 'nghiNgo', noi: [['Còn mâm cơm thứ tư', 0, -0.6]]}, bo: {nhin: -0.5, bieu: 'ngui', noi: [['Bà bảo là cúng những', 0, -0.4]], tayP: 40, tayT: 40}}),
  E(HIEN44({ba: ng('ba-tre', 700, {h: -1})}), D('Giỗ đầu tiên, bà', 'giỗ đầu tiên, bà bưng mâm ra đúng chỗ này', [860, 640], [1.1, 1.16], {ba: {nhin: -0.6, bieu: 'buon'}})),
  E(HIEN44({ba: ng('ba-tre', 700, {h: -1})}), D('Bố đang ở trong nhà', 'Hòa ơi, về ăn cơm', ['ba'], [1.35, 1.42], {ba: {nhin: -1, bieu: 'buon', noi: [['Bố đang ở trong nhà', 1.4, 0]], tayT: 100}}, {them: [chu('Hòa ơi, về ăn cơm!', 1.4, 3.1, 860, 260, 92, -4)]})),
  E(HIEN44({ba: ng('ba-tre', 700, {h: -1}), ben: ng('ben', 1080, {h: -1})}), D('Bố chạy ra, bố lại', 'đứa trẻ chạy ra từ sau lưng, bố lại dạ', [900, 640], [1.2, 1.28], {ben: {nhin: -1, bieu: 'vui', tayT: 60}, ba: {nhin: -0.6, bieu: 'khoc'}}, {them: [chu('Dạ!', 0.4, 1.7, 1430, 380, 100, 4)]})),
  E(HIEN44({ba: ng('ba-tre', 700, {h: 1})}), M('Từ năm sau, bà cấm', 'từ năm sau, bà cấm gọi cái tên ấy', 'ba', {nhin: 0.4, bieu: 'dutKhoat'}, {phong: [1.8, 1.95]})),
  D('Bố chỉ mũi dao', 'bố chỉ mũi dao ra phía bờ đê', [BO], [1.3, 1.36], {bo: {nhin: 1, bieu: 'ngui', tayP: [[0, 40], [0.6, 96]], tayT: 30}, ngan: {nhin: 1}}),
  E(HIEN44({ba: ng('ba-tre', 960, {lung: true})}), D('Mãi sau này bố mới', 'lúc gọi, bà quay mặt về đằng kia', [900, 620], [1.0, 1.15], {})),
  M('Nhớ ra rồi, bố cũng', 'nhớ ra rồi, cũng không dám nghĩ tiếp', BO, {nhin: 0, nhinY: 0.6, bieu: 'ngui'}, {phong: [1.85, 1.95]}),
  D('Bố dạ thay nó hai', 'bố dạ thay nó hai lần rồi đấy', [NG, BO], [1.3, 1.34], {bo: {nhin: -0.8, bieu: 'ngui', noi: [['Bố dạ thay nó hai', 0, -0.3]], tayP: 40, tayT: 40}, ngan: {nhin: 1, bieu: 'buon'}}),
  C('Một lần thì tranh mất mẹ', 'một lần thì tranh mất mẹ', <OmCo om bieu="buon" />, {phong: [1.1, 1.15], tam: [960, 600]}),
  C('Một lần thì tranh mất bữa', 'một lần thì tranh mất bữa cơm', <MamHaiBat />, {phong: [1.05, 1.12]}),
  C('Tôi nhìn xuống tay', 'thanh tre đã thành một chiếc đũa ngắn', <VotTre nac={3} />, {phong: [1.0, 1.12]}),
  D('Đôi đũa trong ống', 'đôi đũa trong ống là bố vót ạ', [NG, BO], [1.3, 1.35], {ngan: {nhin: 1, bieu: 'buon', noi: [['Đôi đũa trong ống', 0, -0.4]]}, bo: {nhin: 0, nhinY: 0.6, bieu: 'ngui', tayP: 40, tayT: 40}}),
  M('Bà bày toàn đũa dài', 'bố sợ nó cầm không vừa tay', BO, {nhin: -0.3, nhinY: 0.5, bieu: 'ngui', noi: [['Bà bày toàn đũa dài', 0, -0.3], 'Bố sợ nó cầm không']}, {phong: [1.8, 1.9]}),
  M('Rồi bố ngẩn ra', 'hình như năm nay bố vót rồi thì phải', BO, {nhin: 0.3, nhinY: 0.6, bieu: [[0, 'thuong'], [1.0, 'nghiNgo']], noi: ['Mà hình như năm nay']}, {phong: [1.6, 1.68]}),
  M('Tôi quay mặt đi', 'tôi quay mặt đi một lúc', NG, {nhin: -1, bieu: 'khoc'}, {phong: [1.8, 1.88]}),
];
export const Canh44 = canh(VOT_TOI, NHIP44);

// ======================================================================== cảnh 45: Ngần định nói mà không kịp
// @@canh 45
export const NHIP45: Nhip[] = [
  D('Bà mà biết bố không', 'bà biết thì chịu không nổi, con đừng nói', [NG, BO], [1.32, 1.42], {bo: {nhin: -1, bieu: 'lo', noi: [['Bà mà biết bố không', 0, -0.4], 'Con đừng nói gì'], tayP: 40, tayT: 40}, ngan: {nhin: 1, bieu: 'buon'}}),
  M('Tôi định bảo bố rằng', 'tôi định bảo bố rằng bà biết', NG, {nhin: 0.7, bieu: 'buon', noi: [['Tôi định bảo bố rằng', 0.3, -0.8]]}, {phong: [1.9, 2.0]}),
  C('Bà biết ngay từ lúc', 'bà biết ngay từ lúc cái đèn giơ lên', <OmCo bieu="buon" />, {phong: [1.35, 1.5], tam: [900, 520]}),
  C('Ba hôm sau, bà tự', 'bà tự tay vuốt mắt cho con mình', <ChiaDoi ben="trai" />, {phong: [1.1, 1.16], tam: [820, 560]}),
  E(BEP_D('dem', {nguoi: {ba: ng('ba-tre', 1080, {h: 1, cam: {P: 'muoi'}})}}), D('Ba hôm sau, bà tự', 'rồi lại quay về nấu cháo cho bố', ['ba'], [1.25, 1.32], {ba: {nhin: 0.7, nhinY: 0.4, bieu: 'khoc', tayP: [[0, 58], [0.6, 72], [1.2, 58], [1.8, 72]]}}, {lech: 2.2})),
  D('Nhưng bố chưa kể xong', 'bố kể như sợ không còn kịp nữa', [NG, BO], [1.2, 1.26], {bo: {nhin: 0.4, bieu: 'lo', noi: [['Nhưng bố chưa kể xong', 0.4, -0.3]], tayP: 40, tayT: 40}, ngan: {nhin: 1, bieu: 'buon'}}),
];
export const Canh45 = canh(VOT_TOI, NHIP45);

// ======================================================================== cảnh 46: khe cửa
// @@canh 46
export const NHIP46: Nhip[] = [
  E({nen: 'duong-lang', gio: 'chieu', y: Y, s: 1.2, nguoi: {ba: ng('ba-tre', 1090, {h: 1}), ben: ng('ben', 760, {h: 1})}}, D('Sau hôm ấy bà bỏ', 'bà bỏ làng Vực, đưa bố sang bên này sông', [940, 640], [1.05, 1.14], {ba: {nhin: 0.8, bieu: 'buon', di: {x: 1090, tu: 0, den: 4.4}}, ben: {nhin: 0.8, bieu: 'lo', di: {x: 760, tu: 0, den: 4.4}}}, {giuNguoi: true})),
  C('Được khoảng một tháng', 'một người đàn ông đến đứng ngoài cổng', <KheCua ngoai="cau" />, {phong: [1.0, 1.12]}),
  C('Là cậu ruột của bố', 'cậu ruột đi hỏi từng nhà tìm đứa cháu', <KheCua ngoai="cau" to={1.4} bieu="lo" />, {phong: [1.15, 1.25], tam: [960, 540]}),
  C('Bà bảo trong nhà', 'bà bảo trong nhà chỉ có con trai bà', <KheCua ngoai="cau" ba />, {phong: [1.1, 1.16], tam: [960, 560]}),
  C('Bố đứng ngay sau', 'bố đứng ngay sau cánh cửa, nhìn qua khe', <KheCua ngoai="cau" ben bieu="buon" />, {phong: [1.0, 1.06]}),
  C('Bố đứng ngay sau', 'cậu gầy rộc, dép đứt một quai', <DepDut />, {lech: 2.5, phong: [1.0, 1.08]}),
  C('Bố chỉ cần thưa', 'chỉ cần thưa một tiếng', <SauCua />, {phong: [1.0, 1.06]}),
  M('Cả đời bố, chỗ không', 'chỗ nên dạ thì bố lại nín thinh', BO, {nhin: -0.3, nhinY: 0.4, bieu: 'ngui', noi: ['Cả đời bố, chỗ không']}, {phong: [1.8, 1.98]}),
];
export const Canh46 = canh(VOT_TOI, NHIP46);

// ======================================================================== cảnh 47: cái tên của chính mình
const TOI47: DanCanh = {...DAN40, gio: 'dem'};
// @@canh 47
export const NHIP47: Nhip[] = [
  D('Cậu gọi bố mãi', 'cậu gọi bố mãi', [NG, BO], [1.3, 1.34], {bo: {nhin: 0.3, bieu: 'ngui', noi: [['Cậu gọi bố mãi', 0, -0.3]], tayP: 40, tayT: 40}, ngan: {nhin: 1, bieu: 'buon'}}),
  M('Cậu gọi là', 'cậu gọi là, cậu gọi', BO, {nhin: 0.4, bieu: [[0, 'thuong'], [0.8, 'nghiNgo']], noi: ['Cậu gọi là', 'cậu gọi']}, {phong: [1.85, 1.95]}),
  C('Bố nhíu mày', 'con dao đứng yên trên thanh tre', <VotTre nac={2} dung />, {phong: [1.0, 1.1], cang: true}),
  D('Cậu gọi bố là gì', 'cậu gọi bố là gì ạ', [NG, BO], [1.32, 1.4], {ngan: {nhin: 1, bieu: 'lo', noi: [['Cậu gọi bố là gì', 0, -1.6]]}, bo: {nhin: 0, bieu: 'nghiNgo', tayP: 40, tayT: 40}}),
  M('Môi bố mấp máy', 'thử một tiếng, bỏ, thử tiếng khác', BO, {nhin: 0.2, bieu: 'lo', noi: [['Môi bố mấp máy', 0.2, -1.6], ['Môi bố mấp máy', 1.6, -0.4]]}, {phong: [1.9, 2.05]}),
  M('Tôi nhìn thấy nỗi', 'nỗi hoảng hốt dâng lên như nước dâng', BO, {nhin: -0.2, bieu: 'lo'}, {phong: [2.05, 2.2], cang: true, them: [man(NuocDang)]}),
  C('Cái tên đi mượn', 'cái tên đi mượn, đứa bé kia lấy lại rồi', <ManhGiay tay="bo" />, {phong: [1.0, 1.1]}),
  D('Còn cái tên của chính', 'giấu kỹ quá, giờ không tìm ra nữa', [BO], [1.4, 1.65], {bo: {nhin: 0, nhinY: 0.6, bieu: 'matTrang', tayP: 20, tayT: 20}, ngan: {nhin: 1, bieu: 'buon'}}),
  M('Tôi quên mất là phải', 'quên mất là phải canh trời tối', NG, {nhin: -0.3, liec: [[0, 0.6], [0.8, -0.9]], bieu: 'lo'}, {phong: [1.8, 1.92]}),
  D('Mặt trời đã xuống', 'mặt trời đã xuống sau bờ đê', [960, 560], [1.0, 1.03], {ngan: {nhin: -0.6, bieu: 'lo'}, bo: {nhin: 0, nhinY: 0.6}}),
  D('Bóng tối tràn qua', 'bóng tối tràn lên tới bậc thềm', [960, 580], [1.03, 1.1], {ngan: {nhin: -0.6, bieu: 'lo'}, bo: {nhin: 0, nhinY: 0.6}}, {them: [man(BongToi)]}),
  C('Chiếc đũa đang vót', 'chiếc đũa vót dở lăn xuống bậc thềm', <DuaRoi />, {phong: [1.0, 1.05]}),
  E(TOI47, D('Bố quay sang nhìn', 'lễ phép và sợ sệt, như nhìn người lạ', [NG, BO], [1.3, 1.42], {bo: {nhin: -0.7, liec: [[0, 0.6], [0.8, -1]], bieu: 'dai', run: true}, ngan: {nhin: 1, bieu: 'lo'}})),
  E(TOI47, M('Rồi bố hỏi, đúng', 'đúng từng chữ tôi đã nghe dưới hốc hiên', NG, {nhin: 0.7, bieu: 'lo'}, {phong: [1.8, 2.05], cang: true})),
  E(TOI47, M('Cô ơi, cô có thấy', 'cô ơi, cô có thấy mẹ cháu đâu không', BO, {nhin: -0.6, bieu: 'dai', noi: ['Cô ơi, cô có thấy']}, {phong: [1.95, 2.3], cang: true})),
];
export const Canh47 = canh(VOT_TOI, NHIP47, [false, true]);
