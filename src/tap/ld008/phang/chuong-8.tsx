// Chương 8 ld008 (Năm người mất), cảnh 57–64. Màu sáng ấm dần. Khung bẻ đôi lần 3, khe cửa đảo chiều, bộ đếm lên năm.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {DanCanh, Nhip} from '../../../hoat-hinh/phang/nhip';
import {BatChao, BaiViNho, MamHaiBat, MamNho, OngDua, Thia} from './do-ld008';
import {BanDo, BeDoi, ChongTre, DuaTrenTay, GiaBao, GiayTo, MatSauViCan} from './do-ld008-b';
import {BiaCan, ChuoiGa, Cong, DuaCham, GocKet, KheCua, MamCa, NamNguoi, VetRa, ViLan, XeKeo} from './do-ld008-c';
import {Chu} from './do-ld008-b';
import {BEN_D, BEP_D, BUONG_D, C, CHAN_DE, D, E, HIEN_D, M, N, NHA_NGAY, SAN, Y, canh, chu, may, ng} from './gon';
import {XeMay} from './chuong-5';
import {HIEN} from './nen-ld008';

const NG = 'ngan', BA = 'ba', BO = 'bo', ME = 'me', CH = 'chat';

// ======================================================================== cảnh 57: bố cõng bà về, bát cháo
const DUONG57: DanCanh = {nen: 'duong-lang', gio: 'dem', y: Y, s: 1.15, nguoi: {}};
const DAN57: DanCanh = BUONG_D('dem', {nguoi: {bo: ng('bo', 640, {h: 1, cam: {T: <BatChao />, P: <Thia />}})}});
// @@canh 57
export const NHIP57: Nhip[] = [
  E(DUONG57, D('Đêm ấy bố cõng bà về', 'đêm ấy bố cõng bà về', [900, 620], [1.1, 1.15], {}, {them: [may(() => <Cong x={760} den={900} dai={52} guc />)]})),
  E(BEN_D({thoiTiet: 'quang', nguoi: {}, vat: {xe: {C: () => <XeKeo />, x: 1000, y: 1030}}}), D('Cái xe kéo bỏ lại', 'cái xe kéo bỏ lại ngoài bến', [1000, 720], [1.15, 1.22])),
  E({...DUONG57, nguoi: {me: ng('me', 560, {h: 1}), ngan: ng('ngan', 240, {h: 1, cam: {P: 'denBao'}})}}, D('Suốt dọc đường', 'suốt dọc đường không ai nói câu nào', [760, 640], [1.0, 1.05], {me: {nhin: 0.8, bieu: 'buon', di: {x: 560, tu: 0, den: 2.4}}, ngan: {nhin: 0.8, bieu: 'buon', tayP: 40, di: {x: 240, tu: 0, den: 2.4}}}, {giuNguoi: true, them: [may(() => <Cong x={980} den={1120} dai={72} guc />)]})),
  E(DUONG57, D('Bà gục đầu trên vai', 'bà gục đầu trên vai bố', [930, 560], [1.6, 1.68], {}, {them: [may(() => <Cong x={960} s={1.3} guc />)]})),
  E(DUONG57, D('Bà gục đầu trên vai', 'đi một quãng lại xốc bà lên cho khỏi tuột', [920, 620], [1.2, 1.28], {}, {lech: 2.9, them: [may(() => <Cong x={760} den={1040} dai={96} guc />)]})),
  E({...DUONG57, nguoi: {ngan: ng('ngan', 900, {h: 1, cam: {P: 'denBao'}})}}, D('Tôi soi đèn đi sau', 'tôi soi đèn đi sau', [NG], [1.3, 1.34], {ngan: {nhin: 0.7, nhinY: 0.6, bieu: 'buon', tayP: 56}})),
  C('Trên đường bùn chỉ', 'trên đường bùn chỉ có một hàng vết chân', <VetRa kieu="mot" />, {phong: [1.0, 1.08]}),
  E(BEP_D('dem', {nguoi: {me: ng('me', 1110, {h: 1, cam: {P: 'muoi'}})}}), D('Về đến nhà, mẹ nấu', 'mẹ nấu một nồi cháo', [1260, 660], [1.15, 1.2], {me: {nhin: 0.7, nhinY: 0.4, bieu: 'met', tayP: [[0, 58], [0.6, 74], [1.2, 58], [1.8, 74]]}})),
  D('Bố ngồi bón cho bà', 'bà gạt ra, chỉ sang bố', [BO, BA], [1.2, 1.26], {bo: {nhin: 1, bieu: 'ngui', tayP: 70, tayT: 50}, ba: {nhin: -1, bieu: 'liet', tayT: [[0, 10], [2.0, 10], [2.6, 84]]}}),
  D('Bố ăn một thìa', 'bố ăn một thìa, bón bà một thìa', [BO, BA], [1.32, 1.38], {bo: {nhin: 1, bieu: 'khoc', noi: [['Bố ăn một thìa', 0, -1.4]], tayT: 50, tayP: [[0, 116], [1.0, 70]]}, ba: {nhin: -1, bieu: 'liet', noi: [['Bố ăn một thìa', 1.4, 0]]}}),
  D('Hai mẹ con cứ thế', 'vừa ăn vừa khóc', [BO, BA], [1.4, 1.5], {bo: {nhin: 1, bieu: 'khoc', tayP: 70, tayT: 50}, ba: {nhin: -1, bieu: 'lietKhoc'}}),
  E(BUONG_D('dem', {nguoi: {ngan: ng('ngan', 640, {h: 1})}}), M('Tôi nấu cỗ đã nhiều', 'chưa thấy bữa nào ăn mặn đến thế', NG, {nhin: 0.7, bieu: 'khoc'}, {phong: [1.75, 1.88]})),
];
export const Canh57 = canh(DAN57, NHIP57);

