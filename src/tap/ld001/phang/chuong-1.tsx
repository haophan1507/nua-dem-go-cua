// Chương 1 ld001 bản nét phẳng (2026-12-08, gói B): cảnh 1–4, dựng bằng bộ khuôn nhịp (src/hoat-hinh/phang/nhip.tsx, khuon.tsx).
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm trong nhịp ghi bằng neo câu, không ghi số khung.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, và mỗi cảnh mở bằng dòng đánh dấu `// @@canh N`.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {Den, Lua, Tro} from '../../../hoat-hinh/hieu-ung';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {DAO_CU, ManhGiayChay, Keo, ToCatHangMa, DienThoai} from '../../../hoat-hinh/phang/dao-cu';
import {CanhNhip, ketThuc, useNhip, type DanCanh, type Nhip, type Them, type ThemCtx} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, diQua, hoiUc, type VatCanh} from '../../../hoat-hinh/phang/khuon';
import {NenCode} from '../../../hoat-hinh/phang/canh/NenCode';
import {DoCode, DoCodeC} from '../../../hoat-hinh/phang/do-code';
import {chuTay} from '../../../hoat-hinh/GiayViet';

const DONG = 'dong';
// Ô tô đen trong kho code có đầu xe quay sang phải; cảnh ld001 cần đầu xe quay sang trái, nên lật ngang.
export const OToLat = (cao: number): React.FC => {
  const C = DoCodeC('oToDen', cao);
  return () => <g transform="scale(-1 1)"><C /></g>;
};
const KHO = {nen: 'kho', gio: 'dem' as const};
const TIEM_TP = {nen: 'tiem-hang-ma', gio: 'dem' as const};
const TIEM_CHAY = 'tiem-chay';
const TIEM_KY = 'tiem-hang-ma';
const Y = 1010;

// ---------------------------------------------------------------- hiệu ứng dùng riêng cho chương 1
const DEN_TREN: Them = {loai: 'den', x: 960, y: 240, r: 730, mau: 'rgba(255,165,65,0.85)', muc: 0.55, seed: 'kho-tren'};
const KIEU_DO: Them = {loai: 'den', x: 1300, y: 760, r: 520, mau: 'rgba(230,40,30,0.5)', muc: 0.35, seed: 'kho-do'};

// Tường lửa: đám cháy mười năm trước (nhắc ngày cha mất)
const TuongLua: React.FC = () => (
  <>
    {[180, 560, 960, 1360, 1740].map((x, k) => <Lua key={x} x={x} y={800} rong={420} muc={1.3} seed={`chay-sau-${k}`} />)}
    {[360, 760, 1160, 1560].map((x, k) => <Lua key={x} x={x} y={1070} rong={360} muc={1.1} seed={`chay-truoc-${k}`} />)}
    <Den x={960} y={800} r={900} mau="rgba(255,120,40,0.8)" muc={0.6} seed="chay" />
    <Tro so={40} seed="tro-chay" mau="rgba(255,180,90,0.9)" />
  </>
);

// Lửa chập chờn hắt lên mặt (cận mặt Đồng nói "đốt cho hết")
const AnhLua: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 260}) => {
  const f = useCurrentFrame();
  return <Den x={x} y={y} r={r} mau="rgba(255,120,40,0.85)" muc={0.42 + 0.15 * Math.sin(f / 3)} seed="lua-mat" />;
};

// Ký ức: cha cắt giấy, cha dạy con đọc câu luật
const ChaLam: React.FC = () => (
  <NguoiPhang x={1150} y={Y} s={1.2} vai="dv-dan-ong-gay" seed="cha-lam" lat quay={0.7} nhin={1} nhinY={0.6} bieu={[[0, 'thuong']]} tayT={50} tayP={50}
    cam={{T: <ToCatHangMa />, P: <Keo />}} />
);
const ChaDay: React.FC = () => (
  <>
    <NguoiPhang x={700} y={Y} s={1.2} vai="dv-dan-ong-gay" seed="cha-day" lat quay={0.9} nhin={1} bieu={[[0, 'thuong']]} noi={[[0, 600]]} />
    <NguoiPhang x={1120} y={Y} s={1.0} vai="dv-be-gai" seed="be-doc" quay={-0.5} nhin={-1} bieu={[[0, 'dutKhoat']]} noi={[[10, 600]]} />
  </>
);
// Ký ức: đứa trẻ mười bốn tuổi mất cha
const BeMuoiBon: React.FC = () => (
  <NguoiPhang x={190} y={520} s={0.95} vai="dv-hs-cap-hai-nu" seed="be-muoi-bon" quay={0.3} bieu={[[0, 'buon']]} nhinY={0.4} />
);

// Lịch tháng mười lật liền mười tờ: mười năm trôi qua, tiền vẫn gửi lên đúng ngày
const LichLat: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(10, 1 + Math.floor(f / 9));
  const lat = (f % 9) / 9;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(960 540)">
        <rect x={-240} y={-300} width={480} height={600} rx={14} fill="#efe6d2" stroke="#1b1414" strokeWidth={9} />
        <rect x={-240} y={-300} width={480} height={120} rx={14} fill="#a3262c" stroke="#1b1414" strokeWidth={9} />
        <text x={0} y={-218} textAnchor="middle" fontSize={52} fontWeight={800} fill="#f3e9d0" style={{fontFamily: 'Georgia, serif'}}>THÁNG MƯỜI</text>
        <text x={0} y={-90} textAnchor="middle" fontSize={50} fontWeight={700} fill="#4a3226" style={{fontFamily: 'Georgia, serif'}}>NĂM THỨ</text>
        <g transform={`translate(0 90) scale(1 ${1 - 0.18 * lat})`}>
          <text x={0} y={0} textAnchor="middle" fontSize={210} fontWeight={800} fill="#2a1d17" style={{fontFamily: 'Georgia, serif'}}>{n}</text>
        </g>
        <path d={`M -240 -180 H 240`} stroke="#1b1414" strokeWidth={6} />
      </g>
    </svg>
  );
};

// Tờ giấy vài chữ của cô Hà gửi kèm tiền: giấy vở xé, nét chữ run, phong bì nằm lệch phía sau
const GiayCoHa: React.FC = () => {
  const f = useCurrentFrame();
  const o1 = interpolate(f, [2, 14], [0, 1], {...clamp, easing: ease});
  const o2 = interpolate(f, [16, 28], [0, 1], {...clamp, easing: ease});
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={1920} height={1080} fill="rgba(20,16,14,0.5)" />
      <g transform="translate(1180 760) rotate(8) scale(2.6)"><DAO_CU.phongBi /></g>
      <g transform="translate(900 540) rotate(-3)">
        <rect x={-330} y={-250} width={660} height={500} rx={6} fill="#efe6d0" stroke="#1b1414" strokeWidth={8} style={{filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.5))'}} />
        <path d="M -330 -170 H 330 M -330 -90 H 330 M -330 -10 H 330 M -330 70 H 330 M -330 150 H 330" stroke="#a7b9c9" strokeWidth={3} opacity={0.7} />
        <path d="M -270 -250 V 250" stroke="#c46a63" strokeWidth={3} opacity={0.7} />
        <text x={-230} y={-96} fontSize={64} fontWeight={700} fill="#1d1a17" opacity={o1} style={{fontFamily: chuTay}}>Tiền thợ nợ ơn cha.</text>
        <text x={90} y={110} fontSize={60} fontWeight={700} fill="#1d1a17" opacity={o2} style={{fontFamily: chuTay}}>Cô Hà</text>
      </g>
    </svg>
  );
};

