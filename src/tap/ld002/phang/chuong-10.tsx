// Chương 10 ld002 (Mùa sen sau), 2026-12-14: cảnh 44–49 theo bang-canh.md 10.1–10.6; cảnh 49 là góc bình (edit-yeu-cau.md "Đoạn kết: góc bình").
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi} from '../../../hoat-hinh/phang/khuon';
import {BanAn, BocVai, EmBe} from './do-ld002';
import {ChiaDoi, ManhGuong, MatGuong, SenNamBong, domBay} from './do-ld002-b';
import {chu, DEN_SANG, NGOI, Y} from './chung';

const NHA = 'nha', HAI = 'hai', BA = 'ba', TU = 'tu', ME = 'me', CHA = 'cha', BACH = 'bach';
const W = 1920, H = 1080;
const BAN_X = [-600, -300, 0, 300, 600];
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Mảnh gương soi cho mẹ: các nét hiện dần (tu..den giây trong nhịp); ngoài gương mặt mẹ vẫn trơn
const GuongMe: React.FC<{tu?: number; den?: number}> = ({tu = 0, den = 0}) => {
  const f = useCurrentFrame();
  const mo = den > tu ? interpolate(f, [tu * 30, den * 30], [0, 1], clamp) : 1;
  return <ManhGuong mat={<MatGuong vai="ld002-me" cx={965} cy={785} r={190} s={1.8} dy={360} mo={mo} chop={false} seed="me-guong" />} />;
};
// Mặt hồ mùa sen: cụm năm bông và bông lẻ; mẹ đứng bờ
const MuaSen: React.FC = () => (
  <>
    <SenNamBong />
    <NguoiPhang x={260} y={Y + 40} s={1.2} vai="ld002-me" seed="me-sen" tron={1} quay={0.6} nhin={1} />
  </>
);
// Khung góc bình: nền tối ấm, viền khung, cụm sen nhỏ, mảnh gương; người xem nhận ra truyện đã hết
const GocBinh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#1c1714" />
        <rect x={60} y={60} width={W - 120} height={H - 120} fill="none" stroke="#c9a46a" strokeWidth={4} opacity={0.6} />
        <circle cx={1360} cy={540} r={300} fill="#2a2320" stroke="#c9a46a" strokeWidth={3} opacity={0.8} />
        <g transform={`translate(1360 ${640 + 6 * Math.sin(f / 40)}) scale(1.4)`}>
          <path d="M 0 0 Q -60 -40 -40 -110 Q -10 -70 0 -10 Z" fill="#f2a7b6" stroke="#1b1414" strokeWidth={4} />
          <path d="M 0 0 Q 60 -40 40 -110 Q 10 -70 0 -10 Z" fill="#f2a7b6" stroke="#1b1414" strokeWidth={4} />
          <path d="M 0 -6 Q -26 -80 0 -140 Q 26 -80 0 -6 Z" fill="#f7c1cc" stroke="#1b1414" strokeWidth={4} />
          <path d="M 0 0 L 0 120" stroke="#4f7a3c" strokeWidth={8} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 160, top: 380, fontFamily: 'Noto Serif, serif', fontWeight: 700, fontSize: 96, color: '#efe3c8'}}>Góc bình</div>
      <div style={{position: 'absolute', left: 164, top: 510, fontFamily: 'Noto Serif, serif', fontSize: 44, color: '#c9a46a'}}>Mượn mặt</div>
    </>
  );
};

// ======================================================================== cảnh 44: sáng ra, năm chị em ăn cháo
const DAN44: DanCanh = {
  nen: 'nha-que', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    ba: {vai: 'ld002-em-ba', x: 360, y: NGOI, tu: 'ngoi', h: 1},
    hai: {vai: 'ld002-em-hai', x: 660, y: NGOI, tu: 'ngoi', h: 1, cam: {T: <g transform="translate(10 -20)"><EmBe s={0.8} /></g>}},
    nha: {vai: 'ld002-nha', x: 960, y: NGOI, tu: 'ngoi', h: 1, vet: 1},
    tu: {vai: 'ld002-em-tu', x: 1260, y: NGOI, tu: 'ngoi', h: -1},
  },
  vat: {ban: {C: () => <BanAn cho={BAN_X} rong={1400} />, x: 960, y: Y + 90, truoc: true}},
};

