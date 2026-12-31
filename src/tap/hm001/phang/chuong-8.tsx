// Chương 8 hm001, cảnh 62–69: mười tiếng đếm. Từ cảnh 65 mọi thứ im: khung tĩnh, ít thứ động, đếm bằng hangSo.
// Trước cảnh 67 chưa cho thấy Hắc Mẫu ngoài bức tranh. DAN_GIUONG và AM_GIUONG (do-ch08) dùng lại ở chương 9.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {theoMoc} from '../../../hoat-hinh/dong';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {KhauCtx} from '../../../hoat-hinh/phang/mieng-noi';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {CanhNhip, type DanCanh, type Nguoi, type Nhip, type Tg, type Them} from '../../../hoat-hinh/phang/nhip';
import {CAN, DEM_DIEN, KHANG, NAU, QUY, TIEU, TOAN, TRUNG, cauLuat, dienDem, dui, hangSo, hopDem, node, o, quangTruongDan, sanQuan, trongXe} from './chung';
import {ChuT, Dat, Di, DuiTo, Nay, Svg, chuTo, lop, phuToi, thoai} from './do-ch01';
import {CoiTay, LoaKeo, QuatDo} from './do-hm001';
import {CongNho} from './do-ch05';
import {
  AM_GIUONG, CaPho, CoiQuay, CuaDienMo, DAN_GIUONG, DemBuoc, GuongXe, HaiHangNen, KeHoach, KhoiThuoc, LaBay, MiMat, NguongCua, NutKhoa, QuaiVat, RaoChan, TayMau, TrangSo, TranhTran, VoLang, XeDen,
  type MocTranh,
} from './do-ch08';

export {AM_GIUONG, DAN_GIUONG} from './do-ch08';

// ---------------------------------------------------------------- dàn cảnh
const qt = (nguoi: DanCanh['nguoi'] = {}, vat?: DanCanh['vat']) => quangTruongDan(23, 40, 'dem', nguoi, vat, <CongNho mo={[[0, 1]]} nen />);
const xeO = (x: number, cua = 0) => ({C: () => <XeDen cua={cua} />, x, y: 965});
const Q: Nguoi = {vai: QUY, x: 590, h: 1}, T: Nguoi = {vai: TIEU, x: 950, h: 1}, K: Nguoi = {vai: KHANG, x: 1330, h: -1};
const xe = (p: {q?: Partial<Nguoi> | null; t?: Partial<Nguoi> | null; k?: Partial<Nguoi> | null} = {}): DanCanh => trongXe({
  ...(p.q === null ? {} : {quy: {...Q, tu: 'ghe' as const, ...p.q}}), ...(p.t === null ? {} : {tieu: {...T, tu: 'ghe' as const, ...p.t}}), ...(p.k === null ? {} : {khang: {...K, tu: 'ghe' as const, ...p.k}})}, undefined, undefined, 'dem');
// tay áo vest dài của ông Tiêu chắn ngang người Khang, kéo cửa bên phải lại
const TayChan: React.FC<{tu: number}> = ({tu}) => {
  const f = useCurrentFrame(), k = theoMoc(f, [[0, 0], [tu, 0], [tu + 14, 1], [200, 1]]), x = 1010 + 640 * k, y = 840 + 20 * k, d = `M 1006 812 Q ${1006 + 320 * k} ${830 + 90 * k} ${x} ${y}`;
  return k <= 0 ? null : <Svg><path d={d} stroke="#1b1414" strokeWidth={46} fill="none" strokeLinecap="round" /><path d={d} stroke="#34343f" strokeWidth={35} fill="none" strokeLinecap="round" /><circle cx={x} cy={y} r={20} fill="#f0d2b4" stroke="#1b1414" strokeWidth={5} /></Svg>;
};
const CuaXe: React.FC<{dong: number}> = ({dong}) => {
  const f = useCurrentFrame(), k = theoMoc(f, [[0, 1], [dong, 1], [dong + 7, 0], [300, 0]]);
  return <Svg>{k > 0 ? <rect x={1700} y={-60} width={280} height={1200} fill="#31406e" opacity={0.9 * k} /> : null}<g transform={`translate(${1930 - 0} 0) scale(${0.25 + 0.75 * (1 - k)} 1) translate(-230 0)`}><rect x={0} y={470} width={260} height={700} rx={30} fill="#3a3844" stroke="#1b1414" strokeWidth={6} /><rect x={24} y={690} width={90} height={26} rx={10} fill="#a9adb5" stroke="#1b1414" strokeWidth={4} /><rect x={10} y={120} width={250} height={350} rx={16} fill="#202a4a" opacity={0.75} stroke="#1b1414" strokeWidth={6} /></g></Svg>;
};
const DiTruyen: React.FC<{tu: number; den: number}> = ({tu, den}) => { const f = useCurrentFrame(), k = theoMoc(f, [[tu, 0], [den, 1]]); return f < tu ? null : <Dat x={704 + k * 390} y={884 - Math.sin(Math.PI * k) * 14} s={1.1} xoay={84}><>{dui}</></Dat>; };