// Ba trăm cây số: đường nối thành phố với trấn Lạc Hà, kéo dài dần
const BanDoXa: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [4, 60], [0, 1], {...clamp, easing: ease});
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={1920} height={1080} fill="rgba(20,16,14,0.55)" />
      <line x1={420} y1={540} x2={420 + 1080 * k} y2={540} stroke="#e9d9b3" strokeWidth={10} strokeDasharray="30 22" strokeLinecap="round" />
      <circle cx={420} cy={540} r={26} fill="#e9d9b3" stroke="#1b1414" strokeWidth={6} />
      <circle cx={1500} cy={540} r={26} fill="#a3262c" stroke="#1b1414" strokeWidth={6} opacity={k > 0.97 ? 1 : 0.35} />
      <text x={420} y={620} textAnchor="middle" fontSize={44} fontWeight={700} fill="#f3e9d0" style={{fontFamily: 'Georgia, serif'}}>THÀNH PHỐ</text>
      <text x={1500} y={620} textAnchor="middle" fontSize={44} fontWeight={700} fill="#f3e9d0" style={{fontFamily: 'Georgia, serif'}}>LẠC HÀ</text>
      <text x={960} y={470} textAnchor="middle" fontSize={96} fontWeight={800} fill="#f3e9d0" opacity={k} style={{fontFamily: 'Georgia, serif'}}>300 KM</text>
    </svg>
  );
};

// ======================================================================== cảnh 1: mở đầu trong kho, chào, luật nhà nghề, mười năm ở thành phố
const DAN1: DanCanh = {
  ...TIEM_TP, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 1100, lat: true, h: 1, cam: {T: 'toCatHangMa', P: 'keo'}},
  },
  vat: {
    kieu: {do: 'kieuHoa', x: 1300, y: Y, cao: 640, an: true},
  },
};
const PHO = {nen: 'pho-tran', gio: 'ngay' as const};
const NGOI_VIEC: Parameters<typeof dungNoi>[0]['nguoi'] = {dong: {nhin: 1, nhinY: 0.5, bieu: 'thuong', tayT: -32, tayP: [[0, 12], [0.5, 2], [1.0, 12], [1.5, 2], [2.0, 12], [2.5, 2], [3.0, 12]]}};
const DEN_TIEM: Them = {loai: 'den', x: 1250, y: 480, r: 520, mau: 'rgba(255,170,80,0.9)', muc: 0.5, seed: 'tp-den'};

