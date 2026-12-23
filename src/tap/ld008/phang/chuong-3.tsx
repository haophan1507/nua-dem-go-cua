// Chương 3 ld008 (Chú tên gì ấy nhỉ), cảnh 15–22. Hồi ức của mẹ nhuộm nâu (N). Câu hỏi của đứa bé vọng lên từ hốc tối, không cho thấy gì.
import React from 'react';
import type {DanCanh, Nhip} from '../../../hoat-hinh/phang/nhip';
import {BaiViNho, CaiHoc, MamNho, NhangNho, OngDua, V} from './do-ld008';
import {DayPhoi, DuaTrenTay, GiaBao, GoiXoi, SoKy, VetChanHien, VetChanPhan, XauKim} from './do-ld008-b';
import {BEP_D, C, CUA_THEN, D, E, HIEN_D, M, MAM_HIEN, N, NHA_DEM, NHA_NGAY, SAN, canh, chu, ng} from './gon';
import {HIEN} from './nen-ld008';

const NG = 'ngan', BO = 'bo', ME = 'me', TU = 'tuat', LX = 'lai';
const DoiDuaCam: React.FC = () => <g><path d="M -6 -40 L 4 40 M 6 -40 L 12 40" stroke={V} strokeWidth={11} strokeLinecap="round" /><path d="M -6 -40 L 4 40 M 6 -40 L 12 40" stroke="#f7ecd0" strokeWidth={6} strokeLinecap="round" /></g>;

// ======================================================================== cảnh 15: lau vết chân, đi nấu mười mâm cỗ
const NAU_THUE: DanCanh = {...BEP_D('ngay', {nguoi: {ngan: ng('ngan', 1130, {h: 1, cam: {P: 'muoi'}})}})};
// @@canh 15
export const NHIP15: Nhip[] = [
  C('Tôi lấy giẻ lau', 'lau hết hàng vết chân trước khi bố dậy', <VetChanHien xong lau />, {phong: [1.0, 1.06], locNen: 'brightness(0.5)'}),
  M('Nước có mùi bùn', 'nước có mùi bùn, lạnh hơn nước giếng', NG, {nhin: 0.2, nhinY: 0.7, bieu: 'coNen'}),
  E(NAU_THUE, D('Rồi tôi đi nấu mười', 'đi nấu mười mâm cỗ như đã hẹn', [1260, 640], [1.05, 1.12], {ngan: {nhin: 0.7, nhinY: 0.4, tayP: [[0, 58], [0.5, 76], [1.0, 58], [1.5, 76], [2, 58]]}}, {them: [chu('10 MÂM CỖ', 0.2, 1.9, 640, 240, 84)]})),
  E(NAU_THUE, M('Tôi kể ra thì nghe', 'nghe gan dạ, thật ra không biết làm gì khác', NG, {nhin: 0.4, nhinY: 0.3, bieu: 'cuoiGuong'})),
  E(NAU_THUE, D('Tay tôi thái thịt', 'tay thái thịt, đầu đếm', [NG], [1.3, 1.38], {ngan: {nhin: 0.4, nhinY: 0.6, bieu: 'nghiNgo', cam: {P: 'daoBep'}, tayP: [[0, 46], [0.3, 62], [0.6, 46], [0.9, 62], [1.2, 46], [1.5, 62], [1.8, 46]]}})),
  E(NAU_THUE, M('Nhà có ba người', 'nhà ba người, vậy đứa bé đã vào hay chưa', NG, {nhin: 0, liec: [[0, -0.6], [1.0, 0.6], [2.0, 0]], bieu: 'lo', tayP: 20}, {phong: [1.95, 2.2], cang: true})),
];
export const Canh15 = canh(HIEN_D('dem', {nguoi: {ngan: ng('ngan', 960, {tu: 'xom', h: 0})}}), NHIP15);