// @@canh 44
export const NHIP44: Nhip[] = [
  dungNoi({neo: 'Gần sáng, tôi chạy về đến nhà', ten: 'gần sáng chạy về: bốn đứa em ngủ say, mặt nguyên', nen: 'phong-ngu', gio: 'ngay', tam: [960, 560], phong: [1.0, 1.06], an: [BA, HAI, NHA, TU], doi: {ban: {an: true}},
    them: [DEN_SANG], chuyen: {vao: 'den', dai: 1.0}}),
  dungNoi({neo: 'Sáng ra, năm chị em tôi ăn cháo', ten: 'năm chị em ăn cháo trên phản, như mọi buổi sáng', tam: [BA, HAI, NHA, TU], phong: [1.0, 1.05], doi: {ban: {an: false}},
    nguoi: {ba: {nhin: 1, bieu: 'thuong'}, hai: {nhin: 1, bieu: 'thuong', tayT: 70}, nha: {nhin: -1, bieu: 'thuong'}, tu: {nhin: -1, bieu: 'thuong'}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Em Út ngủ trong lòng em Hai', ten: 'em Út ngủ trong lòng em Hai, nhỏ xíu', tam: {mat: HAI}, phong: [1.6, 1.7],
    nguoi: {hai: {nhin: 0.4, nhinY: 0.7, bieu: 'thuong', tayT: 70}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Em Ba húp xì xụp', ten: 'em Ba húp xì xụp, bím tóc ngả; em Tư xin kẹo ba lần', tam: [BA, HAI, NHA, TU], phong: [1.08, 1.14],
    nguoi: {ba: {nhin: 1, nhinY: 0.6, bieu: 'thuong', tayP: [[0, 40], [0.5, 80], [1.0, 40], [1.5, 80]]}, tu: {nhin: -1, bieu: 'thuong', tayP: [[2.8, 30], [3.2, 90]], noi: ['Em Tư đã xin thêm kẹo']}},
    them: [DEN_SANG, chu('xì xụp...', 0.2, 2.6, 520, 360, 48, -4)]}),
  dungNoi({neo: 'Ánh nắng đầu ngày đổ xuống mặt hồ', ten: 'nắng đổ xuống hồ; không ai trong làng nhớ gì nhiều; không ai thấy bà dì', nen: 'ho-sen', gio: 'ngay', an: [BA, HAI, NHA, TU], tam: [960, 540], phong: [1.0, 1.08], doi: {ban: {an: true}},
    them: [DEN_SANG]}),
  dungNoi({neo: 'Ruộng sen vẫn còn đó', ten: 'ruộng sen vẫn đó; bên nội ghé qua, đứng ở hiên, rồi về', nen: 'nha-que', gio: 'ngay', an: [BA, HAI, NHA, TU], tam: [960, 600], phong: [1.0, 1.05], doi: {ban: {an: true}},
    them: [DEN_SANG]}),
  dungNoi({neo: 'Các em nhớ mơ hồ', ten: 'các em nhớ mơ hồ như giấc mơ; em Hai nhớ nhiều nhất; em Tư chỉ nhớ cái kẹo', tam: [BA, HAI, NHA, TU], phong: [1.05, 1.1], doi: {ban: {an: false}},
    nguoi: {hai: {nhin: 1, bieu: 'buon', noi: ['Em Hai nhớ nhiều nhất']}, ba: {nhin: 1, noi: ['Em Ba nhớ tiếng nước']}, tu: {nhin: -1, bieu: 'thuong'}, nha: {nhin: -1, bieu: 'thuong'}}, them: [DEN_SANG]}),
];
export const Canh44: React.FC = () => <CanhNhip dan={DAN44} nhip={NHIP44} />;

// ======================================================================== cảnh 45: cha ngồi xổm, mẹ trên thềm; bà Bạch đi bộ đến
const DAN45: DanCanh = {
  nen: 'san-nha-que', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    cha: {vai: 'ld002-cha', x: 260, tu: 'xom', h: 1},
    me: {vai: 'ld002-me', x: 760, tu: 'ngoi', y: NGOI, h: 1, tron: 1},
    nha: {vai: 'ld002-nha', x: 1120, h: -1, vet: 1},
    bach: {vai: 'ld002-ba-bach', x: 1600, h: -1, an: true, cam: {P: 'gayTre'}},
  },
};

// @@canh 45
export const NHIP45: Nhip[] = [
  dungNoi({neo: 'Cha ngồi xổm cuối hiên', ten: 'cha ngồi xổm cuối hiên từ đêm qua, đầu cúi', tam: [CHA], phong: [1.3, 1.36], an: [NHA],
    nguoi: {cha: {nhin: 1, nhinY: 0.9, bieu: 'buon'}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Còn mẹ thì ngồi một mình', ten: 'mẹ ngồi một mình ở bậc thềm, mặt vẫn trống trơn', tam: {mat: ME}, phong: [1.6, 1.7], an: [NHA],
    nguoi: {me: {nhin: 1}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Tôi mang bát cháo ra cho bà', ten: 'mang bát cháo; bà không ăn, không nói, chỉ quay về phía mặt nước', tam: [ME, NHA], phong: [1.15, 1.2],
    doi: {nha: {cam: {T: 'batChao'}}}, nguoi: {nha: {nhin: -1, bieu: 'buon', tayT: 70}, me: {nhin: 1}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Bà Bạch đến vào lúc giữa trưa', ten: 'bà Bạch đến giữa trưa, đi bằng chân, chống gậy', tam: [BACH], phong: [1.2, 1.26],
    doi: {bach: {an: false, x: 1900}}, nguoi: {bach: {nhin: -1, di: {x: 1500, tu: 0.3, den: 4.0}}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Bà ngồi xuống cạnh tôi', ten: 'ngồi cạnh tôi, ngắm mẹ: các đợt trước đứt cả chuỗi, mặt nào về chỗ nấy', tam: [NHA, BACH], phong: [1.15, 1.2],
    doi: {nha: {tu: 'ngoi', y: NGOI, cam: {T: null}}, bach: {tu: 'ngoi', y: NGOI, x: 1440}},
    nguoi: {bach: {nhin: -1, bieu: 'thuong', noi: ['Bà ngồi xuống cạnh tôi', 'Mặt các đợt trước', 'Đợt này đứt', 'Cái mặt mẹ con mang', 'Luật đọc rồi']}, nha: {nhin: 1}}, them: [DEN_SANG]}),
  canVat({neo: 'Còn mặt thật của mẹ con', ten: 'mặt thật của mẹ, mặt cô bé mười tuổi, đã về; nhưng mẹ không nhận', nen: 'san-nha-que', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <ChiaDoi />}]}),
  dungNoi({neo: 'Sao mẹ không nhận', ten: 'sao mẹ không nhận? vì tin mình xấu mấy chục năm, không dám nhận', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {nha: {nhin: 1, bieu: 'lo', noi: ['Sao mẹ không nhận']}, bach: {nhin: -1, bieu: 'buon', noi: ['Vì mẹ con tin mình xấu', 'Cái mặt nguyên về đến nơi']}}, them: [DEN_SANG]}),
  canMat({neo: 'Tôi nhìn mẹ', ten: 'tôi nhìn mẹ; nhớ đêm qua bà áp trán vào trán Bảo; không biết bà đã tha cho mình chưa', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'buon', nhin: -0.6, vet: 1}}, them: [DEN_SANG]}),
];
export const Canh45: React.FC = () => <CanhNhip dan={DAN45} nhip={NHIP45} />;

// ======================================================================== cảnh 46: soi cái ngày mười tuổi cho mẹ
// @@canh 46
export const NHIP46: Nhip[] = [
  dungNoi({neo: 'Con làm được gì cho mẹ không', ten: 'con làm được gì cho mẹ? bà gỡ mảnh gương buộc trong tóc tôi', tam: [NHA, BACH], phong: [1.2, 1.26],
    doi: {bach: {an: false, tu: 'ngoi', y: NGOI, x: 1440}, nha: {tu: 'ngoi', y: NGOI}},
    nguoi: {nha: {nhin: 1, bieu: 'lo', noi: ['Con làm được gì cho mẹ không']}, bach: {nhin: -1, tayT: [[1.6, 20], [3.0, 150], [5.0, 70]]}}, them: [DEN_SANG]}),
  canMat({neo: 'Mặt mẹ con chỉ nhận lại được', ten: 'chỉ nhận lại khi mẹ tự thấy; con soi cho mẹ: soi cái ngày mười tuổi', ai: BACH, phong: [2.1, 2.2],
    nguoi: {bach: {nhin: -0.6, bieu: 'thuong', noi: ['Mặt mẹ con chỉ nhận lại', 'Con soi cho mẹ', 'Không phải soi mặt mẹ', 'Soi cái ngày mười tuổi']}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Tôi cầm mảnh gương', ten: 'ngồi trước mặt mẹ ngang tầm mắt; chỉ thấy một người đàn bà đang chờ', tam: [ME, NHA], phong: [1.25, 1.3],
    doi: {bach: {an: true}, nha: {tu: 'quy', y: Y, x: 1080}}, nguoi: {nha: {nhin: -1, bieu: 'thuong', tayT: 70}, me: {nhin: 1}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Mẹ, tôi nói', ten: 'mẹ, con đây; mẹ tên Quế, mười tuổi, tóc hai chỏm; mẹ không xấu', tam: [ME, NHA], phong: [1.3, 1.36],
    nguoi: {nha: {nhin: -1, bieu: 'khoc', noi: ['Mẹ, tôi nói', 'Con đây', 'Mẹ tên Quế', 'Mười tuổi', 'Mẹ không xấu', 'Mẹ chỉ thiếu', 'Họ lấy của mẹ', 'Mẹ chưa bao giờ xấu']}, me: {nhin: 1}}, them: [DEN_SANG]}),
  canVat({neo: 'Tôi đưa mảnh gương lên', ten: 'nghiêng gương đón nắng: trong gương không có gì, chỉ một đường nứt', nen: 'san-nha-que', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <GuongMe tu={99} den={100} />}]}),
  canVat({neo: 'Rồi tôi nghe mẹ thở', ten: 'mẹ thở một hơi dài run rẩy; trong gương một nét hiện lên', nen: 'san-nha-que', phong: [1.04, 1.1],
    vat: [{loai: 'node', node: <GuongMe tu={2.6} den={9.0} />}]}),
  canVat({neo: 'Rồi một con mắt, hơi đỏ', ten: 'mắt hơi đỏ, sống mũi, nốt ruồi bên cánh mũi, môi dày run', nen: 'san-nha-que', phong: [1.1, 1.16],
    vat: [{loai: 'node', node: <GuongMe />}]}),
  dungNoi({neo: 'Ngoài đời, mặt bà vẫn trống trơn', ten: 'ngoài đời mặt bà vẫn trống; nét chỉ có trong gương', tam: [ME, NHA], phong: [1.3, 1.36],
    nguoi: {me: {nhin: 1}, nha: {nhin: -1, bieu: 'khoc', tayT: 120}}, them: [DEN_SANG]}),
  canVat({neo: 'Mẹ nhìn tôi qua mảnh gương', ten: 'mẹ nhìn tôi qua gương: Nha... dạ; không phải dạ của Nha ngố', nen: 'san-nha-que', phong: [1.16, 1.24],
    vat: [{loai: 'node', node: <GuongMe />}], them: [chu('NHA.', 4.0, 5.6, 1400, 300, 80, 3), chu('DẠ.', 5.9, 7.0, 600, 300, 80, -3)]}),
  canMat({neo: 'Tôi nghe giọng mình', ten: 'nghe giọng mình, biết từ nay sẽ khác', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'thuong', nhin: -0.4, vet: 1}}, them: [DEN_SANG], chuyen: {ra: 'den', dai: 0.6}}),
];
export const Canh46: React.FC = () => <CanhNhip dan={DAN45} nhip={NHIP46} />;