// ======================================================================== cảnh 62
// @@canh 62
const NHIP62: Nhip[] = [
  o(qt({}, {xe: xeO(-420)}), dungNoi({neo: 'Đêm rằm, còn hai mươi', ten: 'chiếc xe cách âm lướt vào quảng trường', tam: [960, 600], phong: TOAN, nguoi: {xe: {di: {x: 640, tu: 0, den: 2.3}}}})),
  o(qt({}), dungNoi({neo: 'Đêm rằm, còn hai mươi', lech: 2.8, ten: 'đồng hồ chỉ hai mươi phút nữa tới nửa đêm', tam: [520, 260], phong: [2.2, 2.2], them: [chuTo('23:40', 0.5, 2.3, 1320, 520, 210, 0, '#fff0c8')]})),
  o(qt({}, {xe: xeO(640)}), dungNoi({neo: 'Quảng trường không có', ten: 'quảng trường không một bóng người', tam: [960, 600], phong: TOAN, giua: <LaBay dung={999} n={4} />})),
  o(quangTruongDan(17, 30, 'chieu', {vs: {vai: 'hm001-ve-si', x: 560, h: 1}, vs2: {vai: 'hm001-ve-si', x: 1400, h: -1, seed: 'v2'}}, {rao: {C: () => { const f = useCurrentFrame(); return <RaoChan treo={theoMoc(f, [[0, 0], [24, 0], [34, 1.25], [42, 0.9], [50, 1]])} />; }, x: 980, y: 1040, truoc: true}}), dungNoi({neo: 'Người của hắn đã chăng', ten: 'vệ sĩ treo biển sửa đường trên con đường còn nguyên', tam: [980, 680], phong: [1.2, 1.2],
    nguoi: {vs: {tayP: [[0, 30], [0.5, 96], [1.3, 96], [1.7, 8]], bieu: 'dutKhoat'}, vs2: {tayT: [[0, 30], [0.6, 96], [1.3, 96], [1.7, 8]], liec: [[0, -1], [2, -1], [2.2, 1]]}}})),
  o(qt({}), dungNoi({neo: 'Không loa, không quạt', ten: 'chỗ đội nhảy đứng hôm nào giờ chỉ còn nét đứt', tam: [960, 600], phong: TOAN, giua: <Trong />})),
  o(qt({}), dungNoi({neo: 'Trăng tròn vành vạnh', ten: 'từ mặt trăng xuống mặt đá trắng', cuMay: {di: [[0, 2.1, 1500, 262], [0.7, 2.1, 1500, 262], [2.4, 2.1, 1500, 800]]}, tam: [960, 600], phong: TOAN, giua: <Svg><defs><radialGradient id="trg"><stop offset={0} stopColor="#e6eeff" stopOpacity={0.5} /><stop offset={1} stopColor="#e6eeff" stopOpacity={0} /></radialGradient></defs><ellipse cx={1500} cy={930} rx={640} ry={170} fill="url(#trg)" /></Svg>})),
  o(qt({}), dungNoi({neo: 'Cuối quảng trường, cổng', ten: 'cổng quán mở rộng, có ánh nến', tam: [1360, 660], phong: [2.7, 2.7], giua: <CongNho mo={[[0, 1]]} nen />})),
  o(xe(), dungNoi({neo: 'Khang mở cửa xe định', ten: 'Khang mở cửa, bị tay ông Tiêu chắn ngang', cuMay: {lac: [[2.42, 2.9, 10]]}, tam: [960, 600], phong: TOAN,
    nguoi: {khang: {nhin: 1, bieu: [[0, 'dutKhoat'], [2.0, 'lo']], tayP: [[0, 20], [0.4, 88], [2.2, 88], [2.5, 20]]}, tieu: {nhin: 1, anTay: {P: 1.75}, bieu: 'thuong'}, quy: {nhin: 1, bieu: [[0, 'thuong'], [2.4, 'lo']]}}, giua: <><CuaXe dong={70} /><TayChan tu={53} /></>, them: [chuTo('CẠCH', 2.42, 3.4, 1560, 330, 90, -5, '#cfd4de')]})),
  o(xe(), canMat({neo: 'Con ngồi đây', ten: 'con ngồi đây, cho an toàn', ai: 'tieu', phong: CAN, nguoi: {tieu: {nhin: 0.7, bieu: 'nheNhom', noi: ['Con ngồi đây', 'Cho an toàn'], cui: [[0, 0], [0.9, 0], [1.1, 0.18], [1.4, 0]]}}})),
  o(xe(), canMat({neo: 'Khang quay sang nhìn', ten: 'Khang trắng bệch, nhìn sang Quý', ai: 'khang', phong: CAN, nguoi: {khang: {nhin: -1, bieu: [[0, 'lo'], [0.4, 'hoangSo']], liec: [[0, 1], [0.3, -1]]}}})),
  o(xe(), canVat({neo: 'Trong ba câu tôi dặn', ten: 'ba lời dặn, hai lời phải ở ngoài xe', phong: TOAN, vat: [node(<BaCau />)]})),
  o(xe(), dungNoi({neo: 'Tôi không dám nói', ten: 'chuyền cây dùi cui qua trước mặt ông Tiêu', tam: [960, 600], phong: TOAN, giua: <DiTruyen tu={42} den={84} />,
    nguoi: {quy: {nhin: 1, bieu: [[0, 'coNen'], [1.2, 'dutKhoat']], tayP: [[0, 8], [1.05, 8], [1.4, 84], [2.8, 84], [3.1, 20]]}, tieu: {nhin: 0, bieu: [[0, 'thuong'], [1.8, 'nghiNgo']], liec: [[0, 0], [1.4, -1], [2.0, 0], [2.7, 1]]}, khang: {nhin: -1, bieu: 'lo', tayT: [[0, 8], [2.0, 8], [2.5, 70]]}}})),
  o(xe(), canMat({neo: 'Cầm lấy, tôi bảo', ten: 'cầm lấy, làm kỷ niệm', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 1, bieu: 'cuoiGuong', noi: ['Cầm lấy, tôi bảo']}}})),
  o(xe(), canVat({neo: 'Tem còn nguyên', ten: 'cái tem giảm giá còn nguyên', phong: TOAN, vat: [node(<TrongTay />)]})),
  o(xe({q: null, k: {cam: {T: dui}}}), dungNoi({neo: 'Hắn liếc nhìn cái tem', ten: 'ông Tiêu liếc cái tem, phẩy tay', tam: ['tieu', 'khang'], phong: TRUNG, nguoi: {tieu: {nhin: 1, nhinY: [[0, 0.5], [1.3, 0.5], [1.6, 0]], bieu: [[0, 'nghiNgo'], [1.3, 'nheNhom']], tayT: [[0, 8], [2.0, 8], [2.3, 100], [2.55, 60], [2.8, 100], [3.1, 40]], liec: [[0, 1], [1.8, 1], [2.1, 0]]}, khang: {nhin: 0, nhinY: 0.5, bieu: 'lo', tayT: 58}}})),
  o(qt({quy: {vai: QUY, x: 800, h: 1}}, {xe: xeO(560, 1)}), dungNoi({neo: 'Tôi xuống xe', ten: 'Quý xuống xe', tam: [900, 660], phong: [1.2, 1.2], nguoi: {quy: {di: {x: 1080, tu: 0.1, den: 1.2}, bieu: 'lo'}}})),
  o(qt({quy: {vai: QUY, x: 1080, h: -1}}, {xe: {C: () => { const f = useCurrentFrame(); return <XeDen cua={theoMoc(f, [[0, 1], [18, 0]])} />; }, x: 560, y: 965}}), dungNoi({neo: 'Cửa đóng lại sau lưng', ten: 'cửa xe đóng lại, rất êm', tam: [900, 660], phong: [1.2, 1.2], nguoi: {quy: {nhin: -1, bieu: [[0, 'thuong'], [0.7, 'lo']], giat: [0.6]}}})),
  o(qt({}), canVat({neo: 'Cửa đóng lại sau lưng', lech: 1.7, ten: 'môi Khang mấp máy sau lớp kính', phong: TOAN, vat: [node(<SauKinh />)]})),
];
function Trong() {
  const f = useCurrentFrame(), m = (t: number) => theoMoc(f, [[0, 0.75], [t, 0.75], [t + 14, 0], [200, 0]]), net = {fill: 'none', stroke: '#c9d4f4', strokeWidth: 6, strokeDasharray: '18 14', strokeLinecap: 'round' as const};
  return (
    <Svg>
      <g opacity={m(14)}><g transform="translate(500 960)" {...net}><rect x={-96} y={-272} width={192} height={244} rx={18} /><circle cx={0} cy={-190} r={56} /><circle cx={0} cy={-82} r={36} /><path d="M -46 -272 V -336 H 46 V -272" /></g></g>
      <g opacity={m(30)}>{[860, 1040, 1220].map((x) => <path key={x} transform={`translate(${x} 900)`} d="M 0 0 L -100 -70 Q 0 -160 100 -70 Z M 0 0 L -40 -106 M 0 0 L 40 -106" {...net} />)}</g>
      <g opacity={m(50)}>{[880, 960, 1060, 1140, 1240].map((x, i) => <ellipse key={x} transform={`translate(${x} ${1000 + (i % 2) * 20})`} rx={34} ry={14} {...net} />)}</g>
    </Svg>
  );
}
function BaCau() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#20253c, #14172a)'}}>
      {[0, 1, 2].map((i) => <Nay key={i} tu={4 + i * 9} x={420 + i * 540} y={500}><rect x={-210} y={-170} width={420} height={300} rx={56} fill="#fffdf4" stroke="#1b1414" strokeWidth={8} /><path d="M -60 126 L -90 196 L 10 128" fill="#fffdf4" stroke="#1b1414" strokeWidth={8} strokeLinejoin="round" /><ChuT x={0} y={10} s={150} f="#c22a22">{i + 1}</ChuT>{[-60, 0, 60].map((x) => <circle key={x} cx={x} cy={74} r={11} fill="#8a8478" />)}</Nay>)}
      {[1, 2].map((i) => <Nay key={i} tu={38 + (i - 1) * 14} x={420 + i * 540} y={500}><g transform="rotate(-11)"><rect x={-222} y={-58} width={444} height={116} rx={14} fill="#fbe3dc" stroke="#c22a22" strokeWidth={11} /><ChuT x={0} y={24} s={62} f="#c22a22">Ở NGOÀI XE</ChuT></g></Nay>)}
      <Svg o={f > 62 ? 1 : 0}><g transform="translate(960 880)"><XeDen /></g><g transform="translate(910 700)"><rect x={-26} y={-6} width={52} height={42} rx={8} fill="#e3b43c" stroke="#1b1414" strokeWidth={5} /><path d="M -15 -6 V -22 Q 0 -44 15 -22 V -6" fill="none" stroke="#1b1414" strokeWidth={8} /></g></Svg>
    </AbsoluteFill>
  );
}
function TrongTay() {
  const f = useCurrentFrame(), l = Math.sin(f / 9) * 6, tay = (d: string, c: string, x: number, y: number, da: string) => <g><path d={d} stroke="#1b1414" strokeWidth={176} fill="none" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={158} fill="none" strokeLinecap="round" /><circle cx={x} cy={y} r={104} fill={da} stroke="#1b1414" strokeWidth={9} /></g>;
  return <AbsoluteFill style={{background: '#4a3328'}}><Svg><path d="M 620 -20 V 1100 M 1300 -20 V 1100" stroke="#33231b" strokeWidth={10} /></Svg><Svg>{tay(`M -60 1010 Q 300 900 ${800 + l} 880`, '#262833', 800 + l, 880, '#f3d2b2')}</Svg><DuiTo x={960} y={1000} s={5.6} xoay={4} /><Svg>{tay(`M 1990 760 Q 1500 900 ${1120 - l} 900`, '#d8413c', 1120 - l, 900, '#fbe0c8')}</Svg></AbsoluteFill>;
}
function SauKinh() {
  const f = useCurrentFrame(), h = theoMoc(f, [[0, 0], [30, 0], [44, 1], [200, 1]]);
  return (
    <AbsoluteFill style={{background: '#26272f'}}>
      <div style={{position: 'absolute', left: 260, top: 110, width: 1400, height: 760, borderRadius: 90, overflow: 'hidden', background: '#2b2833'}}><div style={{position: 'absolute', left: -260, top: -110, width: 1920, height: 1080}}>
        <Svg><rect x={560} y={420} width={800} height={600} rx={90} fill="#4a3328" stroke="#1b1414" strokeWidth={6} /></Svg>
        <KhauCtx.Provider value={null}><NguoiPhang x={960} y={1330} s={2.5} vai={KHANG} seed="khang" quay={0} nhin={0} bieu={[[0, 'hoangSo'], [2, 'lo']]} noi={[[4, 96]]} anhSang={null} /></KhauCtx.Provider>
        <AbsoluteFill style={{background: '#1c2a52', opacity: 0.42}} /><Svg><path d="M 380 110 L 620 110 L 420 870 H 180 Z M 700 110 H 770 L 570 870 H 500 Z" fill="#dfeaff" opacity={0.13} />
          {h > 0 ? [-1, 1].map((b) => <g key={b} transform={`translate(${960 + b * 400} ${900 - 190 * h})`}><circle r={56} fill="#fbe0c8" stroke="#1b1414" strokeWidth={8} />{[-44, -15, 15, 44].map((x) => <path key={x} d={`M ${x * 0.7} -36 L ${x} -92`} stroke="#1b1414" strokeWidth={36} strokeLinecap="round" />)}{[-44, -15, 15, 44].map((x) => <path key={x} d={`M ${x * 0.7} -30 L ${x} -92`} stroke="#fbe0c8" strokeWidth={22} strokeLinecap="round" />)}<ellipse rx={92} ry={74} fill="#eaf2ff" opacity={0.18} /></g>) : null}</Svg>
      </div></div>
      <Svg><rect x={260} y={110} width={1400} height={760} rx={90} fill="none" stroke="#0f1015" strokeWidth={26} /><rect x={-20} y={960} width={1960} height={30} fill="#15161c" /><rect x={1360} y={990} width={260} height={50} rx={22} fill="#a9adb5" stroke="#1b1414" strokeWidth={7} /></Svg>
    </AbsoluteFill>
  );
}
export const Canh62: React.FC = () => <CanhNhip dan={qt()} nhip={NHIP62} mo={[true, false]} />;

