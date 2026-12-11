// Chương 7 ld001 bản nét phẳng: cảnh 22–26, ông Tần mời về phủ, khách phòng có người hầu canh, thầy Thạch đo chỉ đỏ,
// lò đốt sân sau với đế giày thêu chữ Hạnh, bác Lương trao cuộn chỉ đỏ và tiếng chân trần trong đêm.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {Den, Lua, Tro} from '../../../hoat-hinh/hieu-ung';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {BanTayCan} from '../../../hoat-hinh/phang/ban-tay';
import {CuonChiDo, GayKheu, GheGo, GiayGiayTheu} from '../../../hoat-hinh/phang/dao-cu';
import {DoCode} from '../../../hoat-hinh/phang/do-code';
import {CanhNhip, ketThuc, useNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';

// Tay cận cảnh có ngón (thay bàn tay tròn): cùng tham số với TayTronCan để đổi chỗ dùng; có đồ cầm thì tay nắm, không thì xòe khép nhẹ.
const TayCan: React.FC<{x: number; y: number; s?: number; xoay?: number; da?: string; mauTay?: string; run?: boolean; seed?: string; tuDuoi?: boolean; dang?: 'xoe' | 'cham' | 'nam' | 'cam' | 'chi' | 'ut'; children?: React.ReactNode}> = ({s = 1, xoay = 0, tuDuoi, dang, children, ...r}) => (
  <BanTayCan {...r} s={s * 0.8} xoay={tuDuoi ? xoay : xoay + 180} dang={dang ?? (children ? 'cam' : 'cham')}>{children}</BanTayCan>
);

const DONG = 'dong';
const LUONG = 'luong';
const TAN = 'tan';
const HA = 'ha';
const THACH = 'thach';
const LO = 'lo';

const Y = 1030;
const VIEN = '#1b1414';
const NEN_TIEM = 'tiem-chay';
const NEN_TIEM_KY = 'tiem-hang-ma';
const NEN_PHONG = 'phong-ngu';
const NEN_HANH_LANG = 'hien-phu-tan';
const NEN_AO = 'ho-sen';

const TIEM_NGAY = {nen: NEN_TIEM, gio: 'ngay' as const};
const PHONG_CHIEU = {nen: NEN_PHONG, gio: 'chieu' as const};
const PHONG_DEM = {nen: NEN_PHONG, gio: 'dem' as const};
const HANH_LANG = {nen: NEN_HANH_LANG, gio: 'dem' as const, loc: 'brightness(0.76)'};
const SAN_SAU = {nen: NEN_AO, gio: 'dem' as const};

const BUI_NANG: Them = {loai: 'tro', so: 22, mau: 'rgba(255,250,230,0.75)', seed: 'bui-nang-c7', vung: [400, 300, 1600, 1000]};
const DEN_PHONG: Them = {loai: 'den', x: 430, y: 470, r: 280, mau: 'rgba(255,190,110,0.85)', muc: 0.42, seed: 'den-phong-c7'};
const TRANG_AO: Them = {loai: 'den', x: 1450, y: 200, r: 720, mau: 'rgba(170,195,255,0.72)', muc: 0.32, seed: 'trang-ao-c7'};

// ---------------------------------------------------------------- đạo cụ và hình riêng của chương 7
// Túi đồ nghề của Đồng (nâu) và túi vải đen của thầy Thạch, gốc ở quai cầm.
const TuiVai: React.FC<{den?: boolean}> = ({den = false}) => (
  <g>
    <path d="M -34 28 Q -30 -18 0 -18 Q 30 -18 34 28" fill="none" stroke={VIEN} strokeWidth={10} strokeLinecap="round" />
    <path d="M -42 20 Q 0 8 42 20 L 48 108 Q 0 126 -48 108 Z" fill={den ? '#18181e' : '#5e4938'} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -41 22 Q 0 36 41 22" fill="none" stroke={den ? '#4b4650' : '#8d7158'} strokeWidth={5} />
  </g>
);

// Túi vải đen đặt trên mặt bàn gỗ trong khách phòng.
const TuiDenDat: React.FC = () => (
  <g transform="translate(0 -114) scale(0.95)">
    <ellipse cx={0} cy={116} rx={52} ry={9} fill="rgba(0,0,0,0.4)" />
    <TuiVai den />
  </g>
);

// Nước mắt bác Lương ở cận mặt (bác câm suốt chương 7, chỉ khóc).
const NuocMatLuong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {[875, 1045].map((x, k) => {
        const y = 550 + ((f * 1.4 + k * 60) % 130);
        const o = Math.sin((Math.PI * ((f * 1.4 + k * 60) % 130)) / 130);
        return <path key={x} d={`M ${x} ${y - 20} Q ${x - 9} ${y} ${x} ${y + 11} Q ${x + 9} ${y} ${x} ${y - 20} Z`} fill="#b9d9e8" opacity={o * 0.78} />;
      })}
    </svg>
  );
};
const THEM_NUOC_MAT_LUONG: Them = {loai: 'C', C: NuocMatLuong, lop: 'man'};

// Hai người hầu đứng xa ở hành lang, tay chắp trước bụng, miệng cười, mắt không rời Đồng.
const HaiNguoiHau: React.FC = () => (
  <>
    <NguoiPhang x={840} y={880} s={0.8} vai="dv-thieu-nu" seed="hau-1-c7" quay={-0.35} nhin={-1} bieu={[[0, 'thuong']]} tayT={46} tayP={46} />
    <NguoiPhang x={1120} y={880} s={0.8} vai="dv-dan-lang-nu" seed="hau-2-c7" quay={-0.35} nhin={-1} bieu={[[0, 'thuong']]} tayT={46} tayP={46} />
  </>
);

// Sợi chỉ đỏ căng từ tay thầy Thạch sang người Đồng trong cảnh đo người.
const SoiChiDoNguoi: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const buoc = interpolate(f, [0, dur * 0.3, dur * 0.65, dur], [0, 1, 2, 3], clamp);
  const yDong = buoc < 1 ? 885 : buoc < 2 ? 815 : buoc < 3 ? 895 : 765; // cổ tay, ngực, eo, cổ
  const xThach = 1090;
  const xDong = 795;
  const chung = Math.sin(f / 8) * 6;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <path d={`M ${xThach} 760 Q ${(xThach + xDong) / 2} ${yDong + chung} ${xDong} ${yDong}`} fill="none" stroke={VIEN} strokeWidth={9} strokeLinecap="round" />
      <path d={`M ${xThach} 760 Q ${(xThach + xDong) / 2} ${yDong + chung} ${xDong} ${yDong}`} fill="none" stroke="#c51f1f" strokeWidth={4.5} strokeLinecap="round" />
      <ellipse cx={xDong - 15} cy={yDong} rx={26} ry={7} fill="none" stroke="#c51f1f" strokeWidth={5} />
    </svg>
  );
};

// Cận cảnh đo ngón út cong của Đồng: chỉ nét này vẽ ngón tay vì ngón út cong là chi tiết truyện.
const DoNgonUtCan: React.FC = () => {
  const f = useCurrentFrame();
  const xiet = interpolate(f, [20, 46], [0, 1], {...clamp, easing: ease});
  const siet = 1 - 0.14 * xiet;
  return (
    <>
      <BanTayCan x={760} y={840} s={0.95} xoay={18} dang="ut" ngonUtCong da="#f5d5b8" mauTay="#2e3452" seed="ut-dong-c7" />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {/* vòng chỉ đỏ quấn quanh gốc ngón út cong rồi siết lại */}
        <g transform={`translate(838 698) rotate(32) scale(${siet} 1)`}>
          <ellipse cx={0} cy={0} rx={36} ry={13} fill="none" stroke={VIEN} strokeWidth={13} />
          <ellipse cx={0} cy={0} rx={36} ry={13} fill="none" stroke="#c51f1f" strokeWidth={7} />
        </g>
        <path d={`M ${874} 712 Q 1120 ${740 + xiet * 14} 1420 790`} fill="none" stroke={VIEN} strokeWidth={11} strokeLinecap="round" />
        <path d={`M ${874} 712 Q 1120 ${740 + xiet * 14} 1420 790`} fill="none" stroke="#c51f1f" strokeWidth={6} strokeLinecap="round" />
      </svg>
      <TayCan x={1480} y={820} s={0.58} xoay={-24} tuDuoi da="#d9a77f" mauTay="#625f67" seed="thach-keo-chi-c7">
        <g transform="scale(0.85)"><CuonChiDo /></g>
      </TayCan>
    </>
  );
};

// Cận cảnh cổ tay Đồng hằn vết chỉ đỏ khi ngồi trên giường.
const CoTayHanChi: React.FC = () => (
  <>
    <TayCan x={940} y={810} s={0.72} xoay={-10} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="co-tay-han-c7" />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <path d="M 862 872 Q 940 888 1018 872" fill="none" stroke="#b3262b" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
      <path d="M 866 882 Q 940 896 1014 882" fill="none" stroke="#7d1519" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
    </svg>
  </>
);

