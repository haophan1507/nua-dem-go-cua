// Chương 5 ld008 (Bến Vực), cảnh 31–37. Hồi ức của ông Chắt xanh đen. Không vẽ người chìm: đèn tắt, tiếng gọi thành vòng sóng.
import React from 'react';
import type {DanCanh, Nhip} from '../../../hoat-hinh/phang/nhip';
import {Svg, V} from './do-ld008';
import {AnhCu, BanDo, ChenSanh, ChongTre, DoUp, HaiCum, Luoi, ManhGiay, TiengGoi, UpChen} from './do-ld008-b';
import {Cong} from './do-ld008-c';
import {C, CHAN_DE, D, DO_D, E, M, NHA_NGAY, Y, canh, chu, may, ng} from './gon';

const NG = 'ngan', CH = 'chat', ME = 'me';
export const XeMay: React.FC = () => <g><circle cx={-92} cy={-42} r={42} fill="#2b2830" stroke={V} strokeWidth={5} /><circle cx={92} cy={-42} r={42} fill="#2b2830" stroke={V} strokeWidth={5} /><circle cx={-92} cy={-42} r={20} fill="#a9adb4" /><circle cx={92} cy={-42} r={20} fill="#a9adb4" /><path d="M -130 -96 Q -90 -118 -30 -110 L 30 -70 L 60 -150 L 92 -160 L 100 -84 L 60 -40 H -60 Z" fill="#a8452f" stroke={V} strokeWidth={5} strokeLinejoin="round" /><path d="M -132 -116 Q -60 -136 14 -110 L 6 -96 H -124 Z" fill="#2b2830" stroke={V} strokeWidth={5} strokeLinejoin="round" /><path d="M 60 -152 L 44 -180 M 60 -152 L 96 -172" stroke={V} strokeWidth={9} strokeLinecap="round" /></g>;
const TroiSong: React.FC = () => <g><path d="M -120 10 Q -60 -30 60 -20 L 130 -50 L 96 -8 Q 60 24 -40 26 Z" fill="#6b4a30" stroke={V} strokeWidth={4} strokeLinejoin="round" /><path d="M -60 -18 L -90 -60 M 0 -22 L 20 -66" stroke="#6b4a30" strokeWidth={9} strokeLinecap="round" /></g>;

// ======================================================================== cảnh 31: vòng mười hai cây số sang làng Vực
const DAN31: DanCanh = NHA_NGAY({nguoi: {me: ng('me', 1160, {h: -1}), ngan: ng('ngan', 740, {h: 1})}});
const DE31: DanCanh = {nen: 'ld008-ben-kia', gio: 'ngay', thoiTiet: 'quang', y: Y, s: 1, nguoi: {ngan: ng('ngan', 700, {y: 975, h: 1})}, vat: {xe: {C: XeMay, x: 740, y: 1012, s: 1, truoc: true}}};
// @@canh 31
export const NHIP31: Nhip[] = [
  D('Sáng ra bố sốt mê man', 'bố sốt mê man, quá trưa mới hạ', [960, 640], [1.0, 1.06], {me: {nhin: -1, bieu: 'met'}, ngan: {nhin: 1, bieu: 'lo'}}),
  D('Thấy bố đã ngủ yên', 'bố ngủ yên, tôi mới dám đi', [NG], [1.25, 1.3], {ngan: {nhin: 0.6, bieu: 'dutKhoat'}}),
  D('Tôi dặn mẹ trông bố', 'trông bố, đừng để bố ra gần nước', [ME, NG], [1.22, 1.28], {ngan: {nhin: 1, bieu: 'lo', noi: ['Tôi dặn mẹ trông bố'], tayP: 60}, me: {nhin: -1, bieu: 'lo', cui: [[0, 0], [1.5, 0], [1.8, 0.35], [2.2, 0]]}}),
  E({...DE31, nguoi: {}, vat: {}}, D('Hôm ấy là hai mươi lăm', 'hai mươi lăm tháng Tám', [960, 560], [1.0, 1.02], {}, {them: [chu('25 THÁNG TÁM', 0, 1.3, 960, 300, 110)]})),
  E({...DE31, nguoi: {ngan: ng('ngan', 700, {lung: true})}, vat: {}}, D('Làng Vực nằm ngay bên', 'ngay bên kia sông, nghe được gà gáy', [860, 620], [1.0, 1.1], {}, {them: [chu('ò ó o…', 1.8, 3.7, 1220, 380, 66, -5)]})),
  C('Nhưng bến đò bỏ từ', 'bến đò bỏ, phải vòng mười hai cây số', <BanDo vong={16} />, {phong: [1.0, 1.05]}),
  E(DE31, D('Suốt quãng đường', 'chạy xe dọc theo mặt nước', [860, 660], [1.05, 1.1], {ngan: {nhin: 0.8, bieu: 'lo', tayP: 62}}, {tam1: [980, 660]})),
  E({...DE31, nguoi: {}, vat: {goc: {C: TroiSong, x: 760, y: 760}, chuong: {do: 'chuongGa', x: 1290, y: 800, cao: 130, xoay: -12}}}, D('Nước đục ngầu, dâng', 'nước dâng gần chân đê, cuốn gốc cây, chuồng gà', [960, 740], [1.25, 1.4], {}, {})),
];
export const Canh31 = canh(DAN31, NHIP31);