// ======================================================================== cảnh 16: gọi Hòa mà bố không ngẩng lên
const DAN16: DanCanh = SAN('ngay', {nguoi: {tuat: ng('tuat', 300, {h: 1}), ngan: ng('ngan', 660, {h: -1}), bo: ng('bo', 1330, {h: 1})}, vat: {bao: {C: GiaBao, x: 1560, y: 1016}}});
const BAO: [number, number][] = [[0, 50], [0.5, 70], [1.0, 50], [1.5, 70], [2.0, 50], [2.5, 70], [3, 50], [3.5, 70], [4, 50]];
// @@canh 16
export const NHIP16: Nhip[] = [
  D('Gần trưa tôi về đến', 'gặp ông Tuất réo bố sang uống rượu', [TU, NG], [1.1, 1.16], {tuat: {nhin: 1, bieu: 'vui', tayP: [[0, 20], [0.8, 120], [1.4, 104], [2, 120]]}, ngan: {nhin: -1, di: {x: 660, tu: 0, den: 1.4}}}, {an: [BO], doi: {ngan: {x: 860}}}),
  D('Anh Hòa ơi!', 'anh Hòa ơi, tiếng gọi bay qua đầu bố', [960, 620], [1.0, 1.04], {tuat: {nhin: 1, bieu: 'vui', noi: ['Anh Hòa ơi!', 'Anh Hòa!'], tayP: 116}, bo: {nhin: 1, nhinY: 0.5, tayP: BAO}, ngan: {nhin: 1}}, {them: [chu('Anh Hòa ơi!', 0, 1.6, 760, 300, 92, -4), chu('Anh Hòa!', 0.8, 1.6, 1330, 250, 104, 4)]}),
  D('Bố đang bào gỗ', 'bố bào gỗ cách cổng chưa tới chục bước', [1440, 680], [1.15, 1.22], {bo: {nhin: 1, nhinY: 0.6, tayP: BAO}}, {an: [TU]}),
  D('Ông Tuất gọi tới câu', 'câu thứ ba bố mới dừng tay, nhìn trước nhìn sau', [1330, 640], [1.25, 1.32], {bo: {nhin: -0.2, liec: [[0, 0.6], [1.3, 0.6], [1.7, -1], [2.4, 1], [3.1, -0.8]], bieu: 'nghiNgo', tayP: 20}}, {an: [TU, NG]}),
  M('Ông gọi tôi à', 'ông gọi tôi à', BO, {nhin: -0.8, bieu: 'nghiNgo', noi: ['Ông gọi tôi à']}, {phong: [1.75, 1.8]}),
  D('Không gọi ông thì', 'ông Tuất cười, bố cũng cười theo', [960, 620], [1.0, 1.05], {tuat: {nhin: 1, bieu: 'cuoiTuoi', noi: [['Không gọi ông thì', 0, -1]]}, bo: {nhin: -1, bieu: [[0, 'cuoiGuong'], [2.2, 'vui']]}, ngan: {nhin: 1, bieu: 'lo'}}),
  M('Chỉ mình tôi không', 'chỉ mình tôi không cười được', NG, {nhin: 0.8, bieu: 'lo'}, {phong: [1.9, 2.05]}),
];
export const Canh16 = canh(DAN16, NHIP16);