// @@canh 1
export const NHIP1: Nhip[] = [
  dungNoi({neo: 'Đêm thứ ba ở trấn Lạc Hà', ten: 'đêm thứ ba, trong kho nhà họ Tần', ...KHO, tam: [DONG, 'kieu'], phong: [1.05, 1.1],
    doi: {dong: {x: 700, cam: {T: null, P: null}}, kieu: {an: false}},
    nguoi: {dong: {nhin: 1, bieu: 'lo'}, kieu: {sang: 0.26}}, them: [DEN_TREN]}),
  dungNoi({neo: 'Đêm thứ ba ở trấn Lạc Hà', lech: 2.5, ten: 'tôi nghe tiếng ho của cha', ...KHO, tam: [DONG, 'kieu'], phong: [1.12, 1.2], cang: true,
    rung: [0.1], nguoi: {dong: {nhin: 1, bieu: 'so', giat: [0.1], run: [[0.1, 1.5]]}, kieu: {rung: [[0.1, 40, 1.2]], sang: [[0, 0.26], [0.4, 0.7]]}},
    them: [DEN_TREN, KIEU_DO, {loai: 'chu', chu: 'khụ... khụ...', tu: 0.2, den: 1.6, x: 1320, y: 320, co: 76, xoay: -4, mau: '#cfd8e6'}]}),
  dungNoi({neo: 'Ông đã đi mười năm', ten: 'cha đã đi mười năm, màn đen', ...KHO, tam: [DONG, 'kieu'], phong: [1.3, 1.36], chuyen: {ra: 'den', dai: 1.0},
    nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Chào các bạn', ten: 'chào các bạn', ...TIEM_TP, tam: [DONG], phong: [1.3, 1.38],
    doi: {dong: {x: 1100, cam: {T: 'toCatHangMa', P: 'keo'}}, kieu: {an: true}},
    nguoi: {dong: {nhin: 0, bieu: 'thuong', tayT: -32, tayP: [[0.2, 12], [0.5, 75], [0.8, 50], [1.1, 75], [1.6, 12]], noi: [['Chào các bạn', 0, -3.2]]}},
    them: [DEN_TIEM]}),
  dungNoi({neo: 'Chào các bạn', lech: 1.9, ten: 'tôi là Mạc Đồng, con gái nhà hàng mã', ...TIEM_TP, tam: [DONG], phong: [1.2, 1.28],
    nguoi: {dong: {nhin: 0.3, bieu: 'thuong', tayT: -32, tayP: 8, noi: [['Chào các bạn', 1.9, -1.6]]}},
    them: [DEN_TIEM, {loai: 'chu', chu: 'MẠC ĐỒNG', tu: 0.2, den: 1.6, x: 520, y: 880, co: 76, xoay: -3}]}),
  canVat({neo: 'Chào các bạn', lech: 3.6, ten: 'đồ cúng bằng giấy để đốt gửi người đã khuất', nen: TIEM_TP.nen, phong: [1.0, 1.1], tam: [960, 560],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={800} s={0.78} tuDuoi seed="tay-giay-dot"><g transform="translate(0 -14) scale(0.7)"><DAO_CU.giayGiayDoi /></g></TayTronCan>}],
    them: [{loai: 'C', C: () => <Lua x={960} y={520} rong={300} muc={0.8} seed="giay-dot" />, lop: 'may'}]}),
  hoiUc({kieu: 'khung', neo: 'Nhà tôi làm nghề này', ten: 'bốn đời làm hàng mã', nenKy: TIEM_KY, canh: <ChaLam />, tam: [800, 650], phong: [1.0, 1.1],
    them: [{loai: 'chu', chu: 'BỐN ĐỜI', tu: 0.5, den: 2.4, x: 1500, y: 230, co: 96, xoay: -4}]}),
  hoiUc({kieu: 'khung', neo: 'Cha dạy tôi câu ấy', ten: 'cha dạy câu luật từ năm sáu tuổi', nenKy: TIEM_KY, canh: <ChaDay />, tam: [960, 650], phong: [1.0, 1.1]}),
  hoiUc({kieu: 'khung', neo: 'Cha dạy tôi câu ấy', lech: 1.9, ten: 'bắt đọc thuộc, đọc mỗi lần đốt đồ', nenKy: TIEM_KY, canh: <ChaDay />, tam: [960, 650], phong: [1.1, 1.2]}),
  canMat({neo: 'Đốt hàng mã phải', ten: 'đốt cho hết', ai: DONG, phong: [2.0, 2.2],
    nguoi: {dong: {bieu: 'dutKhoat', noi: [['Đốt hàng mã phải', 0, 0]], nhin: 0.5, tayT: 8, tayP: 8}},
    them: [DEN_TIEM, {loai: 'C', C: () => <AnhLua x={1110} y={640} />, lop: 'may'},
      {loai: 'chu', chu: 'ĐỐT HÀNG MÃ PHẢI ĐỐT CHO HẾT.', tu: 0.1, den: 1.35, x: 960, y: 190, co: 62}]}),
  canVat({neo: 'Chừa lại một mảnh', ten: 'mảnh giấy còn sót, một đường về', nen: TIEM_TP.nen, phong: [1.0, 1.1], tam: [960, 560],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={430} s={0.8} xoay={4} da="#f5d5b8" mauTay="#2e3452" seed="tay-dong"><g transform="translate(0 12) rotate(180)"><ManhGiayChay lua /></g></TayTronCan>}],
    them: [{loai: 'chu', chu: 'CHỪA LẠI MỘT MẢNH LÀ CHỪA LẠI MỘT ĐƯỜNG VỀ.', tu: 0.2, den: 2.0, x: 960, y: 900, co: 50}]}),
  dungNoi({neo: 'Hồi nhỏ, tôi tưởng', ten: 'tưởng chỉ là chuyện của người đã đi', ...TIEM_TP, tam: [DONG], phong: [1.2, 1.28],
    doi: {dong: {cam: {T: null, P: null}}},
    nguoi: {dong: {nhin: 0.5, nhinY: 0.6, bieu: 'buon', tayT: 8, tayP: 8}}, them: [DEN_TIEM]}),
  canMat({neo: 'Mãi đến một chiều', ten: 'mãi đến một chiều', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'lo', nhin: 0.4}}, them: [DEN_TIEM]}),
  dungNoi({neo: 'Mãi đến một chiều', lech: 1.0, ten: 'mười năm sau ngày cha mất', nen: 'tiem-chay', gio: 'dem', an: [DONG], tam: [960, 560], phong: [1.0, 1.1],
    them: [{loai: 'C', C: TuongLua, lop: 'may'}, {loai: 'chu', chu: 'NGÀY CHA MẤT', tu: 0.1, den: 1.5, x: 960, y: 180, co: 84, xoay: -3}]}),
  canMat({neo: 'Mãi đến một chiều', lech: 2.6, ten: 'cũng là chuyện của người ở lại', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'buon', nhin: 0.6, nhinY: 0.3}}, them: [DEN_TIEM]}),
  dungNoi({neo: 'Mười năm ấy tôi sống', ten: 'một mình trên thành phố', ...TIEM_TP, tam: [DONG], phong: [1.0, 1.1],
    nguoi: {dong: {...NGOI_VIEC.dong, bieu: 'buon'}}, them: [DEN_TIEM]}),
  canVat({neo: 'Mười năm ấy tôi sống', lech: 2.3, ten: 'cách trấn ba trăm cây số', nen: TIEM_TP.nen, phong: [1.0, 1.04], tam: [960, 540],
    vat: [{loai: 'node', node: <BanDoXa />}]}),
  dungNoi({neo: 'Mười năm ấy tôi sống', lech: 4.1, ten: 'dậy từ năm giờ, cắt giấy', ...TIEM_TP, tam: [DONG], phong: [1.15, 1.25],
    nguoi: NGOI_VIEC, them: [DEN_TIEM, {loai: 'chu', chu: '5 GIỜ SÁNG', tu: 0.2, den: 1.7, x: 520, y: 260, co: 84, xoay: -3}]}),
  dungNoi({neo: 'Người ta hỏi quê', ten: 'hỏi quê ở đâu, nói ở xa rồi đổi chuyện', ...TIEM_TP, tam: [DONG], phong: [1.25, 1.32],
    nguoi: {dong: {nhin: -0.7, nhinY: 0.2, bieu: 'lo', tayT: 8, tayP: 8, noi: [['Người ta hỏi quê', 1.2, 0]]}}, them: [DEN_TIEM]}),
  canVat({neo: 'Cứ đến tháng mười', ten: 'lịch tháng mười lật qua mười năm', nen: TIEM_TP.nen, phong: [1.0, 1.05], tam: [960, 540],
    vat: [{loai: 'node', node: <LichLat />}]}),
  canVat({neo: 'Cứ đến tháng mười', lech: 1.9, ten: 'tiền gửi lên đúng ngày', nen: TIEM_TP.nen, phong: [1.0, 1.1], tam: [960, 560],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={820} s={0.78} tuDuoi seed="tay-phong-bi"><g transform="translate(0 -14) scale(0.65)"><DAO_CU.phongBi /></g></TayTronCan>}],
    them: [{loai: 'chu', chu: 'ĐÚNG NGÀY', tu: 0.2, den: 1.2, x: 1400, y: 260, co: 84, xoay: 4}]}),
  canVat({neo: 'Cứ đến tháng mười', lech: 2.9, ten: 'tờ giấy vài chữ của cô Hà kèm theo', nen: TIEM_TP.nen, phong: [1.0, 1.08], tam: [960, 560],
    vat: [{loai: 'node', node: <GiayCoHa />}]}),
  dungNoi({neo: 'Tôi nhận mà không hỏi thêm', ten: 'nhận mà không hỏi thêm', ...TIEM_TP, tam: [DONG], phong: [1.25, 1.32],
    nguoi: {dong: {nhin: 0.5, nhinY: 0.5, bieu: 'buon', tayT: [[0, 8], [0.6, 55]], tayP: 8}}, them: [DEN_TIEM]}),
  hoiUc({kieu: 'bong', neo: 'Tôi nhận mà không hỏi thêm', lech: 2.7, ten: 'một đứa mười bốn tuổi mất cha', ...TIEM_TP, quanh: DONG, tam: [DONG], phong: [1.3, 1.38], dx: 300, dy: -330, r: 190,
    noi: <BeMuoiBon />, tuBong: 0.3, nguoi: {dong: {nhin: 0.4, nhinY: 0.4, bieu: 'buon', tayT: 8, tayP: 8}}, them: [DEN_TIEM]}),
];

export const Canh1: React.FC = () => <CanhNhip dan={DAN1} nhip={NHIP1} mo={[true, false]} />;

// @@canh 2
// ======================================================================== cảnh 2: gọi điện ở thành phố
const DAN2: DanCanh = {
  ...TIEM_TP, y: Y, s: 1.2,
  nguoi: {dong: {vai: 'dv-co-gai-tre', x: 1100, lat: true, h: 1, cam: {T: 'toCatHangMa', P: 'keo'}}},
  vat: {dt: {C: () => <g transform="rotate(84) scale(0.8)"><DienThoai /></g>, x: 1330, y: 858}},
};

