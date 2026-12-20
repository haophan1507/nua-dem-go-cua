// Chương 8 ld002 (Dạy em gọi chị), 2026-12-14: cảnh 33–37 theo bang-canh.md 8.1–8.5. Nha giữ vet 1 suốt chương.
import React from 'react';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi} from '../../../hoat-hinh/phang/khuon';
import {EmBe} from './do-ld002';
import {MatBao, nhangGoc} from './do-ld002-b';
import {chu, DEN_SANG, NGOI, Y} from './chung';

const NHA = 'nha', BACH = 'bach', ME = 'me';
const W = 1920, H = 1080;
const BeLon: React.FC = () => <g transform="translate(10 -30)"><EmBe s={1.25} ngu={false} /></g>;
const SANG: typeof DEN_SANG = {loai: 'den', x: 1500, y: 200, r: 1000, mau: 'rgba(255,200,150,0.55)', muc: 0.25, seed: 'rang-dong'};

// Cận mặt nước soi: mặt Nha với vệt trắng như khe sau tai bà Bạch
const SoiNuoc: React.FC = () => (
  <svg width={W} height={H} style={{position: 'absolute'}}>
    <rect width={W} height={H} fill="#3c5a63" />
    <g transform="translate(960 560)">
      <ellipse cx={0} cy={0} rx={300} ry={300} fill="#c6b29a" stroke="#1b1414" strokeWidth={8} opacity={0.85} />
      <path d="M -300 0 Q -300 -320 0 -320 Q 300 -320 300 0 Q 240 -200 0 -210 Q -240 -200 -300 0 Z" fill="#1f1a1f" />
      <path d="M 170 -150 Q 270 -60 260 80 Q 200 20 150 -30 Q 140 -100 170 -150 Z" fill="#eee8df" />
      <circle cx={-100} cy={0} r={22} fill="#1b1414" /><circle cx={100} cy={0} r={22} fill="#1b1414" />
      <path d="M -60 140 Q 0 120 60 140" stroke="#1b1414" strokeWidth={8} fill="none" />
    </g>
    {Array.from({length: 6}, (_, k) => <path key={k} d={`M ${200 + k * 300} ${200 + (k % 3) * 260} q 60 -16 120 0`} stroke="#9fc8d0" strokeWidth={5} fill="none" opacity={0.5} />)}
  </svg>
);
// Má đỏ sau cái tát (cận)
const MaDo: React.FC = () => (
  <svg width={W} height={H} style={{position: 'absolute'}}>
    <rect width={W} height={H} fill="#2a241e" />
    <ellipse cx={1100} cy={560} rx={620} ry={600} fill="#f2c9a5" stroke="#1b1414" strokeWidth={8} />
    <path d="M 480 300 Q 600 -60 1100 -40 Q 1600 -60 1720 300 Q 1500 80 1100 90 Q 700 80 480 300 Z" fill="#1f1a1f" />
    <ellipse cx={760} cy={640} rx={220} ry={170} fill="#d23a30" opacity={0.55} />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${640 + k * 60} 520 L ${700 + k * 60} 760`} stroke="#b0281f" strokeWidth={14} opacity={0.5} />)}
    <circle cx={1000} cy={520} r={26} fill="#1b1414" />
    <path d="M 1300 380 Q 1400 460 1390 600 Q 1340 540 1290 500 Z" fill="#eee8df" />
  </svg>
);

// ======================================================================== cảnh 33: tỉnh trên đò, vệt trắng, kế hoạch
const DAN33: DanCanh = {
  nen: 'tren-do', gio: 'dem', y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 640, tu: 'sap', y: Y, h: 1, vet: 1},
    bach: {vai: 'ld002-ba-bach', x: 1060, tu: 'quy', h: -1},
  },
};

// @@canh 33
export const NHIP33: Nhip[] = [
  dungNoi({neo: 'Tôi tỉnh dậy trên đò', ten: 'tỉnh dậy nằm sấp, nôn nước hồ; bà Bạch ấn lưng', tam: [NHA, BACH], phong: [1.15, 1.2],
    nguoi: {bach: {nhin: -1, bieu: 'lo', tayT: [[0, 60], [0.6, 90], [1.2, 60], [1.8, 90], [2.4, 60], [3.0, 90]]}, nha: {bieu: 'met'}},
    them: [chu('KHỤ... KHỤ...', 0.6, 3.0, 640, 600, 54, -3)], chuyen: {vao: 'den', dai: 0.8}}),
  dungNoi({neo: 'Ở mũi đò, nén nhang đã tàn', ten: 'nén nhang tàn từ lâu, tro rơi xuống mạn', tam: [BACH], phong: [1.1, 1.16],
    nguoi: {bach: {nhin: 1, bieu: 'buon'}}, them: [nhangGoc([0.02, 0.02])]}),
  dungNoi({neo: 'Khi tôi thở được bằng hơi', ten: 'thở bằng hơi mình, ngồi dậy, cúi soi mặt nước', tam: [NHA, BACH], phong: [1.15, 1.2],
    doi: {nha: {tu: 'ngoi', y: NGOI}}, nguoi: {nha: {nhin: -1, nhinY: 0.8, bieu: 'met'}, bach: {nhin: -1}}}),
  canVat({neo: 'Một vệt trắng nhẵn chạy từ thái dương', ten: 'vệt trắng nhẵn từ thái dương vào đuôi mày: giống hệt khe sau tai bà', nen: 'tren-do', phong: [1.0, 1.1],
    vat: [{loai: 'node', node: <SoiNuoc />}], them: [chu('GIỐNG HỆT.', 4.4, 5.6, 960, 170, 64, -2)]}),
  dungNoi({neo: 'Hồ giữ lại một chút, bà Bạch nói', ten: 'hồ giữ lại một chút, con ở quá giờ; con nghe được hết rồi', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {bach: {nhin: -1, bieu: 'buon', noi: ['Hồ giữ lại một chút', 'Con ở quá giờ']}, nha: {nhin: 1, bieu: 'dutKhoat', noi: ['Con nghe được hết rồi, bà']}}}),
  dungNoi({neo: 'Bà chèo đò về bến lúc gần sáng', ten: 'chèo về bến gần sáng, quấn tôi trong chăn mốc; tôi kể, bà im', tam: [NHA, BACH], phong: [1.05, 1.1], gio: 'chieu',
    doi: {bach: {tu: 'dung', cam: {P: 'maiCheo'}}}, nguoi: {bach: {nhin: 1, tayP: [[0, 40], [1.4, 80], [2.8, 40], [4.2, 80]]}, nha: {nhin: 1, bieu: 'met'}}, them: [SANG]}),
  canMat({neo: 'Chỉ khi tôi kể xong', ten: 'bà thở ra: chỉ còn một đêm, con tính sao?', ai: BACH, phong: [2.1, 2.2],
    nguoi: {bach: {nhin: -0.6, bieu: 'lo', noi: ['Chỉ còn một đêm, bà nói', 'Con tính sao']}}, them: [SANG]}),
  canMat({neo: 'Tôi đã tính từ lúc còn ở dưới nước', ten: 'bà Lục cần nó gọi mẹ; chữ đầu tiên nó biết phải là chữ khác', ai: NHA, phong: [2.1, 2.25],
    nguoi: {nha: {bieu: 'dutKhoat', nhin: 0.5, vet: 1}}, them: [SANG, chu('MẸ ✕', 5.0, 8.0, 1500, 240, 64, 3)]}),
  canMat({neo: 'Con sẽ dạy nó gọi chị', ten: 'con sẽ dạy nó gọi chị', ai: NHA, phong: [2.3, 2.4], cang: true,
    nguoi: {nha: {bieu: 'dutKhoat', nhin: 0.4, vet: 1, noi: ['Con sẽ dạy nó gọi chị']}}, them: [SANG, chu('CHỊ.', 0.2, 1.6, 960, 180, 110, -3)]}),
  dungNoi({neo: 'Bà Bạch nhìn tôi', ten: 'bà bật cười khàn: con ngốc thật, cái ngốc của đứa biết mình làm gì', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {bach: {nhin: -1, bieu: [[0, 'thuong'], [0.8, 'cuoiToe']], noi: ['Con gái, bà nói', 'Cái ngốc của đứa biết']}, nha: {nhin: 1, bieu: 'cuoiTuoi'}}, them: [SANG]}),
];
export const Canh33: React.FC = () => <CanhNhip dan={DAN33} nhip={NHIP33} />;

// ======================================================================== cảnh 34: ngày mười lăm, lần đầu bế Bảo
const DAN34: DanCanh = {
  nen: 'phong-ngu', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    me: {vai: 'ld002-me', x: 600, h: 1},
    nha: {vai: 'ld002-nha', x: 1160, h: -1, vet: 1},
    luc: {vai: 'ld002-di-luc', x: 1600, h: -1, an: true},
  },
  vat: {noi: {do: 'noiTre', x: 880, y: Y, cao: 230, an: true}},
};

// @@canh 34
export const NHIP34: Nhip[] = [
  dungNoi({neo: 'Ngày mười lăm, tôi chỉ có một ngày', ten: 'ngày mười lăm, chỉ một ngày; về trước sáng, trèo cửa sau', nen: 'san-nha-que', gio: 'ngay', an: [ME], tam: [NHA], phong: [1.2, 1.26],
    doi: {nha: {x: 400}}, nguoi: {nha: {nhin: 1, di: {x: 1100, tu: 1.6}}}, them: [chu('NGÀY 15 · ĐÊM RẰM', 0.2, 3.0, 960, 200, 64, -2)], chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Dạ, tôi nói', ten: 'dạ, dạ, dạ; nụ cười ngờ nghệch dán lại lên mặt', tam: {mat: NHA}, phong: [1.7, 1.8],
    doi: {nha: {x: 1160}}, nguoi: {nha: {nhin: -0.6, bieu: 'cuoiGuong', vet: 1, noi: ['Dạ, tôi nói', 'Dạ', 'Dạ']}}}),
  dungNoi({neo: 'Bà dì Lục ra bờ hồ từ sớm', ten: 'bà dì ra hồ từ sớm chuẩn bị đêm nay', nen: 'ben-song', gio: 'ngay', an: [ME, NHA], tam: [1600, 700], phong: [1.1, 1.16],
    doi: {luc: {an: false}}, nguoi: {luc: {nhin: -1, bieu: 'cuoiGuong', di: {x: 1300, tu: 0.3}}}}),
  dungNoi({neo: 'Mẹ cho Bảo bú xong', ten: 'mẹ giao Bảo cho tôi trông rồi khép cửa buồng', tam: [ME, NHA], phong: [1.1, 1.16],
    doi: {luc: {an: true}, me: {cam: {T: <BeLon />}}, noi: {an: false}}, nguoi: {me: {nhin: 1, bieu: 'cuoiGuong', tayT: 70, tayP: 70}, nha: {nhin: -1, bieu: 'cuoiGuong'}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Tôi đợi cho đến khi cánh cửa buồng', ten: 'lần đầu tiên tôi bế nó', tam: {mat: NHA}, phong: [1.6, 1.7],
    doi: {me: {an: true, cam: {T: null}}, nha: {cam: {T: <BeLon />}}}, nguoi: {nha: {nhin: -0.4, nhinY: 0.7, bieu: 'lo', tayT: 70, tayP: 70}}, them: [DEN_SANG, chu('LẦN ĐẦU TIÊN.', 3.2, 4.6, 960, 180, 60, -2)]}),
  dungNoi({neo: 'Nó nặng, nặng hơn mười ba cân', ten: 'nặng, lạnh như ôm hũ nước; nhưng ấm lên rất nhanh', tam: [NHA], phong: [1.3, 1.36],
    nguoi: {nha: {nhin: -0.4, nhinY: 0.7, bieu: 'so', tayT: 70, tayP: 70, run: true}}, them: [DEN_SANG]}),
  canVat({neo: 'Nó đã lớn đến cỡ một đứa trẻ', ten: 'lớn cỡ hai tháng tuổi: má đầy, cổ ngấn', nen: 'phong-ngu', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <MatBao />}], them: [chu('BẢO: 2 THÁNG', 0.2, 3.6, 960, 160, 60, -2)]}),
  canMat({neo: 'Tôi sợ nó', ten: 'tôi sợ nó, tay run; biết nó là nước hồ, là cái khuôn', ai: NHA, phong: [2.0, 2.15],
    nguoi: {nha: {bieu: 'so', run: true, nhin: 0.3, vet: 1}}, them: [DEN_SANG]}),
  canMat({neo: 'Nhưng khi nó nắm ngón tay tôi', ten: 'nó nắm ngón tay tôi; nó cũng không chọn sinh ra thế này', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: [[0, 'so'], [2.0, 'buon']], nhin: 0.3, nhinY: 0.6, vet: 1}}, them: [DEN_SANG]}),
];
export const Canh34: React.FC = () => <CanhNhip dan={DAN34} nhip={NHIP34} />;

// ======================================================================== cảnh 35: dạy "chị"
const DAN35: DanCanh = {
  nen: 'phong-ngu', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 900, tu: 'ngoi', y: NGOI, h: 1, vet: 1, cam: {T: <BeLon />}},
    me: {vai: 'ld002-me', x: 1500, h: -1, an: true},
  },
};

// @@canh 35
export const NHIP35: Nhip[] = [
  dungNoi({neo: 'Tôi ngồi xuống sàn, tựa vào chân giường', ten: 'ngồi tựa chân giường, đặt nó lên đùi: chị, chị, chị', tam: [NHA], phong: [1.3, 1.36],
    nguoi: {nha: {nhin: 1, nhinY: 0.7, bieu: 'thuong', tayT: 60, tayP: 60, noi: ['Chị, tôi nói', 'Chị', 'Chị', 'Nghe chị đây']}}, them: [DEN_SANG]}),
  canVat({neo: 'Nó nhìn môi tôi', ten: 'nó nhìn môi tôi; chị, chậm, tròn môi; nó bập bẹ', nen: 'phong-ngu', phong: [1.1, 1.2],
    vat: [{loai: 'node', node: <MatBao goi />}], them: [chu('...ạ...', 3.2, 5.2, 1440, 300, 60, 3)]}),
  dungNoi({neo: 'Tôi dạy nó suốt buổi sáng', ten: 'dạy suốt sáng, hát khẽ, lén đút sữa, đặt tay lên ngực nó', tam: [NHA], phong: [1.2, 1.3],
    nguoi: {nha: {nhin: 1, nhinY: 0.7, bieu: 'cuoiTuoi', tayT: 60, tayP: [[0, 60], [3.8, 90], [5.4, 60]]}},
    them: [DEN_SANG, chu('♪', 0.4, 3.6, 760, 360, 70, -6), chu('♪', 1.2, 3.8, 1080, 300, 60, 6)]}),
  canVat({neo: 'Gương mặt nó đổi nhanh hơn', ten: 'mặt nó đổi nhanh hơn; mỗi lần đổi lại thấy khoảnh khắc trống', nen: 'phong-ngu', phong: [1.06, 1.16],
    vat: [{loai: 'node', node: <MatBao kieu="doi" />}]}),
  canVat({neo: 'Chị, tôi nói', ten: 'chị; chi, chi, chi', nen: 'phong-ngu', phong: [1.1, 1.2],
    vat: [{loai: 'node', node: <MatBao goi />}], them: [chu('CHI.', 0.8, 1.8, 1440, 260, 80, 3), chu('CHI.', 1.3, 2.4, 1500, 420, 80, -3)]}),
  canMat({neo: 'Tôi suýt khóc', ten: 'suýt khóc, cắn môi lại', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: 'khoc', nhin: 0.4, nhinY: 0.7, vet: 1}}, them: [DEN_SANG]}),
  canVat({neo: 'Đến trưa, nó nói rõ hơn', ten: 'đến trưa nó nói rõ hơn: chị', nen: 'phong-ngu', phong: [1.12, 1.24],
    vat: [{loai: 'node', node: <MatBao goi cuoi={3.0} />}], them: [chu('CHỊ.', 4.0, 5.0, 1440, 300, 100, 3)]}),
];
export const Canh35: React.FC = () => <CanhNhip dan={DAN35} nhip={NHIP35} />;

// ======================================================================== cảnh 36: mẹ nghe thấy, cái tát, con biết hết rồi
// @@canh 36
export const NHIP36: Nhip[] = [
  dungNoi({neo: 'Nha!', ten: 'NHA! như cái tát; mẹ đứng ở cửa, tay vịn khung', tam: [NHA, ME], phong: [1.05, 1.1], cang: true,
    doi: {me: {an: false}}, nguoi: {me: {nhin: -1, bieu: 'gian'}, nha: {nhin: 1, bieu: 'so'}},
    them: [chu('NHA!', 0.0, 1.2, 1500, 220, 110, 4)]}),
  canMat({neo: 'Bà đã nghe', ten: 'bà đã nghe hết; mày đang dạy nó cái gì?', ai: ME, phong: [2.1, 2.3], cang: true,
    nguoi: {me: {bieu: 'gian', nhin: -0.6, noi: ['Mày đang dạy nó cái gì']}}}),
  dungNoi({neo: 'Tôi chưa kịp đáp, bà đã lao đến', ten: 'lao đến giằng đứa bé, tát tôi một cái', tam: [NHA, ME], phong: [1.15, 1.2], cang: true,
    doi: {nha: {tu: 'dung', y: Y}}, nguoi: {me: {nhin: -1, bieu: 'gian', di: {x: 1240, tu: 0.2, den: 1.0}, tayP: [[1.6, 30], [2.2, 150], [2.5, 60]]}, nha: {nhin: 1, bieu: 'so'}},
    them: [chu('BỐP!', 2.2, 3.4, 1080, 260, 110, -5)]}),
  canVat({neo: 'Má tôi bỏng rát, ù cả tai', ten: 'má bỏng rát, ù tai', nen: 'phong-ngu', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <MaDo />}]}),
  dungNoi({neo: 'Bà ôm đứa bé vào lòng', ten: 'mày muốn nó gọi mày là chị? nó phải gọi tao là mẹ!', tam: {mat: ME}, phong: [1.6, 1.7],
    doi: {nha: {cam: {T: null}}, me: {x: 1240, cam: {T: <BeLon />}}},
    nguoi: {me: {nhin: 0.4, nhinY: 0.6, bieu: 'gian', tayT: 70, tayP: 70, noi: ['Mày muốn nó gọi mày là chị', 'Nó là con trai tao', 'Nó phải gọi tao là mẹ', 'Mẹ', 'Con ơi, gọi mẹ đi']}},
    them: [chu('GỌI MẸ ĐI!', 5.0, 7.6, 960, 180, 70, -3)]}),
  dungNoi({neo: 'Tôi lùi vào góc tường', ten: 'lùi vào góc; tôi có thể dừng, nói dạ', tam: [NHA], phong: [1.3, 1.36],
    doi: {nha: {x: 700}}, nguoi: {nha: {nhin: 1, bieu: 'buon'}}}),
  canMat({neo: 'Nhưng đêm nay là đêm rằm', ten: 'đêm nay là đêm rằm; mẹ dạy trước thì mọi thứ mất', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: [[0, 'buon'], [2.4, 'dutKhoat']], nhin: 0.5, vet: 1}}}),
  canMat({neo: 'Tôi bỏ nụ cười xuống', ten: 'mẹ tên là Quế, đúng không? năm mười tuổi bà dì lấy mặt; con biết hết rồi', ai: NHA, phong: [2.25, 2.4], cang: true,
    nguoi: {nha: {bieu: 'dutKhoat', nhin: 0.6, vet: 1, noi: ['Mẹ, tôi nói', 'Mẹ tên là Quế', 'Năm mẹ mười tuổi', 'Con biết hết rồi']}}, them: [chu('QUẾ.', 1.8, 3.2, 960, 180, 100, -3)]}),
  dungNoi({neo: 'Căn buồng im phăng phắc', ten: 'im phăng phắc, tiếng muỗi; tay mẹ siết chăn: mày nói gì?', tam: [NHA, ME], phong: [1.15, 1.2],
    doi: {nha: {x: 760}}, nguoi: {me: {nhin: -1, bieu: 'so', run: true, noi: ['Mày nói gì']}, nha: {nhin: 1, bieu: 'dutKhoat'}}, them: [chu('vo ve...', 0.4, 2.0, 960, 300, 44, 3)]}),
  dungNoi({neo: 'Mẹ không xấu, tôi nói', ten: 'mẹ không xấu, chỉ bị thiếu; Bảo không phải con mẹ, là nước hồ', tam: [NHA, ME], phong: [1.25, 1.3],
    nguoi: {nha: {nhin: 1, bieu: 'khoc', noi: ['Mẹ không xấu', 'Mẹ chỉ bị thiếu', 'Họ dạy mẹ tin', 'Bảo không phải con mẹ', 'Mẹ chưa bao giờ có con trai', 'Cái mẹ đang bế là nước hồ']}, me: {nhin: -1, bieu: 'so'}}}),
];
export const Canh36: React.FC = () => <CanhNhip dan={DAN35} nhip={NHIP36} />;

// ======================================================================== cảnh 37: tát lần hai, ba; mặt Bảo thành mặt Quế; "Chị"; cửa mở
// @@canh 37
export const NHIP37: Nhip[] = [
  dungNoi({neo: 'Mẹ tát tôi lần nữa', ten: 'tát lần nữa, rồi lần thứ ba; tôi để mặc', tam: [NHA, ME], phong: [1.2, 1.26], cang: true,
    doi: {me: {x: 1060}}, nguoi: {me: {nhin: -1, bieu: 'gian', tayP: [[0.1, 30], [0.4, 150], [0.7, 40], [1.0, 150], [1.3, 40]]}, nha: {nhin: 1, bieu: 'ngui'}},
    them: [chu('BỐP!', 0.4, 1.0, 900, 260, 90, -5), chu('BỐP!', 1.0, 1.8, 980, 380, 90, 5)]}),
  dungNoi({neo: 'Tôi nói tiếp, vừa nói vừa nếm', ten: 'nói tiếp với vị tanh: mẹ nhìn mặt nó đi', tam: {mat: NHA}, phong: [1.7, 1.8],
    nguoi: {nha: {nhin: 1, bieu: 'dutKhoat', vet: 1, noi: ['Tôi nói tiếp', 'Mẹ nhìn mặt nó đi', 'Mẹ nhìn kỹ đi']}}}),
  dungNoi({neo: 'Bà không muốn nhìn', ten: 'bà không muốn nhìn nhưng không chịu được lời thách; cúi xuống', tam: {mat: ME}, phong: [1.6, 1.7],
    nguoi: {me: {nhin: 1, nhinY: [[0, 0], [2.2, 0.8]], bieu: 'lo', tayT: 70, tayP: 70}}}),
  canVat({neo: 'Gương mặt trong lòng bà vừa đổi', ten: 'mặt đổi rất chậm: mũi em Ba mờ, cằm em Tư tan', nen: 'phong-ngu', phong: [1.04, 1.12],
    vat: [{loai: 'node', node: <MatBao kieu="doi" />}]}),
  canVat({neo: 'Trước mắt cả hai chúng tôi', ten: 'thành một cô bé mười tuổi, tóc hai búi, mặt hiền hơi thiếu: mặt Quế', nen: 'phong-ngu', phong: [1.0, 1.1], cang: true,
    vat: [{loai: 'node', node: <MatBao kieu="que" />}], them: [chu('QUẾ, 10 TUỔI', 3.8, 8.0, 960, 140, 60, -2)]}),
  canMat({neo: 'Mẹ há miệng', ten: 'há miệng không ra tiếng: đó... là mặt tao', ai: ME, phong: [2.2, 2.35], cang: true,
    nguoi: {me: {bieu: 'haHoc', nhin: 0.3, nhinY: 0.7, run: true, noi: ['Đó, bà nói']}}}),
  canMat({neo: 'Bà không buông Bảo', ten: 'không buông, nhưng run; khóe mắt chảy nước trong như nước hồ', ai: ME, phong: [2.1, 2.2],
    nguoi: {me: {bieu: 'khoc', nhin: 0.3, nhinY: 0.7, run: true}}}),
  canVat({neo: 'Bảo mở mắt', ten: 'Bảo mở mắt: mắt em Út nhìn tôi; nó há miệng', nen: 'phong-ngu', phong: [1.2, 1.4], cang: true,
    vat: [{loai: 'node', node: <MatBao kieu="ut" goi />}]}),
  canVat({neo: 'Chị, nó nói', ten: 'chị, nó nói', nen: 'phong-ngu', phong: [1.4, 1.5], cang: true,
    vat: [{loai: 'node', node: <MatBao kieu="ut" cuoi={0.3} />}], them: [chu('CHỊ.', 0.0, 0.8, 1440, 300, 120, 3)]}),
  dungNoi({neo: 'Đúng lúc ấy, cánh cửa buồng mở toang', ten: 'cửa buồng mở toang: bà dì Lục', tam: [1700, 640], phong: [1.2, 1.3], cang: true,
    doi: {luc: {an: false}}, an: [NHA, ME], them: [chu('RẦM.', 0.4, 1.6, 1400, 220, 100, -4)], chuyen: {ra: 'den', dai: 0.6}}),
];
export const Canh37: React.FC = () => <CanhNhip dan={{...DAN35, nguoi: {...DAN35.nguoi, luc: {vai: 'ld002-di-luc', x: 1680, h: -1, an: true}}}} nhip={NHIP37} />;