// ======================================================================== cảnh 17: mẹ thấy khăn đỏ
const DAN17: DanCanh = SAN('ngay', {nguoi: {me: ng('me', 1240, {h: -1}), ngan: ng('ngan', 480, {h: 1})}, vat: {day: {C: DayPhoi, x: 860, y: 520}, xoi: {C: GoiXoi, x: 1090, y: 1010, an: true}}});
const BEP17: DanCanh = BEP_D('chieu', {nguoi: {me: ng('me', 1130, {h: -1}), ngan: ng('ngan', 720, {h: 1})}});
const LUAT = [chu('GIỖ THỨ TƯ', 0, 2.1, 960, 130, 96, -2), chu('KHÔNG AI ĐƯỢC GỌI TÊN BỐ', 0.6, 2.1, 960, 950, 96, -2)];
// @@canh 17
export const NHIP17: Nhip[] = [
  D('Mẹ về đúng lúc ấy', 'mẹ về, xách theo gói xôi phần', [1100, 640], [1.05, 1.1], {me: {di: {x: 1240, tu: 0, den: 2.4}, nhin: -1, bieu: 'vui', tayT: 30}, ngan: {nhin: 1}}, {doi: {me: {x: 1720, cam: {T: <g transform="translate(0 40) scale(0.8)"><GoiXoi /></g>}}}}),
  D('Mẹ đi qua dây phơi', 'thấy khăn đỏ trên dây thì khựng lại', [1040, 600], [1.2, 1.3], {me: {nhin: -1, nhinY: -0.3, bieu: [[0, 'thuong'], [1.6, 'lo']], giat: [1.7], tayT: 30}}, {an: [NG]}),
  D('Gói xôi rơi xuống sân', 'gói xôi rơi xuống sân', [1180, 860], [1.5, 1.56], {me: {nhin: -1, bieu: 'lo'}}, {an: [NG], doi: {me: {cam: {T: null}}, xoi: {an: false, C: () => <GoiXoi roi={4} />}}}),
  E(BEP17, D('Mẹ kéo tôi xuống', 'kéo tôi xuống bếp, đóng chặt cửa', [920, 640], [1.05, 1.12], {me: {nhin: -1, bieu: 'lo', tayT: 66}, ngan: {nhin: 1, bieu: 'lo', tayP: 30}})),
  E(BEP17, D('Đứa nào mở khăn', 'đứa nào mở khăn, con à, con có đọc không', [ME, NG], [1.25, 1.32], {me: {nhin: -1, bieu: 'lo', noi: [['Đứa nào mở khăn', 0, -0.4], 'Con à?', 'Con có đọc không'], tayT: 60}, ngan: {nhin: 1, bieu: 'lo', cui: [[0, 0], [2.7, 0], [3.0, 0.4], [3.4, 0]]}})),
  E({...BEP17, nguoi: {...BEP17.nguoi, me: ng('me', 1130, {tu: 'xom', h: -1})}}, D('Mẹ ngồi thụp xuống', 'mẹ ngồi thụp xuống', [1040, 780], [1.2, 1.28], {me: {nhin: 0, nhinY: 0.6, bieu: 'met'}, ngan: {nhin: 1, nhinY: 0.5, bieu: 'lo'}})),
  E(BEP17, M('Giỗ thứ tư, không ai', 'giỗ thứ tư, không ai được gọi tên bố', ME, {nhin: -0.4, bieu: 'dutKhoat', noi: ['Giỗ thứ tư, không ai']}, {phong: [2.0, 2.15], cang: true, dich: [0, -50], them: LUAT})),
  E(BEP17, D('Bà dặn thế, sao con', 'bà dặn thế, sao con không nhớ', [ME, NG], [1.25, 1.3], {me: {nhin: -1, bieu: 'lo', noi: ['Bà dặn thế, sao con']}, ngan: {nhin: 1, bieu: 'buon', noi: [['Con đọc xong rồi', 0, -0.4]]}})),
  E(BEP17, M('Mẹ biết mà mẹ không', 'mẹ biết mà mẹ không bảo con', NG, {nhin: 0.7, bieu: 'buon', noi: ['Mẹ biết mà mẹ không']}, {phong: [1.85, 1.95]})),
  E(BEP17, D('Mẹ có biết trong khăn', 'mẹ chỉ biết là không được gọi', [ME], [1.3, 1.36], {me: {nhin: -0.8, bieu: 'met', noi: [['Mẹ có biết trong khăn', 0, -0.4], 'Mẹ chỉ biết là'], tayT: [[0, 8], [0.5, 46], [2, 20]]}}, {an: [NG]})),
];
export const Canh17 = canh(DAN17, NHIP17);

