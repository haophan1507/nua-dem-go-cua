// Chương 3 ld001 bản nét phẳng: cảnh 8–10, chữ cha trong kiệu, hồi ức đốt đồ và ba tiếng rung.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {Den, HoiTho, Lua, Tro} from '../../../hoat-hinh/hieu-ung';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {DenDau, DonDatHang, GayKheu, GheGo, QuangDenDau, ToCatHangMa} from '../../../hoat-hinh/phang/dao-cu';
import {DoCode} from '../../../hoat-hinh/phang/do-code';
import {KhoaCua, Than, Tua} from '../../../hoat-hinh/phang/hieu-ung-phang';
import {CanhNhip, useNhip, type DanCanh, type Nhip, type Noi, type Them, type ThemCtx} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';

const DONG = 'dong';
const QG = 'qg';
const KIEU = 'kieu';
const Y = 1010;
const NEN_KHO = 'kho';
const NEN_TIEM_KY = 'tiem-hang-ma';
const KHO = {nen: NEN_KHO, gio: 'dem' as const};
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

// ======================================================================== cảnh 8: sau tờ đơn, đêm hàn y, vào kho, soi chữ cha
const TIEM_TOI = {nen: 'tiem-chay', gio: 'dem' as const};
const PHONG = {nen: 'phong-ngu', gio: 'dem' as const};
const SAN = {nen: 'san-dinh', gio: 'dem' as const};
const DEN_PHONG: Them = {loai: 'den', x: 1500, y: 360, r: 560, mau: 'rgba(255,175,90,0.85)', muc: 0.4, seed: 'den-phong-c3'};
const DEN_TOI: Them = {loai: 'den', x: 960, y: 300, r: 800, mau: 'rgba(255,150,70,0.6)', muc: 0.3, seed: 'den-toi-c3'};

// Chén nước cắm một nén nhang: đầu nhang đỏ, khói mảnh bay lên. Gốc ở đáy chén.
const ChenNhang: React.FC = () => {
  const f = useCurrentFrame();
  const khoi = [0, 1, 2].map((k) => {
    const t = ((f / 70 + k / 3) % 1);
    return <path key={k} d={`M ${22 + Math.sin(t * 6) * 6} ${-216 - t * 120} q ${14 * Math.sin(t * 7 + k)} -22 0 -44`} fill="none" stroke="rgba(225,225,230,0.8)" strokeWidth={5} strokeLinecap="round" opacity={(1 - t) * 0.8} />;
  });
  return (
    <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
      <line x1={8} y1={-40} x2={22} y2={-212} stroke="#6b3d1f" strokeWidth={7} strokeLinecap="round" />
      <circle cx={22} cy={-214} r={8} fill="#ff7a2a" stroke="#ff7a2a" strokeWidth={2} />
      <path d="M -50 -46 Q -52 4 0 4 Q 52 4 50 -46 Z" fill="#d9d2c0" />
      <ellipse cx={0} cy={-46} rx={50} ry={11} fill="#7fa3b5" />
      <g stroke="none">{khoi}</g>
    </g>
  );
};
const CanhChenNhang: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <rect width={1920} height={1080} fill="rgba(20,14,12,0.6)" />
    <g transform="translate(960 880) scale(2.6)"><ChenNhang /></g>
  </svg>
);
// Áo giấy đốt ở chậu lửa trong đêm hàn y (ký ức chung của nghề)
const DotAo: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(960 640)" stroke="#1b1414" strokeWidth={8} strokeLinejoin="round">
        <path d="M -60 -150 L -190 -100 L -250 80 L -190 110 L -150 10 L -150 250 L 150 250 L 150 10 L 190 110 L 250 80 L 190 -100 L 60 -150 Q 0 -110 -60 -150 Z" fill="#c9a24a" />
        <path d="M 0 -120 V 250" stroke="#8a6a24" strokeWidth={6} />
      </g>
    </svg>
    <Lua x={960} y={930} rong={420} muc={1.1} seed="ao-giay-dot" />
    <Tro so={24} seed="tro-ao-giay" mau="rgba(255,190,110,0.9)" vung={[600, 300, 1320, 900]} />
  </>
);
const ChaNgu: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(960 1030)"><GheGo lung="T" s={1.2} /></g>
    </svg>
    <NguoiPhang x={980} y={1010 - 56 * 1.2} s={1.2} vai="dv-dan-ong-gay" tu="ngoi" seed="cha-ky" quay={0.3} bieu={[[0, 'buon']]} nhinY={0.5} />
    <NguoiPhang x={1085} y={965} s={1.0} vai="dv-be-gai" tu="nam" seed="be-ngu" bieu={[[0, 'nham']]} />
  </>
);
const ChaDanGiay: React.FC = () => (
  <NguoiPhang x={1150} y={Y} s={1.2} vai="dv-dan-ong-gay" seed="cha-dan" lat quay={0.7} nhin={1} nhinY={0.6} bieu={[[0, 'thuong']]} tayT={50} tayP={50}
    cam={{T: <ToCatHangMa />}} />
);
const AnhLua: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 260}) => {
  const f = useCurrentFrame();
  return <Den x={x} y={y} r={r} mau="rgba(255,120,40,0.85)" muc={0.42 + 0.15 * Math.sin(f / 3)} seed="lua-mat" />;
};
// Than âm ỉ dưới sàn rồi lửa lóe trong mắt (nhận ra mùi đám cháy)
const ThanLoe: React.FC<ThemCtx> = ({at}) => {
  const f = useCurrentFrame();
  const t = at('Đó là mùi của một đám cháy');
  const loe = Math.max(0, Math.sin(f / 2.2)) * interpolate(f, [0, 8, t + 30, t + 60], [0, 0.8, 0.3, 0], clamp);
  return (
    <>
      <Than tu={t} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, rgba(255,110,30,0.65), rgba(255,60,0,0) 70%)', opacity: loe, mixBlendMode: 'screen'}} />
    </>
  );
};
const ThemThan: Them = {loai: 'C', C: ThanLoe, lop: 'man'};
const TuaDo: Them = {loai: 'C', C: () => <Tua x={1150} y={452} so={6} cach={60} dai={170} />, lop: 'may'};
// Chỗ lõm trên màn kiệu: bóng tối mềm lớn dần như có ai vừa ngồi xuống
const ChoLom: React.FC<ThemCtx> = ({dur}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur], [0.35, 1], {...clamp, easing: ease});
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <ellipse cx={1170} cy={650} rx={90 + 80 * k} ry={130 + 110 * k} fill="#0b0707" opacity={0.3 + 0.3 * k} style={{filter: 'blur(26px)'}} />
    </svg>
  );
};
const ThemLom: Them = {loai: 'C', C: ChoLom, lop: 'may'};

