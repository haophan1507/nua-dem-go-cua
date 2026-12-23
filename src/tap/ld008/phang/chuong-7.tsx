// Chương 7 ld008 (Gọi đúng tên), cảnh 48–56. Bờ sông đêm mưa. Hòa chỉ là dáng đầu vai; tiếng gọi giữa sông không có hình. Hai đỉnh: Hòa ơi (53), Bền ơi (55–56). Không vẽ người chìm.
import React from 'react';
import type {DanCanh, Nhip} from '../../../hoat-hinh/phang/nhip';
import {Chu, ManhGiay} from './do-ld008-b';
import {BanhLun, DauRoi, LuatVo, ManTuot, MatSong, SongDem, TayDap, TayThanhXe, VetRa, XeKeo} from './do-ld008-c';
import {Ai, BEN_D, BUONG_D, C, D, E, HIEN_D, M, NHA_DEM, NHA_NGAY, Y, canh, chu, ng} from './gon';

const NG = 'ngan', BA = 'ba', ME = 'me';
const CHU_XANH = '#cfe2f0', CHU_AM = '#ffe9b8';
const Oi: React.FC<{x?: number; y?: number; co?: number}> = ({x = 1420, y = 420, co = 150}) => <Chu x={x} y={y} co={co} mau={CHU_XANH} xoay={-5} o={0.85}>ơi…</Chu>;

// ======================================================================== cảnh 48: hiên trống, hai hàng vết chân đi ra
const HIEN48 = (nguoi: DanCanh['nguoi']): DanCanh => HIEN_D('dem', {nguoi, thoiTiet: 'mua'});
// @@canh 48
export const NHIP48: Nhip[] = [
  E(NHA_DEM({nguoi: {ngan: ng('ngan', 1000, {h: 1})}}), D('Tôi chạy vào gọi mẹ', 'tôi chạy vào gọi mẹ', [NG], [1.2, 1.26], {ngan: {nhin: 1, bieu: 'lo', noi: ['Tôi chạy vào gọi mẹ'], di: {x: 1000, tu: 0, den: 1.4}}})),
  D('Từ hiên vào đến', 'lúc chạy ra thì hiên đã trống không', [960, 640], [1.0, 1.1], {ngan: {nhin: -0.6, bieu: 'lo'}, me: {nhin: -0.6, bieu: 'lo'}}),
  E(HIEN48({}), D('Trời lại đổ mưa', 'trời lại đổ mưa', [960, 640], [1.05, 1.08])),
  C('Trên bậc thềm có hai', 'hai hàng vết chân đi xuống sân', <VetRa kieu="ra" />, {phong: [1.0, 1.08]}),
  C('Lần này thì chúng', 'lần này chúng đi ra, về phía bờ đê', <VetRa kieu="vuon" />, {phong: [1.0, 1.1]}),
  M('Một người lên bờ', 'một người lên bờ, một người xuống thay', NG, {nhin: -0.4, bieu: 'lo'}, {phong: [1.8, 1.95], cang: true}),
  M('Tôi đã được dặn', 'được dặn trước mà vẫn để trời tối', ME, {nhin: -0.6, bieu: 'lo'}, {phong: [1.8, 1.9]}),
];
export const Canh48 = canh(HIEN48({ngan: ng('ngan', 780, {h: -1}), me: ng('me', 1100, {h: -1})}), NHIP48);