// ======================================================================== cảnh 58: Đỗ Thị Lụa, mẹ đẻ cháu Bền
const DAN58: DanCanh = HIEN_D('ngay', {thoiTiet: 'quang', nguoi: {ngan: ng('ngan', 660, {tu: 'xom', h: 1}), ba: ng('ba', 1010, {tu: 'bet', h: -1, bieu: 'liet'}), bo: ng('bo', 1330, {tu: 'bet', h: -1})}, vat: {mam: {C: () => <MamNho />, x: 480, y: HIEN + 14, truoc: true}, vi: {C: () => <BaiViNho mo />, x: 830, y: HIEN + 10}}});
const DEM58: DanCanh = HIEN_D('dem', {nguoi: {ba: ng('ba-giua', 1290, {tu: 'bet', h: -1})}, vat: {mam: {C: () => <MamNho />, x: 860, y: HIEN + 14, truoc: true}}});
// @@canh 58
export const NHIP58: Nhip[] = [
  D('Sáng ra trời nắng', 'sáng ra trời nắng', [960, 600], [1.0, 1.03], {}, {an: [NG, BA, BO]}),
  D('Bố bế bà ra hiên', 'bố bế bà ra hiên ngồi sưởi', [BA, BO], [1.25, 1.3], {bo: {nhin: -1, bieu: 'vui', tayT: 40}, ba: {nhin: 0.4, bieu: 'liet'}}, {an: [NG]}),
  D('Tôi dọn cái mâm', 'dọn mâm bỏ quên, đem bài vị ra hong', [NG], [1.25, 1.32], {ngan: {nhin: 0.4, nhinY: 0.6, bieu: 'thuong', tayT: [[0, 60], [1.6, 20]], tayP: [[0, 20], [2.0, 70]]}}, {giuNguoi: true}),
  C('Lớp giấy đỏ dán', 'giấy đỏ ngấm nước, bong một góc', <MatSauViCan sang />, {phong: [1.0, 1.1]}),
  D('Tôi nhìn bà.', 'lần này bà không giữ tay tôi lại', [NG, BA], [1.3, 1.36], {ngan: {nhin: 1, bieu: 'nghiNgo'}, ba: {nhin: -1, bieu: 'liet'}}),
  M('Bà gật đầu, và tôi', 'bà gật đầu', BA, {nhin: -0.6, bieu: 'liet', cui: [[0, 0], [0.2, 0.4], [0.6, 0]]}, {phong: [1.7, 1.75]}),
  C('Bên dưới có một hàng', 'bên dưới có chữ khắc sâu vào gỗ', <MatSauViCan sang bong={2} />, {phong: [1.0, 1.06]}),
  C('Vẫn là nét chữ bà', 'Đỗ Thị Lụa, người làng Hạ, mẹ đẻ cháu Bền', <MatSauViCan sang chu={[36, 62, 90]} />, {phong: [1.06, 1.18]}),
  D('Tôi ngồi bệt xuống', 'ngồi bệt xuống, nhìn cái mâm chưa rửa', [560, 700], [1.35, 1.42], {ngan: {nhin: -0.8, nhinY: 0.6, bieu: 'lo'}}, {doi: {ngan: {tu: 'bet', x: 680}}}),
  C('Hai cái bát, một đôi', 'hai cái bát, một đôi đũa ngắn, một đôi dài', <MamHaiBat />, {phong: [1.0, 1.06]}),
  C('Bao nhiêu năm tôi', 'cứ nghĩ đôi đũa dài là của bà', <MamHaiBat noi="dai" />, {phong: [1.06, 1.12]}),
  N({...DEM58, nguoi: {ba: ng('ba-giua', 1230, {h: -1})}}, D('Hóa ra bà chưa từng', 'bà chưa từng ngồi ăn, bà chỉ đứng hầu', [1040, 600], [1.25, 1.32], {ba: {nhin: -0.8, nhinY: 0.6, bieu: 'thuong'}})),
  N(DEM58, D('Mỗi năm một bữa', 'nấu cho đứa con và cho người mẹ ấy', [1040, 620], [1.05, 1.18], {ba: {nhin: -0.8, nhinY: 0.5, bieu: 'nheNhom'}})),
];
export const Canh58 = canh(DAN58, NHIP58);