// Ký ức: cô Hà dắt Đồng bé đi khỏi tiệm cháy, rồi lên thành phố
const CoHaDiBo: React.FC<{trai?: boolean}> = ({trai}) => {
  const d = trai ? -1 : 1, a = trai ? 1500 : 640;
  return (
    <>
      <NguoiPhang x={[[0, a], [150, a + d * 860]]} y={Y} s={1.2} vai="dv-phu-nu-trung-nien" seed="co-ha" bieu={[[0, 'buon']]} nhin={d} quay={0.4 * d} tayP={50} tayT={50} />
      <NguoiPhang x={[[0, a + d * 160], [150, a + d * 1020]]} y={Y} s={1.0} vai="dv-be-gai" seed="be-di" bieu={[[0, 'buon']]} nhin={d} quay={0.4 * d} tayT={50} tayP={50} />
    </>
  );
};
const CoHaDan: React.FC = () => (
  <>
    <NguoiPhang x={760} y={Y} s={1.2} vai="dv-phu-nu-trung-nien" seed="co-ha-2" lat={false} bieu={[[0, 'dutKhoat']]} nhin={1} quay={0.6} noi={[[0, 80]]} tayP={[[0, 20], [20, 85], [50, 60]]} />
    <NguoiPhang x={1120} y={Y} s={1.0} vai="dv-be-gai" seed="be-nghe" bieu={[[0, 'buon']]} nhin={-1} quay={-0.5} nhinY={0.3} />
  </>
);
const CoHaBong: React.FC = () => (
  <NguoiPhang x={190} y={520} s={0.95} vai="dv-phu-nu-trung-nien" seed="co-ha-bong" quay={0.3} bieu={[[0, 'buon']]} noi={[[10, 200]]} />
);

// Tiếng thở nặng của cô Hà qua điện thoại: vòng sóng loang ra quanh máy
const SongTho: React.FC<ThemCtx> = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[0, 1, 2].map((k) => {
        const t = ((f / 60 + k / 3) % 1);
        return <circle key={k} cx={960} cy={560} r={260 + t * 380} fill="none" stroke="rgba(235,225,200,0.8)" strokeWidth={6} opacity={(1 - t) * 0.5} />;
      })}
    </svg>
  );
};

// Điện thoại hiện cuộc gọi từ số lạ. Gốc tại lòng bàn tay: tay nắm phần dưới máy, màn hình lộ phía trên.
const MayCuocGoi: React.FC = () => (
  <g transform="translate(0 -20) scale(1.1)">
    <DienThoai sang />
    <rect x={-20} y={-62} width={40} height={66} rx={4} fill="#16222e" />
    <circle cx={0} cy={-48} r={6.5} fill="#2b3b4c" />
    <circle cx={0} cy={-50} r={2.2} fill="#7c8da0" />
    <path d="M -5 -42 Q 0 -39 5 -42 L 5 -43 Q 0 -47 -5 -43 Z" fill="#7c8da0" />
    <text x={0} y={-32} textAnchor="middle" fontSize={6.6} fontWeight={700} fill="#f0f4f8" style={{fontFamily: 'sans-serif'}}>Số lạ</text>
    <text x={0} y={-22} textAnchor="middle" fontSize={4.4} fill="#b8c6d6" style={{fontFamily: 'sans-serif'}}>09•• ••• •••</text>
    <circle cx={-10} cy={-6} r={4.6} fill="#d8453b" />
    <circle cx={10} cy={-6} r={4.6} fill="#3fb86a" />
  </g>
);

export const NHIP2: Nhip[] = [
  dungNoi({neo: 'Chiều hôm ấy', ten: 'cắt giấy hàng mã', tam: [DONG, 'dt'], phong: [1.1, 1.18],
    nguoi: {dong: {nhin: 1, nhinY: 0.5, bieu: 'thuong', tayT: -32, tayP: [[0, 12], [0.5, 2], [1.0, 12], [1.5, 2], [2.0, 12], [2.5, 2], [3.0, 12]]}},
    them: [{loai: 'den', x: 1250, y: 480, r: 520, mau: 'rgba(255,170,80,0.9)', muc: 0.5, seed: 'tp-den'}]}),
  dungNoi({neo: 'Chiều hôm ấy', lech: 1.4, ten: 'điện thoại rung', tam: [DONG, 'dt'], phong: [1.25, 1.35], cang: true,
    nguoi: {dt: {rung: [[0.3, 20, 3], [0.9, 20, 3], [1.5, 20, 3], [2.1, 20, 3]]}, dong: {nhin: 1, nhinY: 0.7, bieu: 'lo', giat: [0.3], tayT: -32, tayP: 8}},
    them: [{loai: 'den', x: 1250, y: 480, r: 520, mau: 'rgba(255,170,80,0.9)', muc: 0.5, seed: 'tp-den'},
      {loai: 'chu', chu: 'rrrr... rrrr...', tu: 0.3, den: 'Số lạ', x: 1420, y: 700, co: 64, mau: '#d7cdb8', xoay: -5}]}),
  canVat({neo: 'Số lạ', ten: 'số lạ gọi tới', nen: TIEM_TP.nen, phong: [1.0, 1.1], tam: [960, 560],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={800} s={0.72} run tuDuoi seed="tay-dt"><MayCuocGoi /></TayTronCan>}]}),
  dungNoi({neo: 'Đầu dây bên kia', lech: 2.0, ten: 'đưa máy lên tai', ...TIEM_TP, tam: [DONG], phong: [1.4, 1.5],
    doi: {dong: {cam: {T: 'dienThoai', P: null}}, dt: {an: true}},
    nguoi: {dong: {nhin: 1, nhinY: 0.2, bieu: 'so', tayT: [[0, 40], [0.5, 150]], tayP: 10}}}),
  canMat({neo: 'Đồng à', ten: 'giọng đàn bà gọi tên', ai: DONG, phong: [2.0, 2.15], cang: true,
    nguoi: {dong: {bieu: [[0, 'so'], [1.4, 'lo']], tayT: 150, nhin: 0.5}}}),
  hoiUc({kieu: 'bong', neo: 'Mười năm rồi tôi không nghe', ten: 'giọng cô Hà', ...TIEM_TP, quanh: DONG, tam: [DONG], phong: [1.3, 1.38], dx: 330, dy: -320, r: 190,
    noi: <CoHaBong />, tuBong: 2.2,
    nguoi: {dong: {bieu: 'buon', tayT: 150, nhin: 0.5}}}),
  hoiUc({kieu: 'khung', neo: 'Cô đã đón tôi', ten: 'cô Hà dắt đi khỏi trấn', nenKy: TIEM_CHAY, canh: <CoHaDiBo />, tam: [1000, 700], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Cô đưa tôi lên', ten: 'lên thành phố', nenKy: 'pho-tran', canh: <CoHaDiBo trai />, tam: [1000, 700], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Cô đưa tôi lên', lech: 2.5, ten: 'dặn đừng quay lại', nenKy: 'pho-tran', canh: <CoHaDan />, tam: [940, 700], phong: [1.15, 1.25]}),
  dungNoi({neo: 'Về đi con', ten: 'về đi con', ...TIEM_TP, tam: [DONG], phong: [1.3, 1.4],
    nguoi: {dong: {nhin: 0.5, bieu: 'buon', tayT: 150}}}),
  canMat({neo: 'Giỗ mười năm của cha con', ten: 'giỗ mười năm của cha', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'lo', tayT: 150, nhin: 0.4}}}),
  dungNoi({neo: 'Cô sẽ lo chỗ cho con ở', ten: 'cô sẽ lo chỗ ở', ...TIEM_TP, tam: [DONG], phong: [1.3, 1.38],
    nguoi: {dong: {nhin: 0.5, bieu: 'buon', tayT: 150}}}),
  dungNoi({neo: 'Sao bây giờ cô mới gọi', ten: 'hỏi sao bây giờ cô mới gọi', ...TIEM_TP, tam: [DONG], phong: [1.5, 1.58],
    nguoi: {dong: {noi: [['Sao bây giờ cô mới gọi', 0, 0]], bieu: [[0, 'thuong'], [{e: 'Sao bây giờ cô mới gọi', lech: 0.2}, 'lo']], tayT: 150, nhin: 0.5}}}),
  dungNoi({neo: 'Cô Hà không trả lời', ten: 'cô Hà không trả lời', ...TIEM_TP, tam: [DONG], phong: [1.4, 1.48],
    nguoi: {dong: {nhin: 0.4, nhinY: 0.5, bieu: 'lo', tayT: 150}}}),
  canVat({neo: 'Tôi nghe tiếng thở', ten: 'tiếng thở qua điện thoại', nen: TIEM_TP.nen, phong: [1.0, 1.12], tam: [960, 560],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={800} s={0.72} run tuDuoi seed="tay-dt2"><MayCuocGoi /></TayTronCan>}],
    them: [{loai: 'C', C: SongTho, lop: 'may'}]}),
  canMat({neo: 'Tôi nghe tiếng thở', lech: 2.8, ten: 'như đứng trước bậc thang tối', ai: DONG, phong: [2.1, 2.3], cang: true,
    nguoi: {dong: {bieu: 'so', moHoi: true, run: true, tayT: 150, nhin: 0.4}}, them: [{loai: 'mach', nhip: 30}]}),
  dungNoi({neo: 'Đến đầu trấn, có xe', ten: 'cúp máy', ...TIEM_TP, tam: [DONG], phong: [1.2, 1.3], chuyen: {ra: 'den', dai: 1.2},
    nguoi: {dong: {nhin: 0.3, nhinY: 0.7, bieu: [[0, 'lo'], [2.6, 'buon']], tayT: [[0, 150], [2.4, 150], [3.0, 25]]}}}),
];
export const Canh2: React.FC = () => <CanhNhip dan={DAN2} nhip={NHIP2} mo={[true, false]} />;

