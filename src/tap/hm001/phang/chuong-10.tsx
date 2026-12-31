// Chương 10 hm001, cảnh 80–87: sáng và ấm. Máy tĩnh là chính, cú máy chỉ ở chỗ chạy và chỗ bật hài.
// Quy ước cho xem-nhip: mỗi nhịp viết `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng dòng `// @@canh N`.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {theoMoc} from '../../../hoat-hinh/dong';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {CanhNhip, type DanCanh, type Nguoi, type Nhip, type VatLon} from '../../../hoat-hinh/phang/nhip';
import {HomCongDuc, PhongBiDo} from './do-hm001';
import {bac} from './nen-ch01';
import {Cho, Dat, GiayNo, NAU, Nay, NotNhac, Svg, TatTieng, TiaNang, Tim, TocBay, chuTo, dem, lop, phuToi, thoai} from './do-ch01';
import {AT, CAN, KHANG, QUY, TOAN, TRUNG, TB, cauLuat, cauThang, chup, dienMat, dui, hangSo, hopDem, node, o, phongTro, quangTruongDan, quyGhe} from './chung';
import {AnhCuoi, CuaSoDem, ApSuat, BangGia, BongCauHon, CaiKhuy, CoBinh, CuaNuaDem, DonXin, GiauBai, GiayDanHom, GioTat, HaiToGiay, Khoo, GiayDieu, LaBai, MotOCua, BinhMinh, ChanDap, XoayVong, NamHao, NamNangTien, Nen, OBinhLuan, SoSanh, SoVaKho, TOI_PHONG, TangVat, ThungTien, TinNhan, ToSon, chuDong} from './do-ch10';
import {DoiNhay} from './do-ch05';
import {DieuCut, XeNgang} from './do-ch09';

const TL = 'hm001-tu-lanh', TRAC = 'hm001-trac', DIEU = 'hm001-dieu', KV = 'hm001-khang-vest', TT = 'hm001-ong-tieu-trai';
const B = (i: number) => bac(i);

// ======================================================================== cảnh 81
const DON = (nguoi: DanCanh['nguoi'], vat?: DanCanh['vat']): DanCanh => ({nen: 'don-khong-co', gio: 'ngay', y: 1010, s: 1.12, mayTinh: true, nguoi, vat});
const QUE = (nguoi: DanCanh['nguoi'], gio: 'ngay' | 'chieu' = 'ngay'): DanCanh => ({nen: 'nha-que', gio, y: 1010, s: 1.12, mayTinh: true, nguoi});
const cui81 = QUE({khang: {vai: KHANG, x: 760, h: 1}, me: {vai: 'hm001-me-dieu', x: 1190, h: -1}}, 'chieu');
// @@canh 81
const NHIP81: Nhip[] = [
  o(DON({khang: {vai: KHANG, x: -120, h: 1, an: true, cam: {P: <PhongBiDo />}}, ca: {vai: 'dv-cong-an', x: 1330, h: -1}}), dungNoi({neo: 'Sáng hôm ấy, Khang', ten: 'Khang bước vào đồn, phong bì đỏ trong tay', tam: [960, 600], phong: TOAN, nguoi: {khang: {di: {x: 760, tu: 0, den: 1.5, vao: true}, tayP: [[0, 20], [1.5, 66]], bieu: 'dutKhoat'}, ca: {bieu: [[0, 'thuong'], [1.4, 'nghiNgo']]}}})),
  o(DON({}), canVat({neo: 'Cậu mang theo cái phong', ten: 'hai tờ giấy: Lâm Quý và Diệu', phong: TOAN, vat: [node(<HaiToGiay />)]})),
  o(DON({}), canVat({neo: 'Cậu mang cả cuốn sổ', ten: 'cuốn sổ và địa chỉ kho tượng', phong: TOAN, vat: [node(<SoVaKho />)]})),
  o({nen: 'pho-tran', gio: 'ngay', y: 1010, s: 1, mayTinh: true, nguoi: {}}, dungNoi({neo: 'Tủ Lạnh lái xe đưa', ten: 'mở hết cửa kính cho ồn', cuMay: {lac: [[0, 3, 2.5, true]]}, tam: [960, 600], phong: TOAN, giua: <><GioTat y0={300} y1={760} /><XeDi /></>, them: [chuTo('PHÀNH PHẠCH!', 0.5, 2.6, 960, 170, 104, -4)]})),
  o(QUE({khang: {vai: KHANG, x: 700, h: 1, cam: {P: 'donDatHang'}}, me: {vai: 'hm001-me-dieu', x: 1220, h: -1}}), dungNoi({neo: 'Khai xong, Khang tìm', ten: 'tới nhà Diệu, đưa tờ giấy', tam: ['khang', 'me'], phong: TRUNG, nguoi: {khang: {bieu: 'buon', tayP: [[0, 20], [0.6, 74]], noi: ['Khai xong, Khang tìm']}, me: {bieu: 'lo', nhinY: [[0, 0], [1.2, 0.6]]}}})),
  o(cui81, canMat({neo: 'Khai xong, Khang tìm', lech: 2.9, ten: 'tờ giấy nợ không còn hiệu lực', ai: 'me', phong: CAN, nguoi: {me: {nhin: -0.6, bieu: [[0, 'nghiNgo'], [0.8, 'rungRung']], tayMat: {P: [[0, 0], [0.9, 0], [1.4, 1]]}}}})),
  o(cui81, dungNoi({neo: 'Khai xong, Khang tìm', lech: 4.8, ten: 'Khang cúi đầu xin lỗi', tam: ['khang', 'me'], phong: TRUNG, nguoi: {khang: {bieu: 'buon', cui: [[0, 0], [0.7, 1]]}, me: {bieu: 'rungRung'}}})),
  o({...cui81, nguoi: {khang: {vai: KHANG, x: 760, h: 1, bieu: 'buon'}, me: {vai: 'hm001-me-dieu', x: 1190, h: -1, bieu: 'rungRung'}}}, dungNoi({neo: 'Cậu đứng cúi như thế', ten: 'cúi rất lâu', tam: [960, 600], phong: TOAN, nguoi: {khang: {cui: 1, bieu: 'buon'}, me: {bieu: 'rungRung', nhinY: 0.4}}})),
];
function XeDi() { const f = useCurrentFrame(); return <XeNgang x={theoMoc(f, [[0, 620], [84, 1300]], (k) => k)} y={1010} s={1.25} truoc={{x: 0, y: 0, s: 0.72, vai: TL, bieu: [[0, 'thuong']], quay: 0.6}} sau={{x: 0, y: 0, vai: KHANG, bieu: [[0, 'dutKhoat']], quay: 0.6}} />; }
export const Canh81: React.FC = () => <CanhNhip dan={DON({})} nhip={NHIP81} />;