// ======================================================================== cảnh 32: ông Chắt lãng tai
export const NHA_CHAT = (nguoi: DanCanh['nguoi']): DanCanh => ({nen: 'ben-song', gio: 'ngay', y: Y, s: 1.15, nguoi, vat: {do_: {C: DoUp, x: 330, y: 980}, chong: {C: ChongTre, x: 1240, y: 1030}, luoi: {C: Luoi, x: 1440, y: 1040, truoc: true}}});
export const CHAT_NGOI = ng('chat', 1240, {y: 930, tu: 'bet', h: -1});
const DAN32: DanCanh = NHA_CHAT({ngan: ng('ngan', 820, {h: 1}), chat: CHAT_NGOI});
export const chat32: DanCanh = NHA_CHAT({ngan: ng('ngan', 820, {h: 1}), chat: {...CHAT_NGOI, vai: 'ld008-chat-khong-mu'}});
// @@canh 32
export const NHIP32: Nhip[] = [
  D('Tôi hỏi ông Chắt', 'nhà cuối làng, có cái đò lật úp ngoài sân', [800, 640], [1.0, 1.06], {ngan: {di: {x: 820, tu: 0.4, den: 2.6}, nhin: 1}, chat: {nhin: 0, nhinY: 0.7}}, {doi: {ngan: {x: 560}}}),
  D('Ông cụ ngoài tám mươi', 'da đen như củ nâu, ngồi vá lưới', [1240, 640], [1.3, 1.38], {chat: {nhin: 0.4, nhinY: 0.8, tayT: [[0, 30], [0.8, 56], [1.6, 30], [2.4, 56]], tayP: 40}}, {an: [NG]}),
  D('Tai ông nặng lắm', 'cháu hỏi thăm một người ạ', [NG, CH], [1.15, 1.2], {ngan: {nhin: 1, noi: [['Cháu hỏi thăm một', 0, -0.5]]}, chat: {nhin: 0.2, nhinY: 0.6}}),
  D('Hỏi cam thì ra chợ', 'hỏi cam thì ra chợ, nhà tôi không trồng', [1180, 640], [1.25, 1.3], {chat: {nhin: -1, bieu: 'dutKhoat', noi: [['Hỏi cam thì ra chợ', 0, -0.6], 'Nhà tôi không trồng'], tayT: [[0, 20], [0.3, 100]]}, ngan: {nhin: 1, bieu: 'cuoiGuong'}}),
  D('Hỏi người ạ!', 'hỏi người ạ, người làng này ngày xưa', [NG], [1.35, 1.4], {ngan: {nhin: 1, bieu: 'dutKhoat', noi: ['Hỏi người ạ!', 'Người làng này'], tayT: 118, tayP: 118}}, {them: [chu('HỎI NGƯỜI Ạ!', 0, 1.8, 1000, 210, 92, -4)]}),
  M('Tên gì?', 'tên gì, nói to lên', CH, {nhin: -0.8, bieu: 'nghiNgo', noi: ['Tên gì?', 'Nói to lên!'], tayT: 124}, {phong: [1.65, 1.7]}),
  D('Tôi há miệng, rồi', 'há miệng, rồi đành lấy mảnh giấy ra', [NG], [1.3, 1.36], {ngan: {nhin: 0.6, bieu: [[0, 'lo'], [1.2, 'buon']], tayP: [[0, 10], [1.3, 30], [2.0, 72]]}}),
  C('Ông đưa ra xa, nheo', 'nheo mắt đánh vần từng chữ', <ManhGiay tay="chat" />, {phong: [1.0, 1.1]}),
  E(chat32, D('Đọc xong, ông bỏ cái', 'bỏ mũ xuống, đặt lên đùi', [CH], [1.3, 1.36], {chat: {nhin: -0.3, nhinY: 0.6, bieu: 'buon', cam: {P: <path d="M -46 6 H 46 M -28 4 Q -26 -30 0 -32 Q 26 -30 28 4 Z" fill="#6d6250" stroke={V} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />}, tayP: [[0, 130], [1.4, 26]]}})),
  E(chat32, M('Lâu lắm rồi mới có', 'lâu lắm rồi mới có người hỏi đến nó', CH, {nhin: -0.5, bieu: 'buon', noi: [['Lâu lắm rồi mới có', 0, -0.4]]}, {phong: [1.7, 1.85]})),
  E(chat32, D('Ông rót nước cho tôi', 'rót nước, nhìn ra sông một lúc mới kể', [1040, 640], [1.05, 1.12], {chat: {nhin: 0.7, nhinY: -0.2, bieu: 'buon'}, ngan: {nhin: 1, cam: {T: 'chenNuoc'}, tayT: 46}})),
];
export const Canh32 = canh(DAN32, NHIP32);