// ======================================================================== cảnh 49: bà đập tay, bà muốn ra bến
const DAN49: DanCanh = BUONG_D('dem', {nguoi: {ngan: ng('ngan', 620, {h: 1}), me: ng('me', 1430, {h: -1})}, vat: {man: {C: ManTuot, x: 1010, y: 330, an: true, truoc: false}}});
// @@canh 49
export const NHIP49: Nhip[] = [
  E(NHA_DEM({nguoi: {ngan: ng('ngan', 900, {h: 1})}}), M('Phía sau lưng tôi', 'phía sau lưng bỗng có tiếng đập', NG, {nhin: 0.8, bieu: 'lo'}, {phong: [1.8, 1.9]})),
  C('[cua-dap-don]', 'bàn tay lành đập vào thành giường', <TayDap />, {phong: [1.0, 1.06], cang: true}),
  D('Bà đang đập tay', 'bà đang đập tay vào thành giường', [BA], [1.35, 1.4], {ba: {nhin: -0.6, bieu: 'liet', tayT: [[0, 60], [0.3, 20], [0.6, 60], [0.9, 20], [1.2, 60], [1.5, 20]]}}, {an: [ME, NG]}),
  D('Bà đập mạnh đến nỗi', 'màn tuột móc, người trườn ra mép chiếu', [1000, 620], [1.2, 1.3], {ba: {nhin: -0.8, bieu: 'lietKhoc', tayT: 90, run: true}, ngan: {nhin: 1, bieu: 'lo'}, me: {nhin: -1, bieu: 'lo'}}, {doi: {man: {an: false}}}),
  M('Bên…', 'bên, bên', BA, {nhin: -0.4, bieu: 'liet', noi: ['Bên…']}, {phong: [1.7, 1.75], them: [chu('Bên…', 0, 0.9, 1330, 330, 120, -4, CHU_XANH)]}),
  D('Bà muốn ra bến', 'bà muốn ra bến phải không ạ, bà gật', [NG, BA], [1.25, 1.32], {ngan: {nhin: 1, bieu: 'lo', noi: ['Bà muốn ra bến']}, ba: {nhin: -1, bieu: 'liet', cui: [[0, 0], [2.4, 0], [2.7, 0.4], [3.1, 0]]}}),
  D('Mẹ bảo trời mưa', 'bà ốm thế này, khác nào hại bà', [BA, ME], [1.2, 1.26], {me: {nhin: -1, bieu: 'lo', noi: [['Mẹ bảo trời mưa', 0, -0.4]], tayT: 50}, ngan: {nhin: 1}, ba: {nhin: 0.4, bieu: 'liet'}}),
  D('Tôi nói với mẹ', 'người dỗ được nó chỉ có bà thôi', [NG, BA], [1.2, 1.28], {ngan: {nhin: 1, bieu: 'dutKhoat', noi: [['Tôi nói với mẹ', 0.7, 0]], tayP: 40}, me: {nhin: -1, bieu: 'lo'}}),
  M('Mẹ nhìn tôi, rồi', 'mẹ nhìn tôi, rồi đi lấy áo mưa', ME, {nhin: -0.8, bieu: [[0, 'lo'], [1.0, 'dutKhoat']]}, {phong: [1.8, 1.9]}),
];
export const Canh49 = canh(DAN49, NHIP49);

// ======================================================================== cảnh 50: xe kéo trong mưa
const XE = (x: number, lac = false): DanCanh['vat'] => ({xe: {C: () => <XeKeo lac={lac} />, x, y: 1046, truoc: true}});
const DAN50: DanCanh = {nen: 'duong-lang', gio: 'dem', thoiTiet: 'mua', y: Y, s: 1.1, nguoi: {me: ng('me', 560, {h: -1}), ba: ng('ba', 1010, {y: 930, tu: 'bet', h: -1, bieu: 'liet'}), ngan: ng('ngan', 1400, {h: -1})}, vat: XE(1010)};
// @@canh 50
export const NHIP50: Nhip[] = [
  D('Chúng tôi đặt bà lên', 'đặt bà lên xe kéo, lót chăn, trùm áo mưa', [980, 700], [1.1, 1.2], {me: {nhin: 1, bieu: 'lo', tayP: 50}, ngan: {nhin: -1, bieu: 'lo', tayT: 60}, ba: {nhin: -0.6, bieu: 'liet'}}),
  E({...DAN50, vat: XE(1010, true)}, D('Mẹ kéo, tôi đẩy', 'mẹ kéo, tôi đẩy', [980, 680], [1.0, 1.05], {me: {nhin: -1, bieu: 'dutKhoat', tayP: 60, di: {x: 560, tu: 0, den: 1.4}}, ngan: {nhin: -1, bieu: 'dutKhoat', tayT: 84, di: {x: 1400, tu: 0, den: 1.4}}, ba: {nhin: -0.8, bieu: 'liet'}}, {giuNguoi: true})),
  C('Đường ra bờ đê trơn', 'đường trơn như đổ mỡ, bánh lún xuống bùn', <BanhLun />, {phong: [1.0, 1.06], rung: [0.6, 1.3]}),
  E({...DAN50, vat: XE(1010, true), nguoi: {...DAN50.nguoi, ngan: ng('ngan', 1400, {tu: 'quy', h: -1})}}, D('Đường ra bờ đê trơn', 'ngã rồi lại dậy', [1180, 720], [1.2, 1.28], {me: {nhin: 1, bieu: 'lo'}, ngan: {nhin: -1, bieu: 'coNen', tayT: 80}, ba: {nhin: 0.4, bieu: 'liet'}}, {lech: 2.2})),
  C('Bà nằm trên xe không', 'bà không kêu, chỉ nắm chặt thành xe', <TayThanhXe />, {phong: [1.0, 1.08]}),
];
export const Canh50 = canh(DAN50, NHIP50);

