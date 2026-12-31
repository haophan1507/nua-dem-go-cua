// Chương 1 hm001, cảnh 1–12. Máy quay đứng yên suốt mỗi nhịp (mayTinh), đổi cỡ hình bằng cắt cứng: toàn 1,0, trung 1,35, cận 1,9.
// Cú máy (cuMay) chỉ ở hộp đêm, va đập, điện giật, rượt chạy và ba chỗ cần lộ dần; còn lại máy tĩnh.
// Quy ước cho xem-nhip: mỗi nhịp viết `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng dòng `// @@canh N`.
// Giấu tới cuối chương: sáu cánh tay chỉ hiện ở cảnh 12.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {theoMoc} from '../../../hoat-hinh/dong';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {SANG} from '../../../hoat-hinh/phang/anh-sang';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {CanhNhip, type DanCanh, type Nguoi, type Nhip, type Tg, type Them, type VatLon} from '../../../hoat-hinh/phang/nhip';
import {BinhCuuHoa, DuiCuiTem, PhongBiDo, TiaDien} from './do-hm001';
import {bac} from './nen-ch01';
import {LAN_CAN} from './nen-ch01';
import {
  BaiThi, BanAn, BanGiay, BinhDung, BinhLan, Bong, Chich, Cho, ChuT, CuaThoat, Dat, DenSang, DenTat, Dep, Di, DiaCom, DuiTo, GiayNo, GiotNuoc, KhangBe, KhangNhay, LatCatThang, ManCamera, MayBay, NAU,
  Nay, NotNhac, OKyTen, PhongBiTo, SoTang, Svg, TatTieng, TiaNang, Tim, ToaNha, TocBay, ToiDang, chuTo, dem, demChich, lop, phuToi, thoai, type PropsNguoi,
} from './do-ch01';

export const QUY = 'hm001-quy', KHANG = 'hm001-khang', KHOAC = 'hm001-khang-ao-khoac', DUNG = 'hm001-khang-dung-toc', TIEU = 'hm001-ong-tieu';
export const TOAN: [number, number] = [1, 1], TRUNG: [number, number] = [1.35, 1.35], CAN: [number, number] = [1.9, 1.9];
export const node = (n: React.ReactNode) => ({loai: 'node' as const, node: n});
export const o = (d: DanCanh, n: Nhip): Nhip => { const C = n.C; return {...n, anhSang: n.anhSang ?? d.anhSang ?? null, nguoi: undefined, them: undefined, rung: undefined, C: (p) => <C {...p} dan={{...d, mayTinh: true}} nhip={n} />}; };
export const dui = <DuiCuiTem />;
export const chup = <g transform="rotate(84)"><DuiCuiTem /></g>; // dùi chĩa ngang sang phải
export const chupT = <g transform="rotate(-84)"><DuiCuiTem /></g>; // chĩa sang trái
// người nhún theo nhạc
export const Nhay: React.FC<PropsNguoi & {pha?: number}> = ({pha = 0, ...p}) => {
  const f = useCurrentFrame() + pha * 9, k = Math.sin(f / 5);
  return <div style={{position: 'absolute', inset: 0, translate: `${Math.sin(f / 10) * 16}px ${-Math.abs(k) * 16}px`}}><NguoiPhang bieu={[[0, 'vui']]} {...p} quay={Math.sin(f / 10) * 0.6} tayT={50 + 60 * Math.sin(f / 5)} tayP={50 - 60 * Math.sin(f / 5)} /></div>;
};

// ---------------------------------------------------------------- dàn cảnh dùng lại
export const SAN_NHAY = <><Nhay x={330} y={960} s={0.9} vai="hm001-khach-1" seed="k1" /><Nhay x={1180} y={940} s={0.88} vai="hm001-khach-2" seed="k2" pha={2} /><Nhay x={1460} y={985} s={0.95} vai="hm001-khach-3" seed="k3" pha={4} /></>;
export const hopDem = (nguoi: DanCanh['nguoi'], vat?: DanCanh['vat']): DanCanh => ({nen: 'hm001-hop-dem', gio: 'ngay', y: 1010, s: 1.05, sau: SAN_NHAY, nguoi, vat});


// hộp đêm lúc vắng khách nhảy, cho nhịp cần chỗ trống
export const vang = (nguoi: DanCanh['nguoi'], vat?: DanCanh['vat']): DanCanh => ({...hopDem(nguoi, vat), sau: undefined});
export const GHE = 806;
export const quyGhe: Nguoi = {vai: QUY, x: 760, y: GHE, tu: 'ghe', s: 1.05, h: 0, bieu: 'met'};
export const denTuong = (bat: [boolean, boolean, boolean]): Record<string, VatLon> => Object.fromEntries(([[480, 260], [960, 170], [1450, 90]] as const).map(([x, y], i) => [`den${i}`, {C: bat[i] ? DenSang : DenTat, x, y, tuong: true}]));
export const cauThang = (nguoi: DanCanh['nguoi'], bat: [boolean, boolean, boolean] = [true, true, true], mo: [number, number][] = [[0, 0]], nhac = true): DanCanh => ({
  nen: 'hm001-cau-thang', gio: 'ngay', y: 1004, s: 1, sau: <CuaThoat mo={mo} nhac={nhac} />, nguoi, vat: denTuong(bat)});
export const chieuNghi = (tang: number, nguoi: DanCanh['nguoi'] = {}): DanCanh => ({nen: 'hm001-chieu-nghi', gio: 'ngay', y: 1010, s: 1.05, nguoi, vat: {tang: {C: () => <SoTang n={tang} />, x: 430, y: 330, tuong: true}}});
export const sanThuong = (nguoi: DanCanh['nguoi'], vat?: DanCanh['vat']): DanCanh => ({nen: 'hm001-san-thuong', gio: 'dem', y: 1010, s: 1.08, anhSang: {...SANG.trang, khuat: 0.25}, nguoi, vat});
const B = (i: number) => bac(i);
export const TOI_DAN = phuToi([[0, 0.3]]);

// ======================================================================== cảnh 1
const LUAT: Them = lop(({at}) => {
  const f = useCurrentFrame(), d: [number, string, string][] = [[0, 'Từ lúc tắt nắng tới lúc gà gáy,', '#fff6d8'], [at(1.5), 'không được để quanh mình im lặng', '#fff6d8'], [at(2.9), 'quá mười tiếng đếm.', '#ff6a5a']];
  return <Svg>{d.map(([t, c, m], i) => (f < t ? null : <ChuT key={i} x={960} y={620 + i * 130} s={i === 2 ? 116 : 84} f={m} vien="#1b1414">{c}</ChuT>))}</Svg>;
}, 'man');
const DAO_SI = (x: number, h: number): Nguoi => ({vai: 'dv-thay-cung', x, h});
// @@canh 1
const NHIP1: Nhip[] = [
  o(hopDem({quy: quyGhe}), dungNoi({neo: 'Ba năm nay có', ten: 'Quý ngồi giữa hộp đêm, mắt díp lại', cuMay: {di: [[0, 1, 960, 540], [0.2, 1, 960, 540], [2.5, 1.4, 800, 590]], nhac: 0.012}, tam: [860, 640], phong: TOAN,
    nguoi: {quy: {liec: [[0, -1], [1.2, -1], [1.5, 1], [2.4, 1], [2.7, 0]], bieu: [[0, 'met'], [1.4, 'lo']]}}, them: [lop(() => <NotNhac x={1330} y={420} />)]})),
  o(hopDem({}), canVat({neo: 'Ba năm nay có', lech: 3.05, ten: 'câu luật, đồng hồ đếm từ một tới mười', phong: TOAN, vat: [node(<AbsoluteFill style={{background: '#1c1430'}} />)],
    them: [LUAT, dem(Array.from({length: 10}, (_, i) => [0.2 + i * 0.42, String(i + 1)] as [Tg, string]), 1e9, 960, 290)]})),
  o({nen: 'phong-tro', gio: 'ngay', y: 1010, s: 1.2, nguoi: {quy: {vai: QUY, x: 700, h: 0}}, sau: <><GiayNo x={190} y={190} cot={5} hang={4} cach={3} /><GiayNo x={1080} y={150} cot={6} hang={4} tu={6} cach={3} /></>},
    dungNoi({neo: 'Ba năm không ngủ đêm', ten: 'giấy đòi nợ dán kín phòng trọ', tam: [900, 600], phong: TOAN, nguoi: {quy: {bieu: 'met', liec: [[0, -1], [0.9, 1], [1.7, -1], [2.4, 1]], cui: [[0, 0], [2, 0.25], [2.7, 0]]}}})),
  o({nen: 'hm001-hop-dem', gio: 'ngay', y: 1010, s: 1.15, sau: <TiaNang />, nguoi: {a: DAO_SI(560, 1), quy: {vai: QUY, x: 960, h: 0}, b: {...DAO_SI(1370, -1), vai: 'dv-dao-si'}}},
    dungNoi({neo: 'Ba năm không ngủ đêm', lech: 2.75, ten: 'nổi tiếng trong giới trừ tà', tam: [960, 640], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'nghiNgo', liec: [[0, -1], [0.7, 1], [1.3, 0]]}, a: {cui: [[0, 0], [0.4, 1], [0.9, 0], [1.3, 1]]}, b: {cui: [[0, 0], [0.6, 1], [1.1, 0], [1.5, 1]]}}})),
  o({nen: 'biet-thu', gio: 'ngay', y: 1010, s: 1.2, nguoi: {tieu: {vai: TIEU, x: 700, h: 1, cam: {P: <PhongBiDo />}}, quy: {vai: QUY, x: 1180, h: -1}}},
    dungNoi({neo: 'Rồi ông trùm giàu nhất', ten: 'ông Tiêu chìa phong bì mười vạn', tam: ['tieu', 'quy'], phong: TRUNG, nguoi: {tieu: {tayP: [[0, 20], [0.5, 80]], noi: ['Rồi ông trùm giàu']}, quy: {bieu: [[0, 'thuong'], [1.1, 'rungRung']], tayT: [[0, 8], [1.3, 8], [1.7, 80]]}},
      them: [chuTo('MƯỜI VẠN TỆ MỘT THÁNG', 1.3, 4.6, 960, 150, 88, -2, '#ffe27a')]})),
  o({nen: 'phong-tro', gio: 'ngay', y: 1010, s: 1.2, sau: <TiaNang a="#b7c9e6" b="#cfdcf2" />, nguoi: {a: {vai: 'dv-dao-si', x: 960, h: 0.3, cam: {P: 'kiemGoDao'}}}},
    dungNoi({neo: 'Người ta trừ tà bằng', ten: 'người ta: kiếm gỗ đào', tam: ['a'], phong: TRUNG, nguoi: {a: {tayP: [[0, 40], [0.4, 120], [0.8, 70], [1.2, 130]], tayT: 60, bieu: 'dutKhoat'}}})),
  o({nen: 'phong-tro', gio: 'ngay', y: 1010, s: 1.2, sau: <TiaNang />, nguoi: {quy: {vai: QUY, x: 760, h: 0.6, cam: {P: chup}}, khang: {vai: KHANG, x: 1210, h: 0}}},
    dungNoi({neo: 'Người ta trừ tà bằng', lech: 1.45, ten: 'còn tôi: dùi cui điện, cậu ấm đờ ra là chích', cuMay: {di: [[1.98, 1, 960, 540], [2.12, 1.22, 1090, 560]], lac: [[2.0, 2.75, 16, true]]}, tam: [980, 640], phong: TRUNG,
      nguoi: {quy: {tayP: [[0, 20], [0.4, 70]], bieu: 'dutKhoat', nhin: 1}, khang: {nhin: 0, bieu: [[0, 'thuong'], [0.7, 'dai'], [2.0, 'kinhHai']], tayT: [[0, 8], [1.95, 8], [2.05, 100]], tayP: [[0, 8], [1.95, 8], [2.05, 100]], run: [[2.0, 2.7]]}},
      them: [lop(({at}) => <Chich x={1085} y={760} tu={at(2.0)} den={at(2.65)} />)]})),
];
export const Canh1: React.FC = () => <CanhNhip dan={hopDem({})} nhip={NHIP1} mo={[true, false]} />;

