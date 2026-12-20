// Chương 2 ld002 (Kế hoạch thứ nhất), 2026-12-14: cảnh 5–8 theo bang-canh.md 2.1–2.4.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', ten: '...'`, mỗi cảnh mở bằng dòng `// @@canh N`.
import React from 'react';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {TayNamVat} from './do-ld002';
import {ChauBun, LoCua, ManhGuong, MatGuong} from './do-ld002-b';
import {chu, DEN_DAU, DEN_SANG, LUAT, Y} from './chung';

const NHA = 'nha', ME = 'me', LUC = 'luc', TU = 'tu', BACH = 'bach';
const LO = {loai: 'C' as const, C: LoCua, lop: 'man' as const};

// ======================================================================== cảnh 5: nhìn qua lỗ cửa buồng, bà dì Lục đọc luật
const DAN5: DanCanh = {
  nen: 'phong-ngu', gio: 'dem', y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 700, tu: 'bo', h: 1},
    luc: {vai: 'ld002-di-luc', x: 760, tu: 'quy', h: 1, an: true},
    me: {vai: 'ld002-me', x: 1160, tu: 'quy', h: -1, an: true},
  },
  vat: {bun: {C: () => <ChauBun />, x: 1020, y: Y + 10, an: true}},
};
const TRONG_BUONG = {nha: {an: true}, luc: {an: false}, bun: {an: false}};