// ======================================================================== cảnh 51: nước tới ngực, tới vai
const DAN51: DanCanh = BEN_D({nguoi: {me: ng('me', 600, {h: -1}), ngan: ng('ngan', 940, {h: -1, cam: {T: 'denBao'}}), ba: ng('ba', 1320, {y: 930, tu: 'bet', h: -1, bieu: 'liet'})}, vat: XE(1320)});
const LUNG = (nguoi: 'hai' | 'mot'): React.ReactNode => <><Ai vai="ld008-ngan" x={300} y={1420} s={1.9} lung />{nguoi === 'hai' ? <Ai vai="ld008-me" x={1640} y={1420} s={1.9} lung /> : null}</>;
// @@canh 51
export const NHIP51: Nhip[] = [
  D('Qua khỏi mặt đê là', 'bến đò cũ, bậc đá chìm gần hết', [960, 680], [1.0, 1.08], {me: {nhin: -1, bieu: 'lo'}, ngan: {nhin: -1, bieu: 'lo', tayT: 40}, ba: {nhin: -1, bieu: 'liet'}}),
  D('Tôi giơ đèn lên', 'tôi giơ đèn lên', [NG], [1.35, 1.4], {ngan: {nhin: -1, bieu: 'lo', tayT: [[0, 40], [0.6, 120]]}}),
  C('Bố đứng dưới nước', 'bố đứng dưới nước, nước đã đến ngực', <SongDem w={600} bo={{x: 960, s: 1.0, muc: [0.34, 0.36], lung: true}} sau={LUNG('hai')} />, {phong: [1.0, 1.1]}),
  C('Bên cạnh bố có một', 'bên cạnh có một dáng người nhỏ xíu', <SongDem bo={{x: 1130, s: 1.7, muc: [0.36, 0.36], lung: true}} be={{x: 690, s: 1.5}} />, {phong: [1.0, 1.12], tam: [900, 520]}),
  M('Nó không kéo bố', 'nó không kéo bố, phải nói cho rõ chỗ này', NG, {nhin: -0.6, bieu: 'lo'}, {phong: [1.8, 1.95]}),
  C('Nó chỉ đứng đấy', 'nó chỉ đứng đấy, quay về phía chúng tôi, chờ', <SongDem be={{x: 960, s: 1.9}} />, {phong: [1.0, 1.12]}),
  C('Thứ kéo bố đi ở', 'thứ kéo bố đi ở ngoài kia', <MatSong goi />, {phong: [1.0, 1.05]}),
  C('Từ giữa dòng nước', 'một tiếng gọi, không ra giọng đàn ông hay đàn bà', <MatSong goi />, {phong: [1.05, 1.16], tam: [1000, 520]}),
  C('Từ giữa dòng nước', 'không nghe được là gọi ai', <SongDem w={600} goi bo={{x: 960, s: 1.0, muc: [0.36, 0.36], lung: true}} />, {lech: 3.4, phong: [1.0, 1.1]}),
  C('Ơi…', 'chỉ còn mỗi cái đuôi: ơi', <MatSong goi chu={<Oi />} />, {phong: [1.1, 1.15]}),
  C('Dạ, bố đáp', 'dạ, bố bước thêm một bước', <SongDem bo={{muc: [0.36, 0.4], bieu: 'matTrang', noi: [[4, 16]], nhinY: -0.1}} />, {phong: [1.0, 1.06]}),
  C('Người không có tên', 'không có tên thì ai gọi cũng tưởng gọi mình', <SongDem bo={{muc: [0.4, 0.4], bieu: 'matTrang'}} />, {phong: [1.3, 1.42], tam: [960, 480]}),
  D('Bố ơi, tôi gào lên', 'bố ơi, tôi gào lên', [NG], [1.35, 1.4], {ngan: {nhin: -1, bieu: 'lo', noi: ['Bố ơi, tôi gào lên'], tayT: 110}}, {them: [chu('Bố ơi!', 0, 1.5, 620, 260, 120, -5)]}),
  D('Mình ơi, mẹ gọi', 'mẹ lội xuống thì ngã, tôi phải lôi mẹ lên', [770, 680], [1.2, 1.28], {me: {nhin: -1, bieu: 'khoc', noi: [['Mình ơi, mẹ gọi', 0, -3]], tayT: 90}, ngan: {nhin: -1, bieu: 'lo', tayT: 60}}, {doi: {me: {tu: 'quy'}}, them: [chu('Mình ơi!', 0, 1.6, 420, 300, 104, -5)]}),
  C('Bố không quay lại', 'bố không quay lại', <SongDem w={600} bo={{x: 960, s: 1.05, muc: [0.4, 0.4], lung: true}} sau={LUNG('hai')} chu={<><Chu x={420} y={330} co={70} mau="#e9d8b8" o={0.5}>bố ơi…</Chu><Chu x={1480} y={300} co={70} mau="#e9d8b8" o={0.5}>mình ơi…</Chu></>} />, {phong: [1.0, 1.08]}),
  C('Ơi…', 'ơi, tiếng gọi gần hơn', <MatSong goi chu={<Oi x={1180} y={520} co={210} />} />, {phong: [1.0, 1.06]}),
  C('Dạ.', 'thêm một bước nữa, nước lên đến vai', <SongDem bo={{muc: [0.4, 0.45], bieu: 'matTrang', noi: [[2, 14]]}} />, {phong: [1.05, 1.14], tam: [960, 540], cang: true}),
];
export const Canh51 = canh(DAN51, NHIP51);