// ======================================================================== cảnh 59: người không hỏi là người đã biết
const DAN59: DanCanh = HIEN_D('ngay', {thoiTiet: 'quang', nguoi: {ngan: ng('ngan', 620, {tu: 'bet', h: 1}), ba: ng('ba', 1330, {tu: 'bet', h: -1, bieu: 'liet'}), bo: ng('bo', 990, {tu: 'bet', h: 1})}});
// @@canh 59
export const NHIP59: Nhip[] = [
  D('Tôi đưa miếng gỗ', 'tôi đưa miếng gỗ cho bố', [NG, BO], [1.25, 1.3], {ngan: {nhin: 1, bieu: 'buon', tayP: 74, cam: {P: <g transform="translate(0 30)"><BaiViNho mo /></g>}}, bo: {nhin: -1, bieu: 'thuong'}}),
  C('Bố lấy ngón tay lần', 'lần theo từng nét khắc, trăm lượt', <ViLan />, {phong: [1.0, 1.12]}),
  D('Rồi bố hỏi bà', 'mẹ biết con còn nhớ từ bao giờ', [BO, BA], [1.3, 1.36], {ngan: {cam: {P: null}}, bo: {nhin: 1, bieu: 'rungRung', noi: ['Mẹ biết con còn nhớ']}, ba: {nhin: -1, bieu: 'liet'}}),
  M('Bà không trả lời', 'bà không trả lời được', BA, {nhin: -0.7, bieu: 'liet'}, {phong: [1.75, 1.8]}),
  D('Qua đêm ấy, bà lại', 'bà lại nói khó như cũ', [BO, BA], [1.2, 1.24], {ba: {nhin: -1, bieu: 'liet', noi: [['Qua đêm ấy, bà lại', 0.4, -4.4]]}, bo: {nhin: 1, bieu: 'vui'}}),
  M('Qua đêm ấy, bà lại', 'chỉ nói được tên hai đứa con, tròn dấu', BA, {nhin: -0.5, bieu: 'liet', noi: [['Qua đêm ấy, bà lại', 3.4, 0]]}, {lech: 3.0, phong: [1.45, 1.5], them: [chu('Hòa', 0.7, 3.7, 520, 380, 170, -6, '#fff0c8'), chu('Bền', 1.5, 3.7, 1400, 380, 170, 5, '#fff0c8')]}),
  C('Bà đưa mắt nhìn', 'bà nhìn xuống đôi đũa ngắn', <DuaTrenTay />, {phong: [1.0, 1.05]}),
  M('Bà đưa mắt nhìn', 'rồi cười, cái miệng méo xệch', BA, {nhin: -0.8, bieu: 'lietCuoi'}, {lech: 1.7, phong: [1.8, 1.95]}),
  M('Tôi hiểu.', 'tôi hiểu', NG, {nhin: 0.8, bieu: 'rungRung'}, {phong: [1.75, 1.8]}),
  C('Năm nào trong ống', 'năm nào cũng tự nhiên có đôi đũa mới', <OngDua />, {phong: [1.0, 1.14], tam: [980, 560]}),
  D('Người không hỏi là', 'người không hỏi là người đã biết rồi', [BO, BA], [1.32, 1.38], {bo: {nhin: 1, bieu: 'rungRung'}, ba: {nhin: -1, bieu: 'liet'}}),
];
export const Canh59 = canh(DAN59, NHIP59);