// Bóng hồi ức: sổ ghi chép mở sẵn + khung cô dâu giấy.
const SoGhiSanBong: React.FC = () => (
  <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
    <g transform="translate(230 390) scale(2.05)">
      <g>
        <path d="M -78 2 L 78 2 L 78 -102 L -78 -102 Z" fill="#5b3a22" stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -76 0 L 0 0 L 0 -100 L -76 -100 Z" fill="#efe3c2" stroke={VIEN} strokeWidth={4} />
        <path d="M 0 0 L 76 0 L 76 -100 L 0 -100 Z" fill="#efe3c2" stroke={VIEN} strokeWidth={4} />
        <text x={-38} y={-68} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d1a17">Mạc Đồng</text>
        <text x={-38} y={-46} textAnchor="middle" fontSize={9} fill="#1d1a17">giờ Tý</text>
        <text x={38} y={-68} textAnchor="middle" fontSize={9} fill="#8a1a20">ngón út cong</text>
        <text x={38} y={-46} textAnchor="middle" fontSize={9} fill="#1d1a17">hạ nguyên</text>
      </g>
    </g>
  </svg>
);

const KhungCoDauBong: React.FC = () => (
  <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
    <g transform="translate(230 415)">
      <ellipse cx={0} cy={-290} rx={44} ry={54} fill="#efe3c2" stroke={VIEN} strokeWidth={8} />
      <path d="M -52 -225 L 52 -225 L 66 -70 L -66 -70 Z" fill="#c4262e" stroke={VIEN} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -42 -70 L -24 0 M 42 -70 L 24 0" stroke={VIEN} strokeWidth={10} strokeLinecap="round" />
    </g>
  </svg>
);

// Lò đốt đặt ở sân sau và lớp tro nguội.
const LoDotTrongCanh: React.FC = () => (
  <>
    <Lua x={1420} y={965} rong={64} muc={0.22} seed="than-lo-c7" />
    <Tro so={12} mo={0.55} seed="tro-lo-c7" vung={[1180, 740, 1560, 1020]} mau="rgba(200,195,185,0.75)" />
  </>
);

// Cận cảnh bới lớp tro cũ mới xếp tầng trong miệng lò.
const TroLopTrongLo: React.FC = () => {
  const f = useCurrentFrame();
  const x = 980 + Math.sin(f / 14) * 55;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={0} width={1920} height={1080} fill="#1f1714" />
        <path d="M 180 1080 L 240 240 Q 960 40 1680 240 L 1740 1080 Z" fill="#3a2a22" stroke={VIEN} strokeWidth={14} />
        <ellipse cx={960} cy={760} rx={680} ry={240} fill="#4b4744" stroke={VIEN} strokeWidth={10} />
        <ellipse cx={960} cy={790} rx={580} ry={170} fill="#6b6762" />
        <ellipse cx={960} cy={820} rx={440} ry={115} fill="#88847e" />
        {[[-220, 790], [160, 815], [-40, 745], [290, 760]].map(([dx, y], k) => (
          <circle key={k} cx={960 + dx} cy={y} r={8} fill="#ff7828" opacity={0.45 + 0.35 * Math.sin(f / 6 + k)} />
        ))}
      </svg>
      <TayCan x={x} y={840} s={0.56} xoay={-25} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="boi-tro-c7" />
    </>
  );
};

// Mẩu đế giày bồi dày cháy mép với chữ "Hạnh" thêu chỉ vàng hiện dần bằng code.
const DeGiayTheuChu: React.FC<{hienChu?: boolean}> = ({hienChu = false}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh('Hạnh.');
  const p = hienChu ? interpolate(f, [Math.min(12, a - 24), Math.min(48, a + 12)], [0, 1], {...clamp, easing: ease}) : 0;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={0} width={1920} height={1080} fill="#25211f" />
        <ellipse cx={960} cy={780} rx={720} ry={240} fill="#504d49" stroke={VIEN} strokeWidth={10} />
        <ellipse cx={960} cy={800} rx={540} ry={160} fill="#726e68" />
        {/* mẩu đế giày cháy dở nằm nghiêng trên lớp tro */}
        <g transform="translate(960 540) rotate(-14)">
          <path d="M -290 60 Q -260 -20 -130 -40 L 140 -55 Q 270 -50 285 15 Q 275 85 170 95 L -160 110 Q -270 110 -290 60 Z" fill="#2c211a" stroke={VIEN} strokeWidth={12} strokeLinejoin="round" />
          <path d="M -230 50 Q -200 -5 -100 -20 L 125 -32 Q 220 -28 230 15 Q 220 64 140 72 L -130 85 Q -210 85 -230 50 Z" fill="#dfd1ae" stroke={VIEN} strokeWidth={7} />
          <path d="M -290 60 L -245 30 L -265 8 L -210 -25 M 210 -46 L 245 -18 L 285 15" fill="none" stroke="#18120f" strokeWidth={10} strokeLinecap="round" />
          {hienChu ? (
            <text x={30} y={42} textAnchor="middle" fontFamily={chuTay} fontSize={106} fontWeight={700} fill="#d9a428" stroke="#6c4908" strokeWidth={2.5} paintOrder="stroke"
              opacity={p} style={{clipPath: `inset(-20% ${100 - p * 100}% -20% 0)`}}>Hạnh</text>
          ) : null}
        </g>
      </svg>
      <TayCan x={630} y={840} s={0.58} xoay={22} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="nhom-de-giay-c7" />
    </>
  );
};

// Mẩu đế giày nhỏ trên tay Đồng khi bác Lương xuất hiện.
const DeGiayChayNho: React.FC = () => (
  <g transform="rotate(-12)">
    <path d="M -36 8 Q -32 -8 -14 -10 L 22 -12 Q 38 -8 38 4 Q 34 16 18 18 L -20 18 Q -34 18 -36 8 Z" fill="#dfd1ae" stroke={VIEN} strokeWidth={4} />
    <path d="M -36 8 L -28 0 L -32 -6 L -20 -10" fill="none" stroke="#2c211a" strokeWidth={5} />
  </g>
);

// Cận cảnh từng món đồ của cô gái cháy dở trong tro: khăn tay giấy, lược nhỏ, trâm bạc giả.
const DoCoGaiTrongTro: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={1920} height={1080} fill="#25211f" />
      <ellipse cx={960} cy={740} rx={760} ry={260} fill="#504d49" stroke={VIEN} strokeWidth={10} />
      {/* mẩu khăn tay giấy cháy mép */}
      <g transform="translate(560 560) rotate(-14)">
        <path d="M -140 -90 L 120 -100 L 145 70 L 40 95 L -20 55 L -90 85 L -150 20 Z" fill="#e5d9bc" stroke={VIEN} strokeWidth={9} strokeLinejoin="round" />
        <path d="M 40 95 L 145 70 L 120 -100" fill="none" stroke="#2c211a" strokeWidth={13} strokeLinecap="round" />
      </g>
      {/* chiếc lược giấy nhỏ */}
      <g transform="translate(990 610) rotate(12)">
        <rect x={-130} y={-55} width={260} height={54} rx={14} fill="#c4262e" stroke={VIEN} strokeWidth={9} />
        {[-105, -75, -45, -15, 15, 45, 75, 105].map((x) => (
          <rect key={x} x={x - 7} y={-2} width={14} height={68} rx={5} fill="#d8be8a" stroke={VIEN} strokeWidth={6} />
        ))}
      </g>
      {/* chiếc trâm bạc giả */}
      <g transform="translate(1390 540) rotate(-28)">
        <rect x={-12} y={-140} width={24} height={270} rx={10} fill="#c6cbd2" stroke={VIEN} strokeWidth={8} />
        <circle cx={0} cy={-155} r={34} fill="#d8dde4" stroke={VIEN} strokeWidth={9} />
        <circle cx={0} cy={-155} r={14} fill="#8b2228" stroke={VIEN} strokeWidth={5} />
      </g>
    </svg>
    <TayCan x={1020} y={910} s={0.5} xoay={-20} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="boi-do-han-y-c7" />
  </>
);

// Ký ức: mỗi năm vào hàn y, đồ của Kiều Hạnh bị đốt sạch thành tro.
const DotDoHanhKyUc: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(1150 980) scale(1.25)">
        <rect x={-180} y={-320} width={360} height={320} rx={140} fill="#904935" stroke={VIEN} strokeWidth={10} />
        <path d="M -95 0 L -95 -195 Q 0 -240 95 -195 L 95 0 Z" fill="#1e1512" stroke={VIEN} strokeWidth={8} />
      </g>
    </svg>
    <NguoiPhang x={640} y={Y} s={1.15} vai="ld001-ong-tan" seed="dot-do-hanh-c7" quay={0.5} nhin={1} tayT={48} cam={{T: 'xapGiayVang'}} />
    <Lua x={1150} y={880} rong={170} muc={0.95} seed="lua-ky-uc-c7" />
    <Tro so={34} seed="tro-ky-uc-c7" vung={[850, 220, 1450, 880]} mau="rgba(255,180,100,0.85)" />
  </>
);

// Cận cảnh bác Lương nâng đôi giày giấy đỏ tươi bằng bàn tay tròn.
const NangGiayGiayCan: React.FC = () => (
  <TayCan x={960} y={830} s={0.78} xoay={-8} run da="#d9a77f" mauTay="#8d8d94" tuDuoi seed="nang-giay-c7">
    <g transform="translate(0 -24) scale(0.9)"><GiayGiayTheu doi /></g>
  </TayCan>
);