// ======================================================================== cảnh 18: hai mươi bảy năm trước, đứa thứ hai cũng dạ
const BEP18: DanCanh = BEP_D('chieu', {nguoi: {me: ng('me-tre', 1060, {h: -1})}});
const HIEN18: DanCanh = HIEN_D('dem', {nguoi: {ba: ng('ba-giua', 760, {tu: 'bet', h: 1})}, vat: MAM_HIEN(1010)});
const NHA18: DanCanh = {...NHA_NGAY({nguoi: {bo: ng('bo-tre', 1180, {h: 1})}}), gio: 'chieu'};
// bà tựa cột bên phải, vỗ khoảng không bên cạnh (khung dùng lại ở chương 7)
export const VO_KHONG: DanCanh = HIEN_D('dem', {nguoi: {ba: ng('ba-giua', 1290, {tu: 'bet', h: -1})}, vat: {...MAM_HIEN(820)}});
const VO: [number, number][] = [[0, 58], [0.7, 44], [1.4, 58], [2.1, 44], [2.8, 58], [3.5, 44], [4.2, 58], [4.9, 44], [5.6, 58]];
// @@canh 18
export const NHIP18: Nhip[] = [
  N({...NHA18, nguoi: {me: ng('me-tre', 1130, {h: -1}), bo: ng('bo-tre', 760, {h: 1})}}, D('Năm ấy mẹ mới về', 'mẹ mới về làm dâu, chưa đầy hai mươi', [945, 640], [1.1, 1.18], {me: {nhin: -1, bieu: 'vui'}, bo: {nhin: 1, bieu: 'vui'}})),
  N({...BEP18, nguoi: {me: ng('me-tre', 1130, {h: -1}), ba: ng('ba-giua', 740, {h: 1})}}, D('Đến ngày giỗ thứ tư', 'bà dặn đúng câu ấy, mẹ vâng dạ rồi quên', [935, 640], [1.15, 1.2], {ba: {nhin: 1, bieu: 'dutKhoat', noi: [['Đến ngày giỗ thứ tư', 0.8, -1.3]], tayP: 40}, me: {nhin: -1, bieu: 'vui', cui: [[0, 0], [1.8, 0], [2.1, 0.4], [2.5, 0]]}})),
  N(BEP18, D('Chập tối mẹ nấu', 'đứng ở cửa bếp gọi với: anh Hòa ơi', [ME], [1.25, 1.33], {me: {nhin: -1, bieu: 'vui', noi: [['Chập tối mẹ nấu', 2.4, -0.1]], tayT: [[0, 10], [2.3, 10], [2.7, 118]]}}, {them: [chu('Anh Hòa ơi!', 2.7, 4.5, 600, 330, 96, -4)]})),
  N(NHA18, D('Bố thưa.', 'bố thưa', [BO], [1.3, 1.34], {bo: {nhin: 1, bieu: 'vui', noi: ['Bố thưa.']}})),
  N(HIEN18, D('Nhưng ngoài hiên cũng', 'ngoài hiên cũng có một đứa thưa', [960, 720], [1.15, 1.35], {ba: {nhin: 0.6, bieu: 'lo'}}, {lech: 0.4, tam1: [960, 900], cang: true, them: [chu('Dạ!', 0.3, 1.3, 960, 900, 110, -3)]})),
  E(BEP17, M('Nó dạ một tiếng', 'ngoan lắm, như con nhà được dạy cẩn thận', ME, {nhin: -0.6, bieu: 'buon', noi: [['Nó dạ một tiếng', 0, -0.4], 'Ngoan lắm', 'Như con nhà ai']}, {phong: [1.85, 2.0]})),
  N({...HIEN18, nguoi: {ba: ng('ba-giua', 800, {h: 1})}}, D('Bà đang ngồi cạnh mâm', 'bà đứng bật dậy', [880, 600], [1.2, 1.26], {ba: {nhin: 0.4, bieu: 'lo', giat: [0.3]}})),
  N({...HIEN18, nguoi: {ba: ng('ba-giua', 800, {h: 1}), me: ng('me-tre', 1240, {h: -1})}, vat: {}}, D('Bà không mắng mẹ', 'không mắng, chỉ bảo đưa chồng vào buồng', [1010, 600], [1.2, 1.28], {ba: {nhin: 1, bieu: 'dutKhoat', noi: [['Bà chỉ bảo mẹ vào', 0, -0.5]], tayP: [[0, 10], [1.2, 84]]}, me: {nhin: -1, bieu: 'lo'}})),
  N(VO_KHONG, D('Rồi suốt đêm hôm ấy', 'suốt đêm bà ngồi một mình ngoài hiên', [1000, 600], [1.0, 1.08], {ba: {nhin: -0.6, nhinY: 0.4, bieu: 'buon'}})),
  N({...NHA18, gio: 'dem', nguoi: {me: ng('me-tre', 1180, {h: -1})}}, M('Mẹ nằm trong này nghe', 'nghe bà rì rầm, lúc kể chuyện lúc hát ru', ME, {nhin: -0.8, bieu: 'nghiNgo', liec: [[0, -1], [1.5, -0.4], [2.6, -1]]}, {phong: [1.8, 1.9]})),
  N(VO_KHONG, D('Gần sáng mẹ hé cửa', 'bà tựa cột, vỗ nhè nhẹ lên khoảng không', [1180, 640], [1.3, 1.45], {ba: {nhin: -0.8, nhinY: 0.6, bieu: 'nheNhom', tayT: VO}})),
  N(VO_KHONG, D('Gần sáng mẹ hé cửa', 'như người ta vỗ lưng cho trẻ con ngủ', [1120, 640], [1.6, 1.7], {ba: {nhin: -0.8, nhinY: 0.6, bieu: 'nheNhom', tayT: VO}}, {lech: 3.7})),
];
export const Canh18 = canh(BEP17, NHIP18);