// @@canh 5
export const NHIP5: Nhip[] = [
  dungNoi({neo: 'Việc đầu tiên tôi phải làm', ten: 'việc thứ nhất: biết bà dì Lục làm gì trong buồng', nen: 'san-nha-que', gio: 'ngay', tam: [NHA], phong: [1.2, 1.26],
    nguoi: {nha: {nhin: 1, bieu: 'dutKhoat', di: {x: 1100, tu: 0.4}}}, them: [DEN_SANG, chu('VIỆC 1', 0.2, 2.2, 1400, 240, 80, 3)], chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Giữa trưa hôm ấy', ten: 'bò dọc chân tường, áp mắt vào lỗ rách giấy cửa sổ', nen: 'san-nha-que', gio: 'ngay', tam: [NHA], phong: [1.3, 1.4],
    doi: {nha: {x: 1100}}, nguoi: {nha: {nhin: 1, bieu: 'lo', di: {x: 1300, tu: 0.5}}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Tôi đã biết cái lỗ ấy', ten: 'cái lỗ biết từ năm mười tuổi, biết trước khi nào mẹ đánh', nen: 'san-nha-que', gio: 'ngay', tam: {mat: NHA}, phong: [1.90, 2.00],
    nguoi: {nha: {bieu: 'nghiNgo', nhin: 1}}}),
  dungNoi({neo: 'Trong buồng tối om', ten: 'trong buồng tối om, một ngọn đèn dầu', tam: [1000, 760], phong: [1.0, 1.04],
    doi: TRONG_BUONG, them: [DEN_DAU(1400, 640), LO]}),
  dungNoi({neo: 'Bà dì Lục quỳ giữa sàn', ten: 'bà dì quỳ cạnh chậu bùn, ngón tay vẽ vòng tròn', tam: [900, 820], phong: [1.15, 1.2],
    nguoi: {luc: {nhin: 1, nhinY: 0.9, tayP: [[0, 20], [0.8, 60], [1.6, 40], [2.4, 60], [3.2, 40]]}}, them: [DEN_DAU(1400, 640), LO]}),
  canVat({neo: 'Bùn sen đặc, kéo thành sợi', ten: 'bùn kéo thành sợi, nhỏ giọt, mùi bùn lẫn dầu sen', nen: 'phong-ngu', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <svg width={1920} height={1080} style={{position: 'absolute'}}><g transform="translate(960 760) scale(2.2)"><ChauBun /></g></svg>}],
    them: [{loai: 'mui', tu: 0.4, x0: 1000, y0: 600, x1: 900, y1: 160, mau: 'rgba(90,110,60,0.85)', day: 11, so: 3}]}),
  dungNoi({neo: 'Mẹ bước vào, tay vẫn còn ướt sữa', ten: 'mẹ bước vào, ngồi xuống bên vòng, tay đan chặt', tam: [960, 820], phong: [1.1, 1.14],
    doi: {me: {an: false}}, nguoi: {me: {nhin: -1, bieu: 'lo', tayT: 40, tayP: 40}, luc: {nhin: 1, nhinY: 0.9}}, them: [DEN_DAU(1400, 640), LO]}),
  dungNoi({neo: 'Dì nói lại cho cháu nghe luật', ten: 'dì nói lại cho cháu nghe luật, cháu sợ quên', tam: [1160, 800], phong: [1.4, 1.46],
    nguoi: {me: {nhin: -1, bieu: 'lo', noi: ['Dì nói lại cho cháu nghe luật', 'Cháu sợ cháu quên']}}, them: [DEN_DAU(1400, 640), LO]}),
  canMat({neo: 'Bà dì Lục không ngẩng đầu', ten: 'giọng khô và chậm như đọc tờ giấy cả nghìn lần', ai: LUC, phong: [2.0, 2.1],
    nguoi: {luc: {nhin: 0.3, nhinY: 0.8, bieu: 'thuong'}}, them: [DEN_DAU(1400, 640)]}),
  canMat({neo: 'Nhớ cho kỹ, Quế', ten: 'nhớ cho kỹ, Quế: câu luật', ai: LUC, phong: [2.1, 2.2], cang: true,
    nguoi: {luc: {nhin: 0.3, nhinY: 0.8, bieu: 'thuong', noi: ['Nhớ cho kỹ, Quế', 'Mặt mượn của ai', 'Đứa trẻ vừa gọi được tiếng mẹ']}},
    them: [LUAT(['Mặt mượn của ai,', 'trả cho người ấy', 'trước khi đứa trẻ biết gọi mẹ.'], 'Mặt mượn của ai')]}),
  dungNoi({neo: 'Mẹ gật đầu, gật mãi', ten: 'mẹ gật mãi, hỏi bốn bộ mặt đủ chưa', tam: [960, 820], phong: [1.15, 1.2],
    nguoi: {me: {nhin: -1, bieu: 'lo', cui: [[0, 0.3], [0.4, 0], [0.8, 0.3], [1.2, 0], [1.6, 0.3], [2.0, 0]], noi: ['Bốn bộ mặt đủ chưa']}, luc: {nhin: 1, nhinY: 0.8}}, them: [DEN_DAU(1400, 640), LO]}),
  dungNoi({neo: 'Bốn đứa, bốn bộ mặt', ten: 'bốn đứa, bốn bộ mặt, đủ', tam: [960, 820], phong: [1.2, 1.26],
    nguoi: {luc: {nhin: 1, bieu: 'thuong', noi: ['Bốn đứa, bốn bộ mặt', 'Đủ']}, me: {nhin: -1}}, them: [DEN_DAU(1400, 640), LO, chu('ĐỦ.', 1.8, 3.6, 960, 220, 84, -2)]}),
  dungNoi({neo: 'Tôi đếm trong đầu', ten: 'bốn em, bốn bộ mặt, và không có tôi', nen: 'san-nha-que', gio: 'ngay', an: [LUC, ME, 'bun'], doi: {nha: {an: false}}, tam: {mat: NHA}, phong: [2.00, 2.10],
    nguoi: {nha: {bieu: [[0, 'lo'], [3.6, 'buon']], nhin: 1}}, them: [chu('BA · TƯ · HAI · ÚT', 0.8, 4.0, 960, 190, 60, -2)]}),
  dungNoi({neo: 'Mẹ nói gì đó nhỏ quá', ten: 'mẹ bật cười khô như cành gãy', an: [NHA], tam: [1160, 800], phong: [1.4, 1.5],
    nguoi: {me: {nhin: -1, bieu: [[0, 'thuong'], [1.8, 'cuoiGan']], noi: [['Mẹ nói gì đó nhỏ quá', 0, -1]]}}, them: [DEN_DAU(1400, 640), LO, chu('khục.', 2.2, 3.6, 1400, 300, 56, 4)]}),
  canMat({neo: 'Bà dì Lục ngẩng lên', ten: 'bà dì ngẩng lên nhìn thẳng chỗ tôi núp', ai: LUC, phong: [2.2, 2.4], cang: true,
    nguoi: {luc: {nhin: 0, nhinY: [[0, 0.8], [0.8, -0.2]], bieu: 'thuong'}}, them: [LO]}),
  dungNoi({neo: 'Tôi thụt xuống', ten: 'thụt xuống, nằm dán bụng, nín thở', nen: 'san-nha-que', gio: 'ngay', an: [LUC, ME, 'bun'], tam: [NHA], phong: [1.25, 1.3], cang: true,
    doi: {nha: {x: 1300, tu: 'sap'}}, nguoi: {nha: {bieu: 'so', run: true}}, them: [{loai: 'mach', tu: 0.3}, chu('lộc cộc...', 2.4, 5.0, 1500, 300, 54, 4)]}),
  dungNoi({neo: 'Bà đã thấy, hay không thấy', ten: 'bà đã thấy hay không? Có một câu để mang theo', nen: 'san-nha-que', gio: 'ngay', an: [LUC, ME, 'bun'], tam: {mat: NHA}, phong: [1.90, 2.00],
    doi: {nha: {tu: 'bo'}}, nguoi: {nha: {bieu: 'nghiNgo', nhin: 0.3}}}),
  dungNoi({neo: 'Mặt mượn của ai', ten: 'trả: nghĩa là mặt có thể trả', nen: 'san-nha-que', gio: 'ngay', an: [LUC, ME, 'bun'], tam: {mat: NHA}, phong: [2.00, 2.15],
    nguoi: {nha: {bieu: [[0, 'nghiNgo'], [3.2, 'dutKhoat']], nhin: 0}}, them: [chu('TRẢ.', 3.0, 5.4, 960, 200, 110, -3)]}),
  dungNoi({neo: 'Nghĩa là các em chưa mất hẳn', ten: 'các em chưa mất hẳn, tia hy vọng đầu tiên', nen: 'san-nha-que', gio: 'ngay', an: [LUC, ME, 'bun'], tam: {mat: NHA}, phong: [2.10, 2.20],
    nguoi: {nha: {bieu: 'thuong', nhin: 0.2, nhinY: -0.3}}, them: [{loai: 'den', x: 960, y: 300, r: 700, mau: 'rgba(255,230,170,0.7)', muc: 0.35, seed: 'hy-vong'}], chuyen: {ra: 'den', dai: 0.5}}),
];
export const Canh5: React.FC = () => <CanhNhip dan={DAN5} nhip={NHIP5} />;