// ======================================================================== cảnh 82
const TRAI = (nguoi: DanCanh['nguoi'], vat?: DanCanh['vat']): DanCanh => ({nen: 'phong-tam-giu', gio: 'chieu', y: 1010, s: 1.12, mayTinh: true, nguoi, vat});
const TOI82 = lop(() => <Nen m="rgba(14,18,46,.6)" />);
const homGoc: VatLon = {C: () => <g transform="scale(.8)"><HomCongDuc /><g transform="translate(0 -52)"><GiayDanHom /></g></g>, x: 960, y: 905};
const N10 = (tu: number, b: number): [number, number, string][] => Array.from({length: 10}, (_, i) => [i + 1, tu + i * b, '#c22a22']);
// @@canh 82
const NHIP82: Nhip[] = [
  o({...TRAI({tieu: {vai: TT, x: 1130, h: -1}}), gio: 'ngay'}, dungNoi({neo: 'Ông Tiêu thì vào trại', ten: 'ông Tiêu vào trại', tam: [960, 600], phong: TOAN, nguoi: {tieu: {bieu: 'lo', liec: [[0, -1], [0.6, 1], [1.1, -1]]}}})),
  o(TRAI({tieu: {vai: TT, x: 1130, h: -1}}), dungNoi({neo: 'Trong ấy mười giờ tắt', ten: 'mười giờ tắt đèn, cấm nói chuyện', tam: [960, 600], phong: TOAN, nguoi: {tieu: {bieu: [[0, 'lo'], [0.7, 'hoangSo']], giat: [0.6], tayMat: {P: [[0, 0], [0.8, 0], [1.2, 1]]}}}, them: [lop(({at}) => { const f = useCurrentFrame(); return f < at(0.6) ? null : <Nen m="rgba(14,18,46,.68)" />; }), chuTo('TÁCH', 0.6, 1.5, 930, 330, 70, -5, '#cfd4de')]})),
  o(TRAI({}), dungNoi({neo: 'Nghe đâu đêm nào hắn', ten: 'nửa đêm ngồi bật dậy', cuMay: {di: [[0.75, 1, 960, 540], [0.92, 1.25, 1400, 640]]}, tam: [960, 600], phong: TOAN, giua: <NamRoiBat />, them: [TOI82]})),
  o(TRAI({tieu: {vai: TT, x: 960, h: 0}}), dungNoi({neo: 'Nghe đâu đêm nào hắn', lech: 1.7, ten: 'đếm to một tới mười, rồi đếm lại', tam: [960, 640], phong: [1.2, 1.2], nguoi: {tieu: {nhin: 0, bieu: 'kinhHai', moHoi: true, noi: [['Nghe đâu đêm nào', 1.7, -2.2]], tayP: [[0, 30], [0.3, 70], [0.6, 30], [0.9, 70], [1.2, 30], [1.5, 70], [1.8, 30], [2.1, 70]]}}, them: [TOI82, hangSo([...N10(0, 0.12)], {y: 150, den: 1.35, co: 0.9}), hangSo([...N10(1.5, 0.12)], {y: 150, tu: 1.35, co: 0.9})]})),
  o(TRAI({}), canVat({neo: 'Nghe đâu đêm nào hắn', lech: 4.3, ten: 'đơn xin sang phòng có người ngáy to', phong: TOAN, vat: [node(<DonXin />)]})),
  o(TRAI({tieu: {vai: TT, x: 560, h: 1}}), dungNoi({neo: 'Trong phòng ấy có', ten: 'nhìn chằm chằm bức tường trống', tam: [960, 600], phong: TOAN, nguoi: {tieu: {nhin: 1, bieu: 'hoangSo', liec: [[0, 1], [1.4, 1], [1.6, -1], [2, 1]]}}, them: [lop(() => <Nen m="rgba(10,12,36,.74)" />)]})),
  o(TRAI({tieu: {vai: TT, x: 960, h: 0}}), canMat({neo: 'Người ta chỉ biết là', ten: 'không dám ngừng đếm', ai: 'tieu', phong: CAN, nguoi: {tieu: {nhin: 0, bieu: 'kinhHai', moHoi: true, noi: ['Người ta chỉ biết là'], liec: [[0, 0], [0.6, 1], [1, -1], [1.4, 0]]}}, them: [TOI82, dem([[0, '1'], [0.3, '2'], [0.6, '3'], [0.9, '4'], [1.2, '5'], [1.5, '6']], undefined, 1640, 220)]})),
  o(phongTro({}), canVat({neo: 'Ba trăm vạn của tôi', ten: 'ba trăm vạn thành tang vật', phong: TOAN, vat: [node(<TangVat />)]})),
  o(phongTro({quy: {vai: QUY, x: 700, h: 0}}), dungNoi({neo: 'Tôi hết nợ, và cũng', ten: 'giấy nợ rụng hết, lộn túi rỗng', tam: [900, 600], phong: TOAN, giua: <GiayRung />, nguoi: {quy: {nhin: 0, bieu: [[0, 'vui'], [1.0, 'met']], nhinY: [[0, -0.4], [0.9, 0], [1.1, 0.7]], tayT: [[0, 60], [0.7, 60], [1.1, 24]], tayP: [[0, 60], [0.7, 60], [1.1, 24]]}}})),
  o(dienMat({quy: {vai: QUY, x: 700, h: 1}, trac: {vai: TRAC, x: 1200, h: -1}}), dungNoi({neo: 'Đạo trưởng Trác gọi', ten: 'trịnh trọng gọi tới', tam: ['quy', 'trac'], phong: TRUNG, nguoi: {quy: {bieu: 'nghiNgo', tayP: [[0, 8], [0.7, 70]]}, trac: {bieu: 'dutKhoat', tayT: [[0, 8], [0.4, 76]]}}})),
  o(dienMat({}), canVat({neo: 'Đạo trưởng Trác gọi', lech: 1.3, ten: 'đếm trả đúng năm hào', phong: TOAN, vat: [node(<NamHao />)]})),
  o(dienMat({quy: {vai: QUY, x: 700, h: 1}, trac: {vai: TRAC, x: 1200, h: -1}}), dungNoi({neo: 'Quán này không nợ ai', ten: 'quán này không nợ ai', tam: ['quy', 'trac'], phong: TRUNG, nguoi: {trac: {noi: [['Quán này không nợ', 0, -0.5]], bieu: 'dutKhoat', tayT: [[0, 60], [0.5, 8]]}, quy: {nhinY: 0.8, bieu: 'met', tayP: 66}}})),
  o(dienMat({trac: {vai: TRAC, x: 1390, h: -1}}, {hom: {...homGoc, y: 905}}), dungNoi({neo: 'Cái hòm công đức được', ten: 'hòm nằm dưới chân ba pho tượng', tam: [960, 600], phong: TOAN, nguoi: {trac: {di: {x: 1500, tu: 0.9, den: 2.2}, bieu: 'thuong'}}})),
  o(dienMat({}, {hom: homGoc}), dungNoi({neo: 'Cái hòm công đức được', lech: 3.4, ten: 'tờ giấy: hòm này đã có người', tam: [960, 790], phong: [2.6, 2.6], nguoi: {hom: {rung: [[2.0, 14, 5]]}}})),
];
function GiayRung() {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', inset: 0, translate: `0 ${Math.max(0, f - 6) ** 2 * 1.5}px`, rotate: `${Math.max(0, f - 6) * 0.3}deg`}}><GiayNo x={190} y={190} cot={3} hang={4} tu={-200} /><GiayNo x={1080} y={150} cot={3} hang={4} tu={-200} /></div>;
}
function NamRoiBat() {
  const f = useCurrentFrame(), d = f >= 23;
  return d ? <NguoiPhang x={1500} y={716} s={1} vai={TT} seed="tieu" tu="ghe" quay={-0.5} giat={[24]} bieu={[[0, 'kinhHai']]} tayT={50} tayP={50} />
    : <NguoiPhang x={1700} y={712} s={0.9} vai={TT} seed="tieu" tu="nam" bieu={[[0, 'nham']]} />;
}
export const Canh82: React.FC = () => <CanhNhip dan={TRAI({})} nhip={NHIP82} />;

