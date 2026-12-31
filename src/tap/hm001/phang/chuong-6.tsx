// Chương 6 hm001, cảnh 47–54: điện chính ban ngày, đạo trưởng Trác kể chuyện Hắc Mẫu, Quý ghép lại đêm giao hàng ba năm trước.
// Trả manh mối bằng đúng khung đã gieo: OKyTen, BaiThi (chương 1), CuaCan năm bàn tay (chương 3), NhinThungRong, MiengCa, TrangSo, TrangCuoi (chương 4).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {theoMoc} from '../../../hoat-hinh/dong';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {CanhNhip, type ChiTiet, type DanCanh, type Nguoi, type Nhip, type Them, type VatLon} from '../../../hoat-hinh/phang/nhip';
import {HomCongDuc, ThungPhiToc} from './do-hm001';
import {BaiThi, ChuT, Nay, OKyTen, Svg, TatTieng, chuTo, lop, phuToi, thoai} from './do-ch01';
import {CAN, KHANG, NAU, QUY, TIEU, TOAN, TRUNG, congQuan, dien, dienMat, gaRa, node, o, sanQuan} from './chung';
import {Dieu, quyBet, tran} from './do-ch02';
import {MiengCa, NhinThungRong, SoGap, TrangCuoi, TrangSo, V} from './do-ch04';
import {
  BaiViTay, BaoTai, BePhat, CanBao, DanVaoKhong, DocHom, GiayNhan, GoCua, GonNuoc, HangThayThi, KhopChuKy, LaBanRoi, LayNha, LichBaNam, MaiNhan, ManDienThoai, MangThung, ManhGhep, MuaTien, NamTayDon,
  NanGa, Nguong, NamVat, NhanDan, NuotTen, PhieuNhanThay, SauTay, SoTu, TaiKhoan, TayPhai, TraThe, TrangHan, TranhHacMau, TuongPhu, TuVang,
} from './do-ch06';

const TRAC = 'hm001-trac', TL = 'hm001-tu-lanh', GH = 'hm001-quy-giao-hang', QG = 'dv-quan-gia';
// chỗ đứng trong điện: Khang 290, Quý 620, Trác 1200, bao tải 1450
const kh: Nguoi = {vai: KHANG, x: 290, h: 1}, qu: Nguoi = {vai: QUY, x: 640, h: 1}, tr: Nguoi = {vai: TRAC, x: 1200, h: -1};
const bao = (buoc = true, x = 1450): VatLon => ({C: () => <BaoTai buoc={buoc} />, x, y: 1010, s: 1.1});
const hom: VatLon = {C: HomCongDuc, x: 1720, y: 1000, s: 0.9};
const DI = (q: Partial<Nguoi> | null = {}, k: Partial<Nguoi> | null = {}, t: Partial<Nguoi> | null = {}, vat: DanCanh['vat'] = {bao: bao(), hom}): DanCanh => dien({...(k ? {khang: {...kh, ...k}} : {}), ...(q ? {quy: {...qu, ...q}} : {}), ...(t ? {trac: {...tr, ...t}} : {})}, vat);
const RONG = dien();
const nangLen = (k: [number, number][]): Them => lop(() => { const f = useCurrentFrame(), v = theoMoc(f, k); return <AbsoluteFill style={{background: `linear-gradient(115deg, rgba(255,226,140,${0.42 * v}) 0%, rgba(255,226,140,${0.2 * v}) ${30 + 30 * v}%, rgba(255,226,140,0) ${55 + 35 * v}%)`}} />; });
const demNau = (nguoi: DanCanh['nguoi'] = {}, vat?: DanCanh['vat']): DanCanh => ({nen: 'hm001-cua-sau', gio: 'chieu', y: 1010, s: 1.05, mayTinh: true, nguoi, vat});
const giay = <g transform="translate(0 -30)"><rect x={-40} y={-52} width={80} height={104} fill="#fbf8ee" {...V} strokeWidth={4} /><path d="M -26 -30 H 26 M -26 -12 H 26 M -26 6 H 10" stroke="#b9b3a4" strokeWidth={5} /></g>;

// ======================================================================== cảnh 47
// @@canh 47
const NHIP47: Nhip[] = [
  o(congQuan({khang: {vai: KHANG, x: 330, h: 1}, quy: {vai: QUY, x: 640, h: 1}}), dungNoi({neo: 'Tôi chờ nắng lên hẳn', ten: 'đứng ngoài cổng chờ nắng', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0.6, nhinY: [[0, -0.5], [1.4, -0.5], [1.8, 0.7]], bieu: [[0, 'lo'], [1.8, 'nghiNgo']], tayP: [[0, 20], [0.4, 128], [1.4, 128], [1.8, 20]]}, khang: {nhin: 0.6, bieu: 'met'}}, them: [nangLen([[0, 0], [66, 1]])]})),
  o(congQuan({khang: {vai: KHANG, x: 330, h: 1}, quy: {vai: QUY, x: 640, h: 1}}), dungNoi({neo: 'Tôi chờ nắng lên hẳn', lech: 2.5, ten: 'kéo Khang bước qua cổng', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 1010}, bieu: 'coNen', tayT: 60}, khang: {di: {x: 700, tu: 0.3}, bieu: 'hoangSo', tayP: 70}}, them: [nangLen([[0, 1]])]})),
  o(sanQuan({khang: {vai: KHANG, x: 330, h: 1}, quy: {vai: QUY, x: 660, h: 1}}), dungNoi({neo: 'Trong sân không có ai', ten: 'sân vắng tanh', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'nghiNgo', liec: [[0, -1], [0.45, 1]]}, khang: {bieu: 'lo'}}, them: [nangLen([[0, 0.8]])]})),
  o(RONG, dungNoi({neo: 'Trên điện chính, ba pho', ten: 'ba pho tượng quay lưng', tam: [960, 520], phong: TOAN, cuMay: {di: [[0, 1, 960, 540], [2.2, 1.22, 960, 500]]}, them: [chuTo('?', 1.3, 2.4, 960, 200, 120, 6)]})),
  o(RONG, canVat({neo: 'Trên điện chính, ba pho', lech: 2.4, ten: 'như ba đứa trẻ bị phạt úp mặt vào tường', phong: TOAN, vat: [node(<BePhat />)]})),
  o(dien(), dungNoi({neo: 'Dưới chân tượng, đạo', ten: 'đạo trưởng Trác dốc ngược hòm công đức', tam: [1200, 600], phong: [1.25, 1.25], giua: <DocHom />, them: [chuTo('rào rào', 0.7, 2.4, 1580, 330, 80, 7, '#ffe27a')]})),
  o(RONG, canVat({neo: 'Dưới chân tượng, đạo', lech: 2.7, ten: 'tiền lẻ rơi vào bao tải', phong: TOAN, vat: [node(<CanBao />)]})),
  o(DI({x: 700}, {x: 370}, null, {}), dungNoi({neo: 'Tôi đứng xem một lúc', ten: 'gật gù chấm điểm tay nghề', tam: [540, 640], phong: TRUNG, nguoi: {quy: {nhin: 1, bieu: 'vui', tayMat: {P: [[0, 0], [0.3, 1]]}, cui: [[0, 0], [0.5, 0.3], [0.8, 0], [1.1, 0.3], [1.4, 0]]}, khang: {nhin: 1, bieu: 'dai'}}, them: [thoai('Tay nghề:|mười điểm', 0.9, 2.55, 1130, 260, {co: 62})]})),
  o(DI({}, {}, null, {}), dungNoi({neo: 'Ông cướp hòm công đức', ten: 'ông cướp hòm công đức à', tam: [960, 600], phong: TOAN, giua: <DocHom dung={26} bieu={[[0, 'vui'], [26, 'dai']]} nhin={[[0, 0.7], [24, 0.7], [28, -1]]} />, nguoi: {quy: {nhin: 1, bieu: 'nghiNgo', noi: ['Ông cướp hòm công đức']}, khang: {nhin: 1, bieu: 'thuong'}}})),
  o(DI({}, {}, {cam: {}}, {bao: {...bao(), x: 1310, truoc: true}, hom: {...hom, x: 1600}}), dungNoi({neo: 'Đạo trưởng Trác giật nảy', ten: 'ôm chặt bao vào lòng', cuMay: {di: [[0, 1, 960, 540], [0.13, 1.5, 1230, 620]]}, tam: [960, 600], phong: TOAN, nguoi: {trac: {nhin: -1, bieu: [[0, 'kinhHai'], [1.1, 'gian']], giat: [0.1], toi: {P: [1330, 860]}, tayT: 40, run: [[0.2, 0.9]]}}})),
  o(DI({}, {}, {}, {bao: {...bao(), x: 1310, truoc: true}, hom: {...hom, x: 1600}}), canMat({neo: 'Tiền quán tôi', ten: 'tiền quán tôi, tôi cướp thì sao', ai: 'trac', phong: CAN, nguoi: {trac: {nhin: -0.8, bieu: 'gian', noi: ['Tiền quán tôi']}}})),
];
export const Canh47: React.FC = () => <CanhNhip dan={RONG} nhip={NHIP47} />;