// ======================================================================== cảnh 63
const quanDem = (nguoi: DanCanh['nguoi']): DanCanh => ({...sanQuan(nguoi, undefined, <CuaDienMo />), gio: 'dem', anhSang: {nen: '#c4c6d4', mau: '#bcd8f0', huong: [-0.5, -1], khuat: 0.25}});
// @@canh 63
const NHIP63: Nhip[] = [
  o(qt({}, {xe: xeO(200)}), dungNoi({neo: 'Tôi đi hết quảng trường', ten: 'một mình đi hết quảng trường, đếm bước', tam: [960, 600], phong: TOAN, giua: <Di duong={[[0, 620, 940], [76, 1040, 850]]} deu vai={QUY} seed="quy" s={0.46} quay={0.8} bieu={[[0, 'lo']]} />,
    them: [lop(() => <DemBuoc ds={[[6, 660, 730], [20, 740, 712], [34, 815, 696], [48, 890, 680], [62, 965, 662]]} />)]})),
  o(qt({quy: {vai: QUY, x: 900, h: 1}}), dungNoi({neo: 'Trong túi áo tôi có', ten: 'rút cái còi tay ra khỏi túi áo', tam: ['quy'], phong: TRUNG, giua: undefined, nguoi: {quy: {nhin: 0.5, nhinY: [[0, 0.7], [1.0, 0.7], [1.3, 0]], bieu: [[0, 'dutKhoat'], [1.2, 'vui']], tayP: [[0, 6], [0.5, 22], [0.8, 6], [1.3, 92]], cam: {P: <HienTu tu={26}><g transform="translate(6 -28) scale(.95)"><CoiQuay tu={48} toc={10} /></g></HienTu>}}}})),
  o(qt({}), canVat({neo: 'Trong túi áo tôi có', lech: 2.35, ten: 'quay một vòng là cả phố giật mình', cuMay: {lac: [[0.25, 1.9, 7, true]]}, phong: TOAN, vat: [node(<CaPho />)], them: [chuTo('REEENG!', 0.25, 2.0, 960, 118, 140, -3, '#ffe27a')]})),
  o(quanDem({quy: {vai: QUY, x: 330, h: 1}}), dungNoi({neo: 'Tới trước ngưỡng cửa', ten: 'dừng trước cửa điện, hắng giọng', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 660, tu: 0, den: 1.4}, bieu: [[0, 'lo'], [1.5, 'dutKhoat']], tayMat: {P: [[0, 0], [1.6, 0], [1.8, 0.95], [2.4, 0.95], [2.65, 0]]}, giat: [1.95, 2.25]}}, them: [thoai('e hèm!', 1.9, 2.7, 440, 500, {duoi: 1})]})),
  o(quanDem({quy: {vai: QUY, x: 660, h: 1}}), canMat({neo: 'Tôi tự bước vào đây', ten: 'tự bước vào, ghi nhận cho đủ công', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0.8, bieu: 'dutKhoat', noi: ['Tôi tự bước vào', 'Ghi nhận cho đủ'], liec: [[0, 1], [2.0, 1], [2.2, 0], [2.9, 1]]}}})),
  o(quanDem({}), canVat({neo: 'Không ai đáp', ten: 'nhấc chân qua ngưỡng cửa', phong: TOAN, vat: [node(<NguongCua tu={20} den={50} />)]})),
];
function HienTu({tu, children}: {tu: number; children: React.ReactNode}) { return useCurrentFrame() < tu ? null : <>{children}</>; }
export const Canh63: React.FC = () => <CanhNhip dan={qt()} nhip={NHIP63} />;