// ======================================================================== cảnh 83
const KX = 510, bx = B(0)[0] + 24, by = B(0)[1] - 2;
const CT = (nguoi: DanCanh['nguoi'], p: Partial<React.ComponentProps<typeof CoBinh>> = {}, mo: [number, number][] = [[0, 1]]): DanCanh => { const d = cauThang(nguoi, [true, true, true], mo, false); return {...d, mayTinh: true, sau: <><Svg><path d="M 136 446 H 374 V 1000 H 136 Z" fill="#fff0c4" /></Svg>{mo[0][1] ? <Svg><path d="M 136 446 H 374 V 1000 H 136 Z" fill="#fff3d0" /><g transform="translate(136 446) scale(.14 1) skewY(7)"><rect width={238} height={554} fill="#9aa0a8" stroke="#1b1414" strokeWidth={5} /></g><path d="M 150 1000 L 374 1000 L 560 1075 L 200 1075 Z" fill="#fff0b0" opacity={0.6} /></Svg> : d.sau}</>, vat: {...d.vat, binh: {C: () => <g transform="scale(.95)"><CoBinh {...p} /></g>, x: bx, y: by}}}; };
const khQuy = (x = KX, vai = KV): Nguoi => ({vai, x, h: 1, tu: 'quy'});
const QC: Nguoi = {vai: QUY, x: 245, h: 1};
const KH = (vai = KV): DanCanh => CT({quy: QC, khang: khQuy(KX + 20, vai)});
const SauLungV: React.FC = () => <><NguoiPhang x={430} y={1420} s={1.35} vai={QUY} seed="quy" lung tayP={[[0, 20], [14, 118]]} /></>;
// @@canh 83
const NHIP83: Nhip[] = [
  o(phongTro({quy: {vai: QUY, x: 760, h: 1, cam: {P: 'dienThoai'}}}), dungNoi({neo: 'Vài hôm sau, giữa', ten: 'điện thoại rung', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0.5, nhinY: 0.5, tayP: [[0, 20], [0.4, 92]], bieu: [[0, 'met'], [0.9, 'nghiNgo']]}}, them: [chuTo('Tinh!', 0.2, 1.3, 1290, 330, 90, 8, '#ffe27a')]})),
  o(phongTro({}), canVat({neo: 'Vài hôm sau, giữa', lech: 1.5, ten: 'tin nhắn của Khang', phong: TOAN, vat: [node(<TinNhan ten="Khang VIP" dong={[[4, 'Đại sư ơi, gấp!'], [24, 'Tới Kim Đỉnh ngay'], [48, 'Đi lối cầu thang|thoát hiểm nhé']]} />)]})),
  o({nen: 'pho-tran', gio: 'ngay', y: 1020, s: 1.1, mayTinh: true, nguoi: {quy: {vai: QUY, x: -100, h: 1, cam: {P: dui}, an: true}}}, dungNoi({neo: 'Tôi vớ lấy dùi cui', ten: 'chạy một mạch', cuMay: {di: [[0, 1.4, 700, 640], [1.7, 1.4, 1240, 640]], lac: [[0, 1.9, 4, true]]}, tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 1700, tu: 0, den: 1.8, chay: true, vao: true}, bieu: 'dutKhoat'}}})),
  o(cauThang({quy: {vai: QUY, x: 60, h: 1, an: true, cam: {P: chup}}}, [true, true, true], [[0, 0], [8, 1]], false), dungNoi({neo: 'Tôi đẩy cửa ra, và', ten: 'xông vào, dùi cui chĩa sẵn', cuMay: {lac: [[0.15, 0.6, 14]]}, tam: [430, 690], phong: TRUNG, nguoi: {quy: {di: {x: 330, tu: 0.15, den: 0.8, vao: true}, tayP: 78, bieu: [[0, 'dutKhoat'], [1.1, 'dai']]}}})),
  o(CT({quy: QC, khang: {vai: KV, x: KX, h: 1, tu: 'xom'}}, {vay: 0, son: 0}), dungNoi({neo: 'Tôi đẩy cửa ra, và', lech: 1.55, ten: 'Khang mặc vest ngồi xổm trước cái bình', tam: [560, 700], phong: TRUNG, giuNguoi: true, nguoi: {quy: {bieu: 'dai', nhin: 1}, khang: {nhin: 1, nhinY: -0.2, bieu: 'cuoiTuoi', tayP: [[0, 40], [0.8, 74], [1.5, 60], [2.2, 74]]}}})),
  o(KH(), canVat({neo: 'Cậu mặc cho nó một', ten: 'mặc váy hoa, cài từng khuy', phong: TOAN, vat: [node(<CaiKhuy />)]})),
  o(CT({khang: khQuy()}, {son: 0}), canMat({neo: 'Rồi cậu mở thỏi son', ten: 'nín thở', ai: 'khang', phong: CAN, nguoi: {khang: {nhin: 0.8, bieu: 'coNen', run: true, moHoi: true}}})),
  o(KH(), canVat({neo: 'Rồi cậu mở thỏi son', lech: 1.0, ten: 'tô lên vòi phun', phong: TOAN, vat: [node(<ToSon />)]})),
  o(KH(), canVat({neo: 'Rồi cậu mở thỏi son', lech: 2.65, ten: 'lem thì chấm lại', phong: TOAN, vat: [node(<ToSon cham />)]})),
  o(KH(), dungNoi({neo: 'Xong xuôi, cậu quỳ', ten: 'quỳ một gối xuống', tam: [620, 720], phong: TRUNG, nguoi: {khang: {nhin: 1, nhinY: -0.2, bieu: 'cuoiTuoi', tayP: [[0, 8], [0.6, 8], [1.1, 78]]}}, them: [lop(() => <Tim x={bx} y={by - 330} tu={34} />)]})),
  o(KH(), canMat({neo: 'Cô Bình, cậu rủ rỉ', ten: 'hôm ấy tôi không được tỉnh táo', ai: 'khang', phong: CAN, nguoi: {khang: {nhin: 0.8, bieu: 'soLang', noi: ['Cô Bình, cậu rủ rỉ']}}})),
  o(KH(), dungNoi({neo: 'Cô Bình, cậu rủ rỉ', lech: 2.2, ten: 'cô Bình lắng nghe', tam: [bx + 10, by - 150], phong: [2.2, 2.2], an: ['khang'], giuNguoi: true, them: [thoai('Tôi đường đột quá…', 0.1, 1.8, 1130, 170, {co: 64})]})),
  o(KH(), dungNoi({neo: 'Nhưng tôi khen cô đẹp', ten: 'khen thật', tam: [620, 720], phong: TRUNG, nguoi: {khang: {nhin: 1, bieu: 'cuoiTuoi', noi: ['Nhưng tôi khen cô đẹp'], tayP: 78, tayMat: {T: [[0, 0], [0.4, 0.5]]}}}, them: [lop(() => <><Tim x={bx} y={by - 300} tu={4} /><Tim x={bx - 60} y={by - 330} tu={22} /></>)]})),
  o(CT({quy: {...QC, cam: {P: dui}}, khang: khQuy(KX + 20)}), canMat({neo: 'Tôi rút dùi cui ra ngay', ten: 'rút dùi cui ngay', cuMay: {di: [[0.2, 1, 960, 540], [0.35, 1.25, 960, 540]]}, ai: 'quy', phong: [1.6, 1.6], nguoi: {quy: {nhin: 1, bieu: 'dutKhoat', tayP: [[0, 20], [0.3, 116]]}}})),
  o(CT({quy: {...QC, cam: {P: dui}}, khang: khQuy()}), dungNoi({neo: 'Tôi nhìn lên trần', ten: 'đèn sáng trưng', tam: [960, 600], phong: TOAN, giuNguoi: true, nguoi: {quy: {nhinY: -1, bieu: 'nghiNgo', tayP: 100, liec: [[0, 0], [0.6, 1], [1.2, 0.3]]}, khang: {nhin: 1, bieu: 'cuoiTuoi'}}})),
  o(CT({quy: QC, khang: khQuy(KX + 20)}), canMat({neo: 'Tôi hít một hơi', ten: 'hít hít, không có mùi gì', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, nhinY: -0.4, bieu: 'nghiNgo', ngui: [[0.1, 1.4]], liec: [[0, -1], [0.7, 1], [1.4, 0]]}}})),
  o(TB, dungNoi({neo: 'Tôi nhìn bóng Khang', ten: 'đếm bóng: vẫn chỉ hai tay', tam: [960, 600], phong: TOAN, giua: <><BongCauHon dem={[18, 34, 52, 68, 84]} /><SauLungV /></>})),
  o(CT({quy: {...QC, cam: {P: dui}}, khang: khQuy()}), dungNoi({neo: 'Giữa trưa, trời nắng', ten: 'không có một con ma nào', tam: [960, 600], phong: TOAN, giuNguoi: true, nguoi: {quy: {nhin: 0, bieu: [[0, 'nghiNgo'], [1.2, 'met']], tayP: [[0, 100], [1.4, 30]]}, khang: {nhin: 1, bieu: 'cuoiTuoi', cui: [[0, 0], [0.8, 0.5], [1.6, 0]]}}, them: [chuTo('SỐ MA: 0', 1.0, 2.7, 1180, 420, 120, -4, '#ffe27a')]})),
  o(CT({quy: {...QC, cam: {P: dui}}, khang: khQuy(KX + 20)}), dungNoi({neo: 'Tôi cất dùi cui đi', ten: 'cất dùi cui', tam: [430, 700], phong: TRUNG, giuNguoi: true, nguoi: {quy: {nhin: 0.6, bieu: 'met', tayP: [[0, 90], [0.7, 4]]}}})),
  o(CT({quy: QC, khang: khQuy(KX + 20)}), canMat({neo: 'Ca này thì điện', ten: 'ca này điện không chữa được', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, bieu: 'met', liec: [[0, 1], [0.6, 1], [0.85, 0]], cui: [[0, 0], [0.9, 0.3]]}}})),
  o(CT({quy: {...QC, tu: 'nep'}, khang: khQuy()}), dungNoi({neo: 'Tôi đứng tựa cửa', ten: 'tựa cửa nhìn', tam: [560, 700], phong: TRUNG, giuNguoi: true, nguoi: {quy: {nhin: 1, bieu: 'thuong'}, khang: {nhin: 1, bieu: 'cuoiTuoi', tayP: [[0, 60], [0.5, 80], [1.0, 60], [1.5, 80]]}}})),
  o(TB, canVat({neo: 'Cậu thì mập tròn', ten: 'cậu tròn, nó cũng tròn', phong: TOAN, vat: [node(<SoSanh />)]})),
  o(TB, canVat({neo: 'Cậu hay đỏ mặt', ten: 'cậu đỏ, nó cũng đỏ', phong: TOAN, vat: [node(<SoSanh do />)]})),
  o(TB, canVat({neo: 'Càng nhìn tôi càng', ten: 'ảnh cưới đẹp đôi', phong: TOAN, vat: [node(<AnhCuoi />)]})),
  o(CT({quy: QC, khang: khQuy(KX + 20)}), canMat({neo: 'Rồi tôi lại thấy tủi', ten: 'tủi thân', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.8, nhinY: 0.2, bieu: [[0, 'thuong'], [0.4, 'buon']]}}})),
  o(KH(), dungNoi({neo: 'Tới cái bình cứu hỏa', ten: 'có người may váy, có người quỳ xin lỗi', tam: [620, 720], phong: TRUNG, nguoi: {khang: {nhin: 1, bieu: 'cuoiTuoi', cui: [[0, 0], [0.5, 0], [0.9, 0.9], [1.5, 0.9], [1.9, 0]], tayP: [[0, 80], [2.1, 60], [2.5, 84], [2.9, 60]]}}, them: [lop(() => <Tim x={bx} y={by - 330} tu={40} />)]})),
  o({nen: 'pho-tran', gio: 'ngay', y: 1080, s: 1.5, mayTinh: true, sau: <TiaNang />, nguoi: {quy: {vai: QUY, x: 960, h: 0, cam: {P: dui}}}}, dungNoi({neo: 'Còn tôi, cứu cả thành', ten: 'cứu cả thành phố', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'dutKhoat', tayP: [[0, 90], [0.35, 168]], tayT: 44}}, them: [chuTo('CỨU CẢ THÀNH PHỐ', 0.15, 1.6, 960, 1000, 110, -2, '#fff6d8')]})),
  o(phongTro({quy: {vai: AT, x: 960, h: 0}}), dungNoi({neo: 'Còn tôi, cứu cả thành', lech: 1.55, ten: 'về nhà một mình chịu lạnh', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0, nhinY: 0.5, bieu: 'buon', run: [[0.2, 1.7]], tayT: [[0, 8], [0.3, -34]], tayP: [[0, 8], [0.3, -34]]}}, them: [lop(() => <><GioTat y0={300} y1={900} /></>)]})),
  o(CT({quy: QC, khang: khQuy(KX + 20)}), canMat({neo: 'Nhưng nghĩ kỹ lại', ten: 'nghĩ kỹ lại', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, nhinY: -0.6, bieu: 'nghiNgo', liec: [[0, 1], [0.8, 0.2]], tayMat: {P: [[0, 0], [0.4, 0.9]]}}}})),
  o(phongTro({quy: {vai: AT, x: 700, h: 1, tu: 'quy'}}, {co: {C: () => <g transform="scale(1.05)"><CoBinh /></g>, x: 1040, y: 1010}}), dungNoi({neo: 'Nhưng nghĩ kỹ lại', lech: 1.55, ten: 'sáng nào cũng kiểm tra áp suất', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 1, bieu: [[0, 'met'], [1.4, 'lo']], tayP: [[0, 40], [0.5, 88]], moHoi: [[1.4, 4]]}}, them: [lop(() => <ApSuat />, 'man'), thoai('Em thấy trong người|thế nào?', 1.3, 3.3, 520, 250, {co: 56, duoi: 0.6})]})),
  o(TB, canVat({neo: 'Thôi, tôi thà cô đơn', ten: 'năm nàng tiên', phong: TOAN, vat: [node(<NamNangTien />)]})),
];
export const Canh83: React.FC = () => <CanhNhip dan={KH()} nhip={NHIP83} />;
// ======================================================================== cảnh 84
const MC = 'hm001-manocanh-moi', MT = 'hm001-manocanh-tinh';
const PT = (nguoi: DanCanh['nguoi'], vat?: DanCanh['vat']): DanCanh => ({...phongTro(nguoi, vat), mayTinh: true});
const thung: VatLon = {C: () => <ThungTien s={1.15} />, x: 1540, y: 1000};
const banBai: VatLon = {C: () => <g><path d="M -190 -96 H 190 L 220 -60 H -220 Z" fill="#9a6a40" stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" /><rect x={-196} y={-60} width={26} height={70} fill="#7a4f2e" stroke="#1b1414" strokeWidth={5} /><rect x={170} y={-60} width={26} height={70} fill="#7a4f2e" stroke="#1b1414" strokeWidth={5} /></g>, x: 960, y: 1010};
const danhBai = (): DanCanh => PT({quy: {vai: AT, x: 610, y: 1000, h: 1, tu: 'bet'}, dieu: {vai: MC, x: 1310, y: 1000, h: -1, tu: 'bet'}}, {ban: banBai});
const ChiaBai: React.FC = () => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: 8}, (_, i) => { const a = 4 + i * 6, k = Math.max(0, Math.min(1, (f - a) / 6)); if (f < a) return null; const sang = i % 2 === 0, tx = sang ? 830 + i * 16 : 1040 + i * 14, ty = 928; return <g key={i} transform={`translate(${1200 + (tx - 1200) * k} ${830 + (ty - 830) * k - 70 * Math.sin(Math.PI * k)}) rotate(${(1 - k) * 260 + (i - 4) * 4}) scale(.62 .5)`}><LaBai up /></g>; })}</Svg>;
};
// @@canh 84
const NHIP84: Nhip[] = [
  o(PT({quy: {vai: QUY, x: 640, h: 1}, dieu: {vai: DIEU, x: 1080, h: 0, ma: 0.14}}), dungNoi({neo: 'Diệu thì có thể đi rồi', ten: 'Diệu có thể đi rồi', tam: ['quy', 'dieu'], phong: TRUNG, nguoi: {quy: {bieu: 'buon', nhin: 1}, dieu: {bieu: 'thuong', nhin: -0.4}}})),
  o(dienMat({trac: {vai: TRAC, x: 720, h: 1}, dieu: {vai: DIEU, x: 1200, h: -1, ma: 0.14}}), dungNoi({neo: 'Đạo trưởng Trác bảo', ten: 'không còn vướng gì nữa', tam: ['trac', 'dieu'], phong: TRUNG, nguoi: {trac: {bieu: 'dutKhoat', tayP: [[0, 20], [0.5, 80], [1.1, 60], [1.7, 80]]}, dieu: {bieu: 'thuong', tayMat: {T: [[0, 0], [1.2, 0], [1.6, 0.7]]}}}})),
  o(dienMat({}), canVat({neo: 'Đạo trưởng Trác bảo', lech: 2.1, ten: 'bảng giá người quen', phong: TOAN, vat: [node(<BangGia />)]})),
  o(dienMat({trac: {vai: TRAC, x: 720, h: 1}, dieu: {vai: DIEU, x: 1200, h: -1, ma: 0.14}}), canMat({neo: 'Diệu bảo chưa vội', ten: 'chưa vội', ai: 'dieu', phong: CAN, nguoi: {dieu: {liec: [[0, 0], [0.25, -0.5], [0.5, 0.5], [0.75, -0.5], [1, 0]], bieu: 'cuoiTuoi', noi: ['Diệu bảo chưa vội']}}})),
  o(PT({quy: {vai: QUY, x: 620, h: 1}, dieu: {vai: DIEU, x: 1230, h: -1, ma: 0.14}}, {thung}), dungNoi({neo: 'Cô còn thua tôi cả', ten: 'cả một thùng tiền âm phủ phải gỡ', tam: [1080, 640], phong: [1.2, 1.2], nguoi: {dieu: {liec: [[0, 1], [1.2, 1], [1.4, -1]], bieu: 'nghiNgo', tayP: [[0, 20], [0.4, 70]]}, quy: {bieu: 'cuoiToe', tayMat: {P: [[0, 0], [1.3, 0], [1.7, 0.6]]}}, thung: {rung: [[0.5, 12, 4]]}}})),
  o(PT({quy: {vai: QUY, x: 620, h: 1}, man: {vai: MT, x: 1040, h: 0}}), dungNoi({neo: 'Tôi mua cho cô một', ten: 'ma nơ canh mới đủ hai tay', tam: ['quy', 'man'], phong: TRUNG, nguoi: {quy: {bieu: 'cuoiToe', tayP: [[0, 20], [0.3, 86]]}, man: {nhin: 0, bieu: 'thuong', tayT: [[0, 10], [0.9, 10], [1.15, 70]], tayP: [[0, 10], [1.3, 10], [1.55, 70]]}}, them: [hangSo([[1, 1.1], [2, 1.5]], {so: 2, y: 210, co: 0.8})]})),
  o(PT({man: {vai: MT, x: 960, h: 0}, dieu: {vai: DIEU, x: 520, h: 1, ma: 0.14}}), dungNoi({neo: 'Cô đi vòng quanh nó', ten: 'đi vòng quanh ngắm nghía', tam: [960, 600], phong: [1.12, 1.12], giuNguoi: true, nguoi: {man: {nhin: 0, bieu: 'thuong'}, dieu: {di: {x: 1390, tu: 0, den: 1.25}, liec: [[0, 1], [0.6, 1], [1.25, -1]], bieu: 'nghiNgo'}}})),
  o(PT({man: {vai: MT, x: 960, h: 0}, dieu: {vai: DIEU, x: 1390, h: -1, ma: 0.14}}), dungNoi({neo: 'Cô đi vòng quanh nó', lech: 1.3, ten: 'chê mặt như kế toán', tam: ['man', 'dieu'], phong: TRUNG, nguoi: {man: {nhin: 0, bieu: 'thuong'}, dieu: {bieu: 'nghiNgo', nhin: -1, noi: [['Cô đi vòng quanh nó', 1.3, -0.9]], tayT: [[0, 20], [0.2, 78]]}}, them: [lop(() => <KinhKeToan x={960} y={655} s={1.2} tu={8} />)]})),
  o(PT({dieu: {vai: MC, x: 960, h: 0}}), dungNoi({neo: 'Cô đi vòng quanh nó', lech: 2.35, ten: 'chui vào, ma nơ canh cựa quậy', cuMay: {lac: [[0.1, 0.5, 14]]}, tam: ['dieu'], phong: TRUNG, nguoi: {dieu: {giat: [0.1], bieu: [[0, 'thuong'], [0.35, 'cuoiToe']], tayT: [[0, 10], [0.4, 100], [0.8, 60]], tayP: [[0, 10], [0.4, 100], [0.8, 60]]}}, them: [lop(() => <Dat x={960} y={700}><KhoiPhut /></Dat>)]})),
  o(danhBai(), dungNoi({neo: 'Việc đầu tiên cô làm', ten: 'chia bài bằng tay phải mới', tam: [960, 640], phong: [1.25, 1.25], giua: <ChiaBai />, nguoi: {dieu: {bieu: 'cuoiToe', tayT: [[0, 40], [0.2, 86], [0.4, 60], [0.6, 86], [0.8, 60], [1, 86], [1.2, 60], [1.4, 86], [1.6, 60]]}, quy: {bieu: 'vui', nhinY: 0.4}}})),
  o(danhBai(), canVat({neo: 'Việc thứ hai là giấu', ten: 'giấu một lá vào ống tay áo', phong: TOAN, vat: [node(<GiauBai />)]})),
  o(danhBai(), canMat({neo: 'Tôi nhìn thấy, và tôi', ten: 'nhắm mắt, hé một bên', ai: 'quy', phong: CAN, nguoi: {quy: {liec: [[0, 1], [0.6, 1], [0.8, 0.3]], bieu: [[0, 'nghiNgo'], [0.75, 'nham'], [1.35, 'nheNhom']]}}})),
];
function KinhKeToan({x, y, s, tu}: {x: number; y: number; s: number; tu: number}) {
  const f = useCurrentFrame(), k = Math.min(1, Math.max(0, (f - tu) / 7));
  return f < tu ? null : <Svg><g transform={`translate(${x} ${y - 160 * (1 - k)}) scale(${s})`} fill="rgba(200,230,240,.35)" stroke="#1b1414" strokeWidth={7}><rect x={-72} y={-30} width={62} height={48} rx={10} /><rect x={10} y={-30} width={62} height={48} rx={10} /><path d="M -10 -8 H 10 M -72 -10 L -98 -18 M 72 -10 L 98 -18" /></g></Svg>;
}
function KhoiPhut() {
  const f = useCurrentFrame(), k = Math.min(1, f / 14);
  return k >= 1 ? null : <g>{Array.from({length: 9}, (_, i) => { const a = i * 0.7, r = 60 + 190 * k; return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 1.1} r={48 * (1 - k * 0.6)} fill="#e6ecf6" opacity={1 - k} />; })}</g>;
}
export const Canh84: React.FC = () => <CanhNhip dan={PT({})} nhip={NHIP84} />;

