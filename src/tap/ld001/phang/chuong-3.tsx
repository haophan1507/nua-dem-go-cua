// Chương 3 ld001 bản nét phẳng: cảnh 8–10, chữ cha trong kiệu, hồi ức đốt đồ và ba tiếng rung.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {Den, HoiTho, Lua, Tro, Vat} from '../../../hoat-hinh/hieu-ung';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {DenDau, DonDatHang, GayKheu, QuangDenDau, ToCatHangMa} from '../../../hoat-hinh/phang/dao-cu';
import {KhoaCua} from '../../../hoat-hinh/phang/hieu-ung-phang';
import {CanhNhip, useNhip, type DanCanh, type Nhip, type Noi, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';

const DONG = 'dong';
const QG = 'qg';
const KIEU = 'kieu';
const Y = 1010;
const LOC = 'blur(1.4px) saturate(0.78) contrast(0.92)';
const NEN_KHO = 'kho/nen/nen-kho-dem.webp';
const NEN_TIEM_KY = 'kho/nen/nen-tiem-hang-ma-dem.webp';
const KHO = {nen: NEN_KHO, gio: 'dem' as const, loc: LOC};
const DEN_TREN: Them = {loai: 'den', x: 960, y: 240, r: 730, mau: 'rgba(255,165,65,0.85)', muc: 0.55, seed: 'kho-tren-c3'};
const KIEU_DO: Them = {loai: 'den', x: 1300, y: 760, r: 520, mau: 'rgba(230,40,30,0.5)', muc: 0.35, seed: 'kho-do-c3'};
const DEN_CAM: Them = {loai: 'den', x: 930, y: 760, r: 400, mau: 'rgba(255,170,70,0.9)', muc: 0.5, seed: 'den-cam-c3'};

const DongGiay: React.FC = () => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((k) => (
      <rect key={k} x={-120 + (k % 2) * 10} y={-22 * (k + 1)} width={240} height={24} rx={3} fill={k % 2 ? '#d9d6cf' : '#c9c5bb'} stroke="#1b1414" strokeWidth={5}
        transform={`rotate(${(k % 3 - 1) * 2} 0 ${-22 * k})`} />
    ))}
  </g>
);
const DenTrenGiay: React.FC = () => <g transform="scale(1.2)"><QuangDenDau r={230} seed="den-tren-giay" /><DenDau seed="den-tren-giay" /></g>;

const HoiThoDong: React.FC = () => {
  const {at} = useNhip();
  return <HoiTho x={1035} y={675} tu={at(0)} chuKy={2.2} />;
};
const ThemHoiTho: Them = {loai: 'C', C: HoiThoDong, lop: 'may'};

// Hơi thở của tấm màn: một mảng lụa phồng rồi xẹp, không tạo thành người rõ trong kiệu.
const ManTho: React.FC = () => {
  const f = useCurrentFrame();
  const k = (Math.sin(f / 11) + 1) / 2;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <ellipse cx={1300} cy={650} rx={85 + k * 24} ry={145 + k * 16} fill="#a3262c" opacity={0.1 + k * 0.16} />
      <path d={`M 1240 510 Q ${1320 + k * 30} 650 1245 790`} fill="none" stroke="#d54a4c" strokeWidth={7} opacity={0.2 + k * 0.25} />
    </svg>
  );
};
const ThemManTho: Them = {loai: 'C', C: ManTho, lop: 'may'};

// Cận bàn tay tròn áp lên màn hoặc khung gỗ; không vẽ ngón vì ngón không phải chi tiết của nhịp này.
const TayApMan: React.FC<{go?: boolean}> = ({go = false}) => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={1920} height={1080} fill={go ? '#513221' : '#7e1d25'} />
      {go ? (
        <>
          <path d="M 240 0 V 1080 M 740 0 V 1080 M 1280 0 V 1080 M 1740 0 V 1080" stroke="#251812" strokeWidth={22} />
          <path d="M 260 0 V 1080 M 760 0 V 1080 M 1300 0 V 1080" stroke="#91603a" strokeWidth={7} opacity={0.45} />
        </>
      ) : (
        <>
          <path d="M 0 160 Q 500 260 960 150 T 1920 170 M 0 760 Q 480 640 960 770 T 1920 730" fill="none" stroke="#b83a40" strokeWidth={22} opacity={0.55} />
          <path d="M 0 80 H 1920" stroke="#d1a33d" strokeWidth={12} opacity={0.65} />
        </>
      )}
    </svg>
    <TayTronCan x={850} y={585} s={1.05} xoay={12} da="#f5d5b8" mauTay="#2e3452" seed={go ? 'tay-ap-go' : 'tay-ap-man'} />
  </>
);