// Chi tiết bác Lương chỉ vào ngực mình (kịch bản: "Rồi bác chỉ vào ngực mình... chỉ vào ngực mình lần nữa").
const LuongChiNgucCan: React.FC = () => {
  const f = useCurrentFrame();
  const dx = Math.sin(f / 7) * 18;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={540} y={140} width={840} height={940} rx={90} fill="#8d8d94" stroke={VIEN} strokeWidth={14} />
        <path d="M 860 140 L 960 320 L 1060 140" fill="#d9a77f" stroke={VIEN} strokeWidth={12} strokeLinejoin="round" />
        <path d="M 960 320 L 960 1080" stroke={VIEN} strokeWidth={8} opacity={0.45} />
        {[460, 620, 780].map((y) => <circle key={y} cx={960} cy={y} r={14} fill={VIEN} opacity={0.7} />)}
      </svg>
      <BanTayCan x={1220 + dx} y={760} s={0.76} xoay={-68} dang="chi" da="#d9a77f" mauTay="#8d8d94" seed="luong-chi-nguc-c7" />
    </>
  );
};

// Hồi ức: bác Lương ngồi làm đôi giày giấy mới và đặt trên bậc cửa tiệm cháy.
const LuongLamGiayKyUc: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(760 1030)"><GheGo lung="T" s={1.2} /></g>
      <rect x={980} y={800} width={380} height={36} rx={5} fill="#4d3221" stroke={VIEN} strokeWidth={7} />
      <rect x={1010} y={836} width={28} height={194} fill="#362216" stroke={VIEN} strokeWidth={7} />
      <rect x={1300} y={836} width={28} height={194} fill="#362216" stroke={VIEN} strokeWidth={7} />
      <g transform="translate(1160 792) scale(1.1)"><GiayGiayTheu doi /></g>
    </svg>
    <NguoiPhang x={760} y={Y} s={1.2} vai="dv-ong-cu" tu="ngoi" seed="luong-lam-giay-c7" quay={0.5} nhin={1} nhinY={0.6} bieu={[[0, 'buon']]} tayP={55} cam={{P: 'giayGiayDoi'}} />
  </>
);

const BacDatGiayKyUc: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={820} y={970} width={380} height={60} fill="#5c554c" stroke={VIEN} strokeWidth={7} />
      <g transform="translate(1030 960) scale(1.1)"><GiayGiayTheu doi /></g>
    </svg>
    <NguoiPhang x={740} y={Y} s={1.2} vai="dv-ong-cu" tu="xom" seed="luong-dat-giay-c7" quay={0.5} nhin={1} nhinY={0.7} bieu={[[0, 'buon']]} tayP={50} />
  </>
);

// Hồi ức bong bóng: bác Lương nhặt đôi giày trên bậc cửa tiệm (cảnh 5).
const NhatGiayBong: React.FC = () => (
  <>
    <NguoiPhang x={180} y={425} s={0.56} vai="dv-ong-cu" tu="xom" seed="luong-nhat-bong-c7" quay={0.45} nhin={1} nhinY={0.7} bieu={[[0, 'buon']]} />
    <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(310 400) scale(0.95)"><GiayGiayTheu doi /></g>
    </svg>
  </>
);

// Cuộn chỉ đỏ nhỏ xíu bó chặt bằng một sợi tóc dài đen.
const CuonChiToc: React.FC = () => (
  <g>
    <CuonChiDo />
    <path d="M -22 -14 Q 0 -4 22 -12 M -20 4 Q 0 14 20 2 M -16 -22 Q 4 12 -10 38" fill="none" stroke="#111117" strokeWidth={3.5} strokeLinecap="round" />
  </g>
);

// Cận cảnh bàn tay đặt cuộn chỉ bó tóc đen vào tay Đồng.
const TraoCuonChiCan: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const p = interpolate(f, [0, Math.max(1, dur * 0.75)], [0, 1], {...clamp, easing: ease});
  return (
    <>
      <TayCan x={880} y={840} s={0.62} xoay={-16} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="dong-nhan-chi-c7" />
      <TayCan x={1180 - p * 280} y={310 + p * 390} s={0.56} xoay={22} da="#d9a77f" mauTay="#8d8d94" seed="luong-trao-chi-c7">
        <g transform="scale(0.85)"><CuonChiToc /></g>
      </TayCan>
    </>
  );
};

// Cận cảnh Đồng siết cuộn chỉ đỏ và nó nóng rực như viên than vừa thổi.
const CuonChiNongCan: React.FC<{muc?: number}> = ({muc = 1}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const nong = interpolate(f, [0, dur], [0.25 * muc, muc], {...clamp, easing: ease});
  const co = 1 + Math.sin(f / 5) * 0.04;
  return (
    <>
      <Den x={960} y={760} r={240 + 180 * nong} mau="rgba(255,75,30,0.95)" muc={0.35 + 0.55 * nong} seed="cuon-chi-nong-c7" />
      <TayCan x={960} y={800} s={0.72} xoay={-8} run={nong > 0.45} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="siet-cuon-chi-c7">
        <g transform={`scale(${0.9 * co})`}><CuonChiToc /></g>
      </TayCan>
    </>
  );
};

// ---------------------------------------------------------------- hình riêng thêm cho kịch bản mới (2026-12-12)
// Mặt tro nơi bác Lương khều que viết chữ; chữ hiện đúng câu, các dòng viết trước vẫn nằm lại.
type DongKheu = {neo: string; lech?: number; chu: string};
const KheuTro: React.FC<{dong: DongKheu[]; y?: number}> = ({dong, y = 380}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  let but = 960;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={0} width={1920} height={1080} fill="#2a2522" />
        <ellipse cx={960} cy={640} rx={900} ry={470} fill="#4e4a46" stroke={VIEN} strokeWidth={10} />
        <ellipse cx={960} cy={680} rx={780} ry={390} fill="#6a665f" />
        {[[430, 880], [700, 960], [1180, 930], [1500, 860], [1000, 360]].map(([x, yy], k) => <ellipse key={k} cx={x} cy={yy - 200} rx={60 + k * 8} ry={14} fill="#5a564f" opacity={0.7} />)}
        {dong.map((d, k) => {
          const a = atCanh([d.neo, d.lech ?? 0]);
          const p = interpolate(f, [a, a + 24], [0, 1], {...clamp, easing: ease});
          if (p > 0 && p < 1) but = 330 + p * 560;
          return (
            <text key={k} textAnchor="start" x={330} y={y + k * 92} fontFamily={chuTay} fontSize={66} fontWeight={600} fill="#2e2924" stroke="#14100d" strokeWidth={1.2} opacity={p > 0 ? 0.92 : 0}
              style={{clipPath: `inset(-30% ${100 - p * 100}% -30% 0)`}}>{d.chu}</text>
          );
        })}
      </svg>
      <TayCan x={but + 160} y={900} s={0.5} xoay={-38} tuDuoi da="#d9a77f" mauTay="#8d8d94" seed="kheu-tro-c7">
        <g transform="translate(0 -10) scale(0.34) rotate(40)"><GayKheu /></g>
      </TayCan>
    </>
  );
};
const BOUT_1: DongKheu[] = [
  {neo: 'Bác Lương lấy que khều tro', lech: 1.1, chu: 'Phủ có người canh.'},
  {neo: 'Tiệm ông Mạc họ kiêng', chu: 'Tiệm ông Mạc họ kiêng,'},
  {neo: 'Tiệm ông Mạc họ kiêng', lech: 1.1, chu: 'lửa ông ấy còn ở đó.'},
  {neo: 'Cô ấy tìm được', chu: 'Cô ấy tìm được.'},
  {neo: 'Rồi viết thêm', lech: 0.7, chu: 'Năm nay, để cháu thấy.'},
];
const BOUT_2: DongKheu[] = [
  {neo: 'Bác viết lên lớp tro mới', lech: 1.0, chu: 'Đốt kiệu là hủy hôn ước.'},
  {neo: 'Họ cần nó', chu: 'Họ cần nó.'},
  {neo: 'Kiệu còn, hôn ước còn', chu: 'Kiệu còn, hôn ước còn.'},
  {neo: 'Tên ghi bằng chỉ của chính', chu: 'Tên ghi bằng chỉ của chính'},
  {neo: 'Tên ghi bằng chỉ của chính', lech: 1.2, chu: 'người ấy, không ai gỡ được.'},
];