// ======================================================================== cảnh 19: đôi đũa ngắn
// @@canh 19
export const NHIP19: Nhip[] = [
  D('Từ hôm ấy, mẹ không', 'từ hôm ấy mẹ không gọi tên bố nữa', [ME, NG], [1.15, 1.2], {me: {nhin: -0.6, bieu: 'buon', noi: [['Từ hôm ấy, mẹ không', 0, -0.4]]}, ngan: {nhin: 1}}),
  E(NHA_NGAY({nguoi: {me: ng('me', 760, {h: 1}), bo: ng('bo', 1200, {h: -1})}}), D('Hai mươi bảy năm nay', 'hai mươi bảy năm chỉ gọi mình ơi', [980, 640], [1.15, 1.22], {me: {nhin: 1, bieu: 'vui', noi: [['Hai mươi bảy năm nay', 1.8, -0.2]]}, bo: {nhin: -1, bieu: 'vui'}}, {them: [chu('Mình ơi!', 1.7, 3.3, 640, 300, 92, -4)]})),
  M('Tôi cứ tưởng tại mẹ', 'cứ tưởng tại mẹ tình cảm', NG, {nhin: 0.6, bieu: 'buon'}),
  D('Thế mâm ấy là cúng', 'thế mâm ấy là cúng ai hả mẹ', [ME, NG], [1.25, 1.3], {ngan: {nhin: 1, bieu: 'nghiNgo', noi: [['Thế mâm ấy là cúng', 0, -0.5]]}, me: {nhin: -1, bieu: 'buon', liec: [[0, -1], [2.3, -1], [2.6, 0.2], [2.9, -1]]}}),
  C('Mẹ với tay lấy ống', 'lật tìm trong ống đũa', <OngDua />, {phong: [1.0, 1.1], tam: [980, 560]}),
  C('Mẹ với tay lấy ống', 'rút ra đôi đũa ngắn', <DuaTrenTay me />, {lech: 2.2, phong: [1.0, 1.06]}),
  D('Mẹ không biết, mẹ nói', 'gần đến ngày ấy lại có sẵn đôi mới vót', [ME, NG], [1.25, 1.32], {me: {nhin: -1, nhinY: 0.3, bieu: 'nghiNgo', noi: [['Mẹ không biết, mẹ nói', 0, -0.5], ['Mẹ chỉ thấy cứ', 0, -0.2], 'Chắc bà vót'], tayT: 62}, ngan: {nhin: 1, nhinY: 0.3}}, {doi: {me: {cam: {T: <DoiDuaCam />}}}}),
  C('Tôi lăn đôi đũa', 'lăn đôi đũa trên lòng bàn tay', <DuaTrenTay lan />, {phong: [1.0, 1.1]}),
  C('Tay bà run mấy năm', 'tay bà run, kim còn không xâu nổi', <XauKim />, {phong: [1.0, 1.1]}),
  M('Tay bà run mấy năm', 'thì vót làm sao được đôi đũa thẳng băng', NG, {nhin: 0.2, nhinY: 0.5, bieu: 'nghiNgo'}, {lech: 3.0, phong: [1.9, 2.05]}),
];
export const Canh19 = canh(BEP17, NHIP19);