// ======================================================================== cảnh 52: cả nhà chỉ còn một người nhớ
const DAN52: DanCanh = BEN_D({nguoi: {ngan: ng('ngan', 780, {tu: 'quy', h: 1}), ba: ng('ba', 1110, {y: 930, tu: 'bet', h: -1, bieu: 'liet'})}, vat: XE(1110)});
// @@canh 52
export const NHIP52: Nhip[] = [
  D('Tôi chạy lại bên xe', 'quỳ xuống bùn, nâng đầu bà dậy', [NG, BA], [1.2, 1.3], {ngan: {nhin: 1, bieu: 'lo', tayP: [[0, 20], [1.4, 84]]}, ba: {nhin: -1, bieu: 'liet'}}),
  M('Tôi biết phải làm gì', 'biết phải làm gì mà không làm được', NG, {nhin: 0.4, nhinY: 0.4, bieu: 'khoc'}, {phong: [1.8, 1.9]}),
  C('Cái tên ấy, tôi đọc', 'trong đầu trống trơn, mảnh giấy bỏ lại ngoài hiên', <ManhGiay ten={false} />, {phong: [1.0, 1.08]}),
  M('Cả nhà bây giờ chỉ', 'cả nhà chỉ còn một người nhớ', BA, {nhin: -0.6, bieu: 'liet'}, {phong: [1.8, 1.95]}),
  D('Bà ơi, bà gọi nó', 'bốn mươi mốt năm rồi nó chờ bà gọi', [NG, BA], [1.3, 1.36], {ngan: {nhin: 1, bieu: 'khoc', noi: [['Bà ơi, bà gọi nó', 0, -0.4], 'Bốn mươi mốt năm rồi'], tayP: 84}, ba: {nhin: -1, bieu: 'liet'}}),
  C('Mỗi lần có người gọi', 'nó đều dạ, mà có ai ra đón nó đâu', <SongDem be={{x: 960, s: 1.6}} />, {phong: [1.0, 1.1]}),
  M('Bà lắc đầu quầy quậy', 'bà lắc đầu, nước mưa lẫn nước mắt', BA, {nhin: -0.3, liec: [[0, -1], [0.4, 1], [0.8, -1], [1.2, 1], [1.6, -1], [2.0, 0]], bieu: 'lietKhoc'}, {phong: [1.7, 1.8]}),
  M('Tôi hiểu bà sợ gì', 'tôi hiểu bà sợ gì', NG, {nhin: 0.7, bieu: 'buon'}, {phong: [1.85, 1.9]}),
  C('Cả đời bà giữ mỗi', 'giỗ thứ tư, không ai được gọi tên bố', <LuatVo />, {phong: [1.0, 1.06]}),
  M('Bà sợ gọi đứa này', 'sợ gọi đứa này về thì mất đứa kia', BA, {nhin: -0.6, bieu: 'lietKhoc'}, {phong: [1.85, 1.95]}),
  D('Bố cháu biết hết rồi', 'bố biết từ lúc còn ở dưới nước', [NG, BA], [1.32, 1.4], {ngan: {nhin: 1, bieu: 'khoc', noi: [['Bố cháu biết hết rồi', 0, -0.4], 'Bố biết từ lúc còn'], tayP: 84}, ba: {nhin: -1, bieu: 'liet'}}),
  M('Bố không phải con bà', 'bố chưa bao giờ muốn làm con ai khác', NG, {nhin: 0.7, bieu: 'khoc', noi: ['Bố không phải con bà']}, {phong: [1.8, 2.0]}),
  C('Bà gọi đi.', 'bà gọi đi, câu luật vỡ đôi', <LuatVo vo={6} />, {phong: [1.06, 1.1], cang: true}),
  M('Gọi đúng tên từng', 'gọi đúng tên từng đứa một', BA, {nhin: -0.7, bieu: 'liet'}, {lech: 0.2, phong: [1.9, 2.05]}),
];
export const Canh52 = canh(DAN52, NHIP52);