// @@canh 3
// ======================================================================== cảnh 3: tàu, đường đất, đầu trấn, xe đen
const KHUNG_TAU: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: -480, top: -270}} viewBox="-480 -270 2880 1620">
    <path fillRule="evenodd" fill="#2a1f18" stroke="#1b1414" strokeWidth={10}
      d="M -480 -270 H 2400 V 1350 H -480 Z M 320 100 H 1600 Q 1640 100 1640 140 V 780 Q 1640 820 1600 820 H 320 Q 280 820 280 780 V 140 Q 280 100 320 100 Z" />
    <rect x={280} y={800} width={1360} height={60} rx={10} fill="#5a3f2a" stroke="#1b1414" strokeWidth={8} />
    <rect x={-480} y={860} width={2880} height={500} fill="#33271e" />
  </svg>
);
const CanXe: React.FC = () => {
  const {at, dur} = useNhip();
  const f = useCurrentFrame();
  const t = at(['Ở góc dưới', 2.2]);
  const o = interpolate(f, [t, t + 14], [0, 1], clamp);
  // máy đẩy chậm từ cả đầu xe vào nhãn ở góc dưới bên phải, tới cuối nhịp
  const day = interpolate(f, [0, dur], [1, 1.5], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{backgroundColor: '#20232a'}}>
      <AbsoluteFill style={{transform: `scale(${day})`, transformOrigin: '1240px 430px'}}>
      <div style={{position: 'absolute', inset: 0, filter: 'blur(14px) brightness(0.8)'}}><NenCode ma="pho-tran" gio="ngay" /></div>
      <div style={{position: 'absolute', left: -700, top: 30, height: 1350}}>
        <DoCode ten="oToDen" cao={1350} x={1278} y={1350} lat />
        <div style={{position: 'absolute', left: 1880, top: 372, padding: '8px 18px', background: '#0d0d0f', border: '2px solid #6b5426', borderRadius: 4, transform: 'skewX(-8deg)', opacity: o}}>
          <div style={{fontFamily: 'Georgia, serif', fontWeight: 800, color: '#e2b65a', letterSpacing: 2, fontSize: 34}}>TẦN THỊ</div>
        </div>
      </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const DAN3: DanCanh = {
  ...PHO, y: 1030, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 960, lat: true, h: 1},
    qg: {vai: 'dv-quan-gia', x: 1400, an: true},
    // chợ buổi chiều: người bán đứng sau sạp, người đi chợ qua lại (chỉ hiện ở nhịp xe chạy qua chợ)
    b1: {vai: 'dv-ba-ban-hang-cho', x: 330, y: 790, s: 0.62, h: 1, an: true, phu: true},
    b2: {vai: 'dv-dan-lang-nam', x: 820, y: 780, s: 0.6, h: -1, an: true, phu: true},
    b3: {vai: 'dv-dan-lang-nu', x: 1330, y: 790, s: 0.62, h: -1, an: true, phu: true},
    b4: {vai: 'dv-ba-cu-nuoc-che', x: 1700, y: 785, s: 0.6, h: -1, an: true, phu: true},
    m1: {vai: 'dv-ba-cu', x: 560, y: 905, s: 0.78, h: 1, an: true, phu: true},
    m2: {vai: 'dv-dan-lang-nu', x: 1500, y: 920, s: 0.8, h: -1, an: true, phu: true},
    m3: {vai: 'dv-dan-lang-nam', x: 1050, y: 880, s: 0.72, h: 1, an: true, phu: true},
  },
  vat: {
    xe: {C: OToLat(470), x: 1560, y: 1030, an: true},
    tau: {C: KHUNG_TAU, x: 0, y: 0, truoc: true, an: true},
  },
};
const RUONG = {nen: 'ruong-lua', gio: 'ngay' as const};
const DUONG = {nen: 'duong-lang', gio: 'ngay' as const};