const DAN8: DanCanh = {
  ...KHO, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 1000, lat: true, h: 1},
    qg: {vai: 'dv-quan-gia', x: 1480, h: -1, an: true, phu: true},
  },
  vat: {
    kieu: {do: 'kieuHoa', x: 1300, y: Y, cao: 640, an: true},
    giayBac: {C: DongGiay, x: 330, y: Y, an: true},
    denBan: {C: DenTrenGiay, x: 330, y: Y - 149, an: true},
    nhang: {C: ChenNhang, x: 1250, y: 1035, an: true},
    // điểm tựa trong tiệm cháy (nhịp đầu cảnh) và ghế ngồi trong khách phòng
    banTiem: {do: 'banGoTron', x: 1330, y: 1020, cao: 250, an: true},
    ghePhong: {C: () => <GheGo lung="T" s={1.2} />, x: 900, y: 1030, an: true},
  },
};
const mat = (nen: {nen: string; gio: 'dem' | 'ngay'}, p: Parameters<typeof dungNoi>[0]) => dungNoi({tam: [DONG], phong: [2.0, 2.15], ...nen, ...p});

// @@canh 8
export const NHIP8: Nhip[] = [
  // ---- chiều tối trong tiệm cháy: tờ đơn, phong bì, nghĩ đủ thứ
  dungNoi({neo: 'Tôi cầm tờ đơn ngón út cong', ten: 'cầm tờ đơn đứng đến sẩm tối', ...TIEM_TOI, tam: [DONG], phong: [1.2, 1.28],
    doi: {dong: {x: 800, cam: {T: 'donDatHang', P: null}}, banTiem: {an: false}},
    nguoi: {dong: {nhin: 1, nhinY: 0.7, bieu: 'buon', tayT: 40}}, them: [DEN_TOI]}),
  dungNoi({neo: 'Tôi không nhận phong bì', ten: 'không nhận phong bì, cũng không dám bỏ đi', ...TIEM_TOI, tam: [DONG], phong: [1.3, 1.38],
    nguoi: {dong: {nhin: -0.8, nhinY: 0.2, bieu: 'lo', tayT: 40}}, them: [DEN_TOI]}),
  dungNoi({neo: 'Tôi nghĩ, làm thợ', ten: 'nghe đủ chuyện nhà giàu', ...TIEM_TOI, tam: [DONG], phong: [1.2, 1.3],
    nguoi: {dong: {nhin: 0.6, nhinY: 0.3, bieu: 'buon', tayT: 40}}, them: [DEN_TOI]}),
  mat(TIEM_TOI, {neo: 'Tôi nghĩ, làm thợ', lech: 2.2, ten: 'muốn người làm đúng khổ người con dâu',
    nguoi: {dong: {bieu: 'lo', nhin: 0.4, tayT: 40}}, them: [DEN_TOI]}),
  canVat({neo: 'Có thể họ chọn cô dâu', ten: 'có thể chỉ vì khớp áo cưới', nen: TIEM_TOI.nen, phong: [1.0, 1.06],
    vat: [{loai: 'dao', ten: <DonDatHang />, x: 960, y: 820, s: 4.5}], them: [DEN_TOI]}),
  mat(TIEM_TOI, {neo: 'Có thể là trùng hợp', ten: 'có thể là trùng hợp', phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'lo', nhin: 0.4, tayT: 40}}, them: [DEN_TOI]}),
  mat(TIEM_TOI, {neo: 'Tôi nghĩ đủ thứ', ten: 'nghĩ đủ thứ để khỏi nghĩ điều đáng sợ nhất', phong: [2.05, 2.22], cang: true,
    nguoi: {dong: {bieu: 'buon', nhin: 0.4, moHoi: true, tayT: 40}}, them: [DEN_TOI, {loai: 'mach', nhip: 38}]}),
  // ---- đêm hàn y trong khách phòng
  dungNoi({neo: 'Đêm hàn y, mồng một', ten: 'đêm hàn y, mồng một tháng mười', ...PHONG, tam: [DONG], phong: [1.0, 1.08],
    doi: {dong: {x: 900, cam: {T: null, P: null}}, banTiem: {an: true}},
    nguoi: {dong: {nhin: 1, nhinY: 0.3, bieu: 'buon'}},
    them: [DEN_PHONG, {loai: 'chu', chu: 'ĐÊM HÀN Y  1/10', tu: 0.2, den: 2.3, x: 960, y: 190, co: 80, xoay: -3}]}),
  hoiUc({kieu: 'khung', neo: 'Đêm hàn y, mồng một', lech: 2.5, ten: 'đêm đốt áo giấy cho người đã khuất mặc qua mùa rét', nenKy: NEN_TIEM_KY, canh: <DotAo />, tam: [960, 640], phong: [1.0, 1.08]}),
  dungNoi({neo: 'Đêm hàn y, mồng một', lech: 4.9, ten: 'và là giỗ mười năm của cha', ...PHONG, tam: [DONG], phong: [1.3, 1.38],
    nguoi: {dong: {nhin: 1, nhinY: 0.4, bieu: 'buon'}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Tôi ngồi một mình trong khách phòng', ten: 'ngồi một mình trong khách phòng phủ Tần', ...PHONG, tam: [DONG], phong: [1.0, 1.1],
    doi: {dong: {tu: 'ghe', x: 900, y: 958}, ghePhong: {an: false}, nhang: {an: false}},
    nguoi: {dong: {nhin: 1, nhinY: 0.5, bieu: 'buon'}}, them: [DEN_PHONG]}),
  canVat({neo: 'Tôi ngồi một mình trong khách phòng', lech: 3.1, ten: 'thắp một nén nhang cắm vào chén nước', nen: PHONG.nen, phong: [1.0, 1.08], tam: [960, 540],
    vat: [{loai: 'node', node: <CanhChenNhang />}]}),
  dungNoi({neo: 'Cô Hà không ra gặp tôi', ten: 'cô Hà không ra gặp', ...PHONG, tam: [900, 860], phong: [1.3, 1.38],
    nguoi: {dong: {nhin: -0.7, nhinY: 0.3, bieu: 'buon'}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Tôi không dám đốt giấy', ten: 'không dám đốt giấy', ...PHONG, tam: [900, 860], phong: [1.5, 1.6],
    doi: {dong: {cam: {T: 'xapGiayVang', P: null}}},
    nguoi: {dong: {nhin: 1, nhinY: 0.6, bieu: 'lo', run: true, tayT: 40}}, them: [DEN_PHONG]}),
  // ---- hai ngày sau: quản gia gõ cửa, xuống kho
  dungNoi({neo: 'Hai ngày sau, chiều muộn', ten: 'quản gia gõ cửa khách phòng', ...PHONG, tam: [DONG, QG], phong: [1.05, 1.12],
    doi: {qg: {an: false, x: 1480}, dong: {tu: 'dung', x: 1000, y: Y, cam: {T: null, P: null}}, nhang: {an: true}, ghePhong: {an: true}},
    nguoi: {dong: {nhin: 1, bieu: 'lo'}, qg: {nhin: -1}},
    them: [DEN_PHONG, {loai: 'chu', chu: 'cộc, cộc', tu: 0.2, den: 1.8, x: 1560, y: 330, co: 64, mau: '#d7cdb8', xoay: 4}]}),
  dungNoi({neo: 'Còn mười hai ngày nữa', ten: 'còn mười hai ngày đến hạ nguyên', ...PHONG, tam: [DONG, QG], phong: [1.12, 1.18],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}, qg: {nhin: -1}},
    them: [DEN_PHONG, {loai: 'chu', chu: 'CÒN 12 NGÀY', tu: 0.1, den: 1.7, x: 1560, y: 180, co: 78, xoay: 3, mau: '#f0c75e'}]}),
  dungNoi({neo: 'Ông chủ muốn cô xem kiệu cũ', ten: 'mời xem kiệu cũ để dựng mẫu', ...PHONG, tam: [DONG, QG], phong: [1.2, 1.3],
    nguoi: {qg: {noi: ['Ông chủ muốn cô xem kiệu cũ'], nhin: -1}, dong: {nhin: 1}}, them: [DEN_PHONG]}),
  diQua({neo: 'Tôi theo ông ta xuyên', ten: 'qua sân, hành lang, xuống cầu thang đá, qua hai lớp cửa sắt', ...SAN, phong: [1.0, 1.05],
    doi: {dong: {x: 500}, qg: {x: 950}},
    nguoi: {qg: {di: {x: 1450, tu: 0.1, den: 5.7}, nhin: 1}, dong: {di: {x: 1050, tu: 0.3, den: 5.8}, nhin: 1}},
    them: [{loai: 'tro', so: 16, mau: 'rgba(190,190,200,0.35)', seed: 'buoc-dem', vung: [200, 500, 1800, 1000]}]}),
  canVat({neo: 'Kho nằm ở sau nhà', ten: 'tường dày, cửa nhỏ, ổ khóa to', nen: NEN_KHO, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <CuaKhoa />}]}),
  dungNoi({neo: 'Cô cứ xem cho kỹ', ten: 'vào kho: cô cứ xem cho kỹ', tam: [DONG, QG], phong: [1.16, 1.24],
    doi: {kieu: {an: false}, giayBac: {an: false}, denBan: {an: false}, dong: {x: 1000}, qg: {x: 640, h: 1}},
    nguoi: {qg: {noi: ['Cô cứ xem cho kỹ'], nhin: 1}, dong: {nhin: 1, bieu: 'lo'}, kieu: {sang: 0.26}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Ông chủ dặn để cô ở với kiệu', ten: 'ở với kiệu một đêm cho quen hơi', tam: [DONG, QG], phong: [1.3, 1.4],
    nguoi: {qg: {noi: ['Ông chủ dặn để cô ở với kiệu'], nhin: 1, bieu: 'thuong'}, dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO]}),
  diQua({neo: 'Tôi khóa lại cho cô', ten: 'quản gia lui ra, khóa lại', tam: [DONG, QG], phong: [1.1, 1.16],
    nguoi: {qg: {noi: ['Tôi khóa lại cho cô'], di: {x: -150, tu: 0.5, den: 1.6, ra: true}}, dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Cửa khép', ten: 'cửa khép, chìa xoay hai vòng', nen: NEN_KHO, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <CuaKhoa xoay />}], them: [{loai: 'chu', chu: 'cạch... cạch...', tu: 'Chìa xoay hai vòng', x: 1370, y: 300, co: 62, mau: '#d7cdb8'}]}),
  dungNoi({neo: 'Tôi nghe tiếng giày da', ten: 'tiếng giày da đi xa dần', tam: [DONG], phong: [1.2, 1.26],
    doi: {qg: {an: true}},
    nguoi: {dong: {nhin: -1, nhinY: 0.2, bieu: 'lo', run: true}},
    them: [DEN_TREN,
      {loai: 'chu', chu: 'cộp', tu: 0, den: 0.9, x: 640, y: 880, co: 56, mau: '#a9a091', xoay: 2},
      {loai: 'chu', chu: 'cộp', tu: 0.9, den: 1.8, x: 520, y: 850, co: 46, mau: '#8f877a', xoay: -3},
      {loai: 'chu', chu: 'cộp', tu: 1.8, den: 2.7, x: 410, y: 820, co: 36, mau: '#6f685e', xoay: 2}]}),
  dungNoi({neo: 'Tôi biết mình không bị khóa', ten: 'không bị khóa lại vì lịch sự', tam: [DONG, KIEU], phong: [1.15, 1.24], cang: true,
    nguoi: {dong: {nhin: 1, bieu: 'lo', moHoi: true}}, them: [DEN_TREN, KIEU_DO, {loai: 'mach', nhip: 34}]}),
  // ---- trong kho: mùi, tiếng ho, kiệu
  dungNoi({neo: 'Trong kho chỉ còn', ten: 'đèn dầu trên đống giấy bạc', tam: [760, 800], phong: [1.2, 1.28],
    doi: {dong: {x: 1120, h: -1}},
    nguoi: {dong: {nhin: -1, nhinY: 0.6, bieu: 'lo'}}, them: [DEN_CAM]}),
  dungNoi({neo: 'Mùi giấy ẩm', ten: 'mùi giấy ẩm, keo hồ', tam: [DONG], phong: [1.35, 1.45],
    nguoi: {dong: {nhin: -1, nhinY: -0.4, ngui: [[0, 1.2], ['Mùi keo hồ', 1.6]]}},
    them: [DEN_TREN,
      {loai: 'mui', tu: 0, den: 'Mùi keo hồ', x0: 330, y0: 1000, x1: 955, y1: 690, mau: '#9fb39c', day: 4, so: 2, bien: 16, mo: 0.7, giua: 22},
      {loai: 'mui', tu: 'Mùi keo hồ', den: {e: 'Mùi keo hồ', lech: 1}, x0: 1600, y0: 780, x1: 1285, y1: 690, mau: '#e3c56a', day: 4, so: 2, bien: 16, mo: 0.7, giua: 22}]}),
  dungNoi({neo: 'Và dưới hai mùi', ten: 'mùi khét, đắng, chua nơi cuống họng', tam: [DONG], phong: [1.45, 1.6],
    nguoi: {dong: {nhin: -1, nhinY: -0.3, bieu: [[0.5, 'ngui']], ngui: [[0, 2.4]]}},
    them: [DEN_TREN, {loai: 'mui', tu: 0.2, x0: 1650, y0: 1080, x1: 1290, y1: 700, mau: 'rgba(60,50,48,0.8)', day: 7, so: 3, bien: 18, mo: 0.7, giua: 26}]}),
  canMat({neo: 'Mười năm rồi mà', ten: 'mười năm rồi vẫn nhận ra ngay', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'buon', nhin: -0.3}}, them: [DEN_TREN]}),
  dungNoi({neo: 'Đó là mùi của một đám cháy', ten: 'mùi đám cháy chưa nguội, than âm ỉ dưới sàn', tam: [DONG], phong: [1.35, 1.05],
    doi: {dong: {x: 760, h: 1}},
    nguoi: {dong: {nhin: 1, bieu: [[0.3, 'buon']]}}, them: [DEN_TREN, KIEU_DO, ThemThan]}),
  dungNoi({neo: 'Giữa kho là chiếc kiệu', ten: 'kiệu hoa cháy dở lộ ra', tam: [1150, 640], phong: [1.05, 1.14],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}, kieu: {sang: [[0, 0.26], [1.3, 1]]}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Nó tự rung lên', ten: 'kiệu tự rung lên', tam: [DONG, 'kieu'], phong: [1.08, 1.18], cang: true, rung: [0.1],
    nguoi: {kieu: {rung: [[0.1, 50, 1.4]]}, dong: {nhin: 1, giat: [0.1], bieu: 'so', run: [[0.1, 1.2]]}},
    them: [DEN_TREN, KIEU_DO, {loai: 'chu', chu: 'RUNG... RUNG...', tu: 0.2, den: 1.1, x: 1300, y: 300, co: 76, xoay: 4}]}),
  dungNoi({neo: '[ho-khan]', ten: 'tiếng ho thứ nhất', tam: [DONG, 'kieu'], phong: [1.15, 1.22],
    nguoi: {kieu: {rung: [[0.1, 20, 0.6]]}, dong: {nhin: 1, bieu: 'lo', run: true}},
    them: [DEN_TREN, KIEU_DO, {loai: 'chu', chu: 'khụ', tu: 0.1, den: 1.4, x: 1320, y: 340, co: 84, mau: '#cfd8e6', xoay: -5}]}),
  dungNoi({neo: 'Rồi thêm một tiếng nữa', ten: 'rồi thêm một tiếng nữa', tam: [1150, 640], phong: [1.3, 1.4], an: [DONG],
    nguoi: {kieu: {rung: [[0.2, 14, 0.4]]}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: '[ho-khan]', ten: 'tiếng ho thứ hai', tam: [DONG, 'kieu'], phong: [1.18, 1.26], cang: true,
    nguoi: {kieu: {rung: [[0.1, 24, 0.7]]}, dong: {nhin: 1, bieu: 'lo', giat: [0.1]}},
    them: [DEN_TREN, KIEU_DO, {loai: 'chu', chu: 'khụ', tu: 0.1, den: 1.4, x: 1450, y: 400, co: 76, mau: '#cfd8e6', xoay: 4}]}),
  dungNoi({neo: 'Tiếng ho thứ hai khô hơn', ten: 'khô hơn, như người nuốt phải khói', an: [DONG], tam: [1150, 640], phong: [1.7, 1.85],
    them: [DEN_TREN, KIEU_DO, {loai: 'mui', tu: 0.3, x0: 1170, y0: 760, x1: 1100, y1: 380, mau: 'rgba(190,190,200,0.55)', day: 16, so: 3}]}),
  dungNoi({neo: 'Tấm màn kiệu động đậy', ten: 'màn kiệu động đậy', an: [DONG], tam: [1150, 640], phong: [2.0, 2.1],
    nguoi: {kieu: {rung: [[0.2, 30, 0.6]]}}, them: [DEN_TREN, KIEU_DO, ThemLom]}),
  dungNoi({neo: 'Không phải một cái hất lên', ten: 'không phải hất lên, mà lõm xuống', an: [DONG], tam: [1150, 640], phong: [2.0, 2.2],
    them: [DEN_TREN, KIEU_DO, ThemLom, {loai: 'mach', nhip: 30}]}),
  dungNoi({neo: 'Không phải một cái hất lên', lech: 3.0, ten: 'như có ai ngồi xuống, dựa lưng vào thành kiệu', tam: [DONG, 'kieu'], phong: [1.15, 1.22], cang: true,
    doi: {dong: {x: 700}},
    nguoi: {dong: {nhin: 1, bieu: 'lo', run: true, moHoi: true, di: {x: 650, tu: 0.3, den: 1.4}}, kieu: {xoay: [[0, 0], [1.0, -1.6]]}},
    them: [DEN_TREN, KIEU_DO, ThemLom]}),
  canMat({neo: 'Tôi ngửi thấy mùi thuốc lào', ten: 'ngửi thấy mùi thuốc lào', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'ngui', ngui: [[0, 4]], nhin: 0.8}},
    them: [DEN_TREN, {loai: 'mui', tu: 0.2, x0: 1150, y0: 760, x1: 870, y1: 690, mau: 'rgba(205,180,130,0.6)', day: 4, so: 2, bien: 14, mo: 0.7, giua: 22}]}),
  dungNoi({neo: 'Đó là mùi thuốc lào', ten: 'mùi ngấm vào gỗ, vào vải, vào ngón tay', tam: [DONG, 'kieu'], phong: [1.3, 1.4],
    nguoi: {dong: {nhin: 1, nhinY: -0.2, bieu: 'buon', ngui: [[0.5, 3.0]]}},
    them: [DEN_TREN, KIEU_DO, {loai: 'mui', tu: 0.3, x0: 1300, y0: 800, x1: 870, y1: 695, mau: 'rgba(205,180,130,0.6)', day: 4, so: 2, bien: 14, mo: 0.7, giua: 22}]}),
  hoiUc({kieu: 'khung', neo: 'Tôi từng ngửi nó', ten: 'ngủ gục trên đùi cha', nenKy: NEN_TIEM_KY, canh: <ChaNgu />, tam: [960, 700], phong: [1.0, 1.1]}),
  hoiUc({kieu: 'khung', neo: 'Tôi từng ngửi nó', lech: 3.0, ten: 'giữa những con ngựa giấy chưa dán tai', nenKy: NEN_TIEM_KY, canh: <ChaNgu />, tam: [1250, 450], phong: [1.1, 1.22]}),
  diQua({neo: 'Tôi bước thêm một bước', ten: 'bước thêm một bước', tam: [DONG, 'kieu'], phong: [1.08, 1.14],
    doi: {dong: {x: 700, h: 1}},
    nguoi: {dong: {di: {x: 860, tu: 0.1, den: 0.6}, nhin: 1}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Gạch dưới chân', ten: 'gạch lạnh như đá mộ', tam: [860, 960], phong: [1.7, 1.8],
    nguoi: {dong: {nhin: 1}},
    them: [{loai: 'den', x: 860, y: 1010, r: 330, mau: 'rgba(120,170,255,0.5)', muc: 0.35, seed: 'lanh'}]}),
  canMat({neo: 'Nhiệt độ trong kho', ten: 'hơi thở thành khói trắng', ai: DONG, phong: [2.1, 2.25],
    nguoi: {dong: {bieu: 'lo', nhin: 1}},
    them: [DEN_TREN, {loai: 'C', C: ({at}) => <HoiTho x={895} y={720} tu={at('Nhiệt độ trong kho') + 10} chuKy={2.2} />, lop: 'may'}]}),
  dungNoi({neo: 'Tôi áp tay lên tấm màn', ten: 'áp tay lên tấm màn cháy xém', tam: [DONG, 'kieu'], phong: [1.08, 1.18],
    nguoi: {dong: {di: {x: 1010, tu: 0.2, den: 1.6}, tayP: [[1.4, 8], [2.0, 85]], bieu: 'buon', nhin: 1}, kieu: {xoay: -1.2}}, them: [DEN_TREN, KIEU_DO, ThemHoiTho]}),
  canVat({neo: 'Tôi áp tay lên tấm màn', lech: 2.3, ten: 'cận bàn tay trên tấm màn, nói với người trong kiệu', nen: NEN_KHO, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <TayApMan />}], them: [ThemHoiTho]}),
  canMat({neo: 'Lần này, con sẽ đốt cho hết', ten: 'lần này con sẽ đốt cho hết', ai: DONG, phong: [2.1, 2.25],
    nguoi: {dong: {bieu: 'dutKhoat', noi: [['Lần này, con sẽ đốt cho hết', 0, 0]], nhin: 1, tayP: 85}},
    them: [DEN_TREN, {loai: 'C', C: () => <AnhLua x={1110} y={640} />, lop: 'may'}]}),
  dungNoi({neo: '[cach-go]', ten: 'tiếng cạch của gỗ', tam: [DONG, 'kieu'], phong: [1.0, 1.07], rung: [0],
    nguoi: {dong: {bieu: 'lo', giat: [0.05], tayP: 85}, kieu: {rung: [[0.05, 16, 0.6]]}},
    them: [DEN_TREN, KIEU_DO, {loai: 'chu', chu: 'CẠCH.', tu: 0, den: 1.2, x: 1320, y: 300, co: 130}]}),
  dungNoi({neo: 'Chiếc kiệu nghiêng về phía tôi', ten: 'kiệu nghiêng như người cúi xuống nghe, rồi trở về chỗ cũ', tam: [DONG, 'kieu'], phong: [1.08, 1.16],
    nguoi: {dong: {nhin: 1, tayP: 85}, kieu: {xoay: [[0, 0], [1.2, -2.2], [{e: 'Chiếc kiệu nghiêng về phía tôi', lech: -0.6}, -2.2], [{e: 'Chiếc kiệu nghiêng về phía tôi', lech: 0}, 0]]}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Mấy sợi tua đỏ', ten: 'tua đỏ đung đưa, không có gió', an: [DONG], tam: [1300, 520], phong: [2.0, 2.2],
    them: [DEN_TREN, KIEU_DO, TuaDo]}),
  dungNoi({neo: 'Không còn tiếng ho nữa', ten: 'không còn tiếng ho', an: [DONG], tam: [1300, 620], phong: [1.45, 1.55],
    them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Nhưng tấm màn dưới tay', ten: 'màn nhấp nhô như lồng ngực', tam: [DONG, KIEU], phong: [1.18, 1.28], cang: true,
    nguoi: {dong: {nhin: 1, tayP: 85, bieu: 'lo'}, kieu: {rung: [[0.4, 45, 0.35], [2.1, 45, 0.35]]}}, them: [DEN_TREN, KIEU_DO, ThemManTho]}),
  diQua({neo: 'Tôi hít một hơi thật sâu', ten: 'hít khét lẫn thuốc lào rồi bước vòng ra sau kiệu', tam: [DONG, KIEU], phong: [1.08, 1.16],
    nguoi: {dong: {di: {x: 1080, tu: 0.8, den: 3.4}, ngui: [[0, 1.6]], nhin: 1}},
    them: [DEN_TREN, KIEU_DO, {loai: 'mui', tu: 0.1, den: 1.8, x0: 1260, y0: 690, x1: 940, y1: 680, mau: 'rgba(205,180,130,0.55)', day: 5, so: 2, bien: 18, mo: 0.65}]}),
  dungNoi({neo: 'Chiếc kiệu cháy mất bên phải', ten: 'mất nửa bên phải', an: [DONG], tam: [1450, 640], tam1: [1330, 620], phong: [1.4, 1.5], them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Phần bên trái còn nguyên', ten: 'khung son màn đỏ tua vàng', an: [DONG], tam: [1080, 640], tam1: [1180, 570], phong: [1.45, 1.6], them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Phần bên phải đen thui', ten: 'nan cháy giấy cuộn như vỏ cây', an: [DONG], tam: [1520, 560], tam1: [1420, 680], phong: [1.5, 1.7], them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Giữa hai nửa', ten: 'ranh giới cháy như đường dao', an: [DONG], tam: [1300, 520], tam1: [1300, 700], phong: [1.75, 1.85], them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Ở nửa còn lành', ten: 'nhận nét vót nan của cha', an: [DONG], tam: [1120, 520], tam1: [1220, 600], phong: [1.85, 1.95], them: [DEN_TREN, KIEU_DO]}),
  canMat({neo: 'Đường cong ấy', ten: 'đường cong ấy bác Lương cũng không làm nổi', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Tôi đặt tay lên khung gỗ', ten: 'đặt tay lên khung ấm', tam: [DONG, KIEU], phong: [1.2, 1.3],
    nguoi: {dong: {nhin: 1, tayP: 82, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Nó ấm', ten: 'ấm như con vật đang sống', nen: NEN_KHO, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <TayApMan go />}], them: [{loai: 'mach', nhip: 36}]}),
  hoiUc({kieu: 'bong', neo: 'Nghề này vẫn truyền nhau', ten: 'tay thợ dán lớp giấy nào để lại hơi mình ở lớp ấy', quanh: DONG, tam: [DONG, KIEU], phong: [1.12, 1.18], dx: 250, dy: -330, r: 195,
    noi: <ChaDanGiay />, tuBong: 0.3, nguoi: {dong: {nhin: 1, tayP: 82, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Nghề này vẫn truyền nhau', lech: 3.0, ten: 'thợ càng giỏi hơi càng lâu tan', nen: NEN_KHO, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <TayApMan go />}], them: [{loai: 'mui', tu: 0.3, x0: 960, y0: 700, x1: 960, y1: 300, mau: 'rgba(255,200,130,0.4)', day: 20, so: 3, bien: 30, mo: 0.6}]}),
  dungNoi({neo: 'Nửa chiếc kiệu này', ten: 'cha đã tự tay dán từng lớp', an: [DONG], tam: [1300, 600], tam1: [1300, 640], phong: [1.3, 1.4],
    them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Tôi cúi xuống', ten: 'cúi xuống dưới nếp màn', tam: [DONG, KIEU], phong: [1.08, 1.16],
    doi: {dong: {tu: 'xom', x: 1050}}, nguoi: {dong: {nhin: 1, nhinY: 0.8, tayP: 65}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Dưới nếp màn lụa đỏ', lech: 0.3, ten: 'vén nếp màn phía trong', tam: [DONG, KIEU], phong: [1.22, 1.32],
    nguoi: {dong: {nhin: 1, nhinY: 0.8, tayP: [[0, 65], [1.4, 92]], bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Dưới nếp màn lụa đỏ', lech: 3.6, ten: 'lớp lót tối có nét chìm', nen: NEN_KHO, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <ManLotToi />}], them: [DEN_TREN]}),
  canMat({neo: 'Nét bút ấy tôi nhận ra', ten: 'nhận nét bút như giọng nói', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.6}}, them: [DEN_TREN]}),
  canMat({neo: 'Cha tôi dùng bút son', ten: 'nét cuối kéo dài hơn người ta', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.6}}, them: [DEN_TREN]}),
  diQua({neo: 'Tôi nhấc ngọn đèn dầu', ten: 'nhấc đèn từ giấy bạc đưa lại gần', tam: DONG, phong: [1.05, 1.14],
    doi: {dong: {tu: 'dung', x: 500}, denBan: {an: true}},
    nguoi: {dong: {di: {x: 1050, tu: 0.4, den: 2.0}, tayT: 105, nhin: 1}}, giua: <NhacDen />, them: [DEN_TREN, KIEU_DO]}),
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
      <DoCode ten="bepThanToOng" x={1400} y={1075} cao={230} />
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
  vat: {kieu: {do: 'kieuHoa', x: 1300, y: Y, cao: 640}},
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
    kieu: {do: 'kieuHoa', x: 1300, y: Y, cao: 640},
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
    nguoi: {dong: {bieu: 'lo', giat: [0], nhin: 1}}, them: [DEN_CAM]}),
  canVat({neo: 'Dòng thứ hai trái hẳn', ten: 'hai dòng trái nhau', nen: NEN_KHO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}]}),
  canVat({neo: 'Hai câu của cùng một người', ten: 'cùng mực một dạy một cầu xin', nen: NEN_KHO, phong: [1.02, 1.08],
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}], them: [{loai: 'mach', nhip: 38}]}),
  canMat({neo: 'Cha tôi ơi', ten: 'cha đã chừa lại cái gì', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_CAM, ThemNuocMat]}),
  canMat({neo: 'Tại sao cha cần một đường về', lech: 0.3, ten: 'vì sao cha cần đường về', ai: DONG, phong: [2.08, 2.2],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_CAM]}),
  dungNoi({neo: 'Cha ngồi trong nửa chiếc kiệu', ten: 'mười năm cha chờ ai', tam: [DONG, KIEU], phong: [1.2, 1.32],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Rung, rung, rung', ten: 'ba tiếng rung đầu tiên', tam: [DONG, KIEU], phong: [1.1, 1.2], cang: true, rung: [0.1, 0.5, 0.9],
    nguoi: {kieu: {rung: [[0.1, 10, 0.8], [0.5, 10, 0.8], [0.9, 10, 0.8]]}, dong: {giat: [0.1], bieu: 'so'}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Chiếc kiệu rung ba tiếng', ten: 'nhẹ đều như gõ tay', an: [DONG], tam: [1300, 610], phong: [1.45, 1.58],
    nguoi: {kieu: {rung: [[0.2, 10, 0.7], [0.8, 10, 0.7], [1.4, 10, 0.7]]}}, them: [DEN_TREN, KIEU_DO, {loai: 'chu', chu: 'RUNG... RUNG... RUNG', tu: 0.1, den: 2.2, x: 1160, y: 250, co: 64, xoay: -3}]}),
  dungNoi({neo: 'Tôi lùi lại một bước', ten: 'lùi lại đèn run bần bật', tam: [DONG, KIEU], phong: [1.12, 1.22],
    nguoi: {dong: {di: {x: 880, tu: 0.1, den: 0.9}, run: true, giat: [0.1], bieu: 'lo', tayT: 95}, kieu: {rung: [[0.1, 25, 0.3]]}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Tấm màn lụa đỏ khẽ phồng', ten: 'màn phồng xẹp như gật đầu', an: [DONG], tam: [1300, 620], phong: [1.45, 1.58],
    nguoi: {kieu: {rung: [[0.3, 50, 0.35]]}}, them: [DEN_TREN, KIEU_DO, ThemManTho]}),
  canMat({neo: 'Cha, tôi thì thầm', ten: 'cha nghe con nói à', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {noi: ['Cha, tôi thì thầm', 'Cha nghe con nói à'], bieu: 'buon', nhin: 1}}, them: [DEN_CAM, ThemNuocMat]}),
  dungNoi({neo: 'Rung, rung, rung', ten: 'ba tiếng rung thứ hai', tam: [DONG, KIEU], phong: [1.18, 1.28], cang: true, rung: [0.1, 0.45, 0.8],
    nguoi: {kieu: {rung: [[0.1, 10, 0.8], [0.45, 10, 0.8], [0.8, 10, 0.8]]}, dong: {giat: [0.1], bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  canMat({neo: 'Cha ở trong đó à', ten: 'có phải cha không', ai: DONG, phong: [2.08, 2.22],
    nguoi: {dong: {noi: ['Cha ở trong đó à', 'Có phải cha không'], bieu: 'lo', nhin: 1}}, them: [DEN_CAM]}),
  dungNoi({neo: 'Rung, rung, rung', ten: 'ba tiếng rung thứ ba', tam: [DONG, KIEU], phong: [1.18, 1.3], cang: true, rung: [0.1, 0.45, 0.8],
    nguoi: {kieu: {rung: [[0.1, 10, 0.8], [0.45, 10, 0.8], [0.8, 10, 0.8]]}, dong: {giat: [0.1], bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO, DEN_CAM, {loai: 'mach', nhip: 30}]}),
  canMat({neo: 'Tôi bịt miệng', ten: 'bịt miệng khóc không thành tiếng', ai: DONG, phong: [2.0, 2.16],
    nguoi: {dong: {bieu: 'buon', tayT: 20, run: true, nhin: 1}}, them: [DEN_CAM, ThemNuocMat, ThemBitMieng]}),
  canMat({neo: 'Mười năm', ten: 'mười năm tưởng cha thành tro', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_CAM, ThemNuocMat]}),
  canMat({neo: 'Mười năm tôi tưởng cha', ten: 'cha đã ra tro, hóa thành khói', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_CAM, ThemNuocMat, {loai: 'tro', so: 18, seed: 'tro-cha', mau: 'rgba(210,200,190,0.7)', vung: [500, 300, 1400, 900]}]}),
  canMat({neo: 'Mười năm tôi sống', ten: 'mười năm sống như đứa mồ côi', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_CAM]}),
  hoiUc({kieu: 'khung', neo: 'Mười năm tôi sống', lech: 3.8, ten: 'học nghề rồi làm thợ một mình', nenKy: NEN_TIEM_KY, tam: [900, 700], phong: [1.2, 1.3],
    canh: <NguoiPhang x={900} y={1030} s={1.2} vai="dv-co-gai-tre" tu="xom" seed="dong-lam-tho" quay={0.6} nhin={1} nhinY={0.7} bieu={[[0, 'buon']]} tayP={55} tayT={40} cam={{P: <ToCatHangMa />}} />}),
  canMat({neo: 'Hóa ra cha chưa đi', ten: 'hóa ra cha chưa đi', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'buon', giat: [0], nhin: 1}}, them: [DEN_CAM, ThemNuocMat]}),
  dungNoi({neo: 'Hóa ra cha ngồi đây', ten: 'cha trong nửa kiệu chính tay dán', tam: [DONG, KIEU], phong: [1.15, 1.25],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Ngoài kho, có tiếng chân', ten: 'bóng người lạ qua khe cửa', tam: [620, 640], phong: [1.12, 1.2], cang: true,
    nguoi: {dong: {giat: [0], bieu: 'lo', nhin: -1}}, them: [DEN_TREN, DEN_CAM, ThemBongThay]}),
  dungNoi({neo: 'Một giọng đàn ông', ten: 'giọng trầm nói thấp ngoài kho', tam: [640, 640], phong: [1.2, 1.28],
    nguoi: {dong: {bieu: 'lo', nhin: -1}}, them: [DEN_TREN, DEN_CAM, ThemBongThay]}),
  dungNoi({neo: 'Thầy Thạch cứ làm theo đúng hạn', ten: 'người ngoài kho nhắc thầy Thạch', an: [DONG], tam: [450, 760], phong: [1.35, 1.45],
    them: [DEN_TREN, ThemBongThay]}),
  canMat({neo: 'Tối rằm, cứ để cô ta ký', ten: 'tối rằm cứ để cô ta ký', ai: DONG, phong: [2.08, 2.24], cang: true,
    nguoi: {dong: {bieu: 'lo', run: true, moHoi: true, nhin: -1}}, them: [DEN_CAM, {loai: 'mach', nhip: 30}]}),
  dungNoi({neo: 'Tiếng chân đi xa', ten: 'bóng đi xa khỏi khe cửa', tam: [620, 640], phong: [1.12, 1.2],
    nguoi: {dong: {bieu: 'buon', nhin: -1}}, them: [DEN_TREN, DEN_CAM, ThemBongThay]}),
  dungNoi({neo: 'Tôi ngồi xuống nền gạch lạnh', ten: 'ngồi xuống nền gạch, tựa lưng vào chân bàn', tam: [DONG, 'giayBac'], phong: [1.1, 1.18],
    doi: {dong: {tu: 'xom', x: 560}},
    nguoi: {dong: {di: {x: 560, tu: 0.2, den: 1.6}, nhin: 1, nhinY: 0.4, bieu: 'buon'}}, them: [DEN_TREN, DEN_CAM]}),
  canMat({neo: 'Mí mắt tôi vừa sụp xuống', ten: 'mí mắt nặng trĩu sụp xuống', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: [[0, 'buon'], [1.4, 'nham']], nhin: 1, nhinY: 0.5}}, them: [DEN_CAM]}),
  dungNoi({neo: 'Mí mắt tôi vừa sụp xuống', lech: 1.9, ten: 'kiệu rung lên ba tiếng gắt hơn, như cái vỗ vai', tam: [DONG, KIEU], phong: [1.1, 1.2], cang: true, rung: [0.1, 0.6, 1.1],
    nguoi: {kieu: {rung: [[0.1, 12, 1.1], [0.6, 12, 1.1], [1.1, 12, 1.1]]}, dong: {giat: [0.1], bieu: 'lo'}},
    them: [DEN_TREN, KIEU_DO, {loai: 'chu', chu: 'RUNG! RUNG! RUNG!', tu: 0.1, den: 2.0, x: 1160, y: 250, co: 78, xoay: -3}]}),
  dungNoi({neo: 'Tôi giật mình tỉnh', ten: 'giật mình tỉnh', tam: [DONG, KIEU], phong: [1.2, 1.28],
    nguoi: {dong: {giat: [0.05], bieu: 'lo', nhin: 1}}, them: [DEN_TREN, DEN_CAM]}),
  dungNoi({neo: 'Cứ thế suốt đêm', ten: 'gật gù là kiệu lại rung', tam: [DONG, KIEU], phong: [1.12, 1.2],
    nguoi: {dong: {nhin: 1, bieu: 'buon', cui: [[0, 0], [0.5, 0.5], [0.7, 0], [1.2, 0.5], [1.4, 0], [1.9, 0.5], [2.1, 0]]},
      kieu: {rung: [[0.7, 10, 0.7], [1.4, 10, 0.7], [2.1, 10, 0.7]]}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  canMat({neo: 'Lúc ấy tôi chưa hiểu', ten: 'chưa hiểu vì sao cha không muốn tôi ngủ', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.3}}, them: [DEN_CAM, ThemNuocMat]}),
  canVat({neo: 'Đồng, đừng đốt', ten: 'đọc lại Đồng đừng đốt', nen: NEN_KHO, phong: [1.04, 1.1],
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}]}),
  canVat({neo: 'Chừa lại cho cha', ten: 'chừa lại cho cha lần cuối', nen: NEN_KHO, phong: [1.05, 1.12], cang: true, chuyen: {ra: 'den', dai: 0.8},
    vat: [{loai: 'node', node: <ChuSon dongCuoi />}], them: [{loai: 'mach', nhip: 36}]}),
];
export const Canh10: React.FC = () => <CanhNhip dan={DAN10} nhip={NHIP10} mo={[false, true]} />;