// ======================================================================== cảnh 33: chuyến cuối, mười sáu người
const KHACH = {k1: {vai: 'dv-ba-cu-mom', x: 420, h: 1}, k2: {vai: 'dv-dan-ong-trung-nien', x: 720, h: 1}, k3: {vai: 'ld008-lua', x: 1020, h: 1}, k4: {vai: 'dv-co-gai-que-non-la', x: 1320, h: -1}};
const DO33: DanCanh = DO_D({nguoi: {...KHACH, chat: ng('chat-tre', 1620, {h: -1, cam: {P: 'gayTre'}})}});
// @@canh 33
export const NHIP33: Nhip[] = [
  C('Bốn mươi mốt năm trước', 'bốn mươi mốt năm trước, tối hai mươi hai', <TiengGoi den={9999} />, {phong: [1.0, 1.1], them: [chu('41 NĂM TRƯỚC', 0.2, 3.1, 960, 190, 104), chu('TỐI 22 THÁNG TÁM', 1.5, 3.1, 960, 940, 84, 2)]}),
  E(DO33, D('Hôm ấy bên kia có đám', 'bên kia có đám hát, người ta về muộn', [900, 640], [1.0, 1.06], {k1: {bieu: 'vui'}, k2: {bieu: 'vui'}, k3: {bieu: 'thuong'}, k4: {bieu: 'vui'}, chat: {nhin: -1}}, {doiMat: false})),
  E(DO33, D('Ông chở chuyến cuối', 'chuyến cuối, ai cũng muốn về cho sớm', [1300, 640], [1.15, 1.22], {chat: {nhin: -1, bieu: 'nghiNgo', tayP: [[0, 60], [1, 84], [2, 60], [3, 84]]}, k4: {nhin: 1}}, {doiMat: false})),
  E(DO33, D('Đáng lẽ chở mười', 'đáng lẽ mười người, ông chở mười sáu', [800, 640], [1.05, 1.1], {k1: {bieu: 'thuong'}, k2: {bieu: 'thuong'}}, {doiMat: false, them: [chu('10', 0.1, 1.1, 760, 240, 150), chu('16', 1.1, 2.3, 1160, 240, 190, 4, '#ff9a7a')]})),
  E(chat32, M('Tôi tham, ông nói', 'tôi tham, nói luôn cho cô khỏi hỏi', CH, {nhin: -0.6, bieu: 'buon', noi: [['Tôi tham, ông nói', 0, -0.5], 'Tôi nói luôn cho cô']}, {phong: [1.85, 2.0]})),
  E({...DO33, nguoi: {}}, D('Ra đến giữa sông thì', 'gốc cây trôi đâm ngang mạn đò', [960, 640], [1.05, 1.3], {}, {cang: true, rung: [1.5, 1.8], them: [{loai: 'C', lop: 'may', C: GocCay}]})),
  C('Kể đến đấy, ông Chắt', 'bàn tay ông úp kín miệng chén nước', <UpChen up={28} />, {phong: [1.0, 1.12]}),
  C('Đèn tắt trước, ông', 'đèn tắt trước', <TiengGoi den={14} />, {phong: [1.0, 1.04]}),
  C('Rồi đến tiếng người', 'rồi đến tiếng gọi nhau, ran cả mặt sông', <TiengGoi />, {phong: [1.0, 1.1]}),
  C('Ông để yên bàn tay', 'để yên bàn tay rất lâu mới nhấc lên', <UpChen up={-60} nhac={42} />, {phong: [1.1, 1.0]}),
  E(chat32, D('Ông vớt được bảy', 'ông vớt được bảy người', [CH], [1.3, 1.38], {chat: {nhin: -0.3, nhinY: 0.5, bieu: 'buon', noi: [['Ông vớt được bảy', 0, -0.2]]}})),
  C('Có người tự bơi được', 'có người mấy hôm sau mới tìm thấy', <TiengGoi it />, {phong: [1.0, 1.08]}),
];
function GocCay() { return <Svg><g transform="translate(560 930) rotate(-14)"><path d="M -420 40 Q -100 -60 520 -30 L 560 30 Q 100 70 -420 90 Z" fill="#4a3426" stroke={V} strokeWidth={7} strokeLinejoin="round" /><path d="M 100 -40 L 60 -160 M 300 -40 L 360 -140 M -120 -20 L -170 -120" stroke="#4a3426" strokeWidth={22} strokeLinecap="round" /></g></Svg>; }
export const Canh33 = canh(chat32, NHIP33);