export const NHIP3: Nhip[] = [
  canVat({neo: 'Tôi xin nghỉ nửa tháng', ten: 'nộp lại chìa khóa phòng trọ', nen: TIEM_TP.nen, phong: [1.0, 1.1], tam: [960, 560],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={800} s={0.78} tuDuoi seed="tay-chia"><g transform="translate(0 -12) scale(0.8)"><DAO_CU.chumChiaKhoa /></g></TayTronCan>}],
    them: [{loai: 'chu', chu: 'NGHỈ NỬA THÁNG', tu: 0.2, den: 1.9, x: 960, y: 230, co: 78, xoay: -3}]}),
  dungNoi({neo: 'Tôi xin nghỉ nửa tháng', lech: 2.3, ten: 'sáng hôm sau lên chuyến tàu sớm nhất', ...RUONG, tam: [700, 560], tam1: [1300, 560], phong: [1.2, 1.2],
    doi: {dong: {x: 960, y: 890, h: 1}, tau: {an: false}},
    nguoi: {dong: {nhin: 1, nhinY: 0.1, bieu: 'thuong'}}}),
  diQua({neo: 'Đến ga huyện', ten: 'đi bộ trên đường đất', ...DUONG, tam: [520, 760], tam1: [1450, 760], phong: [1.0, 1.05], chuyen: {ra: 'den', dai: 0.8},
    doi: {tau: {an: true}, dong: {x: 150, y: 1030, s: 1.2, tu: 'dung', h: 1}},
    nguoi: {dong: {di: {x: 1450, tu: 0.1, den: 2.7}, nhin: 1}},
    them: [{loai: 'tro', so: 20, mau: 'rgba(210,190,150,0.55)', vung: [0, 700, 1920, 1050]}]}),
  diQua({neo: 'Trấn Lạc Hà sau mười năm', ten: 'đi bộ vào đầu trấn, vẫn như tôi nhớ', ...PHO, tam: [400, 700], tam1: [650, 700], phong: [1.05, 1.1],
    doi: {dong: {x: 120, y: 1030, s: 1.2, tu: 'dung', h: 1}},
    nguoi: {dong: {di: {x: 470, tu: 0.1, den: 3.2}}}}),
  dungNoi({neo: 'Ở đầu trấn, nơi con đường', ten: 'xe đen đậu sẵn', ...PHO, tam: [DONG, 'xe'], phong: [1.05, 1.12],
    doi: {xe: {an: false}},
    nguoi: {xe: {mo: [[0, 0], [0.9, 1]]}, dong: {nhin: 1, bieu: 'lo'}}}),
  dungNoi({neo: 'Ở đầu trấn, nơi con đường', lech: 3.1, ten: 'bóng loáng phản chiếu mái ngói rêu', ...PHO, tam: [1500, 700], phong: [1.5, 1.6],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}},
    them: [{loai: 'den', x: 1540, y: 640, r: 300, mau: 'rgba(255,255,255,0.5)', muc: 0.3, seed: 'xe-bong'}]}),
  diQua({neo: 'Người đàn ông lái xe', ten: 'quản gia bước xuống', ...PHO, tam: [DONG, 'xe'], phong: [1.1, 1.16],
    doi: {qg: {x: 1400, h: -1}},
    nguoi: {qg: {di: {x: 1240, tu: 0.3, den: 1.8, vao: true}}, dong: {nhin: 1, bieu: 'lo'}}}),
  dungNoi({neo: 'Người đàn ông lái xe', lech: 2.6, ten: 'cúi chào rất khéo', ...PHO, tam: [DONG, 'qg'], phong: [1.25, 1.32],
    nguoi: {qg: {cui: [[0, 0], [0.5, 0.9], [1.9, 0.9], [2.4, 0]]}, dong: {bieu: 'lo'}}}),
  dungNoi({neo: 'Cô Mạc, ông nói', ten: 'mời lên xe', ...PHO, tam: [DONG, 'qg'], phong: [1.3, 1.38],
    nguoi: {qg: {noi: ['Cô Mạc, ông nói', 'Xin mời lên xe']}, dong: {bieu: 'lo'}}}),
  canMat({neo: 'Tôi liếc lên kính', ten: 'liếc lên kính chắn gió', ai: DONG, phong: [2.0, 2.1],
    nguoi: {dong: {bieu: 'lo', nhinY: -1, nhin: 0.6}}}),
  canVat({neo: 'Ở góc dưới bên phải', ten: 'nhãn Tần Thị', nen: PHO.nen, phong: [1.0, 1.1], locNen: 'blur(14px)',
    vat: [{loai: 'node', node: <CanXe />}]}),
  canMat({neo: 'Cả trấn Lạc Hà chỉ có', ten: 'chỉ có một nhà họ Tần', ai: DONG, phong: [2.0, 2.2], cang: true,
    nguoi: {dong: {bieu: 'so', nhin: 0.7, moHoi: true}}, them: [{loai: 'mach', nhip: 34}]}),
  canMat({neo: 'Người đàn ông ấy, sau này', ten: 'tài xế là quản gia', ai: 'qg', phong: [1.9, 2.0],
    nguoi: {qg: {bieu: 'thuong', nhin: -0.6}}}),
  dungNoi({neo: 'Tôi không hỏi gì', ten: 'không hỏi gì', ...PHO, tam: [DONG, 'qg'], phong: [1.15, 1.22],
    nguoi: {dong: {nhin: 1, bieu: 'thuong'}}}),
  canMat({neo: 'Người ta dạy tôi từ bé', lech: 2.6, ten: 'nghe trước, hỏi sau', ai: DONG, phong: [1.9, 2.0],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 0.7}}}),
  dungNoi({neo: 'Tôi chỉ nói', ten: 'ghé tiệm cũ trước', ...PHO, tam: [DONG, 'qg'], phong: [1.2, 1.28],
    nguoi: {dong: {noi: [['Tôi chỉ nói', 1.0, 0]], bieu: 'dutKhoat', nhin: 1}, qg: {bieu: 'thuong'}}}),
  dungNoi({neo: 'Người đàn ông gật đầu', ten: 'gật đầu không do dự', ...PHO, tam: [DONG, 'qg'], phong: [1.25, 1.32],
    nguoi: {qg: {cui: [[0.3, 0], [0.7, 0.35], [1.2, 0]]}, dong: {bieu: 'lo'}}}),
  canMat({neo: 'Người đàn ông gật đầu', lech: 2.6, ten: 'câu trả lời đã dặn trước', ai: 'qg', phong: [2.0, 2.2],
    nguoi: {qg: {bieu: 'thuong'}}}),
  dungNoi({neo: 'Ông ngồi vào sau tay lái', ten: 'xe chạy chậm qua chợ', nen: 'cho', gio: 'ngay', tam: [960, 720], phong: [1.0, 1.04], an: [DONG, 'qg'],
    doi: {xe: {x: 2350, an: false}, b1: {an: false}, b2: {an: false}, b3: {an: false}, b4: {an: false}, m1: {an: false}, m2: {an: false}, m3: {an: false}},
    nguoi: {xe: {di: {x: -450, tu: 0.2, den: 5.6}},
      m1: {di: {x: 760, tu: 0, den: 5.6}, bieu: 'thuong', nhin: 1},
      m2: {di: {x: 1250, tu: 0, den: 5.6}, bieu: 'thuong', nhin: -1},
      m3: {di: {x: 1180, tu: 0.5, den: 5.6}, bieu: 'thuong', nhin: 1},
      b1: {nhin: 1}, b2: {nhin: -1}, b3: {nhin: -1}, b4: {nhin: -1}}}),
  dungNoi({neo: 'Ông ngồi vào sau tay lái', lech: 3.6, ten: 'dừng xe ngay rìa chợ, trước cửa tiệm cũ', nen: TIEM_CHAY, gio: 'ngay', loc: 'saturate(0.6) sepia(0.2) contrast(0.95)',
    tam: [DONG, 'xe'], phong: [1.0, 1.06],
    doi: {xe: {x: 1560, an: false}, dong: {x: 700, y: 1030, h: 1, an: false}, qg: {an: true}, b1: {an: true}, b2: {an: true}, b3: {an: true}, b4: {an: true}, m1: {an: true}, m2: {an: true}, m3: {an: true}}, nguoi: {dong: {nhin: 1, bieu: 'lo'}, xe: {mo: [[0, 0], [0.5, 1]]}}}),
  diQua({neo: 'Ông bước xuống mở cửa xe', ten: 'quản gia bước xuống mở cửa', nen: TIEM_CHAY, gio: 'ngay', loc: 'saturate(0.6) sepia(0.2) contrast(0.95)',
    tam: [DONG, 'xe'], phong: [1.1, 1.16],
    doi: {qg: {x: 1400, h: -1, an: false}},
    nguoi: {qg: {di: {x: 1250, tu: 0.2, den: 1.4, vao: true}, tayT: [[1.4, 8], [2.0, 50]]}, dong: {nhin: 1, bieu: 'lo'}}}),
  dungNoi({neo: 'Ông bước xuống mở cửa xe', lech: 2.7, ten: 'ông chủ dặn, cô ở bao lâu cũng được', nen: TIEM_CHAY, gio: 'ngay', loc: 'saturate(0.6) sepia(0.2) contrast(0.95)',
    tam: [DONG, 'qg'], phong: [1.25, 1.32], chuyen: {ra: 'den', dai: 1.0},
    nguoi: {qg: {noi: [['Ông bước xuống mở cửa xe', 2.7, 0]], bieu: 'thuong'}, dong: {nhin: 1, bieu: 'lo'}}}),
];
export const Canh3: React.FC = () => <CanhNhip dan={DAN3} nhip={NHIP3} mo={[true, false]} />;