// ======================================================================== cảnh 60: dạ, cháu là Bền
const XE60 = (gio: DanCanh['gio'], cho = false): DanCanh => ({nen: 'duong-lang', gio, y: Y, s: 1, nguoi: {bo: ng('bo', 900, {y: 966, h: 1})}, vat: {...(cho ? {hang: {C: () => <g transform="scale(1.35)"><ChuoiGa /></g>, x: 748, y: 930}} : {}), xe: {C: () => <g transform="scale(1.1)"><XeMay /></g>, x: 940, y: 1020, truoc: true}}});
// @@canh 60
export const NHIP60: Nhip[] = [
  E(XE60('ngay'), D('Mùa đông năm ấy', 'mùa đông năm ấy, bố đi tìm làng Hạ', [940, 700], [1.2, 1.28], {bo: {nhin: 0.8, bieu: 'dutKhoat', tayP: 62}}, {them: [chu('MÙA ĐÔNG', 0.1, 2.1, 960, 260, 92)]})),
  C('Bố đi xe máy, vẫn', 'vẫn vòng lên cầu', <BanDo vong={-6} />, {phong: [1.0, 1.05]}),
  E(SAN('ngay', {nguoi: {cau: ng('cau-gia', 960, {h: 1, cam: {P: 'gayTre'}})}}), D('Cậu ruột của bố còn', 'cậu ruột còn sống, đã gần bảy mươi', ['cau'], [1.35, 1.42], {cau: {nhin: 0.3, bieu: 'thuong'}})),
  C('Bố đứng ngoài cổng', 'bố đứng ngoài cổng, y như cậu từng đứng', <KheCua ngoai="bo" dong />, {phong: [1.0, 1.1]}),
  C('Cậu chống gậy ra', 'cậu chống gậy ra hỏi ai đấy', <KheCua ngoai="bo" dong cauGia bieu="lo" />, {phong: [1.0, 1.04]}),
  C('Bố thưa:', 'dạ, cháu là Bền', <KheCua ngoai="bo" dong to={1.45} bieu="rungRung" noi={[[18, 52]]} chu={<Chu x={960} y={1000} co={120} mau="#fff0c8" xoay={-3} bong="#000">Dạ, cháu là Bền.</Chu>} />, {phong: [1.05, 1.12], tam: [960, 560]}),
  E(NHA_NGAY({nguoi: {ngan: ng('ngan', 760, {h: 1}), bo: ng('bo', 1130, {h: -1})}}), D('Bố kể đến đấy thì', 'kể đến đấy thì thôi, tôi cũng không hỏi', [NG, BO], [1.22, 1.28], {bo: {nhin: -0.6, nhinY: 0.4, bieu: 'vui'}, ngan: {nhin: 1, bieu: 'nheNhom'}})),
  E(XE60('chieu', true), D('Chỉ thấy lúc về', 'sau xe buộc buồng chuối to, một con gà trống', [880, 740], [1.3, 1.42], {bo: {nhin: 0.8, bieu: 'vui', tayP: 62}})),
];
export const Canh60 = canh(NHA_NGAY({nguoi: {}}), NHIP60);

