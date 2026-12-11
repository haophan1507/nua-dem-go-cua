// Chương 1 ld002 (Mượn mặt) bản nét phẳng, 2026-12-12: cảnh 1–4, dựng bằng bộ khuôn nhịp (src/hoat-hinh/phang/nhip.tsx, khuon.tsx).
// Bảng cảnh: episodes/linh-di/ld002-muon-mat/bang-canh.md. Bếp chưa có trong kho code nên bữa sáng dùng gian giữa nhà quê (nha-que) với bàn ăn dài.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, và mỗi cảnh mở bằng dòng đánh dấu `// @@canh N`.
import React from 'react';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {DOAN} from '../../../hoat-hinh/phang/vai';
import {CanhNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {
  BanAn, BaViec, BatGo, BocVai, ChauNuoc, EmBe, GuongTrongTay, GuongTruot, LuatLang, MatTronCan, TayDiLuc, TayKepGoi, TayNamVat,
} from './do-ld002';

const Y = 1010;
const NGOI = Y - 67;
const NHA = 'nha', ME = 'me', LUC = 'luc', HAI = 'hai', BA = 'ba', TU = 'tu';
const NHA_NGAY = {nen: 'nha-que', gio: 'ngay' as const};
const NHA_DEM = {nen: 'nha-que', gio: 'dem' as const};

const DEN_SANG: Them = {loai: 'den', x: 960, y: 300, r: 900, mau: 'rgba(255,220,160,0.6)', muc: 0.25, seed: 'sang-ld002'};
const MUI_HO: Them = {loai: 'mui', tu: 0.3, x0: 850, y0: 700, x1: 1110, y1: 640, mau: 'rgba(120,170,120,0.85)', day: 9, so: 3};
const chu = (c: string, tu: number, den: number, x = 960, y = 200, co = 72, xoay = -3): Them => ({loai: 'chu', chu: c, tu, den, x, y, co, xoay});

// Gương đồng nhỏ úp trên tay mẹ (cận cỡ người)
const GuongNho: React.FC = () => (
  <g transform="scale(0.55)"><ellipse cx={0} cy={-30} rx={36} ry={24} fill="#9a7a3e" stroke="#1b1414" strokeWidth={6} /></g>
);
const BeTrongTay: React.FC = () => <g transform="translate(10 -20)"><EmBe s={0.9} /></g>;

// ======================================================================== cảnh 1: lời chào, bữa sáng, em Ba không còn mặt
const BAN_X = [-740, -440, -140, 160, 460, 740];
const DAN1: DanCanh = {
  ...NHA_NGAY, y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 960, h: 0},
    luc: {vai: 'ld002-di-luc', x: 220, y: NGOI, tu: 'ngoi', h: 1, an: true},
    me: {vai: 'ld002-me', x: 520, y: NGOI, tu: 'ngoi', h: 1, an: true},
    ba: {vai: 'ld002-em-ba', x: 820, y: NGOI, tu: 'ngoi', h: 1, an: true, tron: 1},
    hai: {vai: 'ld002-em-hai', x: 1420, y: NGOI, tu: 'ngoi', h: -1, an: true},
    tu: {vai: 'ld002-em-tu', x: 1720, y: NGOI, tu: 'ngoi', h: -1, an: true},
  },
  vat: {
    ban: {C: () => <BanAn cho={BAN_X} />, x: 960, y: Y + 90, an: true, truoc: true},
  },
};
const VAO_BAN = {
  nha: {x: 1120, y: NGOI, tu: 'ngoi' as const}, luc: {an: false}, me: {an: false}, ba: {an: false}, hai: {an: false}, tu: {an: false}, ban: {an: false},
};
const CA_NHA = [LUC, ME, BA, NHA, HAI, TU];

// Ký ức: giếng cạn sau nhà, Nha bé nhìn xuống
const GiengCan: React.FC = () => (
  <>
    <NguoiPhang x={760} y={Y} s={1.0} vai={{...DOAN['ld002-nha'], dang: {cao: 0.66}}} seed="nha-be-gieng" quay={0.6} nhin={1} nhinY={1} bieu={[[0, 'so']]} />
  </>
);
// Ký ức: em Ba (còn mặt) ngồi sát bên, nghe chị kể chuyện
const KeChuyen: React.FC = () => (
  <>
    <NguoiPhang x={820} y={NGOI} s={1.2} vai="ld002-nha" tu="ngoi" seed="ke-nha" quay={0.6} nhin={1} bieu={[[0, 'thuong']]} noi={[[0, 400]]} />
    <NguoiPhang x={1100} y={NGOI} s={1.2} vai="ld002-em-ba" tu="ngoi" seed="ke-ba" quay={-0.6} nhin={-1} nhinY={-0.3} bieu={[[0, 'nheNhom']]} />
  </>
);
// Ký ức: Nha mười tuổi tập cười trước chậu nước
const TapCuoi: React.FC = () => (
  <>
    <NguoiPhang x={820} y={Y} s={1.2} vai={{...DOAN['ld002-nha'], dang: {cao: 0.7}}} tu="xom" seed="tap-cuoi" quay={0.5} nhin={1} nhinY={0.6} bieu={[[0, 'cuoiGuong']]} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <ellipse cx={1040} cy={990} rx={120} ry={34} fill="#8c8f93" stroke="#1b1414" strokeWidth={6} />
      <ellipse cx={1040} cy={984} rx={98} ry={22} fill="#9dc2cf" stroke="#1b1414" strokeWidth={3} />
    </svg>
  </>
);
// Bong bóng: hình hài không mặt đứng giữa đồng lúc chạng vạng
const HinhHaiDong: React.FC = () => (
  <NguoiPhang x={960} y={1000} s={1.5} vai="ld002-em-ba" tron={1} seed="hinh-hai" />
);