// ======================================================================== cảnh 64
const TL = 'hm001-tu-lanh';
const VO: DanCanh['vat'] = {vo: {C: VoLang, x: 560, y: 985, truoc: true}};
const banLai = (k: Partial<Nguoi> = {}, tl: Partial<Nguoi> = {}): DanCanh => ({...trongXe({tl: {vai: TL, x: 560, tu: 'ghe', s: 1, h: 1, ...tl}, khang: {...K, x: 1320, tu: 'ghe', ...k}}, VO, undefined, 'dem')});
// @@canh 64
const NHIP64: Nhip[] = [
  o(xe({q: null, t: null, k: {x: 1320, cam: {T: dui}}}), dungNoi({neo: 'Đoạn sau đây là Khang', ten: 'Khang ngoái nhìn Quý đi xa dần sau kính', tam: [960, 560], phong: [1.12, 1.12], giua: undefined, nguoi: {khang: {nhin: -1, nhinY: -0.4, bieu: 'lo', tayT: 40, liec: [[0, -1], [2.2, -1], [2.5, 0.6], [2.9, -1]]}}, them: [lop(() => <Di duong={[[0, 440, 474], [112, 370, 468]]} deu vai={QUY} seed="quy" s={0.36} lung bieu={[[0, 'thuong']]} />)]})),
  o(qt({tieu: {vai: TIEU, x: 1130, h: 1}}, {xe: xeO(560)}), dungNoi({neo: 'Thấy tôi bước tới', ten: 'ông Tiêu yên tâm xuống xe châm thuốc', tam: [1000, 660], phong: [1.25, 1.25], nguoi: {tieu: {nhin: 1, bieu: [[0, 'thuong'], [1.4, 'nheNhom']], tayMat: {P: [[0, 0], [0.5, 0], [0.8, 0.9], [1.9, 0.9], [2.2, 0.2]]}, nhinY: [[0, 0], [1.9, 0], [2.3, -0.5]]}}, them: [lop(() => <LuaThuoc />)]})),
  o(banLai(), canMat({neo: 'Tủ Lạnh ngồi ở ghế', ten: 'Tủ Lạnh nhìn theo từ ghế lái', ai: 'tl', phong: [1.75, 1.75], nguoi: {tl: {nhin: -0.7, bieu: [[0, 'thuong'], [1.3, 'lo']], liec: [[0, -1], [1.6, -1], [1.9, 0.8]]}}})),
  o(banLai(), dungNoi({neo: 'Rồi gã rút cuốn sổ', ten: 'rút cuốn sổ, đưa ra sau cho Khang', tam: [960, 600], phong: TOAN, nguoi: {tl: {nhin: 1, bieu: 'lo', tayP: [[0, 8], [0.7, 30], [1.4, 30], [2.0, 80], [3.6, 88]], cam: {P: <HienTu tu={18}><g transform="translate(14 -20) scale(.62)"><SoNho /></g></HienTu>}, nhinY: [[0, 0.8], [1.5, 0.8], [1.9, 0]]}, khang: {nhin: -1, bieu: [[0, 'lo'], [2.4, 'nghiNgo']], tayT: [[0, 8], [2.6, 8], [3.1, 76]]}}})),
  o(banLai(), canVat({neo: 'Dưới dòng chữ cũ', ten: 'dưới dòng cũ, một dòng mới hiện ra', phong: TOAN, vat: [node(<TrangSo tu={52} />)]})),
  o(banLai(), canVat({neo: 'Nếu đại sư không vào', ten: 'thì đưa cậu ấm vào', phong: TOAN, vat: [node(<TrangSo tu={-99} to />)]})),
  o(banLai({cam: {T: <g transform="translate(20 -10) scale(.66)"><SoNho /></g>}}), canMat({neo: 'Khang đọc xong', ten: 'Khang đọc đi đọc lại', ai: 'khang', phong: CAN, nguoi: {khang: {nhin: 0, nhinY: 0.8, tayT: 90, bieu: [[0, 'nghiNgo'], [0.8, 'hoangSo']], liec: [[0, -1], [0.45, 1], [0.55, -1], [1.05, 1], [1.15, -1], [1.6, 1]]}}})),
  o(banLai(), canVat({neo: 'Gã đội trưởng to như', ten: 'mắt Tủ Lạnh trong gương, trán lấm tấm mồ hôi', phong: TOAN, vat: [node(<GuongXe />)]})),
  o(banLai({cam: {T: <g transform="translate(20 -10) scale(.66)"><SoNho /></g>}}), dungNoi({neo: 'Tôi sợ ma lắm', ten: 'gã sợ ma lắm, nhưng làm thế thì không được', tam: [820, 640], phong: [1.3, 1.3], nguoi: {tl: {nhin: 1, noi: ['Tôi sợ ma lắm', 'Nhưng làm thế'], bieu: [[0, 'lo'], [1.45, 'dutKhoat']], moHoi: true, cui: [[0, 0.2], [1.4, 0.2], [1.7, 0]]}, khang: {nhin: -1, bieu: [[0, 'hoangSo'], [1.9, 'rungRung']], tayT: 40}}})),
  o(banLai(), canVat({neo: 'Và gã bấm nút', ten: 'bấm nút mở khóa cửa sau', phong: TOAN, vat: [node(<NutKhoa bam={24} />)], them: [chuTo('TÁCH!', 0.85, 1.7, 1500, 230, 130, 6, '#c8f0c4')]})),
];
function SoNho() { return <g><rect x={-70} y={-92} width={140} height={184} rx={10} fill="#2f4a6e" stroke="#1b1414" strokeWidth={7} /><rect x={-50} y={-64} width={96} height={46} rx={6} fill="#f6f1e2" stroke="#1b1414" strokeWidth={5} />{[-66, -33, 0, 33, 66].map((y) => <circle key={y} cx={-66} cy={y} r={7} fill="#c9ccd2" stroke="#1b1414" strokeWidth={3} />)}</g>; }
function LuaThuoc() {
  const f = useCurrentFrame(); // điếu thuốc ở môi, lửa bật, rồi khói
  return <>{f > 14 ? <Svg><path d="M 1160 742 L 1206 750" stroke="#1b1414" strokeWidth={15} strokeLinecap="round" /><path d="M 1160 742 L 1206 750" stroke="#fbf8ee" strokeWidth={8} strokeLinecap="round" /></Svg> : null}{f > 26 && f < 54 ? <Svg><circle cx={1216} cy={742} r={70} fill="#ffb84a" opacity={0.3} /><path d="M 1216 762 Q 1200 742 1216 712 Q 1232 742 1216 762 Z" fill="#ffc45a" stroke="#c2562a" strokeWidth={3} /></Svg> : null}<KhoiThuoc x={1210} y={750} tu={50} /></>;
}
export const Canh64: React.FC = () => <CanhNhip dan={xe({q: null, t: null})} nhip={NHIP64} />;