// @@canh 4
// ======================================================================== cảnh 4: tiệm cháy, đôi giày giấy
const NEN4 = {nen: TIEM_CHAY, gio: 'ngay' as const, loc: 'saturate(0.6) sepia(0.2) contrast(0.95)'};
const Nang: React.FC = () => (
  <>
    <Den x={700} y={700} r={260} mau="rgba(255,250,235,0.8)" muc={0.35} seed="n1" />
    <Den x={1150} y={760} r={220} mau="rgba(255,250,235,0.8)" muc={0.3} seed="n2" />
    <Den x={1450} y={650} r={300} mau="rgba(255,250,235,0.7)" muc={0.25} seed="n3" />
  </>
);
const Giay: React.FC = () => <g transform="translate(0 -20) scale(1.0)"><DAO_CU.giayGiayDoi /></g>;
const BuiNang: Them = {loai: 'tro', so: 25, mau: 'rgba(255,250,230,0.8)', seed: 'bui-nang', vung: [500, 300, 1600, 1000]};

// Ký ức: hai người khiêng chiếu cuộn đen thui
const ChieuCuon: React.FC<{x?: number}> = ({x = 0}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-200} y={-12} width={400} height={44} rx={22} fill="#1f1a18" stroke="#1b1414" strokeWidth={6} />
    <ellipse cx={-200} cy={10} rx={14} ry={22} fill="#3a302b" stroke="#1b1414" strokeWidth={5} />
  </g>
);
const KhiengChieu: React.FC<{khung?: boolean}> = ({khung}) => {
  const f = useCurrentFrame();
  const x = khung ? interpolate(f, [0, 130], [560, 1300], clamp) : 0;
  const nx = (d: number) => x + d;
  return (
    <>
      <NguoiPhang x={khung ? nx(-190) : 120} y={khung ? Y : 330} s={khung ? 1.2 : 0.55} vai="dv-dan-lang-nam" seed="kh1" bieu={[[0, 'buon']]} quay={0.5} nhin={1} tayT={30} tayP={30} />
      <NguoiPhang x={khung ? nx(190) : 270} y={khung ? Y : 330} s={khung ? 1.2 : 0.55} vai="dv-dan-lang-nam" seed="kh2" bieu={[[0, 'buon']]} quay={0.5} nhin={1} tayT={30} tayP={30} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={khung ? `translate(${x} ${Y - 150})` : 'translate(200 230) scale(0.45)'}><ChieuCuon /></g>
      </svg>
    </>
  );
};

// Giọt bóng ướt trên đôi giày (keo hồ chưa khô)
const BongUot: React.FC<ThemCtx> = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[[-260, -40, 70, 18], [-80, -110, 60, 14], [130, -70, 90, 20], [260, -20, 50, 12]].map(([dx, dy, rx, ry], k) => (
        <ellipse key={k} cx={960 + dx} cy={620 + dy} rx={rx} ry={ry} fill="#fff" opacity={0.18 + 0.22 * Math.max(0, Math.sin(f / 9 + k * 1.7))} transform={`rotate(-18 ${960 + dx} ${620 + dy})`} />
      ))}
    </svg>
  );
};

const DAN4: DanCanh = {
  ...NEN4, y: 1030, s: 1.2, sau: <Nang />, vienSang: 'rgba(255,255,255,0.3)',
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: -150, lat: true, h: 1, an: true},
    hanh: {vai: 'dv-co-gai-lang', x: 1130, h: -1, ma: 0.9, an: true, phu: true},
    dl: {vai: 'dv-dan-lang-nu', x: 1950, y: 1055, an: true, phu: true},
  },
  vat: {
    giay: {C: Giay, x: 980, y: 1045, an: true},
  },
};
const COCUOI = [NEN4];
void COCUOI;
const vatGiay = (x: number, y: number, s: number, xoay = 0): VatCanh => ({loai: 'dao', ten: 'giayGiayDoi', x, y, s, xoay, bong: true});