// Nắm tóc đen bó chỉ đỏ (trong túi thầy Thạch), đơn vị nhỏ như cuộn chỉ để đặt trong tay.
const NamToc: React.FC = () => (
  <g>
    {/* một lọn tóc đen buộc chỉ đỏ: các sợi thon dần ở hai đầu, chỉ đỏ quấn ba vòng ở giữa */}
    <path d="M -16 -44 Q -30 0 -14 46 Q -8 0 -16 -44 Z M -2 -48 Q -14 0 0 50 Q 10 0 -2 -48 Z M 12 -44 Q 2 0 18 46 Q 24 0 12 -44 Z" fill="#0e0e14" stroke="#0e0e14" strokeWidth={3} strokeLinejoin="round" />
    <path d="M -20 -14 Q 0 -8 22 -14 M -20 -6 Q 0 0 22 -6 M -20 2 Q 0 8 22 2" fill="none" stroke={VIEN} strokeWidth={9} strokeLinecap="round" />
    <path d="M -20 -14 Q 0 -8 22 -14 M -20 -6 Q 0 0 22 -6 M -20 2 Q 0 8 22 2" fill="none" stroke="#c51f1f" strokeWidth={5} strokeLinecap="round" />
    <path d="M 22 2 Q 32 14 26 26 M 22 -2 Q 36 6 34 20" fill="none" stroke="#c51f1f" strokeWidth={3.5} strokeLinecap="round" />
  </g>
);
// Cận hai bàn tay: cuộn chỉ bó tóc của bác Lương và nắm tóc bó chỉ của thầy Thạch, cùng màu.
const NamTocSoSanh: React.FC = () => (
  <>
    <TayCan x={720} y={830} s={0.6} xoay={14} tuDuoi da="#d9a77f" mauTay="#8d8d94" seed="chi-luong-c7"><g transform="scale(0.9)"><CuonChiToc /></g></TayCan>
    <TayCan x={1210} y={830} s={0.6} xoay={-14} tuDuoi da="#d9a77f" mauTay="#625f67" seed="toc-thach-c7"><g transform="scale(0.9)"><NamToc /></g></TayCan>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <path d="M 840 360 Q 960 300 1080 360" fill="none" stroke="#d8cfba" strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" opacity={0.7} />
    </svg>
  </>
);
// Bong bóng: đôi giày thêu cùng cuộn chỉ, cô Hạnh thêu lúc còn sống.
const TheuBong: React.FC = () => (
  <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
    <g transform="translate(230 330) scale(2.3)"><GiayGiayTheu doi /></g>
    <g transform="translate(112 168) scale(2.2)"><CuonChiDo /></g>
    <path d="M 148 178 Q 190 120 260 190 T 340 250" fill="none" stroke="#c51f1f" strokeWidth={5} strokeLinecap="round" strokeDasharray="2 12" />
  </svg>
);
// Bong bóng: nửa chiếc kiệu chưa đốt, có hoặc không có nắm tóc buộc ở cột.
const NuaKieuBong: React.FC<{toc?: boolean}> = ({toc = false}) => (
  <>
    <DoCode ten="kieuHoa" x={230} y={410} cao={290} />
    {toc ? <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(340 250) scale(2.2)"><NamToc /></g></svg> : null}
  </>
);

// Dấu chân trần ướt in rõ từng ngón (cận).
const DauChanCan: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const dau = (x: number, y: number, lat: boolean, k: number) => {
    const o = interpolate(f, [k * 12, k * 12 + 14], [0, 0.92], {...clamp, easing: ease});
    return (
      <g key={k} transform={`translate(${x} ${y}) rotate(${lat ? 8 : -8}) scale(${lat ? -1 : 1} 1)`} opacity={o}>
        <ellipse cx={0} cy={60} rx={74} ry={118} fill="#101a28" />
        <ellipse cx={-6} cy={-22} rx={54} ry={42} fill="#101a28" />
        {[[-56, -64, 15], [-28, -92, 17], [4, -100, 17], [36, -92, 16], [64, -66, 14]].map(([tx, ty, r], j) => <circle key={j} cx={tx} cy={ty} r={r} fill="#101a28" />)}
        <ellipse cx={-30} cy={20} rx={20} ry={50} fill="#a8c9e8" opacity={0.22} />
      </g>
    );
  };
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={1920} height={1080} fill="#3a2d22" />
      {Array.from({length: 18}, (_, k) => <path key={k} d={`M ${k * 110 - 20} 0 L ${k * 110 + 10} 1080`} stroke="#2a1f17" strokeWidth={6} opacity={0.7} />)}
      {dau(760, 560, false, 0)}
      {dau(1150, 400, true, 1)}
      <ellipse cx={1000} cy={760} rx={Math.min(260, dur * 4)} ry={34} fill="#6f8aa6" opacity={0.18} />
    </svg>
  );
};
// Hàng dấu chân ướt chạy ngang sàn phòng từ cửa sổ tới bàn lễ; hiện dần theo nhịp nếu `tien`.
const DauChanSan: React.FC<{x0: number; x1: number; tien?: boolean}> = ({x0, x1, tien = false}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const n = Math.max(2, Math.round(Math.abs(x1 - x0) / 120));
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {Array.from({length: n}, (_, k) => {
        const p = k / (n - 1);
        const x = x0 + (x1 - x0) * p, y = 1000 + (k % 2 ? 14 : -14) - p * 20;
        const o = tien ? interpolate(f, [p * dur * 0.8, p * dur * 0.8 + 10], [0, 0.85], clamp) : 0.85;
        return (
          <g key={k} transform={`translate(${x} ${y}) scale(${0.55 + p * 0.25})`} opacity={o}>
            <ellipse cx={0} cy={0} rx={22} ry={40} fill="#101a28" transform="rotate(86)" />
            {[-12, -4, 4, 12].map((ty, j) => <circle key={j} cx={44 + Math.abs(j - 1.5) * -1} cy={ty * 0.8} r={4.5} fill="#101a28" />)}
            <ellipse cx={-4} cy={-12} rx={8} ry={14} fill="#a8c9e8" opacity={0.34} />
          </g>
        );
      })}
    </svg>
  );
};
// Bàn lễ gỗ có tấm lụa đỏ trống thầy Thạch đặt sẵn.
const BanLeLua: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    <ellipse cx={1500} cy={1010} rx={260} ry={22} fill="rgba(0,0,0,0.38)" />
    <rect x={1260} y={760} width={480} height={34} rx={6} fill="#5a3b24" stroke={VIEN} strokeWidth={7} />
    <rect x={1290} y={794} width={30} height={216} fill="#44291a" stroke={VIEN} strokeWidth={7} />
    <rect x={1680} y={794} width={30} height={216} fill="#44291a" stroke={VIEN} strokeWidth={7} />
    <path d="M 1310 756 L 1700 756 L 1730 700 L 1340 700 Z" fill="#c4262e" stroke={VIEN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 1340 700 L 1730 700" stroke="#e1b042" strokeWidth={5} />
  </svg>
);
// Cận tấm lụa đỏ trống và vũng nước hình bàn chân đọng đúng chỗ dấu chân dừng.
const LuaVungNuoc: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const p = interpolate(f, [dur * 0.25, dur * 0.7], [0, 1], {...clamp, easing: ease});
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={1920} height={1080} fill="#3a2a1f" />
      <path d="M 300 150 L 1620 150 L 1740 940 L 180 940 Z" fill="#b9222a" stroke={VIEN} strokeWidth={14} strokeLinejoin="round" />
      <path d="M 380 230 L 1540 230 L 1640 860 L 280 860 Z" fill="none" stroke="#e1b042" strokeWidth={6} strokeDasharray="22 14" opacity={0.7} />
      <g transform="translate(960 640)" opacity={p}>
        <ellipse cx={0} cy={44} rx={76 * (0.6 + 0.4 * p)} ry={116 * (0.6 + 0.4 * p)} fill="#162231" opacity={0.85} />
        <ellipse cx={-6} cy={-24} rx={56} ry={42} fill="#162231" opacity={0.85} />
        {[[-52, -66], [-26, -92], [4, -98], [34, -90], [58, -64]].map(([tx, ty], j) => <circle key={j} cx={tx} cy={ty} r={14} fill="#162231" opacity={0.85} />)}
        <ellipse cx={-28} cy={10} rx={18} ry={46} fill="#a8c9e8" opacity={0.3} />
        <ellipse cx={0} cy={44} rx={120} ry={160} fill="none" stroke="#a8c9e8" strokeWidth={3} opacity={0.25 * (1 - p * 0.3)} />
      </g>
    </svg>
  );
};

// ======================================================================== cảnh 22: ông Tần mời về phủ
const DAN22: DanCanh = {
  ...TIEM_NGAY, y: Y, s: 1.2,
  nguoi: {
    luong: {vai: 'dv-ong-cu', x: 350, h: 1},
    dong: {vai: 'dv-co-gai-tre', x: 700, lat: true, h: 1},
    tan: {vai: 'ld001-ong-tan', x: 1750, h: -1, an: true, cam: {T: 'hopBanhTra', P: <g />}},
    ha: {vai: 'ld001-co-ha', x: 1540, h: -1, an: true},
  },
};