// ======================================================================== cảnh 2: khung bữa trưa (dùng lại đúng góc ở chương 4)
export const BUA_TRUA: DanCanh = {
  nen: 'biet-thu', gio: 'ngay', y: 1000, s: 1.2, nguoi: {tieu: {vai: TIEU, x: 640, h: 1}, quy: {vai: QUY, x: 1270, h: -1, cam: {P: <g><path d="M -6 -70 L 2 20 M 8 -68 L 6 20" stroke="#1b1414" strokeWidth={6} /></g>}}},
  vat: {ban: {C: BanAn, x: 960, y: 1080, truoc: true}, d1: {C: () => <><DiaCom x={-260} /><DiaCom x={-40} k="ca" /><DiaCom x={140} k="rau" /><DiaCom x={330} /></>, x: 960, y: 1080, truoc: true},
    may: {C: () => <g><path d="M -62 -120 H 62 L 74 0 H -74 Z" fill="#33363f" stroke="#1b1414" strokeWidth={5} /><circle cx={0} cy={-58} r={9} fill="#8a8f9a" /></g>, x: 800, y: 876, truoc: true}},
};
// @@canh 2
const NHIP2: Nhip[] = [
  o(BUA_TRUA, dungNoi({neo: 'Trưa hôm sau, ông bố', ten: 'khung bữa trưa: ông Tiêu xem máy, Quý ăn', tam: [960, 600], phong: TOAN, nguoi: {tieu: {nhinY: 0.8, bieu: 'lo'}, quy: {nhinY: 0.7, tayP: [[0, 40], [0.4, 118], [0.8, 40], [1.2, 118], [1.6, 40]], bieu: 'vui'}}})),
  o(hopDem({}), canVat({neo: 'Trưa hôm sau, ông bố', lech: 1.25, ten: 'màn hình camera: phát chích lặp lại', phong: TOAN, vat: [node(<ManCamera />)]})),
  o(BUA_TRUA, canMat({neo: 'Đại sư, đêm qua cậu', ten: 'ông Tiêu run run hỏi', ai: 'tieu', phong: CAN, nguoi: {tieu: {nhin: 1, noi: ['Đại sư, đêm qua cậu'], bieu: 'hoangSo', run: true}}})),
  o(BUA_TRUA, canMat({neo: 'Tôi gật đầu đáp', ten: 'Quý vừa nhai vừa gật', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: -1, bieu: 'vui', noi: ['Vâng'], cui: [[0, 0], [0.25, 0.5], [0.55, 0], [0.8, 0.5], [1.1, 0]]}}})),
  o(BUA_TRUA, dungNoi({neo: 'Nghĩa là cậu ấy vừa', ten: 'bảng đếm mười một', tam: [960, 600], phong: TOAN, nguoi: {tieu: {bieu: [[0, 'lo'], [1.2, 'kinhHai']], giat: [1.2]}, quy: {noi: ['Nghĩa là cậu ấy'], bieu: 'vui', tayP: [[0, 40], [0.5, 90], [1.7, 90], [2.1, 40]]}}, them: [demChich(11, 1.1)]})),
];
export const Canh2: React.FC = () => <CanhNhip dan={BUA_TRUA} nhip={NHIP2} />;

// ======================================================================== cảnh 3
const quyChan: Nguoi = {vai: QUY, x: 500, h: 1};
const DOI = (vai: string, ao: boolean, i = 2): DanCanh => { const [x, y] = B(i); return cauThang({khang: {vai, x: x - 40, y, h: 1}}, [true, true, true]) && {...cauThang({khang: {vai, x: x - 40, y, h: 1}}), vat: {...denTuong([true, true, true]), binh: {C: () => <BinhCuuHoa mac={ao ? 'ao' : 'khong'} />, x: x + 128, y: y - 56}}}; };
const HON: Tg[] = [['Khang chu môi', 1.2], 'Chụt', 'Chụt#2', 'Chụt#3'];
// @@canh 3
const NHIP3: Nhip[] = [
  o(hopDem({quy: {...quyGhe, x: 690}, khang: {vai: KHOAC, x: 960, y: GHE, tu: 'ghe', s: 1.05, h: 0, bieu: 'met'}}), dungNoi({neo: 'Phát đầu tiên là vào', ten: 'hộp đêm: hai người trên ghế xô pha', cuMay: {di: [[0, 1.45, 1330, 560], [0.35, 1.45, 1330, 560], [2.1, 1.35, 830, 600]], nhac: 0.012}, tam: [860, 600], phong: TOAN,
    nguoi: {quy: {nhin: 0, liec: [[0, 1], [1.4, 1], [1.7, -1]]}, khang: {nhin: 0, cui: [[0, 0], [1, 0.3], [1.5, 0], [2.4, 0.4]]}}, them: [chuTo('ĐÊM MƯỜI HAI ÂM LỊCH', 0.3, 2.6, 960, 1000, 80)]})),
  o(hopDem({quy: {...quyGhe, x: 690}, khang: {vai: KHOAC, x: 960, y: 1000, h: 1, bieu: 'dai'}}), dungNoi({neo: 'Tôi mới rời mắt khỏi', ten: 'Quý ngoảnh đi, Khang lững thững bỏ đi', tam: [860, 600], phong: TOAN,
    nguoi: {khang: {di: {x: 2100, tu: 0.1, den: 2.5, ra: true}}, quy: {nhin: -1, bieu: 'thuong', noi: [['Tôi mới rời', 0.2, -1.5]]}}})),
  o(hopDem({quy: {...quyGhe, x: 690}}), dungNoi({neo: 'Tôi mới rời mắt khỏi', lech: 2.5, ten: 'quay lại, ghế trống', cuMay: {di: [[0.25, 1, 960, 540], [0.42, 1.28, 860, 480]]}, tam: [820, 640], phong: TRUNG, nguoi: {quy: {nhin: 1, bieu: [[0, 'thuong'], [0.25, 'kinhHai']], giat: [0.25], tayP: [[0, 8], [0.4, 70]]}}})),
  o(cauThang({quy: {vai: QUY, x: 250, h: 1}}, [true, true, true], [[0, 0], [10, 1]]), dungNoi({neo: 'Tôi đẩy cánh cửa', ten: 'mở cửa thoát hiểm, thấy Khang khiêu vũ', tam: [960, 600], phong: TOAN,
    nguoi: {quy: {di: {x: 480, tu: 0.45, den: 1.7}, bieu: [[0, 'lo'], [2.3, 'dai']]}}, giua: <KhangNhay cho={[B(1), B(2), B(3), B(4)]} vai={KHOAC} />})),
  o(cauThang({}), dungNoi({neo: 'Cậu mập trắng, mặc cái', ten: 'cái áo in chữ to', tam: [B(3)[0] + 30, B(3)[1] - 230], phong: [1.6, 1.6], giua: <KhangNhay cho={[B(3), B(3)]} vai={KHOAC} T={420} />})),
  o(cauThang({}), canVat({neo: 'Cậu mập trắng, mặc cái', lech: 1.75, ten: 'máy bay bay ngang cũng đọc được', phong: TOAN, vat: [node(<MayBay />)]})),
  o(cauThang({quy: quyChan}), dungNoi({neo: 'Cậu mập trắng, mặc cái', lech: 4.0, ten: 'bước chân nhẹ như không', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'dai', nhinY: -0.5}}, giua: <KhangNhay cho={[B(3), B(4)]} vai={KHOAC} />})),
  o(cauThang({}), dungNoi({neo: 'Má cậu áp vào vòi', ten: 'xoay hết vòng lại lên một bậc', tam: [B(3)[0], B(3)[1] - 200], phong: TRUNG, giua: <KhangNhay cho={[B(2), B(3), B(4)]} vai={KHOAC} T={58} />})),
  o(DOI(KHOAC, false), dungNoi({neo: 'Em đẹp lắm', ten: 'thì thầm với cái bình', tam: ['khang'], phong: [1.6, 1.6], nguoi: {khang: {nhin: 1, bieu: 'cuoiTuoi', noi: [['Em đẹp lắm', 0, -3.2]], tayP: 66}}, them: [thoai('Em đẹp lắm.', 0.05, 2.0, 700, 170, {duoi: 1})]})),
  o(DOI(KHANG, true), dungNoi({neo: 'Em đẹp lắm', lech: 2.25, ten: 'choàng áo khoác, kéo cổ áo cho kín gió', tam: ['khang'], phong: [1.6, 1.6], nguoi: {khang: {nhin: 1, nhinY: 0.3, bieu: 'cuoiTuoi', tayP: [[0, 100], [0.5, 66], [1.1, 92], [1.5, 70], [1.9, 92], [2.3, 70]], tayT: [[0, 40], [0.6, 10]]}}})),
  o(cauThang({quy: quyChan}), dungNoi({neo: 'Tôi đứng ở chân cầu thang', ten: 'Quý tủi thân ở chân cầu thang', tam: [{mat: 'quy'}.mat], phong: CAN, nguoi: {quy: {nhin: 1, nhinY: -0.6, bieu: [[0, 'thuong'], [0.7, 'buon']]}}})),
  o(DOI(KHANG, true), dungNoi({neo: 'Một cái bình cứu hỏa', ten: 'cái bình ấm áp trong áo khoác', tam: [B(2)[0] + 90, B(2)[1] - 210], phong: CAN, nguoi: {khang: {nhin: 1, nhinY: 0.2, bieu: 'cuoiTuoi', tayP: [[0, 70], [0.5, 90], [0.9, 70], [1.3, 90], [1.7, 70]]}}, them: [lop(() => <><Tim x={1200} y={500} tu={6} /><Tim x={1110} y={470} tu={30} /></>)]})),
  o(cauThang({quy: quyChan}), dungNoi({neo: 'Một cái bình cứu hỏa', lech: 2.05, ten: 'còn tôi thì chưa ai hỏi ăn cơm chưa', tam: [620, 690], phong: TRUNG, nguoi: {quy: {nhin: 0, nhinY: 0.5, bieu: 'buon', run: [[0.2, 1.2]], tayT: [[0, 8], [0.4, -34]], tayP: [[0, 8], [0.4, -34]]}}, them: [thoai('Ăn cơm chưa?', 0.7, 3.4, 980, 330, {co: 60}), lop(({at}) => { const f = useCurrentFrame(); return f < at(1.5) ? null : <Svg><path d="M 760 262 L 1200 400" stroke="#d0262e" strokeWidth={16} strokeLinecap="round" /></Svg>; }, 'man')]})),
  o(DOI(KHANG, true), dungNoi({neo: 'Khang chu môi, hôn', ten: 'hôn chụt ba cái', tam: [B(2)[0] + 50, B(2)[1] - 250], phong: CAN,
    nguoi: {khang: {nhin: 1, bieu: 'cuoiTuoi', tayP: 64, di: {x: B(2)[0] - 8, tu: 0, den: 0.8}, noi: [['Khang chu môi', 1.0, 0], 'Chụt', 'Chụt#2', 'Chụt#3']}},
    them: [...HON.slice(1).map((t, i) => chuTo('CHỤT!', t, [`Chụt${i ? `#${i + 1}` : ''}`, 0.62], [560, 1300, 760][i], [240, 210, 150][i], 110, [-10, 9, -4][i], '#ff9dbb')), lop(({at}) => <>{HON.map((t, i) => <Tim key={i} x={B(2)[0] + 96 + (i % 2) * 30} y={B(2)[1] - 360} tu={at(t)} />)}</>)]})),
  o(cauThang({}), canVat({neo: 'Tiếng hôn vọng lên', ten: 'mặt cắt mười hai tầng toàn tiếng chụt', phong: TOAN, vat: [node(<LatCatThang />)]})),
  o({...DOI(KHANG, true), nguoi: {...DOI(KHANG, true).nguoi, quy: quyChan}}, dungNoi({neo: 'Tiếng hôn vọng lên', lech: 2.2, ten: 'mình đúng là người thứ ba', tam: [820, 620], phong: [1.2, 1.2], nguoi: {quy: {nhin: 0, bieu: 'met'}, khang: {nhin: 1, bieu: 'cuoiTuoi'}},
    them: [lop(() => <><Nay tu={4} x={B(2)[0] - 40} y={B(2)[1] - 470}><ChuT x={0} y={0} s={46} f="#fff" vien="#1b1414">thứ nhất</ChuT></Nay><Nay tu={12} x={B(2)[0] + 170} y={B(2)[1] - 390}><ChuT x={0} y={0} s={46} f="#fff" vien="#1b1414">thứ hai</ChuT></Nay><Nay tu={24} x={500} y={500}><ChuT x={0} y={0} s={62} f="#ff8a7a" vien="#1b1414">thứ ba</ChuT></Nay></>)]})),
];
export const Canh3: React.FC = () => <CanhNhip dan={hopDem({})} nhip={NHIP3} />;

// ======================================================================== cảnh 4

const vatAo = (tang: number, neo: string, lech: number, ten: string): Nhip => o(chieuNghi(tang, {quy: {vai: QUY, x: 60, h: 1, an: true}}), dungNoi({neo, lech, ten, tam: [960, 600], phong: TOAN,
  giua: <Di duong={[[0, 1330, 800], [15, 1760, 630]]} deu vai={KHANG} s={0.95} seed="khang" bieu={[[0, 'cuoiTuoi']]} tayP={70} quay={0.8} cam={{P: <g transform="translate(-10 130) scale(.9)"><BinhCuuHoa mac="ao" /></g>}} />,
  nguoi: {quy: {di: {x: 1060, tu: 0.12, den: 1.15, chay: true, vao: true}, bieu: 'haHoc'}}}));
// @@canh 4
const NHIP4: Nhip[] = [
  o(cauThang({quy: {...quyChan, x: 270}}, [false, true, true], [[0, 1]]), dungNoi({neo: 'Rồi cậu bước lên thêm', ten: 'lên một bậc, một ngọn đèn tắt', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: [[0, 'met'], [1.5, 'lo']]}}, giua: <KhangNhay cho={[B(3), B(4)]} ao dau={0.1} />, them: [lop(() => <ToiDang k={[[0, 0], [20, 0], [60, 0.17]]} />)]})),
  o(cauThang({quy: {...quyChan, x: 270}}, [false, false, true], [[0, 1]]), dungNoi({neo: 'Thêm một bậc nữa', ten: 'tắt thêm một ngọn', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'lo', nhinY: -0.4}}, giua: <KhangNhay cho={[B(4), B(5)]} ao T={48} dau={0.5} />, them: [lop(() => <ToiDang k={[[0, 0.17], [40, 0.32]]} />)]})),
  o(cauThang({}, [false, false, true]), dungNoi({neo: 'Bóng tối bám theo gót', ten: 'bóng tối dâng theo gót giày', tam: [B(5)[0] - 60, B(5)[1] - 90], phong: TRUNG, giua: <KhangNhay cho={[B(4), B(5), B(6)]} ao T={52} />,
    them: [lop(() => <ToiDang k={[[0, 0.36], [100, 0.62]]} />), {loai: 'mui', tu: 1.6, x0: 820, y0: 960, x1: 1460, y1: 500, mau: '#f0d9a0', day: 48, mo: 0.3, so: 2, giua: 90}]})),
  o(cauThang({quy: {vai: QUY, x: 250, h: 1}}, [false, false, false], [[0, 1], [54, 1], [58, 0]]), dungNoi({neo: 'Tôi vừa bước qua ngưỡng', ten: 'cửa sập lại sau lưng', cuMay: {lac: [[1.92, 2.6, 20]]}, tam: [430, 690], phong: TRUNG, nguoi: {quy: {di: {x: 470, tu: 0.1, den: 1.3}, bieu: [[0, 'lo'], [1.95, 'kinhHai']], giat: [1.92]}}, them: [chuTo('SẦM!', 1.92, 2.6, 1240, 300, 150, -8), TOI_DAN]})),
  o(cauThang({quy: quyChan}, [false, false, false], [[0, 0]]), dungNoi({neo: 'Tiếng nhạc của Kim Đỉnh', ten: 'nhạc tắt ngóm, nốt nhạc rơi xuống', tam: ['quy'], phong: CAN, nguoi: {quy: {nhin: -1, bieu: 'hoangSo'}},
    them: [TOI_DAN, lop(() => { const f = useCurrentFrame(); return <Svg>{[260, 380, 640, 740].map((x, i) => <text key={x} x={x} y={Math.min(1000, 560 + Math.max(0, f - 4 - i * 3) ** 2 * 1.3)} transform={`rotate(${Math.min(80, f * 3)} ${x} ${Math.min(1000, 560 + Math.max(0, f - 4 - i * 3) ** 2 * 1.3)})`} fontSize={64} fontWeight={900} fill="#9a8fb0" stroke="#1b1414" strokeWidth={5} paintOrder="stroke">{i % 2 ? '♪' : '♫'}</text>)}</Svg>; })]})),
  o(cauThang({quy: quyChan}, [false, false, false]), dungNoi({neo: 'Trong cái im lặng ấy', ten: 'chỉ còn tiếng giày xa dần', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'hoangSo', nhinY: -0.7}}, giua: <KhangNhay cho={[B(5), B(6), B(7), B(8)]} ao T={36} />,
    them: [phuToi([[0, 0.5]]), dem([[0.2, '1'], [1.2, '2'], [2.2, '3'], [3.2, '4']], undefined, 960, 210), chuTo('cộp', 1.0, 1.7, 1500, 420, 60, 4, '#cfd4de'), chuTo('cộp', 2.2, 2.9, 1640, 330, 50, -4, '#cfd4de'), chuTo('cộp', 3.3, 3.9, 1740, 260, 40, 4, '#cfd4de')]})),
  o(cauThang({}, [false, false, false]), dungNoi({neo: 'Tôi co giò chạy', ten: 'vừa chạy vừa gào một hai ba', cuMay: {di: [[0, 1.45, 662, 700], [0.47, 1.45, 700, 700], [2.75, 1.45, 1258, 372]], lac: [[0, 3.2, 4, true]]}, tam: [960, 600], phong: TOAN, giua: <Di duong={[[0, 470, 1004], [14, B(0)[0], B(0)[1]], [92, B(8)[0], B(8)[1]]]} deu vai={QUY} seed="quy" quay={0.7} chay={[[0, 200]]} bieu={[[0, 'kinhHai']]} noi={[[50, 100]]} />,
    them: [TOI_DAN, chuTo('MỘT!', 1.75, 2.35, 720, 260, 120, -8), chuTo('HAI!', 2.25, 2.85, 1000, 220, 130, 6), chuTo('BA!', 2.75, 3.6, 1280, 180, 150, -5)]})),
  o(chieuNghi(3, {quy: {vai: QUY, x: -120, h: 1, an: true}}), dungNoi({neo: 'Khang khiêu vũ lên lầu', ten: 'Khang khiêu vũ, Quý chạy bộ không kịp', tam: [960, 600], phong: TOAN,
    giua: <KhangNhay cho={[[900, 1004], [1035, 952], [1185, 896], [1335, 840], [1700, 700]]} ao T={15} />, nguoi: {quy: {di: {x: 860, tu: 0.5, den: 2.4, chay: true, vao: true}, bieu: 'haHoc', moHoi: true}}})),
  vatAo(4, 'Cứ tới mỗi chiếu nghỉ', 0, 'tầng bốn: vạt áo khuất sau tường'),
  vatAo(5, 'Cứ tới mỗi chiếu nghỉ', 1.25, 'tầng năm: vạt áo khuất sau tường'),
  vatAo(6, 'Cứ tới mỗi chiếu nghỉ', 2.5, 'tầng sáu: vạt áo khuất sau tường'),
  o(chieuNghi(8, {quy: {vai: QUY, x: 760, h: 1, tu: 'khom'}}), dungNoi({neo: 'Lên tới tầng tám', ten: 'hụt hơi ở tầng tám', tam: [700, 600], phong: TRUNG, nguoi: {quy: {bieu: 'haHoc', moHoi: true, run: [[0, 3.8]], nhin: 0.4, noi: [['Lên tới tầng tám', 0.8]]}},
    them: [thoai('một… hộc… hai…', 0.8, 2.3, 1240, 300, {duoi: -1}), thoai('hộc… hộc…', 2.4, 3.8, 1240, 300, {duoi: -1})]})),
];
export const Canh4: React.FC = () => <CanhNhip dan={cauThang({})} nhip={NHIP4} />;