// ======================================================================== cảnh 34: người trong giấy là bố cháu, bố cháu đang ở nhà
// @@canh 34
export const NHIP34: Nhip[] = [
  D('Thằng Hòa là người', 'thằng Hòa là người cuối cùng', [CH], [1.35, 1.42], {chat: {nhin: -0.8, bieu: 'buon', noi: [['Thằng Hòa là người', 0, -0.5]]}}),
  C('Ba hôm sau, tay tôi', 'ba hôm sau, đúng ngày hai mươi lăm', <TiengGoi it />, {phong: [1.0, 1.12], them: [chu('NGÀY 25', 1.4, 3.0, 960, 300, 110)]}),
  C('Tôi nghe mà chén nước', 'chén nước trong tay sánh cả ra ngoài', <ChenSanh />, {phong: [1.0, 1.06]}),
  D('Không phải đâu ông ơi', 'không phải đâu, đây là bố cháu', [NG, CH], [1.15, 1.2], {ngan: {nhin: 1, bieu: 'lo', noi: [['Không phải đâu ông ơi', 0, -0.4], 'Người trong giấy này'], tayP: [[0, 20], [0.4, 80], [0.8, 66], [1.2, 80]]}, chat: {nhin: -1, bieu: 'buon'}}),
  M('Bố cháu năm nay năm', 'năm nay năm mươi tuổi, đang ở nhà', NG, {nhin: 0.7, bieu: 'lo', noi: ['Bố cháu năm nay năm', 'Bố cháu đang ở nhà']}, {phong: [1.85, 2.0]}),
  D('Tôi nói to, nói tới', 'nói to, nói tới hai lần', [NG], [1.35, 1.42], {ngan: {nhin: 1, bieu: 'dutKhoat', noi: [['Tôi nói to, nói tới', 0, -0.5]], tayT: 40, tayP: 60}}, {them: [chu('BỐ CHÁU Ở NHÀ!', 0.4, 2.8, 1040, 200, 84, -3)]}),
  D('Ông nghe thấy cả', 'ông nghe thấy cả', [NG, CH], [1.15, 1.18], {chat: {nhin: -1, bieu: 'buon'}, ngan: {nhin: 1, bieu: 'lo'}}),
  M('Ông nhìn tôi rất lâu', 'nhìn trán, nhìn mũi, nhìn cằm', NG, {nhin: 0.5, nhinY: 0, bieu: 'lo'}, {phong: [1.7, 2.4], cang: true}),
  M('Ông không cãi tôi', 'không cãi câu nào: cô đi theo tôi', CH, {nhin: -0.7, bieu: 'buon', noi: [['Cô đi theo tôi', 0, -0.5]]}, {phong: [1.75, 1.85]}),
];
export const Canh34 = canh(chat32, NHIP34);

