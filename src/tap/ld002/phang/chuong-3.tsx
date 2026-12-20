// Chương 3 ld002 (Giữ gương), 2026-12-14: cảnh 9–13 theo bang-canh.md 3.1–3.6 (3.4 và 3.5 gộp thành cảnh 12).
import React from 'react';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {EmBe, GuongTrongTay} from './do-ld002';
import {ChauBun, HaiMatGoi, KeGuong, ManhGuong, MatGuong, MatTach, VanBung} from './do-ld002-b';
import {chu, DEN_DAU, NGOI, TRANG, Y} from './chung';

const NHA = 'nha', ME = 'me', LUC = 'luc', TU = 'tu', BACH = 'bach', BA = 'ba';
const BeTay: React.FC = () => <g transform="translate(10 -20)"><EmBe s={0.9} /></g>;

// ======================================================================== cảnh 9: bà dì Lục ở đầu bến, dắt em Tư về
const DAN9: DanCanh = {
  nen: 'ben-song', gio: 'chieu', y: Y, s: 1.2,
  nguoi: {
    luc: {vai: 'ld002-di-luc', x: 380, h: 1, an: true},
    nha: {vai: 'ld002-nha', x: 760, h: 1},
    tu: {vai: 'ld002-em-tu', x: 1080, h: 1},
    bach: {vai: 'ld002-ba-bach', x: 1440, h: -1, cam: {P: 'gayTre'}},
  },
};