// ======================================================================== cảnh 48
// @@canh 48
const NHIP48: Nhip[] = [
  o(DI(), dungNoi({neo: 'Tôi bảo tôi không có ý', ten: 'xua tay, cúi chào cảm ơn', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 1, bieu: 'cuoiGuong', tayP: [[0, 20], [0.2, 84], [0.4, 70], [0.6, 84], [0.9, 20]], cui: [[0, 0], [1.0, 0], [1.3, 0.6], [1.7, 0]]}, trac: {nhin: -1, bieu: 'nghiNgo'}, khang: {nhin: 1, bieu: 'thuong'}}})),
  o(DI(), canMat({neo: 'Nhờ ông giới thiệu', ten: 'nhờ ông mà tôi có việc', ai: 'quy', phong: [1.6, 1.6], nguoi: {quy: {nhin: 0.8, bieu: [[0, 'vui'], [1.7, 'cuoiGuong']], noi: ['Nhờ ông giới thiệu'], tayP: [[0, 20], [1.6, 20], [1.9, 60], [2.5, 60]]}}})),
  o(DI({}, {}, null, {bao: bao(false), hom: {...hom, x: 1200}}), dungNoi({neo: 'Tay ông đang vét', ten: 'tay đang vét đáy hòm thì khựng lại', tam: [1200, 640], phong: [1.5, 1.5], giua: <><NguoiPhang x={1200} y={960} s={1.1} vai={TRAC} seed="trac" quay={0} cui={0.35} nhinY={0.9} tayT={24} tayP={[[0, 14], [8, 26], [16, 14], [24, 26], [32, 14], [36, 20]]} bieu={[[0, 'vui'], [38, 'dai']]} /><Svg><g transform="translate(1200 1010) scale(1.15)"><HomCongDuc /></g></Svg></>, an: ['trac']})),
  o(DI(), canMat({neo: 'Tôi giới thiệu cậu', ten: 'tôi giới thiệu cậu cho ai', ai: 'trac', phong: CAN, nguoi: {trac: {nhin: -0.8, bieu: 'nghiNgo', noi: ['Tôi giới thiệu cậu']}}})),
  o(DI({x: 700}), dungNoi({neo: 'Cho ba của cậu này', ten: 'chỉ sang Khang', tam: ['khang', 'quy'], phong: TRUNG, nguoi: {quy: {nhin: -0.5, liec: [[0, -1], [0.7, 1]], bieu: 'vui', noi: ['Cho ba của cậu này', 'Ông Tiêu Chấn Nghiệp'], tayT: [[0, 20], [0.2, 92], [1.2, 92]]}, khang: {nhin: 1, bieu: 'cuoiGuong', tayP: [[0, 8], [0.6, 8], [0.8, 100], [1.0, 80], [1.2, 100]]}}})),
  o(DI(), canMat({neo: 'Nghe tới cái tên ấy', ten: 'mặt tái mét', ai: 'trac', phong: CAN, nguoi: {trac: {nhin: -0.7, bieu: [[0, 'dai'], [0.8, 'matTrang']], run: [[1.0, 2.2]]}}, them: [phuToi([[0, 0], [1.2, 0.28]])]})),
  o(DI(), dungNoi({neo: 'Ông nhìn Khang, nhìn', ten: 'nhìn Khang rồi nhìn Quý', tam: [960, 600], phong: TOAN, nguoi: {trac: {nhin: -1, bieu: 'so', liec: [[0, -1], [0.7, -1], [0.9, 0]], di: {x: 1260, tu: 1.0, den: 1.6}}, quy: {nhin: 1, bieu: [[0, 'vui'], [1.0, 'nghiNgo']]}, khang: {nhin: 1, bieu: 'lo'}}})),
  o(DI({}, {}, {x: 1300}, {bao: {...bao(false), truoc: true, x: 1420}, hom}), dungNoi({neo: 'Ông nhìn Khang, nhìn', lech: 1.7, ten: 'buộc bao túi bụi như sắp chạy', tam: [1330, 680], phong: [1.55, 1.55], nguoi: {trac: {nhin: 0.6, nhinY: 0.6, bieu: 'hoangSo', moHoi: true, tayP: [[0, 40], [0.2, 74], [0.4, 40], [0.6, 74], [0.8, 40], [1.0, 74], [1.2, 40], [1.4, 74], [1.6, 40], [1.8, 74], [2.0, 40], [2.2, 74]], run: [[0, 2.4]]}}, them: [chuTo('xoẹt xoẹt', 0.3, 2.0, 1580, 330, 66, 6)]})),
  o(RONG, canVat({neo: 'Tôi mà giới thiệu ai', ten: 'tổ sư vặn cổ', phong: TOAN, vat: [node(<BaiViTay />)]})),
  o({nen: 'hm001-hanh-lang-toi', gio: 'chieu', y: 1010, s: 1.05, mayTinh: true, nguoi: {tieu: {vai: TIEU, x: 560, h: 1}, trac: {vai: TRAC, x: 940, h: 1, cam: {P: 'laBan'}}}, vat: {tuong: {C: TuongPhu, x: 1500, y: 960, s: 1.15}}}, dungNoi({neo: 'Sáu năm trước ông ta', ten: 'được mời tới xem một pho tượng phủ vải', tam: [960, 600], phong: TOAN, nguoi: {tieu: {nhin: 1, bieu: 'thuong', tayP: [[0, 20], [0.4, 80]]}, trac: {di: {x: 1120, tu: 0.2, den: 1.6}, bieu: [[0, 'dutKhoat'], [1.8, 'nghiNgo']], tayP: 60}}, them: [NAU]})),
  o({nen: 'hm001-hanh-lang-toi', gio: 'chieu', y: 1010, s: 1.05, mayTinh: true, nguoi: {tieu: {vai: TIEU, x: 1330, h: -1}, trac: {vai: TRAC, x: 1010, h: -1}}, vat: {tuong: {C: TuongPhu, x: 1660, y: 960, s: 1.15}, ban: {C: LaBanRoi, x: 1010, y: 1030, s: 1.3, an: true}}}, dungNoi({neo: 'Tôi vừa bước tới cửa', ten: 'quay đầu chạy, bỏ lại la bàn', tam: [960, 600], phong: TOAN, nguoi: {tieu: {nhin: -1, bieu: 'nghiNgo'}, trac: {di: {x: -240, tu: 0.5, den: 1.7, chay: true, ra: true}, bieu: 'kinhHai'}, ban: {di: {x: 1010, tu: 0.7, den: 0.75, vao: true}}}, them: [NAU, chuTo('leng keng', 0.8, 1.9, 1010, 860, 60, -6)]})),
  o(sanQuan({a: {vai: 'dv-dao-si', x: 330, h: 0}, b: {vai: 'dv-thay-cung', x: 740, h: 0}, c: {vai: 'hm001-phap-su', x: 1160, h: 0}, e: {vai: 'dv-su-thay', x: 1580, h: 0}}), dungNoi({neo: 'Cả giới này không ai', ten: 'cả giới lắc đầu', tam: [960, 600], phong: TOAN, nguoi: Object.fromEntries(['a', 'b', 'c', 'e'].map((k, i): [string, ChiTiet] => [k, {bieu: i % 2 ? 'lo' : 'so', nhin: 0, liec: [[0, -0.6], [0.3, 0.6], [0.6, -0.6], [0.9, 0.6], [1.2, -0.6], [1.5, 0.6]], tayP: [[0, 8], [0.3, 96]]}])), them: [lop(({at}) => <Nay tu={at(0.35)} x={960} y={230}><TuVang /></Nay>)]})),
  o(congQuan({}), dungNoi({neo: 'Ông ta chỉ thuê quán', ten: 'thuê đúng một đêm rằm, đuổi hết mọi người', tam: [960, 600], phong: TOAN, giua: <NguoiPhang x={[[0, 960], [70, 2100]]} y={1010} s={1.1} vai={TRAC} seed="trac" quay={0.8} cam={{T: <BaoTai buoc s={0.5} />}} tayT={40} bieu={[[0, 'met']]} />, them: [phuToi([[0, 0], [1.6, 0.4]], '#0b1030'), lop(({at}) => <Nay tu={at(0.25)} x={330} y={330}><circle r={130} fill="#ffeeb0" {...V} strokeWidth={8} /><ChuT x={0} y={30} s={84} f="#8a2a20">RẰM</ChuT></Nay>)]})),
  o(DI(), canMat({neo: 'Tiền cọc nhiều quá', ten: 'nhiều quá nên trót cầm', ai: 'trac', phong: CAN, nguoi: {trac: {nhin: -0.4, bieu: [[0, 'cuoiGuong'], [0.8, 'buon']], noi: ['Tiền cọc nhiều quá'], liec: [[0, -1], [0.7, -1], [0.9, 1]]}}})),
  o(DI(), dungNoi({neo: 'Ông chỉ tay lên ba', ten: 'chỉ lên ba pho tượng', tam: [960, 600], phong: TOAN, nguoi: {trac: {nhin: 0, nhinY: -0.8, bieu: 'so', tayT: [[0, 20], [0.3, 108]]}, quy: {nhin: 0.6, nhinY: -0.8, bieu: 'nghiNgo'}, khang: {nhin: 0.8, nhinY: -0.8, bieu: 'lo'}}, them: [phuToi([[0, 0], [0.8, 0.3]])]})),
  o(dienMat(), dungNoi({neo: 'Từ hôm cầm tiền', ten: 'hôm trước các cụ còn nhìn ra', tam: [960, 480], phong: [1.2, 1.2], them: [phuToi([[0, 0.3]])]})),
  o(RONG, dungNoi({neo: 'Từ hôm cầm tiền', lech: 0.95, ten: 'các cụ tự quay đi', tam: [960, 480], phong: [1.2, 1.2], cuMay: {lac: [[0, 0.35, 10]]}, them: [phuToi([[0, 0.3]]), chuTo('KẸT', 0, 0.7, 960, 180, 120, -5, '#e9d9ac')]})),
  o(dien({trac: {vai: TRAC, x: 1190, y: 960, h: -1}}), dungNoi({neo: 'Tôi xoay lại ba lần', ten: 'đẩy tượng tới sái lưng', cuMay: {lac: [[0.95, 1.2, 12]]}, tam: [1130, 620], phong: [1.45, 1.45], nguoi: {trac: {nhin: -1, bieu: [[0, 'coNen'], [0.95, 'kinhHai']], tayT: [[0, 88], [0.95, 88], [1.05, -30]], tayP: [[0, 96], [0.95, 96], [1.05, -30]], cui: [[0, 0.3], [0.9, 0.4], [1.0, 0]], run: [[0, 0.95]]}}, them: [phuToi([[0, 0.2]]), chuTo('RẮC', 0.95, 1.6, 1420, 370, 130, 9)]})),
  o(DI({}, {}, {x: 1220}), canMat({neo: 'Tổ sư còn không muốn', ten: 'tổ sư còn không muốn nhìn', ai: 'trac', phong: [1.6, 1.6], nguoi: {trac: {nhin: -0.8, bieu: 'met', noi: ['Tổ sư còn không muốn'], tayP: [[0, 8], [0.9, 8], [1.2, 60], [1.7, 8]]}}, them: [phuToi([[0, 0.22]])]})),
];
export const Canh48: React.FC = () => <CanhNhip dan={DI()} nhip={NHIP48} />;

