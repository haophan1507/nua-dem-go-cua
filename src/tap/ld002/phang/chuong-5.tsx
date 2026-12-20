// Chương 5 ld002 (Người mượn nhiều mặt nhất), 2026-12-14: cảnh 18–22 theo bang-canh.md 5.1–5.5.
import React from 'react';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {DOAN} from '../../../hoat-hinh/phang/vai';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {V} from './do-ld002';
import {MatBao} from './do-ld002-b';
import {chu, DEN_DAU, LUAT, NGOI, Y} from './chung';

const NHA = 'nha', BACH = 'bach';
const DEN = DEN_DAU(1180, 700);

// Cận khe trắng sau vành tai trái bà Bạch, như đường dán
const KheTai: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={1920} height={1080} fill="#2a241e" />
    <ellipse cx={760} cy={540} rx={520} ry={600} fill="#c98f62" stroke={V} strokeWidth={8} />
    <path d="M 300 200 Q 700 0 1180 120 L 1240 320 Q 760 220 360 330 Z" fill="#e6e2da" stroke={V} strokeWidth={8} />
    <path d="M 1180 380 Q 1330 400 1330 560 Q 1330 720 1180 760 Q 1220 560 1180 380 Z" fill="#c98f62" stroke={V} strokeWidth={8} />
    <path d="M 1215 470 Q 1270 520 1240 640" stroke="#9d6a46" strokeWidth={8} fill="none" />
    <path d="M 1350 420 Q 1385 560 1350 740" stroke="#eee8df" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M 1350 420 Q 1385 560 1350 740" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
  </svg>
);
// Ký ức: bà Bạch trẻ chạy bằng đò
const BachTre: React.FC = () => (
  <NguoiPhang x={960} y={Y} s={1.3} vai={{...DOAN['ld002-co-toc-tet'], ten: 'Bạch trẻ'}} seed="bach-tre" quay={0.6} nhin={1} bieu={[[0, 'so']]} tayP={60} cam={{P: 'maiCheo'}} />
);
// Ký ức: bà dì Lục qua nhiều đời, hàng cô gái mặt trơn
const CacDot: React.FC = () => (
  <>
    {[460, 760, 1060, 1360].map((x, k) => (
      <NguoiPhang key={x} x={x} y={Y} s={1.15} vai="ld002-nguoi-ho" seed={`dot-${k}`} tron={1} quay={0} nhin={0} />
    ))}
    <NguoiPhang x={1700} y={Y} s={1.2} vai="ld002-di-luc" seed="luc-doi" quay={-0.6} nhin={-1} bieu={[[0, 'cuoiGuong']]} />
  </>
);
const XacHeo: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect x={500} y={720} width={920} height={60} fill="#5a3b28" stroke={V} strokeWidth={6} />
    <path d="M 560 720 Q 700 640 900 680 Q 1100 650 1360 720 Z" fill="#000" opacity={0.55} />
    <ellipse cx={600} cy={690} rx={60} ry={40} fill="#000" opacity={0.55} />
  </svg>
);
// Ký ức: Quế mười tuổi soi gương rồi đập xuống bàn
const QueSoi: React.FC<{dap?: boolean}> = ({dap}) => (
  <NguoiPhang x={900} y={Y} s={1.4} vai="ld002-que-be" seed="que-soi" quay={0.5} nhin={1} nhinY={0.3} bieu={[[0, dap ? 'khoc' : 'buon']]} tayP={dap ? [[0, 90], [12, 20]] : 90} cam={{P: 'guongCamTay'}} />
);
const QueTam: React.FC = () => (
  <>
    <NguoiPhang x={760} y={Y} s={1.4} vai="ld002-que-be" seed="que-that" tron={1} quay={0.3} nhin={0.5} />
    <NguoiPhang x={1160} y={Y} s={1.3} vai="ld002-di-luc" seed="luc-dap" quay={-0.5} nhin={-1} tayT={70} bieu={[[0, 'cuoiGuong']]} />
  </>
);

// ======================================================================== cảnh 18: lẻn ra đò bà Bạch, hỏi hai lần
const DAN18: DanCanh = {
  nen: 'tren-do', gio: 'chieu', y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 640, h: 1},
    bach: {vai: 'ld002-ba-bach', x: 1180, tu: 'ngoi', y: NGOI, h: -1},
  },
};

