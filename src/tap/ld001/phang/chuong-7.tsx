// Chương 7 ld001 bản nét phẳng: cảnh 22–26, ông Tần mời về phủ, khách phòng có người hầu canh, thầy Thạch đo chỉ đỏ,
// lò đốt sân sau với đế giày thêu chữ Hạnh, bác Lương trao cuộn chỉ đỏ và tiếng chân trần trong đêm.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease, theoMoc} from '../../../hoat-hinh/dong';
import {Den, Lua, Tro} from '../../../hoat-hinh/hieu-ung';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {BanTayCan, TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {CuonChiDo, GheGo, GiayGiayTheu, HopBanhTra} from '../../../hoat-hinh/phang/dao-cu';
import {CanhNhip, ketThuc, useNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';

const DONG = 'dong';
const LUONG = 'luong';
const TAN = 'tan';
const HA = 'ha';
const THACH = 'thach';
const HAU1 = 'hau1';
const HAU2 = 'hau2';
const LO = 'lo';

const Y = 1030;
const VIEN = '#1b1414';
const LOC = 'blur(1.4px) saturate(0.78) contrast(0.92)';

const NEN_TIEM = 'kho/nen/nen-tiem-chay-dem.webp';
const NEN_TIEM_KY = 'kho/nen/nen-tiem-hang-ma-dem.webp';
const NEN_PHONG = 'kho/nen/nen-phong-ngu-dem.webp';
const NEN_HANH_LANG = 'kho/nen/nen-san-tiec-dem.webp';
const NEN_AO = 'kho/nen/nen-ho-sen-dem.webp';
const LO_SRC = 'kho/dc/bang-10-2.webp';

const TIEM_NGAY = {nen: NEN_TIEM, gio: 'ngay' as const, loc: 'blur(1.4px) brightness(1.75) saturate(0.55) sepia(0.25) contrast(0.92)'};
const PHONG_CHIEU = {nen: NEN_PHONG, gio: 'chieu' as const, loc: 'blur(1.4px) brightness(1.22) saturate(0.84) contrast(0.94)'};
const PHONG_DEM = {nen: NEN_PHONG, gio: 'dem' as const, loc: LOC};
const HANH_LANG = {nen: NEN_HANH_LANG, gio: 'dem' as const, loc: 'blur(1.4px) brightness(0.76) saturate(0.8) contrast(0.94)'};
const SAN_SAU = {nen: NEN_AO, gio: 'dem' as const, loc: 'blur(1.4px) brightness(1.06) saturate(0.82) contrast(0.92)'};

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
    <NguoiPhang x={840} y={760} s={0.72} vai="dv-thieu-nu" seed="hau-1-c7" quay={-0.35} nhin={-1} bieu={[[0, 'thuong']]} tayT={46} tayP={46} />
    <NguoiPhang x={1120} y={760} s={0.72} vai="dv-dan-lang-nu" seed="hau-2-c7" quay={-0.35} nhin={-1} bieu={[[0, 'thuong']]} tayT={46} tayP={46} />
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
  const {at} = useNhip();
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
      <TayTronCan x={1480} y={820} s={0.58} xoay={-24} tuDuoi da="#d9a77f" mauTay="#625f67" seed="thach-keo-chi-c7">
        <g transform="scale(0.85)"><CuonChiDo /></g>
      </TayTronCan>
    </>
  );
};