// ======================================================================== cảnh 6: xin mẹ dắt em Tư đi, nắm tay em
const DAN6: DanCanh = {
  nen: 'san-nha-que', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    me: {vai: 'ld002-me', x: 600, h: 1},
    nha: {vai: 'ld002-nha', x: 1000, h: -1},
    tu: {vai: 'ld002-em-tu', x: 1320, h: -1},
  },
};

// @@canh 6
export const NHIP6: Nhip[] = [
  dungNoi({neo: 'Việc thứ hai là đưa em Tư', ten: 'việc thứ hai: đưa em Tư ra khỏi tầm mắt họ', tam: [NHA, TU], phong: [1.15, 1.2],
    nguoi: {nha: {nhin: 1, bieu: 'dutKhoat'}, tu: {nhin: -1, bieu: 'buon'}}, them: [DEN_SANG, chu('VIỆC 2', 0.2, 2.2, 1500, 240, 80, 3)], chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Mẹ ơi, em Tư khóc mãi', ten: 'mẹ ơi, con dắt em đi hái sen cho em nín nhé', tam: [ME, NHA], phong: [1.2, 1.26],
    nguoi: {nha: {nhin: -1, bieu: 'cuoiGuong', noi: ['Mẹ ơi, em Tư khóc mãi', 'Con dắt em đi hái sen']}, me: {nhin: 1}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Mẹ liếc tôi, không nghĩ ngợi', ten: 'mẹ gạt tay: đi đi, Nha ngố, nhớ về trước tối', tam: [ME, NHA], phong: [1.25, 1.3],
    nguoi: {me: {nhin: 1, bieu: 'nghiNgo', tayP: [[0, 10], [0.6, 60], [1.0, 20]], noi: ['Đi đi, Nha ngố', 'Nhớ về trước tối']}, nha: {nhin: -1, bieu: 'cuoiGuong'}}, them: [DEN_SANG]}),
  canMat({neo: 'Đứa ngốc thì làm được gì', ten: 'đứa ngốc thì làm được gì, mẹ nghĩ vậy', ai: ME, phong: [2.0, 2.1],
    nguoi: {me: {bieu: 'nghiNgo', nhin: 0.6}}}),
  dungNoi({neo: 'Tôi nắm bàn tay bé xíu', ten: 'nắm bàn tay bé xíu dính đường mạch nha', tam: [NHA, TU], phong: [1.3, 1.36],
    doi: {me: {an: true}, nha: {x: 900}, tu: {x: 1200}}, nguoi: {nha: {nhin: 1, nhinY: 0.6, toi: {P: {giua: [NHA, TU], dy: 120}}}, tu: {nhin: -1, nhinY: -0.6, toi: {T: {giua: [NHA, TU], dy: 120}}}}, them: [DEN_SANG]}),
  canVat({neo: 'Tôi cố nắm cho thật tự nhiên', ten: 'lòng bàn tay ướt mồ hôi lạnh', nen: 'san-nha-que', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TayNamVat />}], them: [chu('mồ hôi lạnh', 0.6, 2.6, 1400, 300, 56, 4)]}),
  canMat({neo: 'Em Tư ngước nhìn tôi', ten: 'em Tư mắt tròn, mũi hếch, ngậm hạt sen', ai: TU, phong: [2.2, 2.3],
    nguoi: {tu: {nhin: -0.8, nhinY: -0.6, bieu: 'thuong'}}}),
  dungNoi({neo: 'Mình đi hái sen thật hả', ten: 'mình đi hái sen thật hả chị Nha? Ừ', tam: [NHA, TU], phong: [1.3, 1.36],
    nguoi: {tu: {nhin: -1, nhinY: -0.6, bieu: 'nheNhom', noi: ['Mình đi hái sen thật hả']}, nha: {nhin: 1, nhinY: 0.6, bieu: 'cuoiGuong', noi: ['Ừ, tôi nói', 'Mình đi hái sen']}}, them: [DEN_SANG]}),
  hoiUc({kieu: 'bong', neo: 'Tôi muốn nói thêm một câu', ten: 'muốn nói tối nay chị sẽ không để ai làm gì em', quanh: NHA, dx: -380, dy: -200, r: 180, tam: [NHA, TU], phong: [1.2, 1.26],
    noi: <NguoiPhang x={960} y={1000} s={1.5} vai="ld002-em-tu" seed="tu-om" bieu={[[0, 'cuoiGuong']]} />, tuBong: 0.3, nguoi: {nha: {bieu: 'buon', nhin: 1, nhinY: 0.6}}, them: [DEN_SANG]}),
  canMat({neo: 'Nhưng tôi không nói được', ten: 'không nói được', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: 'buon', nhin: 0.6, nhinY: 0.5}}}),
  dungNoi({neo: 'Nếu tôi nói, em sẽ biết', ten: 'em sẽ biết, sẽ sợ, sẽ khóc, mà trẻ khóc giữa làng là dễ lộ nhất', tam: [NHA, TU], phong: [1.15, 1.22],
    nguoi: {nha: {nhin: 1, bieu: 'lo', di: {x: 2100, tu: 2.4}}, tu: {nhin: -1, di: {x: 2400, tu: 2.4}}},
    them: [DEN_SANG, chu('BIẾT', 0.4, 1.6, 600, 260, 56, -3), chu('SỢ', 1.4, 2.6, 960, 240, 64, 2), chu('KHÓC', 2.4, 4.0, 1320, 260, 72, -2)], chuyen: {ra: 'den', dai: 0.5}}),
];
export const Canh6: React.FC = () => <CanhNhip dan={DAN6} nhip={NHIP6} />;