// @@canh 18
export const NHIP18: Nhip[] = [
  dungNoi({neo: 'Tôi đi tìm bà Bạch', ten: 'xế trưa, lẻn cửa sau men bờ đê đi tìm bà Bạch', nen: 'duong-lang', gio: 'chieu', an: [BACH], tam: [NHA], phong: [1.15, 1.2],
    doi: {nha: {x: 300}}, nguoi: {nha: {nhin: 1, bieu: 'lo', di: {x: 1300, tu: 0.3}}}, chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Không còn ai để tin', ten: 'không còn ai để tin, chỉ còn người đã đưa gương', nen: 'duong-lang', gio: 'chieu', an: [BACH], tam: {mat: NHA}, phong: [1.8, 1.9],
    doi: {nha: {x: 1300}}, nguoi: {nha: {nhin: 0.5, bieu: 'buon'}}}),
  dungNoi({neo: 'Đò bà Bạch đậu ở bến', ten: 'trong khoang đò đèn dầu leo lét, bà vá lưới', tam: [BACH], phong: [1.2, 1.26],
    doi: {nha: {x: 640}}, an: [NHA], nguoi: {bach: {nhin: 0, nhinY: 0.8, tayP: [[0, 40], [0.5, 60], [1.0, 40], [1.5, 60], [2.0, 40], [2.5, 60]]}},
    them: [DEN, {loai: 'mui', tu: 0.3, x0: 1100, y0: 700, x1: 1000, y1: 260, mau: 'rgba(160,150,120,0.7)', day: 8, so: 3}]}),
  dungNoi({neo: 'Cuối cùng cũng đến, bà nói', ten: 'cuối cùng cũng đến; ngồi đi con', tam: [NHA, BACH], phong: [1.1, 1.16],
    nguoi: {bach: {nhin: -1, noi: ['Cuối cùng cũng đến', 'Ngồi đi, con']}, nha: {nhin: 1}}, them: [DEN]}),
  dungNoi({neo: 'Tôi ngồi, hai tay ôm đầu gối', ten: 'ngồi ôm gối, nghĩ sẵn chuỗi câu; bà đứng về phía nào?', tam: [NHA, BACH], phong: [1.2, 1.26],
    doi: {nha: {tu: 'boGoi', x: 760}}, nguoi: {nha: {nhin: 1, bieu: 'dutKhoat', noi: ['Bà đứng về phía nào']}, bach: {nhin: -1}}, them: [DEN]}),
  canMat({neo: 'Bà dừng kim, ngước lên', ten: 'mắt đục nhưng không mờ', ai: BACH, phong: [2.1, 2.2],
    nguoi: {bach: {nhin: -0.7, bieu: 'thuong'}}}),
  canMat({neo: 'Chèo đò thì chở cả hai bên', ten: 'chèo đò thì chở cả hai bên, ai trả tiền thì chở', ai: BACH, phong: [2.2, 2.3],
    nguoi: {bach: {nhin: -0.7, bieu: 'thuong', noi: ['Chèo đò thì chở cả hai bên', 'Ai trả tiền thì chở']}}}),
  dungNoi({neo: 'Câu trả lời ấy làm lưng tôi', ten: 'lưng lạnh toát; đứng dậy định đi', tam: [NHA, BACH], phong: [1.15, 1.2],
    doi: {nha: {tu: 'dung', x: 640}}, nguoi: {nha: {nhin: -1, bieu: 'so'}, bach: {nhin: -1}}, them: [DEN]}),
  dungNoi({neo: 'Ngồi xuống, bà nói', ten: 'ngồi xuống, con chưa nghe hết; tôi không ngồi', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {bach: {nhin: -1, noi: ['Ngồi xuống, bà nói', 'Con chưa nghe hết']}, nha: {nhin: 1, bieu: 'dutKhoat'}}, them: [DEN]}),
  canMat({neo: 'Tôi hỏi lại cùng một câu', ten: 'bà đứng về phía nào, bà Bạch?', ai: NHA, phong: [2.1, 2.25], cang: true,
    nguoi: {nha: {bieu: 'dutKhoat', nhin: 0.7, noi: ['Bà đứng về phía nào, bà Bạch']}}}),
  dungNoi({neo: 'Hôm ở bến, bà đứng im', ten: 'hôm ở bến bà đứng im; giờ em tôi mất mặt cả bốn', tam: [NHA, BACH], phong: [1.25, 1.32],
    nguoi: {nha: {nhin: 1, bieu: 'khoc', noi: ['Hôm ở bến', 'Giờ em tôi mất mặt', 'Bà có chèo đò']}, bach: {nhin: -1, bieu: 'buon'}}, them: [DEN]}),
];
export const Canh18: React.FC = () => <CanhNhip dan={DAN18} nhip={NHIP18} />;