// ======================================================================== cảnh 47: cái bọc dưới rơm, còn hơn 30 ngày
// @@canh 47
export const NHIP47: Nhip[] = [
  canVat({neo: 'Chiều hôm đó, tôi thò tay xuống đống rơm', ten: 'thò tay xuống rơm lấy cái bọc: hai triệu, giấy trúng tuyển, đôi dép', nen: 'phong-ngu', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <BocVai mo />}], them: [chu('GIẤY BÁO TRÚNG TUYỂN', 3.6, 6.0, 960, 160, 50, -2)], chuyen: {vao: 'den', dai: 0.5}}),
  canVat({neo: 'Còn hơn ba mươi ngày nữa', ten: 'còn hơn ba mươi ngày là mười tám', nen: 'phong-ngu', phong: [1.08, 1.14],
    vat: [{loai: 'node', node: <BocVai mo />}], them: [chu('CÒN HƠN 30 NGÀY', 0.2, 3.0, 960, 160, 70, -2)]}),
  dungNoi({neo: 'Tôi ngồi rất lâu, nhìn cái bọc', ten: 'ngồi rất lâu; chưa biết đi hay ở; có lẽ đi, có lẽ ở thêm một mùa', nen: 'phong-ngu', gio: 'chieu', an: [CHA, ME, BACH], tam: {mat: NHA}, phong: [1.6, 1.7],
    doi: {nha: {tu: 'ngoi', y: NGOI, x: 960}}, nguoi: {nha: {nhin: 0.3, nhinY: 0.7, bieu: 'nghiNgo', vet: 1}}}),
  canMat({neo: 'Vệt trắng ở thái dương tôi', ten: 'vệt trắng không bao giờ mất; mỗi sáng chải tóc tôi để nó lộ ra', ai: NHA, phong: [2.2, 2.4],
    nguoi: {nha: {bieu: 'thuong', nhin: -0.6, vet: 1}}}),
  dungNoi({neo: 'Tôi cất cái bọc vào chỗ cũ', ten: 'cất cái bọc vào chỗ cũ', nen: 'phong-ngu', gio: 'chieu', an: [CHA, ME, BACH], tam: [NHA], phong: [1.2, 1.26],
    nguoi: {nha: {nhin: 1, nhinY: 0.8, tayP: [[0, 70], [0.8, 20]]}}, chuyen: {ra: 'den', dai: 0.6}}),
];
export const Canh47: React.FC = () => <CanhNhip dan={DAN45} nhip={NHIP47} />;