// ======================================================================== cảnh 65: tắt hết tiếng
const HAI: [number, Tg][] = Array.from({length: 10}, (_, i) => [i + 1, 0]);
const so = (n: number, tu: Tg = 0, p: {mo?: number; y?: number} = {}): Them => hangSo([...HAI.slice(0, n - 1), [n, tu]], {y: 130, co: 0.82, ...p});
const nen = (k: [number, number][] = [[0, 0]]) => <HaiHangNen k={k} />;
const dq = (x: number, them: Partial<Nguoi> = {}, k?: [number, number][]): DanCanh => dienDem({quy: {vai: QUY, x, h: 1, ...them}}, undefined, nen(k));
// @@canh 65
const NHIP65: Nhip[] = [
  o(dq(560), dungNoi({neo: 'Còn tôi thì đã bước', ten: 'Quý bước vào điện, nến còn đứng thẳng', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 860, tu: 0, den: 1.3}, bieu: 'lo'}}, them: [DEM_DIEN]})),
  o(quanDem({}), dungNoi({neo: 'Tiếng gió tắt', ten: 'gió tắt, lá đứng khựng giữa không trung', tam: [960, 600], phong: TOAN, giua: <LaBay dung={16} n={18} />, them: [phuToi([[0, 0], [0.5, 0], [0.9, 0.25]])]})),
  o(dq(800, {}, [[0, 0]]), dungNoi({neo: 'Tiếng giày của tôi', ten: 'đế giày chạm nền gạch mà không kêu', tam: [930, 958], phong: [3.3, 3.3], giuNguoi: true, nguoi: {quy: {di: {x: 990, tu: 0, den: 1.9}}}, them: [DEM_DIEN]})),
  o(dq(960, {h: 0}), dungNoi({neo: 'Hai hàng nến trên điện', ten: 'hai hàng nến cùng ngả ngọn về phía Quý', tam: [960, 600], phong: TOAN, giua: undefined, nguoi: {quy: {nhin: 0, bieu: [[0, 'lo'], [1.9, 'hoangSo']], liec: [[0, 0], [1.7, 0], [2.0, -1], [2.6, -1], [2.9, 1]]}}, them: [DEM_DIEN, lop(() => <HaiHangNen k={[[0, 0], [24, 0], [74, 1]]} />)]})),
  o(dq(960, {h: 0}, [[0, 1]]), dungNoi({neo: 'Tôi rút còi ra quay', ten: 'rút còi ra', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0.4, bieu: 'dutKhoat', tayP: [[0, 10], [0.7, 96]], cam: {P: <g transform="translate(6 -28) scale(.95)"><CoiQuay tu={24} /></g>}}}, them: [DEM_DIEN]})),
  o(dq(960), canVat({neo: 'Tay quay chạy trơn', ten: 'một vòng, hai vòng, ba vòng, không tiếng', phong: TOAN, vat: [node(<CoiTo />)]})),
  o(dq(960, {h: 0}, [[0, 1]]), canMat({neo: 'Không có tiếng nào', ten: 'không có tiếng nào cả', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, bieu: 'hoangSo', liec: [[0, 0.8], [0.6, 0.8], [0.8, 0]]}}, them: [DEM_DIEN]})),
  o(dq(960, {h: 0}, [[0, 1]]), dungNoi({neo: 'Tôi quay tới mỏi tay', ten: 'quay tới mỏi tay', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0.3, bieu: [[0, 'coNen'], [1.0, 'met']], tayP: [[0, 96], [1.0, 80], [1.7, 30]], cam: {P: <g transform="translate(6 -28) scale(.95)"><CoiQuay den={40} toc={11} /></g>}}}, them: [DEM_DIEN]})),
  o(dq(960, {h: 0, tu: 'quy'}, [[0, 1]]), dungNoi({neo: 'Tôi quay tới mỏi tay', lech: 1.75, ten: 'quỳ xuống, đặt cái còi lên sàn thật nhẹ', tam: [1040, 780], phong: TRUNG, nguoi: {quy: {nhin: 0.8, nhinY: 0.8, bieu: 'lo', tayP: [[0, 70], [1.4, 34], [2.0, 34], [2.6, 10]], cui: [[0, 0], [1.4, 0.35], [2.4, 0.35], [2.9, 0]]}}, them: [DEM_DIEN, lop(() => <CoiXuong />)]})),
  o(dq(960, {h: 0}, [[0, 1]]), canMat({neo: 'Một, tôi đếm', ten: 'một: môi cử động mà không ra tiếng', ai: 'quy', phong: [1.7, 1.7], nguoi: {quy: {nhin: 0, bieu: [[0, 'dutKhoat'], [1.4, 'lo']], noi: ['Một, tôi đếm', ['Tôi thấy môi mình', 0, -0.2]]}}, them: [DEM_DIEN, so(1)]})),
  o(dq(960, {h: 0}, [[0, 1]]), dungNoi({neo: 'Tôi không nghe thấy gì', ten: 'hai: nhỏ xíu giữa điện câm lặng', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'lo', liec: [[0, 0], [0.5, -1], [1.1, 1]]}}, them: [DEM_DIEN, so(2, 'Hai')]})),
];
function CoiTo() {
  const f = useCurrentFrame(), v = Math.min(3, Math.floor(f / 32) + 1);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #3a3050, #100e1c)'}}><Dat x={960} y={720} s={5.2}><CoiTay quay={f * 11.2} /></Dat>
      <Svg>{[1, 2, 3].map((i) => <circle key={i} cx={1660} cy={320 + i * 130} r={34} fill={i <= v ? '#ffe27a' : 'none'} stroke="#ffe27a" strokeWidth={7} opacity={i <= v ? 1 : 0.4} />)}</Svg></AbsoluteFill>
  );
}
function CoiXuong() { const f = useCurrentFrame(), k = theoMoc(f, [[0, 0], [42, 1]]); return <Dat x={1076 + 40 * k} y={850 + 110 * k} s={1.05} xoay={k * 62}><CoiTay quay={70} /></Dat>; }
export const Canh65: React.FC = () => <CanhNhip dan={dq(560)} nhip={NHIP65} />;