// ======================================================================== cảnh 53: Hòa ơi, về ăn cơm, con
const DAN53: DanCanh = BEN_D({nguoi: {ngan: ng('ngan', 1400, {h: -1}), ba: ng('ba', 1010, {y: 930, tu: 'bet', h: -1, bieu: 'liet'}), me: ng('me', 600, {h: -1})}, vat: XE(1010)});
// @@canh 53
export const NHIP53: Nhip[] = [
  M('Bà nhìn tôi.', 'cái nhìn ấy, đến giờ vẫn chưa quên', BA, {nhin: 0.6, bieu: 'lietKhoc'}, {phong: [1.8, 2.05]}),
  D('Rồi bà quay ra sông', 'rồi bà quay ra sông', [BA], [1.35, 1.4], {ba: {nhin: -1, bieu: 'liet'}, ngan: {nhin: -1, bieu: 'lo'}}, {an: [ME]}),
  M('Lần đầu, miệng bà', 'lần đầu chỉ có hơi bật ra', BA, {nhin: -0.8, bieu: 'liet', noi: [['Lần đầu, miệng bà', 0.8, -0.6]]}, {phong: [1.7, 1.78], them: [chu('h…', 0.9, 2.4, 560, 560, 70, -5, '#b9cbd8')]}),
  D('Lần thứ hai có tiếng', 'lần thứ hai có tiếng, gió thổi bạt đi', [BA], [1.35, 1.42], {ba: {nhin: -1, bieu: 'liet', noi: [['Lần thứ hai có tiếng', 0.1, -1.4]]}, ngan: {nhin: -1, bieu: 'lo'}}, {an: [ME], them: [chu('Hoa ơ…', 0.3, 2.3, 520, 360, 110, 12, '#cfdbe4')]}),
  C('Bà chống bàn tay lành', 'chống tay lành, nhấc cả nửa người đã liệt', <TayThanhXe chong />, {phong: [1.0, 1.1]}),
  M('Gân cổ bà nổi hằn', 'gân cổ bà nổi hằn', BA, {nhin: -0.8, bieu: 'liet', run: true}, {phong: [2.1, 2.25], cang: true}),
  C('Và lần thứ ba thì', 'lần thứ ba, cả khúc sông ấy nghe thấy', <SongDem w={600} mua={0.2} bo={{x: 1080, s: 1.0, muc: [0.45, 0.45], lung: true}} be={{x: 820, s: 0.86}} />, {phong: [1.0, 1.1]}),
  M('Hòa ơi!', 'Hòa ơi, về ăn cơm, con', BA, {nhin: -0.8, bieu: 'lietKhoc', noi: ['Hòa ơi!', 'Về ăn cơm, con!'], tayT: 110}, {phong: [1.5, 1.56], cang: true, them: [chu('Hòa ơi!', 0, 1.8, 420, 400, 176, -6, CHU_AM), chu('Về ăn cơm, con!', 0.5, 1.8, 1545, 420, 74, -4, CHU_AM)]}),
  C('Bố giật nảy người', 'bố giật nảy người, quay phắt lại', <SongDem bo={{muc: [0.45, 0.43], bieu: 'lo', dai: 10}} be={{x: 480, s: 1.5}} />, {phong: [1.15, 1.2], tam: [960, 500], cang: true}),
  E(NHA_NGAY({nguoi: {ba: ng('ba-giua', 760, {h: 1}), bo: ng('bo-tre', 1120, {h: -1})}}), D('Bốn mươi mốt năm nay', 'bốn mươi mốt năm, bà gọi là bố dạ', [940, 640], [1.2, 1.26], {ba: {nhin: 1, bieu: 'vui'}, bo: {nhin: -1, bieu: 'vui', noi: [['Bốn mươi mốt năm nay', 1.0, -0.4]]}})),
  C('Bà gọi là bố dạ, bé', 'dạ đến thành quen như thở', <SongDem bo={{muc: [0.43, 0.43], bieu: 'rungRung'}} be={{x: 480, s: 1.5}} />, {lech: 0.8, phong: [1.25, 1.4], tam: [960, 480]}),
  C('Tôi thấy miệng bố', 'miệng bố đã mở ra rồi', <SongDem bo={{muc: [0.43, 0.43], bieu: 'rungRung', noi: [[2, 40]]}} />, {phong: [1.6, 1.75], tam: [960, 470], cang: true}),
  C('Rồi bố đưa cả hai', 'bố đưa hai tay bịt chặt miệng mình', <SongDem bo={{muc: [0.43, 0.43], bieu: 'khoc', bit: true}} />, {phong: [1.1, 1.18], tam: [960, 520]}),
  C('Bố bịt chặt đến mức', 'hai vai rung lên, nước mắt tràn qua kẽ tay', <SongDem bo={{muc: [0.43, 0.43], bieu: 'khoc', bit: true, run: true}} />, {phong: [1.45, 1.6], tam: [960, 480]}),
  C('Bố nhìn xuống đứa bé', 'gật đầu với đứa bé, như nhường', <SongDem bo={{x: 1120, s: 1.7, muc: [0.42, 0.44], bieu: 'khoc', quay: -1, nhinY: 0.6, bit: true}} be={{x: 660, s: 1.5}} />, {phong: [1.0, 1.1], tam: [900, 560]}),
  C('Mặt sông im bặt', 'mặt sông im bặt, tiếng gọi cũng tắt', <SongDem w={600} mua={0} bo={{x: 1080, s: 1.0, muc: [0.44, 0.44]}} be={{x: 820, s: 0.86}} />, {phong: [1.0, 1.05]}),
  C('Trong khoảng lặng ấy', 'một giọng trẻ con, như đã nín thở chờ rất lâu', <SongDem mua={0} be={{x: 960, s: 1.9, sang: 0.36}} />, {phong: [1.0, 1.2], tam: [960, 540]}),
  C('Dạ!', 'dạ, con đây', <SongDem mua={0} be={{x: 960, s: 1.9, sang: 0.5}} chu={<><Chu x={960} y={290} co={190} mau={CHU_AM} xoay={-4} bong="#ff9a4a">Dạ!</Chu><Chu x={1420} y={420} co={120} mau={CHU_AM} xoay={5} bong="#ff9a4a">Con đây!</Chu></>} />, {phong: [1.05, 1.1]}),
];
export const Canh53 = canh(DAN53, NHIP53);