// ======================================================================== cảnh 19: khe trắng sau tai, sáu mươi năm
const DAN19: DanCanh = {...DAN18, nguoi: {
  nha: {vai: 'ld002-nha', x: 640, h: 1},
  bach: {vai: 'ld002-ba-bach', x: 1180, tu: 'ngoi', y: NGOI, h: -1},
}};

// @@canh 19
export const NHIP19: Nhip[] = [
  canMat({neo: 'Bà nhìn tôi rất lâu', ten: 'bà nhìn tôi rất lâu, rồi vén tóc mai', ai: BACH, phong: [2.0, 2.1],
    nguoi: {bach: {nhin: -0.6, bieu: 'buon', tayT: [[1.6, 10], [3.6, 150]]}}}),
  canVat({neo: 'Phía sau vành tai trái', ten: 'sau vành tai trái một khe trắng nhẵn như đường dán', nen: 'tren-do', phong: [1.0, 1.12], tam: [1100, 560],
    vat: [{loai: 'node', node: <KheTai />}], them: [chu('không phải sẹo', 4.0, 5.6, 600, 900, 54, -3)]}),
  hoiUc({kieu: 'khung', neo: 'Sáu mươi năm trước, bà nói', ten: 'sáu mươi năm trước bà dì Lục gỡ mặt bà, chưa gỡ hết thì chạy bằng đò', nenKy: 'ho-sen', canh: <BachTre />, tam: [960, 600], phong: [1.0, 1.1],
    them: [chu('60 NĂM TRƯỚC', 0.3, 3.0, 960, 200, 70, -3)]}),
  dungNoi({neo: 'Hôm ở bến, bà mà cản', ten: 'bà mà cản thì bà ta biết con không ngốc', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {bach: {nhin: -1, noi: ['Hôm ở bến, bà mà cản', 'Đứa không ngốc']}, nha: {nhin: 1, bieu: 'so'}}, them: [DEN]}),
  dungNoi({neo: 'Tôi ngồi xuống', ten: 'ngồi xuống, hỏi lần thứ ba: sao bà còn ở lại làng?', tam: [NHA, BACH], phong: [1.25, 1.3],
    doi: {nha: {tu: 'boGoi', x: 760}}, nguoi: {nha: {nhin: 1, bieu: 'nghiNgo', noi: ['Sao bà còn ở lại làng này']}, bach: {nhin: -1}}, them: [DEN]}),
  canMat({neo: 'Vì mấy đứa sau cũng chạy được', ten: 'mấy đứa sau cũng chạy được; sáu mươi năm chưa đứa nào; cho tới con', ai: BACH, phong: [2.2, 2.35],
    nguoi: {bach: {nhin: -0.6, bieu: 'buon', noi: ['Vì mấy đứa sau', 'Nhưng suốt sáu mươi năm', 'Cho tới con']}}, them: [chu('CHO TỚI CON.', 5.8, 7.2, 960, 190, 70, -2)]}),
  dungNoi({neo: 'Tôi thở ra', ten: 'tôi thở ra; cuối cùng tôi tin bà; bà kể', tam: [NHA, BACH], phong: [1.1, 1.14],
    nguoi: {nha: {nhin: 1, bieu: 'thuong'}, bach: {nhin: -1, bieu: 'thuong'}}, them: [DEN]}),
];
export const Canh19: React.FC = () => <CanhNhip dan={DAN19} nhip={NHIP19} />;

// ======================================================================== cảnh 20: lời bà Bạch về các đợt (hồi ức)
const DAN20 = DAN19;