// @@canh 1
export const NHIP1: Nhip[] = [
  dungNoi({neo: 'Chào các bạn', ten: 'chào các bạn, tôi là Lâm Nha', tam: [NHA], phong: [1.3, 1.36],
    nguoi: {nha: {nhin: 0, bieu: 'thuong', noi: [['Chào các bạn', 0, -0.4]], tayP: [[0.3, 8], [0.8, 40], [1.6, 8]]}},
    them: [DEN_SANG, chu('LÂM NHA', 0.6, 3.0, 520, 860, 76), chu('LÀNG THỦY KHÊ', 2.8, 5.2, 1400, 240, 64, 3)]}),
  canMat({neo: 'Người trong nhà gọi tôi là Nha ngố', ten: 'người nhà gọi là Nha ngố', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'cuoiGuong', nhin: 0}}, them: [chu('NHA NGỐ', 0.2, 1.4, 1400, 300, 84, 4)]}),
  dungNoi({neo: 'Sáng hôm nay, em Ba', ten: 'sáng nay em Ba ngồi vào bàn mà không còn mặt', tam: CA_NHA, phong: [1.0, 1.05],
    doi: VAO_BAN, nguoi: {ba: {tayP: 40}, nha: {nhin: -1, bieu: 'lo'}}, them: [DEN_SANG]}),
  canVat({neo: '[muong-go-bat]', ten: 'muỗng gõ thành bát hai tiếng', nen: NHA_NGAY.nen, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <BatGo />}], them: [chu('CẠCH. CẠCH.', 0.2, 1.8, 1400, 260, 90, 5)]}),
  dungNoi({neo: 'Chiếc muỗng của em Ba', ten: 'muỗng của em Ba gõ vào thành bát', tam: [ME, BA, NHA], phong: [1.25, 1.3],
    nguoi: {ba: {nhin: 1, tayP: [[0, 30], [0.4, 60], [0.8, 30], [1.2, 60]]}, nha: {nhin: -1, bieu: 'lo'}, me: {nhin: 1}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Em vẫn biết múc cháo', ten: 'em vẫn biết múc cháo', tam: [BA], phong: [1.5, 1.56],
    nguoi: {ba: {nhin: 0, tayP: [[0, 40], [0.5, 70], [0.9, 40]]}}, them: [DEN_SANG]}),
  canMat({neo: 'Em vẫn đưa muỗng lên', ten: 'đưa muỗng lên đúng chỗ lẽ ra là miệng', ai: BA, phong: [2.2, 2.35],
    nguoi: {ba: {nhin: 0, tayP: [[0, 40], [1.0, 115]]}}}),
  canVat({neo: 'Cháo trắng chảy xuống', ten: 'cháo chảy xuống chỗ lẽ ra là cằm', nen: NHA_NGAY.nen, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <MatTronCan chay />}]}),
  canMat({neo: 'Tôi chỉ liếc em', ten: 'chỉ liếc em đúng một lần', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: 'lo', liec: [[0, 0], [0.6, -1], [1.4, -1], [1.8, 0.2]]}}}),
  canVat({neo: 'Chỗ lẽ ra là mặt', ten: 'một mặt phẳng da trắng căng bóng như mặt trống', nen: NHA_NGAY.nen, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <MatTronCan />}]}),
  canVat({neo: 'Khi em thở', ten: 'chỗ lẽ ra là mũi lõm vào phồng lên', nen: NHA_NGAY.nen, phong: [1.25, 1.45], tam: [960, 600],
    vat: [{loai: 'node', node: <MatTronCan />}]}),
  canVat({neo: 'Dưới lớp da ấy', ten: 'không có gì cử động nhưng nó đang nhìn tôi', nen: NHA_NGAY.nen, phong: [1.1, 1.2], cang: true,
    vat: [{loai: 'node', node: <MatTronCan />}], them: [{loai: 'mach', tu: 0.4}]}),
  hoiUc({kieu: 'khung', neo: 'Tôi từng đứng bên miệng', ten: 'giếng cạn sau nhà, thứ dưới đáy nhìn lên', nenKy: 'gieng', canh: <GiengCan />, tam: [900, 640], phong: [1.0, 1.12]}),
  canMat({neo: 'Cảm giác bây giờ y như thế', ten: 'cảm giác bây giờ y như thế', ai: NHA, phong: [2.2, 2.35], cang: true,
    nguoi: {nha: {bieu: 'so', nhin: -0.6, run: true}}}),
  dungNoi({neo: 'Hai bím tóc em Ba', ten: 'hai bím tóc vẫn buộc dây đỏ', tam: [BA], phong: [1.55, 1.62],
    nguoi: {ba: {nhin: 0.2}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Chiếc áo hoa vẫn là', ten: 'chiếc áo hoa em thích nhất', tam: [BA], phong: [1.4, 1.46],
    nguoi: {ba: {nhin: 0.2}}, them: [DEN_SANG]}),
  hoiUc({kieu: 'bong', neo: 'Nếu gặp cái hình hài này', ten: 'gặp ngoài đồng lúc chạng vạng thì chạy', quanh: NHA, dx: -380, dy: -200, r: 190, tam: [NHA], phong: [1.2, 1.26],
    noi: <HinhHaiDong />, tuBong: 0.3, nguoi: {nha: {bieu: 'so', nhin: -0.5}}, them: [DEN_SANG]}),
  hoiUc({kieu: 'khung', neo: 'Nhưng nó là em Ba', ten: 'đứa vẫn thích gối đầu nghe chị kể chuyện', nenKy: 'nha-que', canh: <KeChuyen />, tam: [960, 640], phong: [1.05, 1.15]}),
  canVat({neo: 'Dưới gầm bàn', ten: 'tay run kẹp giữa hai đầu gối', nen: NHA_NGAY.nen, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TayKepGoi />}]}),
  canMat({neo: 'Trên mặt tôi vẫn là nụ cười', ten: 'trên mặt vẫn là nụ cười ngây ngô', ai: NHA, phong: [2.0, 2.12],
    nguoi: {nha: {bieu: 'cuoiGuong', nhin: 0}}}),
  hoiUc({kieu: 'khung', neo: 'Mười năm nay, ngày nào', ten: 'mười năm tập nụ cười trước chậu nước', nenKy: 'san-nha-que', canh: <TapCuoi />, tam: [880, 640], phong: [1.05, 1.15],
    them: [chu('MƯỜI NĂM', 0.4, 2.6, 1400, 260, 84, 4)]}),
];
export const Canh1: React.FC = () => <CanhNhip dan={DAN1} nhip={NHIP1} mo={[true, false]} />;