// ======================================================================== cảnh 54: mẹ đây, mẹ đây rồi
const DAN54: DanCanh = BEN_D({nguoi: {ngan: ng('ngan', 1400, {h: -1}), ba: ng('ba', 1040, {y: 930, tu: 'bet', h: -1, bieu: 'liet'})}, vat: XE(1040)});
const XOA: [number, number][] = [[0, 40], [0.5, 66], [1.2, 50], [1.9, 66], [2.6, 50], [3.3, 66], [4.0, 50], [4.7, 66]];
// @@canh 54
export const NHIP54: Nhip[] = [
  C('Cái dáng nhỏ lội vào', 'cái dáng nhỏ lội vào bờ', <SongDem bo={{x: 1180, s: 1.5, muc: [0.44, 0.44], bieu: 'khoc', bit: true}} be={{x: 760, s: 1.6, muc: 0.34, di: [-190, 44]}} />, {phong: [1.0, 1.06]}),
  M('Nó đi ngang qua tôi', 'chỉ ngửi thấy mùi nước sông, rồi mùi mỡ hành', NG, {nhin: -0.2, liec: [[0, -0.9], [1.4, 0], [2.6, 0.9]], nhinY: 0.5, bieu: 'buon'}, {phong: [1.7, 1.82]}),
  C('Từng vết chân ướt', 'vết chân hiện trên bậc đá, trên bùn', <VetRa kieu="len" />, {phong: [1.0, 1.08]}),
  D('Bà đưa tay ra khoảng', 'xoa một mái đầu chỉ mình bà thấy', [900, 700], [1.35, 1.45], {ba: {nhin: -0.8, nhinY: 0.6, bieu: 'lietKhoc', tayT: XOA}}, {an: [NG]}),
  M('Mẹ đây, bà nói', 'mẹ đây rồi, mẹ xin lỗi con', BA, {nhin: -0.6, nhinY: 0.6, bieu: 'lietKhoc', noi: ['Mẹ đây, bà nói', 'Mẹ đây rồi.', 'Mẹ xin lỗi con.'], tayT: 60}, {phong: [1.8, 2.0]}),
  C('Ngay trước mắt tôi', 'vết chân cuối cùng khô dần', <VetRa kieu="len" kho />, {phong: [1.05, 1.16], tam: [960, 620]}),
];
export const Canh54 = canh(DAN54, NHIP54);