// @@canh 22
export const NHIP22: Nhip[] = [
  diQua({neo: 'Bác Lương đưa tôi ra lối sau', ten: 'bác dắt Đồng ra lối sau lúc hửng sáng', gio: 'chieu', tam: [450, 700], tam1: [600, 700], phong: [1.0, 1.06],
    doi: {luong: {x: 60}, dong: {x: 400}},
    nguoi: {luong: {di: {x: 350, tu: 0.1, den: 3.8}, nhin: 1, bieu: 'buon'}, dong: {di: {x: 700, tu: 0.1, den: 3.8}, nhin: 1, bieu: 'lo'}}}),
  diQua({neo: 'Gần trưa, ông Tần đích thân', ten: 'ông Tần bước tới tiệm cầm hộp bánh', tam: [DONG, TAN], phong: [1.0, 1.06],
    nguoi: {tan: {di: {x: 1140, tu: 0.1, den: 2.9, vao: true}, nhin: -1}, dong: {nhin: 1, bieu: 'lo'}, luong: {nhin: 1, bieu: 'buon'}}, them: [BUI_NANG]}),
  canMat({neo: 'Gần trưa, ông Tần đích thân', lech: 3.2, ten: 'áo dài đen cài kín cổ nụ cười quen', ai: TAN, phong: [1.95, 2.1],
    nguoi: {tan: {bieu: 'thuong', nhin: -0.6}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Tiệm này mái dột', ten: 'ông Tần chê tiệm mái dột tường thủng', tam: [DONG, TAN], phong: [1.14, 1.22],
    nguoi: {tan: {noi: ['Tiệm này mái dột'], nhin: -1, nhinY: -0.45, tayT: 42}, dong: {nhin: 1, bieu: 'thuong'}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Trong phủ có sẵn xưởng', ten: 'mời sang xưởng hậu viện', tam: [DONG, TAN], phong: [1.22, 1.3],
    nguoi: {tan: {noi: ['Trong phủ có sẵn xưởng'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Cô dọn hẳn đồ nghề', ten: 'bảo dọn đồ ở luôn khách phòng', tam: [DONG, TAN], phong: [1.16, 1.24],
    nguoi: {tan: {noi: ['Cô dọn hẳn đồ nghề'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [BUI_NANG]}),
  canMat({neo: 'Ông biết tôi vào kho', ten: 'Đồng đoán ông biết chuyện vào kho', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'lo', nhin: 1}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Đây là lúc ông kéo', ten: 'ông kéo Đồng vào tầm tay', tam: [DONG, TAN], phong: [1.1, 1.18], cang: true,
    nguoi: {tan: {nhin: -1, bieu: 'thuong', tayT: 30}, dong: {nhin: 1, bieu: 'dutKhoat'}}, them: [BUI_NANG, {loai: 'mach', nhip: 38}]}),
  dungNoi({neo: 'Tôi mỉm cười, nói', ten: 'Đồng mỉm cười vâng lời ông', tam: [DONG, TAN], phong: [1.18, 1.26],
    nguoi: {dong: {noi: ['Tôi mỉm cười, nói'], bieu: 'thuong', cui: [[1.2, 0], [1.8, 0.35], [2.4, 0]], nhin: 1}, tan: {nhin: -1}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Tôi thu dọn túi đồ nghề', ten: 'xách túi siết tay từ biệt bác Lương', tam: [LUONG, DONG], phong: [1.12, 1.2],
    doi: {dong: {lat: false, cam: {P: <TuiVai />, T: <g />}}},
    nguoi: {dong: {nhin: -1, bieu: 'buon', toi: {T: {giua: [LUONG, DONG], dy: 18}}}, luong: {nhin: 1, bieu: 'buon', toi: {P: {giua: [LUONG, DONG], dy: 18}}}}, them: [BUI_NANG]}),
  canMat({neo: 'Bác nhìn xuống đất', ten: 'bác Lương cúi mặt nhìn đất vì sợ', ai: LUONG, phong: [2.0, 2.14],
    nguoi: {luong: {bieu: 'buon', nhinY: 0.9, cui: 0.25, run: true}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Cô Hà cũng được ông Tần', ten: 'cô Hà được mời sang trông nom cơm nước', tam: [TAN, HA], phong: [1.05, 1.12],
    doi: {ha: {an: false}},
    nguoi: {ha: {bieu: 'lo', nhin: -1, nhinY: 0.5, cui: [[3.0, 0], [3.6, 0.3]]}, tan: {noi: ['Cô Hà cũng được ông Tần'], nhin: 1, tayT: 46}, dong: {nhin: 1}}, them: [BUI_NANG]}),
  canMat({neo: 'Cô Hà không dám từ chối', ten: 'cô Hà cúi đầu không dám từ chối', ai: HA, phong: [2.0, 2.14],
    nguoi: {ha: {bieu: 'buon', nhin: -1, nhinY: 0.5, cui: 0.3}}, them: [BUI_NANG]}),
  canMat({neo: 'Tôi hiểu đó cũng là sợi dây', ten: 'sợi dây buộc Đồng: đi thì cô ở lại chịu', ai: DONG, phong: [2.0, 2.15], cang: true, chuyen: {ra: 'den', dai: 0.75},
    doi: {dong: {lat: true}}, nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [BUI_NANG, {loai: 'mach', nhip: 34}]}),
];
export const Canh22: React.FC = () => <CanhNhip dan={DAN22} nhip={NHIP22} mo={[true, false]} />;

// ======================================================================== cảnh 23: khách phòng hậu viện, hai người hầu
const DAN23: DanCanh = {
  ...PHONG_DEM, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 560, y: 840, s: 1.1, tu: 'ngoi', lat: true, h: 1, bieu: 'lo'},
  },
};

// @@canh 23
export const NHIP23: Nhip[] = [
  dungNoi({neo: 'Khách phòng nằm ở hậu viện', ten: 'khách phòng nhìn ra hồ rêu xanh sẫm', tam: [960, 480], tam1: [640, 620], phong: [1.0, 1.08],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Cửa không khóa', ten: 'ra hành lang thấy hai người hầu đứng xa', ...HANH_LANG, an: [DONG], tam: [960, 620], phong: [1.0, 1.08],
    giua: <><NguoiPhang x={380} y={Y} s={1.2} vai="dv-co-gai-tre" lat seed="dong-hl-c23" quay={0.5} nhin={1} bieu={[[0, 'lo']]} /><HaiNguoiHau /></>}),
  dungNoi({neo: 'Cửa không khóa', lech: 3.1, ten: 'miệng cười tay chắp mắt không rời', ...HANH_LANG, an: [DONG], tam: [980, 560], phong: [1.4, 1.5], cang: true, chuyen: {ra: 'den', dai: 0.65},
    giua: <HaiNguoiHau />, them: [{loai: 'mach', nhip: 38}]}),
];
export const Canh23: React.FC = () => <CanhNhip dan={DAN23} nhip={NHIP23} mo={[true, false]} />;

// ======================================================================== cảnh 24: thầy Thạch đo người bằng chỉ đỏ
const DAN24: DanCanh = {
  ...PHONG_CHIEU, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 780, lat: true, h: 1},
    thach: {vai: 'ld001-thay-thach', x: 1750, h: -1, an: true, cam: {P: <TuiVai den />, T: <g />}},
  },
  vat: {
    tuiDen: {C: TuiDenDat, x: 1520, y: 785, an: true},
  },
};

// @@canh 24
export const NHIP24: Nhip[] = [
  diQua({neo: 'Thầy Thạch đến vào chiều', ten: 'thầy Thạch bước vào phòng chiều ngày hai', tam: [DONG, THACH], phong: [1.0, 1.06],
    nguoi: {thach: {di: {x: 1320, tu: 0.1, den: 1.6, vao: true}, nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_PHONG]}),
  canMat({neo: 'Mặt ông ta dài', ten: 'mặt dài như quả bầu mắt sáng như chim', ai: THACH, phong: [1.95, 2.1],
    nguoi: {thach: {bieu: 'thuong', nhin: -0.6}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Mặt ông ta dài', lech: 2.6, ten: 'mùi hương trầm lẫn mùi tanh đồng cũ', tam: [DONG, THACH], phong: [1.1, 1.18],
    nguoi: {thach: {nhin: -1}, dong: {nhin: 1, bieu: 'ngui', ngui: [[0.2, 2.2]]}},
    them: [DEN_PHONG, {loai: 'mui', tu: 0.1, x0: 1260, y0: 660, x1: 820, y1: 680, mau: 'rgba(185,175,145,0.52)', day: 5, so: 3, bien: 18, mo: 0.55, giua: 28}]}),
  dungNoi({neo: 'Ông không chào', ten: 'đặt túi đen lên bàn rút cuộn chỉ đỏ', tam: [DONG, THACH], phong: [1.04, 1.12],
    doi: {tuiDen: {an: false}, thach: {cam: {P: <g />, T: 'cuonChiDo'}}},
    nguoi: {thach: {tayP: [[0.4, 52], [1.6, 15]], tayT: [[1.6, 15], [2.8, 52]], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_PHONG]}),
  canMat({neo: 'Xin lỗi cô Mạc', ten: 'xin lỗi cô Mạc cho phép tôi đo', ai: THACH, phong: [1.98, 2.12],
    nguoi: {thach: {noi: ['Xin lỗi cô Mạc', 'Cho phép tôi đo.'], bieu: 'thuong', nhin: -0.6}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Ông không chờ tôi đồng ý', ten: 'bước sát lại không chờ gật đầu', tam: [DONG, THACH], phong: [1.14, 1.22],
    doi: {thach: {cam: {T: 'cuonChiDoKeo'}}},
    nguoi: {thach: {di: {x: 1120, tu: 0.1, den: 1.1}, nhin: -1}, dong: {giat: [0.9], bieu: 'lo', nhin: 1}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Ông quấn sợi chỉ đỏ quanh cổ tay tôi', ten: 'quấn chỉ đỏ quanh cổ tay ngực eo cổ', tam: [DONG, THACH], phong: [1.14, 1.24],
    nguoi: {thach: {tayT: [[0.3, 48], [1.8, 80], [3.4, 95]], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}},
    giua: <SoiChiDoNguoi />, them: [DEN_PHONG]}),
  canMat({neo: 'Ông quấn sợi chỉ đỏ quanh cổ tay tôi', lech: 3.6, ten: 'ngón tay lạnh toát da nổi gai', ai: DONG, phong: [2.0, 2.15], cang: true,
    nguoi: {dong: {bieu: 'lo', giat: [0.1], run: true, moHoi: true, nhin: 1}}, them: [DEN_PHONG]}),
  canVat({neo: 'Ông đo cả ngón út tay trái', ten: 'quấn chỉ xiết quanh ngón út cong', nen: NEN_PHONG, phong: [1.0, 1.06], cang: true,
    vat: [{loai: 'node', node: <DoNgonUtCan />}], them: [{loai: 'mach', nhip: 34}]}),
  dungNoi({neo: 'Cong thật, ông ta thì thầm', ten: 'cong thật đúng như cô Hà khai', tam: [DONG, THACH], phong: [1.12, 1.2],
    doi: {thach: {cam: {T: <g />}}},
    nguoi: {thach: {noi: ['Cong thật, ông ta thì thầm.', 'Đúng như cô Hà khai.'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Ông ghé sát hít một hơi', ten: 'ghé sát hít hơi nói kiệu quen hơi cô', tam: [DONG, THACH], phong: [1.16, 1.24],
    nguoi: {thach: {noi: ['Ông ghé sát hít một hơi'], cui: [[0.2, 0], [1.0, 0.3], [3.2, 0.1]], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}},
    them: [DEN_PHONG, {loai: 'mui', tu: 0.4, x0: 1260, y0: 660, x1: 820, y1: 680, mau: 'rgba(185,175,145,0.52)', day: 5, so: 3, bien: 18, mo: 0.55, giua: 28}]}),
  canMat({neo: 'Ông ta không biết đêm ấy', ten: 'ông không biết đêm ấy tôi chưa chợp mắt', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Ông cất chỉ, và đi', ten: 'cất chỉ rồi bước ra', tam: [DONG, THACH], phong: [1.1, 1.16],
    nguoi: {thach: {di: {x: 1850, tu: 0.2, den: 1.4, ra: true}, nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Tôi ngồi xuống giường', ten: 'ngồi giường nhìn cổ tay hằn vết chỉ', tam: [DONG], phong: [1.18, 1.28],
    doi: {dong: {tu: 'ngoi', x: 560, y: 840, s: 1.1}, thach: {an: true}, tuiDen: {an: true}},
    nguoi: {dong: {nhin: 1, nhinY: 0.7, tayT: 58, bieu: 'buon'}}, them: [DEN_PHONG]}),
  canVat({neo: 'Tôi ngồi xuống giường', lech: 1.2, ten: 'vết hằn chỉ đỏ trên cổ tay', nen: NEN_PHONG, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <CoTayHanChi />}]}),
  hoiUc({kieu: 'bong', neo: 'Ngón út tôi, giờ sinh tôi', ten: 'ngón út giờ sinh dáng đều ghi sẵn trong sổ', quanh: DONG, dx: 300, dy: -220, r: 195, tam: [DONG], phong: [1.15, 1.24],
    noi: <SoGhiSanBong />, nguoi: {dong: {bieu: 'lo', nhin: 1}}, them: [DEN_PHONG]}),
  canMat({neo: 'Họ chờ tôi mười năm', ten: 'chờ mười năm không phải để thuê làm thợ', ai: DONG, phong: [2.02, 2.18], cang: true,
    nguoi: {dong: {bieu: 'lo', run: true, nhin: 1}}, them: [DEN_PHONG, {loai: 'mach', nhip: 32}]}),
  dungNoi({neo: 'Họ chờ tôi như chờ', ten: 'chờ như chờ món hàng đặt từ lâu', tam: [DONG], phong: [1.14, 1.24], cang: true,
    nguoi: {dong: {bieu: 'buon', run: true, nhin: 1}}, them: [DEN_PHONG, {loai: 'mach', nhip: 34}]}),
  dungNoi({neo: 'Đêm ấy, tôi không ngủ', ten: 'đêm không ngủ còn chín ngày', ...PHONG_DEM, tam: [DONG], phong: [1.2, 1.3],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [DEN_PHONG]}),
  hoiUc({kieu: 'bong', neo: 'Tôi sẽ giả vờ ngoan', ten: 'giả ngoan làm cô dâu giấy đúng số đo', ...PHONG_DEM, quanh: DONG, dx: 300, dy: -220, r: 185, tam: [DONG], phong: [1.16, 1.24],
    noi: <KhungCoDauBong />, nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [DEN_PHONG]}),
  canMat({neo: 'Điều tôi cần biết trước hết', ten: 'cần biết Kiều Hạnh còn lại gì trong phủ', ...PHONG_DEM, ai: DONG, phong: [2.0, 2.15], chuyen: {ra: 'den', dai: 0.7},
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [DEN_PHONG]}),
];
export const Canh24: React.FC = () => <CanhNhip dan={DAN24} nhip={NHIP24} mo={[false, false]} />;

// ======================================================================== cảnh 25: lò đốt sân sau, đế giày "Hạnh"
const DAN25: DanCanh = {
  ...SAN_SAU, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 240, lat: true, h: 1},
    hau1: {vai: 'dv-thieu-nu', x: 760, y: Y - 67, s: 1.2, tu: 'ngoi', an: true, phu: true},
    hau2: {vai: 'dv-dan-lang-nu', x: 1160, y: Y - 67, s: 1.2, tu: 'ngoi', an: true, phu: true},
  },
  vat: {
    lo: {do: 'loHoaVang', x: 1420, y: Y, cao: 300, bong: 340},
    ghe1: {C: () => <GheGo lung="T" s={1.2} />, x: 760, y: Y, an: true},
    ghe2: {C: () => <GheGo lung="P" s={1.2} />, x: 1160, y: Y, an: true},
  },
};

// @@canh 25
export const NHIP25: Nhip[] = [
  diQua({neo: 'Giữa đêm, tôi lẻn khỏi phòng', ten: 'giữa đêm lẻn qua cửa sổ xuống bờ hồ', tam: [600, 700], tam1: [800, 700], phong: [1.0, 1.06],
    nguoi: {dong: {di: {x: 620, tu: 0.1, den: 2.8}, nhin: 1, bieu: 'lo'}}, them: [TRANG_AO]}),
  dungNoi({neo: 'Hai người hầu ngủ gục', ten: 'hai người hầu ngủ gục trên ghế', ...HANH_LANG, an: [DONG, LO], tam: [960, 650], phong: [1.08, 1.16],
    doi: {hau1: {an: false}, hau2: {an: false}, ghe1: {an: false}, ghe2: {an: false}, lo: {an: true}},
    nguoi: {hau1: {bieu: 'nham', cui: 0.45, nhin: -0.3}, hau2: {bieu: 'nham', cui: 0.45, nhin: 0.3}}}),
  diQua({neo: 'Tôi men theo bức tường hậu viện', ten: 'men tường vòng ra sân sau bờ hồ', tam: [900, 680], tam1: [1100, 680], phong: [1.0, 1.06],
    doi: {hau1: {an: true}, hau2: {an: true}, ghe1: {an: true}, ghe2: {an: true}, lo: {an: false}},
    nguoi: {dong: {di: {x: 1080, tu: 0.1, den: 3.4}, nhin: 1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Tôi men theo bức tường hậu viện', lech: 3.5, ten: 'lò đốt gạch đỏ đặt gần bờ hồ', an: [DONG], tam: [LO], phong: [1.22, 1.35],
    giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Đó là lò đốt đồ cúng', ten: 'nhận ra lò đốt đồ cúng của thợ hàng mã', tam: [DONG, LO], phong: [1.1, 1.18],
    nguoi: {dong: {nhin: 1, nhinY: 0.45, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Tôi bới nhẹ lớp tro', ten: 'cúi xuống bới nhẹ lớp tro', tam: [DONG, LO], phong: [1.14, 1.24],
    doi: {dong: {tu: 'xom', x: 1120}},
    nguoi: {dong: {nhin: 1, nhinY: 0.7, tayP: [[0.4, 15], [1.2, 65], [2.0, 45]], bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Tôi bới nhẹ lớp tro', lech: 2.2, ten: 'tro cũ tro mới xếp như đất phù sa', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TroLopTrongLo />}]}),
  canVat({neo: 'Nó nhỏ xíu', ten: 'mẩu đế giày nhỏ bồi giấy dày', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <DeGiayTheuChu />}]}),
  canVat({neo: 'Nó nhỏ xíu', lech: 2.4, ten: 'chữ Hạnh thêu bằng chỉ vàng', nen: NEN_AO, phong: [1.06, 1.16], cang: true,
    vat: [{loai: 'node', node: <DeGiayTheuChu hienChu />}], them: [{loai: 'mach', tu: 'Hạnh.', nhip: 34}]}),
  dungNoi({neo: 'Tôi nín thở, bới thêm', ten: 'nín thở bới thêm trong lớp tro', tam: [DONG, LO], phong: [1.18, 1.26],
    doi: {dong: {cam: {T: <DeGiayChayNho />}}},
    nguoi: {dong: {bieu: 'lo', nhin: 1, nhinY: 0.7, tayP: [[0.2, 45], [1.0, 68]]}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Từng mảnh đều là đồ của một cô gái', ten: 'mẩu khăn tay giấy chiếc lược nhỏ', nen: NEN_AO, phong: [1.02, 1.1], tam: [700, 600],
    vat: [{loai: 'node', node: <DoCoGaiTrongTro />}]}),
  canVat({neo: 'Từng mảnh đều là đồ của một cô gái', lech: 2.6, ten: 'chiếc trâm bạc giả', nen: NEN_AO, phong: [1.1, 1.18], tam: [1300, 560],
    vat: [{loai: 'node', node: <DoCoGaiTrongTro />}]}),
  hoiUc({kieu: 'khung', neo: 'Tất cả được đốt mỗi năm', ten: 'mỗi năm hàn y đốt sạch đồ Hạnh', nenKy: NEN_AO, canh: <DotDoHanhKyUc />, tam: [960, 640], phong: [1.0, 1.08]}),
  dungNoi({neo: 'Tôi ngồi xổm bên lò', ten: 'ngồi xổm bên lò nghe nước hồ vỗ bờ', tam: [DONG, LO], phong: [1.1, 1.18],
    doi: {dong: {cam: {T: <g />}}},
    nguoi: {dong: {nhin: 1, nhinY: 0.5, bieu: 'buon'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canMat({neo: 'Họ đốt cho hết đồ của cô Hạnh', ten: 'đốt hết vì sợ cô ấy tìm đường về', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'lo', nhin: 1, nhinY: 0.45}}, them: [TRANG_AO]}),
  hoiUc({kieu: 'bong', neo: 'Nhưng họ lại giữ nửa chiếc kiệu', ten: 'giữ nửa chiếc kiệu trong kho mười năm không dám đốt', quanh: DONG, dx: 300, dy: -250, r: 190, tam: [DONG, LO], phong: [1.1, 1.18],
    noi: <NuaKieuBong />, nguoi: {dong: {bieu: 'lo', nhin: 1}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canMat({neo: 'Họ không cho cô ấy về', ten: 'không cho về cũng không cho đi', ai: DONG, phong: [2.0, 2.15], cang: true,
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.45}}, them: [TRANG_AO, {loai: 'mach', nhip: 32}]}),
];
export const Canh25: React.FC = () => <CanhNhip dan={DAN25} nhip={NHIP25} mo={[true, false]} />;
const DAN_CUOI_CANH25 = ketThuc(DAN25, NHIP25);

// ======================================================================== cảnh 26: bác Lương, cuộn chỉ đỏ và dấu chân trần
const DAN26: DanCanh = {
  ...DAN_CUOI_CANH25,
  nguoi: {
    ...DAN_CUOI_CANH25.nguoi,
    luong: {vai: 'dv-ong-cu', x: 220, y: Y, h: 1, an: true},
  },
};

// @@canh 26
export const NHIP26: Nhip[] = [
  dungNoi({neo: 'Tôi nghe tiếng chân sau lưng', ten: 'giật mình đứng dậy giấu đế giày', tam: [DONG], phong: [1.14, 1.24],
    doi: {dong: {tu: 'dung', x: 1120, lat: false, h: -1, cam: {T: <g />, P: <g />}}},
    nguoi: {dong: {giat: [0.3], nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  diQua({neo: 'Dưới ánh trăng, bóng người hiện ra', ten: 'bóng lưng còng bác Lương hiện dưới trăng', tam: [LUONG, DONG], phong: [1.04, 1.12],
    nguoi: {luong: {di: {x: 680, tu: 0.1, den: 2.8, vao: true}, nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Bác đưa ngón tay lên môi', ten: 'bác ra hiệu im rồi chỉ lò đốt', tam: [LUONG, DONG], phong: [1.15, 1.23],
    nguoi: {luong: {tayP: [[0.2, 8], [0.8, 132], [2.0, 128], [3.0, 72]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Rồi bác làm một việc làm tôi lặng người', ten: 'bác đưa tay vào vạt áo', tam: [LUONG, DONG], phong: [1.12, 1.2],
    nguoi: {luong: {tayP: [[0.2, 12], [1.6, 50]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Bác lục trong vạt áo', ten: 'lôi ra đôi giày giấy đỏ tươi thêu chỉ vàng', tam: [LUONG, DONG], phong: [1.16, 1.24],
    doi: {luong: {cam: {P: 'giayGiayDoi'}}},
    nguoi: {luong: {tayP: [[0.2, 12], [2.0, 56]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  hoiUc({kieu: 'bong', neo: 'Bác lục trong vạt áo', lech: 3.8, ten: 'đôi giày bác nhặt trên bậc cửa tiệm', quanh: DONG, dx: -250, dy: -240, r: 185, tam: [LUONG, DONG], phong: [1.1, 1.18],
    noi: <NhatGiayBong />, nguoi: {luong: {tayP: 56, nhin: 1}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Bác nâng nó lên', ten: 'nâng đôi giày như nâng một đứa bé', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <NangGiayGiayCan />}], them: [TRANG_AO]}),
  canVat({neo: 'Bác chỉ vào ngực mình', ten: 'bác chỉ vào ngực mình nhận đôi giày', nen: NEN_AO, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <LuongChiNgucCan />}]}),
  canMat({neo: 'Tôi hiểu ra', ten: 'Đồng sững người hiểu đôi giày bác làm', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'buon', nhin: -1}}, them: [TRANG_AO]}),
  hoiUc({kieu: 'khung', neo: 'Mỗi năm, vào hàn y', ten: 'mỗi năm nhà Tần đốt hết đồ của Hạnh', nenKy: NEN_AO, canh: <DotDoHanhKyUc />, tam: [960, 640], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Và mỗi năm, bác Lương', ten: 'bác lén làm đôi giày giấy mới cho Hạnh', nenKy: NEN_TIEM_KY, canh: <LuongLamGiayKyUc />, tam: [960, 640], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Và mỗi năm, bác Lương', lech: 4.4, ten: 'đặt trước cửa tiệm cho cô đường về', nenKy: NEN_TIEM, canh: <BacDatGiayKyUc />, tam: [940, 660], phong: [1.04, 1.12]}),
  dungNoi({neo: 'Sao bác không để ở đây', ten: 'Đồng hỏi sao không để ở đây', tam: [LUONG, DONG], phong: [1.14, 1.22],
    doi: {luong: {cam: {P: <g />}}},
    nguoi: {dong: {noi: ['Sao bác không để ở đây'], bieu: 'lo', nhin: -1}, luong: {bieu: 'buon', nhin: 1}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Bác Lương lấy que khều tro', ten: 'que khều tro viết: phủ có người canh', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <KheuTro dong={BOUT_1} />}]}),
  canVat({neo: 'Tiệm ông Mạc họ kiêng', ten: 'tiệm ông Mạc họ kiêng, cô ấy tìm được', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <KheuTro dong={BOUT_1} />}]}),
  canVat({neo: 'Rồi viết thêm', ten: 'năm nay để cháu thấy', nen: NEN_AO, phong: [1.0, 1.08], cang: true,
    vat: [{loai: 'node', node: <KheuTro dong={BOUT_1} />}], them: [{loai: 'mach', nhip: 36}]}),
  dungNoi({neo: 'Tôi hỏi: sao nhà họ Tần', ten: 'Đồng hỏi sao giữ nguyên cái kiệu', tam: [LUONG, DONG], phong: [1.14, 1.22],
    nguoi: {dong: {noi: ['Tôi hỏi: sao nhà họ Tần'], bieu: 'lo', nhin: -1}, luong: {bieu: 'buon', nhin: 1}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Bác viết lên lớp tro mới', ten: 'viết: đốt kiệu là hủy hôn ước', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <KheuTro dong={BOUT_2} />}]}),
  canVat({neo: 'Họ cần nó', ten: 'họ cần nó, kiệu còn hôn ước còn', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <KheuTro dong={BOUT_2} />}], them: [{loai: 'mach', nhip: 36}]}),
  canVat({neo: 'Tên ghi bằng chỉ của chính', ten: 'tên ghi bằng chỉ của chính người ấy không ai gỡ được', nen: NEN_AO, phong: [1.04, 1.14], cang: true,
    vat: [{loai: 'node', node: <KheuTro dong={BOUT_2} />}], them: [{loai: 'mach', nhip: 34}]}),
  canMat({neo: 'Tôi nhìn mấy chữ ấy', ten: 'nhìn mấy chữ ấy lâu hơn muốn', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'buon', nhin: -1, nhinY: 0.5}}, them: [TRANG_AO]}),
  dungNoi({neo: 'Rồi tôi hỏi: cô ấy là gì với bác', ten: 'Đồng hỏi cô ấy là gì với bác', tam: [LUONG, DONG], phong: [1.18, 1.26],
    nguoi: {dong: {noi: ['Rồi tôi hỏi: cô ấy là gì với bác'], bieu: 'lo', nhin: -1}, luong: {bieu: 'buon', nhin: 1}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canMat({neo: 'Bác Lương không viết', ten: 'bác Lương im lặng không viết', ai: LUONG, phong: [2.0, 2.14],
    nguoi: {luong: {bieu: 'buon', nhin: 0.6}}, them: [TRANG_AO]}),
  dungNoi({neo: 'Bác đưa bàn tay ngang thắt lưng', ten: 'đưa tay ngang thắt lưng đo chiều cao trẻ nhỏ', tam: [LUONG, DONG], phong: [1.14, 1.22],
    nguoi: {luong: {tayP: 78, nhin: 1, nhinY: 0.35, bieu: 'buon'}, dong: {nhin: -1, bieu: 'buon'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canMat({neo: 'Bác đưa bàn tay ngang thắt lưng', lech: 2.4, ten: 'nước mắt chảy dọc nếp nhăn bác Lương', ai: LUONG, phong: [2.05, 2.18],
    nguoi: {luong: {bieu: 'buon', nhin: 0.6}}, them: [TRANG_AO, THEM_NUOC_MAT_LUONG]}),
  dungNoi({neo: 'Rồi bác rút trong ngực áo', ten: 'rút cuộn chỉ đỏ nhỏ bó bằng sợi tóc đen', tam: [LUONG, DONG], phong: [1.12, 1.2],
    doi: {luong: {cam: {P: <CuonChiToc />}}},
    nguoi: {luong: {tayP: [[0, 12], [1.8, 56]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, tayT: [[1.6, 8], [2.8, 48]], bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Rồi bác rút trong ngực áo', lech: 2.7, ten: 'đặt cuộn chỉ bó tóc vào tay Đồng', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TraoCuonChiCan />}]}),
  dungNoi({neo: 'Bác làm điệu bộ khâu', ten: 'bác làm điệu bộ khâu từng mũi kim', tam: [LUONG, DONG], phong: [1.12, 1.2],
    doi: {dong: {cam: {T: <CuonChiToc />}}, luong: {cam: {P: <g />}}},
    nguoi: {luong: {tayP: [[0.2, 62], [0.7, 42], [1.2, 62], [1.7, 42]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Bác làm điệu bộ khâu', lech: 2.4, ten: 'chỉ vào đôi giày rồi chỉ vào cuộn chỉ', tam: [LUONG, DONG], phong: [1.14, 1.22],
    nguoi: {luong: {tayP: [[0, 62], [1.0, 100]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo', tayT: 30}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  hoiUc({kieu: 'bong', neo: 'Đây là chỉ cô Hạnh dùng thêu khăn', ten: 'chỉ cô Hạnh thêu khăn thêu giày lúc còn sống', quanh: DONG, dx: -250, dy: -250, r: 185, tam: [LUONG, DONG], phong: [1.1, 1.18],
    noi: <TheuBong />, nguoi: {luong: {nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Cô để quên nó trong túi áo bác', ten: 'cô để quên chỉ trong túi áo bác ngày cuối cùng', tam: [LUONG, DONG], phong: [1.14, 1.22],
    nguoi: {luong: {tayP: [[0.3, 20], [1.5, 62]], nhin: 1, nhinY: 0.35, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canMat({neo: 'Cô để quên nó trong túi áo bác', lech: 2.4, ten: 'bác giữ suốt mười năm như giữ một nắm tro', ai: LUONG, phong: [2.0, 2.14],
    nguoi: {luong: {bieu: 'buon', nhin: 0.6}}, them: [TRANG_AO]}),
  canMat({neo: 'Cuộn chỉ nặng hơn tôi tưởng', ten: 'cuộn chỉ nặng hơn tưởng', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'lo', nhin: -0.5, nhinY: 0.45}}, them: [TRANG_AO]}),
  canVat({neo: 'Cuộn chỉ nặng hơn tôi tưởng', lech: 2.2, ten: 'còn hơi người như vừa rời tay người đang sống', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <CuonChiNongCan muc={0.45} />}], them: [{loai: 'den', x: 960, y: 740, r: 240, mau: 'rgba(255,110,55,0.85)', muc: 0.3, seed: 'am-chi-c7'}]}),
  canVat({neo: 'Sợi tóc bó chỉ cùng màu', ten: 'sợi tóc bó chỉ cùng màu nắm tóc của thầy Thạch', nen: NEN_AO, phong: [1.0, 1.08], tam: [960, 640],
    vat: [{loai: 'node', node: <NamTocSoSanh />}]}),
  hoiUc({kieu: 'bong', neo: 'Thầy ta giữ tóc cô', ten: 'thầy giữ tóc cô để giữ chỗ trên kiệu', quanh: DONG, dx: -250, dy: -250, r: 190, tam: [LUONG, DONG], phong: [1.1, 1.18],
    noi: <NuaKieuBong toc />, nguoi: {luong: {nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Còn tên khâu bằng chính sợi chỉ', ten: 'tên khâu bằng chỉ của cô chỉ bác giữ được', tam: [LUONG, DONG], phong: [1.1, 1.18],
    nguoi: {luong: {tayP: [[0, 56], [1.2, 72], [2.8, 108]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo', tayT: 48}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  // ---- về khách phòng: dấu chân trần ướt
  diQua({neo: 'Tôi trở về khách phòng', ten: 'trở về khách phòng lúc trời sắp sáng', nen: NEN_PHONG, gio: 'dem', an: [LUONG], tam: [500, 700], tam1: [760, 700], phong: [1.0, 1.06],
    doi: {lo: {an: true}, dong: {x: 150, lat: true, h: 1, tu: 'dung', cam: {T: <g />, P: <g />}}}, nguoi: {dong: {di: {x: 760, tu: 0.2, den: 3.6}, nhin: 1, bieu: 'lo'}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Trên nền gỗ có dấu chân', ten: 'dừng ở bậu cửa nhìn xuống sàn', nen: NEN_PHONG, gio: 'dem', an: [LUONG], tam: [DONG], phong: [1.18, 1.28],
    nguoi: {dong: {bieu: 'so', giat: [0], nhin: 1, nhinY: 0.9}}, them: [DEN_PHONG]}),
  canVat({neo: 'Dấu chân trần, nhỏ, ướt', ten: 'dấu chân trần nhỏ ướt in rõ từng ngón', nen: NEN_PHONG, phong: [1.0, 1.08], cang: true,
    vat: [{loai: 'node', node: <DauChanCan />}], them: [{loai: 'mach', nhip: 36}]}),
  dungNoi({neo: 'Chúng đi từ cửa sổ vào trong phòng', ten: 'dấu chân đi từ cửa sổ vào phòng đọng vũng nước', nen: NEN_PHONG, gio: 'dem', an: [DONG, LUONG], tam: [700, 880], tam1: [1100, 880], phong: [1.1, 1.18],
    giua: <DauChanSan x0={160} x1={1250} tien />, them: [DEN_PHONG]}),
  dungNoi({neo: 'Trong cả phủ Tần này', ten: 'trong phủ Tần không ai đi chân trần', nen: NEN_PHONG, gio: 'dem', an: [LUONG], tam: [DONG], phong: [1.12, 1.2], cang: true,
    nguoi: {dong: {bieu: 'lo', nhin: 1, nhinY: 0.7}}, giua: <DauChanSan x0={160} x1={1250} />, them: [DEN_PHONG, {loai: 'mach', nhip: 34}]}),
  diQua({neo: 'Tôi đi theo dấu chân', ten: 'đi theo dấu chân tim đập thình thịch', nen: NEN_PHONG, gio: 'dem', an: [LUONG], tam: [800, 700], tam1: [1100, 700], phong: [1.0, 1.08],
    nguoi: {dong: {di: {x: 1090, tu: 0.1, den: 1.9}, nhin: 1, bieu: 'lo'}}, giua: <DauChanSan x0={160} x1={1250} />, them: [DEN_PHONG]}),
  diQua({neo: 'Chúng băng qua phòng, tới bàn lễ', ten: 'dấu chân băng qua phòng tới bàn lễ', nen: NEN_PHONG, gio: 'dem', an: [LUONG], tam: [1000, 700], tam1: [1250, 700], phong: [1.04, 1.12],
    nguoi: {dong: {di: {x: 1130, tu: 0.2, den: 2.6}, nhin: 1, bieu: 'lo'}}, giua: <><DauChanSan x0={160} x1={1250} /><BanLeLua /></>, them: [DEN_PHONG]}),
  dungNoi({neo: 'Chúng băng qua phòng, tới bàn lễ', lech: 3.3, ten: 'dừng lại đúng trước tấm lụa trống', nen: NEN_PHONG, gio: 'dem', an: [LUONG], tam: [1350, 760], phong: [1.2, 1.3],
    nguoi: {dong: {bieu: 'lo', nhin: 1, nhinY: 0.5}}, giua: <><DauChanSan x0={160} x1={1250} /><BanLeLua /></>, them: [DEN_PHONG, {loai: 'mach', nhip: 38}]}),
  canVat({neo: 'Cuộn chỉ đỏ trong tay tôi', ten: 'cuộn chỉ nóng lên như viên than vừa thổi', nen: NEN_PHONG, phong: [1.02, 1.1], cang: true,
    vat: [{loai: 'node', node: <CuonChiNongCan />}], them: [{loai: 'mach', nhip: 34}]}),
  canVat({neo: 'Trên tấm lụa trống', ten: 'vũng nước nhỏ bằng bàn chân trên tấm lụa trống', nen: NEN_PHONG, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <LuaVungNuoc />}]}),
  dungNoi({neo: 'Nước hồ, mùi rêu', ten: 'nước hồ mùi rêu', nen: NEN_PHONG, gio: 'dem', an: [LUONG], tam: [DONG], phong: [1.12, 1.2],
    nguoi: {dong: {bieu: 'ngui', ngui: [[0, 1.4]], nhin: 1}}, giua: <BanLeLua />,
    them: [DEN_PHONG, {loai: 'mui', tu: 0, x0: 1500, y0: 840, x1: 1130, y1: 700, mau: 'rgba(120,170,140,0.45)', day: 5, so: 3, bien: 14, mo: 0.45, giua: 26}]}),
  canMat({neo: 'Chỗ ấy là chỗ của cô', ten: 'chỗ ấy là chỗ của cô', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.5}}, them: [DEN_PHONG]}),
  canMat({neo: 'Cô không nói gì', ten: 'cô không nói gì nhưng tôi biết cô muốn gì', ai: DONG, phong: [2.05, 2.22], cang: true, chuyen: {ra: 'den', dai: 0.75},
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [{loai: 'mach', nhip: 28}, {loai: 'den', x: 960, y: 780, r: 280, mau: 'rgba(255,75,35,0.9)', muc: 0.55, seed: 'nong-cuoi-c7'}]}),
];
export const Canh26: React.FC = () => <CanhNhip dan={DAN26} nhip={NHIP26} mo={[false, false]} />;