// ======================================================================== cảnh 61: anh Bền ơi; tấm bia
const DAN61: DanCanh = SAN('ngay', {nguoi: {me: ng('me', 640, {h: 1}), bo: ng('bo', 1240, {h: 1})}, vat: {bao: {C: GiaBao, x: 1470, y: 1016}}});
const BIA: DanCanh = {...CHAN_DE({nguoi: {chat: ng('chat', 900, {h: 1}), bo: ng('bo', 560, {h: 1})}}), nen: 'ld008-chan-de-bia', thoiTiet: 'quang'};
// @@canh 61
export const NHIP61: Nhip[] = [
  C('Giấy tờ của bố hong', 'giấy tờ hong khô, chữ hiện lại rõ như cũ', <GiayTo ro />, {phong: [1.0, 1.1]}),
  E(NHA_NGAY({nguoi: {bo: ng('bo', 1130, {h: -1}), ngan: ng('ngan', 760, {h: 1})}}), D('Bố bảo cứ để nguyên', 'mượn cả đời rồi, đổi lại thì phiền các anh', [NG, BO], [1.22, 1.3], {bo: {nhin: -1, bieu: 'vui', noi: [['Bố bảo cứ để nguyên', 0, -0.4]], tayT: [[0, 20], [0.6, 60], [2.4, 40]]}, ngan: {nhin: 1, bieu: 'vui'}})),
  M('Nhưng ở nhà thì khác', 'nhưng ở nhà thì khác', ME, {nhin: 0.5, bieu: 'cuoiGuong'}, {phong: [1.7, 1.75]}),
  D('Có hôm mẹ đứng ở', 'mẹ đỏ mặt như hồi mới cưới: anh Bền ơi', [960, 640], [1.05, 1.12], {me: {nhin: 1, bieu: 'cuoiGuong', noi: [['Có hôm mẹ đứng ở', 3.4, 0]], tayP: [[0, 20], [3.2, 20], [3.6, 100]]}, bo: {nhin: 1, nhinY: 0.6, tayP: [[0, 50], [0.5, 70], [1, 50], [1.5, 70], [2, 50], [2.5, 70], [3, 50], [3.5, 70], [4, 50]]}}, {them: [chu('Anh Bền ơi!', 3.4, 4.5, 820, 300, 104, -4)]}),
  D('Bố làm rơi cả cái', 'bố làm rơi cả cái bào', [BO], [1.35, 1.4], {bo: {nhin: -1, bieu: 'cuoiGuong', giat: [0.1], tayP: 110, tayT: 60}}, {an: [ME]}),
  E({...BIA, nguoi: {}}, D('Nấm đất dưới chân đê', 'nấm đất giờ đã có bia', [1150, 860], [1.7, 1.9])),
  C('Bia do bố tự tay đục', 'đủ họ, đủ tên', <BiaCan />, {phong: [1.0, 1.08]}),
  E(BIA, D('Hôm dựng bia, ông', 'ông Chắt mang theo ba nén nhang của chính ông', [900, 680], [1.15, 1.2], {chat: {nhin: 0.8, nhinY: 0.5, bieu: 'nheNhom', tayP: 70, cam: {P: <path d="M -8 30 L -14 -80 M 0 30 V -84 M 8 30 L 14 -80" stroke="#a03a2a" strokeWidth={7} strokeLinecap="round" />}}, bo: {nhin: 1, bieu: 'vui'}})),
  E(BIA, M('Ông bảo mấy chục năm', 'nhận vơ mấy chục năm, giờ mới được thắp thật', CH, {nhin: -0.5, bieu: 'vui', noi: [['Ông bảo mấy chục năm', 0, -0.3]]}, {phong: [1.7, 1.8]})),
];
export const Canh61 = canh(DAN61, NHIP61);