// @@canh 9
export const NHIP9: Nhip[] = [
  dungNoi({neo: 'Tôi giấu mảnh gương vào búi tóc', ten: 'giấu gương vào búi tóc, bế em Tư lên đò', tam: [NHA, TU, BACH], phong: [1.05, 1.1],
    nguoi: {nha: {nhin: 1, tayP: [[0, 10], [0.6, 120], [1.6, 10]]}, tu: {nhin: 1, di: {x: 1140, tu: 1.4}}}, chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Bà Bạch vừa cắm sào', ten: 'có tiếng guốc gỗ gõ trên ván bến', tam: [NHA, BACH], phong: [1.1, 1.16], cang: true,
    nguoi: {bach: {nhin: -1, tayT: 40}, nha: {nhin: 1, bieu: 'so', giat: [1.4]}}, them: [chu('lộc cộc. lộc cộc.', 1.2, 4.0, 960, 240, 60, -3)]}),
  dungNoi({neo: 'Bà dì Lục đứng ở đầu bến', ten: 'bà dì Lục chắp tay sau lưng, cười lần đầu', tam: {mat: LUC}, phong: [1.3, 1.36],
    doi: {luc: {an: false}}, nguoi: {luc: {nhin: 1, bieu: 'cuoiGuong'}}}),
  canMat({neo: 'Nụ cười của bà căng, đều', ten: 'nụ cười căng, đều, không một nếp', ai: LUC, phong: [2.2, 2.35],
    nguoi: {luc: {nhin: 0.8, bieu: 'cuoiGuong'}}}),
  dungNoi({neo: 'Chơi vui chứ, Nha', ten: 'chơi vui chứ Nha? Dạ, con dắt em Tư đi hái sen', tam: [LUC, NHA], phong: [1.15, 1.2],
    nguoi: {luc: {nhin: 1, bieu: 'cuoiGuong', noi: ['Chơi vui chứ, Nha']}, nha: {nhin: -1, bieu: 'cuoiGuong', noi: ['Dạ, tôi đáp', 'Con dắt em Tư đi hái sen']}}}),
  dungNoi({neo: 'Hái sen là việc hay', ten: 'hái đủ rồi thì về, mẹ con đợi', tam: [LUC, NHA], phong: [1.2, 1.26],
    nguoi: {luc: {nhin: 1, liec: [[0, 1], [2.2, 1]], bieu: 'cuoiGuong', noi: ['Hái sen là việc hay', 'Hái đủ rồi thì về']}, nha: {nhin: -1, bieu: 'cuoiGuong'}}}),
  dungNoi({neo: 'Bà không nhìn tôi khi nói', ten: 'bà không nhìn tôi, bà nhìn em Tư', tam: [LUC, NHA, TU], phong: [1.08, 1.12],
    nguoi: {luc: {nhin: 1, liec: [[0, 1]]}, tu: {nhin: -1, bieu: 'lo'}}}),
  canMat({neo: 'Bà nhìn từng nét trên mặt em', ten: 'nhìn như thợ may đo vải, từ trán xuống cằm', ai: LUC, phong: [2.3, 2.4], cang: true,
    nguoi: {luc: {nhin: 1, nhinY: [[0, -0.5], [1.4, 0], [2.8, 0.6]], bieu: 'thuong'}}}),
  dungNoi({neo: 'Em Tư nấp sau chân tôi', ten: 'em Tư nấp sau chân tôi', tam: [NHA, TU], phong: [1.3, 1.36],
    doi: {tu: {x: 1060}}, nguoi: {tu: {nhin: -1, bieu: 'so', nhinY: -0.3}, nha: {nhin: -1, bieu: 'lo'}}}),
  dungNoi({neo: 'Bà Bạch đứng im trên đò', ten: 'bà Bạch không nói, nhổ nhánh cỏ, nhìn xuống nước', tam: {mat: BACH}, phong: [1.3, 1.36],
    nguoi: {bach: {nhin: -0.4, nhinY: 0.8, bieu: 'buon'}}}),
  canMat({neo: 'Tôi hiểu rồi', ten: 'bà Bạch chia gương nhưng không đứng ra; không phải ác, mà sợ', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {nhin: 0.6, bieu: [[0, 'lo'], [3.0, 'buon']]}}}),
  dungNoi({neo: 'Tôi dắt em Tư về', ten: 'dắt em về, cả đoạn đê không dám ngẩng đầu', nen: 'duong-lang', gio: 'chieu', an: [BACH], tam: [NHA, TU], phong: [1.15, 1.2],
    doi: {luc: {an: true}, nha: {x: 600}, tu: {x: 900}}, nguoi: {nha: {nhin: 1, nhinY: 0.9, bieu: 'buon', di: {x: 1300}}, tu: {nhin: 1, di: {x: 1600}}}}),
  dungNoi({neo: 'Tôi vừa hỏng việc thứ hai', ten: 'hỏng việc thứ hai giữa ban ngày', nen: 'duong-lang', gio: 'chieu', an: [BACH], tam: {mat: NHA}, phong: [1.9, 1.98],
    doi: {nha: {x: 1000}, tu: {x: 1300}}, nguoi: {nha: {nhin: 0.4, bieu: 'buon'}}, them: [chu('VIỆC 2: HỎNG', 0.3, 2.0, 960, 190, 64, -2)]}),
  dungNoi({neo: 'Một nửa trong tôi muốn tự mắng', ten: 'nửa muốn mắng mình, nửa kia ra lệnh: đừng, còn cả đêm', nen: 'duong-lang', gio: 'chieu', an: [BACH], tam: {mat: NHA}, phong: [2.0, 2.1],
    nguoi: {nha: {nhin: 0, bieu: [[0, 'buon'], [1.8, 'dutKhoat']]}}, them: [chu('ĐỪNG.', 1.9, 3.2, 960, 200, 90, -3)]}),
  dungNoi({neo: 'Nhưng đêm không cho tôi gì', ten: 'nhưng đêm chỉ cho một cái gương phải giữ', nen: 'duong-lang', gio: 'dem', an: [BACH], tam: [NHA, TU], phong: [1.1, 1.14],
    nguoi: {nha: {nhin: 1, di: {x: 2200, tu: 0.6}}, tu: {nhin: 1, di: {x: 2500, tu: 0.6}}}, chuyen: {ra: 'den', dai: 0.6}}),
];
export const Canh9: React.FC = () => <CanhNhip dan={DAN9} nhip={NHIP9} />;

// ======================================================================== cảnh 10: lễ lấy mặt em Tư, tôi giữ gương
const DAN10: DanCanh = {
  nen: 'phong-ngu', gio: 'dem', y: Y, s: 1.2,
  nguoi: {
    me: {vai: 'ld002-me', x: 420, h: 1, cam: {T: <BeTay />}},
    luc: {vai: 'ld002-di-luc', x: 760, tu: 'quy', h: 1},
    tu: {vai: 'ld002-em-tu', x: 1080, tu: 'ngoi', y: NGOI, h: -1},
    nha: {vai: 'ld002-nha', x: 1400, h: -1, cam: {T: 'guongDong'}},
  },
  vat: {bun: {C: () => <ChauBun />, x: 1140, y: Y + 10}},
};