// ======================================================================== cảnh 2: mẹ lau cho em Ba, em Hai thì thầm, gương đồng, bà dì Lục
const DAN2: DanCanh = {
  ...NHA_NGAY, y: Y, s: 1.2,
  nguoi: {
    luc: {vai: 'ld002-di-luc', x: 220, y: NGOI, tu: 'ngoi', h: 1},
    me: {vai: 'ld002-me', x: 520, y: NGOI, tu: 'ngoi', h: 1},
    ba: {vai: 'ld002-em-ba', x: 820, y: NGOI, tu: 'ngoi', h: 1, tron: 1},
    nha: {vai: 'ld002-nha', x: 1120, y: NGOI, tu: 'ngoi', h: -1},
    hai: {vai: 'ld002-em-hai', x: 1420, y: NGOI, tu: 'ngoi', h: -1},
    tu: {vai: 'ld002-em-tu', x: 1720, y: NGOI, tu: 'ngoi', h: -1},
  },
  vat: {ban: {C: () => <BanAn cho={BAN_X} />, x: 960, y: Y + 90, truoc: true}},
};

// @@canh 2
export const NHIP2: Nhip[] = [
  dungNoi({neo: 'Mẹ cầm khăn lau cho em Ba', ten: 'mẹ lau cho em Ba như lau đứa trẻ đang ốm', tam: [ME, BA], phong: [1.3, 1.36],
    nguoi: {me: {nhin: 1, bieu: 'thuong', tayP: [[0, 30], [0.6, 80], [1.2, 70], [1.8, 85]], cam: {P: 'khanTayTheu'}}, ba: {nhin: -1}}, them: [DEN_SANG]}),
  canMat({neo: 'Chậm thôi, con, mẹ nói', ten: 'chậm thôi con', ai: ME, phong: [2.1, 2.2],
    nguoi: {me: {bieu: 'thuong', nhin: 0.7, noi: ['Chậm thôi, con, mẹ nói']}}}),
  dungNoi({neo: 'Giọng bà dịu như hát ru', ten: 'giọng dịu như hát ru', tam: [ME, BA], phong: [1.36, 1.42],
    nguoi: {me: {nhin: 1, bieu: 'thuong', tayP: 75, cam: {P: 'khanTayTheu'}}, ba: {nhin: -1}}, them: [DEN_SANG]}),
  canVat({neo: 'Có một bàn tay nhỏ', ten: 'bàn tay nhỏ nắm chặt vạt áo tôi', nen: NHA_NGAY.nen, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <TayNamVat />}]}),
  dungNoi({neo: 'Em Hai, mười một tuổi', ten: 'em Hai mười một tuổi, mặt trắng bệch nhưng còn đủ', tam: [NHA, HAI], phong: [1.3, 1.36],
    doi: {me: {cam: {P: null}}}, nguoi: {hai: {bieu: 'so', nhin: -1, nhinY: 0.6}, nha: {nhin: 1}}, them: [DEN_SANG, chu('EM HAI, 11 TUỔI', 0.8, 3.4, 1420, 260, 64, 3)]}),
  canMat({neo: 'Em không nhìn em Ba', ten: 'em không nhìn em Ba', ai: HAI, phong: [2.1, 2.2],
    nguoi: {hai: {bieu: 'so', nhin: 0.4, nhinY: 0.9}}}),
  canMat({neo: 'Em nhìn chằm chằm vào bát cháo', ten: 'nhìn chằm chằm vào bát, môi mấp máy', ai: HAI, phong: [2.25, 2.35],
    nguoi: {hai: {bieu: 'so', nhin: 0.4, nhinY: 0.9, noi: [['Em nhìn chằm chằm vào bát cháo', 1.2, 0]]}}}),
  dungNoi({neo: 'Chị, đừng nhìn, em Hai thì thầm', ten: 'chị, đừng nhìn', tam: [NHA, HAI], phong: [1.4, 1.46],
    nguoi: {hai: {bieu: 'so', nhin: -1, nhinY: 0.5, noi: ['Chị, đừng nhìn, em Hai thì thầm', 'Đừng nhìn']}, nha: {nhin: 1, bieu: 'lo'}}, them: [DEN_SANG]}),
  canVat({neo: 'Tôi nhìn xuống đôi đũa', ten: 'nhìn xuống đôi đũa, hạt cơm, vết nứt trên bàn', nen: NHA_NGAY.nen, phong: [1.0, 1.1],
    vat: [{loai: 'dao', ten: 'duaBat', x: 960, y: 620, s: 3.2, bong: true}]}),
  canVat({neo: 'Mùi cháo gạo nếp', ten: 'mùi cháo gạo nếp, mùi bồ hóng', nen: NHA_NGAY.nen, phong: [1.0, 1.06],
    vat: [{loai: 'dao', ten: 'batChao', x: 960, y: 660, s: 3.2, bong: true}],
    them: [{loai: 'mui', tu: 0, x0: 880, y0: 520, x1: 960, y1: 180, mau: 'rgba(240,235,220,0.8)', day: 10, so: 3}]}),
  dungNoi({neo: 'Và một mùi khác, rất nhạt', ten: 'mùi nước hồ, bùn sen bay sang từ chỗ em Ba', tam: [BA, NHA], phong: [1.4, 1.48],
    nguoi: {nha: {nhin: -1, bieu: 'so', ngui: true}, ba: {nhin: 1}}, them: [DEN_SANG, MUI_HO]}),
  dungNoi({neo: 'Nha ngố, mẹ gọi', ten: 'Nha ngố', tam: [ME, BA, NHA], phong: [1.2, 1.26],
    nguoi: {me: {nhin: 1, bieu: 'thuong', noi: ['Nha ngố, mẹ gọi']}, nha: {nhin: -1, giat: [0.1]}}, them: [DEN_SANG]}),
  canMat({neo: 'Dạ, tôi đáp', ten: 'dạ, giọng ngờ nghệch đúng như họ mong', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'cuoiGuong', nhin: -0.6, noi: [['Dạ, tôi đáp', 0, -1.4]]}}}),
  dungNoi({neo: 'Ăn nhanh còn ra cho ngỗng ăn', ten: 'ăn nhanh còn ra cho ngỗng ăn', tam: [ME, BA, NHA], phong: [1.2, 1.26],
    nguoi: {me: {nhin: 1, bieu: 'nghiNgo', noi: ['Ăn nhanh còn ra cho ngỗng ăn', 'Đừng có ngồi thừ ra đấy']}, nha: {nhin: -1, bieu: 'cuoiGuong', noi: [['Dạ.', 0, 0]]}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Mẹ đặt muỗng xuống', ten: 'mẹ đặt muỗng xuống', tam: [ME], phong: [1.45, 1.5],
    nguoi: {me: {nhin: 1, nhinY: 0.6, tayP: [[0, 50], [0.6, 15]]}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Bà lấy từ trong tay áo', ten: 'lấy từ tay áo một tấm gương đồng tròn bé bằng lòng bàn tay', tam: [ME], phong: [1.55, 1.65],
    nguoi: {me: {nhin: 0.5, nhinY: 0.5, tayP: [[0, 15], [1.2, 70]], cam: {P: 'guongDong'}}}, them: [DEN_SANG]}),
  canVat({neo: 'Bà đẩy nó về phía tôi', ten: 'đẩy gương về phía tôi, mặt gương úp xuống', nen: NHA_NGAY.nen, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <GuongTruot />}]}),
  canMat({neo: 'Nha, tối nay đến lượt em Tư', ten: 'tối nay đến lượt em Tư', ai: ME, phong: [2.1, 2.3], cang: true,
    doi: {me: {cam: {P: null}}}, nguoi: {me: {bieu: 'thuong', nhin: 0.8, noi: ['Nha, tối nay đến lượt em Tư']}}}),
  dungNoi({neo: 'Con giữ gương cho mẹ', ten: 'giữ cho kỹ, đừng có soi', tam: [ME, BA, NHA], phong: [1.25, 1.3],
    nguoi: {me: {nhin: 1, bieu: 'thuong', noi: ['Con giữ gương cho mẹ', 'Giữ cho kỹ', 'Đừng có soi']}, nha: {nhin: -1, bieu: 'lo'}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Tôi cầm tấm gương', ten: 'tôi cầm tấm gương', tam: [NHA], phong: [1.5, 1.56],
    doi: {nha: {cam: {T: <GuongNho />}}}, nguoi: {nha: {nhin: -0.3, nhinY: 0.7, tayT: [[0, 10], [0.4, 55]]}}, them: [DEN_SANG]}),
  canVat({neo: 'Mặt sau của nó ấm', ten: 'mặt sau ấm như vừa rời tay người sống', nen: NHA_NGAY.nen, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <GuongTrongTay />}]}),
  canVat({neo: 'Tôi nghe trong đó có tiếng nước', ten: 'trong gương có tiếng nước chảy rất khẽ', nen: NHA_NGAY.nen, phong: [1.08, 1.16],
    vat: [{loai: 'node', node: <GuongTrongTay song />}], them: [chu('róc rách...', 0.6, 2.8, 1420, 300, 60, 4)]}),
  canMat({neo: 'Dạ, tôi nói lần thứ ba', ten: 'dạ lần thứ ba, ngốc nghếch cười', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'cuoiGuong', nhin: -0.6, noi: [['Dạ, tôi nói lần thứ ba', 0, -1.6]]}}}),
  dungNoi({neo: 'Em Tư ngồi bên kia bàn', ten: 'em Tư bé xíu lúi húi bóc hạt sen', tam: [HAI, TU], phong: [1.35, 1.42],
    nguoi: {tu: {nhin: 0, nhinY: 0.8, bieu: 'thuong', tayT: [[0, 50], [0.5, 60], [1.0, 50], [1.5, 60], [2.0, 50]], tayP: [[0, 55], [0.5, 45], [1.0, 55], [1.5, 45]]}, hai: {nhin: -1}},
    them: [DEN_SANG, chu('EM TƯ', 0.6, 2.4, 1400, 280, 64, 3)]}),
  canMat({neo: 'Tôi nhìn em, và trong đầu', ten: 'tối nay họ sẽ không lấy được mặt em Tư', ai: NHA, phong: [2.1, 2.3],
    nguoi: {nha: {bieu: [[0, 'lo'], [2.4, 'dutKhoat']], nhin: 0.8}}, them: [chu('KHÔNG LẤY ĐƯỢC MẶT EM TƯ.', 3.0, 5.6, 960, 190, 58, -2)]}),
  dungNoi({neo: 'Bà dì Lục nhấc chén trà', ten: 'bà dì Lục nhấc chén trà thổi nhẹ', tam: [LUC, ME], phong: [1.35, 1.42],
    nguoi: {luc: {nhin: 0.4, bieu: 'thuong', tayP: [[0, 10], [0.6, 95]], cam: {P: 'chenNuoc'}}}, them: [DEN_SANG]}),
  canMat({neo: 'Tóc bà bạc trắng', ten: 'tóc bạc trắng, mặt nhẵn căng không đoán nổi tuổi', ai: LUC, phong: [2.1, 2.25],
    nguoi: {luc: {bieu: 'thuong', nhin: 0.5, tayP: 95, cam: {P: 'chenNuoc'}}}}),
  canMat({neo: 'Bà không nói câu nào', ten: 'bà không nói câu nào', ai: LUC, phong: [2.3, 2.4],
    nguoi: {luc: {bieu: 'thuong', nhin: 0.8, tayP: 95, cam: {P: 'chenNuoc'}}}}),
  dungNoi({neo: 'Bà chỉ nhìn đứa nào còn đủ mặt', ten: 'nhìn từng đứa còn đủ mặt như nhìn mớ rau', tam: [LUC, ME, BA], tam1: [NHA, HAI, TU], phong: [1.08, 1.08],
    doi: {luc: {cam: {P: null}}}, nguoi: {luc: {nhin: 1, liec: [[0, 0.3], [1.2, 0.8], [2.4, 1]]}, nha: {nhin: -1, bieu: 'cuoiGuong'}, hai: {bieu: 'so'}}, them: [DEN_SANG]}),
];
export const Canh2: React.FC = () => <CanhNhip dan={DAN2} nhip={NHIP2} />;