// ======================================================================== cảnh 49
const SAM = (a = 0.22): Them => phuToi([[0, a]]);
// @@canh 49
const NHIP49: Nhip[] = [
  o(DI(), dungNoi({neo: 'Tôi thấy miệng mình khô', ten: 'khô miệng, hỏi pho tượng gì', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0.8, bieu: 'lo', cui: [[0, 0], [0.3, 0.2], [0.6, 0]]}}, them: [SAM()]})),
  o(DI(), dungNoi({neo: 'Đạo trưởng Trác nhìn', ten: 'nhìn ra sân xem nắng còn không', tam: [1200, 620], phong: TRUNG, nguoi: {trac: {nhin: 0.6, liec: [[0, -0.6], [0.3, 1], [1.6, 1], [2.0, -0.8]], nhinY: [[0, 0], [0.4, -0.5], [1.6, -0.5], [2, 0]], bieu: 'lo', tayP: [[0, 8], [0.4, 128], [1.6, 128], [1.9, 8]], cui: [[0, 0], [2.0, 0], [2.4, 0.3]]}}, them: [nangLen([[0, 0.7]])]})),
  o(RONG, canVat({neo: 'Hắc Mẫu.', ten: 'Hắc Mẫu trong tranh thờ cũ', phong: TOAN, vat: [node(<TranhHacMau hien={[0, 10]} />)]})),
  o(DI(), dungNoi({neo: 'Ban ngày, trước mặt tổ', ten: 'ban ngày nhắc tên thì được', tam: [1200, 620], phong: TRUNG, nguoi: {trac: {nhin: -0.7, bieu: 'lo', noi: ['Ban ngày, trước mặt tổ'], tayT: [[0, 20], [0.7, 20], [1.0, 100], [1.6, 100]]}}, them: [nangLen([[0, 0.6]])]})),
  o(DI({x: 900}, null, {x: 1300}, {}), dungNoi({neo: 'Trời tối thì cậu nuốt', ten: 'trời tối thì nuốt cái tên vào bụng', tam: [1080, 620], phong: [1.25, 1.25], nguoi: {trac: {nhin: -1, bieu: 'dutKhoat', noi: ['Trời tối thì cậu nuốt'], tayT: [[0, 20], [0.3, 92]]}, quy: {nhin: 1, bieu: [[0, 'so'], [1.2, 'coNen']], cui: [[0, 0], [1.3, 0.3], [1.6, 0]]}}, them: [phuToi([[0, 0], [0.4, 0.45]], '#0b1030'), lop(() => <NuotTen />)]})),
  o(RONG, canVat({neo: 'Ai thờ nó thì tiền', ten: 'tiền vào như nước', phong: TOAN, vat: [node(<><TranhHacMau hien={[-9, -5]} /><MuaTien /></>)]})),
  o(RONG, canVat({neo: 'Đổi lại, cứ ba năm', ten: 'cứ ba năm nộp một người', phong: TOAN, vat: [node(<LichBaNam />)]})),
  o(DI({}, {}, null), canMat({neo: 'Nộp thế nào ạ', ten: 'Khang hỏi, giọng rất nhỏ', ai: 'khang', phong: [1.6, 1.6], nguoi: {khang: {nhin: 0.7, bieu: 'lo', noi: ['Nộp thế nào ạ'], tayT: 8, cui: [[0, 0], [1.2, 0.25]]}}, them: [SAM(0.25)]})),
  o(RONG, canVat({neo: 'Nó nhận người theo giấy', ten: 'tờ giấy có ngày sinh và chữ ký', phong: TOAN, vat: [node(<GiayNhan goi={106} />)]})),
  o(RONG, canVat({neo: 'Người ấy phải tự mình', ten: 'phải tự mình bước qua ngưỡng cửa', phong: TOAN, vat: [node(<Nguong kieu="buoc" />)]})),
  o(RONG, canVat({neo: 'Trói lại rồi khiêng', ten: 'trói lại khiêng vào thì bị bật ra', cuMay: {lac: [[0.53, 0.85, 14]]}, phong: TOAN, vat: [node(<Nguong kieu="doi" />)]})),
  o(RONG, canVat({neo: 'Mà ngưỡng cửa dọn', ten: 'dọn ở chỗ cúng bái lâu năm thì dễ về nhất', phong: TOAN, vat: [node(<Nguong kieu="cung" />)]})),
  o(DI(), canMat({neo: 'Mà ngưỡng cửa dọn', lech: 2.8, ten: 'vỗ trán, giờ mới hiểu', ai: 'trac', phong: CAN, nguoi: {trac: {nhin: -0.5, bieu: [[0, 'kinhHai'], [0.6, 'buon']], noi: [['Mà ngưỡng cửa dọn', 2.8, 0]], tayMat: {P: [[0, 0], [0.2, 1], [1.2, 1], [1.5, 0]]}}}, them: [SAM()]})),
  o(DI(), canMat({neo: 'Thế người ta không chịu', ten: 'không chịu bước thì sao', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.8, bieu: 'lo', noi: ['Thế người ta không chịu']}}, them: [SAM()]})),
  o(DI(), dungNoi({neo: 'Thì nó cứ theo mà dỗ', ten: 'thì nó cứ theo mà dỗ', tam: ['trac'], phong: TRUNG, nguoi: {trac: {nhin: -0.8, bieu: 'met', noi: ['Thì nó cứ theo mà dỗ']}}, them: [SAM(0.28)]})),
  o(RONG, canVat({neo: 'Nhưng đủ ba năm', ten: 'nửa đêm rằm là hết hạn', phong: TOAN, vat: [node(<TrangHan />)]})),
  o(RONG, canVat({neo: 'Lúc ấy chưa có người', ten: 'lấy luôn cái nhà đứng tên', phong: TOAN, vat: [node(<LayNha />)]})),
  o(RONG, canVat({neo: 'Gần tới hạn, nó sẽ', ten: 'tới nhà ấy đòi trước', phong: TOAN, vat: [node(<GoCua muc={1} />)]})),
  o(RONG, canVat({neo: 'Gần tới hạn, nó sẽ', lech: 2.0, ten: 'đêm nào cũng đòi', phong: TOAN, vat: [node(<GoCua muc={2} />)]})),
  o(RONG, canVat({neo: 'Gần tới hạn, nó sẽ', lech: 3.8, ten: 'càng sát ngày càng dữ, nhạc to cũng không cản nổi', cuMay: {lac: [[0, 1.7, 9]]}, phong: TOAN, vat: [node(<GoCua muc={3} />)]})),
  o(DI({x: 700}, {x: 360, tu: 'khom'}, null), dungNoi({neo: 'Khang đưa tay lên sờ', ten: 'Khang cúi xuống sờ bắp chân', tam: [470, 700], phong: [1.5, 1.5], nguoi: {khang: {nhin: 0.2, nhinY: 0.8, bieu: 'so', tayP: [[0, 40], [0.5, 10]], tayT: 10}, quy: {nhin: -1, nhinY: 0.4, bieu: 'lo'}}, them: [SAM(0.25)]})),
  o({nen: 'biet-thu', gio: 'dem', y: 1010, s: 1.1, mayTinh: true, nguoi: {khang: {vai: KHANG, x: 320, h: 1}}}, dungNoi({neo: 'Một tháng nay đêm nào', ten: 'Khang mộng du trong nhà tối', tam: [960, 600], phong: TOAN, nguoi: {khang: {di: {x: 820}, bieu: 'nham', tayT: 92, tayP: 92}}})),
  o(DI(), canMat({neo: 'Còn người đã nhận rồi', ten: 'người đã nhận rồi thì đi đâu', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.8, bieu: 'so', noi: ['Còn người đã nhận rồi']}}, them: [SAM(0.28)]})),
  o(DI(), canMat({neo: 'Không đi đâu cả', ten: 'không đi đâu cả', ai: 'trac', phong: CAN, nguoi: {trac: {nhin: -0.8, bieu: 'buon', noi: ['Không đi đâu cả']}}, them: [SAM(0.34)]})),
  o(RONG, canVat({neo: 'Cậu tưởng sao nó có', ten: 'sáu cánh tay, sáu kiểu áo khác nhau', phong: TOAN, vat: [node(<SauTay />)]})),
];
export const Canh49: React.FC = () => <CanhNhip dan={DI()} nhip={NHIP49} />;