// Cận cảnh cổ tay Đồng hằn vết chỉ đỏ khi ngồi trên giường.
const CoTayHanChi: React.FC = () => (
  <>
    <TayTronCan x={940} y={810} s={0.72} xoay={-10} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="co-tay-han-c7" />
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
      <TayTronCan x={x} y={840} s={0.56} xoay={-25} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="boi-tro-c7" />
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
      <TayTronCan x={630} y={840} s={0.58} xoay={22} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="nhom-de-giay-c7" />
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
    <TayTronCan x={1020} y={910} s={0.5} xoay={-20} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="boi-do-han-y-c7" />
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
  <TayTronCan x={960} y={830} s={0.78} xoay={-8} run da="#d9a77f" mauTay="#8d8d94" tuDuoi seed="nang-giay-c7">
    <g transform="translate(0 -24) scale(0.9)"><GiayGiayTheu doi /></g>
  </TayTronCan>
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
      <TayTronCan x={880} y={840} s={0.62} xoay={-16} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="dong-nhan-chi-c7" />
      <TayTronCan x={1180 - p * 280} y={310 + p * 390} s={0.56} xoay={22} da="#d9a77f" mauTay="#8d8d94" seed="luong-trao-chi-c7">
        <g transform="scale(0.85)"><CuonChiToc /></g>
      </TayTronCan>
    </>
  );
};

// Cận cảnh Đồng siết cuộn chỉ đỏ và nó nóng rực như viên than vừa thổi.
const CuonChiNongCan: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const nong = interpolate(f, [0, dur], [0.25, 1], {...clamp, easing: ease});
  const co = 1 + Math.sin(f / 5) * 0.04;
  return (
    <>
      <Den x={960} y={760} r={240 + 180 * nong} mau="rgba(255,75,30,0.95)" muc={0.35 + 0.55 * nong} seed="cuon-chi-nong-c7" />
      <TayTronCan x={960} y={800} s={0.72} xoay={-8} run={nong > 0.45} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="siet-cuon-chi-c7">
        <g transform={`scale(${0.9 * co})`}><CuonChiToc /></g>
      </TayTronCan>
    </>
  );
};