// ======================================================================== cảnh 85
const DEM85: DanCanh['gio'] = 'chieu';
const NAM = {x: 1640, y: 716};
const quyNgu: Nguoi = {vai: AT, x: NAM.x, y: NAM.y, s: 0.95, h: 0, tu: 'nam'};
const manGoc: Nguoi = {vai: MC, x: 170, y: 930, s: 1, h: 0};
const P85 = (nguoi: DanCanh['nguoi'] = {}): DanCanh => ({...phongTro({...nguoi, man: manGoc}), gio: DEM85, mayTinh: true, sau: <CuaSoDem />});
const chan85 = lop(() => <ChanDap x={1440} y={742} w={222} />);
const chanKeo = lop(() => <ChanDap x={1440} y={742} w={222} tu={8} />);
const TOI85 = [TOI_PHONG(0.7)];
const NGU = (n: Partial<Nhip> & Pick<Nhip, 'neo'>, ct: object, x: object = {}) => dungNoi({tam: [1400, 660], phong: [1.7, 1.7], giuNguoi: true, nguoi: {quy: ct}, them: [chan85, ...TOI85], ...n, ...x} as Parameters<typeof dungNoi>[0]);
// @@canh 85
const NHIP85: Nhip[] = [
  o(hopDem({quy: {...quyGhe}}), dungNoi({neo: 'Mấy đêm đầu, tôi vẫn', ten: 'quen chân vẫn ra hộp đêm', cuMay: {nhac: 0.012}, tam: [860, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'met', cui: [[0, 0], [0.8, 0.5], [1.1, 0], [2, 0.5]]}}, them: [lop(() => <NotNhac x={1330} y={400} />)]})),
  o({...P85({quy: {vai: AT, x: 760, h: 1}}), gio: 'chieu'}, dungNoi({neo: 'Tới đêm hôm ấy, lần', ten: 'lần đầu dám ngủ ở nhà', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 1060, tu: 0.5, den: 1.9}, bieu: 'lo', nhin: 1}}})),
  o({...P85({quy: {vai: AT, x: 1060, h: 1}}), gio: 'chieu'}, dungNoi({neo: 'Tôi tắt đèn', ten: 'tắt đèn', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, nhinY: -0.5, bieu: 'lo', tayT: [[0, 20], [0.15, 160], [0.4, 40]]}}, them: [lop(({at}) => { const f = useCurrentFrame(); return f < at(0.25) ? null : <><Nen m="rgba(12,16,44,.7)" /></>; })]})),
  o(P85({quy: quyNgu}), dungNoi({neo: 'Tôi nằm xuống, kéo', ten: 'nằm xuống, kéo chăn', tam: [1400, 660], phong: [1.7, 1.7], giuNguoi: true, nguoi: {quy: {bieu: 'met'}}, them: [chanKeo, ...TOI85]})),
  o(P85({quy: quyNgu}), dungNoi({neo: 'Căn phòng trọ im', ten: 'im phăng phắc', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'thuong'}}, them: [chan85, ...TOI85]})),
  o(P85({quy: quyNgu}), dungNoi({neo: 'Căn phòng trọ im', lech: 1.4, ten: 'không nhạc, không ai gọi tên', cuMay: {di: [[0, 1, 960, 540], [2.8, 1.12, 1180, 600]]}, tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'thuong'}}, them: [chan85, ...TOI85]})),
  o(P85({quy: quyNgu}), NGU({neo: 'Tôi nằm chờ giấc ngủ', ten: 'nằm chờ giấc ngủ, nó không tới'}, {bieu: [[0, 'nham'], [1.7, 'dai']]})),
  o(P85({quy: quyNgu}), NGU({neo: 'Im quá, tôi không', ten: 'im quá, mắt mở thao láo'}, {bieu: 'soLang', liec: [[0, 0], [0.4, 1], [0.9, -1]]}, {phong: [2.3, 2.3], tam: [1330, 690]})),
  o(P85({quy: quyNgu}), NGU({neo: 'Tay tôi tự bấm', ten: 'tay tự bấm, miệng tự đếm', cuMay: undefined}, {bieu: 'lo', run: true, noi: [['Tay tôi tự bấm', 0.9]]}, {them: [chan85, ...TOI85, dem([[0, '1'], [0.27, '2'], [0.54, '3'], [0.81, '4'], [1.08, '5'], [1.35, '6'], [1.62, '7']], undefined, 1500, 230)]})),
  o(P85({quy: quyNgu}), NGU({neo: 'Tám', ten: 'tám, chín, mười'}, {bieu: 'lo', noi: ['Tám', 'Chín', 'Mười']}, {phong: [2.3, 2.3], tam: [1330, 690], them: [chan85, ...TOI85, dem([['Tám', '8'], ['Chín', '9'], ['Mười', '10']], undefined, 1680, 230)]})),
  o(P85({quy: quyNgu}), dungNoi({neo: 'Tôi nín thở', ten: 'nín thở, mười một', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'coNen', noi: ['Mười một']}}, them: [chan85, ...TOI85, dem([['Mười một', '11']], undefined, 960, 300)]})),
  o(P85({quy: quyNgu}), NGU({neo: 'Chẳng có gì xảy ra', ten: 'chẳng có gì xảy ra'}, {bieu: [[0, 'coNen'], [0.7, 'thuong']], liec: [[0, -1], [0.5, 1], [1, 0]], noi: ['Mười hai']}, {them: [chan85, ...TOI85, dem([['Mười hai', '12']], undefined, 1500, 230)]})),
  o(P85({quy: quyNgu}), dungNoi({neo: 'Tôi vẫn mở mắt nhìn', ten: 'căn phòng rộng quá', cuMay: {di: [[0, 1.6, 1380, 640], [2.8, 1, 960, 540]]}, tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'buon'}}, them: [chan85, ...TOI85]})),
  o(P85({quy: quyNgu}), dungNoi({neo: 'Rồi từ góc phòng', ten: 'góc phòng, chỗ con ma nơ canh', tam: [420, 640], phong: [1.7, 1.7], nguoi: {man: {bieu: 'nham', nhin: 0}}, them: [...TOI85, lop(({at}) => <Khoo x={330} y={500} tu={at(1.9)} T={40} co={64} />, 'man')]})),
  o(P85({quy: quyNgu}), dungNoi({neo: '[ngay-to]', ten: 'khò khò rung cả phòng', cuMay: {lac: [[0, 2.2, 2.5, true]]}, tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'dai'}, man: {bieu: 'nham', cui: [[0, 0], [0.55, 0.4], [1.1, 0], [1.65, 0.4], [2.2, 0]]}}, them: [chan85, ...TOI85, lop(() => <><Khoo x={260} y={520} T={26} co={110} dx={2} dy={-0.6} /></>, 'man')]})),
  o(P85({quy: quyNgu}), dungNoi({neo: 'Tiếng ngáy rất to', ten: 'ngáy rất giả, hé một mắt canh chừng', tam: [380, 640], phong: [2, 2], nguoi: {man: {nhin: 0.6, bieu: [[0, 'nham'], [1.2, 'nheNhom'], [1.8, 'nham']]}}, them: [...TOI85, lop(() => <Khoo x={760} y={420} T={28} co={90} />, 'man')]})),
  o(P85({quy: quyNgu}), NGU({neo: 'Ma thì làm gì cần', ten: 'ma thì cần gì ngủ, nằm nghe'}, {bieu: [[0, 'nghiNgo'], [1.1, 'cuoiTuoi']]}, {them: [chan85, ...TOI85, lop(() => <Khoo x={90} y={420} T={34} co={64} dx={0.9} dy={-0.5} />, 'man')]})),
  o(P85({quy: quyNgu}), hoiUc({neo: 'Tôi định nói cảm ơn', ten: 'tưởng tượng bị mắng', kieu: 'bong', quanh: 'quy', tam: [1200, 640], phong: [1.4, 1.4], dx: -640, dy: 60, r: 205, nguoi: {quy: {bieu: [[0, 'cuoiGuong'], [1.6, 'cuoiTuoi']]}}, noi: <MangQuy />, them: [chan85, ...TOI85]})),
  o(P85({quy: {...quyNgu, lung: true}}), NGU({neo: 'Tôi quay mặt vào tường', ten: 'quay mặt vào tường, ngủ'}, {}, {them: [chan85, ...TOI85, lop(() => <Khoo x={90} y={420} T={40} co={56} dx={0.9} dy={-0.5} />, 'man')]})),
  o({...P85({quy: quyNgu}), gio: 'ngay', sau: undefined}, dungNoi({neo: 'Tôi ngủ một mạch', ten: 'ngủ một mạch tới trưa', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'nham'}, man: {bieu: 'nham'}}, them: [chan85, lop(() => <Svg><path d="M 1430 470 H 1570 L 1300 1080 H 860 Z" fill="#fff0a8" opacity={0.3} /></Svg>), lop(() => <Khoo x={1250} y={560} T={30} co={54} dx={0.4} dy={-0.9} />)]})),
];
function MangQuy() { return <div style={{position: 'absolute', left: 205, top: 205, width: 1920, height: 1080}}><Svg><circle r={260} fill="#ffe3a8" /></Svg><NguoiPhang x={0} y={330} s={1.05} vai={DIEU} seed="mang" bieu={[[0, 'gian']]} quay={0.4} noi={[[0, 80]]} tayP={[[0, 60], [10, 90], [20, 60], [30, 90], [40, 60], [50, 90]]} /></div>; }
export const Canh85: React.FC = () => <CanhNhip dan={P85()} nhip={NHIP85} />;