// ======================================================================== cảnh 20: cô có thấy mẹ cháu đâu không
const DAN20: DanCanh = HIEN_D('dem', {nguoi: {ngan: ng('ngan', 1290, {tu: 'bet', h: -1})}, vat: {...MAM_HIEN(900), vi: {C: () => <BaiViNho />, x: 1080, y: HIEN + 8}, nhang: {C: () => <NhangNho />, x: 760, y: HIEN + 14, truoc: true}}});
// @@canh 20
export const NHIP20: Nhip[] = [
  D('Tối hôm đó tôi lấy', 'bọc lại khăn, dựng đúng chỗ cũ', [1010, 640], [1.1, 1.18], {ngan: {nhin: 0.8, nhinY: 0.6, tayP: [[0, 40], [1.4, 60], [2.4, 30]]}}, {doi: {ngan: {x: 860, tu: 'xom', h: 1}, mam: {an: true}, nhang: {an: true}}}),
  D('Tôi nấu mâm khác', 'mâm khác, luộc hẳn hai quả trứng', [900, 760], [1.7, 1.8], {}, {an: [NG], doi: {ngan: {x: 1290, tu: 'bet', h: -1}, mam: {an: false, C: () => <g><MamNho /><ellipse cx={14} cy={-40} rx={11} ry={13} fill="#fbf6ea" stroke={V} strokeWidth={3.5} /></g>}, nhang: {an: false}}}),
  D('Tôi bắt chước bà', 'ngồi tựa cột mà dỗ, y như bà', [1000, 620], [1.0, 1.08], {ngan: {nhin: -0.8, nhinY: 0.6, bieu: 'nheNhom', tayT: VO}}),
  D('Cô xin lỗi, tôi nói', 'cô xin lỗi, cô lỡ miệng, ăn đi rồi về nhé', [1180, 640], [1.35, 1.42], {ngan: {nhin: -0.8, nhinY: 0.6, bieu: 'buon', noi: [['Cô xin lỗi, tôi nói', 0, -0.7], 'Cô lỡ miệng', 'Cháu ăn đi rồi']}}),
  C('Dưới hốc im lặng', 'dưới hốc im lặng rất lâu, nước nhỏ giọt', <CaiHoc dem giot={[44, 66, 92]} />, {phong: [1.0, 1.12], tam: [960, 640], locNen: 'brightness(0.4)'}),
  C('Rồi có tiếng hỏi lên', 'có tiếng hỏi lên, khẽ và lễ phép', <CaiHoc dem />, {phong: [1.12, 1.25], tam: [960, 720], locNen: 'brightness(0.4)'}),
  C('Cô ơi, cô có thấy mẹ', 'cô ơi, cô có thấy mẹ cháu đâu không', <CaiHoc dem />, {phong: [1.25, 1.42], tam: [960, 720], locNen: 'brightness(0.4)', cang: true, them: [chu('Cô ơi, cô có thấy', 0.0, 1.8, 960, 520, 88, -2, '#cfe2f0'), chu('mẹ cháu đâu không?', 0.5, 1.8, 960, 650, 88, -2, '#cfe2f0')]}),
  M('Cả người tôi cứng đờ', 'cả người cứng đờ', NG, {nhin: -0.6, nhinY: 0.6, bieu: 'lo'}, {phong: [2.0, 2.2], cang: true}),
  M('Tôi dỗ được trẻ con', 'đứa trẻ hỏi mẹ thì biết lấy gì mà dỗ', NG, {nhin: -0.3, nhinY: 0.3, bieu: [[0, 'buon'], [2.6, 'coNen']]}, {phong: [1.6, 1.75]}),
];
export const Canh20 = canh(DAN20, NHIP20);