// ======================================================================== cảnh 62: mâm thứ tư đặt ở gian giữa
const SANG62 = (nguoi: DanCanh['nguoi'], vat: DanCanh['vat'] = {}): DanCanh => ({nen: 'nha-que', gio: 'chieu', y: Y, s: 1.2, nguoi, vat: {troiDem: {C: () => <rect x={-152} y={-534} width={304} height={534} fill="#1a2138" />, x: 960, y: 795, tuong: true}, ...vat}});
const MAM62: DanCanh['vat'] = {ban: {C: ChongTre, x: 960, y: 1016}, mam: {C: () => <MamNho s={1.6} />, x: 960, y: 934, truoc: true}};
const DAN62: DanCanh = SANG62({bo: ng('bo', 1400, {h: -1}), me: ng('me', 520, {h: 1})}, MAM62);
// @@canh 62
export const NHIP62: Nhip[] = [
  D('Rồi lại đến hai mươi', 'rồi lại đến hai mươi hai tháng Tám', [960, 600], [1.0, 1.04], {me: {nhin: 1, bieu: 'vui'}, bo: {nhin: -1, bieu: 'vui'}}, {them: [chu('22 THÁNG TÁM', 0.1, 1.5, 960, 190, 96)]}),
  D('Năm nay, mâm thứ tư', 'mâm thứ tư không bưng ra hiên nữa', [960, 860], [1.5, 1.6], {me: {nhin: 1}, bo: {nhin: -1}}),
  D('Nó đặt ở gian giữa', 'đặt ở gian giữa, dưới ánh đèn sáng trưng', [960, 660], [1.12, 1.18], {me: {nhin: 1, nhinY: 0.4, bieu: 'vui'}, bo: {nhin: -1, nhinY: 0.4, bieu: 'vui'}}),
  E(BEP_D('chieu', {nguoi: {ngan: ng('ngan', 1130, {h: 1, cam: {P: 'muoi'}}), ba: ng('ba', 720, {y: 880, tu: 'bet', h: 1, bieu: 'lietCuoi'})}, vat: {xeLan: {do: 'xeLan', cao: 400, x: 700, y: 1016}}}), D('Tôi nấu, bà ngồi xe', 'phết ít mỡ hành là bà gõ tay vào thành xe', [930, 660], [1.12, 1.2], {ngan: {nhin: 0.4, nhinY: 0.4, bieu: 'vui', tayP: [[0, 58], [1, 74], [2, 58]], liec: [[0, 0.4], [3.4, 0.4], [3.7, -1]]}, ba: {nhin: 1, bieu: 'lietCuoi', tayT: [[0, 20], [3.0, 20], [3.2, 60], [3.5, 20], [3.8, 60], [4.1, 20]]}})),
  C('Trên mâm vẫn là cơm', 'vẫn cơm cháy, trứng luộc, hai cái bát', <MamHaiBat moc={[2, 26, 50, 58, 64]} />, {phong: [1.0, 1.05]}),
  C('Thêm một đĩa cá kho', 'thêm đĩa cá kho, bà Lụa thích ăn cá', <MamCa />, {phong: [1.05, 1.15], tam: [860, 600]}),
  C('Bố ngồi xuống, bẻ', 'bố bẻ đôi miếng cơm cháy', <BeDoi kieu="gio" be={36} />, {phong: [1.0, 1.05]}),
  C('Một nửa bố đặt vào', 'một nửa đặt vào cái bát có đôi đũa ngắn', <BeDoi kieu="gio" be={-20} dat={10} />, {phong: [1.05, 1.1]}),
  D('Nửa kia, lần đầu', 'nửa kia bố bỏ vào miệng, nhai rất chậm', [BO], [1.4, 1.55], {bo: {nhin: -0.4, nhinY: 0.3, bieu: 'thuong', tayT: [[0, 40], [1.6, 40], [2.2, 128], [3.0, 40]], noi: [['Nửa kia, lần đầu', 2.6, 0]]}}, {an: [ME]}),
  E(SANG62({ngan: ng('ngan', 800, {h: 1}), bo: ng('bo', 1160, {h: -1})}), D('Ngon không bố', 'ngon không bố', [NG, BO], [1.3, 1.34], {ngan: {nhin: 1, bieu: 'vui', noi: ['Ngon không bố']}, bo: {nhin: -1, bieu: 'thuong'}})),
  E(SANG62({ngan: ng('ngan', 800, {h: 1}), bo: ng('bo', 1160, {h: -1})}), M('Cứng, bố nói', 'cứng, nhưng mà ngon', BO, {nhin: -0.6, bieu: [[0, 'thuong'], [1.1, 'rungRung']], noi: ['Cứng, bố nói', 'Nhưng mà ngon']}, {phong: [1.75, 1.9]})),
];
export const Canh62 = canh(DAN62, NHIP62);