// ======================================================================== cảnh 86
const P86 = (q: Partial<Nguoi> = {}): DanCanh => ({...PT({quy: {vai: AT, x: 1440, y: 700, s: 1.05, h: 0, tu: 'ghe', cam: {P: 'dienThoai'}, ...q}, man: manGoc})});
// @@canh 86
const NHIP86: Nhip[] = [
  o({...P85({quy: quyNgu}), gio: 'ngay', sau: undefined}, dungNoi({neo: 'Tôi tỉnh dậy vì điện', ten: 'điện thoại reo, bật dậy', cuMay: {lac: [[0, 0.7, 10]]}, tam: [1400, 660], phong: [1.7, 1.7], giuNguoi: true, nguoi: {quy: {giat: [0.1], bieu: [[0, 'nham'], [0.2, 'dai']]}}, them: [chan85, chuTo('RENG! RENG!', 0, 1.3, 960, 190, 130, -4, '#ffe27a')]})),
  o(P86(), dungNoi({neo: 'Giọng đạo trưởng Trác', ten: 'giọng hạ rất thấp', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: -0.4, bieu: 'met', tayP: 118}}})),
  o(dienMat({trac: {vai: TRAC, x: 960, h: 0, cam: {P: 'dienThoai'}}}), canMat({neo: 'Giọng đạo trưởng Trác', lech: 1.6, ten: 'nghe ra mùi tiền', ai: 'trac', phong: CAN, nguoi: {trac: {nhin: 0, tayP: 118, bieu: 'nheNhom', liec: [[0, -1], [0.5, 1], [1, 0]]}}, them: [lop(() => <TienBay />, 'man')]})),
  o(dienMat({trac: {vai: TRAC, x: 960, h: 0, cam: {P: 'dienThoai'}}}), canMat({neo: 'Có vụ mới', ten: 'có vụ mới, trả cao lắm', ai: 'trac', phong: CAN, nguoi: {trac: {nhin: 0, tayP: 118, bieu: 'dutKhoat', noi: ['Có vụ mới', 'Trả cao lắm'], tayMat: {T: [[0, 0], [0.2, 0.9]]}}}})),
  o(P86(), dungNoi({neo: 'Tôi ngáp một cái', ten: 'ngáp', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0, tayP: 118, bieu: [[0, 'met'], [0.3, 'haHoc'], [1.1, 'met']], tayMat: {T: [[0, 0], [0.3, 0.9], [1.1, 0]]}}}})),
  o(P86(), canMat({neo: 'Nó có sợ ồn', ten: 'nó có sợ ồn không', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, tayP: 118, bieu: 'met', noi: ['Nó có sợ ồn']}}})),
  o(P86(), canMat({neo: 'Đầu dây bên kia im', ten: 'im một lúc, đếm tới bốn', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, tayP: 118, bieu: [[0, 'thuong'], [1.3, 'lo']], liec: [[0, 0], [1.2, 0], [1.4, 1]]}}, them: [dem([[0.35, '1'], [1.0, '2'], [1.6, '3'], [2.1, '4']], undefined, 360, 260)]})),
  o(P86(), canMat({neo: 'Nó là ma điếc', ten: 'nó là ma điếc', cuMay: {di: [[0.45, 1, 960, 540], [0.58, 1.35, 960, 500]], lac: [[0.58, 1, 14]]}, ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, tayP: 118, bieu: [[0, 'lo'], [0.5, 'kinhHai']], giat: [0.55]}}})),
];
function TienBay() {
  const f = useCurrentFrame();
  return <Svg>{[0, 1, 2, 3, 4].map((i) => { const t = ((f + i * 14) % 60) / 60; return <g key={i} transform={`translate(${[260, 420, 1500, 1660, 1580][i]} ${900 - 640 * t}) rotate(${Math.sin(f / 8 + i) * 18}) scale(1.1)`} opacity={1 - t ** 3}><circle r={42} fill="#ffd93b" stroke="#1b1414" strokeWidth={6} /><rect x={-13} y={-13} width={26} height={26} fill="#c9962a" stroke="#1b1414" strokeWidth={4} /></g>; })}</Svg>;
}
export const Canh86: React.FC = () => <CanhNhip dan={P86()} nhip={NHIP86} />;