export const NHIP4: Nhip[] = [
  diQua({neo: 'Tiệm hàng mã nhà tôi', ten: 'tới rìa chợ', tam: [800, 640], tam1: [900, 640], phong: [1.0, 1.06],
    nguoi: {dong: {di: {x: 620, tu: 0.2, den: 3.0, vao: true}}}, them: [BuiNang]}),
  dungNoi({neo: 'Mái đã sập một nửa', ten: 'mái sập, tường đen', tam: [900, 640], tam1: [900, 360], phong: [1.3, 1.45],
    nguoi: {dong: {nhin: 0.6, nhinY: -1}}, them: [BuiNang]}),
  dungNoi({neo: 'Bên trong cỏ mọc', ten: 'cỏ cao đến đầu gối', tam: [1000, 900], phong: [1.5, 1.6], an: [DONG], them: [BuiNang]}),
  dungNoi({neo: 'Ánh mặt trời xuyên', ten: 'nắng qua lỗ thủng mái', tam: [DONG], phong: [1.0, 1.1],
    nguoi: {dong: {nhin: 0.4, nhinY: -1, bieu: 'lo'}}, them: [BuiNang, {loai: 'tro', so: 30, seed: 'nang2', mau: 'rgba(255,255,255,0.9)', vung: [600, 300, 1500, 1000]}]}),
  dungNoi({neo: 'Tôi đứng ở ngưỡng cửa', ten: 'đứng ở ngưỡng cửa', tam: [DONG], phong: [1.3, 1.4],
    nguoi: {dong: {nhin: 1, nhinY: 0, bieu: 'buon'}}, them: [BuiNang]}),
  hoiUc({kieu: 'bong', neo: 'Mười năm trước', ten: 'mười năm trước, chính chỗ này', ...NEN4, quanh: DONG, tam: [DONG], phong: [1.25, 1.32], dx: 260, dy: -300, r: 190,
    noi: <KhiengChieu />, tuBong: 0.5, nguoi: {dong: {nhin: 1, bieu: 'buon'}}}),
  hoiUc({kieu: 'khung', neo: 'Mười năm trước', lech: 3.4, ten: 'khiêng chiếu cuộn đen thui', nenKy: TIEM_CHAY, canh: <KhiengChieu khung />, tam: [960, 640], phong: [1.0, 1.08]}),
  dungNoi({neo: 'Rồi tôi cúi xuống', ten: 'cúi xuống', tam: [DONG], phong: [1.15, 1.2],
    doi: {dong: {tu: 'xom', x: 700}},
    nguoi: {dong: {cui: [[0, 0], [0.8, 1]], nhin: 1, nhinY: 0.9}}, them: [BuiNang]}),
  dungNoi({neo: 'Trên bậc cửa cháy xém', ten: 'đôi giày trên bậc cửa', tam: [DONG, 'giay'], phong: [1.2, 1.35],
    doi: {dong: {tu: 'xom', x: 700}, giay: {an: false}},
    nguoi: {dong: {nhin: 1, nhinY: 0.7, bieu: 'lo'}, giay: {mo: [[0, 0], [0.7, 1]]}}, them: [BuiNang]}),
  canVat({neo: 'Giày giấy', ten: 'giày giấy cận', ...{nen: TIEM_CHAY}, phong: [1.0, 1.08], tam: [960, 560],
    vat: [vatGiay(960, 700, 6)], them: [BuiNang]}),
  canVat({neo: 'Bé xíu', ten: 'bé xíu, đỏ tươi', nen: TIEM_CHAY, phong: [1.1, 1.25], tam: [1000, 560],
    vat: [vatGiay(900, 740, 8, -6)], them: [BuiNang]}),
  canVat({neo: 'Keo hồ còn chưa khô', ten: 'bóng ướt của keo hồ', nen: TIEM_CHAY, phong: [1.0, 1.1], tam: [960, 560],
    vat: [vatGiay(960, 700, 7.5, 4)], them: [BuiNang, {loai: 'C', C: BongUot, lop: 'may'}]}),
  dungNoi({neo: 'Có người vừa làm xong', ten: 'ai vừa đặt xuống', tam: [DONG, 'giay'], phong: [1.15, 1.25],
    nguoi: {dong: {liec: [[0, 0.9], [1.0, -0.9], [2.0, 0.9]], nhinY: 0.2, bieu: 'lo'}}, them: [BuiNang]}),
  canMat({neo: 'Dân làm hàng mã đều biết', ten: 'dân làm hàng mã đều biết', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'lo', nhin: 1, nhinY: 0.3}}}),
  canVat({neo: 'Giày giấy cỡ này', ten: 'chỉ đốt cho người con gái đã khuất', nen: TIEM_CHAY, phong: [1.0, 1.12], tam: [960, 560],
    vat: [vatGiay(960, 700, 6.5)], them: [{loai: 'den', x: 960, y: 640, r: 560, mau: 'rgba(120,170,255,0.55)', muc: 0.4, seed: 'giay-lanh'}, {loai: 'mach', nhip: 40}]}),
  dungNoi({neo: 'Và nó được đặt đúng chỗ', ten: 'đúng chỗ, đúng hướng', tam: [DONG, 'giay'], phong: [1.2, 1.35], them: [BuiNang],
    nguoi: {dong: {nhin: 1, nhinY: 0.6}}}),
  dungNoi({neo: 'Và nó được đặt đúng chỗ', lech: 3.2, ten: 'mũi giày quay vào tiệm', tam: [900, 960], tam1: [1100, 860], phong: [1.5, 1.5], an: [DONG], them: [BuiNang]}),
  dungNoi({neo: 'Và nó được đặt đúng chỗ', lech: 5.4, ten: 'như cô gái đứng ngoài cửa', tam: [DONG, 'giay'], phong: [1.15, 1.22],
    doi: {hanh: {an: false}},
    nguoi: {hanh: {nhin: -1, bieu: 'buon'}, dong: {nhin: 1, nhinY: 0.6}}, them: [BuiNang]}),
  dungNoi({neo: 'Tôi nhìn quanh chợ', ten: 'nhìn quanh chợ vắng', tam: [DONG], phong: [1.1, 1.2],
    doi: {hanh: {an: true}, dong: {tu: 'dung', x: 700}},
    nguoi: {dong: {liec: [[0, 1.0], [0.9, -1.0], [1.8, 0.8]], bieu: 'lo'}}, them: [BuiNang]}),
  dungNoi({neo: 'Cả dãy hàng nước', ten: 'dãy hàng nước đóng cửa', nen: 'cho', gio: 'ngay', tam: [DONG], phong: [1.0, 1.06],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}}}),
  dungNoi({neo: 'Mười năm nay', ten: 'kiêng nhắc đến cái tiệm', tam: [DONG], phong: [1.2, 1.28],
    nguoi: {dong: {nhin: 1, nhinY: 0, bieu: 'buon'}}, them: [BuiNang]}),
  diQua({neo: 'Mười năm nay', lech: 2.7, ten: 'người trấn đi ngang, không nhìn', tam: [DONG, 'giay'], phong: [1.0, 1.06],
    doi: {dl: {an: false, x: 1950}},
    nguoi: {dl: {di: {x: -250, tu: 0.1, den: 2.7}, nhinY: 0.5}, dong: {nhin: 1, nhinY: 0.5}}, them: [BuiNang]}),
  canMat({neo: 'Không ai dám đặt', ten: 'không ai dám đặt gì ở đây', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'so', nhin: 1, nhinY: 0.4}}}),
  canVat({neo: 'Thế mà đôi giày mới', ten: 'như đã nằm từ lâu', nen: TIEM_CHAY, phong: [1.0, 1.2], tam: [960, 560],
    vat: [vatGiay(960, 700, 6.8)], them: [BuiNang, {loai: 'mach', nhip: 36}]}),
  dungNoi({neo: 'Thế mà đôi giày mới', lech: 1.8, ten: 'trước đôi giày', tam: [DONG, 'giay'], phong: [1.05, 1.1],
    doi: {dong: {tu: 'xom', x: 700}}, nguoi: {dong: {nhin: 1, nhinY: 0.6, bieu: 'lo'}}, them: [BuiNang]}),
];
export const Canh4: React.FC = () => <CanhNhip dan={DAN4} nhip={NHIP4} mo={[false, false]} />;
// Trạng thái cuối cảnh 4: Đồng ngồi xổm trước đôi giày (cảnh 5 đi tiếp từ đây)
export const DAN_CUOI_CANH4 = ketThuc(DAN4, NHIP4);
void hoiUc; void clamp; void ease; void diQua;