// ======================================================================== cảnh 21: vết chân ba vòng quanh phản
const DAN21: DanCanh = NHA_DEM({vat: {troiDem: CUA_THEN}, nguoi: {me: ng('me', 1180, {h: -1}), ngan: ng('ngan', 780, {h: 1})}});
// @@canh 21
export const NHIP21: Nhip[] = [
  D('Quá nửa đêm, mẹ ra', 'mẹ kéo tôi vào, cài then cẩn thận', [960, 640], [1.1, 1.18], {me: {nhin: -1, bieu: 'lo', tayT: [[0, 70], [1.4, 20]]}, ngan: {nhin: 1, bieu: 'met'}}),
  D('Sáng ra then vẫn cài', 'sáng ra then vẫn cài', [960, 560], [1.4, 1.55], {}, {an: [ME, NG]}),
  C('Vết chân ướt đã ở', 'vết chân ướt đã ở trong nhà', <VetChanPhan />, {phong: [1.5, 1.6], tam: [560, 700]}),
  C('Chúng đi qua gian giữa', 'vòng quanh bộ phản: một, hai, ba vòng', <VetChanPhan vong />, {phong: [0.98, 1.04], tam: [900, 560]}),
  C('Từ chỗ ấy đến cửa', 'đến cửa buồng bố mẹ chỉ còn năm bước chân', <VetChanPhan buong />, {phong: [1.2, 1.35], tam: [1420, 560], cang: true}),
];
export const Canh21 = canh(DAN21, NHIP21);