// ======================================================================== cảnh 87: góc bình
const PHO10 = (nguoi: DanCanh['nguoi'] = {}, vat?: DanCanh['vat']): DanCanh => ({nen: 'pho-tran', gio: 'chieu', y: 1020, s: 1.1, mayTinh: true, nguoi, vat});
const GH = 'hm001-quy-giao-hang';
const quyChay: Nguoi = {vai: GH, x: 1380, h: -1};
const bacDem = (q: Partial<Nguoi> = {}, d: Partial<Nguoi> = {}): DanCanh => ({nen: 'hm001-bac-cua', gio: 'dem', y: BAC, s: 1.05, mayTinh: true, nguoi: {quy: {vai: QUY, x: 815, h: 1, tu: 'bet', ...q}, dieu: {vai: DIEU, x: 1105, h: -1, tu: 'bet', ma: 0.14, ...d}}});
const BAC = 862;
// Diệu chạy sau lưng, sát tai Quý; a, b: khung đầu, cuối; cùng quãng đường với Quý
const chayDoi = (x0: number, x1: number, den: number, p: Partial<React.ComponentProps<typeof DieuCut>> = {}) => <DieuCut duong={[[0, x0 + 235], [Math.round(den * 30), x1 + 235]]} y={1012} s={1.06} bieu={[[0, 'gian']]} noi={[[0, 200]]} quay={-0.7} tayP={[[0, 60], [8, 110], [16, 60], [24, 110], [32, 60], [40, 110], [48, 60], [56, 110], [64, 60], [72, 110], [80, 60]]} {...p} />;
// @@canh 87
const NHIP87: Nhip[] = [
  o(PT({}), canVat({neo: 'Truyện tới đây là hết', ten: 'cánh cửa lúc nửa đêm', phong: TOAN, vat: [node(<CuaNuaDem mo={[[0, 0]]} />)]})),
  o(PT({}), canVat({neo: 'Mình là người kể chuyện', ten: 'cửa hé ra, ánh đèn ấm', phong: TOAN, cuMay: {di: [[0, 1, 960, 540], [3.2, 1.12, 960, 560]]}, vat: [node(<CuaNuaDem mo={[[8, 0], [70, 0.45]]} />)]})),
  o(hopDem({quy: quyGhe}), dungNoi({neo: 'Suốt ba năm, Lâm Quý', ten: 'một mình giữa hộp đêm', cuMay: {nhac: 0.012}, tam: [860, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'met', liec: [[0, -1], [1, 1], [2, 0]]}}, them: [lop(() => <NotNhac x={1330} y={400} />)]})),
  o(hopDem({quy: quyGhe}), dungNoi({neo: 'Từ lúc tắt nắng tới', ten: 'câu luật, lần cuối', tam: [860, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'met'}}, them: [phuToi([[0, 0.72]]), cauLuat([0, 1.35, 2.7], {y: 420, co: 1.15})]})),
  o(PHO10({quy: {vai: GH, x: 1000, h: 0}}), dungNoi({neo: 'Nhưng nghe lại từ đầu', ten: 'đêm rằm năm ấy, lọn tóc sát tai', tam: ['quy'], phong: CAN, nguoi: {quy: {nhin: 0, bieu: 'nghiNgo', liec: [[0, 0], [1.2, 0], [1.6, 1]]}}, them: [NAU, lop(() => <TocBay x={1880} y={420} vao={34} />, 'man')]})),
  o(PHO10({quy: quyChay}), dungNoi({neo: 'Có một người đã chạy', ten: 'có người chạy bên cạnh hét vào tai', cuMay: {di: [[0, 1.45, 1330, 640], [2, 1.45, 830, 640]], lac: [[0, 2.1, 3, true]]}, tam: [960, 600], phong: TOAN, giua: chayDoi(1300, 800, 2.1), nguoi: {quy: {di: {x: 860, tu: 0, den: 2.1, chay: true}, bieu: 'kinhHai'}}, them: [NAU]})),
  o(bacDem(), dungNoi({neo: 'Hóa ra thứ giữ anh', ten: 'hai người ngồi bậc cửa', tam: [960, 600], phong: [1.15, 1.15], nguoi: {quy: {bieu: 'cuoiTuoi', liec: [[0, 0], [0.8, 1]]}, dieu: {bieu: 'cuoiTuoi', liec: [[0, 0], [1.2, -1]]}}})),
  o(P85({quy: quyNgu}), dungNoi({neo: 'Hóa ra thứ giữ anh', lech: 2.2, ten: 'căn phòng có người', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'nham'}, man: {bieu: 'cuoiTuoi', nhin: 1}}, them: [chan85, TOI_PHONG(0.5), lop(() => <Khoo x={260} y={520} T={34} co={60} />, 'man')]})),
  o(PT({}), canVat({neo: 'Còn các bạn, nếu', ten: 'thức trắng một đêm, bạn gọi cho ai?', phong: TOAN, vat: [node(<MotOCua />)], them: [chuDong([[0.9, 'Thức trắng một đêm,', 200, 92], [1.9, 'bạn gọi cho ai?', 340, 128, '#ffe27a']])]})),
  o(PT({}), canVat({neo: 'Kể cho mình nghe', ten: 'ô bình luận', phong: TOAN, vat: [node(<OBinhLuan />)]})),
  o(PT({}), canVat({neo: 'Và nếu thích truyện', ten: 'cánh cửa nửa đêm, ba tiếng gõ', phong: TOAN, vat: [node(<CuaNuaDem mo={[[122, 0], [158, 0.5]]} go={[86, 96, 106]} />)]})),
];
export const Canh87: React.FC = () => <CanhNhip dan={PHO10()} nhip={NHIP87} mo={[false, true]} />;