// @@canh 10
export const NHIP10: Nhip[] = [
  dungNoi({neo: 'Gần nửa đêm, mẹ mới bắt đầu lễ', ten: 'gần nửa đêm, mẹ lôi tôi vào buồng', tam: [ME, NHA], phong: [1.0, 1.04], an: [LUC, TU],
    nguoi: {me: {nhin: 1, bieu: 'thuong'}, nha: {nhin: -1, bieu: 'lo'}}, them: [DEN_DAU(1700, 640), chu('ĐÊM MÙNG MƯỜI', 0.5, 3.4, 960, 200, 64, -2)], chuyen: {vao: 'den', dai: 0.6}}),
  canMat({neo: 'Con giữ gương, bà nói', ten: 'con giữ gương; gương mà nghiêng, mặt sẽ rơi', ai: ME, phong: [2.1, 2.2],
    nguoi: {me: {bieu: 'thuong', nhin: 0.7, noi: ['Con giữ gương, bà nói', 'Giữ cho vững', 'Gương mà nghiêng']}}}),
  dungNoi({neo: 'Trong buồng, vòng tròn bùn sen', ten: 'vòng bùn khô thành vết nứt, em Tư ngồi giữa vòng', tam: [LUC, TU], phong: [1.12, 1.18],
    nguoi: {tu: {nhin: 0, bieu: 'thuong'}, luc: {nhin: 1}}, them: [DEN_DAU(1700, 640)]}),
  canMat({neo: 'Em ngoan hơn bình thường', ten: 'mắt em nhìn đâu đó rất xa', ai: TU, phong: [2.3, 2.4],
    nguoi: {tu: {nhin: 0, nhinY: -0.4, bieu: 'met'}}, them: [DEN_DAU(1700, 640)]}),
  dungNoi({neo: 'Bà dì Lục quỳ trước mặt em', ten: 'bà dì quỳ trước mặt em, ngón tay chấm bùn', tam: [LUC, TU], phong: [1.25, 1.3],
    nguoi: {luc: {nhin: 1, tayP: [[0, 20], [1.6, 70]]}, tu: {nhin: -1}}, them: [DEN_DAU(1700, 640)]}),
  dungNoi({neo: 'Tôi đứng sau lưng bà', ten: 'tôi giữ tấm gương đồng ngang mặt em', tam: [TU, NHA], phong: [1.25, 1.3],
    nguoi: {nha: {nhin: -1, nhinY: 0.5, tayT: 60, bieu: 'lo'}}, them: [DEN_DAU(1700, 640)]}),
  canVat({neo: 'Trong gương, em Tư hiện lên', ten: 'trong gương em Tư hiện lên, nhỏ xíu, tròn', nen: 'phong-ngu', phong: [1.0, 1.06], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong mat={<MatGuong vai="ld002-em-tu" cx={965} cy={785} r={190} s={1.8} dy={330} chop={false} />} />}]}),
  canVat({neo: 'Nhưng gương mặt trong gương không đứng yên', ten: 'mặt trong gương nhích lên như cái bóng muốn đứng dậy', nen: 'phong-ngu', phong: [1.1, 1.3], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong run mat={<MatGuong vai="ld002-em-tu" cx={965} cy={785} r={190} s={1.8} dy={300} chop={false} />} />}]}),
  dungNoi({neo: 'Bà dì Lục lẩm nhẩm', ten: 'lẩm nhẩm, đặt hai ngón tay lên chân mày em', tam: [LUC, TU], phong: [1.35, 1.4],
    nguoi: {luc: {nhin: 1, noi: ['Bà dì Lục lẩm nhẩm'], toi: {P: [1080, 640]}}, tu: {nhin: -1}}, them: [DEN_DAU(1700, 640)]}),
  canMat({neo: 'Phải nói thật', ten: 'tiếng ấy tôi sẽ nhớ cả đời', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: 'so', nhin: -0.6, nhinY: 0.5}}}),
  canVat({neo: 'Một tiếng bóc rất nhẹ', ten: 'tiếng bóc khẽ như bóc màng sữa, nét mặt tách ra', nen: 'phong-ngu', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <MatTach tu={1.0} den={8.0} />}], them: [chu('bóc.', 0.4, 2.0, 1400, 250, 70, 4)]}),
  canVat({neo: 'Bà gỡ nét chân mày', ten: 'gỡ chân mày thả vào gương, lơ lửng, chìm', nen: 'phong-ngu', phong: [1.06, 1.1],
    vat: [{loai: 'node', node: <MatTach tu={0} den={4.0} />}],
    them: [{loai: 'mui', tu: 2.6, x0: 900, y0: 700, x1: 960, y1: 200, mau: 'rgba(120,150,90,0.85)', day: 11, so: 3}]}),
  canVat({neo: 'Bà gỡ đôi mắt', ten: 'gỡ đôi mắt; em Tư chớp một lần', nen: 'phong-ngu', phong: [1.1, 1.16],
    vat: [{loai: 'node', node: <MatTach tu={0.6} den={2.4} />}]}),
  dungNoi({neo: 'Rồi trong gương, đôi mắt ấy trượt xuống', ten: 'em Tư nhìn thẳng tôi bằng khoảng da trắng', tam: {mat: TU}, phong: [1.7, 1.8], cang: true,
    nguoi: {tu: {nhin: 0.6, tron: [[0, 0.5], [1.2, 1]]}}, them: [DEN_DAU(1700, 640)]}),
  canMat({neo: 'Cái cảm giác chấp chới', ten: 'cảm giác chấp chới như đứng bên miệng giếng', ai: NHA, phong: [2.2, 2.4], cang: true,
    nguoi: {nha: {bieu: 'so', nhin: -0.6, nhinY: 0.5, run: [[0, 0.5]]}}, them: [{loai: 'mach', tu: 0.3}]}),
  dungNoi({neo: 'Chị, em Tư nói', ten: 'chị: tiếng nhỏ xíu thoát ra từ nơi từng là miệng', tam: {mat: TU}, phong: [1.9, 2.0],
    nguoi: {tu: {nhin: 0.6, tron: 1}}, them: [chu('Chị.', 0.2, 2.6, 1300, 300, 72, 4)]}),
  canMat({neo: 'Tay tôi không run', ten: 'tay tôi không run, tôi bắt nó không được run', ai: NHA, phong: [2.2, 2.3],
    nguoi: {nha: {bieu: 'dutKhoat', nhin: -0.6, nhinY: 0.5}}}),
  canVat({neo: 'Tôi nghiến chặt răng', ten: 'bàn tay giữ gương không run', nen: 'phong-ngu', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <GuongTrongTay />}]}),
  canMat({neo: 'Nếu tôi run, mẹ sẽ thấy', ten: 'nếu mẹ thấy, bà dì đổi ý, mặt tôi cũng bị lấy', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: 'lo', nhin: -0.4}}}),
  dungNoi({neo: 'Tôi phải nhớ', ten: 'phải nhớ từng nét một, như đứa trẻ học thuộc bài', tam: [TU, NHA], phong: [1.25, 1.3],
    nguoi: {nha: {nhin: -1, nhinY: 0.5, tayT: 60, bieu: 'dutKhoat'}, tu: {tron: 1}},
    them: [DEN_DAU(1700, 640), chu('CHÂN MÀY', 0.6, 2.4, 600, 260, 48, -2), chu('MẮT', 2.2, 4.0, 960, 220, 56, 2), chu('MŨI · MIỆNG', 3.8, 6.0, 1320, 260, 52, -2)]}),
];
export const Canh10: React.FC = () => <CanhNhip dan={DAN10} nhip={NHIP10} />;