// ======================================================================== cảnh 63: Bác Hòa ơi, bà Lụa ơi, về ăn cơm
const DAN63: DanCanh = HIEN_D('dem', {thoiTiet: 'quang', nguoi: {ngan: ng('ngan', 1090, {h: -1})}});
const NHA63: DanCanh = SANG62({ba: ng('ba', 1400, {y: 880, tu: 'bet', h: -1, bieu: 'lietCuoi'}), ngan: ng('ngan', 960, {h: 1})}, {xeLan: {do: 'xeLan', cao: 400, x: 1420, y: 1016}});
// @@canh 63
export const NHIP63: Nhip[] = [
  E(NHA63, M('Bà nhìn tôi, hất cằm', 'bà hất cằm ra phía cửa', BA, {nhin: -0.8, nhinY: [[0, 0], [0.8, -0.5], [1.3, 0]], bieu: 'lietCuoi'}, {phong: [1.6, 1.68]})),
  E(NHA63, M('Tôi hiểu là đến lượt', 'tôi hiểu là đến lượt mình', NG, {nhin: 0.6, bieu: 'nheNhom'}, {phong: [1.75, 1.8]})),
  D('Tôi bước ra hiên', 'đứng đúng chỗ năm ngoái tôi đứng', [1000, 620], [1.0, 1.08], {ngan: {nhin: -0.6, bieu: 'thuong', di: {x: 1090, tu: 0, den: 1.4}}}, {doi: {ngan: {x: 960}}}),
  M('Tôi bước ra hiên', 'quay mặt về phía sông, gọi thật to', NG, {nhin: -0.7, nhinY: -0.2, bieu: 'dutKhoat'}, {lech: 3.2, phong: [1.6, 1.75], doi: {ngan: {x: 1090}}}),
  D('Bác Hòa ơi!', 'bác Hòa ơi, bà Lụa ơi, về ăn cơm', [1000, 600], [1.2, 1.26], {ngan: {nhin: -0.8, bieu: 'vui', noi: ['Bác Hòa ơi!', 'Bà Lụa ơi!', 'Về ăn cơm!'], tayT: 118, tayP: 118}}, {them: [chu('Bác Hòa ơi!', 0, 3.4, 560, 300, 110, -5, '#ffe9b8'), chu('Bà Lụa ơi!', 0.8, 3.4, 1540, 330, 100, 4, '#ffe9b8'), chu('Về ăn cơm!', 2.3, 3.4, 560, 500, 120, -3, '#ffe9b8')]}),
  D('Không có tiếng ai dạ', 'không có tiếng ai dạ', [960, 620], [1.0, 1.02], {ngan: {nhin: -0.6, bieu: 'thuong'}}),
  D('Chỉ có gió từ sông', 'gió qua vườn chuối, qua chỗ tôi, vào nhà', [1040, 600], [1.25, 1.35], {ngan: {nhin: -0.3, liec: [[0, -0.8], [1.2, 0], [2.2, 0.9]], bieu: 'nheNhom'}}, {them: [may(Gio)]}),
  C('Sau lưng tôi, hai đôi', 'hai đôi đũa khẽ chạm vào thành bát', <DuaCham />, {phong: [1.0, 1.06]}),
  C('[muong-go-bat]', 'cạch, cạch', <DuaCham go />, {phong: [1.06, 1.12]}),
  C('Nhà tôi một năm vẫn', 'một năm vẫn làm bốn đám giỗ', <NamNguoi />, {phong: [1.0, 1.02]}),
  C('Nhưng có năm người', 'nhưng có năm người mất', <NamNguoi du />, {phong: [1.02, 1.05]}),
];
function Gio() { return <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{[[380, 0], [520, 9], [660, 4]].map(([y, t]) => <Vet key={y} y={y} t={t} />)}</svg>; }
const Vet: React.FC<{y: number; t: number}> = ({y, t}) => { const f = useCurrentFrame(), x = -700 + ((f + t * 3) % 70) * 40; return <path d={`M ${x} ${y} q 120 -40 240 0 t 240 0 q 90 -50 40 -90 q -50 -20 -50 26`} stroke="#dbe8f0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />; };
export const Canh63 = canh(DAN63, NHIP63);

// ======================================================================== cảnh 64: màn kết
// @@canh 64
export const NHIP64: Nhip[] = [
  C('Truyện Bốn đám giỗ', 'truyện đến đây là hết', <GocKet chu={['Bốn đám giỗ']} />, {phong: [1.0, 1.0]}),
  C('Nhà các bạn có mâm', 'nhà bạn có mâm cơm nào không ai nói là cúng ai', <GocKet chu={['Nhà bạn có mâm cơm nào', 'mà người lớn chưa bao giờ', 'nói là cúng ai không?']} />, {phong: [1.0, 1.0]}),
  C('Kể cho kênh nghe', 'kể cho kênh nghe ở phần bình luận', <GocKet chu={['Kể cho kênh nghe', 'ở phần bình luận nhé']} />, {phong: [1.0, 1.0]}),
  C('Và nếu muốn nghe', 'đăng ký kênh Nửa Đêm Gõ Cửa', <GocKet chu={['Đăng ký kênh', 'Nửa Đêm Gõ Cửa']} />, {phong: [1.0, 1.0]}),
];
export const Canh64 = canh(NHA_NGAY({nguoi: {}}), NHIP64, [false, true]);