// ======================================================================== cảnh 5
const KX = 1140;
const quyNong = (them: Partial<Nguoi> = {}): DanCanh => sanThuong({quy: {vai: QUY, x: 480, h: 1, ...them}});
const beLanCan = (nhac?: [number, number][]) => <KhangBe x={KX} y={LAN_CAN} s={0.92} nhac={nhac} />;
// @@canh 5
const NHIP5: Nhip[] = [
  o(sanThuong({quy: {vai: QUY, x: 176, h: 1, an: true}}), dungNoi({neo: 'Trên cùng, cửa sân thượng', ten: 'Khang đứng trên lan can', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 480, tu: 0.9, den: 1.8, vao: true, chay: true}, bieu: [[0, 'haHoc'], [1.9, 'kinhHai']], giat: [1.9]}}, giua: beLanCan()})),
  o(sanThuong({}), dungNoi({neo: 'Cậu bế cái bình như bế', ten: 'bế bình như bế cô dâu', tam: [KX - 40, LAN_CAN - 235], phong: [1.75, 1.75], giua: <KhangBe x={KX} y={LAN_CAN} s={0.92} im={false} />, them: [lop(() => <NotNhac x={KX + 230} y={420} n={3} />)]})),
  o(sanThuong({}), canVat({neo: 'Dưới mũi giày cậu', ten: 'mười hai tầng lầu trống không', cuMay: {di: [[0, 2.1, 1080, 257], [0.35, 2.1, 1080, 257], [1.75, 2.1, 1000, 823]]}, phong: TOAN, vat: [node(<ToaNha />)]})),
  o(quyNong(), canMat({neo: 'Tôi nhìn lên ngực cậu', ten: 'Quý nheo mắt nhìn lên', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 1, nhinY: -0.7, bieu: [[0, 'lo'], [0.6, 'nghiNgo']]}}})),
  o(sanThuong({}), dungNoi({neo: 'Tôi nhìn lên ngực cậu', lech: 1.15, ten: 'chữ trên áo đứng yên phăng phắc', tam: [KX, LAN_CAN - 215], phong: [2.7, 2.7], giua: beLanCan()})),
  o(sanThuong({}), dungNoi({neo: 'Cậu đã thôi thở', ten: 'mặt vẫn cười mà không thở', tam: [KX, LAN_CAN - 320], phong: [2.3, 2.3], giua: beLanCan(), them: [phuToi([[0, 0], [1, 0.25]])]})),
  o(quyNong(), dungNoi({neo: 'Tôi không dám gọi', ten: 'Quý bịt miệng', tam: ['quy'], phong: CAN, nguoi: {quy: {nhin: 1, nhinY: -0.6, bieu: 'hoangSo', tayMat: {P: [[0, 0], [0.4, 1]]}, moHoi: true}}})),
  o(quyNong(), dungNoi({neo: 'Nhưng tôi ngậm miệng', ten: 'cả sân thượng im bặt', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'hoangSo', liec: [[0, 1], [1.0, 1], [1.2, -1], [1.7, 1]]}}, giua: beLanCan(), them: [phuToi([[0, 0], [1.6, 0.22]])]})),
  o(quyNong(), dungNoi({neo: 'Tôi có đúng mười', ten: 'chỉ có mười tiếng đếm', tam: [960, 600], phong: TOAN, nguoi: {quy: {bieu: 'dutKhoat'}}, giua: beLanCan(), them: [phuToi([[0, 0.22]]), dem([[0.0, '1'], [0.5, '2'], [1.0, '3']])]})),
  o(quyNong(), dungNoi({neo: 'Tôi nhón chân bước tới', ten: 'nhón chân tới gần, đếm thầm', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 700, tu: 0.1, den: 3.6}, bieu: 'dutKhoat', tayT: 64, tayP: 64}}, giua: beLanCan(), them: [phuToi([[0, 0.22]]), dem([[0, '3'], ['Bốn', '4'], ['Năm', '5']])]})),
  o(quyNong({x: 700}), dungNoi({neo: 'Mùi sáp ong đậm dần', ten: 'mùi sáp ong sau gáy', tam: ['quy'], phong: CAN, nguoi: {quy: {nhin: 0, bieu: 'hoangSo', liec: [[0, 1], [0.6, 1], [0.8, -1]], ngui: [[0.2, 1.2]]}}, them: [phuToi([[0, 0.3]]), {loai: 'mui', tu: 0, x0: 60, y0: 690, x1: 640, y1: 600, mau: '#f0d9a0', day: 40, mo: 0.32, so: 2, giua: 76}, dem([[0, '6'], ['Bảy', '7']])]})),
  o(sanThuong({}), dungNoi({neo: 'Khang nhấc một chân lên', ten: 'Khang nghiêng người định xoay', tam: [KX, LAN_CAN - 190], phong: TRUNG, giua: <KhangBe x={KX} y={LAN_CAN} s={0.92} im={false} nhac={[[0, 0], [30, 1], [50, -0.4], [80, 1.6]]} />, them: [phuToi([[0, 0.22]]), dem([[0, '7'], [1.1, '8']])]})),
  o(sanThuong({}), dungNoi({neo: 'Tới tiếng thứ chín', ten: 'tóm thắt lưng, ngả người mà kéo', cuMay: {di: [[0.6, 1, 960, 540], [0.8, 1.25, 1060, 620]], lac: [[1.9, 3.8, 5, true]]}, tam: [960, 600], phong: TOAN, giua: <>
    <KhangBe x={KX} y={LAN_CAN} s={0.92} im={false} nhac={[[0, 1.6], [34, 0], [60, -1.2], [100, -4]]} />
    <Di duong={[[0, 700, 1010], [22, KX - 130, 960], [60, KX - 130, 960], [100, KX - 170, 966]]} xoay={[[0, 0], [44, 0], [100, -16]]} vai={QUY} seed="quy" s={1.08} quay={0.8} chay={[[0, 22]]} tayP={[[0, 20], [20, 128]]} tayT={[[0, 20], [20, 60]]} bieu={[[0, 'kinhHai'], [50, 'coNen']]} />
  </>, them: [dem([[0, '9']])]})),
  o(sanThuong({}), dungNoi({neo: 'Cậu đổ ập xuống', ten: 'cả hai đổ ập', cuMay: {lac: [[0.42, 1.2, 24]]}, tam: [960, 600], phong: TOAN, giua: <>
    <NguoiPhang x={860} y={1000} s={1.05} vai={QUY} seed="quy" tu="nam" lat bieu={[[0, 'kinhHai']]} />
    <Di duong={[[0, KX - 60, 640], [12, 900, 905]]} xoay={[[0, -30], [12, -84]]} quanh={-150} vai={KHANG} seed="khang" s={0.98} bieu={[[0, 'cuoiTuoi']]} tayT={80} tayP={80} />
    <BinhLan duong={[[0, KX - 120, 560], [13, 1360, 940], [44, 1420, 950]]} vong={0.5} tu={0} den={44} />
  </>, them: [chuTo('UỴCH!', 0.42, 1.3, 760, 330, 140, -8)]})),
  o(sanThuong({}), dungNoi({neo: 'Cái bình lăn lông lốc', ten: 'cái bình lăn loảng xoảng', tam: [960, 600], phong: TOAN, giua: <>
    <NguoiPhang x={900} y={1000} s={1.08} vai={QUY} seed="quy" tu="bet" quay={0.8} nhin={1} bieu={[[0, 'haHoc'], [60, 'rungRung']]} tayP={[[0, 8], [60, 8], [74, 60]]} tayT={[[0, 8], [60, 8], [74, 60]]} />
    <NguoiPhang x={440} y={1010} s={1.02} vai={KHANG} seed="khang" tu="nam" lat bieu={[[0, 'cuoiTuoi']]} />
    <BinhLan duong={[[0, 1200, 960], [105, 1720, 1000], [118, 1690, 1000]]} vong={3} tu={0} den={112} />
  </>, them: [chuTo('LOẢNG', 0.5, 1.7, 1240, 420, 100, -9), chuTo('XOẢNG', 1.5, 2.9, 1520, 330, 110, 7)]})),
];
export const Canh5: React.FC = () => <CanhNhip dan={sanThuong({})} nhip={NHIP5} />;