// ======================================================================== cảnh 80
const QT80 = quangTruongDan(0, 40, 'dem');
const LungHai: React.FC = () => <><NguoiPhang x={650} y={1390} s={1.25} vai={QUY} seed="quy" lung tayT={8} tayP={8} /><NguoiPhang x={1270} y={1390} s={1.2} vai={DIEU} seed="dieu" lung ma={0.14} tayT={8} tayP={8} /></>;
const VONG80 = (n: Partial<Nhip>, ct: Record<string, object>, x: object = {}) => dungNoi({tam: [960, 600], phong: [1.3, 1.3], nguoi: ct, ...n, ...x} as Parameters<typeof dungNoi>[0]);
// @@canh 80
const NHIP80: Nhip[] = [
  o(bacDem({}, {an: true}), dungNoi({neo: 'Tôi ngồi xuống bậc', ten: 'Quý ngồi phịch xuống bậc cửa', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'met', cui: [[0, 0.6], [0.6, 0.6], [1.4, 0.1]], tayT: [[0, 50], [0.5, 10]], tayP: [[0, 50], [0.5, 10]]}}})),
  o(bacDem(), VONG80({neo: 'Diệu ngồi xuống cạnh', ten: 'Diệu ngồi xuống cạnh'}, {quy: {bieu: 'met', liec: [[0, 0], [0.6, 1]]}, dieu: {hien: [0.4, 60], bieu: 'thuong', nhin: 0}})),
  o(QT80, dungNoi({neo: 'Trước mặt chúng tôi', ten: 'các dì đang dạy khách nhảy', tam: [960, 600], phong: TOAN, giua: <><DoiNhay y={-190} s={0.86} an={[6, 8, 12]} xen={[{hang: 2, node: <KhachNhay />}]} /><LungHai /></>})),
  o(bacDem(), VONG80({neo: 'Tôi hỏi câu mà', ten: 'ngập ngừng'}, {quy: {liec: [[0, 0], [1.2, 0.6]], bieu: 'lo', nhinY: [[0, 0.6], [1.2, 0]]}, dieu: {nhin: 0.4, bieu: 'thuong'}})),
  o(bacDem(), canMat({neo: 'Đêm ấy là em', ten: 'đêm ấy là em à', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.8, bieu: 'rungRung', noi: ['Đêm ấy là em']}}})),
  o(bacDem(), canMat({neo: 'Diệu gật đầu', ten: 'Diệu gật đầu', ai: 'dieu', phong: CAN, nguoi: {dieu: {nhin: -0.5, bieu: 'cuoiTuoi', cui: [[0, 0], [0.25, 0.6], [0.5, 0], [0.75, 0.5], [1, 0]]}}})),
  o(bacDem(), VONG80({neo: 'Ba năm nghe em cằn', ten: 'ba năm mà không nhận ra'}, {quy: {bieu: 'buon', noi: ['Ba năm nghe em cằn'], tayMat: {T: [[0, 0], [1.2, 0], [1.6, 1]]}}, dieu: {bieu: 'cuoiTuoi'}})),
  o(bacDem(), hoiUc({neo: 'Anh còn khoe với em', ten: 'khoe đấy là tiếng lòng', kieu: 'bong', quanh: 'dieu', tam: [1100, 520], phong: [1.4, 1.4], dx: 330, dy: 10, r: 205, nguoi: {dieu: {bieu: 'cuoiToe', noi: ['Anh còn khoe với em'], nhin: -0.6}, quy: {bieu: 'cuoiGuong'}}, noi: <KhoeKhoang />})),
  o(bacDem(), canMat({neo: 'Em nhịn cười suýt', ten: 'nhịn cười suýt rơi đầu', ai: 'dieu', phong: CAN, nguoi: {dieu: {bieu: 'cuoiGan', nhin: 0, noi: ['Em nhịn cười suýt'], run: true, tayMat: {P: [[0, 0], [0.3, 0.9]]}}}})),
  o(PHO10({quy: {vai: GH, x: 860, h: 0}}, {cho: {C: () => <Cho />, x: 1420, y: 1015}}), dungNoi({neo: 'Tôi nhớ lại con phố', ten: 'con phố đêm rằm câm lặng', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'lo', liec: [[0, -1], [1.2, 1], [2.4, -1]]}}, them: [NAU, lop(() => <Nay tu={50} x={1190} y={760}><TatTieng /></Nay>)]})),
  o(PHO10({quy: {vai: GH, x: 1500, h: -1}}), dungNoi({neo: 'Tôi vẫn nghĩ là', ten: 'chạy một mình', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 1010, tu: 0, den: 1.4, chay: true}, bieu: 'kinhHai'}}, them: [NAU]})),
  o(PHO10({quy: {vai: GH, x: 1010, h: -1}}), dungNoi({neo: 'Giờ tôi biết là', ten: 'có hai người', tam: [960, 600], phong: TOAN, giua: <HienDieu />, nguoi: {quy: {di: {x: 520, tu: 0, den: 1.5, chay: true}, bieu: 'kinhHai'}}, them: [NAU]})),
  o(PHO10({quy: {vai: GH, x: 1420, h: -1}}), dungNoi({neo: 'Có một cô gái cụt', ten: 'cô gái cụt tay chạy sát bên', cuMay: {di: [[0, 1.5, 1400, 640], [2.6, 1.5, 760, 640]], lac: [[0, 2.6, 3, true]]}, tam: [960, 600], phong: TOAN, giua: chayDoi(1420, 700, 2.6), nguoi: {quy: {di: {x: 700, tu: 0, den: 2.6, chay: true}, bieu: 'kinhHai'}}, them: [NAU]})),
  o(PHO10({quy: {vai: GH, x: 880, h: 0}}), dungNoi({neo: 'Có một cô gái cụt', lech: 2.6, ten: 'hét vào tai tới lúc chịu đếm', cuMay: {lac: [[0, 1.6, 12, true]]}, tam: [1000, 670], phong: CAN, giua: <HetTai />, nguoi: {quy: {nhin: -0.3, bieu: [[0, 'kinhHai'], [1.7, 'coNen']], noi: [['Có một cô gái cụt', 4.3]]}}, them: [NAU, chuTo('ĐẾM TO LÊN!', 0, 1.6, 960, 170, 140, 3), dem([[1.7, '1'], [2.15, '2'], [2.5, '3']], undefined, 330, 240)]})),
  o(PT({}), canVat({neo: 'Hồi trước cô kẹt', ten: 'có người chìa ra tờ giấy vay nợ', phong: TOAN, vat: [node(<GiayDieu />)], them: [NAU]})),
  o(PT({}), canVat({neo: 'Cô điền ngày giờ sinh', ten: 'điền ngày giờ sinh, ký tên', phong: TOAN, vat: [node(<GiayDieu viet />)], them: [NAU]})),
  o({...QUE({me: {vai: 'hm001-me-dieu', x: 760, h: 1}}, 'chieu')}, dungNoi({neo: 'Rồi cô không về nhà', ten: 'mẹ ngồi chờ cửa', tam: [960, 600], phong: TOAN, nguoi: {me: {nhin: 1, bieu: 'buon'}}, them: [NAU]})),
  o(bacDem(), VONG80({neo: 'Cô chỉ kể có vậy', ten: 'chỉ kể có vậy'}, {quy: {bieu: 'buon', nhin: 1}, dieu: {bieu: 'thuong', nhin: 0.3, nhinY: 0.6}})),
  o(bacDem(), canMat({neo: 'Sao em không nói', ten: 'sao em không nói sớm', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.8, bieu: 'buon', noi: ['Sao em không nói']}}})),
  o(bacDem(), canMat({neo: 'Nhắc tới nó là nó', ten: 'nhắc tới là nó nghe thấy', ai: 'dieu', phong: CAN, nguoi: {dieu: {nhin: -0.6, bieu: [[0, 'lo'], [1.4, 'cuoiTuoi']], noi: ['Nhắc tới nó là nó', 'Em chỉ bảo được'], liec: [[0, 1], [0.6, -1], [1.2, -0.6]]}}})),
  o(bacDem(), VONG80({neo: 'Thế sao em lại giúp', ten: 'thế sao em lại giúp anh'}, {quy: {bieu: 'nghiNgo', noi: ['Thế sao em lại giúp']}, dieu: {bieu: 'thuong', nhin: 0, nhinY: 0.5}})),
  o(bacDem(), canVat({neo: 'Diệu ngồi xoay xoay', ten: 'xoay xoay cái vòng nhựa', phong: TOAN, vat: [node(<XoayVong />)]})),
  o(bacDem(), canMat({neo: 'Hồi em còn sống', ten: 'không có ai bảo em cả', ai: 'dieu', phong: CAN, nguoi: {dieu: {nhin: 0, nhinY: [[0, 0.7], [1, 0.7], [1.5, 0]], bieu: [[0, 'buon'], [1.5, 'cuoiTuoi']], noi: ['Hồi em còn sống']}}})),
  o(bacDem(), VONG80({neo: 'Tôi không biết nói', ten: 'không biết nói gì'}, {quy: {bieu: 'rungRung', liec: [[0, 1], [0.8, 0]]}, dieu: {bieu: 'thuong', nhin: 0}})),
  o(bacDem(), dungNoi({neo: 'Tôi chỉ ngồi đấy', ten: 'ngồi nghe các dì hô tới gà gáy', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'cuoiTuoi', nhin: 0, cui: [[0, 0], [1.4, 0.2], [1.8, 0], [2.2, 0.2], [2.6, 0]]}, dieu: {bieu: 'cuoiTuoi', nhin: 0, cui: [[0, 0], [1.4, 0.2], [1.8, 0], [2.2, 0.2], [2.6, 0]]}}, them: [BinhMinh, hangSo([[5, 1.3], [6, 1.6], [7, 1.9, '#2f8f4a'], [8, 2.2]], {y: 150, co: 0.8, den: 3.2}), chuTo('Ò Ó O…', 3.4, 4.9, 1500, 200, 110, -6, '#ffe27a')]})),
];
function KhachNhay() { const f = useCurrentFrame(); return <>{[[590, 1], [1330, 2], [960, 3]].map(([x, n]) => <NguoiPhang key={n} x={x} y={905} s={0.62} seed={`k${n}`} vai={`hm001-khach-${n}`} bieu={[[0, 'cuoiToe']]} tayT={90 + 50 * Math.sin(f / 8 + n)} tayP={90 - 50 * Math.sin(f / 8 + n)} />)}</>; }
function KhoeKhoang() { return <div style={{position: 'absolute', left: 205, top: 205, width: 1920, height: 1080}}><Svg><circle r={260} fill="#ffd9ea" /></Svg><NguoiPhang x={0} y={330} s={1.05} vai={QUY} seed="khoe" bieu={[[0, 'cuoiToe']]} quay={0.1} tayP={[[0, 20], [12, 128]]} /><Tim x={-120} y={-90} tu={12} /></div>; }
function HienDieu() { const f = useCurrentFrame(); return <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, f / 12)}}>{chayDoi(1010, 520, 1.5)}</div>; }
function HetTai() { return <DieuCut duong={[[0, 1150], [200, 1150]]} chay={false} y={1020} s={1.1} bieu={[[0, 'gian'], [50, 'cuoiTuoi']]} noi={[[0, 48]]} quay={-0.8} tayP={[[0, 100], [50, 100], [58, 10]]} />; }
export const Canh80: React.FC = () => <CanhNhip dan={bacDem()} nhip={NHIP80} />;