// ======================================================================== cảnh 7: bến đò, bà Bạch
const DAN7: DanCanh = {
  nen: 'ben-song', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 520, h: 1},
    tu: {vai: 'ld002-em-tu', x: 820, h: 1},
    bach: {vai: 'ld002-ba-bach', x: 1340, tu: 'ngoi', y: Y - 67, h: -1},
  },
};
// Ký ức: bà Bạch đứng ngoài hồ nhìn về nhà tôi rất lâu
const BachNhin: React.FC = () => <NguoiPhang x={1200} y={Y} s={1.2} vai="ld002-ba-bach" seed="bach-nhin" quay={-0.6} nhin={-1} bieu={[[0, 'buon']]} />;

// @@canh 7
export const NHIP7: Nhip[] = [
  dungNoi({neo: 'Bến đò của làng Thủy Khê', ten: 'bến đò cuối đường đê, đò cũ mái lá sen khô', tam: [960, 620], phong: [1.0, 1.08],
    doi: {nha: {an: true}, tu: {an: true}}, chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Bà Bạch ngồi trên mũi đò', ten: 'bà Bạch tóc ngắn, da sạm, ngậm nhánh cỏ', tam: {mat: BACH}, phong: [1.35, 1.42],
    nguoi: {bach: {nhin: 0.3, bieu: 'thuong'}}, them: [chu('BÀ BẠCH', 0.6, 3.0, 960, 220, 70, -3)]}),
  dungNoi({neo: 'Cả làng bảo bà dở hơi', ten: 'cả làng bảo bà dở hơi, không chồng, không con', tam: {mat: BACH}, phong: [1.25, 1.3],
    nguoi: {bach: {nhin: -0.6, bieu: 'buon'}}}),
  hoiUc({kieu: 'khung', neo: 'Nhưng tôi từng thấy bà đứng', ten: 'bà đứng ngoài hồ nhìn nhà tôi rất lâu', nenKy: 'ho-sen', canh: <BachNhin />, tam: [1100, 620], phong: [1.0, 1.08]}),
  dungNoi({neo: 'Tôi đẩy em Tư lên trước', ten: 'đẩy em Tư lên trước; bà nhìn em, rồi nhìn tôi', tam: [TU, BACH], tam1: [NHA, BACH], phong: [1.05, 1.1],
    doi: {nha: {an: false, x: 700}, tu: {an: false, x: 1020}}, nguoi: {nha: {nhin: 1, tayP: [[0, 10], [0.4, 50], [0.9, 10]]}, tu: {nhin: 1}, bach: {liec: [[0, -0.4], [1.2, -1]]}}}),
  dungNoi({neo: 'Tôi mở miệng, định bịa', ten: 'định bịa chuyện, bà giơ tay ngăn', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {nha: {nhin: 1, bieu: 'cuoiGuong', noi: [['Tôi mở miệng', 0, -0.6]]}, bach: {nhin: -1, tayT: [[0, 10], [1.4, 70]]}}}),
  canMat({neo: 'Con gái, bà nói', ten: 'đừng nói dối bà, con nói dối dở lắm', ai: BACH, phong: [2.1, 2.2],
    nguoi: {bach: {bieu: 'thuong', nhin: -0.7, noi: ['Con gái, bà nói', 'Con nói dối dở lắm']}}}),
  canMat({neo: 'Tôi đứng sững người', ten: 'mười năm không ai thấy nụ cười là giả', ai: NHA, phong: [2.2, 2.35], cang: true,
    nguoi: {nha: {bieu: [[0, 'cuoiGuong'], [0.5, 'so']], nhin: 0.7}}}),
  dungNoi({neo: 'Thế mà bà vừa nói ra', ten: 'bà nói như nói về thời tiết; người từng giả vờ nhận ra rất nhanh', tam: [NHA, BACH], phong: [1.15, 1.2],
    nguoi: {nha: {nhin: 1, bieu: 'so'}, bach: {nhin: -1, bieu: 'thuong'}}}),
];
export const Canh7: React.FC = () => <CanhNhip dan={DAN7} nhip={NHIP7} />;

