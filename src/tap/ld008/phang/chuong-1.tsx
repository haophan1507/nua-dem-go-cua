// Chương 1 ld008 (Mâm thứ tư), cảnh 1–7, dựng bằng bộ khuôn nhịp (src/hoat-hinh/phang/nhip.tsx, khuon.tsx).
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, và mỗi cảnh mở bằng dòng đánh dấu `// @@canh N`.
// Giấu tới chương sau: cái hốc chỉ là một khoảng tối, không vẽ gì bên trong; tiếng "bên" của bà không giải thích.
import React from 'react';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {SANG} from '../../../hoat-hinh/phang/anh-sang';
import {CanhNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import './vai-ld008';
import {
  BaAnhTho, BaiViCan, BaiViNho, BaNhang, BatChao, BongBo, CaiHoc, ChanBa, DepRoi, GauLan, KhanDuoiCot, KhanHut, MamHaiBat, MamNguoiTa, MamNho, MuaTat, MunCua, NganTu,
  NhangNho, OngDua, PhetMoHanh, SoDua, Svg, TayNamAo, Thia, XoiGac,
} from './do-ld008';
import {DEN_HIEN, HIEN, HOC, NEM} from './nen-ld008';

const Y = 1010;
const NGAN = 'ngan', BA = 'ba', BO = 'bo', ME = 'me', BE = 'be';
const chu = (c: string, tu: number, den: number, x = 960, y = 180, co = 72, xoay = -3): Them => ({loai: 'chu', chu: c, tu, den, x, y, co, xoay});
const SANG_HIEN = {...SANG.denBan, nguon: DEN_HIEN};
const SANG_BUONG = {...SANG.denBan, nguon: [1500, 216] as [number, number]};
const MUA_TAT: Them = {loai: 'C', C: MuaTat};
const node = (n: React.ReactNode) => ({loai: 'node' as const, node: n});

// Một nhịp dùng dàn cảnh khác với cảnh chứa nó (cắt sang chỗ khác rồi quay lại). Nhịp này không được có `doi`; `anhSang` khai ở nhịp.
const o = (d: DanCanh, n: Nhip): Nhip => { const C = n.C; return {...n, anhSang: n.anhSang ?? d.anhSang ?? null, nguoi: undefined, C: (p) => <C {...p} dan={d} nhip={n} />}; };

// ---------------------------------------------------------------- các dàn cảnh dùng lại
const BEP: DanCanh = {nen: 'bep', gio: 'chieu', y: Y, s: 1.2, nguoi: {ngan: {vai: 'ld008-ngan', x: 1130, h: 1, cam: {P: 'muoi'}}}};
const HIEN_CHIEU: DanCanh = {nen: 'ld008-hien', gio: 'chieu', y: HIEN, s: 1, nguoi: {ngan: {vai: 'ld008-ngan', x: 960, h: 0}}};
const HIEN_MUA: DanCanh = {
  nen: 'ld008-hien', gio: 'dem', thoiTiet: 'mua', y: HIEN, s: 1, anhSang: SANG_HIEN,
  nguoi: {ngan: {vai: 'ld008-ngan', x: 960, h: 0}},
  vat: {
    mam: {C: () => <MamNho />, x: 1180, y: HIEN + 14, truoc: true}, vi: {C: () => <BaiViNho />, x: 1330, y: HIEN + 8}, nhang: {C: () => <NhangNho />, x: 1040, y: HIEN + 18, truoc: true, an: true},
  },
};
const buong = (nguoi: DanCanh['nguoi'], gio: 'ngay' | 'chieu' | 'dem' = 'chieu'): DanCanh => ({
  nen: 'ld008-buong', gio, y: Y, s: 1.2, anhSang: gio === 'ngay' ? undefined : SANG_BUONG,
  nguoi: {ba: {vai: 'ld008-ba', x: 1010, y: NEM + 6, tu: 'bet', h: 0, bieu: 'liet'}, ...nguoi},
  vat: {chan: {C: ChanBa, x: 1030, y: NEM + 34, truoc: true}},
});

// ======================================================================== cảnh 1: ba người mất, đọc mâm cơm nhà người ta
// @@canh 1
export const NHIP1: Nhip[] = [
  canVat({neo: 'Nhà tôi một năm làm', ten: 'ba ảnh thờ, chỗ thứ tư để trống', phong: [1.0, 1.05], tam: [1100, 540], vat: [node(<BaAnhTho />)],
    them: [chu('BỐN ĐÁM GIỖ', 0.5, 3.0, 640, 130, 84), chu('BA NGƯỜI MẤT', 1.8, 3.0, 1330, 150, 84, 3)]}),
  canVat({neo: 'Cụ ông tháng Giêng', ten: 'ba ảnh sáng lên lần lượt', phong: [1.05, 1.1], tam: [1100, 540], vat: [node(<BaAnhTho sang={[2, 24, 48]} ten />)]}),
  dungNoi({neo: 'Tôi nấu cỗ thuê', ten: 'Ngần đứng bếp nấu cỗ', tam: [1260, 640], phong: [1.12, 1.2],
    nguoi: {ngan: {nhin: 0.7, nhinY: 0.4, tayP: [[0, 58], [0.6, 76], [1.2, 58], [1.8, 76], [2.4, 58], [3, 76]], bieu: 'thuong'}}}),
  canVat({neo: 'Mâm nào thịt thái mỏng', ten: 'mâm người già: thịt mỏng, canh nhừ', phong: [1.04, 1.14], vat: [node(<MamNguoiTa kieu="gia" />)]}),
  canVat({neo: 'Mâm nào có chén rượu', ten: 'mâm ông hay uống', phong: [1.0, 1.05], vat: [node(<MamNguoiTa kieu="ruou" />)]}),
  canVat({neo: 'Mâm nào có chén rượu', lech: 2.0, ten: 'chén rượu đầy hơn chén nước chấm', phong: [1.55, 1.75], tam: [1040, 680], vat: [node(<MamNguoiTa kieu="ruou" />)]}),
];
export const Canh1: React.FC = () => <CanhNhip dan={BEP} nhip={NHIP1} mo={[true, false]} />;

// ======================================================================== cảnh 2: mâm thứ tư
const mamTrenHien = {mam: {C: () => <MamNho />, x: 1000, y: HIEN + 14, truoc: true}};
const BA_BE: DanCanh = {...HIEN_CHIEU, nguoi: {ba: {vai: 'ld008-ba', x: 760, tu: 'bet', h: 0}, be: {vai: 'ld008-ngan-be', x: 1230, h: -1}}, vat: mamTrenHien};
const BA_NAU: DanCanh = {...BEP, nguoi: {ba: {vai: 'ld008-ba', x: 1130, h: 1, cam: {P: 'muoi'}}, be: {vai: 'ld008-ngan-be', x: 560, h: 1}}};
const BA_LUNG: DanCanh = {nen: 'ld008-nhin-ra', gio: 'chieu', y: 1030, s: 1.15, nguoi: {ba: {vai: 'ld008-ba', x: 820, lung: true}}, vat: {mam: {C: () => <MamNho s={1.5} />, x: 1180, y: 960}}};
const NHA_CU: DanCanh = {nen: 'nha-que', gio: 'ngay', y: Y, s: 1.2, nguoi: {be: {vai: 'ld008-ngan-be', x: 860, h: 1, cam: {P: 'choiRom'}}}};
const CA_NHA: DanCanh = {nen: 'nha-que', gio: 'chieu', y: Y, s: 1.2, nguoi: {ngan: {vai: 'ld008-ngan', x: 520, h: 1}, bo: {vai: 'ld008-bo', x: 960, h: 0}, me: {vai: 'ld008-me', x: 1400, h: -1}}};
const HOI_ME: DanCanh = {...BEP, gio: 'ngay', nguoi: {me: {vai: 'ld008-me', x: 1120, h: -1}, be: {vai: 'ld008-ngan-be', x: 740, h: 1}}};

// @@canh 2
export const NHIP2: Nhip[] = [
  canMat({neo: 'Vậy mà mâm giỗ thứ tư', ten: 'mâm của nhà mình thì không đọc được', ai: NGAN, phong: [1.85, 1.98], nguoi: {ngan: {bieu: 'nghiNgo', nhin: 0.3, nhinY: 0.6}}}),
  dungNoi({neo: 'Mâm ấy cúng vào', ten: 'hiên nhà chiều hai mươi hai tháng Tám', an: [NGAN], tam: [960, 600], phong: [1.0, 1.05], them: [chu('22 THÁNG TÁM ÂM LỊCH', 0.2, 2.3, 960, 250, 80)]}),
  o(BA_NAU, dungNoi({neo: 'Bà nội tự tay nấu', ten: 'bà nấu, không cho ai động vào', tam: [900, 640], phong: [1.05, 1.12],
    nguoi: {ba: {nhin: 0.6, nhinY: 0.5, tayP: [[0, 58], [0.7, 74], [1.4, 58]], bieu: 'dutKhoat'}, be: {nhin: 1, nhinY: -0.3, tayP: [[0, 40], [1, 20]]}}})),
  o({...HIEN_CHIEU, nguoi: {ba: {vai: 'ld008-ba', x: 960, h: 0, cam: {P: <g transform="translate(-100 6)"><MamNho s={0.86} /></g>}}}}, dungNoi({neo: 'Bà không đặt lên bàn thờ', ten: 'bà bưng mâm ra hiên', tam: [960, 640], phong: [1.12, 1.2],
    nguoi: {ba: {di: {x: 1040, tu: 0, den: 1.4}, nhin: 0, nhinY: 0.4, tayP: 34, tayT: 34}}})),
  o(BA_LUNG, dungNoi({neo: 'Bà không đặt lên bàn thờ', lech: 1.7, ten: 'mâm quay mặt về phía sông', tam: [1000, 620], phong: [1.0, 1.05]})),
  canVat({neo: 'Trên mâm có một đĩa', ten: 'mâm hai bát nhìn từ trên', phong: [1.0, 1.05], tam: [960, 560], vat: [node(<MamHaiBat moc={[6, 52, 88, 112, 134]} />)]}),
  canVat({neo: 'Đũa ngắn thì phải là', ten: 'đôi đũa ngắn', phong: [1.5, 1.62], tam: [1240, 680], vat: [node(<MamHaiBat noi="ngan" />)]}),
  o(HOI_ME, dungNoi({neo: 'Nhưng nhà tôi chưa từng', ten: 'hỏi mẹ, mẹ bảo không', tam: [ME, BE], phong: [1.22, 1.28],
    nguoi: {be: {nhin: 1, nhinY: -0.6, bieu: 'nghiNgo', noi: [['Nhưng nhà tôi', 1.6, -1]]}, me: {nhin: -1, nhinY: 0.5, bieu: 'thuong', liec: [[0, -1], [2.5, -1], [2.8, -0.2], [3.1, -1]], tayT: [[0, 8], [2.6, 34], [3.4, 20]]}}})),
  canVat({neo: 'Còn đôi đũa dài', ten: 'đôi đũa dài', phong: [1.4, 1.48], tam: [860, 720], vat: [node(<MamHaiBat noi="dai" />)]}),
  o({...BA_BE, nguoi: {ba: {vai: 'ld008-ba', x: 760, tu: 'bet', h: 1}}}, dungNoi({neo: 'Còn đôi đũa dài', lech: 1.8, ten: 'bà ngồi ăn cùng cho người ta đỡ tủi', tam: [880, 680], phong: [1.3, 1.36],
    nguoi: {ba: {nhin: 0.8, nhinY: 0.7, bieu: 'buon'}}})),
  o(BA_BE, dungNoi({neo: 'Có năm tôi hỏi thẳng', ten: 'Ngần bé hỏi bà cúng ai', tam: [980, 660], phong: [1.25, 1.3],
    nguoi: {be: {nhin: -1, noi: ['Có năm tôi hỏi thẳng'], bieu: 'nghiNgo'}, ba: {nhin: 0.7, nhinY: 0.6}}})),
  o(BA_BE, canMat({neo: 'Bà không đáp', ten: 'bà không đáp, nhìn ra sông', ai: BA, phong: [2.0, 2.1], nguoi: {ba: {nhin: 0, bieu: [[0, 'buon'], [1.4, 'dutKhoat']]}}})),
  o(BA_BE, canMat({neo: 'Giỗ thứ tư, không', ten: 'giỗ thứ tư, không ai được gọi tên bố', ai: BA, phong: [2.1, 2.2], cang: true, dich: [0, -50],
    nguoi: {ba: {nhin: 0, bieu: 'dutKhoat', noi: ['Giỗ thứ tư, không']}}, them: [chu('GIỖ THỨ TƯ', 0, 2.3, 960, 130, 96, -2), chu('KHÔNG AI ĐƯỢC GỌI TÊN BỐ', 0.7, 2.3, 960, 950, 96, -2)]})),
  o(NHA_CU, dungNoi({neo: 'Tôi nghe câu ấy từ bé', ten: 'nghe từ bé nên thấy bình thường', tam: [BE], phong: [1.2, 1.3],
    nguoi: {be: {di: {x: 1060, tu: 0.2, den: 3.6}, nhin: 0.6, nhinY: 0.6, tayP: [[0, 20], [0.5, 40], [1, 20], [1.5, 40], [2, 20], [2.5, 40], [3, 20]], bieu: 'vui'}}})),
  o(NHA_CU, canMat({neo: 'Mà có kiêng cũng chẳng', ten: 'kiêng cũng chẳng khó gì', ai: BE, phong: [1.8, 1.86], nguoi: {be: {nhin: 0, bieu: 'vui'}}})),
  o(CA_NHA, dungNoi({neo: 'Tôi gọi bố là bố', ten: 'bố ơi, mình ơi, chẳng ai gọi tên', tam: [960, 640], phong: [1.0, 1.05],
    nguoi: {ngan: {nhin: 1, bieu: 'vui', noi: [['Tôi gọi bố là bố', 0, -3.1]]}, me: {nhin: -1, bieu: 'vui', noi: [['Tôi gọi bố là bố', 1.1, -2]]}, bo: {nhin: 0, bieu: 'vui', liec: [[0, -1], [1.0, -1], [1.3, 1], [2.6, 1], [2.9, 0]]}},
    them: [chu('Bố ơi!', 0.1, 1.9, 520, 330, 78, -5), chu('Mình ơi!', 1.2, 3.0, 1400, 330, 78, 5)]})),
];
export const Canh2: React.FC = () => <CanhNhip dan={HIEN_CHIEU} nhip={NHIP2} />;

// ======================================================================== cảnh 3: bà chỉ còn một tiếng
const KhanLau: React.FC = () => <path d="M -30 -14 Q -10 -26 16 -18 Q 34 -8 26 12 Q 4 26 -22 16 Q -36 4 -30 -14 Z" fill="#f1ece0" stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" />;
const DAN3 = buong({ngan: {vai: 'ld008-ngan', x: 590, h: 1, cam: {T: <BatChao />, P: <Thia />}}, bo: {vai: 'ld008-bo', x: 1620, h: -1, an: true}});
const LU: DanCanh = {nen: 'ld008-nhin-ra', gio: 'ngay', thoiTiet: 'mua', y: 1030, nguoi: {}};
const GIENG: DanCanh = {nen: 'gieng', gio: 'ngay', y: Y, nguoi: {}, vat: {gau: {C: GauLan, x: 1150, y: 960}, dep: {C: () => <DepRoi />, x: 740, y: 980}}};

// @@canh 3
export const NHIP3: Nhip[] = [
  o(LU, dungNoi({neo: 'Cho đến mùa nước năm ngoái', ten: 'mùa nước, mưa trên vườn chuối và sông', tam: [960, 540], phong: [1.0, 1.05]})),
  o(GIENG, dungNoi({neo: 'Một buổi sáng bà ngã', ten: 'bờ giếng: gàu lăn, đôi dép tuột', tam: [960, 800], phong: [1.15, 1.25]})),
  dungNoi({neo: 'Một buổi sáng bà ngã', lech: 1.9, ten: 'bà nằm buồng, liệt nửa người', an: [NGAN, BO], tam: [BA], phong: [1.12, 1.24], nguoi: {ba: {nhin: 0, nhinY: 0.2}}}),
  dungNoi({neo: 'Bà vẫn nhận ra cả nhà', ten: 'vẫn nhận ra cả nhà, đòi uống nước', tam: [BA, NGAN], phong: [1.12, 1.18], doi: {ngan: {cam: {T: null, P: 'chenNuoc'}}},
    nguoi: {ba: {nhin: -1, tayT: [[0, 8], [1, 8], [1.6, 58], [3, 50]]}, ngan: {nhin: 1, tayP: 48, bieu: 'thuong'}}}),
  canMat({neo: 'Một tháng trời', ten: 'một tháng trời, đúng một tiếng', ai: BA, phong: [1.9, 1.98], nguoi: {ba: {nhin: 0.2, bieu: 'liet'}}}),
  canMat({neo: 'Bên…', ten: 'bên… bên…', ai: BA, phong: [2.05, 2.2], nguoi: {ba: {nhin: 0.4, bieu: 'liet', noi: ['Bên…', 'bên…#2']}}}),
  dungNoi({neo: 'Chiều hai mươi hai tháng', ten: 'bón cháo cho bà, bố đi làm về', tam: [1080, 640], phong: [1.0, 1.05], doi: {ngan: {cam: {T: <BatChao />, P: <Thia />}}, bo: {an: true, x: 1830}},
    nguoi: {ngan: {nhin: 1, tayT: 36, tayP: [[0, 40], [0.6, 62], [1.4, 62], [1.9, 40]]}, ba: {nhin: -0.7}, bo: {di: {x: 1430, tu: 1.4, den: 3.0, vao: true}, bieu: 'vui', nhin: -1}}}),
  canMat({neo: 'Bố tôi làm thợ mộc', ten: 'bố thợ mộc, mùn cưa rơi theo', ai: BO, phong: [1.45, 1.52], dich: [0, 90], giu: true, nguoi: {bo: {nhin: -0.7, bieu: 'vui', tayP: [[0, 8], [0.7, 50], [1.1, 30], [1.5, 50], [2, 8]]}}, them: [{loai: 'C', C: MunCua}]}),
  dungNoi({neo: 'Bà nhìn thấy bố', ten: 'bà gạt cái thìa ra', tam: [BA, NGAN], phong: [1.22, 1.28],
    nguoi: {ba: {nhin: 1, tayT: [[0, 10], [0.5, 10], [0.8, 84], [1.2, 60], [1.8, 20]], giat: [0.6]}, ngan: {nhin: 1, bieu: 'lo', tayT: 34, tayP: [[0, 62], [0.8, 62], [1.0, 20]], giat: [0.85]}}}),
  canVat({neo: 'Bàn tay còn cử động', ten: 'tay bà nắm chặt vạt áo bố', phong: [1.0, 1.1], tam: [860, 620], vat: [node(<TayNamAo />)]}),
  canMat({neo: 'Bên…', ten: 'bà nhìn bố: bên… bên…', ai: BA, phong: [2.0, 2.12], nguoi: {ba: {nhin: 1, bieu: 'liet', noi: ['Bên…', 'bên…#2'], run: true}}}),
  dungNoi({neo: 'Bà muốn nằm sang', ten: 'bà muốn nằm sang bên này ạ', tam: [BA, BO], phong: [1.24, 1.3], nguoi: {bo: {nhin: -1, nhinY: 0.3, cui: 0.35, noi: [['Bà muốn nằm sang', 0, -0.4]], bieu: 'thuong'}, ba: {nhin: 1, tayP: 66}}}),
  canMat({neo: 'Bà lắc đầu', ten: 'bà lắc đầu, mắt không rời bố', ai: BA, phong: [2.2, 2.4], cang: true, nguoi: {ba: {nhin: 0.8, bieu: 'liet', liec: [[0, 1], [2, 1]]}}}),
  canMat({neo: 'Tôi nhẩm lại ngày', ten: 'Ngần nhẩm lại ngày', ai: NGAN, phong: [1.8, 1.86], nguoi: {ngan: {bieu: [[0, 'nghiNgo'], [0.8, 'buon']], nhin: 0.2, nhinY: [[0, -0.7], [0.8, 0]]}}}),
  hoiUc({kieu: 'bong', neo: 'Bà nhớ mâm cơm', ten: 'bà nhớ mâm cơm bên hiên', quanh: NGAN, tam: [700, 560], phong: [1.05, 1.1], dx: -330, dy: -210, r: 200, tuBong: 0, noi: <svg width={400} height={400} viewBox="0 0 400 400" style={{position: 'absolute', left: 0, top: 0}}><rect width={400} height={400} fill="#a8745c" /><g transform="translate(200 268) scale(1.5)"><MamNho /></g></svg>,
    an: [BO], nguoi: {ngan: {bieu: 'buon', nhin: 1}, ba: {nhin: -0.6}}}),
  dungNoi({neo: 'Để cháu làm cho', ten: 'để cháu làm cho, bà cứ yên tâm', an: [BO], tam: [BA, NGAN], phong: [1.22, 1.28], doi: {ngan: {cam: {T: null, P: null}}},
    nguoi: {ngan: {nhin: 1, bieu: 'vui', noi: [['Để cháu làm cho', 0, -0.4], 'Bà cứ yên tâm'], tayP: [[0, 8], [0.6, 44]]}, ba: {nhin: -1, bieu: 'liet'}}}),
  dungNoi({neo: 'Tôi lau miệng cho bà', ten: 'lau miệng cho bà', an: [BO], tam: [BA, NGAN], phong: [1.34, 1.36], doi: {ngan: {x: 690, cam: {P: <KhanLau />}}},
    nguoi: {ngan: {nhin: 1, nhinY: 0.2, tayP: [[0, 112], [0.4, 120], [0.8, 112], [1.2, 120]], bieu: 'thuong'}, ba: {nhin: -0.6, bieu: 'liet'}}}),
  canMat({neo: 'Bà ứa nước mắt', lech: 0.5, ten: 'bà ứa nước mắt', ai: BA, phong: [2.1, 2.3], nguoi: {ba: {nhin: -0.3, bieu: [[0, 'liet'], [0.1, 'lietKhoc']]}}}),
];
export const Canh3: React.FC = () => <CanhNhip dan={DAN3} nhip={NHIP3} />;

// ======================================================================== cảnh 4: cơm cháy, đũa ngắn
const DAN4: DanCanh = {...BEP, nguoi: {ngan: {vai: 'ld008-ngan', x: 1130, h: 1}, bo: {vai: 'ld008-bo', x: 330, h: 1, an: true}}};
const ComChay: React.FC = () => <g><path d="M -22 -10 Q -8 -22 12 -16 Q 28 -8 22 6 Q 4 16 -16 8 Z" fill="#d99a45" stroke="#1b1414" strokeWidth={4.5} strokeLinejoin="round" /><path d="M -10 -6 h 7 M 6 -8 h 7 M -2 4 h 7" stroke="#4f8f3a" strokeWidth={4} strokeLinecap="round" /></g>;

// @@canh 4
export const NHIP4: Nhip[] = [
  canVat({neo: 'Tôi cạy cơm cháy', ten: 'phết mỡ hành lên cơm cháy', phong: [1.0, 1.06], vat: [node(<PhetMoHanh />)]}),
  dungNoi({neo: 'Bố đi ngang qua cửa bếp', ten: 'bẻ cho bố một miếng, bố xua tay', tam: [860, 640], phong: [1.12, 1.18], doi: {ngan: {cam: {T: <ComChay />}}},
    nguoi: {bo: {di: {x: 740, tu: 0, den: 1.2, vao: true}, nhin: 1, bieu: [[0, 'thuong'], [1.6, 'cuoiGuong']], tayP: [[0, 8], [1.5, 8], [1.7, 76], [1.95, 58], [2.2, 78], [2.45, 58], [2.7, 74]]}, ngan: {nhin: -1, bieu: 'vui', tayT: [[0, 20], [0.9, 72]]}}}),
  canMat({neo: 'Từ bé đến giờ', ten: 'chưa thấy bố ăn cơm cháy bao giờ', ai: BO, phong: [1.85, 1.98], nguoi: {bo: {nhin: -0.5, nhinY: 0.5, bieu: 'cuoiGuong'}}}),
  canVat({neo: 'Đũa ngắn nằm sẵn', ten: 'đũa ngắn trắng tinh như mới vót', phong: [1.0, 1.12], tam: [980, 560], vat: [node(<OngDua />)]}),
  canVat({neo: 'Tôi so cho bằng đầu', ten: 'so đũa, đặt cạnh đôi đũa dài', phong: [1.0, 1.05], vat: [node(<SoDua />)]}),
  o({...HIEN_CHIEU, gio: 'dem', anhSang: SANG_HIEN, nguoi: {ngan: {vai: 'ld008-ngan', x: 960, h: 0, cam: {P: <g transform="translate(-100 6)"><MamNho s={0.86} /></g>}}}}, dungNoi({neo: 'Tôi so cho bằng đầu', lech: 1.8, ten: 'bưng mâm ra hiên', tam: [1000, 620], phong: [1.1, 1.16],
    nguoi: {ngan: {di: {x: 1060, tu: 0, den: 1.3}, nhin: 0, nhinY: 0.4, tayP: 34, tayT: 34}}})),
];
export const Canh4: React.FC = () => <CanhNhip dan={DAN4} nhip={NHIP4} />;

// ======================================================================== cảnh 5: bày mâm đêm mưa
const NHIN_RA_DEM: DanCanh = {nen: 'ld008-nhin-ra', gio: 'dem', thoiTiet: 'mua', y: 1030, s: 1.15, anhSang: {...SANG.denVang, huong: [0, 1]}, nguoi: {ngan: {vai: 'ld008-ngan', x: 620, lung: true}}};
const BA_KHAN: DanCanh = {...HIEN_CHIEU, gio: 'dem', anhSang: SANG_HIEN, nguoi: {ba: {vai: 'ld008-ba', x: 760, tu: 'quy', h: 1}}, vat: {...mamTrenHien, nhang: {C: () => <NhangNho />, x: 1190, y: HIEN + 14, truoc: true}}};
const NAM_NGHE: DanCanh = {...buong({}, 'dem'), nguoi: {be: {vai: 'ld008-ngan-be', x: 1010, y: NEM + 6, tu: 'bet', h: 1}}};

// @@canh 5
export const NHIP5: Nhip[] = [
  dungNoi({neo: 'Trời đổ mưa từ chập tối', ten: 'hiên đêm mưa', doi: {vi: {an: true}}, tam: [960, 560], phong: [1.0, 1.03], nguoi: {ngan: {nhin: 0, nhinY: -0.4}}}),
  dungNoi({neo: 'Hiên nhà tôi xây cao', ten: 'hiên xây cao, bên dưới có cái hốc', tam: [960, 640], tam1: [HOC.x, 900], phong: [1.1, 1.5], nguoi: {ngan: {nhin: 0}}}),
  canVat({neo: 'Hiên nhà tôi xây cao', lech: 3.4, ten: 'Ngần bé trốn ngủ trưa trong hốc', phong: [1.0, 1.06], tam: [980, 700], vat: [node(<CaiHoc be />)]}),
  o(NHIN_RA_DEM, dungNoi({neo: 'Đứng trên hiên nhìn ra', ten: 'vườn chuối, bờ đê, bên kia là sông', tam: [700, 760], tam1: [1060, 480], phong: [1.1, 1.22]})),
  o({...NHIN_RA_DEM, nguoi: {}}, dungNoi({neo: 'Mùa này nước lên', ten: 'nước sông chảy ầm ì', tam: [1000, 540], phong: [1.75, 1.9]})),
  canVat({neo: 'Tôi bày xong thì vào', ten: 'ngăn tủ của bà, bọc khăn đỏ', phong: [1.0, 1.12], tam: [960, 560], vat: [node(<NganTu />)]}),
  dungNoi({neo: 'Mọi năm bà cứ để', ten: 'để nguyên khăn, dựng tựa chân cột', doi: {vi: {an: false}, ngan: {x: 960, tu: 'xom', h: 1}}, tam: [1100, 690], phong: [1.32, 1.38], nguoi: {ngan: {nhin: 1, nhinY: 0.6, tayP: [[0, 60], [1.4, 40]], bieu: 'thuong'}}}),
  canVat({neo: 'Mọi năm bà cứ để', lech: 2.9, ten: 'bọc khăn đỏ sau hai cái bát', phong: [1.0, 1.08], tam: [1000, 700], vat: [node(<KhanDuoiCot />)]}),
  canVat({neo: 'Tôi thắp ba nén nhang', ten: 'thắp ba nén nhang', phong: [1.0, 1.04], locNen: 'brightness(0.5)', vat: [node(<BaNhang thap />)]}),
  canMat({neo: 'Đến lúc phải khấn', lech: 0.7, ten: 'không biết khấn thế nào', ai: NGAN, phong: [1.9, 2.0], doi: {nhang: {an: false}, ngan: {x: 860, tu: 'quy'}}, nguoi: {ngan: {nhin: 0.4, nhinY: 0.5, bieu: 'buon'}}}),
  o(NAM_NGHE, dungNoi({neo: 'Hồi nhỏ, tôi từng nằm', ten: 'hồi nhỏ nằm trong buồng nghe', tam: [BE], phong: [1.2, 1.28], nguoi: {be: {nhin: 1, bieu: 'thuong', liec: [[0, 0], [0.8, 1]]}}})),
  o(BA_KHAN, dungNoi({neo: 'Bà nói rất khẽ', ten: 'bà khấn rất khẽ: về ăn đi con', tam: [900, 680], phong: [1.3, 1.36], nguoi: {ba: {nhin: 0.6, nhinY: 0.5, bieu: 'buon', noi: [['Bà nói rất khẽ', 0.8]], tayT: 40, tayP: 40}}})),
  o(BA_KHAN, canMat({neo: 'Nhưng lần nào trước', ten: 'trước chữ về bà im đi một lúc', ai: BA, phong: [1.9, 2.05], dich: [0, -30], nguoi: {ba: {nhin: 0.4, nhinY: 0.4, bieu: 'coNen'}}, them: [{loai: 'C', C: KhanHut}]})),
  dungNoi({neo: 'Tôi nấu cỗ cho bao', ten: 'nghe người ta khấn đã nhiều', tam: [1010, 660], phong: [1.18, 1.26], nguoi: {ngan: {nhin: 0.6, nhinY: 0.6, bieu: 'nghiNgo'}}}),
  canMat({neo: 'Chỗ ấy, đáng lẽ', ten: 'chỗ ấy đáng lẽ là một cái tên', ai: NGAN, phong: [2.0, 2.15], nguoi: {ngan: {nhin: 0, bieu: 'nghiNgo'}}}),
];
export const Canh5: React.FC = () => <CanhNhip dan={HIEN_MUA} nhip={NHIP5} />;

// ======================================================================== cảnh 6: gỡ khăn, đọc bài vị
const DAN6: DanCanh = {...HIEN_MUA, nguoi: {ngan: {vai: 'ld008-ngan', x: 860, tu: 'quy', h: 1}}, vat: {...HIEN_MUA.vat, nhang: {...HIEN_MUA.vat!.nhang, an: false}}};
const ViTay: React.FC = () => <g transform="translate(0 30)"><BaiViNho mo /></g>;
const DocSo: React.FC = () => (
  <>
    <NguoiPhang x={760} y={Y} s={1.2} vai="ld008-ngan" seed="ngan-so" quay={0.4} nhinY={0.6} noi={[[0, 90]]} tayT={50} tayP={50} cam={{T: <g transform="translate(30 -10)"><path d="M -56 -44 H 56 V 44 H -56 Z" fill="#e9c94e" stroke="#1b1414" strokeWidth={5} /><path d="M -36 -26 V 28 M -14 -26 V 22 M 8 -26 V 30 M 30 -26 V 14" stroke="#8a1c1c" strokeWidth={5} strokeLinecap="round" strokeDasharray="9 6" /></g>}} />
    <NguoiPhang x={1200} y={Y} s={1.2} vai="dv-ba-cu-mom" seed="cu-so" quay={-0.6} nhin={-1} bieu={[[0, 'vui']]} />
  </>
);
const XoiSinhNhat: React.FC = () => (
  <>
    <NguoiPhang x={730} y={Y} s={1.2} vai="ld008-ngan" seed="ngan-xoi" quay={0.6} nhin={1} bieu={[[0, 'vui']]} tayP={52} />
    <NguoiPhang x={1230} y={Y} s={1.2} vai="ld008-bo" seed="bo-xoi" quay={-0.6} nhin={-1} nhinY={0.3} bieu={[[0, 'cuoiTuoi']]} tayT={40} />
    <Svg><g transform="translate(980 850) scale(1.55)"><XoiGac /></g></Svg>
  </>
);

// @@canh 6
export const NHIP6: Nhip[] = [
  dungNoi({neo: 'Tôi còn đang nghĩ', ten: 'gió đổi chiều', tam: [1000, 640], phong: [1.12, 1.2], cang: true, rung: [0.5], nguoi: {ngan: {nhin: 0, bieu: 'lo', giat: [0.5], tayT: [[0, 10], [0.7, 60]]}}, them: [MUA_TAT]}),
  canVat({neo: 'Mưa hắt cả vào hiên', ten: 'tắt mất hai nén nhang', phong: [1.0, 1.05], locNen: 'brightness(0.5)', vat: [node(<BaNhang tat={[24, 38, undefined]} />)], them: [MUA_TAT]}),
  canVat({neo: 'Mưa hắt cả vào hiên', lech: 2.1, ten: 'khăn đỏ ướt, nước nhỏ xuống đỏ hồng', phong: [1.0, 1.14], tam: [1010, 760], vat: [node(<KhanDuoiCot uot={8} />)]}),
  dungNoi({neo: 'Bài vị bên trong', ten: 'sợ mực nho nhòe hết chữ', tam: [1060, 680], phong: [1.3, 1.36], doi: {nhang: {C: () => <NhangNho chay={1} />}, vi: {C: () => <BaiViNho uot />}, ngan: {x: 1000}}, nguoi: {ngan: {nhin: 1, nhinY: 0.6, bieu: 'lo', tayP: [[0, 10], [1.4, 10], [1.9, 64]]}}, them: [MUA_TAT]}),
  dungNoi({neo: 'Tôi vội cầm lên', ten: 'gỡ khăn, lấy vạt áo thấm khô', tam: [NGAN], phong: [1.4, 1.46], doi: {vi: {an: true}, ngan: {x: 960, tu: 'dung', cam: {T: <ViTay />}}}, nguoi: {ngan: {nhin: 0.3, nhinY: 0.9, bieu: 'coNen', tayT: 34, tayP: [[0, 20], [0.4, 40], [0.8, 26], [1.2, 40], [1.6, 26], [2, 40]]}}}),
  canVat({neo: 'Đó là một miếng gỗ', ten: 'miếng gỗ nhỏ vừa bàn tay', phong: [0.8, 0.84], tam: [960, 600], locNen: 'brightness(0.4)', toi: 0.26, vat: [node(<BaiViCan />)]}),
  canVat({neo: 'Chữ trên ấy là chữ', ten: 'nét chữ run run của bà', phong: [1.5, 1.62], tam: [940, 560], locNen: 'brightness(0.4)', toi: 0.26, vat: [node(<BaiViCan tay={false} />)]}),
  hoiUc({kieu: 'khung', neo: 'Đi nấu cỗ, tôi vẫn', ten: 'đọc giúp sớ cho mấy cụ mắt kém', nenKy: 'san-nha-que', canh: <DocSo />, tam: [960, 640], phong: [1.1, 1.16]}),
  canMat({neo: 'Đọc nhiều thành quen', ten: 'cứ thấy chữ là miệng tự đọc', ai: NGAN, phong: [1.8, 1.95], nguoi: {ngan: {nhin: 0.2, nhinY: 0.8, bieu: 'thuong', noi: [['Đọc nhiều thành quen', 1.0, -1.6]]}}}),
  dungNoi({neo: 'Tôi đưa miếng gỗ ra', ten: 'đưa bài vị ra dưới bóng đèn hiên', tam: [1040, 560], phong: [1.25, 1.35], nguoi: {ngan: {nhin: -0.8, nhinY: -0.3, tayT: [[0, 34], [0.9, 122]], bieu: 'thuong'}}}),
  canVat({neo: 'Trần Văn Hòa, tôi đọc', ten: 'Trần Văn Hòa, sinh mùng chín tháng Hai', phong: [1.0, 1.05], tam: [960, 500], locNen: 'brightness(0.45)', vat: [node(<BaiViCan moc={['Trần Văn Hòa', 'Sinh ngày', 'Mất ngày', 'Hưởng dương']} />)]}),
  canVat({neo: 'Mất ngày hai mươi hai', ten: 'mất hai mươi hai tháng Tám, chín tuổi', phong: [1.05, 1.2], tam: [960, 600], tam1: [960, 680], locNen: 'brightness(0.45)', vat: [node(<BaiViCan moc={['Trần Văn Hòa', 'Sinh ngày', 'Mất ngày', 'Hưởng dương']} />)]}),
  canMat({neo: 'Đọc hết rồi, tôi mới', ten: 'nghe ra mình vừa đọc cái gì', ai: NGAN, phong: [1.9, 2.3], cang: true, nguoi: {ngan: {nhin: 0, nhinY: [[0, 0.7], [1.2, 0.7], [1.5, 0]], bieu: [[0, 'thuong'], [1.3, 'lo']]}}}),
  hoiUc({kieu: 'khung', neo: 'Mùng chín tháng Hai', ten: 'nồi xôi gấc ngày sinh của bố', nenKy: 'nha-que', canh: <XoiSinhNhat />, tam: [980, 660], phong: [1.12, 1.24], them: [chu('MÙNG 9 THÁNG HAI', 0.1, 2.4, 960, 170, 84)]}),
  canVat({neo: 'Trần Văn Hòa là tên', ten: 'Trần Văn Hòa là tên bố tôi', phong: [1.5, 1.8], tam: [960, 350], locNen: 'brightness(0.45)', cang: true, vat: [node(<BaiViCan noiTen tay={false} />)], them: [{loai: 'mach'}]}),
];
export const Canh6: React.FC = () => <CanhNhip dan={DAN6} nhip={NHIP6} />;

// ======================================================================== cảnh 7: tiếng dạ dưới hiên
const DAN7: DanCanh = {
  ...HIEN_MUA, nguoi: {ngan: {vai: 'ld008-ngan', x: 1090, h: 0, bieu: 'lo', cam: {T: <ViTay />}}},
  vat: {mam: {C: () => <MamNho />, x: 1270, y: HIEN + 14, truoc: true}, bong: {C: BongBo, x: 897, y: HIEN - 24, an: true}},
};
// Trời đêm che ô cửa gian giữa: nền được làm sáng bằng loc nên trời ngoài cửa phải vẽ riêng cho tối
const TroiDem: React.FC = () => <rect x={-139} y={-484} width={278} height={484} fill="#161b2c" />;
const TRONG_NHA: DanCanh = {nen: 'nha-que', gio: 'dem', thoiTiet: 'mua', y: Y, s: 1.2, anhSang: SANG.denVang, loc: 'sepia(0.55) saturate(1.7) brightness(2.1)', nguoi: {bo: {vai: 'ld008-bo', x: 1180, h: -1}}, vat: {troiDem: {C: TroiDem, x: 1057, y: 828}}};

// @@canh 7
export const NHIP7: Nhip[] = [
  canVat({neo: 'Nén nhang cuối cùng', ten: 'nén nhang cuối cùng tắt ngấm', phong: [1.2, 1.3], tam: [1080, 420], locNen: 'brightness(0.4)', vat: [node(<BaNhang tat={[-60, -60, 14]} />)]}),
  dungNoi({neo: 'Ngoài vườn mưa vẫn rơi', ten: 'không nghe thấy tiếng mưa nữa', tam: [NGAN], phong: [1.0, 1.42], cang: true, nguoi: {ngan: {nhin: 0, tayT: 34, bieu: 'lo'}}}),
  canVat({neo: '[nuoc-nho-giot]', ten: 'nước nhỏ giọt trước miệng hốc', phong: [1.0, 1.05], tam: [960, 640], locNen: 'brightness(0.4)', vat: [node(<CaiHoc dem giot={[8, 30, 52]} />)]}),
  dungNoi({neo: 'Rồi từ gian giữa', ten: 'bóng bố trong gian giữa sáng đèn', tam: [1000, 620], phong: [1.25, 1.32], doi: {bong: {an: false}}, nguoi: {ngan: {nhin: -1, tayT: 34, bieu: 'nghiNgo'}}}),
  o(TRONG_NHA, dungNoi({neo: 'Ơi, đứa nào gọi bố', ten: 'ơi, đứa nào gọi bố đấy', tam: [BO], phong: [1.3, 1.36], nguoi: {bo: {nhin: -1, bieu: 'vui', noi: ['Ơi, đứa nào gọi bố'], tayT: [[0, 8], [0.4, 46]]}}})),
  dungNoi({neo: 'Và ngay dưới chân tôi', ten: 'ngay dưới chân, trong cái hốc', doi: {bong: {an: true}}, tam: [1040, 600], tam1: [HOC.x, 960], phong: [1.15, 1.75], cang: true, nguoi: {ngan: {nhin: 0, nhinY: [[0, 0], [1.2, 0.9]], tayT: 34, bieu: 'lo'}}}),
  canVat({neo: 'Dạ.', ten: 'dạ, hốc tối không thấy gì', phong: [1.25, 1.4], tam: [960, 720], locNen: 'brightness(0.4)', cang: true, vat: [node(<CaiHoc dem />)]}),
  canMat({neo: 'Dạ.', lech: 1.1, ten: 'Ngần chết lặng', ai: NGAN, phong: [2.0, 2.4], cang: true, nguoi: {ngan: {nhin: 0, nhinY: 0.9, bieu: 'so', tayT: 34, run: [[0.4, 9]]}}}),
];
export const Canh7: React.FC = () => <CanhNhip dan={DAN7} nhip={NHIP7} mo={[false, true]} />;