// ======================================================================== cảnh 50
const thung = (x: number, y = 1010, s = 0.95): VatLon => ({C: ThungPhiToc, x, y, s});
const NEN_TAT = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#2a1c1a'}}><Svg><rect x={-20} y={820} width={1960} height={280} fill="#4a2c22" {...V} />{[330, 650, 960, 1270, 1590].map((x, i) => { const t = 14 + i * 7, a = f < t, k = Math.min(1, Math.max(0, (f - t) / 24)); return <g key={x} transform={`translate(${x} 830)`}><ellipse cx={0} cy={-6} rx={78} ry={18} fill="#c39c45" {...V} /><rect x={-32} y={-330} width={64} height={326} rx={8} fill="#c8102e" {...V} strokeWidth={7} /><path d="M -32 -330 q 10 60 20 14 q 12 40 22 -4 q 10 30 22 -10" fill="#e2434e" /><path d="M 0 -330 V -366" {...V} strokeWidth={8} />
  {a ? <><circle cx={0} cy={-410} r={150} fill="#ffb84a" opacity={0.18} /><path transform={`translate(0 -400) skewX(${-18 - f}) scale(${1 + Math.sin(f / 2 + i) * 0.1})`} d="M 0 -74 Q 44 0 0 40 Q -44 0 0 -74 Z" fill="#ffd257" {...V} /></> : <path d={`M 0 -372 q 34 -40 0 -80 q -34 -40 0 -80`} fill="none" stroke="#cfd4de" strokeWidth={11} strokeLinecap="round" opacity={0.8 * (1 - k)} transform={`translate(${-k * 60} ${-k * 60})`} />}</g>; })}
  {[0, 1, 2].map((i) => <path key={i} d={`M ${2100 - ((f * 34 + i * 300) % 2600)} ${250 + i * 110} q -90 -40 -180 0 t -200 0`} fill="none" stroke="#cfd4de" strokeWidth={8} strokeLinecap="round" opacity={0.5} />)}</Svg></AbsoluteFill>; };