// ======================================================================== cảnh 8: mảnh gương buộc chỉ đỏ, mặt em Ba trong gương
const DAN8: DanCanh = {
  nen: 'ben-song', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 700, h: 1},
    tu: {vai: 'ld002-em-tu', x: 1020, h: 1},
    bach: {vai: 'ld002-ba-bach', x: 1340, tu: 'ngoi', y: Y - 67, h: -1},
  },
};
const MAT_BA = <MatGuong vai="ld002-em-ba" cx={965} cy={785} r={190} s={1.8} dy={360} mieng />;

// @@canh 8
export const NHIP8: Nhip[] = [
  dungNoi({neo: 'Bà thò tay vào túi áo', ten: 'bà lấy ra mảnh gương nhỏ buộc chỉ đỏ, nhét vào tay tôi', tam: [NHA, BACH], phong: [1.25, 1.32],
    nguoi: {bach: {nhin: -1, tayT: [[0, 10], [2.0, 30], [3.2, 70]], cam: {T: 'guongDong'}}, nha: {nhin: 1, nhinY: 0.5, tayP: [[0, 10], [4.4, 50]]}}}),
  canMat({neo: 'Cất kỹ, bà nói', ten: 'soi lúc nào cũng được trừ sau giờ Tý', ai: BACH, phong: [2.1, 2.2],
    doi: {bach: {cam: {T: null}}}, nguoi: {bach: {bieu: 'thuong', nhin: -0.6, noi: ['Cất kỹ, bà nói', 'Soi lúc nào cũng được']}}}),
  canMat({neo: 'Sau giờ Tý, ai gọi tên', ten: 'ai gọi tên con trong gương, đừng đáp; chỉ đáp người gọi bằng chị', ai: BACH, phong: [2.2, 2.35], cang: true,
    nguoi: {bach: {bieu: 'thuong', nhin: -0.6, noi: ['Sau giờ Tý, ai gọi tên', 'Chỉ đáp người gọi con bằng chị']}},
    them: [LUAT(['Sau giờ Tý, ai gọi tên trong gương:', 'đừng đáp.', 'Chỉ đáp người gọi bằng chị.'], 'Sau giờ Tý, ai gọi tên')]}),
  canVat({neo: 'Tôi xiết mảnh gương', ten: 'mảnh gương lạnh buốt, khác gương đồng ấm như da người', nen: 'ben-song', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <ManhGuong suong={1} />}], them: [chu('lạnh buốt', 1.6, 4.0, 1460, 300, 56, 4)]}),
  dungNoi({neo: 'Tôi định hỏi, thì bà đã quay đi', ten: 'bà quay đi gỡ dây đò, bảo em Tư lên ngồi', tam: [NHA, BACH], phong: [1.15, 1.2],
    nguoi: {bach: {nhin: 1, tayT: [[0, 10], [1.0, 50], [2.0, 30]]}, tu: {nhin: 1, di: {x: 1160, tu: 2.2}}, nha: {nhin: 1, bieu: 'lo'}}}),
  canVat({neo: 'Tôi lén mở lòng bàn tay', ten: 'lén mở lòng bàn tay; mặt gương gợn sương xám', nen: 'ben-song', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <ManhGuong suong={1} />}]}),
  canVat({neo: 'Tôi không thấy mặt tôi', ten: 'không thấy mặt tôi, thấy một gương mặt khác', nen: 'ben-song', phong: [1.08, 1.16], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong suong={0.55} mat={MAT_BA} />}]}),
  canVat({neo: 'Cái mũi nhỏ', ten: 'mũi nhỏ, mắt tròn đang chớp, miệng mấp máy', nen: 'ben-song', phong: [1.4, 1.6], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong suong={0.15} mat={MAT_BA} />}]}),
  canVat({neo: 'Chị', ten: 'chị', nen: 'ben-song', phong: [1.7, 1.75], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong mat={MAT_BA} />}], them: [chu('Chị.', 0.1, 1.2, 1420, 300, 80, 4)]}),
  canVat({neo: 'Em Ba, cái mặt em Ba', ten: 'mặt em Ba đã biến mất khỏi cổ em đang nằm trong gương', nen: 'ben-song', phong: [1.5, 1.4], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong mat={MAT_BA} />}]}),
  canMat({neo: 'Một luồng lạnh chạy từ lòng bàn tay', ten: 'luồng lạnh lên gáy, dựng chân tóc', ai: NHA, phong: [2.2, 2.4], cang: true,
    nguoi: {nha: {bieu: 'so', nhin: 0.3, nhinY: 0.6, run: true}}, them: [{loai: 'mach', tu: 0.3}]}),
  canMat({neo: 'Tôi muốn quăng mảnh gương', ten: 'muốn quăng xuống hồ nhưng tay siết chặt hơn, vì đó là em tôi', ai: NHA, phong: [2.2, 2.3],
    nguoi: {nha: {bieu: [[0, 'so'], [2.0, 'buon']], nhin: 0.3, nhinY: 0.6}}}),
  canVat({neo: 'Đôi môi trong gương vẫn mấp máy', ten: 'môi trong gương vẫn gọi chị; cắn má trong để khỏi khóc', nen: 'ben-song', phong: [1.3, 1.5], tam: [960, 780],
    vat: [{loai: 'node', node: <ManhGuong mat={MAT_BA} run />}], chuyen: {ra: 'den', dai: 0.8}}),
];
export const Canh8: React.FC = () => <CanhNhip dan={DAN8} nhip={NHIP8} />;