// ======================================================================== cảnh 6
const BINH_NAM = <BinhDung x={1640} y={985} s={0.9} xoay={0} />;
const khangNam = (bieu: 'vui' | 'dai') => <NguoiPhang x={1090} y={1010} s={1.08} vai={KHANG} seed="khang" tu="nam" lat bieu={[[0, bieu]]} />;
const quyQuy: Nguoi = {vai: QUY, x: 740, h: 1, tu: 'quy'};
const ngoiDay = (khang: Partial<Nguoi> = {}, quy: Partial<Nguoi> = {}): DanCanh => sanThuong({quy: {...quyQuy, x: 640, ...quy}, khang: {vai: DUNG, x: 1060, tu: 'bet', h: -1, ...khang}}, {binh: {C: () => <BinhCuuHoa mac="ao" />, x: 1560, y: 990}});
// @@canh 6
const NHIP6: Nhip[] = [
  o(sanThuong({quy: quyQuy}), dungNoi({neo: 'Nhưng Khang vẫn không', ten: 'Khang nằm bất động', tam: [960, 720], phong: [1.25, 1.25], nguoi: {quy: {bieu: 'lo', nhinY: 0.6}}, giua: <>{khangNam('vui')}{BINH_NAM}</>})),
  o(sanThuong({quy: quyQuy}), dungNoi({neo: 'Mắt cậu mở, miệng vẫn', ten: 'mắt mở, cười với ai sau lưng tôi', tam: [1330, 860], phong: CAN, an: ['quy'], giua: khangNam('vui')})),
  o(sanThuong({quy: quyQuy}), dungNoi({neo: 'Mắt cậu mở, miệng vẫn', lech: 1.5, ten: 'phía sau Quý tối dần', tam: ['quy'], phong: CAN, nguoi: {quy: {nhin: 1, nhinY: 0.5, bieu: 'hoangSo', liec: [[0, 1], [0.6, 1], [0.9, -1]]}},
    them: [lop(() => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: 'radial-gradient(ellipse 760px 900px at 50% 55%, rgba(7,6,12,0) 55%, rgba(7,6,12,.96) 100%)', opacity: theoMoc(f, [[0, 0], [70, 1]])}} />; }, 'man')]})),
  o(sanThuong({quy: quyQuy}), dungNoi({neo: 'Tôi rút dùi cui', ten: 'rút dùi cui dí vào bắp chân', tam: [960, 720], phong: [1.25, 1.25], nguoi: {quy: {nhin: 1, nhinY: 0.6, bieu: 'dutKhoat', cam: {P: chup}, tayP: [[0, 120], [0.7, 120], [1.3, 62]]}}, giua: <>
    <NguoiPhang x={1090} y={1010} s={1.08} vai={KHANG} seed="khang" tu="nam" lat bieu={[[0, 'vui']]} />{BINH_NAM}</>})),
  o(sanThuong({quy: quyQuy}), dungNoi({neo: 'Rẹt', ten: 'RẸT, Khang nảy lên', cuMay: {di: [[0, 1, 960, 540], [0.13, 1.18, 1010, 520]], lac: [[0, 0.85, 18, true]]}, tam: [960, 720], phong: [1.25, 1.25], nguoi: {quy: {nhin: 1, bieu: 'coNen', cam: {P: chup}, tayP: 62}}, giua: <>
    <Di duong={[[0, 1090, 1010], [6, 1090, 1010], [20, 1090, 850], [28, 1090, 840], [44, 1090, 1010]]} vai={DUNG} seed="khang" s={1.08} tu="nam" lat run={[[0, 40]]} bieu={[[0, 'kinhHai']]} />{BINH_NAM}</>,
    them: [lop(({at}) => <Chich x={1095} y={935} tu={0} den={at(0.85)} />), chuTo('RẸT!', 0, 1.3, 1130, 230, 190, -7, '#bfe6ff'), demChich(1, 0.9)]})),
  o(ngoiDay(), dungNoi({neo: 'Cậu rơi xuống, hít', ten: 'hít một hơi dài, ngơ ngác', tam: ['quy', 'khang'], phong: TRUNG, nguoi: {quy: {bieu: 'haHoc', cam: {P: dui}}, khang: {bieu: [[0, 'kinhHai'], [1.3, 'nghiNgo']], nhin: 0, nhinY: [[0, 0], [1.4, 0], [1.7, -0.9], [2.3, -0.9], [2.6, 0]], liec: [[0, 0], [2.4, 0], [2.7, -1]], tayT: [[0, 60], [1.2, 8]], tayP: [[0, 60], [1.2, 8]]}}, them: [demChich(1)]})),
  o(ngoiDay(), canMat({neo: 'Đại sư, cậu thều thào', ten: 'sao miệng tôi toàn vị sơn', ai: 'khang', phong: CAN, nguoi: {khang: {nhin: -0.6, bieu: 'nghiNgo', noi: ['Đại sư, cậu thều thào'], tayMat: {P: [[0, 0], [1.2, 0], [1.5, 1], [2.6, 1], [2.9, 0]]}}}})),
  o(ngoiDay(), canMat({neo: 'Tôi không biết trả lời', ten: 'Quý liếc sang cái bình', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.4, bieu: [[0, 'cuoiGuong'], [1.2, 'met']], liec: [[0, 0], [1.1, 0], [1.4, 1]]}}})),
  o(ngoiDay(), dungNoi({neo: 'Tôi không biết trả lời', lech: 1.9, ten: 'cái bình khoác áo đứng đó', tam: [1560, 850], phong: CAN, an: ['quy', 'khang']})),
  o(ngoiDay({h: 1}), dungNoi({neo: 'Khang nhìn theo', ten: 'cả hai cùng nhìn cái bình', tam: [1080, 760], phong: [1.2, 1.2], nguoi: {quy: {nhin: 1, bieu: 'met'}, khang: {nhin: 1, bieu: 'nghiNgo'}}})),
  o(ngoiDay({h: 1}), canMat({neo: 'Mặt cậu đỏ dần', ten: 'mặt Khang đỏ dần', ai: 'khang', phong: CAN, nguoi: {khang: {nhin: 0.7, bieu: [[0, 'thuong'], [0.6, 'soLang']]}}})),
  o(ngoiDay({vai: 'hm001-khang-do-mat', h: 0}), canMat({neo: 'Mặt cậu đỏ dần', lech: 0.95, ten: 'đỏ tới mang tai', ai: 'khang', phong: CAN, nguoi: {khang: {nhin: 0, bieu: 'hoangSo', liec: [[0, 1], [0.5, -1]]}}})),
  o(ngoiDay({vai: 'hm001-khang-do-mat', h: 0}), dungNoi({neo: 'Cậu vội cúi xuống', ten: 'cúi xuống, thấy vũng nước', tam: ['quy', 'khang'], phong: TRUNG, nguoi: {khang: {nhin: 0, nhinY: 0.9, cui: [[0, 0], [0.4, 0.5]], bieu: [[0, 'soLang'], [1.9, 'kinhHai']], giat: [1.9], tayT: [[0, 8], [2.1, 8], [2.4, -40]], tayP: [[0, 8], [2.1, 8], [2.4, -40]]}, quy: {nhin: -1, bieu: [[0, 'met'], [2, 'cuoiGuong']], liec: [[0, 1], [2.1, 1], [2.4, -1]]}},
    giua: <Svg><ellipse cx={1060} cy={1024} rx={170} ry={16} fill="#9fc3cf" opacity={0.75} stroke="#1b1414" strokeWidth={4} /></Svg>, them: [thoai('…', 2.1, 3.9, 1330, 400, {co: 80})]})),
  o(ngoiDay({vai: 'hm001-khang-do-mat'}), canMat({neo: 'Đại sư, cậu hỏi, giọng', ten: 'trừ tà có đúng là như vậy không', ai: 'khang', phong: CAN, nguoi: {khang: {nhin: -0.8, bieu: 'soLang', noi: ['Đại sư, cậu hỏi, giọng']}}})),
  o(ngoiDay({vai: 'hm001-khang-do-mat', x: 960}, {x: 690}), dungNoi({neo: 'Tôi vỗ vai cậu', ten: 'vỗ vai: trừ tà công nghệ nó thế', tam: ['quy', 'khang'], phong: TRUNG, nguoi: {quy: {nhin: 1, bieu: 'vui', noi: ['Cậu đừng lo', 'Trừ tà kiểu công nghệ'], tayP: [[0, 40], [0.3, 104], [0.5, 90], [0.7, 104], [0.9, 90], [3.4, 90]]}, khang: {bieu: [[0, 'soLang'], [2.6, 'nghiNgo']], nhin: -1}}})),
];
export const Canh6: React.FC = () => <CanhNhip dan={sanThuong({})} nhip={NHIP6} />;