// ======================================================================== cảnh 3: luật làng, bốn lần sinh, mẹ bên nôi, cái bọc dưới rơm
const DAN3: DanCanh = {
  nen: 'ho-sen', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 700, h: 1},
    me: {vai: 'ld002-me', x: 840, tu: 'quy', h: 1, an: true},
  },
  vat: {
    noi: {do: 'noiTre', x: 1180, y: Y, cao: 230, an: true},
    rom: {do: 'dongRom', x: 1420, y: Y, cao: 330, an: true},
  },
};
// Ký ức: mẹ sinh từng đứa; n đứa đã lớn đứng cạnh
const SinhCon: React.FC<{n: number}> = ({n}) => {
  const lon = [
    {vai: {...DOAN['ld002-nha'], dang: {cao: 0.52}}, x: 1180},
    {vai: {...DOAN['ld002-em-hai'], dang: {cao: 0.5}}, x: 1380},
    {vai: {...DOAN['ld002-em-ba'], dang: {cao: 0.48}}, x: 1560},
  ].slice(0, n - 1);
  return (
    <>
      <NguoiPhang x={840} y={Y} s={1.2} vai="ld002-me" seed={`sinh-${n}`} quay={0.3} nhin={0.6} nhinY={0.6} bieu={[[0, 'met']]} tayT={8} tayP={70} cam={{P: <BeTrongTay />}} />
      {lon.map((l, k) => <NguoiPhang key={k} x={l.x} y={Y} s={1.2} vai={l.vai} seed={`lon-${n}-${k}`} quay={-0.4} nhin={-1} bieu={[[0, 'thuong']]} />)}
    </>
  );
};
// Ký ức: bên nội ngồi xổm ở hiên hút thuốc, lắc đầu
const HoNoi: React.FC = () => (
  <>
    {[560, 860, 1160].map((x, k) => (
      <NguoiPhang key={x} x={x} y={Y} s={1.2} vai="ld002-ho-noi" tu="xom" seed={`ho-noi-${k}`}
        quay={[[0, -0.6], [14 + k * 3, 0.6], [28 + k * 3, -0.6], [42 + k * 3, 0.6], [56, 0]]} bieu={[[0, 'nghiNgo']]} />
    ))}
  </>
);
// Ký ức: Nha lên bảy nấp sau cột, nhìn người lớn tính toán
const NhaLenBay: React.FC = () => (
  <NguoiPhang x={960} y={1000} s={1.5} vai={{...DOAN['ld002-nha'], dang: {cao: 0.58}}} seed="nha-7" quay={0.4} nhin={1} bieu={[[0, 'nghiNgo']]} />
);