// ======================================================================== cảnh 11: hai mặt trắng nằm sát nhau, nôn bên chum, mười lăm hơi thở
const DAN11: DanCanh = {
  nen: 'phong-ngu', gio: 'dem', y: Y, s: 1.2,
  nguoi: {
    ba: {vai: 'ld002-em-ba', x: 1180, y: Y - 230, tu: 'nam', tron: 1},
    tu: {vai: 'ld002-em-tu', x: 1520, y: Y - 230, tu: 'nam', tron: 1},
    me: {vai: 'ld002-me', x: 700, h: 1},
    nha: {vai: 'ld002-nha', x: 960, tu: 'ngoi', y: NGOI, h: 1, an: true},
  },
};
const HOI = (n: number, tu: number) => chu(String(n), tu, tu + 0.2, 1700, 900, 72, 0);

// @@canh 11
export const NHIP11: Nhip[] = [
  canVat({neo: 'Xong lễ, mẹ bế em Tư lên giường', ten: 'hai khuôn mặt trắng nhẵn nằm sát nhau, thở đều', nen: 'phong-ngu', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <HaiMatGoi />}], chuyen: {vao: 'den', dai: 0.4}}),
  dungNoi({neo: 'Bà dì Lục lau tay', ten: 'mẹ nhìn hai con rất lâu, rồi quay đi', an: [BA, TU], tam: {mat: ME}, phong: [1.5, 1.6],
    nguoi: {me: {nhin: 1, bieu: [[0, 'thuong'], [3.0, 'buon']]}}, them: [DEN_DAU(1700, 640)]}),
  dungNoi({neo: 'Tôi chạy ra bếp', ten: 'chạy ra bếp, bám thành chum nước mà nôn', nen: 'bep', gio: 'dem', an: [ME, BA, TU], tam: [NHA], phong: [1.2, 1.26],
    doi: {nha: {an: false, x: 820, tu: 'khom'}}, nguoi: {nha: {nhin: 1, bieu: 'met', run: true}}}),
  dungNoi({neo: 'Nôn xong, tôi ngồi bệt', ten: 'ngồi bệt ôm gối: tôi đã để em Tư bị lấy mặt', nen: 'bep', gio: 'dem', an: [ME, BA, TU], tam: {mat: NHA}, phong: [1.6, 1.7],
    doi: {nha: {tu: 'boGoi', y: Y}}, nguoi: {nha: {nhin: 0.3, bieu: 'khoc'}}}),
  dungNoi({neo: 'Tôi cho mình đúng mười lăm hơi thở', ten: 'mười lăm hơi thở để khóc; hơi mười sáu thì đứng dậy', nen: 'bep', gio: 'dem', an: [ME, BA, TU], tam: {mat: NHA}, phong: [1.6, 1.66],
    nguoi: {nha: {nhin: 0.3, bieu: 'khoc'}},
    them: Array.from({length: 15}, (_, k) => HOI(k + 1, 0.1 + k * 0.18))}),
];
export const Canh11: React.FC = () => <CanhNhip dan={DAN11} nhip={NHIP11} />;