// ======================================================================== cảnh 35: nấm đất không bia
const DAN35: DanCanh = CHAN_DE({nguoi: {chat: ng('chat', 760, {h: 1, cam: {P: 'gayTre'}}), ngan: ng('ngan', 420, {h: 1})}});
// @@canh 35
export const NHIP35: Nhip[] = [
  D('Ông chống gậy đi trước', 'men theo chân đê, cỏ cao đến đầu gối', [700, 640], [1.05, 1.1], {chat: {di: {x: 640, tu: 0, den: 4.2}, nhin: 1, tayP: 30}, ngan: {di: {x: 290, tu: 0, den: 4.2}, nhin: 1}}, {doi: {chat: {x: 300}, ngan: {x: -60}}, giuNguoi: true}),
  D('Đi quá một bụi tre', 'quá bụi tre thì ông dừng lại', [900, 640], [1.0, 1.05], {chat: {di: {x: 900, tu: 0, den: 1.4}, nhin: 1, nhinY: 0.5, bieu: 'buon'}, ngan: {di: {x: 540, tu: 0, den: 1.4}, nhin: 1}}, {doi: {chat: {x: 640}, ngan: {x: 290}}}),
  D('Ở đó có một nấm đất', 'nấm đất bé, dài chưa bằng cái chiếu', [1220, 900], [1.9, 2.1], {}, {an: [NG, CH]}),
  D('Cỏ trên nấm đất được', 'cỏ tỉa rất gọn, không bia, không tên', [1230, 910], [2.6, 2.8], {}, {an: [NG, CH]}),
  D('Chỉ có một hòn gạch', 'chỉ có hòn gạch làm dấu', [1110, 915], [3.6, 3.9], {}, {an: [NG, CH]}),
  D('Nó nằm đây, ông Chắt', 'nó nằm đây', [940, 660], [1.1, 1.14], {chat: {nhin: 0.8, nhinY: 0.6, bieu: 'buon', noi: [['Nó nằm đây, ông Chắt', 0, -0.7]]}, ngan: {nhin: 1, nhinY: 0.5, bieu: 'lo'}}),
];
export const Canh35 = canh(DAN35, NHIP35);

// ======================================================================== cảnh 36: người ở nhà là ai
const DAN36: DanCanh = CHAN_DE({nguoi: {ngan: ng('ngan', 900, {h: 1})}});
const CongCon: React.FC = () => <><Svg><g transform="translate(0 285)"><rect x={-300} y={620} width={2520} height={800} fill="#6f99ad" opacity={0.85} /><path d="M -300 640 q 60 -16 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0" stroke="#e6f0f2" strokeWidth={7} fill="none" /></g></Svg></>;
// @@canh 36
export const NHIP36: Nhip[] = [
  D('Tôi đứng trước nấm đất', 'trong túi có mảnh giấy ghi tên bố', [1040, 680], [1.1, 1.2], {ngan: {nhin: 0.8, nhinY: 0.6, bieu: 'buon', tayT: 30}}),
  M('Gió từ sông thổi vào', 'gió sông thổi rối tóc', NG, {nhin: 0.4, nhinY: 0.4, bieu: 'coNen'}),
  E(NHA_NGAY({nguoi: {bo: ng('bo', 1560, {y: 806, tu: 'bet', h: -1})}, vat: {chan: {C: () => <path d="M -170 40 Q -180 -80 -90 -110 Q 0 -130 90 -110 Q 180 -80 170 40 Z" fill="#6b7c8c" stroke={V} strokeWidth={5} />, x: 1560, y: 800, truoc: true}}}), D('Tôi nghĩ tới bố lúc', 'bố đang đắp hai lần chăn mà vẫn lạnh', [1460, 640], [1.25, 1.32], {bo: {bieu: 'met', nhinY: 0.4, run: true}})),
  C('Tôi nghĩ tới tấm ảnh', 'tấm ảnh năm bố lên mười', <AnhCu loai="muoi" />, {phong: [1.1, 1.25], tam: [1060, 560]}),
  E(NHA_NGAY({nguoi: {bo: ng('bo-tre', 1130, {h: -1, cam: {T: 'batComCung'}}), ba: ng('ba-giua', 760, {h: 1})}}), D('Bốn mươi mốt năm qua', 'ai đã ăn cơm bà nấu, ai đã lấy mẹ tôi', [945, 640], [1.15, 1.22], {bo: {nhin: -1, bieu: 'vui', tayT: 60}, ba: {nhin: 1, bieu: 'vui'}})),
  E({nen: 'duong-lang', gio: 'ngay', thoiTiet: 'mua', y: Y, s: 1.2, nguoi: {}}, D('Bốn mươi mốt năm qua', 'ai đã cõng tôi đi học những hôm nước ngập', [980, 560], [1.05, 1.1], {}, {lech: 3.2, them: [may(() => <Cong x={860} den={1000} dai={110} be bieu="vui" />), may(CongCon)]})),
  D('Nếu bố nằm ở đây', 'nếu bố nằm đây thì người ở nhà là ai', [1040, 680], [1.2, 1.35], {ngan: {nhin: 0.8, nhinY: 0.5, bieu: 'lo'}}, {cang: true, them: [chu('NGƯỜI Ở NHÀ LÀ AI?', 1.0, 2.4, 960, 260, 104, -2)]}),
];
export const Canh36 = canh(DAN36, NHIP36);