// @@canh 20
export const NHIP20: Nhip[] = [
  canMat({neo: 'Giọng bà thấp, đều', ten: 'giọng thấp đều như kể chuyện đã kể nhiều lần', ai: BACH, phong: [2.0, 2.1],
    nguoi: {bach: {nhin: -0.3, nhinY: 0.6, bieu: 'thuong', noi: ['Giọng bà thấp, đều']}}}),
  hoiUc({kieu: 'khung', neo: 'Làng Thủy Khê có một thứ', ten: 'mỗi đời một người đàn bà sống lâu hơn tuổi', nenKy: 'ho-sen', canh: <NguoiPhang x={960} y={Y} s={1.4} vai="ld002-di-luc" seed="luc-doi-1" quay={0} nhin={0} bieu={[[0, 'cuoiGuong']]} />, tam: [960, 560], phong: [1.0, 1.12]}),
  dungNoi({neo: 'Sống lâu bằng cách nào', ten: 'sống lâu bằng cách nào? bằng mặt người khác', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {bach: {nhin: -1, noi: ['Sống lâu bằng cách nào']}, nha: {nhin: 1, bieu: 'so', noi: ['Bằng mặt của người khác']}}, them: [DEN]}),
  hoiUc({kieu: 'khung', neo: 'Bằng mặt của những đứa con gái', ten: 'mặt con gái trong dòng, mỗi mười mấy năm một đợt ba bốn đứa', nenKy: 'ho-sen', canh: <CacDot />, tam: [1060, 600], phong: [1.0, 1.08],
    them: [chu('MỘT ĐỢT: 3–4 ĐỨA', 3.6, 7.0, 960, 200, 60, -2)]}),
  hoiUc({kieu: 'khung', neo: 'Mượn xong, bà ta trẻ ra', ten: 'mượn xong bà trẻ ra, các cô mặt trơn; không ai nhắc thì cái xác héo', nenKy: 'phong-ngu', canh: <XacHeo />, tam: [960, 640], phong: [1.0, 1.1]}),
  dungNoi({neo: 'Người làng bảo nó ốm', ten: 'người làng bảo nó ốm, đuối nước, rồi quên', nen: 'ho-sen', gio: 'chieu', an: [NHA, BACH], tam: [960, 560], phong: [1.0, 1.06],
    them: [chu('ỐM · ĐUỐI NƯỚC · QUÊN', 0.3, 2.3, 960, 220, 56, -2)]}),
  canMat({neo: 'Tôi cảm thấy lòng bàn tay', ten: 'lòng bàn tay ướt lạnh', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: 'so', nhin: 0.6}}}),
];
export const Canh20: React.FC = () => <CanhNhip dan={DAN20} nhip={NHIP20} />;