// ======================================================================== cảnh 66: bức tranh hiện từng nét
const DU: MocTranh = {loang: -999, mat: -999, tay: [-999, 0]};
const tranh = (m: MocTranh, khung?: [number, number, number]) => [node(<TranhTran m={m} khung={khung} />)];
// @@canh 66
const NHIP66: Nhip[] = [
  o(dq(960, {h: 0}, [[0, 1]]), canMat({neo: 'Trên trần điện có thứ', ten: 'Quý ngước nhìn lên trần', ai: 'quy', phong: [1.7, 1.7], nguoi: {quy: {nhin: 0, nhinY: [[0, 0], [0.3, 0], [0.8, -1]], bieu: 'lo'}}, them: [DEM_DIEN, so(2)]})),
  o(dq(960), canVat({neo: 'Trên trần điện có thứ', lech: 1.5, ten: 'vết ẩm loang trên vữa', phong: TOAN, vat: tranh({loang: 0})})),
  o(dq(960, {h: 0}, [[0, 1]]), canMat({neo: 'Mùi sáp ong', ten: 'mùi sáp ong, mùi hương trầm', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, nhinY: -0.8, bieu: 'lo', ngui: [[0.1, 0.8], ['Mùi hương trầm', ['Mùi hương trầm', 0.8]]]}}, them: [DEM_DIEN, {loai: 'mui', tu: 0, x0: 420, y0: 900, x1: 900, y1: 800, mau: '#f0d9a0', day: 48, mo: 0.32, so: 2, giua: 84}, {loai: 'mui', tu: 'Mùi hương trầm', x0: 1500, y0: 900, x1: 1020, y1: 800, mau: '#d0b8e8', day: 44, mo: 0.32, so: 2, giua: 84}]})),
  o(dq(960), canVat({neo: 'Đầu tiên là một gương mặt', ten: 'gương mặt đen cúi xuống, mắt khép hờ', phong: TOAN, vat: tranh({loang: -999, mat: 0}, [960, 480, 1.35]), them: [so(3, 'Ba', {y: 990})]})),
  o(dq(960), canVat({neo: 'Rồi tới những cánh tay', ten: 'hai cánh tay đầu tiên', phong: TOAN, vat: tranh({loang: -999, mat: -999, tay: [0, 34]})})),
  o(dq(960), canVat({neo: 'Chúng xòe ra hai bên', ten: 'sáu cánh tay lần lượt xòe ra', phong: TOAN, vat: tranh({loang: -999, mat: -999, tay: [-41, 17]})})),
  o(dq(960), canVat({neo: 'Chúng xòe ra hai bên', lech: 2.7, ten: 'những ngón tay mềm, nét vẽ rất đẹp', cuMay: {di: [[0, 1, 760, 540], [2.0, 1, 760, 540]]}, phong: TOAN, vat: [node(<Luot tu={[1330, 380]} den={[1540, 700]} s={2.1} />)]})),
  o(dq(960), canVat({neo: 'Bên sườn trái, dưới', ten: 'dưới cánh tay cuối, lớp vữa phồng lên', phong: TOAN, vat: tranh({...DU, mam: 24}, [1180, 800, 1.7])})),
  o(dq(960), canVat({neo: 'Nhỏ thôi, tròn, như', ten: 'tròn như một cái mầm', phong: TOAN, vat: tranh({...DU, mam: -999}, [1168, 906, 4.2])})),
  o(dq(960, {h: 0}, [[0, 1]]), canMat({neo: 'Chỗ ấy để dành cho tôi', ten: 'chỗ ấy để dành cho tôi; bốn', ai: 'quy', phong: [1.7, 1.7], nguoi: {quy: {nhin: 0, nhinY: -0.8, bieu: 'soLang'}}, them: [DEM_DIEN, so(4, 'Bốn')]})),
];
function Luot({tu, den, s}: {tu: [number, number]; den: [number, number]; s: number}) { const f = useCurrentFrame(), k = theoMoc(f, [[0, 0], [8, 0], [54, 1]]); return <TranhTran m={DU} khung={[tu[0] + (den[0] - tu[0]) * k, tu[1] + (den[1] - tu[1]) * k, s]} />; }
export const Canh66: React.FC = () => <CanhNhip dan={dq(960)} nhip={NHIP66} />;