// @@canh 3
export const NHIP3: Nhip[] = [
  dungNoi({neo: 'Muốn hiểu vì sao bữa sáng', ten: 'phải biết mẹ tôi sợ điều gì', an: [NHA], tam: [960, 620], phong: [1.0, 1.06],
    chuyen: {vao: 'den', dai: 0.6}}),
  dungNoi({neo: 'Cả làng Thủy Khê sống nhờ sen', ten: 'cả làng sống nhờ sen, ruộng sen thuộc dòng họ', an: [NHA], tam: [960, 600], phong: [1.06, 1.14],
    them: [chu('LÀNG THỦY KHÊ', 0.4, 3.2, 960, 220, 84, -3)]}),
  canVat({neo: 'Luật làng nói rõ', ten: 'không con trai thì ruộng sen về họ nội', nen: 'ho-sen', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <LuatLang />}]}),
  canMat({neo: 'Sau này nghĩ lại', ten: 'cái luật đáng sợ hơn mọi thứ ma quỷ', ai: NHA, phong: [2.0, 2.12],
    nguoi: {nha: {bieu: 'buon', nhin: 0.6}}}),
  hoiUc({kieu: 'khung', neo: 'Mẹ sinh tôi đầu lòng', ten: 'sinh tôi đầu lòng', nenKy: 'san-nha-que', canh: <SinhCon n={1} />, tam: [960, 640], phong: [1.0, 1.04], them: [chu('1', 0.1, 1.0, 1500, 280, 120, 0)]}),
  hoiUc({kieu: 'khung', neo: 'Rồi em Hai', ten: 'rồi em Hai', nenKy: 'san-nha-que', canh: <SinhCon n={2} />, tam: [1060, 640], phong: [1.0, 1.04], them: [chu('2', 0.1, 0.9, 1600, 280, 120, 0)]}),
  hoiUc({kieu: 'khung', neo: 'Rồi em Ba', ten: 'rồi em Ba', nenKy: 'san-nha-que', canh: <SinhCon n={3} />, tam: [1120, 640], phong: [1.0, 1.04], them: [chu('3', 0.1, 0.9, 1650, 280, 120, 0)]}),
  hoiUc({kieu: 'khung', neo: 'Rồi em Tư', ten: 'rồi em Tư', nenKy: 'san-nha-que', canh: <SinhCon n={4} />, tam: [1180, 640], phong: [1.0, 1.04], them: [chu('4', 0.1, 0.9, 1700, 280, 120, 0)]}),
  hoiUc({kieu: 'khung', neo: 'Mỗi lần sinh, bên nội', ten: 'bên nội ngồi xổm ở hiên, lắc đầu rồi đi', nenKy: 'san-nha-que', canh: <HoNoi />, tam: [860, 660], phong: [1.0, 1.08]}),
  dungNoi({neo: 'Em Út mới đầy tháng', ten: 'em Út mới đầy tháng', ...NHA_DEM, an: [NHA], tam: [1180, 860], phong: [1.4, 1.46],
    doi: {noi: {an: false}}, them: [chu('EM ÚT', 0.2, 1.0, 1400, 260, 64, 3)]}),
  dungNoi({neo: 'Đêm trước hôm nay', ten: 'mẹ ngồi một mình bên nôi, cười khe khẽ', ...NHA_DEM, an: [NHA], tam: {mat: ME}, phong: [1.25, 1.32],
    doi: {me: {an: false}}, nguoi: {me: {nhin: 1, nhinY: 0.6, bieu: 'cuoiGuong'}},
    them: [{loai: 'den', x: 1000, y: 700, r: 520, mau: 'rgba(255,170,80,0.8)', muc: 0.45, seed: 'den-noi'}]}),
  dungNoi({neo: 'Tiếng cười không có hơi ấm', ten: 'tiếng cười như người đang đếm', ...NHA_DEM, an: [NHA], tam: {mat: ME}, phong: [2.0, 2.15],
    nguoi: {me: {bieu: 'cuoiGan', nhin: 0.8, nhinY: 0.5}}, them: [{loai: 'den', x: 1000, y: 700, r: 520, mau: 'rgba(255,170,80,0.8)', muc: 0.45, seed: 'den-noi'}]}),
  dungNoi({neo: 'Đủ bộ rồi, mẹ nói', ten: 'đủ bộ rồi', ...NHA_DEM, an: [NHA], tam: {mat: ME}, phong: [1.35, 1.42], cang: true,
    nguoi: {me: {nhin: 1, nhinY: 0.6, bieu: 'cuoiGuong', noi: ['Đủ bộ rồi, mẹ nói', 'Đủ bộ rồi#2']}},
    them: [{loai: 'den', x: 1000, y: 700, r: 520, mau: 'rgba(255,170,80,0.8)', muc: 0.45, seed: 'den-noi'}, chu('ĐỦ BỘ RỒI.', 0.3, 3.0, 960, 200, 70, -2)]}),
  dungNoi({neo: 'Năm ấy tôi mười bảy tuổi', ten: 'mười bảy tuổi, còn bốn mươi ngày nữa tròn mười tám', ...NHA_NGAY, tam: [NHA], phong: [1.3, 1.36],
    doi: {me: {an: true}, noi: {an: true}, rom: {an: false}, nha: {x: 900}}, nguoi: {nha: {nhin: 0, bieu: 'thuong'}},
    them: [DEN_SANG, chu('CÒN 40 NGÀY NỮA TRÒN 18', 0.5, 2.6, 960, 200, 64, -2)]}),
  dungNoi({neo: 'Tôi ngủ ở bếp', ten: 'ngủ trên đống rơm cạnh bếp lò', ...NHA_DEM, tam: [NHA, 'rom'], phong: [1.2, 1.26],
    doi: {nha: {x: 1120, y: NGOI, tu: 'ngoi'}}, nguoi: {nha: {nhin: 1, bieu: 'met'}},
    them: [{loai: 'den', x: 1300, y: 820, r: 420, mau: 'rgba(255,130,50,0.8)', muc: 0.4, seed: 'bep-lo'}]}),
  dungNoi({neo: 'Tôi trông các em', ten: 'trông em, giặt tã, nấu cháo, gánh nước', ...NHA_NGAY, tam: [NHA], phong: [1.3, 1.36],
    doi: {nha: {x: 900, y: Y, tu: 'dung', cam: {P: 'xoGo'}}, rom: {an: true}}, nguoi: {nha: {nhin: 1, tayP: 20, bieu: 'met'}},
    them: [DEN_SANG, chu('GIẶT TÃ · NẤU CHÁO · GÁNH NƯỚC', 0.2, 2.4, 960, 200, 56, -2)]}),
  dungNoi({neo: 'Ai hỏi gì tôi cũng ngây ra', ten: 'ai hỏi gì cũng ngây ra, cười, dạ', ...NHA_NGAY, tam: {mat: NHA}, phong: [1.9, 1.98],
    doi: {nha: {cam: {P: null}}}, nguoi: {nha: {bieu: 'cuoiGuong', nhin: 0}}}),
  dungNoi({neo: 'Chuyện này tôi chỉ nói', ten: 'tôi không ngốc', ...NHA_NGAY, tam: {mat: NHA}, phong: [2.2, 2.35], cang: true,
    nguoi: {nha: {bieu: 'dutKhoat', nhin: 0}}, them: [chu('TÔI KHÔNG NGỐC.', 0.9, 2.2, 960, 180, 76, -2)]}),
  hoiUc({kieu: 'bong', neo: 'Tôi nhận ra từ năm lên bảy', ten: 'người ngốc là người duy nhất không bị ai tính toán', quanh: NHA, dx: 380, dy: -200, r: 190, tam: [NHA], phong: [1.2, 1.26],
    noi: <NhaLenBay />, tuBong: 0.3, nguoi: {nha: {bieu: 'nghiNgo', nhin: 0.4}}, them: [DEN_SANG]}),
  canVat({neo: 'Và dưới đống rơm của tôi', ten: 'cái bọc: hai triệu, giấy báo trúng tuyển, đôi giày', nen: 'nha-que', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <BocVai />}]}),
  dungNoi({neo: 'Ngày mười tám tuổi, tôi sẽ đi', ten: 'ngày mười tám tuổi tôi sẽ đi', ...NHA_NGAY, tam: [NHA], phong: [1.25, 1.32],
    nguoi: {nha: {nhin: -1, bieu: 'dutKhoat'}}, them: [DEN_SANG]}),
  dungNoi({neo: 'Sáng nay, tôi nhìn khoảng da trắng', ten: 'cái bọc đã thành đồ vô dụng', ...NHA_NGAY, tam: {mat: NHA}, phong: [2.0, 2.15],
    nguoi: {nha: {bieu: 'buon', nhin: -0.5, nhinY: 0.5}}}),
];
export const Canh3: React.FC = () => <CanhNhip dan={DAN3} nhip={NHIP3} />;