// Lót kiệu và chữ son đều vẽ bằng code. Chế độ hienDan dùng khi Đồng vừa đưa đèn tới soi.
const ChuSon: React.FC<{hienDan?: boolean; dongCuoi?: boolean}> = ({hienDan = false, dongCuoi = false}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const hien = (t: number) => interpolate(f, [t, t + 24], [0, 1], {...clamp, easing: ease});
  const a1 = hienDan ? hien(atCanh('Dòng chữ hiện ra')) : 1;
  const a2 = hienDan ? hien(atCanh('Đốt hàng mã phải')) : 1;
  const a3 = dongCuoi ? hien(atCanh('Đồng, đừng đốt')) : 0;
  const a4 = dongCuoi ? hien(atCanh('Chừa lại cho cha')) : 0;
  return (
    <div style={{position: 'absolute', left: 210, top: 110, width: 1500, height: 850, rotate: '-2deg', background: '#6f171d', border: '12px solid #1b1414', boxShadow: '0 25px 70px rgba(0,0,0,0.6)', fontFamily: chuTay}}>
      <div style={{position: 'absolute', left: 70, top: 75, width: 1360, height: 700, background: 'linear-gradient(155deg, #d2b78e, #b4946b)', border: '8px solid #9d2a2d', boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 145, top: 165, width: 1210, color: '#951c18', fontSize: 65, fontWeight: 600, lineHeight: 1.35, opacity: a1}}>Đốt hàng mã phải đốt cho hết.</div>
      <div style={{position: 'absolute', left: 145, top: 320, width: 1210, color: '#951c18', fontSize: 65, fontWeight: 600, lineHeight: 1.35, opacity: a2}}>Chừa lại một mảnh là chừa lại một đường về.</div>
      <div style={{position: 'absolute', left: 185, top: 565, width: 1120, color: '#851916', fontSize: 54, fontWeight: 600, lineHeight: 1.25, rotate: '-1deg', opacity: a3}}>Đồng, đừng đốt.</div>
      <div style={{position: 'absolute', left: 185, top: 665, width: 1120, color: '#851916', fontSize: 54, fontWeight: 600, lineHeight: 1.25, rotate: '1deg', opacity: a4}}>Chừa lại cho cha.</div>
    </div>
  );
};

// Trước khi nhấc đèn chỉ thấy lớp lót tối và vài nét chìm, chưa đọc rõ chữ.
const ManLotToi: React.FC = () => (
  <div style={{position: 'absolute', left: 250, top: 160, width: 1420, height: 740, rotate: '-2deg', background: '#60171b', border: '12px solid #1b1414'}}>
    <div style={{position: 'absolute', inset: 70, background: '#796149', border: '7px solid #7f2628'}}>
      <svg width={1280} height={600} style={{opacity: 0.2}}>
        <path d="M 100 150 Q 350 90 620 155 T 1140 135 M 100 330 Q 420 270 730 340 T 1150 310" fill="none" stroke="#4e1715" strokeWidth={14} strokeLinecap="round" />
      </svg>
    </div>
  </div>
);

// Đèn được nhấc từ đống giấy bạc rồi đi cùng Đồng về phía kiệu trong một nhịp liền.
const NhacDen: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 12, 72], [330, 330, 930], {...clamp, easing: ease});
  const y = interpolate(f, [0, 12, 72], [860, 790, 720], {...clamp, easing: ease});
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g transform={`translate(${x} ${y}) scale(1.2)`}><QuangDenDau r={250} seed="den-nhac" /><DenDau seed="den-nhac" /></g>
    </svg>
  );
};

const GiotNuocMat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {[0, 1].map((k) => {
        const y = 540 + ((f * 1.7 + k * 55) % 130);
        const o = Math.sin(Math.PI * ((f * 1.7 + k * 55) % 130) / 130);
        return <path key={k} d={`M ${915 + k * 90} ${y - 25} Q ${905 + k * 90} ${y - 5} ${915 + k * 90} ${y + 8} Q ${925 + k * 90} ${y - 5} ${915 + k * 90} ${y - 25} Z`} fill="#b9d9e8" opacity={o * 0.72} />;
      })}
    </svg>
  );
};
const ThemNuocMat: Them = {loai: 'C', C: GiotNuocMat, lop: 'man'};

const CuaKhoa: React.FC<{xoay?: boolean}> = ({xoay = false}) => {
  const {at} = useNhip();
  const t = xoay ? at('Chìa xoay hai vòng') : -1;
  return <AbsoluteFill style={{left: -96, top: -54}}><KhoaCua xoayTu={t} xoayDen={t < 0 ? -1 : t + 45} /></AbsoluteFill>;
};

// ======================================================================== cảnh 8: trở lại kho, soi chữ cha
const DAN8: DanCanh = {
  ...KHO, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 1000, lat: true, h: 1},
    qg: {vai: 'dv-quan-gia', x: 1480, h: -1, an: true, phu: true},
  },
  vat: {
    kieu: {src: 'ld001/kieu-hoa.webp', x: 1300, y: Y, cao: 640, bong: 820, loc: 'brightness(0.85) saturate(0.9)'},
    giayBac: {C: DongGiay, x: 330, y: Y},
    denBan: {C: DenTrenGiay, x: 330, y: Y - 149},
  },
};