// ======================================================================== cảnh 7: ba năm trước, tông nâu
const PHO = (nguoi: DanCanh['nguoi'], vat?: DanCanh['vat']): DanCanh => ({nen: 'pho-tran', gio: 'chieu', y: 1020, s: 1.1, nguoi, vat});
const GH = 'hm001-quy-giao-hang';
const quyGH = (x: number, h = 1): Nguoi => ({vai: GH, x, h});
const cho: VatLon = {C: () => <Cho />, x: 1420, y: 1015};
// @@canh 7
const NHIP7: Nhip[] = [
  o({nen: 'hm001-hop-dem', gio: 'ngay', y: 1060, s: 1.35, sau: <TiaNang />, nguoi: {quy: {vai: QUY, x: 560, h: 0.3, cam: {P: dui}}}}, dungNoi({neo: 'Tôi tên Lâm Quý', ten: 'tấm giới thiệu', tam: [960, 600], phong: TOAN, giuNguoi: true, nguoi: {quy: {nhin: 0.3, bieu: 'dutKhoat', noi: ['Tôi tên Lâm Quý'], tayP: [[0, 20], [0.3, 96]]}},
    them: [lop(({at}) => <>{([[0.1, 'LÂM QUÝ', 150, 330, '#c22a22'], [0.9, 'thợ trừ tà', 92, 470, '#1b1414'], [1.7, 'Sư phụ: không', 76, 650, '#1b1414'], [2.5, 'Đạo quán: không', 76, 770, '#1b1414']] as const).map(([t, c, s, y, m]) => <Nay key={c} tu={at(t)} x={1310} y={y}><ChuT x={0} y={0} s={s} f={m} vien="#fffdf4">{c}</ChuT></Nay>)}</>, 'man')]})),
  o(hopDem({}), canVat({neo: 'Đồ nghề của tôi chỉ có', ten: 'cây dùi cui điện', phong: TOAN, vat: [node(<TiaNang a="#8fb8dc" b="#a9cbe8" />), node(<DuiTo x={960} y={780} s={3.6} xoay={24} />)]})),
  o({nen: 'pho-tran', gio: 'ngay', y: 1010, s: 1.2, nguoi: {quy: {vai: QUY, x: 700, h: 1}, bv: {vai: 'hm001-bao-ve', x: 1200, h: -1, cam: {T: dui}}}}, dungNoi({neo: 'Đồ nghề của tôi chỉ có', lech: 1.6, ten: 'mua lại của anh bảo vệ siêu thị', tam: ['quy', 'bv'], phong: TRUNG, nguoi: {bv: {tayT: [[0, 20], [0.4, 78]], bieu: 'vui'}, quy: {tayP: [[0, 20], [0.7, 82]], bieu: 'vui'}}})),
  o(hopDem({}), canVat({neo: 'Đồ nghề của tôi chỉ có', lech: 3.5, ten: 'cái tem giảm giá, định bóc rồi thôi', phong: TOAN, vat: [node(<TiaNang a="#8fb8dc" b="#a9cbe8" />), node(<DuiTo x={960} y={1290} s={8.5} />)],
    them: [lop(() => { const f = useCurrentFrame(), k = theoMoc(f, [[0, 0], [20, 1], [36, 1], [46, 0.15], [90, 0.15]]); return <Svg><g transform={`translate(${1800 - k * 700 + (f > 20 && f < 38 ? Math.sin(f * 1.6) * 7 : 0)} ${760 - k * 130})`}><path d="M 0 0 Q 260 120 620 240" stroke="#1b1414" strokeWidth={124} strokeLinecap="round" fill="none" /><path d="M 0 0 Q 260 120 620 240" stroke="#262833" strokeWidth={108} strokeLinecap="round" fill="none" /><circle r={72} fill="#f3d2b2" stroke="#1b1414" strokeWidth={8} /></g></Svg>; }), thoai('Mất bảo hành!', 1.45, 3.2, 480, 260, {co: 74})]})),
  o(PHO({quy: {...quyGH(-140), an: true}}), dungNoi({neo: 'Ba năm trước tôi còn', ten: 'ba năm trước, chạy giao hàng', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 560, tu: 0, den: 1.6, vao: true}, bieu: 'vui', cam: {P: <g><rect x={-46} y={-20} width={92} height={74} fill="#c98f58" stroke="#1b1414" strokeWidth={5} /><path d="M 0 -20 V 54" stroke="#f4e2b0" strokeWidth={12} /></g>}}}, them: [NAU, chuTo('BA NĂM TRƯỚC', 0.1, 1.6, 960, 170, 96, -2, '#fff0c8')]})),
  o(PHO({quy: quyGH(560), a: {vai: 'hm001-khach-1', x: 1180, h: 1}, b: {vai: 'hm001-khach-2', x: 1500, h: -1}}), dungNoi({neo: 'Một đêm nọ, tôi đang đi', ten: 'cả con phố bỗng câm lặng', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 830, tu: 0, den: 1.9}, bieu: [[0, 'vui'], [2.0, 'nghiNgo']]}, a: {nhin: 1, noi: [[' Một đêm nọ, tôi'.trim(), 0]], tayP: [[0, 20], [0.6, 70], [1.2, 20], [1.8, 70]]}, b: {nhin: -1, noi: ['Một đêm nọ, tôi']}},
    them: [NAU, lop(() => <NotNhac x={1340} y={420} n={3} mau="#fff0c8" />), lop(({at}) => <Nay tu={at(1.95)} x={960} y={250}><g transform="scale(2.4)"><TatTieng /></g></Nay>, 'man')]})),
  o(PHO({a: {vai: 'hm001-khach-1', x: 760, h: 1}, b: {vai: 'hm001-khach-2', x: 1120, h: -1}}), dungNoi({neo: 'Xe vẫn chạy, người vẫn', ten: 'người vẫn nói mà không ra tiếng', tam: ['a', 'b'], phong: TRUNG, nguoi: {a: {noi: ['Xe vẫn chạy, người vẫn'], tayP: [[0, 20], [0.5, 80], [1, 20], [1.5, 80]], bieu: 'cuoiToe'}, b: {noi: ['Xe vẫn chạy, người vẫn'], bieu: 'vui'}}, them: [NAU, lop(() => <Nay tu={2} x={940} y={270}><TatTieng /></Nay>)]})),
  o(PHO({}, {cho}), dungNoi({neo: 'Xe vẫn chạy, người vẫn', lech: 1.7, ten: 'con chó há mồm sủa không thành tiếng', tam: [1400, 880], phong: [2.2, 2.2], them: [NAU, lop(() => <Nay tu={3} x={1190} y={760}><TatTieng /></Nay>)]})),
  o(PHO({quy: quyGH(860, 0)}), dungNoi({neo: 'Xe vẫn chạy, người vẫn', lech: 3.7, ten: 'Quý ngoáy tai, đập đập vào đầu', tam: ['quy'], phong: CAN, nguoi: {quy: {nhin: 0, bieu: 'lo', liec: [[0, -1], [0.6, 1], [1.2, -1]], tayMat: {P: [[0, 0], [0.3, 1], [0.6, 0.6], [0.9, 1], [1.2, 0.6], [1.5, 1]]}}}, them: [NAU]})),
  o(PHO({quy: quyGH(860, 0)}), dungNoi({neo: 'Rồi có một giọng dịu', ten: 'giọng dịu dàng gọi về ngủ', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: [[0, 'lo'], [1.3, 'dai']], tayT: 8}}, them: [NAU, {loai: 'mui', tu: 0, x0: 1900, y0: 420, x1: 980, y1: 560, mau: '#f0d9a0', day: 58, mo: 0.3, so: 2, giua: 120, bien: 34}, thoai('Lâm Quý ơi…|về nhà ngủ đi con…', 0.5, 2.9, 1440, 270, {co: 62})]})),
  o(PHO({quy: quyGH(860)}), dungNoi({neo: 'Rồi chân tôi cứ thế', ten: 'chân tự bước theo', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 1160, tu: 0, den: 1.6}, bieu: 'dai', tayT: 30, tayP: 30}}, them: [NAU, {loai: 'mui', tu: 0, x0: 1900, y0: 420, x1: 1240, y1: 560, mau: '#f0d9a0', day: 58, mo: 0.3, so: 2, giua: 120, bien: 34}]})),
  o(PHO({quy: quyGH(1000, 0)}), dungNoi({neo: 'Đúng lúc ấy, sát bên', ten: 'lọn tóc bay sát tai', tam: ['quy'], phong: CAN, nguoi: {quy: {nhin: 0, bieu: [[0, 'dai'], [2.6, 'nghiNgo']], liec: [[0, 0], [1.4, 0], [1.8, 1]]}}, them: [NAU, lop(() => <TocBay x={1880} y={420} vao={34} />, 'man')]})),
  o(PHO({quy: quyGH(1000, 0)}), dungNoi({neo: 'Vào chỗ ồn nhất', ten: 'vào chỗ ồn nhất, đếm to lên', cuMay: {di: [[0, 1, 960, 540], [0.13, 1.15, 960, 540], ['Đếm to lên', 1.15, 960, 540], [['Đếm to lên', 0.13], 1.35, 960, 540]], lac: [[0, 0.5, 12], ['Đếm to lên', ['Đếm to lên', 0.6], 16]]}, tam: ['quy'], phong: CAN, nguoi: {quy: {nhin: -0.6, bieu: 'kinhHai', giat: [0, 'Đếm to lên']}}, them: [NAU, lop(() => <TocBay x={1880} y={420} vao={1} />, 'man'), chuTo('VÀO CHỖ ỒN NHẤT!', 0, ['Đếm to lên', -0.1], 960, 170, 112, -4), chuTo('ĐẾM TO LÊN!', 'Đếm to lên', ['Đếm to lên', 0.95], 960, 170, 140, 3)]})),
  o(PHO({quy: quyGH(1100, -1)}, {dep: {C: Dep, x: 1010, y: 1030, an: true}}), dungNoi({neo: 'Tôi giật mình quay đầu', ten: 'quay đầu chạy, vừa chạy vừa đếm', cuMay: {di: [[0, 1.4, 1100, 640], [0.15, 1.4, 1100, 640], [1.6, 1.4, 700, 640]], lac: [[0.15, 1.9, 4, true]]}, tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: -200, tu: 0.15, den: 1.9, chay: true, ra: true}, bieu: 'kinhHai', noi: ['Tôi giật mình quay đầu']}, dep: {di: {x: 1012, tu: 0.4, den: 0.5, vao: true}}}, them: [NAU, chuTo('MỘT! HAI! BA!', 0.3, 1.9, 900, 220, 110, -4)]})),
  o(hopDem({quy: {vai: GH, x: 1950, h: -1, an: true}}), dungNoi({neo: 'Tôi giật mình quay đầu', lech: 1.95, ten: 'lao vào Kim Đỉnh, hộp đêm ồn nhất', cuMay: {di: [[0, 1.3, 1180, 580], [0.1, 1.3, 1180, 580], [1.5, 1.3, 800, 580]], nhac: 0.015}, tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 800, tu: 0.1, den: 1.5, chay: true, vao: true}, bieu: [[0, 'kinhHai'], [2.0, 'haHoc'], [2.9, 'rungRung']], noi: [['Tôi giật mình quay', 2, 0]], moHoi: true}}, them: [NAU, chuTo('BẢY! TÁM!', 0.4, 1.7, 1000, 985, 110, 4), lop(() => <NotNhac x={960} y={420} n={7} mau="#fff0c8" />)]})),
  o(PHO({}, {dep: {C: Dep, x: 1010, y: 1030}}), dungNoi({neo: 'Tôi chỉ mất một chiếc', ten: 'chiếc dép nằm lại giữa phố', tam: [1010, 960], phong: CAN, them: [NAU]})),
  o(hopDem({quy: quyGhe}), dungNoi({neo: 'Sau này tôi vẫn nghĩ', ten: 'chắc mình tự nói với mình', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0, bieu: 'nghiNgo', cui: [[0, 0], [0.8, 0.2], [1.3, 0], [1.8, 0.2], [2.2, 0]], noi: ['Sau này tôi vẫn nghĩ']}}})),
  o(vang({quy: quyGhe}), dungNoi({neo: 'Còn vì sao lại nói', ten: 'không nên tìm hiểu sâu', tam: ['quy'], phong: CAN, nguoi: {quy: {nhin: 0, bieu: [[0, 'nghiNgo'], [1.5, 'cuoiGuong']], liec: [[0, 0], [0.7, 0], [1.0, 1], [1.7, 1], [1.9, -0.6]]}}, them: [lop(() => <TocBay x={2010} y={420} vao={40} />, 'man')]})),
];
export const Canh7: React.FC = () => <CanhNhip dan={PHO({})} nhip={NHIP7} />;

// ======================================================================== cảnh 8
const chaiBia = <g><path d="M -13 60 V -14 Q -13 -30 -6 -36 V -66 H 6 V -36 Q 13 -30 13 -14 V 60 Z" fill="#5a8a4a" stroke="#1b1414" strokeWidth={5} /><rect x={-13} y={2} width={26} height={30} fill="#fff6d8" /></g>;
const VetLom: React.FC = () => <Svg><path d="M 690 796 Q 700 826 742 826 Q 758 822 762 806 Q 766 822 782 826 Q 824 826 834 796 Z" fill="#5e1a3c" stroke="#1b1414" strokeWidth={4} /></Svg>;
const TuongVang: React.FC = () => <div style={{filter: 'sepia(1) saturate(4) hue-rotate(5deg) brightness(1.05)'}}><NguoiPhang x={210} y={300} s={0.62} vai={QUY} tu="ghe" bieu={[[0, 'met']]} anhSang={null} /><Svg><rect x={110} y={306} width={200} height={90} fill="#d9d2c0" stroke="#1b1414" strokeWidth={5} /></Svg></div>;
const duoi = (gio: 'ngay' | 'chieu', nen: string, lech: number, ten: string, chieu: 1 | -1): Nhip => o({nen, gio, y: 1020, s: 1.1, nguoi: {quy: {vai: QUY, x: chieu > 0 ? 260 : 1660, h: chieu}, trac: {vai: 'hm001-trac', x: chieu > 0 ? -90 : 2010, h: chieu, cam: chieu > 0 ? {P: 'choiRom'} : {T: 'choiRom'}}}},
  dungNoi({neo: 'Đạo trưởng Trác nghe', lech, ten, tam: [960, 600], phong: TOAN, giuNguoi: true, nguoi: {quy: {di: {x: chieu > 0 ? 1800 : 120, chay: true}, bieu: 'kinhHai'}, trac: {di: {x: chieu > 0 ? 1430 : 490, chay: true}, bieu: 'gian', [chieu > 0 ? 'tayP' : 'tayT']: [[0, 100], [0.25, 140], [0.5, 100], [0.75, 140]]}}}));