// ======================================================================== cảnh 22: cháu ơi, chú tên gì ấy nhỉ
const DongGo: React.FC = () => <g>{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M ${-190 + (i % 2) * 16} ${-34 * i} v -30 h 370 v 30 Z`} fill={i % 2 ? '#c99a5c' : '#b98a4c'} stroke={V} strokeWidth={5} strokeLinejoin="round" /><path d={`M -160 ${-34 * i - 14} h 280`} stroke="#8a5f36" strokeWidth={4} opacity={0.6} /></g>)}</g>;
const So: React.FC = () => <g><path d="M -34 -26 H 34 V 26 H -34 Z" fill="#efe3c2" stroke={V} strokeWidth={5} strokeLinejoin="round" /><path d="M -22 -10 H 22 M -22 4 H 22" stroke="#8f7f5a" strokeWidth={4} /></g>;
const DAN22: DanCanh = SAN('ngay', {nguoi: {lai: ng('lai-xe', 1560, {h: -1}), bo: ng('bo', 1120, {h: 1}), ngan: ng('ngan', 560, {h: 1})}, vat: {go: {C: DongGo, x: 830, y: 1000}}});
// @@canh 22
export const NHIP22: Nhip[] = [
  D('Sáng hai mươi tư', 'sáng hai mươi tư, người ta chở gỗ đến', [1000, 600], [1.0, 1.05], {lai: {nhin: -1, bieu: 'vui'}, bo: {nhin: 1}, ngan: {nhin: 1}}, {them: [chu('24 THÁNG TÁM', 0.2, 1.9, 960, 220, 84)]}),
  D('Bố ra đếm từng tấm', 'gõ nghe tiếng, trả lại hai tấm bị mọt', [980, 720], [1.25, 1.32], {bo: {nhin: -0.8, nhinY: 0.5, bieu: 'nghiNgo', tayT: [[0, 60], [0.4, 40], [0.8, 60], [1.2, 40], [1.8, 74]]}}, {an: [LX, NG]}),
  M('Nhìn bố làm, tôi', 'nhìn bố làm, tôi nhẹ cả người', NG, {nhin: 0.8, bieu: 'vui'}),
  M('Bố vẫn là bố', 'vẫn cái tính một li không bỏ qua', BO, {nhin: -0.7, nhinY: 0.4, bieu: 'dutKhoat'}, {phong: [1.7, 1.8]}),
  D('Anh lái xe chìa', 'anh lái xe chìa sổ bảo ký nhận', [LX, BO], [1.2, 1.26], {lai: {nhin: -1, noi: [['Anh lái xe chìa', 1.0, -0.2]], tayT: 80}, bo: {nhin: 1, nhinY: 0.3}}, {an: [NG], doi: {lai: {x: 1480, cam: {T: <So />}}}}),
  D('Bố rút cái bút chì', 'rút bút chì, liếm đầu bút, cúi xuống', [1220, 660], [1.35, 1.42], {bo: {nhin: 0.8, nhinY: 0.6, tayP: [[0, 20], [0.6, 128], [1.4, 100], [2.2, 72]], bieu: 'thuong', cui: [[0, 0], [2.0, 0], [2.6, 0.3]]}}, {an: [NG], doi: {bo: {cam: {P: 'butChi'}}}}),
  D('Rồi bố đứng yên', 'rồi bố đứng yên như thế', [1240, 660], [1.42, 1.46], {bo: {nhin: 0.8, nhinY: 0.6, tayP: 72, cui: 0.3}}, {an: [NG]}),
  C('Đầu bút chạm vào', 'đầu bút lún thành một chấm đen', <SoKy kieu="cham" />, {phong: [1.0, 1.35], tam: [1180, 640], cang: true}),
  M('Mồ hôi rịn ra', 'mồ hôi rịn trên trán bố', BO, {nhin: 0.4, nhinY: 0.7, bieu: 'coNen', moHoi: true}, {phong: [2.0, 2.15]}),
  D('Anh lái xe nhìn tôi', 'anh lái xe nhìn tôi, tôi bước lại gần', [1080, 620], [1.1, 1.18], {lai: {nhin: -1, bieu: 'nghiNgo'}, ngan: {di: {x: 740, tu: 0.8, den: 2.2}, nhin: 1, bieu: 'lo'}, bo: {nhin: 0.5, nhinY: 0.6, tayP: 60}}),
  M('Bố ngẩng lên', 'bố ngẩng lên, cười ngượng nghịu', BO, {nhin: -0.8, nhinY: [[0, 0.5], [0.4, 0]], bieu: [[0, 'thuong'], [0.8, 'cuoiGuong']]}, {phong: [1.8, 1.95]}),
  D('Rồi bố hạ giọng hỏi', 'bố hạ giọng, để người ta khỏi nghe thấy', [NG, BO], [1.3, 1.38], {bo: {nhin: -1, bieu: 'cuoiGuong', cui: 0.2, tayT: [[0, 10], [0.8, 60]]}, ngan: {nhin: 1, bieu: 'lo'}}, {an: [LX], doi: {bo: {x: 1100}}}),
  M('Cháu ơi, chú tên gì', 'cháu ơi, chú tên gì ấy nhỉ', BO, {nhin: -0.6, bieu: 'cuoiGuong', noi: ['Cháu ơi, chú tên gì']}, {phong: [2.0, 2.3], cang: true}),
];
export const Canh22 = canh(DAN22, NHIP22);