// @@canh 8
export const NHIP8: Nhip[] = [
  dungNoi({neo: 'Còn lúc này, tôi vẫn đứng', ten: 'tay áp lên màn cháy xém', tam: [DONG, KIEU], phong: [1.12, 1.2],
    nguoi: {dong: {nhin: 1, tayP: 85, bieu: 'buon'}, kieu: {xoay: -1.2}}, them: [DEN_TREN, KIEU_DO, ThemHoiTho]}),
  canVat({neo: 'Còn lúc này, tôi vẫn đứng', lech: 3.4, ten: 'cận tay trên tấm màn', nen: NEN_KHO, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <TayApMan />}], them: [ThemHoiTho]}),
  dungNoi({neo: 'Chiếc kiệu cháy dở nghiêng', ten: 'kiệu nghiêng như đang nghe', tam: [DONG, KIEU], phong: [1.08, 1.16],
    nguoi: {dong: {nhin: 1, tayP: 85}, kieu: {xoay: [[0, 0], [1.2, -1.8]]}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Từ lúc tôi nói câu ấy', ten: 'không còn tiếng ho', an: [DONG], tam: [1300, 620], phong: [1.45, 1.55],
    them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Nhưng tấm màn dưới tay', ten: 'màn nhấp nhô như lồng ngực', tam: [DONG, KIEU], phong: [1.18, 1.28], cang: true,
    nguoi: {dong: {nhin: 1, tayP: 85, bieu: 'so'}, kieu: {rung: [[0.4, 45, 0.35], [2.1, 45, 0.35]]}}, them: [DEN_TREN, KIEU_DO, ThemManTho]}),
  canMat({neo: 'Hai ngày sau cuộc gặp', ten: 'vẫn chưa biết vì sao', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN]}),
  canMat({neo: 'Hôm đó tôi nhận lời', ten: 'nhận lời vì đơn ngón út', ai: DONG, phong: [2.0, 2.1],
    nguoi: {dong: {bieu: 'lo', nhin: 1, nhinY: 0.4}}, them: [DEN_TREN]}),
  canMat({neo: 'Tôi nghĩ, mình làm thợ', ten: 'tự tìm cách lý giải', ai: DONG, phong: [2.0, 2.1],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN]}),
  canVat({neo: 'Có thể họ chọn cô dâu', ten: 'có thể chỉ vì khớp áo cưới', nen: NEN_KHO, phong: [1.0, 1.06],
    vat: [{loai: 'dao', ten: <DonDatHang />, x: 960, y: 820, s: 4.5}], them: [DEN_TREN]}),
  canMat({neo: 'Có thể là trùng hợp', ten: 'có thể là trùng hợp', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'lo', nhin: 1}}, them: [DEN_TREN]}),
  canMat({neo: 'Tôi nghĩ đủ thứ', ten: 'tránh nghĩ điều đáng sợ nhất', ai: DONG, phong: [2.08, 2.22], cang: true,
    nguoi: {dong: {bieu: 'so', nhin: 1, moHoi: true}}, them: [DEN_TREN]}),
  dungNoi({neo: 'Chiều nay quản gia đưa xe', ten: 'quản gia đưa xe đến', tam: [DONG, QG], phong: [1.05, 1.12],
    doi: {qg: {an: false}}, nguoi: {dong: {nhin: 1}, qg: {nhin: -1}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Ông chủ muốn cô xem', ten: 'mời xem kiệu cũ để dựng mẫu', tam: [DONG, QG], phong: [1.2, 1.3],
    nguoi: {qg: {noi: ['Ông chủ muốn cô xem'], nhin: -1}, dong: {nhin: 1}}, them: [DEN_TREN, KIEU_DO]}),
  diQua({neo: 'Tôi theo ông ta xuyên', ten: 'qua sân hành lang xuống kho', nen: 'kho/nen/nen-san-dinh-dem.webp', gio: 'dem', loc: LOC, phong: [1.0, 1.05],
    doi: {kieu: {an: true}, giayBac: {an: true}, denBan: {an: true}, dong: {x: 500}, qg: {x: 950}},
    nguoi: {qg: {di: {x: 1450, tu: 0.1, den: 5.7}, nhin: 1}, dong: {di: {x: 1050, tu: 0.3, den: 5.8}, nhin: 1}},
    them: [{loai: 'tro', so: 16, mau: 'rgba(190,190,200,0.35)', seed: 'buoc-dem', vung: [200, 500, 1800, 1000]}]}),
  canVat({neo: 'Kho nằm ở sau nhà', ten: 'tường dày cửa nhỏ khóa to', nen: NEN_KHO, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <CuaKhoa />}]}),
  dungNoi({neo: 'Cô cứ xem cho kỹ', ten: 'khóa lại cho khỏi bị làm phiền', tam: [DONG, QG], phong: [1.16, 1.26],
    doi: {kieu: {an: false}, giayBac: {an: false}, denBan: {an: false}, dong: {x: 1000}, qg: {x: 1480}},
    nguoi: {qg: {noi: ['Cô cứ xem cho kỹ', 'Tôi khóa lại cho cô'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Cửa khép', ten: 'cửa khép chìa xoay hai vòng', nen: NEN_KHO, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <CuaKhoa xoay />}], them: [{loai: 'chu', chu: 'cạch... cạch...', tu: 'Chìa xoay hai vòng', x: 1370, y: 300, co: 62, mau: '#d7cdb8'}]}),
  dungNoi({neo: 'Giờ tôi đứng trong kho', ten: 'không phải khóa vì lịch sự', tam: [DONG, KIEU], phong: [1.15, 1.26], cang: true,
    doi: {qg: {an: true}}, nguoi: {dong: {nhin: 1, bieu: 'so', moHoi: true}}, them: [DEN_TREN, KIEU_DO, {loai: 'mach', nhip: 34}]}),
  diQua({neo: 'Tôi hít một hơi thật sâu', ten: 'hít khét thuốc lào rồi bước vòng', tam: [DONG, KIEU], phong: [1.08, 1.16],
    nguoi: {dong: {di: {x: 1080, tu: 0.8, den: 3.4}, ngui: [[0, 1.6]], nhin: 1}},
    them: [DEN_TREN, KIEU_DO, {loai: 'mui', tu: 0.1, den: 1.8, x0: 1260, y0: 690, x1: 940, y1: 680, mau: 'rgba(205,180,130,0.55)', day: 5, so: 2, bien: 18, mo: 0.65}]}),
  dungNoi({neo: 'Chiếc kiệu cháy mất bên phải', ten: 'mất nửa bên phải', an: [DONG], tam: [1450, 640], tam1: [1330, 620], phong: [1.4, 1.5], them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Phần bên trái còn nguyên', ten: 'khung son màn đỏ tua vàng', an: [DONG], tam: [1080, 640], tam1: [1180, 570], phong: [1.45, 1.6], them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Phần bên phải đen thui', ten: 'nan cháy giấy cuộn như vỏ cây', an: [DONG], tam: [1520, 560], tam1: [1420, 680], phong: [1.5, 1.7], them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Giữa hai nửa', ten: 'ranh giới cháy như đường dao', an: [DONG], tam: [1300, 520], tam1: [1300, 700], phong: [1.75, 1.85], them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Nửa còn lành', ten: 'nhận nét vót nan của cha', an: [DONG], tam: [1120, 520], tam1: [1220, 600], phong: [1.85, 1.95], them: [DEN_TREN, KIEU_DO]}),
  canMat({neo: 'Nửa còn lành', lech: 4.4, ten: 'nhận đường cong mái kiệu của cha', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Tôi đặt tay lên khung gỗ', ten: 'đặt tay lên khung ấm', tam: [DONG, KIEU], phong: [1.2, 1.3],
    nguoi: {dong: {nhin: 1, tayP: 82, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Nó ấm', ten: 'ấm như con vật đang sống', nen: NEN_KHO, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <TayApMan go />}], them: [{loai: 'mach', nhip: 36}]}),
  dungNoi({neo: 'Tôi cúi xuống', ten: 'cúi xuống dưới nếp màn', tam: [DONG, KIEU], phong: [1.08, 1.16],
    doi: {dong: {tu: 'xom', x: 1050}}, nguoi: {dong: {nhin: 1, nhinY: 0.8, tayP: 65}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Dưới nếp màn lụa đỏ', lech: 0.3, ten: 'vén nếp màn phía trong', tam: [DONG, KIEU], phong: [1.22, 1.32],
    nguoi: {dong: {nhin: 1, nhinY: 0.8, tayP: [[0, 65], [1.4, 92]], bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Dưới nếp màn lụa đỏ', lech: 4.2, ten: 'lớp lót tối có nét chìm', nen: NEN_KHO, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <ManLotToi />}], them: [DEN_TREN]}),
  canMat({neo: 'Nét bút ấy tôi nhận ra', ten: 'nhận nét bút như giọng nói', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.6}}, them: [DEN_TREN]}),
  canMat({neo: 'Cha tôi dùng bút son', ten: 'nét cuối kéo dài hơn người ta', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.6}}, them: [DEN_TREN]}),
  diQua({neo: 'Tôi nhấc ngọn đèn dầu', ten: 'nhấc đèn từ giấy bạc đưa lại gần', tam: DONG, phong: [1.05, 1.14],
    doi: {dong: {tu: 'dung', x: 500}, denBan: {an: true}},
    nguoi: {dong: {di: {x: 1050, tu: 0.4, den: 2.4}, tayT: 105, nhin: 1}}, giua: <NhacDen />, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Dòng chữ hiện ra', ten: 'đèn soi từng chữ một', nen: NEN_KHO, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <ChuSon hienDan />}], them: [{loai: 'den', x: 480, y: 420, r: 620, mau: 'rgba(255,175,75,0.85)', muc: 0.55, seed: 'soi-chu'}]}),
  canVat({neo: 'Đốt hàng mã phải', ten: 'đốt hàng mã phải đốt cho hết', nen: NEN_KHO, phong: [1.02, 1.06],
    vat: [{loai: 'node', node: <ChuSon hienDan />}]}),
  canVat({neo: 'Chừa lại một mảnh', ten: 'chừa một mảnh là chừa đường về', nen: NEN_KHO, phong: [1.02, 1.08],
    vat: [{loai: 'node', node: <ChuSon hienDan />}], them: [{loai: 'mach', nhip: 38}]}),
  canMat({neo: 'Tôi đọc nó, và tôi bật khóc', ten: 'Đồng bật khóc', ai: DONG, phong: [2.0, 2.14],
    doi: {dong: {cam: {T: 'denDau'}}}, nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.5}}, them: [DEN_CAM, ThemNuocMat]}),
];
export const Canh8: React.FC = () => <CanhNhip dan={DAN8} nhip={NHIP8} mo={[false, false]} />;

// ======================================================================== cảnh 9: cha đốt đồ năm Đồng sáu tuổi
const ChaDot: React.FC<{chaNoi?: Noi[]; beNoi?: Noi[]; chiLua?: boolean}> = ({chaNoi = [], beNoi = [], chiLua = false}) => {
  const {noi: docNoi} = useNhip();
  return (
    <>
      <Vat src="kho/dc/bang-08-3.webp" x={1400} y={1075} cao={230} bong={300} />
      <Lua x={1400} y={895} rong={150} seed="chau-hoi-uc" />
      <Tro so={20} seed="tan-hoi-uc" vung={[1260, 400, 1540, 890]} mau="rgba(255,190,110,0.9)" />
      {!chiLua ? (
        <>
          <NguoiPhang x={1120} y={1030} s={1.2} vai="dv-dan-ong-gay" seed="cha-dot" quay={0.7} nhin={1} nhinY={0.4} bieu={[[0, 'buon']]}
            tayP={58} cam={{P: <g transform="rotate(120)"><GayKheu /></g>}} noi={chaNoi.map(docNoi)} />
          <NguoiPhang x={560} y={1030} s={1.2} vai="dv-be-gai" tu="xom" seed="be-sau-tuoi" quay={0.55} nhin={1} nhinY={0.2} bieu={[[0, 'lo']]}
            tayT={35} tayP={35} noi={beNoi.map(docNoi)} />
        </>
      ) : null}
    </>
  );
};

const DAN9: DanCanh = {
  ...KHO, y: Y, s: 1.2,
  nguoi: {dong: {vai: 'dv-co-gai-tre', x: 1000, lat: true, h: 1, cam: {T: 'denDau'}}},
  vat: {kieu: {src: 'ld001/kieu-hoa.webp', x: 1300, y: Y, cao: 640, bong: 820, loc: 'brightness(0.85) saturate(0.9)'}},
};

// @@canh 9
export const NHIP9: Nhip[] = [
  canMat({neo: 'Không phải vì chữ', ten: 'không phải vì dòng chữ', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_CAM, ThemNuocMat]}),
  hoiUc({kieu: 'khung', neo: 'Mà vì tôi nhớ cái buổi chiều', ten: 'buổi chiều năm sáu tuổi', nenKy: NEN_TIEM_KY, canh: <ChaDot />, tam: [960, 650], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Mà vì tôi nhớ cái buổi chiều', lech: 4.0, ten: 'bé hỏi sao phải đốt hết', nenKy: NEN_TIEM_KY,
    canh: <ChaDot beNoi={['Mà vì tôi nhớ cái buổi chiều']} />, tam: [620, 760], phong: [1.35, 1.45]}),
  hoiUc({kieu: 'khung', neo: 'Ông đang đốt cho một bà cụ', ten: 'cha khều giấy trong chậu lửa', nenKy: NEN_TIEM_KY, canh: <ChaDot />, tam: [1120, 680], phong: [1.08, 1.16]}),
  hoiUc({kieu: 'khung', neo: 'Ông đang đốt cho một bà cụ', lech: 3.5, ten: 'khều từng mẩu giấy còn sót', nenKy: NEN_TIEM_KY, canh: <ChaDot />, tam: [1370, 790], phong: [1.45, 1.58]}),
  hoiUc({kieu: 'khung', neo: 'Ông nói: con ạ', ten: 'chừa mảnh họ nghĩ còn đường', nenKy: NEN_TIEM_KY,
    canh: <ChaDot chaNoi={['Ông nói: con ạ']} />, tam: [1100, 650], phong: [1.22, 1.32]}),
  hoiUc({kieu: 'khung', neo: 'Họ sẽ ở lại, không đi', ten: 'ở lại người ta khổ', nenKy: NEN_TIEM_KY,
    canh: <ChaDot chaNoi={['Họ sẽ ở lại, không đi', 'Mà ở lại, người ta khổ']} />, tam: [1100, 650], phong: [1.3, 1.4]}),
  hoiUc({kieu: 'khung', neo: 'Tôi nhớ mình hỏi', ten: 'bé hỏi ở lại thì sao', nenKy: NEN_TIEM_KY,
    canh: <ChaDot beNoi={['Tôi nhớ mình hỏi']} />, tam: [620, 760], phong: [1.4, 1.5]}),
  hoiUc({kieu: 'khung', neo: 'Ông nói: không sao cả', ten: 'nếu có người ở lại với họ', nenKy: NEN_TIEM_KY,
    canh: <ChaDot chaNoi={['Ông nói: không sao cả']} />, tam: [1100, 650], phong: [1.25, 1.35]}),
  hoiUc({kieu: 'khung', neo: 'Tôi nhớ cha tôi nói câu ấy', ten: 'cha nói mà không nhìn con', nenKy: NEN_TIEM_KY, canh: <ChaDot />, tam: [1120, 650], phong: [1.2, 1.3]}),
  hoiUc({kieu: 'khung', neo: 'Ông nhìn ngọn lửa', ten: 'cha chỉ nhìn ngọn lửa', nenKy: NEN_TIEM_KY, canh: <ChaDot />, tam: [1260, 700], tam1: [1300, 740], phong: [1.55, 1.65]}),
  canMat({neo: 'Sau này nghĩ lại', ten: 'lời kể nhìn lại câu của cha', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_CAM]}),
  canVat({neo: 'Cha nói cho chính mình', ten: 'câu ấy cha nói cho chính mình', nen: NEN_KHO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <ChuSon />}], them: [DEN_CAM]}),
];
export const Canh9: React.FC = () => <CanhNhip dan={DAN9} nhip={NHIP9} mo={[false, false]} />;

// ======================================================================== cảnh 10: dòng cầu xin, ba tiếng rung, bóng ngoài kho
// Người đàn ông chưa rõ mặt đi qua ngoài kho: khe cửa sáng, bóng người lướt qua khe và đổ dài trên sàn vào tới giữa kho.
const BongQuaKhe: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh('Ngoài kho, có tiếng chân');
  const b = atCanh('Tiếng chân đi xa') + 30;
  const x = interpolate(f, [a, a + 45, b - 45, b], [30, 150, 185, 330], {...clamp, easing: ease}); // tới khe, đứng lại nói, rồi đi
  const o = interpolate(f, [a - 10, a, b, b + 20], [0, 0.9, 0.9, 0], {...clamp, easing: ease});
  const che = interpolate(x, [80, 130, 200, 250], [0, 1, 1, 0], clamp); // người đang che khe
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 260, width: 100, height: 760, background: 'linear-gradient(180deg, rgba(255,195,120,0.2), rgba(255,195,120,0.95) 45%, rgba(255,195,120,0.45))', filter: 'blur(2px)', opacity: o}} />
      <div style={{position: 'absolute', inset: 0, opacity: o * 0.85, clipPath: 'polygon(120px 1000px, 220px 1000px, 1150px 1080px, 520px 1080px)', background: 'rgba(255,185,105,0.5)', filter: 'blur(3px)'}} />
      <div style={{position: 'absolute', inset: 0, opacity: o * che, clipPath: `polygon(${x + 10}px 1000px, ${x + 60}px 1000px, ${x * 2 + 640}px 1080px, ${x * 2 + 420}px 1080px)`, background: 'rgba(10,6,4,0.85)', filter: 'blur(4px)'}} />
      <div style={{position: 'absolute', inset: 0, clipPath: 'inset(250px 1700px 40px 120px)', filter: 'brightness(0)', opacity: o}}>
        <NguoiPhang x={x} y={1010} s={1.2} vai="dv-dan-ong-trung-nien" seed="bong-nguoi-la" quay={0.5} nhin={1} />
      </div>
    </AbsoluteFill>
  );
};
// Cận mặt Đồng: tay nhân vật nét phẳng không với tới miệng, nên vẽ bàn tay tròn che miệng ở lớp màn (mặt nằm ở tâm khung khi cận).
const TayBitMieng: React.FC = () => {
  const f = useCurrentFrame();
  const len = interpolate(f, [0, 8], [140, 0], {...clamp, easing: ease});
  return <TayTronCan x={985 + len * 0.6} y={640 + len} s={0.34} xoay={-38} run tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="bit-mieng" />;
};
const ThemBitMieng: Them = {loai: 'C', C: TayBitMieng, lop: 'man'};
const ThemBongThay: Them = {loai: 'C', C: BongQuaKhe, lop: 'may'};

const DAN10: DanCanh = {
  ...KHO, y: Y, s: 1.2,
  nguoi: {dong: {vai: 'dv-co-gai-tre', x: 1000, lat: true, h: 1, cam: {T: 'denDau'}}},
  vat: {
    kieu: {src: 'ld001/kieu-hoa.webp', x: 1300, y: Y, cao: 640, bong: 820, loc: 'brightness(0.85) saturate(0.9)'},
    giayBac: {C: DongGiay, x: 330, y: Y},
  },
};

// @@canh 10
export const NHIP10: Nhip[] = [
  dungNoi({neo: 'Tôi lau mặt', ten: 'lau mặt rồi đọc tiếp', tam: [DONG, KIEU], phong: [1.16, 1.24],
    nguoi: {dong: {bieu: 'buon', tayP: [[0, 145], [1.1, 55]], nhin: 1, nhinY: 0.5}}, them: [DEN_TREN, KIEU_DO, DEN_CAM, ThemNuocMat]}),
  canVat({neo: 'Dưới câu luật', ten: 'dưới câu luật có thêm dòng nhỏ', nen: NEN_KHO, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}], them: [DEN_CAM]}),
  canVat({neo: 'Đồng, đừng đốt', ten: 'Đồng đừng đốt', nen: NEN_KHO, phong: [1.02, 1.06],
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}], them: [{loai: 'mach', nhip: 34}]}),
  canVat({neo: 'Chừa lại cho cha', ten: 'chừa lại cho cha', nen: NEN_KHO, phong: [1.02, 1.08], cang: true,
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}], them: [{loai: 'mach', nhip: 32}]}),
  canMat({neo: 'Tôi đứng sững người', ten: 'Đồng đứng sững', ai: DONG, phong: [2.05, 2.2], cang: true,
    nguoi: {dong: {bieu: 'so', giat: [0], nhin: 1}}, them: [DEN_CAM]}),
  canVat({neo: 'Dòng thứ hai trái hẳn', ten: 'hai dòng trái nhau', nen: NEN_KHO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}]}),
  canVat({neo: 'Hai câu của cùng một người', ten: 'cùng mực một dạy một cầu xin', nen: NEN_KHO, phong: [1.02, 1.08],
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}], them: [{loai: 'mach', nhip: 38}]}),
  canMat({neo: 'Cha tôi ơi', ten: 'cha đã chừa lại cái gì', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_CAM, ThemNuocMat]}),
  canMat({neo: 'Tại sao cha cần một đường về', lech: 0.3, ten: 'vì sao cha cần đường về', ai: DONG, phong: [2.08, 2.2],
    nguoi: {dong: {bieu: 'so', nhin: 1}}, them: [DEN_CAM]}),
  dungNoi({neo: 'Cha ngồi trong nửa chiếc kiệu', ten: 'mười năm cha chờ ai', tam: [DONG, KIEU], phong: [1.2, 1.32],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Rung, rung, rung', ten: 'ba tiếng rung đầu tiên', tam: [DONG, KIEU], phong: [1.1, 1.2], cang: true, rung: [0.1, 0.5, 0.9],
    nguoi: {kieu: {rung: [[0.1, 10, 0.8], [0.5, 10, 0.8], [0.9, 10, 0.8]]}, dong: {giat: [0.1], bieu: 'so'}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Chiếc kiệu rung ba tiếng', ten: 'nhẹ đều như gõ tay', an: [DONG], tam: [1300, 610], phong: [1.45, 1.58],
    nguoi: {kieu: {rung: [[0.2, 10, 0.7], [0.8, 10, 0.7], [1.4, 10, 0.7]]}}, them: [DEN_TREN, KIEU_DO, {loai: 'chu', chu: 'RUNG... RUNG... RUNG', tu: 0.1, den: 2.2, x: 1160, y: 250, co: 64, xoay: -3}]}),
  dungNoi({neo: 'Tôi lùi lại một bước', ten: 'lùi lại đèn run bần bật', tam: [DONG, KIEU], phong: [1.12, 1.22],
    nguoi: {dong: {di: {x: 880, tu: 0.1, den: 0.9}, run: true, giat: [0.1], bieu: 'so', tayT: 95}, kieu: {rung: [[0.1, 25, 0.3]]}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Tấm màn lụa đỏ khẽ phồng', ten: 'màn phồng xẹp như gật đầu', an: [DONG], tam: [1300, 620], phong: [1.45, 1.58],
    nguoi: {kieu: {rung: [[0.3, 50, 0.35]]}}, them: [DEN_TREN, KIEU_DO, ThemManTho]}),
  canMat({neo: 'Cha, tôi thì thầm', ten: 'cha nghe con nói à', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {noi: ['Cha, tôi thì thầm', 'Cha nghe con nói à'], bieu: 'buon', nhin: 1}}, them: [DEN_CAM, ThemNuocMat]}),
  dungNoi({neo: 'Rung, rung, rung', ten: 'ba tiếng rung thứ hai', tam: [DONG, KIEU], phong: [1.18, 1.28], cang: true, rung: [0.1, 0.45, 0.8],
    nguoi: {kieu: {rung: [[0.1, 10, 0.8], [0.45, 10, 0.8], [0.8, 10, 0.8]]}, dong: {giat: [0.1], bieu: 'so'}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  canMat({neo: 'Cha ở trong đó à', ten: 'có phải cha không', ai: DONG, phong: [2.08, 2.22],
    nguoi: {dong: {noi: ['Cha ở trong đó à', 'Có phải cha không'], bieu: 'so', nhin: 1}}, them: [DEN_CAM]}),
  dungNoi({neo: 'Rung, rung, rung', ten: 'ba tiếng rung thứ ba', tam: [DONG, KIEU], phong: [1.18, 1.3], cang: true, rung: [0.1, 0.45, 0.8],
    nguoi: {kieu: {rung: [[0.1, 10, 0.8], [0.45, 10, 0.8], [0.8, 10, 0.8]]}, dong: {giat: [0.1], bieu: 'so'}}, them: [DEN_TREN, KIEU_DO, DEN_CAM, {loai: 'mach', nhip: 30}]}),
  canMat({neo: 'Tôi bịt miệng', ten: 'bịt miệng khóc không thành tiếng', ai: DONG, phong: [2.0, 2.16],
    nguoi: {dong: {bieu: 'buon', tayT: 20, run: true, nhin: 1}}, them: [DEN_CAM, ThemNuocMat, ThemBitMieng]}),
  canMat({neo: 'Mười năm', ten: 'mười năm tưởng cha thành tro', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_CAM, ThemNuocMat]}),
  canMat({neo: 'Mười năm tôi sống', ten: 'mười năm sống như đứa mồ côi', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_CAM]}),
  hoiUc({kieu: 'khung', neo: 'Mười năm tôi sống', lech: 3.8, ten: 'học nghề rồi làm thợ một mình', nenKy: NEN_TIEM_KY, tam: [900, 700], phong: [1.2, 1.3],
    canh: <NguoiPhang x={900} y={1030} s={1.2} vai="dv-co-gai-tre" tu="xom" seed="dong-lam-tho" quay={0.6} nhin={1} nhinY={0.7} bieu={[[0, 'buon']]} tayP={55} tayT={40} cam={{P: <ToCatHangMa />}} />}),
  canMat({neo: 'Hóa ra cha chưa đi', ten: 'hóa ra cha chưa đi', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'buon', giat: [0], nhin: 1}}, them: [DEN_CAM, ThemNuocMat]}),
  dungNoi({neo: 'Hóa ra cha ngồi đây', ten: 'cha trong nửa kiệu chính tay dán', tam: [DONG, KIEU], phong: [1.15, 1.25],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Ngoài kho, có tiếng chân', ten: 'bóng người lạ qua khe cửa', tam: [620, 640], phong: [1.12, 1.2], cang: true,
    nguoi: {dong: {giat: [0], bieu: 'so', nhin: -1}}, them: [DEN_TREN, DEN_CAM, ThemBongThay]}),
  dungNoi({neo: 'Một giọng đàn ông', ten: 'giọng trầm nói thấp ngoài kho', tam: [640, 640], phong: [1.2, 1.28],
    nguoi: {dong: {bieu: 'so', nhin: -1}}, them: [DEN_TREN, DEN_CAM, ThemBongThay]}),
  dungNoi({neo: 'Thầy Thạch cứ làm theo đúng hạn', ten: 'người ngoài kho nhắc thầy Thạch', an: [DONG], tam: [450, 760], phong: [1.35, 1.45],
    them: [DEN_TREN, ThemBongThay]}),
  canMat({neo: 'Tối rằm, cứ để cô ta ký', ten: 'tối rằm cứ để cô ta ký', ai: DONG, phong: [2.08, 2.24], cang: true,
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true, nhin: -1}}, them: [DEN_CAM, {loai: 'mach', nhip: 30}]}),
  dungNoi({neo: 'Tiếng chân đi xa', ten: 'bóng đi xa khỏi khe cửa', tam: [620, 640], phong: [1.12, 1.2],
    nguoi: {dong: {bieu: 'so', nhin: -1}}, them: [DEN_TREN, DEN_CAM, ThemBongThay]}),
  canVat({neo: 'Tôi đứng đó, im lặng', ten: 'nhìn chằm chằm dòng cuối', nen: NEN_KHO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}], them: [{loai: 'mach', nhip: 40}]}),
  canVat({neo: 'Đồng, đừng đốt', ten: 'đọc lại Đồng đừng đốt', nen: NEN_KHO, phong: [1.04, 1.1],
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}]}),
  canVat({neo: 'Chừa lại cho cha', ten: 'chừa lại cho cha lần cuối', nen: NEN_KHO, phong: [1.05, 1.12], cang: true, chuyen: {ra: 'den', dai: 0.8},
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}], them: [{loai: 'mach', nhip: 36}]}),
];
export const Canh10: React.FC = () => <CanhNhip dan={DAN10} nhip={NHIP10} mo={[false, true]} />;