// ======================================================================== cảnh 48: mùa sen năm sau
// @@canh 48
export const NHIP48: Nhip[] = [
  dungNoi({neo: 'Mùa sen năm sau nở rất đẹp', ten: 'mùa sen năm sau nở đẹp chưa từng thấy', nen: 'ho-sen', gio: 'ngay', an: [CHA, ME, NHA, BACH], tam: [960, 540], phong: [1.0, 1.1],
    them: [DEN_SANG, chu('MÙA SEN NĂM SAU', 0.3, 3.4, 960, 180, 64, -2)], chuyen: {vao: 'den', dai: 0.8}}),
  canVat({neo: 'Và trong hồ, ở cái chỗ nước sâu nhất', ten: 'chỗ nước sâu nhất một cụm năm bông; bên cạnh mọc riêng một bông lẻ', nen: 'ho-sen', phong: [1.0, 1.1],
    vat: [{loai: 'node', node: <SenNamBong />}], them: [domBay(960, 900, 960, 300, 8)]}),
  canVat({neo: 'Mẹ đứng bên bờ', ten: 'mẹ đứng bên bờ nhìn bông sen ấy rất lâu; mặt vẫn trống', nen: 'ho-sen', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <MuaSen />}]}),
  canVat({neo: 'Chỉ trong mảnh gương tôi giơ bên cạnh', ten: 'chỉ trong mảnh gương tôi giơ bên cạnh, môi mẹ mỉm cười', nen: 'ho-sen', phong: [1.1, 1.2],
    vat: [{loai: 'node', node: <ManhGuong mat={<MatGuong vai="ld002-me" cx={965} cy={785} r={190} s={1.8} dy={360} mieng={false} chop={false} seed="me-cuoi" />} />}],
    chuyen: {ra: 'den', dai: 1.2}}),
];
export const Canh48: React.FC = () => <CanhNhip dan={DAN45} nhip={NHIP48} />;