// @@canh 50
const NHIP50: Nhip[] = [
  o(RONG, canVat({neo: 'Gió lùa qua điện', ten: 'gió lùa, nến tắt dần', phong: TOAN, vat: [node(<NEN_TAT />)]})),
  o(DI(), canMat({neo: 'Tôi nghe thấy mình hỏi', ten: 'nghe thấy mình hỏi', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.5, bieu: [[0, 'dai'], [1.5, 'so']], noi: ['Ông bảo là giấy gì']}}, them: [SAM(0.3)]})),
  o(DI(), canMat({neo: 'Giấy gì cũng được', ten: 'miễn có ngày sinh và chữ ký', ai: 'trac', phong: [1.6, 1.6], nguoi: {trac: {nhin: -0.8, bieu: 'thuong', noi: ['Giấy gì cũng được', 'Miễn có ngày giờ sinh'], tayT: [[0, 8], [0.3, 60], [1.2, 60], [1.6, 90], [2.4, 74]]}}, them: [SAM(0.25)]})),
  o(RONG, canVat({neo: 'Tôi cúi xuống nhìn bàn', ten: 'bàn tay phải của mình', phong: TOAN, vat: [node(<TayPhai />)]})),
  o({nen: 'pho-tran', gio: 'chieu', y: 1010, s: 1.05, mayTinh: true, nguoi: {ban: {vai: 'hm001-khach-1', x: 1180, h: -1, tu: 'khom'}, quy: {vai: GH, x: 760, h: 1}}, vat: {thung: thung(1560)}}, dungNoi({neo: 'Ba năm trước, cũng một', ten: 'đồng nghiệp đau bụng nhờ chạy hộ', tam: [960, 600], phong: TOAN, nguoi: {ban: {bieu: 'coNen', tayT: 14, tayP: [[0, 14], [1.4, 14], [1.7, 80]], run: true}, quy: {nhin: 1, bieu: [[0, 'lo'], [1.8, 'vui']], cui: [[0, 0], [2.0, 0.3], [2.4, 0]]}}, them: [NAU, lop(({at}) => <Nay tu={at(0.5)} x={350} y={210}><circle r={100} fill="#ffeeb0" {...V} strokeWidth={7} /></Nay>), thoai('Chạy hộ anh|một chuyến…', 1.7, 3.15, 1320, 250, {co: 62})]})),
  o(demNau(), dungNoi({neo: 'Hàng là một cái thùng', ten: 'giao tới cửa sau một biệt thự', tam: [960, 600], phong: TOAN, giua: <MangThung duong={[[0, -160], [80, 640]]} />, them: [NAU, phuToi([[0, 0.18]])]})),
  o({nen: 'hm001-nha-tieu', gio: 'ngay', y: 868, s: 0.6, mayTinh: true, nguoi: {quy: {vai: QUY, x: 700, h: 1}}}, dungNoi({neo: 'Đêm ấy trời tối', ten: 'hôm trước tới cửa trước, không nhận ra', tam: [960, 640], phong: [1.2, 1.2], giuNguoi: true, nguoi: {quy: {nhin: 0.6, nhinY: -0.4, bieu: 'vui', tayP: [[0, 20], [0.6, 90]]}}, them: [lop(({at}) => <><Nay tu={at(0.3)} x={960} y={250}><rect x={-230} y={-56} width={460} height={106} rx={12} fill="#fffdf4" {...V} strokeWidth={7} /><ChuT x={0} y={22} s={62}>CỬA TRƯỚC</ChuT></Nay><Nay tu={at(1.9)} x={1500} y={420}><rect x={-230} y={-56} width={460} height={106} rx={12} fill="#2a2230" {...V} strokeWidth={7} /><ChuT x={0} y={22} s={62} f="#e9d9ac">CỬA SAU ?</ChuT></Nay></>, 'man')]})),
  o(demNau({}, {tu: {C: SoTu, x: 1000, y: 1010, s: 1}, thung: thung(560)}), dungNoi({neo: 'Thùng to bằng cái tủ', ten: 'to bằng cái tủ quần áo', tam: [780, 640], phong: [1.25, 1.25], them: [NAU, chuTo('=', 0.4, 2.4, 925, 720, 150, 0)]})),
  o(demNau(), dungNoi({neo: 'Thùng to bằng cái tủ', lech: 2.5, ten: 'vác lên vai thì nhẹ tênh', tam: [760, 620], phong: [1.15, 1.15], giua: <MangThung duong={[[0, 700]]} dung mot bieu={[[0, 'coNen'], [18, 'dai'], [34, 'vui']]} />, them: [NAU, thoai('Nhẹ tênh!', 0.8, 1.95, 1230, 420, {co: 70})]})),
  o(demNau({quy: {vai: GH, x: 700, h: 1}}), hoiUc({neo: 'Tôi mừng lắm', ten: 'chưa gặp món nào có lương tâm như thế', kieu: 'bong', quanh: 'quy', dx: 440, dy: -260, r: 190, noi: <div style={{position: 'absolute', inset: 0}}><svg width={380} height={380} style={{overflow: 'visible'}}><g transform="translate(180 330) scale(.6)"><ThungPhiToc /></g><path d="M 190 110 c -30 -44 -84 -8 0 50 c 84 -58 30 -94 0 -50 Z" fill="#e8434a" {...V} /></svg></div>, tam: [860, 600], phong: [1.15, 1.15], nguoi: {}, an: ['quy'], giua: <MangThung duong={[[0, 700]]} dung bieu={[[0, 'cuoiTuoi']]} />, them: [NAU]})),
  o(demNau({quy: {vai: GH, x: 700, h: 1}, gia: {vai: QG, x: 1240, y: 960, h: -1, phu: true}}, {thung: thung(330)}), dungNoi({neo: 'Quản gia ra mở cửa', ten: 'quản gia không nhìn thùng, không nhìn mặt', tam: [960, 600], phong: TOAN, nguoi: {gia: {nhin: 0, nhinY: [[0, 0], [1, 0.5]], bieu: 'thuong'}, quy: {nhin: 1, bieu: 'vui', tayT: [[0, 8], [0.9, 8], [1.2, 92], [2.6, 92]]}}, them: [NAU]})),
  o(demNau({quy: {vai: GH, x: 760, h: 1}, gia: {vai: QG, x: 1160, y: 975, h: -1, phu: true, cam: {T: giay}}}, {thung: thung(330)}), dungNoi({neo: 'Ông ta đưa cho tôi', ten: 'chìa ra một tờ giấy', tam: [960, 640], phong: [1.3, 1.3], nguoi: {gia: {nhin: 0.4, bieu: 'thuong', tayT: [[0, 10], [0.4, 78]]}, quy: {nhin: 1, nhinY: 0.4, bieu: 'nghiNgo', tayP: [[0, 8], [0.8, 60]]}}, them: [NAU]})),
  o(RONG, canVat({neo: 'Ông ta đưa cho tôi', lech: 1.5, ten: 'phiếu nhận thay, điền và ký thì được hai trăm tệ', phong: TOAN, vat: [node(<PhieuNhanThay tien={72} />)], them: [NAU]})),
  o(RONG, canVat({neo: 'Tôi điền ngay', ten: 'đúng ô ký tên, đúng nét con giun', phong: TOAN, vat: [node(<OKyTen ky={[3, 32]} />)], them: [NAU]})),
  o(demNau({quy: {vai: GH, x: 760, h: 1, cam: {P: 'butBi'}}, gia: {vai: QG, x: 1160, y: 975, h: -1, phu: true, cam: {T: giay}}}, {thung: thung(330)}), dungNoi({neo: 'Ký xong, tôi còn hỏi', lech: 1.1, ten: 'ký hai tờ thì có được bốn trăm không', tam: ['quy'], phong: [1.6, 1.6], nguoi: {quy: {nhin: 1, bieu: 'vui', noi: [['Ký xong, tôi còn hỏi', 1.1, 0]], tayT: [[0, 20], [0.2, 80], [0.5, 66], [0.8, 80]]}, gia: {bieu: 'thuong'}}, them: [NAU]})),
  o({nen: 'pho-tran', gio: 'dem', y: 1010, s: 0.62, mayTinh: true, nguoi: {quy: {vai: GH, x: 1010, h: 1}}}, dungNoi({neo: 'Trên đường về, cả con', ten: 'cả con phố bỗng câm lặng', tam: [960, 600], phong: TOAN, giuNguoi: true, nguoi: {quy: {di: {x: 1080, tu: 0, den: 0.6}, nhin: 0, liec: [[0, 1], [0.8, 0], [1.2, -1]], bieu: [[0, 'vui'], [0.8, 'dai']]}}, them: [NAU, lop(({at}) => <Nay tu={at(0.7)} x={1450} y={300}><g transform="scale(1.6)"><TatTieng /></g></Nay>)]})),
  o(gaRa({}, {thung: {C: () => <g transform="scale(1.12)"><ThungPhiToc /></g>, x: 1310, y: 960}}), dungNoi({neo: 'Cái thùng ấy giờ vẫn', ten: 'vẫn trong góc ga ra nhà họ Tiêu', cuMay: {di: [[0, 1.2, 1060, 600], [2.1, 1.75, 1290, 690]]}, tam: [960, 600], phong: TOAN})),
  o(RONG, canVat({neo: 'Cái thùng ấy giờ vẫn', lech: 2.2, ten: 'đúng khung nhìn vào thùng rỗng', phong: TOAN, vat: [node(<NhinThungRong bong={false} />)], them: [phuToi([[0, 0], [2.2, 0], [3.6, 0.3]])]})),
  o(demNau({quy: {vai: GH, x: 1130, h: 0}}, {thung: thung(600)}), dungNoi({neo: 'Món hàng không nằm', ten: 'món hàng không nằm trong thùng', tam: [860, 640], phong: [1.25, 1.25], nguoi: {quy: {nhin: -0.7, bieu: 'dai'}}, them: [NAU]})),
  o(demNau({quy: {vai: GH, x: 1130, h: 0}}, {thung: thung(600)}), dungNoi({neo: 'Món hàng là người', ten: 'nhãn Phi Tốc dán lên ngực người giao hàng', cuMay: {di: [[0, 1.25, 860, 640], [0.16, 1.9, 1130, 740]], lac: [[0.45, 0.8, 16]]}, tam: [860, 640], phong: [1.25, 1.25], nguoi: {quy: {nhin: 0, bieu: [[0, 'dai'], [0.5, 'matTrang']]}}, them: [NAU, lop(({at}) => <NhanDan x={1130} y={852} s={0.62} tu={at(0.35)} />)]})),
];
export const Canh50: React.FC = () => <CanhNhip dan={RONG} nhip={NHIP50} />;