// ======================================================================== cảnh 67: cái giường
const AM = AM_GIUONG();
const dungCanh = (x: number, them: Partial<Nguoi> = {}): DanCanh => DAN_GIUONG({quy: 'khong', nguoi: {quy: {vai: QUY, x, h: -1, ...them}}, sau: nen([[0, 1]])});
const nam = (p: Parameters<typeof DAN_GIUONG>[0] = {}): DanCanh => DAN_GIUONG({sau: nen([[0, 1]]), ...p});
// @@canh 67
const NHIP67: Nhip[] = [
  o(dq(960, {h: 0}, [[0, 1]]), dungNoi({neo: 'Tôi đã chuẩn bị', ten: 'gồng mình, thủ thế chờ thứ ghê rợn', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0, bieu: [[0, 'dutKhoat'], [1.2, 'coNen']], tayT: [[0, 8], [0.8, 74]], tayP: [[0, 8], [0.8, 74]], run: [[1.3, 2.3]], liec: [[0, -1], [0.9, 1], [1.5, 0]]}}, them: [DEM_DIEN]})),
  o(dq(960), canVat({neo: 'Tôi nghĩ nó sẽ gầm', ten: 'gầm, nhe nanh, túm: tranh quái vật trong đầu', phong: TOAN, vat: [node(<BaQuai />)]})),
  o(dq(960, {h: 0}, [[0, 1]]), canMat({neo: 'Nếu nó làm thế', ten: 'nếu thế thì tôi đã chịu được', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, bieu: [[0, 'dutKhoat'], [1.3, 'nghiNgo']], liec: [[0, 0], [1.2, 0], [1.5, -1]]}}, them: [DEM_DIEN]})),
  o(dungCanh(1600), dungNoi({neo: 'Nhưng nó chỉ đưa', ten: 'giữa điện, một cái giường sáng ấm dần lên', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: -1, bieu: 'nghiNgo'}, giuong: {mo: [[0, 0], [0.9, 1]]}, ghe: {mo: [[0, 0], [1.1, 1]]}}, them: [AM_GIUONG([[0, 0], [1.4, 1]])]})),
  o(dungCanh(1600), dungNoi({neo: 'Giường đặt ngay giữa', ten: 'cái giường hồi nhỏ, Quý bước lại gần', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 1440, tu: 0.7, den: 1.9}, bieu: [[0, 'nghiNgo'], [1.9, 'rungRung']]}}, them: [AM]})),
  o(dungCanh(1440, {an: true}), dungNoi({neo: 'Chăn phơi rồi, còn', ten: 'chăn còn thơm mùi nắng', tam: [1010, 860], phong: [2.1, 2.1], them: [AM, lop(() => <NangBui />)]})),
  o(dungCanh(1440, {an: true}), dungNoi({neo: 'Trên cái ghế ở đầu', ten: 'bát mì bò bốc khói ở đầu giường', tam: [540, 800], phong: [2.2, 2.2], them: [AM]})),
  o(dungCanh(1440), canVat({neo: 'Trên cái ghế ở đầu', lech: 2.1, ten: 'có hành, không rau mùi', phong: TOAN, vat: [node(<BatMi />)]})),
  o(dungCanh(1440), canMat({neo: 'Trên cái ghế ở đầu', lech: 4.45, ten: 'người nấu còn nhớ; năm', ai: 'quy', phong: [1.7, 1.7], nguoi: {quy: {nhin: -0.8, nhinY: 0.4, bieu: 'rungRung', ngui: [[0.2, 0.9]]}}, them: [AM, so(5, 'Năm')]})),
  o(dungCanh(1300, {h: 0}), dungNoi({neo: 'Ba năm rồi, một giọng', ten: 'bàn tay mềm từ ngoài khung khẽ vươn tới', tam: ['quy'], phong: TRUNG, nguoi: {quy: {nhin: 0, bieu: [[0, 'rungRung'], [2.4, 'buon']], liec: [[0, 0], [1.6, 0], [2.0, 1], [2.8, 0]]}}, giua: <TayMau x={1420} y={790} vao={[24, 90]} />, them: [AM]})),
  o(dungCanh(1300, {h: 0}), canMat({neo: 'Mệt lắm rồi phải không', ten: 'mệt lắm rồi phải không con; sáu', ai: 'quy', phong: [1.7, 1.7], nguoi: {quy: {nhin: 0, bieu: [[0, 'buon'], [1.4, 'met']], cui: [[0, 0], [2.2, 0.3]]}}, them: [AM, so(6, 'Sáu'), lop(({at}) => <LoiNgu tu={at('Ngủ đi con')} den={at('Sáu')} />, 'man')]})),
];
function BaQuai() {
  return (
    <AbsoluteFill style={{background: '#efe3c8'}}><Svg>{Array.from({length: 12}, (_, i) => <path key={i} d={`M 0 ${60 + i * 92} H 1920`} stroke="#c9d6e0" strokeWidth={4} />)}<path d="M 150 0 V 1080" stroke="#e0a9a0" strokeWidth={5} /></Svg>
      {([[6, 480, 'GẦM!'], [38, 1010, 'NHE NANH'], [58, 1540, 'TÚM!']] as const).map(([t, x, c], i) => <Nay key={c} tu={t} x={x} y={480}><g transform={`rotate(${[-5, 3, -3][i]}) scale(1.7)`}><QuaiVat kieu={i as 0 | 1 | 2} /></g><g transform="translate(0 370)"><ChuT x={0} y={0} s={78} f="#c22a22">{c}</ChuT></g></Nay>)}
    </AbsoluteFill>
  );
}
function NangBui() { const f = useCurrentFrame(); return <Svg>{Array.from({length: 14}, (_, i) => { const t = ((f + i * 13) % 110) / 110; return <circle key={i} cx={760 + ((i * 97) % 520) + Math.sin(f / 20 + i) * 14} cy={880 - t * 190} r={3 + (i % 3)} fill="#ffe9a8" opacity={0.8 * Math.sin(Math.PI * t)} />; })}<path d="M 1240 560 L 1380 560 L 1130 900 H 820 Z" fill="#ffe9a8" opacity={0.16} /></Svg>; }
function BatMi() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#8a5a34'}}><Svg>
      <path d="M 0 180 H 1920 M 0 900 H 1920" stroke="#6b4426" strokeWidth={8} /><ellipse cx={820} cy={590} rx={600} ry={430} fill="#000" opacity={0.2} />
      <ellipse cx={800} cy={550} rx={590} ry={420} fill="#f4f1ea" stroke="#1b1414" strokeWidth={9} /><ellipse cx={800} cy={540} rx={500} ry={340} fill="#c98a3a" stroke="#1b1414" strokeWidth={8} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${400 + i * 12} ${430 + i * 42} q 120 ${-70 + (i % 3) * 30} 240 0 t 240 0 t 240 ${-10 + (i % 2) * 20}`} fill="none" stroke="#f6dc98" strokeWidth={19} strokeLinecap="round" />)}
      {[[560, 420, -12], [980, 400, 14], [1060, 620, -8], [640, 690, 10]].map(([x, y, g]) => <rect key={x} transform={`rotate(${g} ${x} ${y})`} x={x - 92} y={y - 46} width={184} height={92} rx={30} fill="#8a4a32" stroke="#1b1414" strokeWidth={7} />)}
      {Array.from({length: 22}, (_, i) => <circle key={i} cx={460 + random(`hx${i}`) * 680} cy={330 + random(`hy${i}`) * 400} r={17} fill="none" stroke={i % 2 ? '#5fae48' : '#8fcf6a'} strokeWidth={10} />)}
      {[0, 1, 2, 3].map((i) => { const t = ((f + i * 20) % 80) / 80; return <path key={i} d={`M ${560 + i * 160} ${430 - t * 260} q -44 -60 0 -120 q 44 -60 0 -120`} fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.45 * Math.sin(Math.PI * t)} />; })}
    </Svg>
      <Nay tu={12} x={1620} y={330}><path d="M -40 60 Q -60 -30 0 -70 Q 60 -30 40 60" fill="none" stroke="#5fae48" strokeWidth={14} strokeLinecap="round" /><circle cx={0} cy={-20} r={28} fill="#5fae48" stroke="#1b1414" strokeWidth={5} /><circle cx={-32} cy={16} r={22} fill="#5fae48" stroke="#1b1414" strokeWidth={5} /><circle cx={34} cy={16} r={22} fill="#5fae48" stroke="#1b1414" strokeWidth={5} /><path d="M 0 0 V 96" stroke="#3f7a30" strokeWidth={12} strokeLinecap="round" /><ChuT x={0} y={170} s={54} f="#fff" vien="#1b1414">rau mùi</ChuT></Nay>
      <Nay tu={34} x={1620} y={340}><path d="M -110 -90 L 110 90 M 110 -90 L -110 90" stroke="#1b1414" strokeWidth={34} strokeLinecap="round" /><path d="M -110 -90 L 110 90 M 110 -90 L -110 90" stroke="#d0262e" strokeWidth={20} strokeLinecap="round" /></Nay>
    </AbsoluteFill>
  );
}
function LoiNgu({tu, den}: {tu: number; den: number}) { const f = useCurrentFrame(), m = theoMoc(f, [[tu, 0], [tu + 14, 0.95], [den + 6, 0.95], [den + 24, 0]]); return m <= 0 ? null : <Svg o={m}><text x={1480} y={430 - (f - tu) * 0.4} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={84} fill="#ffe9c0" stroke="#3a2030" strokeWidth={10} paintOrder="stroke">Ngủ đi con…</text></Svg>; }
export const Canh67: React.FC = () => <CanhNhip dan={dq(960)} nhip={NHIP67} />;

// ======================================================================== cảnh 68: biết là bẫy mà vẫn nằm xuống
const PHO8 = (nguoi: DanCanh['nguoi']): DanCanh => ({nen: 'pho-tran', gio: 'chieu', y: 1020, s: 1.1, nguoi});
// câu luật mờ dần, trôi xa
const LUAT_MO = (m: [Tg, number][], y = 340, troi = false): Them => {
  const goc = cauLuat([0, 1.35, 2.45], {y, co: 0.92}), C = (goc as Extract<Them, {loai: 'C'}>).C, het = (cauLuat([-1, -1, -1], {y, co: 0.92}) as Extract<Them, {loai: 'C'}>).C;
  return lop((c) => { const f = useCurrentFrame(), H = troi ? het : C, k = troi ? f / 110 : 0; return <div style={{position: 'absolute', inset: 0, opacity: theoMoc(f, m.map(([t, v]) => [c.at(t), v])), transformOrigin: '960px 300px', transform: troi ? `translate(${k * 60}px, ${-k * 90}px) scale(${1 - 0.5 * k})` : undefined, filter: troi ? `blur(${k * 7}px)` : undefined}}><H {...c} /></div>; }, 'man');
};
// @@canh 68
const NHIP68: Nhip[] = [
  o(dungCanh(1300, {h: 0}), canMat({neo: 'Tôi biết đó là bẫy', ten: 'biết rõ là bẫy', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: -0.3, bieu: [[0, 'met'], [0.8, 'dutKhoat'], [1.7, 'met']], liec: [[0, 0], [1.1, 0], [1.5, -1]]}}, them: [AM]})),
  o(PHO8({quy: {vai: 'hm001-quy-giao-hang', x: 300, h: 1}}), dungNoi({neo: 'Tôi đã chạy khỏi giọng', ten: 'ba năm chạy trốn giọng nói ấy', cuMay: {lac: [[0, 1.8, 3, true]]}, tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 1500, chay: true}, bieu: 'kinhHai'}}, them: [NAU]})),
  o(dq(960), canVat({neo: 'Tôi đã chạy khỏi giọng', lech: 1.85, ten: 'đếm mấy nghìn lần từ một tới mười', phong: TOAN, vat: [node(<MuaSo />)]})),
  o({...hopDem({quy: {vai: QUY, x: 760, y: 806, tu: 'ghe', s: 1.05, h: 0}}), sau: undefined}, hoiUc({neo: 'Tôi đã chạy khỏi giọng', lech: 3.9, ten: 'nằm mơ cũng thấy mình đang đếm', kieu: 'bong', quanh: 'quy', dx: 760, dy: -150, r: 210, tuBong: 0, noi: <MoDem />, tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'nham', cui: 0.35}}, them: [NAU]})),
  o(dungCanh(1500), dungNoi({neo: 'Tôi biết hết', ten: 'biết hết, vẫn bước tới bên giường', tam: [960, 600], phong: TOAN, nguoi: {quy: {di: {x: 1380, tu: 0, den: 0.8}, bieu: 'met'}}, them: [AM]})),
  o(nam({quy: 'ngoi'}), dungNoi({neo: 'Tôi vẫn ngồi xuống', ten: 'ngồi xuống mép giường; bảy', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'met', cui: [[0, 0.45], [0.7, 0.1], [1.6, 0.25]], nhinY: 0.4}}, them: [AM, so(7, 'Bảy')]})),
  o(nam({quy: 'ngoi'}), canMat({neo: 'Vì tôi mệt thật', ten: 'vì tôi mệt thật', ai: 'quy', phong: CAN, nguoi: {quy: {nhin: 0, bieu: [[0, 'met'], [0.4, 'buon']], nhinY: 0.6}}, them: [AM]})),
  o(nam({chan: 0}), dungNoi({neo: 'Gối vừa khít với gáy', ten: 'gối vừa khít với gáy', tam: [800, 800], phong: CAN, nguoi: {quy: {nhin: 0, bieu: [[0, 'met'], [0.7, 'nheNhom']]}}, them: [AM]})),
  o(nam({chan: [[0, 0], [8, 0], [58, 1], [70, 0.98]]}), dungNoi({neo: 'Chăn tự kéo lên', ten: 'chăn tự kéo lên ngang ngực', tam: [940, 780], phong: TRUNG, nguoi: {quy: {nhin: 0.2, nhinY: 0.4, bieu: 'nheNhom'}}, them: [AM]})),
  o(nam(), hoiUc({neo: 'Ba năm nay, tôi quên', ten: 'ba năm ngủ co quắp trên ghế; tám', kieu: 'bong', quanh: 'quy', dx: 330, dy: -230, r: 190, tuBong: 0.15, denBong: 2.9, noi: <NguCo />, tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, bieu: 'nheNhom'}}, them: [AM, hangSo([...HAI.slice(0, 7), [8, 'Tám']], {y: 130, co: 0.82, tu: 'Tám'})]})),
  o(nam(), dungNoi({neo: 'Từ lúc tắt nắng', ten: 'câu luật hiện mờ trên đầu giường', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, nhinY: -0.6, bieu: 'met'}}, them: [AM_GIUONG([[0, 1]], [[0, 0], [4, 0.12]]), LUAT_MO([[0, 0.72], [3, 0.72], [4, 0.6]])]})),
  o(nam(), dungNoi({neo: 'Câu ấy trôi qua', ten: 'câu ấy trôi đi, tan dần', tam: [960, 600], phong: TOAN, nguoi: {quy: {nhin: 0, nhinY: [[0, -0.6], [2.5, 0]], bieu: [[0, 'met'], [2.0, 'nheNhom']]}}, them: [AM_GIUONG([[0, 1]], [[0, 0.12], [3.8, 0.3]]), LUAT_MO([[0, 0.6], [1.2, 0.42], [3.4, 0]], 340, true)]})),
  o(nam(), dungNoi({neo: 'Chín', ten: 'chín: mắt nhắm lại, mười', tam: [800, 760], phong: [1.7, 1.7], nguoi: {quy: {nhin: 0, bieu: [[0, 'met'], [0.75, 'nham']]}}, them: [AM_GIUONG([[0, 1]], [[0, 0.3], [2.2, 0.55]]), lop(() => <MiMat k={[[0, 0], [20, 0.1], [30, 0.32], [36, 0.2], [66, 0.86]]} />, 'man'), hangSo([...HAI.slice(0, 8), [9, 0], [10, 'Mười']], {y: 130, co: 0.82})]})),
];
function MuaSo() {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#2a2016', overflow: 'hidden'}}><Svg>{Array.from({length: 70}, (_, i) => { const l = i % 14, t = ((i * 53) % 100) / 100, n = (Math.floor(i / 7) + i) % 10 + 1, s = 46 + ((i * 31) % 5) * 16; return <text key={i} x={70 + l * 137 + ((i * 17) % 40)} y={((t * 1400 + f * (6 + (i % 5) * 2)) % 1400) - 120} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={s} fill={['#f0d9a8', '#c99a5a', '#8a6a44'][i % 3]} opacity={0.85}>{n}</text>; })}</Svg><NguoiPhang x={960} y={1010} s={1.15} vai={QUY} seed="quy" bieu={[[0, 'met']]} nhin={0} noi={[[0, 80]]} tayT={24} tayP={24} anhSang={null} /></AbsoluteFill>;
}
function MoDem() { const f = useCurrentFrame(); return <><NguoiPhang x={205} y={372} s={0.62} vai={QUY} bieu={[[0, 'met']]} anhSang={null} noi={[[0, 90]]} /><Svg>{[1, 2, 3].map((n, i) => { const t = ((f + i * 14) % 42) / 42; return <text key={n} x={300 + i * 26 + t * 20} y={250 - t * 150} fontFamily="Arial" fontWeight={900} fontSize={60} fill="#c22a22" opacity={Math.sin(Math.PI * t)}>{n}</text>; })}</Svg></>; }
function NguCo() { return <><Svg><rect x={20} y={226} width={370} height={130} rx={34} fill="#8a2a58" stroke="#1b1414" strokeWidth={5} /><rect x={4} y={196} width={70} height={164} rx={26} fill="#8a2a58" stroke="#1b1414" strokeWidth={5} /><rect x={330} y={196} width={70} height={164} rx={26} fill="#8a2a58" stroke="#1b1414" strokeWidth={5} /></Svg><NguoiPhang x={200} y={262} s={0.62} vai={QUY} tu="ghe" cui={0.7} bieu={[[0, 'met']]} anhSang={null} /></>; }
export const Canh68: React.FC = () => <CanhNhip dan={nam()} nhip={NHIP68} />;

// ======================================================================== cảnh 69: gần đen
const TOI69 = (a: number, b = a): Them[] => [AM_GIUONG([[0, 1], [3, 0.5]], [[0, a], [3, b]])];
// @@canh 69
const NHIP69: Nhip[] = [
  o(nam({quyThem: {bieu: 'nham'}}), dungNoi({neo: 'Theo kế hoạch của tôi', ten: 'kế hoạch: nét phấn vẽ người bước vào, dí dùi cui', tam: [960, 600], phong: TOAN, them: [...TOI69(0.7, 0.78), lop(() => <KeHoach x={1620} y={985} s={1.05} tu={34} />)]})),
  o(nam({quyThem: {bieu: 'nham'}}), dungNoi({neo: 'Tôi nằm chờ', ten: 'nằm chờ, nét phấn tan dần', tam: [960, 600], phong: TOAN, them: [...TOI69(0.78), lop(() => <KeHoach x={1620} y={985} s={1.05} tu={-99} xoa={2} />)]})),
  o(nam({quyThem: {bieu: 'nham'}}), dungNoi({neo: 'Không có ai cả', ten: 'không có ai cả, chỉ còn hơi thở', tam: [960, 600], phong: TOAN, them: [AM_GIUONG([[0, 0.4], [2, 0]], [[0, 0.8], [2.2, 0.93]])]})),
];
export const Canh69: React.FC = () => <CanhNhip dan={nam()} nhip={NHIP69} mo={[false, false]} />;
void LoaKeo; void QuatDo;