const QUAN = (nguoi: DanCanh['nguoi']): DanCanh => ({nen: 'hm001-san-quan', gio: 'ngay', y: 1010, s: 1.15, nguoi});
// @@canh 8
const NHIP8: Nhip[] = [
  o(hopDem({quy: {...quyGhe, cam: {P: chaiBia}}}), dungNoi({neo: 'Từ đó đêm nào tôi', ten: 'ghế xô pha cạnh nhà vệ sinh', cuMay: {di: [[0, 1.5, 640, 560], [0.3, 1.5, 640, 560], [2.4, 1, 960, 540]], nhac: 0.012}, tam: [860, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'met', tayP: 40, liec: [[0, -1], [1, 1], [2, -1], [2.8, 0]]}}, them: [lop(() => <NotNhac x={1330} y={400} />)]})),
  o(hopDem({quy: {...quyGhe, cam: {P: chaiBia}}}), dungNoi({neo: 'Từ đó đêm nào tôi', lech: 2.9, ten: 'ôm một chai bia tới lúc gà gáy', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0.4, nhinY: 0.5, bieu: [[0, 'met'], [1.4, 'nham'], [1.9, 'kinhHai'], [2.2, 'met']], tayP: 46, cui: [[0, 0], [1.3, 0.35], [1.75, 0.45], [1.9, 0]], giat: [1.9]}}, them: [chuTo('Ò Ó O…', 1.85, 2.9, 1420, 220, 84, 6, '#ffe27a')]})),
  o(vang({quy: {vai: QUY, x: 1010, h: -1}}), dungNoi({neo: 'Ngồi lâu tới mức cái', ten: 'ghế lõm đúng hình mông', tam: [860, 700], phong: TRUNG, nguoi: {quy: {nhin: -1, nhinY: 0.7, bieu: 'nghiNgo'}}, giua: <VetLom />})),
  o(vang({quy: {vai: QUY, x: 620, h: 1}}), hoiUc({neo: 'Ngồi lâu tới mức cái', lech: 2.0, ten: 'pho tượng vàng khỏi lấy số đo', kieu: 'bong', quanh: 'quy', dx: 560, dy: -200, r: 210, noi: <TuongVang />, tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 1, nhinY: -0.4, bieu: 'vui', tayP: [[0, 8], [0.5, 60]]}}})),
  o(vang({a: {vai: 'hm001-tiep-vien-1', x: 420, h: 1}, quy: {...quyGhe, x: 820}, b: {vai: 'hm001-tiep-vien-2', x: 1240, h: -1}}), dungNoi({neo: 'Nhân viên trong quán gọi', ten: 'chào Lâm tổng', tam: [830, 620], phong: [1.15, 1.15], nguoi: {quy: {nhin: 0, bieu: [[0, 'met'], [1.4, 'cuoiGuong']], tayP: [[0, 8], [1.3, 8], [1.6, 90], [2.6, 90]]}, a: {cui: [[0, 0], [0.5, 1], [1.2, 1], [1.6, 0]], bieu: 'vui'}, b: {cui: [[0, 0], [0.7, 1], [1.4, 1], [1.8, 0]], bieu: 'vui'}}, them: [thoai('Chào Lâm tổng!', 0.6, 3.2, 830, 190, {co: 68})]})),
  o(QUAN({quy: {vai: QUY, x: 1270, h: 1}}), dungNoi({neo: 'Ban ngày tôi sang Bích', ten: 'thò tay vào hòm công đức', tam: [1330, 660], phong: TRUNG, nguoi: {quy: {nhin: 1, nhinY: 0.5, bieu: 'nheNhom', tayP: [[0, 40], [0.5, 104], [1.0, 88], [1.4, 104], [1.8, 88], [2.3, 104]], liec: [[0, 1], [0.9, 1], [1.1, -1], [1.6, -1], [1.8, 1]]}}})),
  o(QUAN({quy: {vai: QUY, x: 720, h: 1}, trac: {vai: 'hm001-trac', x: 1200, h: -1, cam: {T: 'choiRom'}}}), dungNoi({neo: 'Tôi giải thích với đạo', ten: 'tính ra quán còn nợ tôi', tam: ['quy', 'trac'], phong: TRUNG, nguoi: {quy: {nhin: 1, noi: ['Tôi giải thích với đạo'], bieu: 'vui', tayP: [[0, 20], [0.6, 74], [1.4, 30], [2.2, 74], [3, 30], [3.8, 84]], tayT: [[0, 8], [1.4, 50], [2.4, 8]]}, trac: {bieu: [[0, 'thuong'], [2.2, 'nghiNgo'], [3.9, 'gian']], tayT: 40, run: [[4.0, 5.4]]}}})),
  duoi('ngay', 'hm001-san-quan', 0, 'cầm chổi tiễn: ra khỏi quán', 1),
  duoi('ngay', 'pho-tran', 0.95, 'cầm chổi tiễn: phố thứ hai', -1),
  duoi('chieu', 'pho-tran', 1.9, 'cầm chổi tiễn: phố thứ ba, đã chiều', 1),
];
export const Canh8: React.FC = () => <CanhNhip dan={hopDem({})} nhip={NHIP8} />;

// ======================================================================== cảnh 9
const VAN_PHONG = (nguoi: DanCanh['nguoi'], them?: DanCanh['vat']): DanCanh => ({nen: 'van-phong', gio: 'ngay', y: 1010, s: 1.2, nguoi, vat: {ban: {C: BanGiay, x: 1200, y: 1080, truoc: true}, ...them}});
const TV: Nguoi = {vai: TIEU, x: 1260, h: -1}, QV: Nguoi = {vai: QUY, x: 560, h: 1};
const BanChua: DanCanh = VAN_PHONG({quy: QV, tieu: TV});
const DUI_BAN: VatLon = {C: () => <g transform="rotate(90)"><DuiCuiTem /></g>, x: 900, y: 826, truoc: true};
const BenBan: DanCanh = VAN_PHONG({quy: QV, tieu: TV}, {dui: DUI_BAN});
const HANG: [string, number][] = [['dv-dao-si', 0], ['dv-dao-si', 0], ['dv-dao-si', 0], ['dv-thay-cung', 1], ['dv-thay-cung', 1], ['dv-thay-cung', 1], ['dv-thay-cung', 1], ['dv-thay-cung', 1], ['hm001-linh-muc', 2], ['hm001-phap-su', 3], ['hm001-phap-su', 3], ['dv-co-gai-tre-2', 4]];
const HangThay: React.FC<{moc: number[]; bien?: number; con?: number}> = ({moc, bien, con}) => {
  const f = useCurrentFrame();
  return <>{HANG.map(([v, n], i) => {
    const hang = i < 6 ? 0 : 1, x = 260 + (i % 6) * 280 + hang * 0, y = hang ? 1020 : 640, tu = moc[n] + (i % 3) * 3;
    if (f < tu || (bien !== undefined && i !== con && f > bien + ((i * 5) % 12) * 2)) return null;
    return <Di key={i} duong={[[tu, x, y + 60], [tu + 8, x, y]]} vai={v} seed={`t${i}`} s={0.74} quay={0} bieu={[[0, bien !== undefined ? 'kinhHai' : 'dutKhoat']]} />;
  })}</>;
};
const NenTrang = <AbsoluteFill style={{background: 'linear-gradient(#e8dcc0, #cdbb94)'}} />;
const DEM12 = (chu: string): Them => lop(({at}) => <>{(chu.split('|')).map((c, i) => <Nay key={i} tu={at(0.95 + i * 0.95)} den={at(0.95 + (i + 1) * 0.95)} x={960} y={110}><ChuT x={0} y={20} s={72} f="#c22a22" vien="#fffdf4">{c}</ChuT></Nay>)}</>, 'man');
// @@canh 9
const NHIP9: Nhip[] = [
  o({nen: 'van-phong', gio: 'ngay', y: 1010, s: 1.2, sau: NenTrang, nguoi: {a: {vai: 'dv-thay-cung', x: 720, h: 1}, b: {vai: 'dv-dao-si', x: 1200, h: -1}}}, dungNoi({neo: 'Vậy mà người trong giới', ten: 'hai thầy rỉ tai nhau', tam: ['a', 'b'], phong: TRUNG, nguoi: {a: {noi: ['Vậy mà người trong giới'], bieu: 'kinhHai', tayP: [[0, 20], [0.5, 90], [1.2, 40], [1.9, 90]]}, b: {bieu: [[0, 'nghiNgo'], [1.7, 'kinhHai']], giat: [1.7]}}})),
  o({nen: 'hm001-hop-dem', gio: 'ngay', y: 1080, s: 1, sau: <TiaNang />, nguoi: {}}, dungNoi({neo: 'Lời đồn tới tai ông', ten: 'lời đồn: cao hai mét, vật ngã cương thi', cuMay: {lac: [[2.2, 2.95, 18]]}, tam: [960, 600], phong: TOAN, giua: <>
    <NguoiPhang x={760} y={1080} s={2.05} vai={QUY} seed="quyto" quay={0.4} bieu={[[0, 'dutKhoat']]} tayP={[[0, 40], [56, 40], [66, 96]]} tayT={70} />
    <Di duong={[[0, 1330, 1040], [66, 1330, 1040], [86, 1600, 700], [104, 1820, 1240]]} xoay={[[0, 0], [66, 0], [104, 200]]} quanh={-200} vai="hm001-cuong-thi" seed="ct" s={1.1} ma={0.3} bieu={[[0, 'gian'], [66, 'kinhHai']]} tayT={90} tayP={90} /></>,
    them: [lop(() => <Svg><path d="M 330 70 V 1060 M 300 70 H 360 M 300 1060 H 360" stroke="#1b1414" strokeWidth={10} /><ChuT x={190} y={590} s={84} f="#c22a22" vien="#fffdf4">2 mét</ChuT></Svg>, 'man'), chuTo('BỐP!', 2.2, 3.1, 1330, 420, 170, 8)]})),
  o(VAN_PHONG({quy: {vai: QUY, x: -120, h: 1, an: true}, tieu: TV}), dungNoi({neo: 'Thế nên sáng hôm ấy', ten: 'Quý bước vào văn phòng', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 560, tu: 0.1, den: 1.7, vao: true}, bieu: 'thuong'}, tieu: {nhin: -1}}})),
  o(VAN_PHONG({quy: QV, tieu: TV}), canMat({neo: 'Thế nên sáng hôm ấy', lech: 2.3, ten: 'ông Tiêu nhìn ra sau lưng Quý', ai: 'tieu', phong: CAN, nguoi: {tieu: {nhin: -1, bieu: 'nghiNgo', liec: [[0, -1], [0.7, -1], [0.9, 0.6], [1.5, 0.6], [1.7, -1]], nhinY: [[0, 0], [0.7, -0.8], [1.6, -0.8], [1.9, 0]]}}})),
  o(VAN_PHONG({quy: QV, tieu: TV}), dungNoi({neo: 'Thế nên sáng hôm ấy', lech: 4.0, ten: 'Quý cũng ngoái lại tìm', tam: ['quy', 'tieu'], phong: [1.25, 1.25], nguoi: {quy: {nhin: -1, bieu: 'nghiNgo'}, tieu: {nhin: -1, nhinY: -0.6}}})),
  o(VAN_PHONG({quy: QV, tieu: TV}), dungNoi({neo: 'Ông mặc vest đen', ten: 'vest đen, kính gọng vàng', tam: ['tieu'], phong: TRUNG, an: ['quy'], nguoi: {tieu: {nhin: -0.6, bieu: 'thuong', tayMat: {P: [[0, 0], [0.8, 0], [1.1, 0.9], [1.6, 0.9], [1.9, 0]]}}}})),
  o({nen: 'biet-thu', gio: 'chieu', y: 1010, s: 1.1, nguoi: {khang: {vai: KHANG, x: 1500, h: -1}}}, dungNoi({neo: 'Ông nói một tháng nay', ten: 'Khang mộng du qua phòng khách', tam: [960, 600], phong: TOAN, nguoi: {khang: {di: {x: 760}, bieu: 'nham', tayT: 84, tayP: 84}}, them: [phuToi([[0, 0.4]], '#141a3a'), thoai('khò… khò…', 0.3, 2.3, 560, 330)]})),
  o({nen: 'van-phong', gio: 'ngay', y: 1010, s: 1, sau: NenTrang, nguoi: {}}, dungNoi({neo: 'Trước tôi, ông đã mời', ten: 'mười hai người đi trước', tam: [960, 600], phong: TOAN, giua: <HangThay moc={[28, 56, 88, 110, 136]} />, them: [DEM12('3 đạo sĩ|5 thầy cúng|1 linh mục|2 pháp sư|1 cô bói bài qua mạng')]})),
  o(BanChua, dungNoi({neo: 'Thế họ đâu cả rồi', ten: 'Quý hỏi họ đâu cả rồi', tam: ['quy'], phong: TRUNG, an: ['tieu'], nguoi: {quy: {nhin: 1, noi: [['Thế họ đâu cả rồi', 0, -0.4]], bieu: 'nghiNgo'}}})),
  o({nen: 'van-phong', gio: 'ngay', y: 1010, s: 1, sau: NenTrang, nguoi: {}}, dungNoi({neo: 'Người trụ lâu nhất', ten: 'lần lượt biến mất, còn mỗi cô bói bài', tam: [960, 600], phong: TOAN, giua: <HangThay moc={[-20, -20, -20, -20, -20]} bien={6} con={11} />, them: [chuTo('HAI ĐÊM', 0.7, 1.7, 960, 120, 100)]})),
  o({nen: 'van-phong', gio: 'ngay', y: 1010, s: 1.2, sau: NenTrang, nguoi: {co: {vai: 'dv-co-gai-tre-2', x: 960, h: 0, cam: {P: 'dienThoai'}}}}, dungNoi({neo: 'Riêng cô bói bài', ten: 'cô bói bài chặn số', tam: ['co'], phong: TRUNG, nguoi: {co: {nhin: 0.4, nhinY: 0.4, bieu: 'gian', tayP: [[0, 60], [0.5, 84], [0.7, 70], [0.9, 84]]}}, them: [chuTo('ĐÃ CHẶN', 0.6, 1.9, 1360, 300, 110, 10, '#ff8a7a')]})),
  o({...BenBan, vat: {...BanChua.vat, giay: {C: () => <path d="M -90 0 L -70 -26 H 90 L 74 0 Z" fill="#fbf8ee" stroke="#1b1414" strokeWidth={5} />, x: 1120, y: 846, truoc: true}}}, dungNoi({neo: 'Rồi ông đẩy sang cho', ten: 'đẩy tờ giấy sang', tam: ['quy', 'tieu'], phong: [1.25, 1.25], nguoi: {giay: {di: {x: 850, tu: 0.3, den: 1.2}}, tieu: {tayT: [[0, 20], [0.3, 30], [1.2, 64]]}, quy: {nhinY: 0.6}}})),
  o(BenBan, canVat({neo: 'Đó là bài thi', ten: 'bài thi tuyển', phong: TOAN, vat: [node(<BaiThi dong={[[24, 'Câu 1. Pháp khí sở trường:', 'Dùi cui điện'], [400, 'Câu 10. Ca thành công nhất:', '']]} />)]})),
  o(BanChua, dungNoi({neo: 'Câu đầu hỏi pháp khí', lech: 1.5, ten: 'đặt dùi cui lên bàn', tam: ['quy', 'tieu'], phong: [1.25, 1.25], nguoi: {quy: {cam: {P: dui}, tayP: [[0, 20], [0.5, 120], [1.3, 66]], bieu: 'dutKhoat'}, tieu: {bieu: [[0, 'thuong'], [1.2, 'nghiNgo']], nhinY: 0.4}}, them: [chuTo('CỘP', 1.3, 1.95, 900, 470, 80, -6)]})),
  o(BenBan, dungNoi({neo: 'Ông Tiêu nhìn cái tem', ten: 'ông Tiêu nhìn cái tem rất lâu', tam: ['quy', 'tieu'], phong: [1.25, 1.25], nguoi: {tieu: {nhin: -1, nhinY: 0.8, bieu: 'nghiNgo', cui: [[0, 0], [0.7, 0.5]]}, quy: {bieu: 'vui', nhin: 1}}})),
  o(BenBan, canMat({neo: 'Cái này, ông hỏi', ten: 'đã được làm phép chưa', ai: 'tieu', phong: CAN, nguoi: {tieu: {nhin: -0.8, bieu: 'nghiNgo', noi: ['Cái này, ông hỏi']}}})),
  o(BenBan, canMat({neo: 'Chưa ạ, tôi đáp', ten: 'chưa, nhưng sạc đầy rồi', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.8, bieu: 'vui', noi: ['Chưa ạ, tôi đáp'], cui: [[0, 0], [0.9, 0], [1.1, 0.35], [1.4, 0]]}}})),
  o(BenBan, canVat({neo: 'Câu cuối bảo kể ca', ten: 'ca thành công nhất: chính tôi, ba năm', phong: TOAN, vat: [node(<BaiThi dong={[[-60, 'Câu 1. Pháp khí sở trường:', 'Dùi cui điện'], [92, 'Câu 10. Ca thành công nhất:', 'Chính tôi. Ba năm.']]} />)]})),
  o(BenBan, canMat({neo: 'Ông Tiêu đọc tới đó', ten: 'ngẩng lên nhìn thẳng mặt Quý', cuMay: {di: [[1.4, 1, 960, 540], [2.7, 1.3, 960, 500]]}, ai: 'tieu', phong: CAN, nguoi: {tieu: {nhin: -0.5, nhinY: [[0, 0.9], [1.0, 0.9], [1.4, 0]], cui: [[0, 0.5], [1.0, 0.5], [1.4, 0]], bieu: [[0, 'thuong'], [1.4, 'dutKhoat']]}}})),
  o(BenBan, dungNoi({neo: 'Ba năm, ông nhắc lại', ten: 'như nhẩm một con số trên sổ nợ', tam: ['quy', 'tieu'], phong: [1.25, 1.25], nguoi: {tieu: {noi: [['Ba năm, ông nhắc lại', 0, -2.6]], bieu: 'dutKhoat', tayP: [[0, 8], [1.3, 40], [1.5, 30], [1.8, 40], [2.0, 30], [2.3, 40]]}, quy: {bieu: [[0, 'vui'], [1.8, 'nghiNgo']]}}})),
];
export const Canh9: React.FC = () => <CanhNhip dan={BenBan} nhip={NHIP9} />;