// ======================================================================== cảnh 51
const NGOI: DanCanh = dien({quy: {vai: QUY, x: 760, tu: 'bet', h: 0}});
// @@canh 51
const NHIP51: Nhip[] = [
  o(DI({x: 760, tu: 'bet', h: 0}), dungNoi({neo: 'Tôi ngồi bệt xuống', ten: 'ngồi bệt xuống', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'matTrang'}, khang: {nhin: 1, bieu: 'lo'}, trac: {nhin: -1, bieu: 'nghiNgo'}}, them: [chuTo('bịch', 0, 0.6, 960, 880, 72, -4)]})),
  o(RONG, canVat({neo: 'Mọi thứ cứ thế mà', ten: 'từng miếng một khớp vào nhau', phong: TOAN, vat: [node(<ManhGhep />)]})),
  o(RONG, canVat({neo: 'Tài khoản đêm ấy', ten: 'tài khoản của người khác', phong: TOAN, vat: [node(<TaiKhoan />)]})),
  o({nen: 'van-phong', gio: 'ngay', y: 1010, s: 1.1, mayTinh: true, nguoi: {tieu: {vai: TIEU, x: 700, h: 1, cam: {P: giay}}}}, dungNoi({neo: 'Tài khoản đêm ấy', lech: 2.7, ten: 'ông Tiêu không biết tên, không biết mặt', tam: [960, 600], phong: [1.15, 1.15], nguoi: {tieu: {nhin: 0.8, bieu: 'nghiNgo', tayP: 74}}, them: [lop(({at}) => <Nay tu={at(0.15)} x={1300} y={640}><path d="M -150 330 Q -150 60 0 50 Q 150 60 150 330 Z" fill="#2a2230" {...V} strokeWidth={7} /><circle cx={0} cy={-70} r={120} fill="#2a2230" {...V} strokeWidth={7} /><ChuT x={0} y={-20} s={150} f="#fff6d8">?</ChuT></Nay>)]})),
  o(RONG, canVat({neo: 'Trong tay ông chỉ có', ten: 'một ngày sinh và một chữ ký giống con giun', phong: TOAN, vat: [node(<OKyTen ky={[-60, -20]} />)]})),
  o(RONG, canVat({neo: 'Thế là ông mở cuộc thi', ten: 'ai tới thi cũng phải điền và ký', phong: TOAN, vat: [node(<HangThayThi />)]})),
  o({nen: 'van-phong', gio: 'ngay', y: 1010, s: 1.1, mayTinh: true, nguoi: {tieu: {vai: TIEU, x: 960, h: 0, cam: {T: giay}}}}, canMat({neo: 'Ông biết kẻ nào thoát', ten: 'lật từng bài, tìm một người', ai: 'tieu', phong: [1.6, 1.6], nguoi: {tieu: {nhin: -0.4, nhinY: 0.6, bieu: [[0, 'thuong'], [2.0, 'cuoiGan']], tayT: [[0, 74], [0.5, 60], [0.8, 74], [1.3, 60], [1.6, 74]]}}, them: [phuToi([[0, 0], [2.2, 0.3]])]})),
  o(RONG, canVat({neo: 'Còn tôi thì ghi hẳn', ten: 'đúng bài thi: chính tôi, ba năm', phong: TOAN, vat: [node(<BaiThi dong={[[-60, 'Câu 1. Pháp khí sở trường:', 'Dùi cui điện'], [-60, 'Câu 10. Ca thành công nhất:', 'Chính tôi. Ba năm.']]} />)], them: [lop(({at}) => { const f = useCurrentFrame(), k = Math.min(1, Math.max(0, (f - at(1.2)) / 14)); return k <= 0 ? null : <Svg><path d="M 462 550 C 470 488 1070 480 1078 548 C 1082 628 480 640 460 552" fill="none" stroke="#d0262e" strokeWidth={12} strokeLinecap="round" strokeDasharray={1500} strokeDashoffset={1500 * (1 - k)} /></Svg>; })]})),
  o(RONG, canVat({neo: 'Ông ngắm chữ ký', ten: 'hai chữ ký chồng khít', phong: TOAN, vat: [node(<KhopChuKy />)]})),
  o(RONG, canVat({neo: 'Ở Kim Đỉnh, nó trả', ten: 'bàn tay trả lại thẻ của Khang', phong: TOAN, vat: [node(<TraThe />)]})),
  o(RONG, canVat({neo: 'Ở Kim Đỉnh, nó trả', lech: 1.6, ten: 'mà ngửa năm bàn tay đón Quý', phong: TOAN, vat: [node(<NamTayDon />)]})),
  o(tran({quy: quyBet()}), dungNoi({neo: 'Diệu hỏi tôi có ký', ten: 'Diệu đã hỏi có ký giấy gì không', tam: [1200, 700], phong: [1.4, 1.4], giua: <Dieu q={1} noi={[[0, 40]]} />, nguoi: {quy: {nhin: -1, bieu: [[0, 'nghiNgo'], [1.3, 'cuoiGuong']]}}, them: [NAU]})),
  o(RONG, canVat({neo: 'Cuốn sổ của Tủ Lạnh', ten: 'đúng trang sổ không có dòng nào', phong: TOAN, vat: [node(<TrangSo tieuDe="KHANG" dong={[]} />)]})),
  o({nen: 'biet-thu', gio: 'ngay', y: 1010, s: 1.1, mayTinh: true, nguoi: {khang: {vai: KHANG, x: 330, h: 1}, quy: {vai: QUY, x: 860, h: 1}, tl: {vai: TL, x: 1420, h: -1, cam: {T: <SoGap mo />, P: 'butBi'}}}}, dungNoi({neo: 'Cuốn sổ của Tủ Lạnh', lech: 1.8, ten: 'gã chỉ nhìn Quý, không nhìn cậu ấm', tam: [960, 600], phong: TOAN, nguoi: {tl: {nhin: -0.7, bieu: 'thuong', tayT: 60, tayP: [[0, 30], [0.3, 42], [0.6, 30], [0.9, 42], [1.2, 30]]}, quy: {nhin: 0, bieu: 'vui'}, khang: {nhin: 1, bieu: 'buon', tayP: [[0, 20], [0.3, 110], [0.6, 90], [0.9, 110], [1.2, 90]]}}, them: [lop(() => { const f = useCurrentFrame(); return <Svg><path d="M 1300 610 L 990 640" stroke="#d0262e" strokeWidth={10} strokeDasharray="26 18" strokeDashoffset={f * 3} strokeLinecap="round" /></Svg>; })]})),
  o(RONG, canVat({neo: 'Người ta hỏi thăm', ten: 'đúng khung miếng cá gắp cho Quý', phong: TOAN, vat: [node(<MiengCa />)]})),
  o(RONG, canVat({neo: 'Người ta hỏi thăm', lech: 1.6, ten: 'như sờ nắn con gà trước ngày giỗ', phong: TOAN, vat: [node(<NanGa />)]})),
  o(RONG, canVat({neo: 'Rằm, Bích Vân quán', ten: 'đúng trang cuối cuốn sổ', phong: TOAN, vat: [node(<TrangCuoi hien={[-99, -99]} />)]})),
  o(NGOI, canMat({neo: 'Vậy mà tôi còn định', ten: 'còn định đòi tiền xe', ai: 'quy', phong: [1.7, 1.7], nguoi: {quy: {nhin: 0, bieu: 'dai', nhinY: [[0, 0], [0.8, 0.5]]}}})),
];
export const Canh51: React.FC = () => <CanhNhip dan={NGOI} nhip={NHIP51} />;