// Dấu chân trần ướt in trên sàn gỗ hành lang tiến dần lại gần.
const DauChanUot: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {Array.from({length: 7}, (_, k) => {
        const bd = Math.round((k / 7) * dur * 0.8);
        const o = interpolate(f, [bd, bd + 8], [0, 0.85], {...clamp, easing: ease});
        const p = k / 6;
        const x = 960 - 180 * p + (k % 2 ? 38 : -38);
        const y = 690 + p * 310;
        const sc = 0.45 + p * 0.75;
        return (
          <g key={k} transform={`translate(${x} ${y}) rotate(-8) scale(${sc})`} opacity={o}>
            <ellipse cx={0} cy={0} rx={24} ry={46} fill="#101a28" />
            <ellipse cx={-6} cy={-16} rx={11} ry={16} fill="#a8c9e8" opacity={0.38} />
            {[-14, -7, 0, 7, 14].map((tx, j) => (
              <circle key={j} cx={tx} cy={-54 + Math.abs(j - 2) * 3} r={5} fill="#101a28" />
            ))}
          </g>
        );
      })}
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
  diQua({neo: 'Sáng hôm sau, ông Tần đích thân', ten: 'ông Tần bước tới tiệm cầm hộp bánh', tam: [DONG, TAN], phong: [1.0, 1.06],
    nguoi: {tan: {di: {x: 1140, tu: 0.1, den: 2.9, vao: true}, nhin: -1}, dong: {nhin: 1, bieu: 'lo'}, luong: {nhin: 1, bieu: 'buon'}}, them: [BUI_NANG]}),
  canMat({neo: 'Sáng hôm sau, ông Tần đích thân', lech: 3.2, ten: 'áo dài than cài kín cổ nụ cười lụa', ai: TAN, phong: [1.95, 2.1],
    nguoi: {tan: {bieu: 'thuong', nhin: -0.6}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Tiệm này mái dột', ten: 'ông Tần chê tiệm mái dột tường thủng', tam: [DONG, TAN], phong: [1.14, 1.22],
    nguoi: {tan: {noi: ['Tiệm này mái dột'], nhin: -1, nhinY: -0.45, tayT: 42}, dong: {nhin: 1, bieu: 'thuong'}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Trong phủ có sẵn xưởng', ten: 'mời sang xưởng hậu viện gỗ tốt', tam: [DONG, TAN], phong: [1.22, 1.3],
    nguoi: {tan: {noi: ['Trong phủ có sẵn xưởng'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Cô dọn hẳn đồ nghề', ten: 'bảo dọn đồ ở luôn khách phòng', tam: [DONG, TAN], phong: [1.16, 1.24],
    nguoi: {tan: {noi: ['Cô dọn hẳn đồ nghề'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [BUI_NANG]}),
  canMat({neo: 'Tôi hiểu.', ten: 'Đồng đoán ông biết chuyện vào kho', ai: DONG, phong: [2.0, 2.15], cang: true,
    nguoi: {dong: {bieu: [[0, 'nham'], [0.5, 'dutKhoat']], nhin: 1}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Đây là lúc ông kéo', ten: 'Đồng mỉm cười vâng lời ông', tam: [DONG, TAN], phong: [1.18, 1.26],
    nguoi: {dong: {noi: ['Tôi mỉm cười, nói'], bieu: 'thuong', cui: [[1.6, 0], [2.2, 0.35], [3.0, 0]], nhin: 1}, tan: {nhin: -1}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Tôi thu dọn túi đồ nghề', ten: 'xách túi siết tay từ biệt bác Lương', tam: [LUONG, DONG], phong: [1.12, 1.2],
    doi: {dong: {lat: false, cam: {P: <TuiVai />, T: <g />}}},
    nguoi: {dong: {nhin: -1, bieu: 'buon', toi: {T: {giua: [LUONG, DONG], dy: 18}}}, luong: {nhin: 1, bieu: 'buon', toi: {P: {giua: [LUONG, DONG], dy: 18}}}}, them: [BUI_NANG]}),
  canMat({neo: 'Bác không nhìn tôi.', ten: 'bác Lương cúi mặt nhìn đất vì sợ', ai: LUONG, phong: [2.0, 2.14],
    nguoi: {luong: {bieu: 'buon', nhinY: 0.9, cui: 0.25, run: true}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Cô Hà cũng được ông Tần', ten: 'cô Hà được mời sang trông nom cơm nước', tam: [TAN, HA], phong: [1.05, 1.12],
    doi: {ha: {an: false}},
    nguoi: {ha: {bieu: 'lo', nhin: -1, nhinY: 0.5, cui: [[3.0, 0], [3.8, 0.3], [4.5, 0.2]]}, tan: {noi: ['Cô Hà cũng được ông Tần'], nhin: 1, tayT: 46}, dong: {nhin: 1}}, them: [BUI_NANG]}),
  dungNoi({neo: 'Người ta bảo', ten: 'nuôi con hổ trong nhà', tam: [DONG, TAN], phong: [1.06, 1.14],
    doi: {dong: {lat: true}},
    nguoi: {dong: {nhin: 1, bieu: 'dutKhoat'}, tan: {nhin: -1, bieu: 'thuong'}}, them: [BUI_NANG]}),
  canMat({neo: 'Nhưng nuôi con thỏ', ten: 'như thỏ trong chuồng vàng chờ ngày', ai: DONG, phong: [2.05, 2.2], cang: true, chuyen: {ra: 'den', dai: 0.75},
    nguoi: {dong: {bieu: 'so', nhin: 1}}, them: [BUI_NANG, {loai: 'mach', nhip: 34}]}),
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
  dungNoi({neo: 'Khách phòng nằm ở hậu viện', ten: 'khách phòng nhìn ra ao rêu cửa không khóa', tam: [960, 480], tam1: [640, 620], phong: [1.0, 1.08],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Nhưng mỗi lần tôi bước ra', ten: 'ra hành lang thấy hai người hầu đứng xa', ...HANH_LANG, an: [DONG], tam: [960, 620], phong: [1.0, 1.08],
    giua: <><NguoiPhang x={380} y={Y} s={1.2} vai="dv-co-gai-tre" lat seed="dong-hl-c23" quay={0.5} nhin={1} bieu={[[0, 'lo']]} /><HaiNguoiHau /></>}),
  dungNoi({neo: 'Nhưng mỗi lần tôi bước ra', lech: 3.1, ten: 'miệng cười tay chắp mắt không rời', ...HANH_LANG, an: [DONG], tam: [980, 560], phong: [1.4, 1.5], cang: true, chuyen: {ra: 'den', dai: 0.65},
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
  canMat({neo: 'Ông ta cao, gầy', ten: 'mặt dài mũi khoằm mắt sáng như chim', ai: THACH, phong: [1.95, 2.1],
    nguoi: {thach: {bieu: 'thuong', nhin: -0.6}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Ông mặc đạo bào xám tro', ten: 'đạo bào xám tro mùi hương lẫn đồng cũ', tam: [DONG, THACH], phong: [1.1, 1.18],
    nguoi: {thach: {nhin: -1}, dong: {nhin: 1, bieu: 'ngui', ngui: [[1.4, 4.8]]}},
    them: [DEN_PHONG, {loai: 'mui', tu: 0.5, x0: 1260, y0: 660, x1: 820, y1: 680, mau: 'rgba(185,175,145,0.52)', day: 5, so: 3, bien: 18, mo: 0.55, giua: 28}]}),
  dungNoi({neo: 'Ông không chào.', ten: 'đặt túi đen lên bàn rút cuộn chỉ đỏ', tam: [DONG, THACH], phong: [1.04, 1.12],
    doi: {tuiDen: {an: false}, thach: {cam: {P: <g />, T: 'cuonChiDo'}}},
    nguoi: {thach: {tayP: [[0.4, 52], [1.6, 15]], tayT: [[1.6, 15], [2.8, 52]], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_PHONG]}),
  canMat({neo: 'Xin lỗi cô Mạc', ten: 'xin lỗi cô Mạc cho phép tôi đo', ai: THACH, phong: [1.98, 2.12],
    nguoi: {thach: {noi: ['Xin lỗi cô Mạc', 'Cho phép tôi đo.'], bieu: 'thuong', nhin: -0.6}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Ông không chờ tôi đồng ý', ten: 'bước lại quấn chỉ đỏ quanh cổ tay eo cổ', tam: [DONG, THACH], phong: [1.14, 1.24],
    doi: {thach: {cam: {T: 'cuonChiDoKeo'}}},
    nguoi: {thach: {di: {x: 1120, tu: 0.1, den: 1.2}, tayT: [[1.0, 48], [2.4, 80], [4.0, 95]], nhin: -1}, dong: {giat: [1.2], bieu: 'so', nhin: 1}},
    giua: <SoiChiDoNguoi />, them: [DEN_PHONG]}),
  canMat({neo: 'Mỗi lần ông kéo chỉ', ten: 'ngón tay lạnh toát da nổi gai', ai: DONG, phong: [2.0, 2.15], cang: true,
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true, nhin: 1}}, them: [DEN_PHONG]}),
  canMat({neo: 'Ông lẩm bẩm gì đó', ten: 'môi mấp máy từng con số', ai: THACH, phong: [2.0, 2.15],
    nguoi: {thach: {noi: ['Ông lẩm bẩm gì đó'], bieu: 'thuong', nhin: -0.6}}, them: [DEN_PHONG]}),
  canVat({neo: 'Ông đo cả ngón út tay trái', ten: 'quấn chỉ xiết quanh ngón út cong', nen: NEN_PHONG, phong: [1.0, 1.06], cang: true,
    vat: [{loai: 'node', node: <DoNgonUtCan />}], them: [{loai: 'mach', nhip: 34}]}),
  dungNoi({neo: 'Cong thật, ông ta thì thầm.', ten: 'cong thật đúng như sổ rồi cất chỉ đi', tam: [DONG, THACH], phong: [1.12, 1.2],
    doi: {thach: {cam: {T: <g />}}},
    nguoi: {thach: {noi: ['Cong thật, ông ta thì thầm.', 'Đúng như sổ.'], di: {x: 1850, tu: 1.6, den: 2.9, ra: true}, nhin: -1}, dong: {nhin: 1, bieu: 'so'}}, them: [DEN_PHONG]}),
  dungNoi({neo: 'Tôi ngồi xuống giường', ten: 'ngồi giường nhìn cổ tay hằn vết chỉ', tam: [DONG], phong: [1.18, 1.28],
    doi: {dong: {tu: 'ngoi', x: 560, y: 840, s: 1.1}, thach: {an: true}, tuiDen: {an: true}},
    nguoi: {dong: {nhin: 1, nhinY: 0.7, tayT: 58, bieu: 'so'}}, them: [DEN_PHONG, {loai: 'mach', nhip: 32}]}),
  canVat({neo: 'Tôi ngồi xuống giường', lech: 2.5, ten: 'vết hằn chỉ đỏ trên cổ tay', nen: NEN_PHONG, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <CoTayHanChi />}]}),
  hoiUc({kieu: 'bong', neo: 'Hóa ra mọi thứ đều đã ghi sẵn', ten: 'ngón út giờ sinh dáng đều ghi sẵn trong sổ', quanh: DONG, dx: 300, dy: -220, r: 195, tam: [DONG], phong: [1.15, 1.24],
    noi: <SoGhiSanBong />, nguoi: {dong: {bieu: 'so', nhin: 1}}, them: [DEN_PHONG]}),
  canMat({neo: 'Họ chờ tôi mười năm', ten: 'chờ như chờ món hàng đặt từ lâu', ai: DONG, phong: [2.02, 2.18], cang: true,
    nguoi: {dong: {bieu: 'so', run: true, nhin: 1}}, them: [DEN_PHONG, {loai: 'mach', nhip: 32}]}),
  dungNoi({neo: 'Đêm ấy, tôi không ngủ.', ten: 'đêm không ngủ tính còn tám ngày', ...PHONG_DEM, tam: [DONG], phong: [1.2, 1.3],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [DEN_PHONG]}),
  hoiUc({kieu: 'bong', neo: 'Tôi có một con đường', ten: 'giả ngoan làm cô dâu giấy đúng số đo', ...PHONG_DEM, quanh: DONG, dx: 300, dy: -220, r: 185, tam: [DONG], phong: [1.16, 1.24],
    noi: <KhungCoDauBong />, nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [DEN_PHONG]}),
  canMat({neo: 'Tôi cần biết một điều', ten: 'cần biết Kiều Hạnh là ai', ...PHONG_DEM, ai: DONG, phong: [2.0, 2.15], chuyen: {ra: 'den', dai: 0.7},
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
    lo: {src: LO_SRC, x: 1420, y: Y, cao: 300, bong: 340, loc: 'brightness(0.86) saturate(0.84)'},
    ghe1: {C: () => <GheGo lung="T" s={1.2} />, x: 760, y: Y, an: true},
    ghe2: {C: () => <GheGo lung="P" s={1.2} />, x: 1160, y: Y, an: true},
  },
};

// @@canh 25
export const NHIP25: Nhip[] = [
  diQua({neo: 'Giữa đêm, tôi lẻn khỏi phòng', ten: 'giữa đêm lẻn qua cửa sổ xuống bờ ao', tam: [600, 700], tam1: [800, 700], phong: [1.0, 1.06],
    nguoi: {dong: {di: {x: 620, tu: 0.1, den: 3.0}, nhin: 1, bieu: 'lo'}}, them: [TRANG_AO]}),
  dungNoi({neo: 'Hai người hầu đã ngủ gục', ten: 'hai người hầu ngủ gục trên ghế', ...HANH_LANG, an: [DONG, LO], tam: [960, 650], phong: [1.08, 1.16],
    doi: {hau1: {an: false}, hau2: {an: false}, ghe1: {an: false}, ghe2: {an: false}, lo: {an: true}},
    nguoi: {hau1: {bieu: 'nham', cui: 0.45, nhin: -0.3}, hau2: {bieu: 'nham', cui: 0.45, nhin: 0.3}}}),
  diQua({neo: 'Tôi men theo bức tường hậu viện', ten: 'men tường vòng ra sân sau bờ ao', tam: [900, 680], tam1: [1100, 680], phong: [1.0, 1.06],
    doi: {hau1: {an: true}, hau2: {an: true}, ghe1: {an: true}, ghe2: {an: true}, lo: {an: false}},
    nguoi: {dong: {di: {x: 1080, tu: 0.1, den: 3.4}, nhin: 1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Tôi men theo bức tường hậu viện', lech: 3.5, ten: 'lò đốt gạch đỏ đặt gần bờ ao', an: [DONG], tam: [LO], phong: [1.22, 1.35],
    giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Lò đốt, nhưng không phải đốt rác.', ten: 'nhận ra lò đốt đồ cúng của thợ', tam: [DONG, LO], phong: [1.1, 1.18],
    nguoi: {dong: {nhin: 1, nhinY: 0.45, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Thợ hàng mã nào cũng có một cái.', ten: 'cúi xuống bới nhẹ lớp tro', tam: [DONG, LO], phong: [1.14, 1.24],
    doi: {dong: {tu: 'xom', x: 1120}},
    nguoi: {dong: {nhin: 1, nhinY: 0.7, tayP: [[0.8, 15], [1.8, 65], [2.8, 45]], bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Tro cũ, tro mới', ten: 'tro cũ tro mới xếp như đất phù sa', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TroLopTrongLo />}]}),
  canVat({neo: 'Và trong lớp tro', ten: 'nhặt mẩu đế giày bồi dày chưa cháy hết', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <DeGiayTheuChu />}]}),
  canVat({neo: 'Và trong lớp tro', lech: 3.6, ten: 'chữ Hạnh thêu bằng chỉ vàng', nen: NEN_AO, phong: [1.06, 1.16], cang: true,
    vat: [{loai: 'node', node: <DeGiayTheuChu hienChu />}], them: [{loai: 'mach', tu: 'Hạnh.', nhip: 34}]}),
  dungNoi({neo: 'Tôi bới thêm.', ten: 'nín thở bới thêm trong lớp tro', tam: [DONG, LO], phong: [1.18, 1.26],
    doi: {dong: {cam: {T: <DeGiayChayNho />}}},
    nguoi: {dong: {bieu: 'so', nhin: 1, nhinY: 0.7, tayP: [[0.2, 45], [1.2, 68], [2.2, 42]]}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Từng mảnh đều là đồ của một cô gái', ten: 'mẩu khăn tay chiếc lược chiếc trâm bạc', nen: NEN_AO, phong: [1.02, 1.1],
    vat: [{loai: 'node', node: <DoCoGaiTrongTro />}]}),
  hoiUc({kieu: 'khung', neo: 'Tất cả đều được đốt', ten: 'mỗi năm hàn y đốt sạch đồ Hạnh', nenKy: NEN_AO, canh: <DotDoHanhKyUc />, tam: [960, 640], phong: [1.0, 1.08]}),
  canMat({neo: 'Họ đốt cho hết, tôi nghĩ.', ten: 'sợ cô ấy tìm đường về', ai: DONG, phong: [2.0, 2.15], cang: true,
    nguoi: {dong: {bieu: 'so', nhin: 1, nhinY: 0.45}}, them: [TRANG_AO, {loai: 'mach', nhip: 32}]}),
];
export const Canh25: React.FC = () => <CanhNhip dan={DAN25} nhip={NHIP25} mo={[true, false]} />;
const DAN_CUOI_CANH25 = ketThuc(DAN25, NHIP25);

// ======================================================================== cảnh 26: bác Lương, cuộn chỉ đỏ và tiếng chân trần
const DAN26: DanCanh = {
  ...DAN_CUOI_CANH25,
  nguoi: {
    ...DAN_CUOI_CANH25.nguoi,
    luong: {vai: 'dv-ong-cu', x: 220, y: Y, h: 1, an: true},
  },
};

// @@canh 26
export const NHIP26: Nhip[] = [
  dungNoi({neo: 'Tôi nghe tiếng chân sau lưng.', ten: 'giật mình đứng dậy giấu đế giày', tam: [DONG], phong: [1.14, 1.24],
    doi: {dong: {tu: 'dung', x: 1120, lat: false, h: -1, cam: {T: <g />, P: <g />}}},
    nguoi: {dong: {giat: [0.3], nhin: -1, bieu: 'so'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  diQua({neo: 'Dưới ánh trăng, bóng người hiện ra', ten: 'bóng lưng còng bác Lương hiện dưới trăng', tam: [LUONG, DONG], phong: [1.04, 1.12],
    nguoi: {luong: {di: {x: 680, tu: 0.1, den: 2.8, vao: true}, nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Bác đưa ngón tay lên môi', ten: 'bác ra hiệu im rồi chỉ lò đốt', tam: [LUONG, DONG], phong: [1.15, 1.23],
    nguoi: {luong: {tayP: [[0.2, 8], [0.8, 132], [2.0, 128], [2.7, 72]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Rồi bác làm một việc làm tôi lặng người', ten: 'lục áo rút ra đôi giày giấy đỏ tươi', tam: [LUONG, DONG], phong: [1.16, 1.24],
    doi: {luong: {cam: {P: 'giayGiayDoi'}}},
    nguoi: {luong: {tayP: [[0.2, 12], [2.0, 56]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'so'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  hoiUc({kieu: 'bong', neo: 'Rồi bác làm một việc làm tôi lặng người', lech: 4.5, ten: 'đôi giày bác nhặt trên bậc cửa tiệm', quanh: DONG, dx: -250, dy: -240, r: 185, tam: [LUONG, DONG], phong: [1.1, 1.18],
    noi: <NhatGiayBong />, nguoi: {luong: {tayP: 56, nhin: 1}, dong: {nhin: -1, bieu: 'so'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Bác chìa nó ra cho tôi xem', ten: 'nâng đôi giày như nâng một đứa bé', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <NangGiayGiayCan />}], them: [TRANG_AO]}),
  canVat({neo: 'Rồi bác chỉ vào ngực mình.', ten: 'bác chỉ vào ngực mình nhận đôi giày', nen: NEN_AO, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <LuongChiNgucCan />}]}),
  canMat({neo: 'Tôi hiểu.', ten: 'Đồng sững người hiểu đôi giày bác làm', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'buon', nhin: -1}}, them: [TRANG_AO]}),
  hoiUc({kieu: 'khung', neo: 'Mỗi năm, vào hàn y', ten: 'mỗi năm nhà Tần đốt hết đồ của Hạnh', nenKy: NEN_AO, canh: <DotDoHanhKyUc />, tam: [960, 640], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Và mỗi năm, bác Lương', ten: 'bác lén làm đôi giày giấy mới cho Hạnh', nenKy: NEN_TIEM_KY, canh: <LuongLamGiayKyUc />, tam: [960, 640], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Và mỗi năm, bác Lương', lech: 4.4, ten: 'đặt trước cửa tiệm cho cô đường về', nenKy: NEN_TIEM, canh: <BacDatGiayKyUc />, tam: [940, 660], phong: [1.04, 1.12]}),
  dungNoi({neo: 'Cô ấy là gì với bác?', ten: 'Đồng hỏi bác Lương không viết', tam: [LUONG, DONG], phong: [1.18, 1.26],
    doi: {luong: {cam: {P: <g />}}},
    nguoi: {dong: {noi: ['Cô ấy là gì với bác?'], bieu: 'lo', nhin: -1}, luong: {bieu: 'buon', nhin: 1}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Bác đưa bàn tay ngang thắt lưng', ten: 'đưa tay ngang thắt lưng đo chiều cao trẻ nhỏ', tam: [LUONG, DONG], phong: [1.14, 1.22],
    nguoi: {luong: {tayP: 78, nhin: 1, nhinY: 0.35, bieu: 'buon'}, dong: {nhin: -1, bieu: 'buon'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canMat({neo: 'Bác nhìn tôi, nước mắt chảy', ten: 'nước mắt chảy dọc nếp nhăn bác Lương', ai: LUONG, phong: [2.05, 2.18],
    nguoi: {luong: {bieu: 'buon', nhin: 0.6}}, them: [TRANG_AO, THEM_NUOC_MAT_LUONG]}),
  dungNoi({neo: 'Rồi bác đưa tay vào trong ngực áo', ten: 'rút cuộn chỉ đỏ nhỏ bó bằng sợi tóc đen', tam: [LUONG, DONG], phong: [1.12, 1.2],
    doi: {luong: {cam: {P: <CuonChiToc />}}},
    nguoi: {luong: {tayP: [[0, 12], [1.8, 56]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, tayT: [[1.6, 8], [2.8, 48]], bieu: 'lo'}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Rồi bác đưa tay vào trong ngực áo', lech: 3.5, ten: 'đặt cuộn chỉ bó tóc vào tay Đồng', nen: NEN_AO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TraoCuonChiCan />}]}),
  canMat({neo: 'Cuộn chỉ ấy nặng hơn tôi tưởng.', ten: 'cuộn chỉ nặng và ấm như tay người sống', ai: DONG, phong: [2.0, 2.14],
    doi: {dong: {cam: {T: <CuonChiToc />}}, luong: {cam: {P: <g />}}},
    nguoi: {dong: {bieu: 'lo', nhin: -0.5, nhinY: 0.45}},
    them: [TRANG_AO, {loai: 'den', x: 960, y: 740, r: 240, mau: 'rgba(255,110,55,0.85)', muc: 0.45, seed: 'am-chi-c7'}]}),
  dungNoi({neo: 'Bác chỉ vào nó, chỉ vào tôi', ten: 'bác chỉ cuộn chỉ chỉ Đồng rồi chỉ về kho', tam: [LUONG, DONG], phong: [1.1, 1.18],
    nguoi: {luong: {tayP: [[0, 56], [1.2, 72], [2.4, 108]], nhin: 1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo', tayT: 48}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  canVat({neo: 'Tôi siết cuộn chỉ vào lòng bàn tay.', ten: 'siết cuộn chỉ nóng lên như viên than thổi', nen: NEN_AO, phong: [1.02, 1.1], cang: true,
    vat: [{loai: 'node', node: <CuonChiNongCan />}], them: [{loai: 'mach', tu: 'Hơi ấm của nó', nhip: 34}]}),
  dungNoi({neo: 'Từ hành lang hậu viện', ten: 'giật mình nghe tiếng chân trên sàn gỗ ướt', tam: [LUONG, DONG], phong: [1.1, 1.2], cang: true,
    nguoi: {dong: {giat: [0], bieu: 'so', nhin: -1}, luong: {giat: [0], bieu: 'so', run: true, nhin: -1}}, giua: <LoDotTrongCanh />, them: [TRANG_AO]}),
  dungNoi({neo: 'Tiếng chân trần, nhẹ, chậm', ten: 'dấu chân trần ướt tiến dần từ cuối hành lang', ...HANH_LANG, an: [DONG, LUONG], tam: [960, 720], tam1: [960, 820], phong: [1.0, 1.12], cang: true,
    doi: {lo: {an: true}}, giua: <DauChanUot />,
    them: [{loai: 'chu', chu: 'tách... tách...', tu: 0.4, den: 3.4, x: 640, y: 760, co: 52, mau: '#a8c2dc', xoay: -4}, {loai: 'mach', nhip: 32}]}),
  canMat({neo: 'Trong cả phủ Tần này', ten: 'trong phủ Tần không ai đi chân trần', ai: DONG, phong: [2.05, 2.22], cang: true, chuyen: {ra: 'den', dai: 0.75}, doi: {lo: {an: false}},
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true, nhin: -1}},
    them: [TRANG_AO, {loai: 'mach', nhip: 28}, {loai: 'den', x: 960, y: 780, r: 280, mau: 'rgba(255,75,35,0.9)', muc: 0.65, seed: 'nong-cuoi-c7'}]}),
];
export const Canh26: React.FC = () => <CanhNhip dan={DAN26} nhip={NHIP26} mo={[false, false]} />;