// ======================================================================== cảnh 4: rửa bát bên giếng, ba việc, bà dì Lục nâng cằm "để dành"
const DAN4: DanCanh = {
  nen: 'gieng', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    me: {vai: 'ld002-me', x: 700, h: 1, an: true, cam: {T: <BeTrongTay />}},
    nha: {vai: 'ld002-nha', x: 900, tu: 'xom', h: 1},
    luc: {vai: 'ld002-di-luc', x: 1200, h: -1, an: true},
  },
};

// @@canh 4
export const NHIP4: Nhip[] = [
  dungNoi({neo: 'Sau bữa sáng, mẹ bế em Út', ten: 'mẹ bế em Út vào buồng, đóng cửa', ...NHA_NGAY, an: [NHA], tam: [ME], phong: [1.15, 1.2],
    doi: {me: {an: false}}, nguoi: {me: {nhin: 1, tayT: 70, tayP: 70, di: {x: 1250, tu: 0.3}}}, chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Tôi ra giếng rửa bát', ten: 'ra giếng rửa bát, nước lạnh buốt, vừa cọ vừa tính', tam: [940, 760], phong: [1.25, 1.3],
    doi: {me: {an: true}}, nguoi: {nha: {nhin: 1, nhinY: 0.8, bieu: 'lo', tayP: [[0, 40], [0.5, 20], [1.0, 40], [1.5, 20], [2.0, 40]], tayT: 30}}}),
  canMat({neo: 'Sáng nay là em Ba', ten: 'sáng nay là em Ba', ai: NHA, phong: [2.0, 2.06],
    nguoi: {nha: {bieu: 'lo', nhin: 0.5, nhinY: 0.6}}, them: [chu('SÁNG NAY: EM BA', 0.1, 1.2, 960, 190, 64, -2)]}),
  canMat({neo: 'Tối nay là em Tư', ten: 'tối nay là em Tư', ai: NHA, phong: [2.08, 2.14],
    nguoi: {nha: {bieu: 'lo', nhin: 0.5, nhinY: 0.6}}, them: [chu('TỐI NAY: EM TƯ', 0.1, 1.2, 960, 190, 64, -2)]}),
  canMat({neo: 'Mẹ nói thẳng trước mặt tôi', ten: 'bà tin tôi đủ ngốc để không làm gì', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: 'nghiNgo', nhin: 0.5}}}),
  dungNoi({neo: 'Tôi có đúng một ngày', ten: 'tôi có đúng một ngày', tam: [NHA], phong: [1.35, 1.4],
    nguoi: {nha: {nhin: 0, bieu: 'dutKhoat', tayP: 20}}, them: [chu('MỘT NGÀY', 0.1, 1.2, 1400, 260, 84, 3)]}),
  canVat({neo: 'Việc thứ nhất, biết bà dì Lục', ten: 'ba việc: biết bà dì Lục làm gì, đưa em Tư đi, việc thứ tư', nen: 'gieng', phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <BaViec hien={[6, 114, 210]} />}]}),
  canVat({neo: 'Có một cái bóng đổ lên mặt nước', ten: 'một cái bóng đổ lên mặt nước trong chậu', nen: 'gieng', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <ChauNuoc bong />}]}),
  canMat({neo: 'Tôi không quay lại', ten: 'tôi không quay lại', ai: NHA, phong: [2.2, 2.3], cang: true,
    nguoi: {nha: {bieu: 'so', nhin: 0.5, nhinY: 0.6, run: true}}}),
  dungNoi({neo: 'Một bàn tay khô, lạnh', ten: 'bàn tay khô lạnh nâng cằm tôi từ phía sau', tam: [NHA, LUC], phong: [1.3, 1.36], cang: true,
    doi: {luc: {an: false}}, nguoi: {luc: {nhin: -1, nhinY: 0.5, toi: {T: [960, 640]}}, nha: {nhin: 0, nhinY: -0.5, bieu: 'so', run: true}}}),
  canVat({neo: 'Ngón tay bà dì Lục dài và nhẵn', ten: 'ngón tay dài nhẵn, mùi dầu sen', nen: 'gieng', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TayDiLuc />}],
    them: [{loai: 'mui', tu: 0.5, x0: 1250, y0: 560, x1: 1000, y1: 420, mau: 'rgba(230,200,120,0.85)', day: 9, so: 3}]}),
  canMat({neo: 'Bà xoay mặt tôi sang trái', ten: 'xoay mặt tôi sang trái rồi sang phải', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: 'cuoiGuong', nhin: -1, liec: [[0, -1], [0.9, 1]]}}}),
  canMat({neo: 'Bà nhìn trán tôi', ten: 'nhìn trán, sống mũi, đôi môi nứt nẻ', ai: LUC, phong: [2.1, 2.25],
    nguoi: {luc: {bieu: 'thuong', nhin: -1, nhinY: [[0, -0.6], [1.4, 0], [2.8, 0.6]]}}}),
  canMat({neo: 'Tim tôi đập mạnh', ten: 'tim đập mạnh sợ bà nghe thấy', ai: NHA, phong: [2.3, 2.4], cang: true,
    nguoi: {nha: {bieu: 'cuoiGuong', nhin: 0, run: true}}, them: [{loai: 'mach', tu: 0}]}),
  canMat({neo: 'Tôi giữ đôi mắt ngây ra', ten: 'giữ mắt ngây ra, cười ngờ nghệch', ai: NHA, phong: [2.2, 2.25],
    nguoi: {nha: {bieu: 'cuoiGuong', nhin: 0}}}),
  dungNoi({neo: 'Con bé này, bà nói', ten: 'mặt nhẵn, mượn không được', tam: [NHA, LUC], phong: [1.35, 1.42],
    nguoi: {luc: {nhin: -1, nhinY: 0.5, toi: {T: [960, 640]}, noi: ['Con bé này, bà nói']}, nha: {nhin: 0, bieu: 'cuoiGuong'}}}),
  dungNoi({neo: 'Bà buông tay tôi ra', ten: 'bà buông tay', tam: [NHA, LUC], phong: [1.3, 1.34],
    nguoi: {luc: {nhin: -1, tayT: [[0, 60], [0.5, 8]]}, nha: {nhin: 0, bieu: 'lo'}}}),
  canMat({neo: 'Ngón tay bà để lại một vệt lạnh', ten: 'một vệt lạnh trên cằm', ai: NHA, phong: [2.2, 2.3],
    nguoi: {nha: {bieu: 'so', nhin: 0.3, nhinY: 0.5}}}),
  canMat({neo: 'Để dành, bà nói', ten: 'để dành', ai: LUC, phong: [2.3, 2.5], cang: true,
    nguoi: {luc: {bieu: 'cuoiGan', nhin: -0.8, noi: ['Để dành, bà nói']}}, them: [chu('ĐỂ DÀNH.', 0.2, 1.6, 960, 190, 90, -3)]}),
  dungNoi({neo: 'Tôi giữ nụ cười ngốc', ten: 'giữ nụ cười ngốc đến khi bóng bà khuất', tam: [NHA], phong: [1.2, 1.26],
    nguoi: {luc: {di: {x: 2200, tu: 0.2, den: 2.0}}, nha: {nhin: 1, bieu: 'cuoiGuong'}}}),
  canMat({neo: 'Rồi tôi nhổ nó đi', ten: 'nhổ nụ cười đi như nhổ hạt sen đắng', ai: NHA, phong: [2.1, 2.25],
    doi: {luc: {an: true}}, nguoi: {nha: {bieu: 'dutKhoat', nhin: 0}}, chuyen: {ra: 'den', dai: 0.8}}),
];
export const Canh4: React.FC = () => <CanhNhip dan={DAN4} nhip={NHIP4} mo={[false, true]} />;