// ======================================================================== cảnh 12: soi mảnh gương sau giờ Tý, em Ba dưới nhà gương
const DAN12: DanCanh = {
  nen: 'bep', gio: 'dem', y: Y, s: 1.2,
  nguoi: {nha: {vai: 'ld002-nha', x: 900, tu: 'boGoi', h: 1}},
};
const MAT_BA = (mo = 1) => <MatGuong vai="ld002-em-ba" cx={965} cy={785} r={190} s={1.8} dy={360} mieng mo={mo} />;
const ThoiBan: React.FC = () => <div style={{position: 'absolute', inset: 0}}><KeGuong /></div>;

// @@canh 12
export const NHIP12: Nhip[] = [
  dungNoi({neo: 'Đến hơi thứ mười sáu', ten: 'lau mặt, rút mảnh gương khỏi búi tóc', tam: {mat: NHA}, phong: [1.5, 1.56], them: [chu('16', 0.1, 1.4, 1700, 900, 90, 0)],
    nguoi: {nha: {nhin: 0.4, nhinY: 0.6, bieu: 'dutKhoat', tayP: [[0, 10], [2.0, 130], [3.6, 60]]}}}),
  dungNoi({neo: 'Đã quá giờ Tý', ten: 'đã quá giờ Tý, đáng lẽ không nên soi, nhưng cần biết', tam: {mat: NHA}, phong: [1.8, 1.9],
    nguoi: {nha: {nhin: 0.4, nhinY: 0.6, bieu: 'lo', tayP: 60}}, them: [chu('QUÁ GIỜ TÝ', 0.2, 1.6, 960, 190, 60, -2)]}),
  canVat({neo: 'Trong mảnh gương, mặt em Ba nằm', ten: 'mặt em Ba nằm trên kệ, đầy đủ, mắt hé ướt', nen: 'bep', phong: [1.2, 1.36], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong mat={MAT_BA()} />}]}),
  canVat({neo: 'Chị ơi, em Ba nói', ten: 'chị ơi, dưới này nhiều người gọi chị lắm', nen: 'bep', phong: [1.4, 1.5], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong mat={MAT_BA()} />}], them: [chu('Chị ơi...', 0.3, 3.0, 1420, 300, 60, 4)]}),
  dungNoi({neo: 'Tôi nín thở', ten: 'nín thở: em ở đâu?', tam: {mat: NHA}, phong: [1.9, 2.0],
    nguoi: {nha: {nhin: 0.4, nhinY: 0.6, bieu: 'so', noi: ['Em ở đâu']}}}),
  hoiUc({kieu: 'khung', neo: 'Nhà gương, em Ba nói', ten: 'nhà gương dưới hồ, mặt tụi em nằm trên kệ', nenKy: 'bep', canh: <ThoiBan />, tam: [960, 540], phong: [1.0, 1.08]}),
  canVat({neo: 'Tụi em còn nghe, còn thấy', ten: 'còn nghe còn thấy mà không ra được; chỉ người chưa mất mặt mới nhắc được', nen: 'bep', phong: [1.3, 1.4], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong mat={MAT_BA()} />}]}),
  canMat({neo: 'Tôi muốn hỏi nhắc như thế nào', ten: 'muốn hỏi nhắc thế nào', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: 'lo', nhin: 0.4, nhinY: 0.6}}}),
  canVat({neo: 'Nhưng mảnh gương chợt mờ đi', ten: 'gương mờ đi, hơi nước bốc lên, bếp tối đen', nen: 'bep', phong: [1.2, 1.1], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong suong={0.9} mat={MAT_BA(0.4)} />}], chuyen: {ra: 'den', dai: 0.8}}),
];
export const Canh12: React.FC = () => <CanhNhip dan={DAN12} nhip={NHIP12} />;