// ======================================================================== cảnh 37: hai cụm chân nhang
const DAN37: DanCanh = CHAN_DE({nguoi: {ngan: ng('ngan', 1010, {tu: 'xom', h: 1}), chat: ng('chat', 640, {h: 1, cam: {T: 'gayTre'}})}});
// @@canh 37
export const NHIP37: Nhip[] = [
  D('Tôi ngồi xuống, vì', 'ngồi xuống vì chân không đứng vững', [1040, 780], [1.25, 1.32], {ngan: {nhin: 0.7, nhinY: 0.7, bieu: 'met'}}, {an: [CH]}),
  C('Ngồi xuống rồi tôi mới', 'trước hòn gạch có cắm nhang', <HaiCum />, {phong: [1.0, 1.06]}),
  C('Nhang đã cháy hết từ', 'năm này chồng lên năm khác', <HaiCum />, {phong: [1.3, 1.5], tam: [860, 720]}),
  M('Tôi quen nhìn đồ cúng', 'tôi quen nhìn đồ cúng', NG, {nhin: 0.6, nhinY: 0.6, bieu: 'nghiNgo'}),
  C('Chỗ này có hai cụm', 'một cụm chân đỏ', <HaiCum noi="do" />, {phong: [1.0, 1.05]}),
  C('Một cụm chân đỏ, một', 'một cụm chân nâu', <HaiCum noi="nau" />, {lech: 0.9, phong: [1.05, 1.1]}),
  C('Hai loại nhang, hai', 'hai người mua, cách nhau một gang tay', <HaiCum gang />, {phong: [1.1, 1.18], tam: [960, 800]}),
  M('Người đến sau nhìn', 'người đến sau thấy cụm trước mà tránh ra', NG, {nhin: 0.5, nhinY: [[0, 0.7], [2.0, 0.7], [2.6, 0]], bieu: 'nghiNgo'}, {phong: [1.9, 2.05]}),
  D('Ai thắp đấy ạ, tôi', 'ai thắp đấy ạ, người nhà ông ạ', [830, 700], [1.15, 1.2], {ngan: {nhin: -1, nhinY: -0.6, noi: [['Ai thắp đấy ạ, tôi', 0, -0.5], 'Người nhà ông ạ?'], bieu: 'nghiNgo'}, chat: {nhin: 1, nhinY: 0.4, bieu: 'buon'}}),
  D('Ông Chắt đội lại mũ', 'đội lại mũ, ngó về phía con đường', [CH], [1.3, 1.36], {chat: {nhin: -0.8, bieu: 'lo', tayP: [[0, 20], [0.4, 150], [1.2, 150], [1.7, 20]], liec: [[0, 0], [1.6, 0], [2.0, -1], [3.2, 1]]}}, {an: [NG]}),
  D('Người nặng tai mà', 'người nặng tai mà cũng biết nói thầm', [840, 700], [1.3, 1.36], {chat: {nhin: 1, nhinY: 0.5, cui: 0.6, tayP: 96, bieu: 'lo'}, ngan: {nhin: -0.6, bieu: 'nghiNgo'}}, {doi: {chat: {x: 690}}}),
  D('Hai người, ông nói', 'hai người, năm nào cũng tới, mỗi người một hôm', [840, 700], [1.36, 1.42], {chat: {nhin: 1, nhinY: 0.5, cui: 0.6, tayP: 96, bieu: 'lo', noi: [['Hai người, ông nói', 0, -0.5], 'Năm nào cũng tới', 'Mà lạ lắm cô ạ']}, ngan: {nhin: -0.6, bieu: 'lo'}}),
  M('Ai cũng dặn tôi đừng', 'ai cũng dặn đừng nói cho người kia biết', CH, {nhin: 0.7, nhinY: 0.3, bieu: 'lo', noi: ['Ai cũng dặn tôi đừng']}, {phong: [1.9, 2.15], cang: true}),
];
export const Canh37 = canh(DAN37, NHIP37, [false, true]);