// ======================================================================== cảnh 10
const KHONG_KINH = {...BenBan, nguoi: {quy: QV, tieu: {...TV, vai: 'hm001-ong-tieu-khong-kinh'}}};
const kinh = <g fill="none" stroke="#1b1414" strokeWidth={8}><circle cx={-22} cy={-8} r={18} /><circle cx={22} cy={-8} r={18} /><g stroke="#e3b43c" strokeWidth={4}><circle cx={-22} cy={-8} r={18} /><circle cx={22} cy={-8} r={18} /></g></g>;
// @@canh 10
const NHIP10: Nhip[] = [
  o(BenBan, canVat({neo: 'Cuối tờ giấy có ô điền', ten: 'ô ngày sinh và chỗ ký tên', phong: TOAN, vat: [node(<OKyTen ky={[1e6, 2e6]} sinh={false} />)]})),
  o(BenBan, dungNoi({neo: 'Nhà giàu hay xem bát', ten: 'Quý cắm cúi điền', tam: ['quy'], phong: TRUNG, an: ['tieu'], nguoi: {quy: {nhin: 0.7, nhinY: 0.8, cui: 0.35, bieu: 'thuong', cam: {P: 'butBi'}, tayP: [[0, 50], [0.3, 62], [0.6, 50], [0.9, 62], [1.2, 50], [1.5, 62], [1.8, 50]]}}})),
  o(BenBan, canVat({neo: 'Nhà giàu hay xem bát', lech: 1.95, ten: 'chữ ký ngoằn ngoèo như con giun', phong: TOAN, vat: [node(<OKyTen ky={[14, 62]} />)]})),
  o({nen: 'pho-tran', gio: 'chieu', y: 1010, s: 1.2, nguoi: {quy: {vai: GH, x: 720, h: 1}, ba: {vai: 'dv-ba-cu', x: 1180, h: -1, cam: {T: 'donDatHang'}}}}, dungNoi({neo: 'Hồi đi giao hàng, từng', ten: 'bà cụ hỏi có cần gọi cấp cứu', tam: ['quy', 'ba'], phong: TRUNG, nguoi: {ba: {tayT: 64, nhinY: [[0, 0.6], [1.7, 0.6], [2.0, 0]], bieu: [[0, 'nghiNgo'], [2.0, 'lo']], noi: [['Hồi đi giao hàng, từng', 1.9, 0]]}, quy: {bieu: [[0, 'vui'], [2.6, 'nghiNgo']]}}, them: [NAU, thoai('Cần bà gọi|cấp cứu không con?', 2.0, 4.0, 1210, 190, {duoi: 0})]})),
  o(BenBan, dungNoi({neo: 'Bài làm thì ông Tiêu', ten: 'lướt qua bài làm', tam: ['tieu'], phong: TRUNG, an: ['quy'], nguoi: {tieu: {nhin: 0, nhinY: 0.7, bieu: 'thuong', cam: {T: 'donDatHang'}, tayT: 66, liec: [[0, -1], [0.4, 1], [0.6, -1], [1.0, 1], [1.2, -1]]}}})),
  o(KHONG_KINH, dungNoi({neo: 'Bài làm thì ông Tiêu', lech: 1.9, ten: 'tháo kính ra lau', tam: ['tieu'], phong: TRUNG, an: ['quy'], nguoi: {tieu: {nhin: 0, nhinY: 0.8, bieu: 'nghiNgo', cam: {P: kinh, T: 'khanTayTheu'}, tayP: [[0, 30], [0.3, 38], [0.6, 30], [0.9, 38], [1.2, 30], [1.5, 38]], tayT: 30}}})),
  o(BenBan, canMat({neo: 'Bài làm thì ông Tiêu', lech: 3.6, ten: 'đeo vào, xem lại lần nữa', ai: 'tieu', phong: CAN, nguoi: {tieu: {nhin: 0, nhinY: 0.8, bieu: [[0, 'nghiNgo'], [0.8, 'lo']], cui: 0.3}}})),
  o(BenBan, canVat({neo: 'Xem xong, ông gấp', ten: 'cất vào phong bì đỏ, vuốt mép', phong: TOAN, vat: [node(<PhongBiTo vao={[6, 50]} vuot={[70, 116]} />)]})),
  o(BenBan, dungNoi({neo: 'Mười vạn một tháng', ten: 'miễn là con tôi còn sống', tam: ['quy', 'tieu'], phong: [1.25, 1.25], nguoi: {tieu: {noi: ['Mười vạn một tháng'], bieu: 'dutKhoat'}, quy: {bieu: [[0, 'thuong'], [0.6, 'rungRung']]}}, them: [chuTo('100.000', 0.2, 2.6, 640, 200, 110, -4, '#ffe27a')]})),
  o(BenBan, canMat({neo: 'Tôi chỉ có một điều', ten: 'một điều kiện', ai: 'tieu', phong: CAN, nguoi: {tieu: {nhin: -0.7, bieu: 'dutKhoat', noi: ['Tôi chỉ có một điều']}}})),
  o(BenBan, canMat({neo: 'Cậu không được hỏi', ten: 'không được hỏi nó chọc phải thứ gì', ai: 'tieu', phong: [2.4, 2.4], nguoi: {tieu: {nhin: 0, bieu: 'gian', noi: ['Cậu không được hỏi']}}, them: [phuToi([[0, 0], [1.2, 0.3]])]})),
  o(BenBan, canMat({neo: 'Mười vạn tệ thì tôi hỏi', ten: 'tôi hỏi làm gì', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.4, bieu: 'cuoiToe', noi: ['Mười vạn tệ thì tôi hỏi']}}})),
  o({nen: 'van-phong', gio: 'ngay', y: 1010, s: 1.2, nguoi: {quy: {vai: QUY, x: 790, h: 1}, tieu: {vai: TIEU, x: 1130, h: -1}}}, dungNoi({neo: 'Tôi bắt tay ông', ten: 'bắt tay', tam: ['quy', 'tieu'], phong: TRUNG, nguoi: {quy: {bieu: 'cuoiTuoi', toi: {P: {giua: ['quy', 'tieu']}}, cui: [[0, 0], [0.3, 0.4], [0.6, 0], [0.9, 0.4], [1.2, 0]]}, tieu: {bieu: 'thuong', toi: {T: {giua: ['quy', 'tieu']}}}}})),
];
export const Canh10: React.FC = () => <CanhNhip dan={BenBan} nhip={NHIP10} />;

// ======================================================================== cảnh 11
export const AT = 'hm001-quy-ao-thun';
// áo khoác Quý quấn bụng Khang: vòng không kín, hở một khoảng ở giữa
export const AoQuan: React.FC<{x: number; y: number; s?: number; ho?: number; dy?: number}> = ({x, y, s = 1.08, ho = 34, dy = 0}) => (
  <Dat x={x} y={y + dy} s={s}><g stroke="#1b1414" strokeWidth={5} strokeLinejoin="round">
    <path d={`M -116 -132 Q -70 -112 ${-ho} -108 L ${-ho - 8} -38 Q -80 -42 -122 -62 Z`} fill="#262833" /><path d={`M 116 -132 Q 70 -112 ${ho} -108 L ${ho + 8} -38 Q 80 -42 122 -62 Z`} fill="#262833" />
    <path d={`M -114 -122 Q -70 -104 ${-ho} -100 M 114 -122 Q 70 -104 ${ho} -100`} stroke="#f4c531" strokeWidth={9} fill="none" />
    {[-1, 1].map((b) => <circle key={b} cx={b * (ho + 6)} cy={-92} r={17} fill="#fbe0c8" />)}
  </g></Dat>
);
const nuocQuan = <Svg><ellipse cx={1010} cy={1030} rx={150} ry={14} fill="#9fc3cf" opacity={0.7} stroke="#1b1414" strokeWidth={4} /></Svg>;
const BINH_ST: VatLon = {C: () => <BinhCuuHoa mac="ao" />, x: 1500, y: 1000};
const KhangAo: React.FC<{duong: [number, number, number][]; quay?: number}> = ({duong, quay = -0.5}) => {
  const f = useCurrentFrame(), x = theoMoc(f, duong.map(([t, a]) => [t, a]), (k) => k), y = theoMoc(f, duong.map(([t, , b]) => [t, b]), (k) => k);
  return <><Di duong={duong} vai={DUNG} seed="khang" s={0.98} quay={quay} bieu={[[0, 'met']]} deu anTay={{T: 0, P: 0}} /><AoQuan x={x} y={y} s={0.98} /></>;
};
const xuong = (f0: number, f1: number, a: number, b: number): [number, number, number][] => [[f0, ...B(a)], [f1, ...B(b)]];