// ======================================================================== cảnh 13: qua khe cửa, bụng mẹ có hai vân mặt
const DAN13: DanCanh = {
  nen: 'phong-ngu', gio: 'dem', y: Y, s: 1.2,
  nguoi: {
    me: {vai: 'ld002-me', x: 760, tu: 'boGoi', h: 1},
    luc: {vai: 'ld002-di-luc', x: 1200, h: -1},
  },
};

// @@canh 13
export const NHIP13: Nhip[] = [
  dungNoi({neo: 'Ngoài sân, trăng mùng mười', ten: 'trăng ngả tây; tiếng bà dì Lục từ buồng mẹ', nen: 'san-nha-que', gio: 'dem', an: [ME, LUC], tam: [1400, 500], phong: [1.0, 1.06],
    them: [TRANG], chuyen: {vao: 'den', dai: 0.6}}),
  dungNoi({neo: 'Tôi bò đến cửa buồng', ten: 'áp mắt vào khe: mẹ dựa tường, tay đặt lên bụng', tam: [ME, LUC], phong: [1.1, 1.16],
    nguoi: {me: {nhin: 1, nhinY: 0.8, tayT: 60, tayP: 60, bieu: 'met'}, luc: {nhin: -1, noi: [['Tôi bò đến cửa buồng', 0, 0]]}}, them: [DEN_DAU(1600, 640)]}),
  canMat({neo: 'Bụng mẹ, lẽ ra phải lép', ten: 'bụng mẹ lẽ ra phải lép thì lại phập phồng', ai: ME, phong: [1.8, 1.9],
    nguoi: {me: {nhin: 0.3, nhinY: 0.9, bieu: 'met'}}}),
  canVat({neo: 'Nó nhô lên từng đợt', ten: 'nhô lên từng mảng, hai vân mặt như mặt nằm sấp dưới nước', nen: 'phong-ngu', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <VanBung so={2} />}]}),
  canVat({neo: 'Hai vân', ten: 'hai vân: em Ba, em Tư; còn em Hai và em Út', nen: 'phong-ngu', phong: [1.08, 1.12],
    vat: [{loai: 'node', node: <VanBung so={2} />}], them: [chu('2', 0.1, 1.6, 1700, 200, 120, 0), chu('EM BA', 0.4, 1.4, 820, 420, 48, -3), chu('EM TƯ', 0.8, 1.8, 1080, 460, 48, 3)]}),
  dungNoi({neo: 'Tôi nhìn lên trần nhà', ten: 'hứa với em Hai: chừng nào chị còn sống thì không', nen: 'bep', gio: 'dem', an: [ME, LUC], tam: [960, 600], phong: [1.0, 1.08], cang: true,
    them: [{loai: 'C', C: () => <NguoiPhang x={960} y={Y} s={1.6} vai="ld002-nha" tu="boGoi" seed="hua" nhin={0} nhinY={-0.8} bieu={[[0, 'dutKhoat']]} />, lop: 'may'},
      chu('CHỪNG NÀO CHỊ CÒN SỐNG.', 1.6, 5.4, 960, 180, 56, -2)], chuyen: {ra: 'den', dai: 0.8}}),
];
export const Canh13: React.FC = () => <CanhNhip dan={DAN13} nhip={NHIP13} />;