// ======================================================================== cảnh 55: chữ Bên tìm lại được dấu
// @@canh 55
export const NHIP55: Nhip[] = [
  C('Nhưng bố thì vẫn ở', 'nhưng bố thì vẫn ở dưới sông', <SongDem w={600} bo={{x: 960, s: 1.05, muc: [0.44, 0.44], bieu: 'matTrang'}} sau={LUNG('mot')} />, {phong: [1.0, 1.08]}),
  C('Cái tên đã trả rồi', 'mặt trống trơn, không còn là ai cả', <SongDem bo={{muc: [0.44, 0.44], bieu: 'matTrang'}} />, {phong: [1.15, 1.5], tam: [960, 480]}),
  C('Nước xô một cái', 'nước xô, chân hẫng, nước lên đến cằm', <SongDem bo={{muc: [0.44, 0.52], bieu: 'matTrang', dai: 24}} />, {phong: [1.1, 1.2], tam: [960, 560], cang: true, rung: [0.2]}),
  C('Ngoài kia, tiếng gọi', 'tiếng gọi lại nổi lên, gần hơn', <MatSong goi chu={<Oi x={1080} y={540} co={230} />} />, {phong: [1.0, 1.12]}),
  C('Dạ, bố đáp', 'dạ, bố đáp', <SongDem bo={{muc: [0.52, 0.52], bieu: 'matTrang', noi: [[2, 14]]}} />, {phong: [1.3, 1.36], tam: [960, 560]}),
  C('Bố bước tới, và nước', 'chỗ bố đứng chỉ còn vòng sóng', <MatSong vong />, {phong: [1.0, 1.06]}),
  D('Bà nhoài hẳn ra khỏi', 'mỗi người ôm một bên giữ bà lại', [BA], [1.2, 1.3], {ba: {nhin: -1, bieu: 'lietKhoc', tayT: 110, run: true}, ngan: {nhin: -1, bieu: 'khoc', tayT: 84}, me: {nhin: 1, bieu: 'khoc', tayP: 84}}),
  M('Bà gọi, và lần này', 'lần này bà gọi một cái tên khác', BA, {nhin: -0.8, bieu: 'lietKhoc', noi: [['Bà gọi, và lần này', 0, -3.4]]}, {phong: [1.7, 1.85]}),
  M('Bà gọi, và lần này', 'cái tên đã nghe suốt một tháng nay', NG, {nhin: -0.4, bieu: 'lo'}, {lech: 3.0, phong: [1.8, 1.95]}),
  C('Bà nói mãi, nói đến', 'nó cứ rơi mất cái dấu', <DauRoi />, {phong: [1.0, 1.08]}),
  C('Bền ơi!', 'Bền ơi, dấu huyền rơi vào chữ', <DauRoi chot />, {phong: [1.0, 1.08], cang: true}),
];
export const Canh55 = canh(DAN53, NHIP55);