// ======================================================================== cảnh 52: không đùa. Khang nấp sau cột bên trái (x 640)
const COT: VatLon = {C: () => <g><rect x={-74} y={-1100} width={148} height={1110} fill="#a3302a" {...V} strokeWidth={7} /><path d="M -40 -1100 V 0" stroke="#c4564a" strokeWidth={12} /><rect x={-96} y={-44} width={192} height={54} rx={8} fill="#8a8478" {...V} /></g>, x: 560, y: 1016, truoc: true};
const K6 = (x = 430, q: Partial<Nguoi> = {}): DanCanh => dien({khang: {vai: KHANG, x, h: 1}, quy: {vai: QUY, x: 1150, tu: 'bet', h: -1, ...q}}, {cot: COT});
const NAM_AO = {tayT: -20, tayP: -20};
const vat = (x = 780): Them => lop(() => <NamVat x={x} mau="#d9423c" />);
// @@canh 52
const NHIP52: Nhip[] = [
  o(K6(500), dungNoi({neo: 'Phía sau cây cột', ten: 'sau cây cột có tiếng thở gấp', tam: [620, 640], phong: [1.5, 1.5], an: ['quy'], nguoi: {khang: {nhin: 0.4, bieu: 'lo', run: true, ...NAM_AO}}})),
  o(K6(780), dungNoi({neo: 'Khang đứng đó, mặt', ten: 'mặt trắng bệch, hai tay nắm vạt áo', tam: ['khang'], phong: [1.5, 1.5], nguoi: {khang: {nhin: 0.6, nhinY: [[0, 0.8], [1.2, 0.8], [1.6, 0.1]], bieu: 'lo', ...NAM_AO}, quy: {nhin: -0.5, bieu: 'dai'}}, them: [vat()]})),
  o(K6(780), canMat({neo: 'Anh Quý, cậu nói', ten: 'anh Quý, tôi không biết, thật đấy', ai: 'khang', phong: CAN, nguoi: {khang: {nhin: 0.7, bieu: 'buon', noi: ['Anh Quý, cậu nói', 'Tôi không biết', 'Thật đấy'], ...NAM_AO}}, them: [vat()]})),
  o(K6(780), canMat({neo: 'Từ lúc quen nhau', ten: 'lần đầu không gọi đại sư, Quý ngước lên', ai: 'quy', phong: [1.6, 1.6], nguoi: {quy: {nhin: -0.5, liec: [[0, 0], [0.7, -0.7]], nhinY: [[0, 0.7], [0.7, -0.3]], bieu: [[0, 'dai'], [0.8, 'buon']]}}})),
  o(K6(780), canMat({neo: 'Tôi nhìn cậu', ten: 'không khóc, chỉ đứng yên mà chờ', ai: 'khang', phong: CAN, nguoi: {khang: {nhin: 0.6, bieu: 'buon', nhinY: [[0, 0.2], [3.0, 0.2], [3.5, 0.5]], ...NAM_AO}}, them: [vat()]})),
  o(K6(780), canMat({neo: 'Tôi biết rồi, tôi nói', ten: 'tôi biết rồi', ai: 'quy', phong: [1.6, 1.6], nguoi: {quy: {nhin: -0.7, nhinY: -0.2, bieu: 'met', noi: ['Tôi biết rồi, tôi nói'], cui: [[0, 0], [0.5, 0.2], [0.9, 0]]}}})),
  o(K6(780), dungNoi({neo: 'Cậu mà biết thì cậu', ten: 'hai người nhìn nhau, vai Khang chùng xuống', tam: [960, 640], phong: [1.2, 1.2], nguoi: {quy: {nhin: -0.8, nhinY: -0.2, bieu: 'met', noi: ['Cậu mà biết thì cậu']}, khang: {nhin: 0.8, nhinY: 0.3, bieu: [[0, 'buon'], [1.3, 'ngui']], ...NAM_AO}}, them: [vat()]})),
];
export const Canh52: React.FC = () => <CanhNhip dan={K6()} nhip={NHIP52} />;