const AO4 = <AoQuan x={B(4)[0]} y={B(4)[1]} s={1} />;
// @@canh 11
const NHIP11: Nhip[] = [
  o(sanThuong({quy: {vai: QUY, x: 700, h: 1, tu: 'bet'}, khang: {vai: DUNG, x: 1010, h: -1}}, {binh: BINH_ST}), dungNoi({neo: 'Tới nửa đêm thì tôi', ten: 'ngồi bệt vắt ống quần cho cậu ấm', tam: [900, 700], phong: [1.25, 1.25], giua: <>{nuocQuan}<GiotNuoc x={930} y={968} /></>, nguoi: {quy: {nhin: 1, nhinY: 0.4, bieu: 'met', tayP: [[0, 72], [0.4, 60], [0.8, 76], [1.2, 60], [1.6, 76], [2, 60], [2.4, 76], [2.8, 60]]}, khang: {nhin: 0, bieu: 'soLang', liec: [[0, 1], [1.5, -1], [2.5, 1]]}}})),
  o(sanThuong({quy: {vai: QUY, x: 760, h: 0, tu: 'bet'}}), canMat({neo: 'Bị điện giật thì người', ten: 'ai cũng vậy thôi', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, bieu: [[0, 'thuong'], [1.6, 'cuoiGuong']], noi: ['Bị điện giật thì người'], liec: [[0, 0], [1.6, 0], [1.9, 1]]}}})),
  o(sanThuong({quy: {vai: QUY, x: 720, h: 1}, khang: {vai: DUNG, x: 1120, h: -1}}, {binh: BINH_ST}), dungNoi({neo: 'Nhưng Khang nhất định', ten: 'Khang lắc đầu không chịu xuống', tam: ['quy', 'khang'], phong: TRUNG, nguoi: {khang: {bieu: 'soLang', liec: [[0, -1], [0.3, 1], [0.6, -1], [0.9, 1], [1.2, -1]], tayT: -30, tayP: -30, run: [[0, 1.2]]}, quy: {bieu: 'met', tayP: [[0, 8], [0.5, 70], [1.6, 70]]}}})),
  o(hopDem({}), dungNoi({neo: 'Nhưng Khang nhất định', lech: 1.9, ten: 'dưới kia là cả một hộp đêm', cuMay: {nhac: 0.02}, tam: [960, 600], phong: TOAN, giua: <Nhay x={800} y={1010} s={1} vai="hm001-tiep-vien-1" seed="tv" pha={3} />, them: [lop(() => <NotNhac x={960} y={400} n={7} />)]})),
  o(sanThuong({quy: {vai: AT, x: 740, h: 1}, khang: {vai: DUNG, x: 1100, h: -1}}, {binh: BINH_ST}), dungNoi({neo: 'Tôi đành cởi áo khoác', ten: 'cởi áo khoác quấn cho cậu', tam: ['quy', 'khang'], phong: TRUNG, nguoi: {quy: {bieu: 'met', tayP: [[0, 40], [0.5, 70], [1.0, 58], [1.5, 72]]}, khang: {nhin: -1, nhinY: 0.6, bieu: 'soLang', anTay: {T: true, P: true}}}, giua: <AoQuan x={1100} y={1010} ho={70} />})),
  o(sanThuong({quy: {vai: AT, x: 700, h: 1}, khang: {vai: DUNG, x: 1100, h: 0}}, {binh: BINH_ST}), dungNoi({neo: 'Chưa được nửa vòng', ten: 'hết áo, tự giữ hai vạt', tam: [1100, 790], phong: [1.75, 1.75], an: ['quy'], nguoi: {khang: {nhin: 0, nhinY: 0.7, bieu: [[0, 'nghiNgo'], [1.2, 'cuoiGuong']], anTay: {T: true, P: true}}}, them: [lop(() => { const f = useCurrentFrame(); return <AoQuan x={1100} y={1010} ho={46 + Math.sin(f / 6) * 14} />; })]})),
  o(sanThuong({quy: {vai: AT, x: 780, h: 1}, khang: {vai: DUNG, x: 1180, h: 1}}, {binh: BINH_ST}), dungNoi({neo: 'Đi ngang cái bình cứu', ten: 'cúi đầu xin lỗi cái bình', tam: [1160, 700], phong: [1.25, 1.25], nguoi: {khang: {nhin: 1, nhinY: 0.4, bieu: 'soLang', noi: [['Đi ngang cái bình cứu', 1.1, 0]], cui: [[0, 0], [0.8, 0], [1.2, 0.8], [2.0, 0.8], [2.4, 0], [2.9, 0.8], [3.6, 0.8]], anTay: {T: true, P: true}}, quy: {nhin: 1, bieu: [[0, 'thuong'], [1.4, 'met']], tayMat: {P: [[0, 0], [2.0, 0], [2.4, 1]]}}}, giua: <AoQuan x={1180} y={1010} />, them: [thoai('Xin lỗi nhé…|tôi chưa kịp hỏi tên.', 1.3, 4.2, 1130, 190)]})),
  o(cauThang({}, [true, true, true], [[0, 0]], false), dungNoi({neo: 'Tôi dìu cậu xuống', ten: 'dìu nhau xuống từng bậc, đèn sáng lại', tam: [960, 600], phong: TOAN, giua: <>
    <KhangAo duong={xuong(0, 190, 7, 4)} /><Di duong={xuong(0, 190, 5, 2)} vai={AT} seed="quy" s={1} quay={-0.6} bieu={[[0, 'thuong']]} noi={[[0, 190]]} tayP={70} deu /></>,
    them: [dem([[0.1, '8'], [0.9, '9'], [1.7, '10'], ['Mười một', '11'], ['Mười hai', '12'], ['Mười ba', '13']], undefined, 330, 220)]})),
  o(cauThang({khang: {vai: DUNG, x: B(4)[0], y: B(4)[1], h: -1}, quy: {vai: AT, x: B(2)[0], y: B(2)[1], h: 1}}, [true, true, true], [[0, 0]], false), dungNoi({neo: 'Khang mệt quá', ten: 'đứng lại thở', tam: ['quy', 'khang'], phong: TRUNG, giua: AO4, nguoi: {khang: {bieu: 'haHoc', nhin: -1, moHoi: true, anTay: {T: true, P: true}}, quy: {nhin: 1, bieu: [[0, 'thuong'], [1.6, 'met']]}}})),
];
export const Canh11: React.FC = () => <CanhNhip dan={sanThuong({})} nhip={NHIP11} />;

// ======================================================================== cảnh 12: bóng sáu tay (dùng lại đúng góc ở chương 10)
const BONG_K: [number, number] = [1080, 830];
export const Tuong: React.FC<{tay?: number[]; di?: [number, number][]; quay?: number}> = ({tay, di, quay = 0}) => {
  const f = useCurrentFrame(), k = di ? theoMoc(f, di) : 1;
  return <Svg o={0.72}><g transform="translate(580 800) scale(1.18)"><Bong gay /></g><g transform={`translate(${900 + (BONG_K[0] - 900) * k} ${800 + (BONG_K[1] + 40 - 800) * k - Math.abs(Math.sin(k * Math.PI * 2)) * 14}) scale(1.22)`}><Bong tay={tay ?? [0 - 30, -30]} quay={quay} /></g></Svg>;
};
const LUNG = (xoay = true): DanCanh => ({nen: 'hm001-tuong-bong', gio: 'ngay', y: 1330, s: 1.35, nguoi: {quy: {vai: AT, x: 560, lung: xoay}, khang: {vai: DUNG, x: 1010, lung: xoay}}});
export const SauLung: React.FC = () => <><NguoiPhang x={520} y={1400} s={1.3} vai={AT} seed="quy" lung /><Svg><path d="M 838 1010 L 830 850 L 878 912 L 900 838 L 932 906 L 964 838 L 988 912 L 1034 856 L 1024 1010 Z" fill="#1d1b24" stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" /></Svg><NguoiPhang x={930} y={1400} s={1.25} vai={DUNG} seed="khang" lung /></>;
const MAT = {...cauThang({quy: {vai: AT, x: B(2)[0], y: B(2)[1], h: -1}, khang: {vai: DUNG, x: B(4)[0], y: B(4)[1], h: -1}}, [true, true, true], [[0, 0]], false)};
export const TB: DanCanh = {...LUNG(), nguoi: {}};
const taySau = (t: Tg[]): Them => lop(({at}) => <Tuong tay={[-30, -30, ...t.map(at)]} quay={-1} />);
// @@canh 12
const NHIP12: Nhip[] = [
  o(TB, dungNoi({neo: 'Ngọn đèn ở sau lưng', ten: 'hai cái bóng đổ dài lên tường', tam: [960, 600], phong: TOAN, giua: <><Tuong di={[[0, 0]]} /><SauLung /></>})),
  o(TB, dungNoi({neo: 'Bóng tôi đứng yên', ten: 'bóng Quý đứng yên', tam: [960, 600], phong: TOAN, giua: <><Tuong di={[[0, 0]]} /><SauLung /></>})),
  o(TB, dungNoi({neo: 'Còn bóng của Khang', ten: 'bóng Khang đi tiếp một bậc', tam: [960, 600], phong: TOAN, giua: <><Tuong di={[[0, 0], [12, 0], [50, 1]]} /><SauLung /></>})),
  o(TB, dungNoi({neo: 'Còn bóng của Khang', lech: 2.4, ten: 'cái bóng quay đầu lại chờ', tam: [960, 600], phong: TOAN, giua: <><Tuong quay={-1} /><SauLung /></>})),
  o(MAT, canMat({neo: 'Một, tôi đếm', ten: 'Quý bắt đầu đếm lại', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: -0.7, bieu: 'hoangSo', noi: [['Một, tôi đếm', 0, -0.4], 'Hai']}}, them: [dem([[0, '1'], ['Hai', '2']])]})),
  o(MAT, dungNoi({neo: 'Đại sư, Khang hỏi, sao', ten: 'sao anh đếm lại từ đầu', tam: ['quy', 'khang'], phong: TRUNG, giua: AO4, nguoi: {khang: {anTay: {T: true, P: true}, nhin: -1, bieu: 'nghiNgo', noi: ['Đại sư, Khang hỏi, sao']}, quy: {nhin: -1, bieu: 'hoangSo', moHoi: true}}})),
  o(MAT, dungNoi({neo: 'Ba.', ten: 'ba, bốn, anh đếm gì thế', tam: ['quy', 'khang'], phong: TRUNG, giua: AO4, nguoi: {khang: {anTay: {T: true, P: true}, nhin: -1, bieu: 'lo', noi: ['Anh đếm gì thế']}, quy: {nhin: -1, bieu: 'hoangSo', moHoi: true, noi: ['Ba.', 'Bốn.']}}, them: [dem([[0, '3'], ['Bốn.', '4']])]})),
  o(MAT, canMat({neo: 'Tôi không trả lời cậu', ten: 'Quý không trả lời, mắt dán vào tường', ai: 'quy', phong: [2.3, 2.3], nguoi: {quy: {nhin: -0.5, bieu: 'kinhHai', moHoi: true}}, them: [dem([[0, '4']])]})),
  o(TB, dungNoi({neo: 'Từ hai bên sườn', ten: 'những cánh tay lần lượt dang ra', cuMay: {di: [[1.2, 1, 960, 540], ['Sáu.', 1.4, 1080, 480]]}, tam: [960, 600], phong: TOAN, giua: <SauLung />, them: [taySau([1.4, 2.4, 'Năm.', 'Sáu.']), lop(() => <SauLung />), dem([[0, '4'], ['Năm.', '5'], ['Sáu.', '6']])]})),
  o(TB, dungNoi({neo: 'Còn đêm đầu tiên', ten: 'mới qua được một phát điện', cuMay: {di: [[0, 1.4, 1080, 480]]}, tam: [960, 600], phong: TOAN, giua: <><Tuong tay={[-30, -30, -30, -30, -30, -30]} quay={-1} /><SauLung /></>, them: [phuToi([[0, 0], [2.2, 0.35]]), demChich(1, 1.3)]})),
];
export const Canh12: React.FC = () => <CanhNhip dan={TB} nhip={NHIP12} mo={[false, true]} />;
void TiaDien; void chupT;