// ======================================================================== cảnh 56: im lặng, rồi mặt nước vỡ ra
// @@canh 56
export const NHIP56: Nhip[] = [
  C('Không có ai trả lời', 'không có ai trả lời', <MatSong />, {phong: [1.0, 1.02]}),
  D('[nuoc-ho-vo-bo]', 'ba người trên bờ đứng lặng', [980, 680], [1.0, 1.05], {ba: {nhin: -1, bieu: 'lietKhoc'}, ngan: {nhin: -1, bieu: 'lo'}, me: {nhin: -1, bieu: 'lo'}}),
  C('Mặt sông phẳng lì', 'mặt sông phẳng lì, mưa rơi lỗ chỗ', <MatSong />, {phong: [1.05, 1.1]}),
  C('Tôi giơ đèn quét', 'đèn quét hết bên này sang bên kia', <MatSong quet />, {phong: [1.0, 1.03]}),
  M('Mẹ đưa tay lên bịt', 'mẹ bịt tai, sợ nghe cái im lặng ấy', ME, {nhin: -0.4, nhinY: 0.4, bieu: 'khoc', tayT: 150, tayP: 150}, {phong: [1.6, 1.7]}),
  M('Bà không khóc', 'bà không khóc', BA, {nhin: -0.8, bieu: 'liet'}, {phong: [1.7, 1.75]}),
  M('Bà hít một hơi', 'dồn hết chỗ sức còn lại của cả đời', BA, {nhin: -0.8, nhinY: [[0, 0.2], [2.0, -0.4]], bieu: 'liet'}, {phong: [1.75, 2.15], cang: true}),
  M('Bền ơi!', 'Bền ơi, về với mẹ, con', BA, {nhin: -0.8, bieu: 'lietKhoc', noi: ['Bền ơi!', 'Về với mẹ, con!'], tayT: 118}, {phong: [1.5, 1.6], cang: true, them: [chu('Bền ơi!', 0, 2.0, 420, 400, 184, -6, CHU_AM), chu('Về với mẹ, con!', 0.7, 2.0, 1545, 420, 76, -4, CHU_AM)]}),
  C('Mặt nước vỡ ra', 'mặt nước vỡ ra', <MatSong vo />, {phong: [1.0, 1.06], cang: true, rung: [0.05]}),
  C('Một bàn tay nhô lên', 'một bàn tay nhô lên trước, xòe rộng', <MatSong tay />, {phong: [1.0, 1.08]}),
  C('Một bàn tay nhô lên', 'như bàn tay đứa trẻ bốn mươi mốt năm trước', <MatSong tay be />, {lech: 2.4, phong: [1.08, 1.16], tam: [960, 560]}),
  C('Rồi đến mái đầu', 'mái đầu, rồi khuôn mặt bố, ngơ ngác tìm', <SongDem bo={{muc: [0.72, 0.42], bieu: 'met', noi: [[34, 60], [74, 96]], dai: 44}} />, {phong: [1.0, 1.1]}),
  C('Bố nhìn thấy bà', 'bố nhìn thấy bà', <SongDem bo={{muc: [0.42, 0.42], bieu: 'rungRung'}} />, {phong: [1.5, 1.58], tam: [960, 470]}),
  C('Năm mươi tuổi', 'năm mươi tuổi, tóc đã bạc hai bên', <SongDem bo={{muc: [0.42, 0.42], bieu: 'khoc', noi: [[60, 90]]}} />, {phong: [1.2, 1.3], tam: [960, 490]}),
  C('Năm mươi tuổi', 'khóc như đứa trẻ nghe đúng tên mình', <SongDem bo={{muc: [0.42, 0.42], bieu: 'khoc', chong: true, noi: [[0, 90]]}} />, {lech: 2.8, phong: [1.3, 1.36], tam: [960, 490]}),
  C('Bố lội ngược dòng', 'vấp ngã, uống nước, lại đứng lên', <SongDem bo={{muc: [0.42, 0.24], bieu: 'khoc', noi: [[70, 82], [98, 110]], tien: 60, dai: 110}} />, {phong: [1.0, 1.04]}),
  C('Dạ!', 'dạ, con đây, mẹ ơi', <SongDem w={790} bo={{muc: [0.24, 0.18], bieu: 'khoc', noi: [[0, 90]], dai: 90}} chu={<><Chu x={420} y={330} co={190} mau={CHU_AM} xoay={-6} bong="#ff9a4a">Dạ!</Chu><Chu x={1480} y={420} co={130} mau={CHU_AM} xoay={5} bong="#ff9a4a">Con đây!</Chu></>} />, {phong: [1.0, 1.12]}),
];
export const Canh56 = canh(DAN53, NHIP56, [false, true]);