// ======================================================================== cảnh 53
const vai: Nguoi['cam'] = {P: <g transform="translate(16 120)"><BaoTai buoc s={0.8} /></g>};
// @@canh 53
const NHIP53: Nhip[] = [
  o(DI({x: 880}, {x: 420}, {x: 1155}), dungNoi({neo: 'Tôi quay sang nắm', ten: 'nắm tay áo ông mà xin', tam: [1010, 620], phong: [1.3, 1.3], nguoi: {quy: {nhin: 1, bieu: 'rungRung', tayP: [[0, 20], [0.3, 78]], run: [[0.6, 2.6]]}, trac: {nhin: -1, bieu: 'lo', tayT: 62}}})),
  o(DI({x: 860}, {x: 420}, {x: 1240, cam: vai}, {hom}), dungNoi({neo: 'Ông gạt tay tôi', ten: 'gạt ra, xốc bao lên vai', tam: [960, 600], phong: TOAN, nguoi: {trac: {nhin: 0.3, liec: [[0, -1], [0.9, 0.6]], bieu: 'gian', tayT: [[0, 20], [0.2, 80], [0.5, 10]], tayP: [[0, 30], [0.9, 30], [1.3, 140]]}, quy: {nhin: 1, bieu: 'buon', tayP: [[0, 70], [0.25, 20]]}, khang: {nhin: 1, bieu: 'buon'}}})),
  o(DI({x: 640}, null, {x: 1130}, {}), dungNoi({neo: 'Trấn vào đâu', ten: 'dán bùa lên im lặng kiểu gì', tam: [1060, 600], phong: [1.15, 1.15], nguoi: {trac: {nhin: 0.6, liec: [[0, -1], [0.6, 1]], bieu: 'gian', noi: ['Trấn vào đâu', 'Nó mang khái niệm'], tayP: [[0, 20], [0.4, 100], [1.6, 100], [1.9, 60], [2.1, 100], [3.2, 100]]}, quy: {nhin: 1, bieu: 'nghiNgo'}}, giua: <DanVaoKhong />})),
  o(RONG, canVat({neo: 'Nó chỉ hiện nguyên', ten: 'chỉ hiện nguyên hình lúc nhận người', phong: TOAN, vat: [node(<MaiNhan />)]})),
  o(RONG, canVat({neo: 'Mà lúc ấy thì nó mải', ten: 'mải nhận người, sau lưng có gì cũng không thấy', phong: TOAN, vat: [node(<MaiNhan vay />)]})),
  o(DI({}, {}, {x: 1190, cam: vai}, {}), canMat({neo: 'Muốn trấn thì phải', ten: 'phải có người chịu bước vào', ai: 'trac', phong: [1.6, 1.6], nguoi: {trac: {nhin: -0.7, bieu: [[0, 'dutKhoat'], [1.9, 'nghiNgo']], noi: ['Muốn trấn thì phải', 'Cậu có biết ai ngu'], tayP: 140}}})),
  o(DI({x: 760}, {x: 360}, {x: 1190, cam: vai}, {}), dungNoi({neo: 'Ông nói xong thì nhìn', ten: 'hai người nhìn nhau', tam: [975, 620], phong: TRUNG, nguoi: {trac: {nhin: -1, bieu: [[0, 'nghiNgo'], [1.1, 'dai']], tayP: 140}, quy: {nhin: 1, bieu: [[0, 'thuong'], [0.9, 'dai']]}}})),
  o(DI({x: 760}, {x: 360}, {x: 1190, h: 1, cam: vai}, {}), dungNoi({neo: 'Ông vội bước nhanh', ten: 'ông vội đi nhanh hơn', tam: [960, 600], phong: TOAN, nguoi: {trac: {di: {x: 2150, chay: true, ra: true}, bieu: 'so', tayP: 140}, quy: {nhin: 1, bieu: 'dai'}, khang: {nhin: 1, bieu: 'lo'}}})),
  o(congQuan({trac: {vai: TRAC, x: 760, h: 1, cam: vai}}), dungNoi({neo: 'Ra tới cổng, ông còn', ten: 'ra tới cổng còn ngoái lại chỉ', tam: [960, 600], phong: TOAN, nguoi: {trac: {di: {x: 1160, tu: 0, den: 1.2}, nhin: -0.3, liec: [[0, 1], [1.2, 1], [1.4, -1]], bieu: [[0, 'met'], [1.4, 'gian']], tayT: [[0, 10], [1.4, 10], [1.65, 92]], tayP: 140}}})),
  o(congQuan({trac: {vai: TRAC, x: 1160, h: 1, cam: vai}}), canMat({neo: 'Tiền cậu mượn', ten: 'tiền cậu mượn, tôi ghi sổ cả rồi', ai: 'trac', phong: CAN, nguoi: {trac: {nhin: -0.8, bieu: 'gian', noi: ['Tiền cậu mượn'], tayT: 92, tayP: 140}}})),
  o(congQuan({trac: {vai: TRAC, x: 1160, h: 1, cam: vai}}), dungNoi({neo: 'Rồi ông đi mất', ten: 'tiếng xu xủng xoảng xa dần', tam: [960, 600], phong: TOAN, nguoi: {trac: {di: {x: 2200, tu: 0, den: 1.7, ra: true}, bieu: 'met', tayP: 140}}, them: [chuTo('xủng xoảng', 0.1, 0.9, 1180, 380, 92, -4, '#ffe27a'), chuTo('xủng xoảng', 0.9, 1.7, 1470, 430, 62, 4, '#ffe27a'), chuTo('xủng xoảng', 1.7, 2.5, 1690, 480, 38, -3, '#ffe27a')]})),
];
export const Canh53: React.FC = () => <CanhNhip dan={DI()} nhip={NHIP53} />;

// ======================================================================== cảnh 54: Diệu chỉ có tiếng, không hiện hình
const DT = (q: Partial<Nguoi> = {}): DanCanh => dien({khang: {vai: KHANG, x: 420, h: 1}, quy: {vai: QUY, x: 960, h: 0, ...q}});
const ap: Partial<Nguoi> = {cam: {P: 'dienThoai'}};
const LANH = (a = 0.2): Them => phuToi([[0, a]], '#10324a');
// @@canh 54
const NHIP54: Nhip[] = [
  o(DT(), dungNoi({neo: 'Trong điện chỉ còn tôi', ten: 'chỉ còn hai người và ba cái lưng tượng', tam: [960, 560], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'met', nhinY: 0.4}, khang: {nhin: 0.4, bieu: 'buon', liec: [[0, 0.4], [1.2, 1]]}}})),
  o(DT(), dungNoi({neo: 'Điện thoại trong túi', ten: 'túi áo rung lên', tam: ['quy'], phong: [1.6, 1.6], nguoi: {quy: {nhinY: [[0, 0], [0.25, 0.8]], bieu: 'nghiNgo', run: [[0, 1.1]], tayP: [[0, 8], [0.5, -20]]}}, them: [chuTo('rừ rừ', 0.05, 1.05, 1330, 790, 64, 5)]})),
  o(DT(), canVat({neo: 'Số lạ', ten: 'số lạ gọi tới', phong: TOAN, vat: [node(<ManDienThoai kieu="goi" />)]})),
  o({...DT(ap), vat: {gon: {C: GonNuoc, x: 1080, y: 690, tuong: true}}}, dungNoi({neo: 'Tôi áp máy vào tai', lech: 0.35, ten: 'giọng nói như vọng lên từ đáy nước', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0.2, bieu: [[0, 'nghiNgo'], [1.4, 'lo']], tayP: [[0, 60], [0.4, 150]]}}, them: [LANH(0.28)]})),
  o(DT(ap), canMat({neo: 'Giọng chua, mà hôm nay', ten: 'nhận ra giọng Diệu', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.2, bieu: [[0, 'nghiNgo'], [0.9, 'dai']], tayP: 150, liec: [[0, 0], [0.8, 1]]}}, them: [LANH(0.2)]})),
  o(DT(), canVat({neo: 'Anh Quý, Diệu nói', ten: 'chỉ có tiếng: em xin lỗi, em biết từ đêm đầu tiên', phong: TOAN, vat: [node(<ManDienThoai kieu="nghe" />)]})),
  o(DT(ap), canMat({neo: 'Biết cái gì, tôi hỏi', ten: 'Diệu, em biết cái gì', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.3, bieu: [[0, 'lo'], [1.0, 'hoangSo']], noi: ['Biết cái gì, tôi hỏi', 'Diệu, em biết cái gì'], tayP: 150}}, them: [LANH(0.2)]})),
  o(DT(), dungNoi({neo: 'Máy tắt', ten: 'máy tắt, bấm gọi lại, không đổ chuông', tam: ['quy'], phong: [1.6, 1.6], nguoi: {quy: {nhin: 0.3, nhinY: 0.8, bieu: 'hoangSo', cam: {P: 'dienThoai'}, tayP: [[0, 150], [0.25, 74], [0.6, 82], [0.8, 74], [1.0, 150]], tayT: [[0, 8], [0.4, 60], [0.9, 8]]}}, them: [LANH(0.2)]})),
  o(DT(), canVat({neo: 'Một giọng nữ đều đều', ten: 'số máy này đã ngừng sử dụng', phong: TOAN, vat: [node(<ManDienThoai kieu="ngung" />)]})),
  o(DT(ap), canMat({neo: 'Một giọng nữ đều đều', lech: 2.3, ten: 'từ sáu năm trước', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, bieu: 'matTrang', tayP: 150}}, them: [LANH(0.32)]})),
];
export const Canh54: React.FC = () => <CanhNhip dan={DT()} nhip={NHIP54} />;