// ======================================================================== cảnh 49: góc bình (người dẫn kênh nói)
// @@canh 49
export const NHIP49: Nhip[] = [
  canVat({neo: 'Truyện Mượn mặt đến đây là hết', ten: 'góc bình: truyện hết, đổi khung', nen: 'ho-sen', phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <GocBinh />}], chuyen: {vao: 'den', dai: 0.8}}),
  canVat({neo: 'Kể xong, mình cứ nghĩ mãi về câu luật', ten: 'cùng một câu luật: kẻ tham thấy kẽ hở, người thương thấy lối về', nen: 'ho-sen', phong: [1.04, 1.1],
    vat: [{loai: 'node', node: <GocBinh />}],
    them: [chu('Mặt mượn của ai, trả cho người ấy', 0.4, 9.0, 760, 800, 44, 0)]}),
  canVat({neo: 'Còn mẹ của Nha', ten: 'mẹ của Nha: vừa là kẻ làm vừa là đứa bị làm', nen: 'ho-sen', phong: [1.1, 1.14],
    vat: [{loai: 'node', node: <GocBinh />}], them: [chu('Giận hay thương?', 0.6, 8.0, 760, 800, 52, 0)]}),
  canVat({neo: 'Nếu là Nha, các bạn sẽ ở lại', ten: 'câu hỏi cho người xem, mời đăng ký', nen: 'ho-sen', phong: [1.14, 1.18],
    vat: [{loai: 'node', node: <GocBinh />}], them: [chu('Ở lại hay ra đi?', 0.3, 4.0, 760, 800, 52, 0)], chuyen: {ra: 'den', dai: 1.5}}),
];
export const Canh49: React.FC = () => <CanhNhip dan={DAN45} nhip={NHIP49} />;