// ======================================================================== cảnh 21: mẹ con là một trong những đứa của đợt trước
// @@canh 21
export const NHIP21: Nhip[] = [
  canMat({neo: 'Mẹ con, bà Bạch nói rất chậm', ten: 'mẹ con là một trong những đứa của đợt trước', ai: BACH, phong: [2.2, 2.35], cang: true,
    nguoi: {bach: {nhin: -0.6, bieu: 'buon', noi: ['Mẹ con, bà Bạch nói rất chậm']}}, them: [chu('MẸ CON.', 1.6, 3.4, 960, 190, 80, -3)]}),
  canMat({neo: 'Câu nói rơi xuống đò', ten: 'câu nói rơi như hòn đá; mẹ tôi?', ai: NHA, phong: [2.1, 2.25],
    nguoi: {nha: {bieu: 'so', nhin: 0.6, noi: ['Mẹ tôi']}}}),
  canMat({neo: 'Người đàn bà tôi đã hận', ten: 'người đàn bà tôi đã hận từ khi biết nhìn', ai: NHA, phong: [2.2, 2.3],
    nguoi: {nha: {bieu: [[0, 'so'], [2.4, 'buon']], nhin: 0.4}}}),
  dungNoi({neo: 'Mẹ con bị lấy mặt từ bao giờ', ten: 'từ bao giờ? năm ấy mẹ con mới mười tuổi', tam: [NHA, BACH], phong: [1.25, 1.3],
    nguoi: {nha: {nhin: 1, bieu: 'lo', noi: ['Mẹ con bị lấy mặt từ bao giờ']}, bach: {nhin: -1, noi: ['Năm ấy mẹ con mới mười tuổi']}}, them: [DEN]}),
  hoiUc({kieu: 'khung', neo: 'Bà dì Lục lấy mặt của mẹ con', ten: 'bà dì lấy mặt, đắp cho mẹ một cái mặt tạm để lớn lên đẻ đợt sau', nenKy: 'san-nha-que', canh: <QueTam />, tam: [960, 600], phong: [1.0, 1.08],
    them: [chu('QUẾ, 10 TUỔI', 0.3, 2.8, 760, 220, 60, -3)]}),
  hoiUc({kieu: 'khung', neo: 'Cái mặt tạm ấy không xấu', ten: 'mặt tạm không xấu, chỉ thiếu; mẹ lớn lên tưởng mình xấu', nenKy: 'san-nha-que', canh: <QueSoi />, tam: [960, 600], phong: [1.04, 1.12]}),
  hoiUc({kieu: 'khung', neo: 'Mẹ con lớn lên tưởng mình xấu', ten: 'tưởng con trai sẽ cho một gương mặt; bà dì chỉ cần gieo cái tin ấy', nenKy: 'san-nha-que', canh: <QueSoi dap />, tam: [960, 600], phong: [1.08, 1.14]}),
  hoiUc({kieu: 'bong', neo: 'Tôi nhớ lại cái nhìn mẹ dành', ten: 'nhớ mẹ soi gương rất lâu, mẹ chưa bao giờ ôm tôi', quanh: NHA, dx: -380, dy: -200, r: 180, tam: [NHA, BACH], phong: [1.15, 1.2],
    noi: <NguoiPhang x={960} y={1000} s={1.5} vai="ld002-me" seed="me-soi" quay={0.5} nhin={1} bieu={[[0, 'buon']]} tayP={90} cam={{P: 'guongCamTay'}} />, tuBong: 0.3,
    nguoi: {nha: {nhin: 1, bieu: 'buon'}, bach: {nhin: -1}}, them: [DEN]}),
  canMat({neo: 'Tôi thấy hai thứ cùng lúc', ten: 'vừa hận vừa thương trong cùng một cổ họng', ai: NHA, phong: [2.2, 2.3],
    nguoi: {nha: {bieu: [[0, 'dutKhoat'], [3.0, 'khoc']], nhin: 0.4}}}),
  dungNoi({neo: 'Mẹ con vẫn là người đồng ý', ten: 'mẹ vẫn là người đồng ý; đúng, con không cần tha', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {nha: {nhin: 1, bieu: 'dutKhoat', noi: ['Mẹ con vẫn là người đồng ý', 'Mẹ vẫn là người để']}, bach: {nhin: -1, noi: ['Đúng vậy, bà Bạch nói', 'Con không cần tha']}}, them: [DEN]}),
  canMat({neo: 'Nhưng con nên biết bà vừa là kẻ làm', ten: 'bà vừa là kẻ làm, vừa là đứa bị làm; muốn nhận lại thì phải tự biết mình từng có', ai: BACH, phong: [2.1, 2.25],
    nguoi: {bach: {nhin: -0.6, bieu: 'buon', noi: ['Nhưng con nên biết', 'Biết như thế', 'Mặt bị lấy lâu quá', 'Muốn nhận lại']}}}),
  canMat({neo: 'Phải nhiều năm sau, tôi mới hiểu', ten: 'nhiều năm sau mới hiểu hết', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'buon', nhin: 0.5}}}),
];
export const Canh21: React.FC = () => <CanhNhip dan={DAN19} nhip={NHIP21} />;

// ======================================================================== cảnh 22: luật nguyên văn, thằng bé trong nôi
// @@canh 22
export const NHIP22: Nhip[] = [
  dungNoi({neo: 'Bà lại cầm kim', ten: 'mũi kim xuyên mắt lưới, một lần, hai lần', tam: [BACH], phong: [1.3, 1.36], an: [NHA],
    nguoi: {bach: {nhin: 0, nhinY: 0.8, tayP: [[0, 40], [0.6, 60], [1.2, 40], [1.8, 60]]}}, them: [DEN]}),
  canMat({neo: 'Con tưởng vì sao bà Lục để dành con', ten: 'vì con có cái bà ta không có: mặt nguyên', ai: BACH, phong: [2.1, 2.2],
    nguoi: {bach: {nhin: -0.6, bieu: 'thuong', noi: ['Con tưởng vì sao', 'Con có đúng cái', 'Con chưa bị ai gỡ', 'Mặt con còn là mặt nguyên']}}}),
  dungNoi({neo: 'Mà luật nói rằng', ten: 'tôi đọc chậm câu luật', tam: [NHA, BACH], phong: [1.25, 1.3], cang: true,
    nguoi: {nha: {nhin: 1, bieu: 'dutKhoat', noi: ['Mà luật nói rằng']}, bach: {nhin: -1}},
    them: [DEN, LUAT(['Mặt mượn của ai,', 'trả cho người ấy', 'trước khi đứa trẻ biết gọi mẹ.'], undefined, 0.6, 1.1)]}),
  canMat({neo: 'Bà Bạch dừng kim', ten: 'nghe được nguyên văn rồi à? ai dạy con?', ai: BACH, phong: [2.1, 2.25],
    nguoi: {bach: {nhin: -0.6, bieu: 'so', noi: ['Con nghe được nguyên văn', 'Ai dạy con']}}}),
  dungNoi({neo: 'Con nghe lén, tôi đáp', ten: 'con nghe lén; bà bật cười khô', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {nha: {nhin: 1, bieu: 'cuoiGuong', noi: ['Con nghe lén']}, bach: {nhin: -1, bieu: [[0, 'thuong'], [1.2, 'cuoiToe']]}}, them: [DEN]}),
  canMat({neo: 'Tốt, bà nói', ten: 'nhớ cho chuẩn; luật ấy sẽ cứu con hoặc lấy mạng con', ai: BACH, phong: [2.2, 2.35], cang: true,
    nguoi: {bach: {nhin: -0.6, bieu: 'thuong', noi: ['Tốt, bà nói', 'Con nhớ cho thật chuẩn', 'Cái luật ấy']}}}),
  dungNoi({neo: 'Có cách nào trả mặt', ten: 'có cách nào trả mặt cho các em không? bà không đáp', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {nha: {nhin: 1, bieu: 'lo', noi: ['Có cách nào trả mặt']}, bach: {nhin: 0.4, nhinY: 0.3, bieu: 'buon'}}, them: [DEN]}),
  dungNoi({neo: 'Bà nhìn ra khỏi đò', ten: 'bà nhìn ra mặt hồ chỗ sen rậm nhất', tam: [1500, 600], phong: [1.0, 1.06], an: [NHA],
    nguoi: {bach: {nhin: 1}}, them: [DEN]}),
  dungNoi({neo: 'Bà chỉ hỏi một câu khác', ten: 'thằng bé trong nôi con bế chưa? chưa, chỉ trông', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {bach: {nhin: -1, noi: ['Bà chỉ hỏi một câu khác', 'Thằng bé trong nôi']}, nha: {nhin: 1, noi: ['Chưa, tôi nói', 'Chỉ trông']}}, them: [DEN]}),
  canMat({neo: 'Nó nhìn con thế nào', ten: 'nó nhìn con thế nào?', ai: BACH, phong: [2.2, 2.3],
    nguoi: {bach: {nhin: -0.6, bieu: 'lo', noi: ['Nó nhìn con thế nào']}}}),
  canVat({neo: 'Tôi nhớ đôi mắt nâu sẫm', ten: 'mắt nâu sẫm, nốt ruồi, nụ cười em Út; như đã biết con từ lâu', nen: 'phong-ngu', phong: [1.2, 1.3], tam: [960, 540],
    vat: [{loai: 'node', node: <MatBao kieu="ut" cuoi={2.0} />}]}),
  dungNoi({neo: 'Bà Bạch đặt kim xuống', ten: 'đặt kim xuống; đèn dầu lắc; gió lùa mái lá sen', tam: [NHA, BACH], phong: [1.1, 1.16], cang: true,
    nguoi: {bach: {nhin: -1, bieu: 'so'}, nha: {nhin: 1}}, them: [DEN_DAU(1180 + 0, 700), {loai: 'mui', tu: 1.6, x0: 1700, y0: 600, x1: 400, y1: 500, mau: 'rgba(120,160,120,0.6)', day: 9, so: 2}]}),
  canMat({neo: 'Con gái, bà nói, nhìn tôi', ten: 'thứ nằm trong nôi không phải con của mẹ con', ai: BACH, phong: [2.3, 2.5], cang: true,
    nguoi: {bach: {nhin: -0.8, bieu: 'so', noi: ['Con gái, bà nói', 'Thứ nằm trong nôi']}}, them: [chu('KHÔNG PHẢI CON CỦA MẸ CON.', 4.2, 6.0, 960, 190, 54, -2)], chuyen: {ra: 'den', dai: 1.0}}),
];
export const Canh22: React.FC = () => <CanhNhip dan={DAN19} nhip={NHIP22} />;
