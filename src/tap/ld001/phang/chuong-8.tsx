// Chương 8 ld001 bản nét phẳng: cảnh 27–31, đêm hạ nguyên ở phủ Tần: sân tiệc, tráo lụa đỏ, lửa trắng và Kiều Hạnh bước ra,
// ông Tần bỏng tay và cô Hà chắn bát nước đen, cậu Tần mở mắt rồi đi.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {Lua} from '../../../hoat-hinh/hieu-ung';
import {NguoiPhang, type BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {BanTayCan} from '../../../hoat-hinh/phang/ban-tay';
import {GheGo} from '../../../hoat-hinh/phang/dao-cu';
import {KieuHoa} from '../../../hoat-hinh/phang/canh/khoi/do-lon-2';
import {CanhNhip, useNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi} from '../../../hoat-hinh/phang/khuon';
import './vai-ld001';

const DONG = 'dong';
const TAN = 'tan';
const HA = 'ha';
const THAY = 'thay';
const HANH = 'hanh';
const CAU = 'cau';
const TRUONG = 'truong';
const CA1 = 'ca1';
const CA2 = 'ca2';
const Y = 1030;
const KX = 1180; // tâm nửa chiếc kiệu cháy trong cảnh 28–31

const NEN_SAN = 'san-tiec';
const NEN_PHONG = 'phong-ngu';
const SAN = {nen: NEN_SAN, gio: 'dem' as const};

// Thẻ đếm ngày góc phải màn hình (cùng kiểu chương 4): số lấy từ lời kể.
const TheDem: React.FC<{chu: string}> = ({chu}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 14], [0, 1], {...clamp, easing: ease});
  return <div style={{position: 'absolute', right: 70, top: 56, padding: '8px 28px', background: 'rgba(239,227,194,0.93)', border: '6px solid #1b1414', borderRadius: 8, fontFamily: chuTay, fontWeight: 700, fontSize: 58, color: '#7f1b1f', opacity: o, rotate: '2deg', boxShadow: '0 10px 26px rgba(0,0,0,0.45)'}}>{chu}</div>;
};
const themDem = (chu: string): Them => ({loai: 'C', C: () => <TheDem chu={chu} />, lop: 'man'});

const dat = (an: boolean, k: string[]) => Object.fromEntries(k.map((x) => [x, {an}]));
const AN = (...k: string[]) => dat(true, k);
const HIEN = (...k: string[]) => dat(false, k);

// ---------------------------------------------------------------- đồ vật vẽ bằng code (gốc ở giữa đáy)
// Kiệu mới: kiệu hoa giấy còn nguyên của kho code.
const KieuMoi: React.FC<{cao?: number}> = ({cao = 520}) => (
  <g>
    <ellipse cx={0} cy={4} rx={cao * 0.37} ry={13} fill="rgba(0,0,0,0.4)" />
    <g transform={`scale(${cao / 640})`}><KieuHoa chay={0} /></g>
  </g>
);

const CoDauGiay: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={4} rx={86} ry={11} fill="rgba(0,0,0,0.38)" />
    <rect x={-7} y={-250} width={14} height={250} fill="#a98a52" />
    <path d="M -46 -238 L 46 -238 L 72 0 L -72 0 Z" fill="#d8453a" />
    <path d="M -46 -238 L 46 -238 L 40 -214 L -40 -214 Z" fill="#e0b24a" strokeWidth={4} />
    <path d="M -64 -92 H 64" stroke="#e0b24a" strokeWidth={7} fill="none" />
    <path d="M -46 -228 L -80 -128 L -66 -120 L -38 -196 Z" fill="#c63a31" />
    <path d="M 46 -228 L 80 -128 L 66 -120 L 38 -196 Z" fill="#c63a31" />
    <circle cx={-76} cy={-116} r={11} fill="#efe6d2" />
    <circle cx={76} cy={-116} r={11} fill="#efe6d2" />
    <path d="M -81 -107 Q -92 -96 -84 -84" fill="none" strokeWidth={5} />
    <circle cx={0} cy={-288} r={50} fill="#efe6d2" />
    <path d="M -51 -284 Q -54 -348 0 -348 Q 54 -348 51 -284 Q 40 -318 0 -320 Q -40 -318 -51 -284 Z" fill="#1b1414" />
    <ellipse cx={-21} cy={-282} rx={10} ry={4.5} fill="none" strokeWidth={3} />
    <ellipse cx={21} cy={-282} rx={10} ry={4.5} fill="none" strokeWidth={3} />
    <path d="M -9 -258 Q 0 -252 9 -258" fill="none" strokeWidth={3} />
    <path d="M -56 -304 Q 0 -336 56 -304 L 64 -212 Q 0 -196 -64 -212 Z" fill="rgba(216,69,58,0.8)" strokeWidth={4} />
  </g>
);

const GiuongTre: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
    <rect x={-300} y={-110} width={20} height={110} rx={4} fill="#a98a52" />
    <rect x={280} y={-110} width={20} height={110} rx={4} fill="#a98a52" />
    <rect x={-306} y={-116} width={612} height={34} rx={8} fill="#c4a56a" />
    <path d="M -240 -116 V -82 M -160 -116 V -82 M -80 -116 V -82 M 0 -116 V -82 M 80 -116 V -82 M 160 -116 V -82 M 240 -116 V -82" strokeWidth={4} />
    <rect x={-296} y={-152} width={592} height={40} rx={10} fill="#e8dfc8" />
    <rect x={-280} y={-178} width={116} height={30} rx={13} fill="#f2f4f6" strokeWidth={5} />
  </g>
);

const BanTiec: React.FC<{rong?: number; kha?: boolean}> = ({rong = 440, kha = false}) => (
  <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
    <rect x={-rong / 2} y={-152} width={rong} height={152} fill={kha ? '#8d2d30' : '#a82a2e'} />
    <path d={`M ${-rong / 2} -152 H ${rong / 2}`} stroke="#d9564f" strokeWidth={5} fill="none" />
    <ellipse cx={-rong * 0.2} cy={-162} rx={56} ry={12} fill="#c8b890" />
    <rect x={rong * 0.14} y={-186} width={18} height={28} rx={3} fill="#e8dfc8" strokeWidth={5} />
    <rect x={rong * 0.28} y={-180} width={18} height={22} rx={3} fill="#e8dfc8" strokeWidth={5} />
  </g>
);

const BacTamCap: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
    <rect x={-400} y={-50} width={800} height={50} fill="#5e574e" />
    <rect x={-360} y={-100} width={720} height={50} fill="#6a6258" />
    <rect x={-320} y={-150} width={640} height={50} fill="#776f63" />
    <path d="M -310 -140 H 310 M -350 -90 H 350 M -390 -40 H 390" stroke="#998f82" strokeWidth={4} opacity={0.5} fill="none" />
  </g>
);

const BanTho: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
    <rect x={-72} y={-124} width={13} height={124} fill="#4a3222" />
    <rect x={59} y={-124} width={13} height={124} fill="#4a3222" />
    <rect x={-88} y={-142} width={176} height={20} rx={4} fill="#6b4a32" />
    <ellipse cx={58} cy={-150} rx={20} ry={8} fill="#8a6a3a" />
    <path d="M 52 -154 V -196 M 60 -154 V -190 M 66 -154 V -198" strokeWidth={4} fill="none" />
  </g>
);

// Tấm lụa đỏ trải trên bàn thờ nhỏ, chừa trống một khoảng giữa.
const LuaTraiBan: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={6} strokeLinejoin="round">
    <path d="M -84 -142 L 84 -142 L 100 -104 L -100 -104 Z" fill="#c4262e" />
    <rect x={-30} y={-142} width={60} height={22} fill="#e9dcc0" strokeWidth={4} />
  </g>
);

const LuaBuocCot: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={4} strokeLinejoin="round">
    <path d="M -14 -272 L 14 -272 L 22 -214 L 8 -228 L -4 -204 L -16 -226 Z" fill="#c4262e" />
    <circle cx={0} cy={-274} r={8} fill="#8a1a20" />
  </g>
);

const But: React.FC = () => (
  <g transform="rotate(-24)">
    <rect x={-4} y={-82} width={8} height={78} rx={3} fill="#6b4a32" stroke="#1b1414" strokeWidth={3} />
    <path d="M -5 -82 L 5 -82 L 0 -104 Z" fill="#c4262e" stroke="#1b1414" strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- khung cận vẽ bằng code
// Đám khách ba trăm người, thu về sáu người đứng hàng ngang; hoang: la hét giơ tay chạy loạn.
const DAM: [string, number, number, number][] = [
  ['dv-dan-lang-nam', 150, 1030, 1.0], ['dv-ba-cu', 470, 1000, 0.95], ['dv-dan-lang-nu', 790, 1030, 1.0],
  ['dv-ong-cu', 1110, 1000, 0.95], ['dv-dan-ong-trung-nien', 1430, 1030, 1.0], ['dv-phu-nu-tre', 1750, 1000, 0.95],
];
const DamDong: React.FC<{nhin?: number; bieu?: BieuCam; hoang?: boolean; noi?: number[]; seed?: string}> = ({nhin = -0.5, bieu = 'lo', hoang = false, noi = [], seed = 'dd'}) => {
  const f = useCurrentFrame();
  return (
    <>
      {DAM.map(([vai, x, y, s], k) => (
        <NguoiPhang key={k} x={x + (hoang ? Math.sin(f / 2.3 + k * 1.7) * 9 : 0)} y={y} s={s} vai={vai} seed={`${seed}-${k}`} bieu={[[0, bieu]]}
          nhin={k % 2 ? nhin : nhin * 0.8} lat={k % 2 === 0} noi={noi.includes(k) ? [[0, 900]] : undefined}
          tayT={hoang ? 70 + 20 * Math.sin(f / 3 + k) : 20} tayP={hoang ? 80 : 20} />
      ))}
    </>
  );
};

const SvgToanKhung: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);

const CoDauCan: React.FC = () => (
  <SvgToanKhung><g transform={`translate(960 ${Y + 50}) scale(2.5)`}><CoDauGiay /></g></SvgToanKhung>
);

// Mặt cậu cả nằm trên gối: người đứng phóng to, cắt ngang thân (cùng cách với mặt cô Hà ở chương 9).
const MatCau: React.FC<{mat?: boolean; bieu?: BieuCam; nhin?: number; nhinY?: number}> = ({mat = false, bieu = 'nham', nhin = 0, nhinY = -0.5}) => {
  const f = useCurrentFrame();
  const mo = mat ? interpolate(f, [30, 60], [0, 1], clamp) : 0;
  return (
    <>
      <SvgToanKhung>
        <rect x={0} y={0} width={1920} height={1080} fill="#2b2420" />
        <rect x={0} y={860} width={1920} height={220} fill="#c4a56a" stroke="#1b1414" strokeWidth={8} />
        <rect x={0} y={800} width={1920} height={70} fill="#e8dfc8" stroke="#1b1414" strokeWidth={8} />
        <rect x={690} y={500} width={540} height={330} rx={130} fill="#f2f4f6" stroke="#1b1414" strokeWidth={8} />
      </SvgToanKhung>
      <NguoiPhang x={960} y={1290} s={2.5} vai="ld001-cau-tan" seed="mat-cau" quay={-0.05} nhin={nhin} nhinY={nhinY} bieu={[[0, mat ? (mo > 0.5 ? 'thuong' : 'nham') : bieu]]} />
    </>
  );
};

// Cuộn lụa mỏng gấp tư, rồi tấm lụa khâu chữ.
const LuaKhauChu: React.FC<{hien?: boolean; khoa?: boolean}> = ({hien = true, khoa = false}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const p = khoa ? 1 : hien ? interpolate(f, [dur * 0.35, dur * 0.95], [0, 1], {...clamp, easing: ease}) : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 440, top: 190, width: 1040, height: 700, rotate: '-2deg', background: 'linear-gradient(170deg, #c4262e, #a51e26)', border: '9px solid #1b1414', borderRadius: 10, boxShadow: '0 26px 60px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', inset: 22, border: '4px solid rgba(233,200,120,0.55)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 218, textAlign: 'center', fontFamily: chuTay, fontWeight: 700, fontSize: 190, color: '#f0d9a0', letterSpacing: 6,
          clipPath: `inset(-10% ${100 - p * 100}% -10% 0)`, opacity: p > 0 ? 1 : 0}}>Kiều Hạnh</div>
      </div>
    </AbsoluteFill>
  );
};

// Ngón út cô dâu giấy duỗi thẳng, giấu kín trong tay áo (khác ngón út cong của Đồng).
const NgonUtGiay: React.FC = () => (
  <>
    <SvgToanKhung><rect x={0} y={0} width={1920} height={1080} fill="#2b2420" /></SvgToanKhung>
    <BanTayCan x={960} y={600} s={1.0} xoay={4} dang="xoe" da="#efe6d2" mauTay="#c4262e" seed="ut-giay-c8" />
  </>
);

// Tờ giấy đỏ để trống, canh thiếp thật đã rút khỏi bụng cô dâu giấy.
const GiayDoTrong: React.FC = () => (
  <SvgToanKhung>
    <rect x={0} y={0} width={1920} height={1080} fill="#2b2420" />
    <g transform="translate(960 560) rotate(-3)" stroke="#1b1414" strokeWidth={8} strokeLinejoin="round">
      <rect x={-300} y={-380} width={600} height={760} rx={8} fill="#c4262e" />
      <rect x={-268} y={-348} width={536} height={696} fill="none" stroke="rgba(233,200,120,0.5)" strokeWidth={5} />
    </g>
  </SvgToanKhung>
);

// Tráo lụa: bàn tay quét ngang, tấm lụa trống đổi thành tấm lụa có chữ.
const TraoLua: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [8, 30], [0, 1], {...clamp, easing: ease});
  const doi = t > 0.5;
  return (
    <>
      <LuaKhauChu khoa={doi} hien={false} />
      <BanTayCan x={1700 - t * 900} y={560} s={0.75} xoay={-90} dang="cham" da="#f5d5b8" mauTay="#2e3452" seed="trao-lua" />
    </>
  );
};

// Hai nhịp trong tay áo: cuộn lụa nhỏ gấp tư kẹp giữa các ngón.
const CuonLuaNho: React.FC = () => (
  <>
    <BanTayCan x={960} y={560} s={0.8} xoay={-4} dang="cam" da="#f5d5b8" mauTay="#2e3452" seed="tay-cuon-lua" />
    <SvgToanKhung>
      <g transform="translate(960 470) rotate(-4)" stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
        <rect x={-95} y={-62} width={190} height={124} rx={8} fill="#c4262e" />
        <path d="M -95 0 H 95 M 0 -62 V 62" stroke="#8a1a20" strokeWidth={4} fill="none" />
      </g>
    </SvgToanKhung>
  </>
);

// Nút thắt buộc tấm lụa vào cột kiệu.
const NutBuocCot: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, 70], [0, 1], {...clamp, easing: ease});
  return (
    <>
      <SvgToanKhung>
        <rect x={880} y={0} width={160} height={1080} fill="#c4a56a" stroke="#1b1414" strokeWidth={8} />
        <path d="M 892 0 V 1080 M 1028 0 V 1080" stroke="#a98a52" strokeWidth={5} opacity={0.6} />
        <g stroke="#1b1414" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
          <path d={`M 860 ${470 + t * 30} Q 960 ${440 + t * 40} 1060 ${470 + t * 30} L 1100 ${700} L 1060 640 L 1010 760 L 960 620 L 900 760 L 850 650 L 820 ${700} Z`} fill="#c4262e" />
          <circle cx={960} cy={500 + t * 30} r={34 - t * 6} fill="#8a1a20" />
        </g>
      </SvgToanKhung>
      <BanTayCan x={700 + t * 100} y={680 - t * 40} s={0.75} xoay={-70} dang="cam" da="#f5d5b8" mauTay="#2e3452" seed="tay-nut" />
    </>
  );
};

// Rèm kiệu vén ra, bên trong tối và lạnh.
const RemKieu: React.FC = () => {
  const f = useCurrentFrame();
  const mo = interpolate(f, [8, 44], [0, 1], {...clamp, easing: ease});
  const w = 340 * (1 - mo) + 34;
  return (
    <SvgToanKhung>
      <rect x={500} y={90} width={920} height={900} fill="#7a1f20" stroke="#1b1414" strokeWidth={10} />
      <rect x={570} y={160} width={780} height={760} fill="#0c1018" stroke="#1b1414" strokeWidth={8} />
      <defs><radialGradient id="rem-sang" cx="50%" cy="50%" r="55%"><stop offset="0" stopColor="rgba(225,238,255,0.55)" /><stop offset="1" stopColor="rgba(225,238,255,0)" /></radialGradient></defs>
      <rect x={570} y={160} width={780} height={760} fill="url(#rem-sang)" opacity={mo} />
      <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
        <rect x={570} y={160} width={w} height={760} fill="#c4262e" />
        <rect x={1350 - w} y={160} width={w} height={760} fill="#c4262e" />
        {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M ${570 + w * k} 160 V 920 M ${1350 - w * k} 160 V 920`} stroke="#8a1a20" strokeWidth={5} />)}
      </g>
    </SvgToanKhung>
  );
};

// Gấu áo cưới cũ rách, dính rêu và bùn, nhỏ nước.
const GauAoRach: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SvgToanKhung>
      <rect x={0} y={0} width={1920} height={1080} fill="#1c222b" />
      <path d="M 520 0 L 1400 0 L 1560 760 L 1500 800 L 1440 740 L 1380 820 L 1300 760 L 1230 840 L 1150 770 L 1060 850 L 980 770 L 900 830 L 820 760 L 740 840 L 670 770 L 600 820 L 540 740 L 470 800 L 380 760 Z" fill="#8d2d2f" stroke="#1b1414" strokeWidth={9} strokeLinejoin="round" />
      <path d="M 430 760 L 1500 760 L 1560 760 L 1500 800 L 380 800 Z" fill="#3f4a32" opacity={0.75} />
      {[0, 1, 2, 3, 4].map((k) => {
        const y = 830 + ((f * 5 + k * 63) % 220);
        return <ellipse key={k} cx={620 + k * 170} cy={y} rx={9} ry={16} fill="#8fb3cc" opacity={0.7} />;
      })}
    </SvgToanKhung>
  );
};

// Đôi chân trần để lại dấu chân ướt trên nền gạch.
const ChanUot: React.FC = () => {
  const f = useCurrentFrame();
  const buoc = Math.floor(f / 20);
  return (
    <SvgToanKhung>
      <rect x={0} y={0} width={1920} height={1080} fill="#2b2f35" />
      {[260, 480, 700, 920].map((y) => <path key={y} d={`M 0 ${y} H 1920`} stroke="#1b1414" strokeWidth={6} opacity={0.5} />)}
      {Array.from({length: 7}, (_, k) => {
        if (k > buoc) return null;
        const x = 220 + k * 230, y = k % 2 ? 620 : 520;
        const nay = k === buoc;
        return (
          <g key={k} opacity={nay ? 1 : 0.75}>
            <ellipse cx={x} cy={y + (nay ? -14 : 0)} rx={46} ry={22} fill={nay ? '#e9cdb4' : '#6f94b0'} stroke="#1b1414" strokeWidth={nay ? 6 : 0} />
            <ellipse cx={x + 70} cy={y + (nay ? -14 : 0)} rx={26} ry={16} fill={nay ? '#e9cdb4' : '#6f94b0'} stroke="#1b1414" strokeWidth={nay ? 6 : 0} />
          </g>
        );
      })}
    </SvgToanKhung>
  );
};

// Hai bàn tay: bàn tay ướt trắng xanh của Hạnh nắm lấy bàn tay cậu cả rồi buông.
const HaiTayHanhCau: React.FC<{buong?: boolean; giot?: boolean}> = ({buong = false, giot = false}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const t = buong ? interpolate(f, [dur * 0.3, dur * 0.9], [0, 1], {...clamp, easing: ease}) : 0;
  return (
    <>
      <SvgToanKhung><rect x={0} y={0} width={1920} height={1080} fill="#3a2e28" /><rect x={0} y={700} width={1920} height={380} fill="#9a3a35" stroke="#1b1414" strokeWidth={8} /></SvgToanKhung>
      <BanTayCan x={820 + t * 60} y={620} s={0.8} xoay={20} dang={t > 0.5 ? 'xoe' : 'cham'} da="#cfe0e6" mauTay="#d8d4cf" seed="tay-hanh-bt" />
      <BanTayCan x={1060 + t * 60} y={640 + t * 150} s={0.75} xoay={-30 - t * 40} lat dang="xoe" da="#e9e4dc" mauTay="#cdc7bd" seed="tay-cau-bt" />
      {giot ? <SvgToanKhung>{[0, 1, 2].map((k) => <ellipse key={k} cx={940 + k * 26} cy={640 + ((f * 6 + k * 40) % 280)} rx={8} ry={14} fill="#8fb3cc" opacity={0.75} />)}</SvgToanKhung> : null}
    </>
  );
};

// Đồng hồ treo tường điểm mười hai giờ, quả lắc đung đưa.
const DongHo: React.FC = () => {
  const f = useCurrentFrame();
  const lac = Math.sin(f / 9) * 14;
  return (
    <SvgToanKhung>
      <rect x={0} y={0} width={1920} height={1080} fill="#1b1a22" />
      <g stroke="#1b1414" strokeWidth={9} strokeLinejoin="round">
        <rect x={700} y={110} width={520} height={820} rx={30} fill="#5b3f2a" />
        <circle cx={960} cy={380} r={190} fill="#efe6d2" />
        {Array.from({length: 12}, (_, k) => <circle key={k} cx={960 + Math.sin((k * Math.PI) / 6) * 160} cy={380 - Math.cos((k * Math.PI) / 6) * 160} r={k % 3 ? 6 : 11} fill="#1b1414" strokeWidth={0} />)}
        <path d="M 960 380 V 240" strokeWidth={14} strokeLinecap="round" />
        <path d="M 960 380 V 205" strokeWidth={8} strokeLinecap="round" />
        <circle cx={960} cy={380} r={14} fill="#1b1414" />
        <g transform={`rotate(${lac} 960 600)`}>
          <path d="M 960 600 V 800" strokeWidth={8} />
          <circle cx={960} cy={812} r={44} fill="#c9a24a" />
        </g>
      </g>
    </SvgToanKhung>
  );
};


// Đồng ngồi khâu lụa dưới ánh nến trong khách phòng (hồi ức đêm hôm trước).
const NgoiKhauLua: React.FC = () => (
  <>
    <SvgToanKhung>
      <g transform={`translate(720 ${Y})`}><GheGo lung="T" s={1.5} /></g>
      <g transform={`translate(1240 ${Y})`} stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
        <rect x={-190} y={-230} width={380} height={28} rx={5} fill="#6b4a32" />
        <rect x={-168} y={-202} width={20} height={202} fill="#4a3222" />
        <rect x={148} y={-202} width={20} height={202} fill="#4a3222" />
        <rect x={-6} y={-292} width={14} height={62} rx={3} fill="#efe6d2" strokeWidth={5} />
        <path d="M -150 -236 L -60 -236 L -30 -262 L -130 -262 Z" fill="#c4262e" strokeWidth={5} />
      </g>
    </SvgToanKhung>
    <Lua x={1240} y={730} rong={64} muc={1} seed="nen-khau" />
    <NguoiPhang x={720} y={Y - 84} s={1.5} vai="dv-co-gai-tre" tu="ngoi" lat seed="khau-lua" nhin={1} nhinY={0.5} tayT={40} tayP={40} bieu={[[0, 'buon']]} />
  </>
);

// ---------------------------------------------------------------- hiệu ứng gắn lên nhịp
const LuaTrangKieu: React.FC<{muc?: number; neo?: string; tat?: string}> = ({muc = 1, neo, tat}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = neo ? atCanh(neo) : -9999;
  const b = tat ? atCanh(tat) : 99999;
  const m = muc * Math.min(interpolate(f, [a, a + 36], [0, 1], clamp), interpolate(f, [b, b + 30], [1, 0], clamp));
  return (
    <>
      <Lua x={KX + 120} y={Y - 40} rong={260} mau="trang" muc={m} seed="lt-1" />
      <Lua x={KX + 175} y={Y - 200} rong={200} mau="trang" muc={m * 0.9} seed="lt-2" />
      <Lua x={KX + 85} y={Y - 300} rong={160} mau="trang" muc={m * 0.8} seed="lt-3" />
    </>
  );
};
const themLua = (neo?: string, tat?: string, muc = 1): Them => ({loai: 'C', C: () => <LuaTrangKieu neo={neo} tat={tat} muc={muc} />, lop: 'may'});

const GiotTocNuoc: React.FC<{x: number; y: number}> = ({x, y}) => {
  const f = useCurrentFrame();
  return (
    <SvgToanKhung>
      {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={x + k * 34 - 50} cy={y + ((f * 5 + k * 47) % 240)} rx={7} ry={13} fill="#8fb3cc" opacity={0.75} />)}
    </SvgToanKhung>
  );
};
const themGiot = (x: number, y: number): Them => ({loai: 'C', C: () => <GiotTocNuoc x={x} y={y} />, lop: 'man'});

// Bát nước đen hắt ra như một con rắn.
const NuocDenHat: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh, fps} = useNhip();
  const a = atCanh('Thầy Thạch run run') + Math.round(4.6 * fps);
  const p = interpolate(f, [a, a + 26], [0, 1], {...clamp, easing: ease});
  const q = interpolate(f, [a + 20, a + 40], [0, 1], clamp);
  if (p <= 0) return null;
  return (
    <SvgToanKhung>
      <path d="M 1010 770 Q 1150 630 1290 780" fill="none" stroke="#0b0a0f" strokeWidth={30} strokeLinecap="round" pathLength={1} strokeDasharray={`${p * (1 - q * 0.4)} 1`} strokeDashoffset={-q * 0.4} />
    </SvgToanKhung>
  );
};
const themNuocDen: Them = {loai: 'C', C: NuocDenHat, lop: 'may'};

const ThemLanh: Them = {loai: 'den', x: 960, y: 520, r: 700, mau: 'rgba(170,200,255,0.8)', muc: 0.3, seed: 'lanh-c8'};
const ThemAmVang: Them = {loai: 'den', x: 960, y: 560, r: 560, mau: 'rgba(255,196,120,0.85)', muc: 0.36, seed: 'am-c8'};
const ThemDen: Them = {loai: 'den', x: 960, y: 220, r: 900, mau: 'rgba(255,120,80,0.8)', muc: 0.28, seed: 'den-long-c8'};
const ThemTro: Them = {loai: 'tro', so: 26, seed: 'tro-c8', mau: 'rgba(255,205,160,0.55)'};

// ======================================================================== cảnh 27: sân phủ Tần đêm hạ nguyên, giới thiệu
const DAN27: DanCanh = {
  ...SAN, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 960, lat: true, h: 1, bieu: 'buon', an: true},
    thay: {vai: 'ld001-thay-thach', x: 830, h: 1, an: true, bieu: 'thuong'},
    cau: {vai: 'ld001-cau-tan', x: 960, y: Y - 95, tu: 'nam', h: -1, bieu: 'nham', an: true},
    tan: {vai: 'ld001-ong-tan', x: 960, y: Y - 96, tu: 'ghe', h: 1, an: true, bieu: 'thuong', cam: {T: 'chuoiHat', P: <g />}},
    ha: {vai: 'ld001-co-ha', x: 960, y: Y - 96, tu: 'ghe', h: 1, an: true, bieu: 'buon'},
    // cùng bàn chính với ông Tần: bên phải trưởng trấn, bên trái hai công an mặc thường phục
    truong: {vai: 'dv-can-bo-xa', x: 1256, y: Y - 96, tu: 'ghe', h: -1, an: true, bieu: 'thuong'},
    ca1: {vai: 'dv-cong-an', x: 368, y: Y - 96, tu: 'ghe', h: 1, an: true, bieu: 'thuong'},
    ca2: {vai: 'dv-cong-an', x: 664, y: Y - 96, tu: 'ghe', h: 1, an: true, bieu: 'thuong', lat: true},
  },
  vat: {
    kieuMoi: {C: () => <KieuMoi cao={520} />, x: 520, y: Y, an: true},
    dau: {C: CoDauGiay, x: 830, y: Y, an: true},
    kieuCay: {do: 'kieuHoa', x: 1370, y: Y, cao: 520, bong: 700, an: true},
    giuong: {C: GiuongTre, x: 960, y: Y, an: true},
    gheTan: {C: () => <GheGo lung="T" s={1.6} />, x: 960, y: Y, an: true},
    banTan: {C: () => <BanTiec rong={1180} />, x: 812, y: Y, an: true, truoc: true},
    gheTr: {C: () => <GheGo lung="P" s={1.6} />, x: 1256, y: Y, an: true},
    gheC1: {C: () => <GheGo lung="T" s={1.6} />, x: 368, y: Y, an: true},
    gheC2: {C: () => <GheGo lung="T" s={1.6} />, x: 664, y: Y, an: true},
    gheHa: {C: () => <GheGo lung="T" s={1.6} />, x: 960, y: Y, an: true},
    banHa: {C: () => <BanTiec rong={400} kha />, x: 960, y: Y, an: true, truoc: true},
  },
};

// @@canh 27
export const NHIP27: Nhip[] = [
  dungNoi({neo: 'Đêm hạ nguyên, phủ Tần sáng', ten: 'sân phủ Tần sáng như ngày hội, bộ đếm ngày về không', tam: [960, 460], phong: [1.0, 1.08], them: [ThemDen, themDem('Còn 0 ngày')]}),
  dungNoi({neo: 'Đèn lồng đỏ treo', ten: 'đèn lồng đỏ treo từ cổng vào hậu viện', tam: [780, 360], tam1: [1150, 360], phong: [1.22, 1.22], them: [ThemDen]}),
  dungNoi({neo: 'Đèn lồng đỏ treo', lech: 3.6, ten: 'bàn tiệc khăn đỏ kéo suốt sân', tam: [420, 760], tam1: [1500, 760], phong: [1.25, 1.25], them: [ThemTro]}),
  canVat({neo: 'Cả trấn Lạc Hà', ten: 'cả trấn Lạc Hà đều đến', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <DamDong nhin={-0.2} bieu="thuong" seed="dd1" />}]}),
  canVat({neo: 'Cả trấn Lạc Hà', lech: 1.7, ten: 'ăn bánh uống rượu thì thầm', nen: NEN_SAN, phong: [1.3, 1.4], tam: [900, 780],
    vat: [{loai: 'node', node: <DamDong nhin={0.3} bieu="thuong" noi={[1, 3]} seed="dd2" />}]}),
  canVat({neo: 'Đám cưới xung hỷ', ten: 'đám cưới xung hỷ cho cậu cả nhà họ Tần', nen: NEN_SAN, phong: [1.1, 1.18], vat: [{loai: 'node', node: <DamDong nhin={0} bieu="lo" seed="dd3" />}]}),
  canVat({neo: 'Đám cưới xung hỷ', lech: 1.3, ten: 'ai cũng biết, người bệnh nặng cưới vợ cho mau khỏe', nen: NEN_SAN, phong: [1.3, 1.4], tam: [780, 800],
    vat: [{loai: 'node', node: <DamDong nhin={0.4} bieu="thuong" noi={[0, 2]} seed="dd4" />}]}),
  canMat({neo: 'Chỉ tôi biết đêm nay', ten: 'chỉ tôi biết đêm nay thật sự là gì, chín ngày đã hết', ai: DONG, cang: true, doi: {dong: {an: false}}, nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [themDem('Còn 0 ngày')]}),
  dungNoi({neo: 'Giữa sân, đặt hai', ten: 'giữa sân đặt hai chiếc kiệu cạnh nhau', tam: [960, 640], phong: [1.0, 1.06],
    doi: {...AN('dong'), ...HIEN('kieuMoi', 'kieuCay')}}),
  dungNoi({neo: 'Bên trái, chiếc kiệu mới', ten: 'kiệu mới làm trong chín ngày, tám người khiêng', tam: [520, 640], tam1: [520, 570], phong: [1.3, 1.5]}),
  dungNoi({neo: 'Bên phải, nửa chiếc kiệu', ten: 'nửa chiếc kiệu cháy dở nửa đen nửa đỏ', tam: [1370, 640], phong: [1.25, 1.35], them: [ThemTro]}),
  dungNoi({neo: 'Bên phải, nửa chiếc kiệu', lech: 2.5, ten: 'tua rua cháy xém', tam: [1370, 760], phong: [1.4, 1.5], them: [ThemTro]}),
  dungNoi({neo: 'Thầy Thạch nói: kiệu cũ', ten: 'thầy Thạch nói kiệu cũ đứng cạnh kiệu mới', tam: [THAY], phong: [1.2, 1.28],
    doi: HIEN('thay'), nguoi: {thay: {noi: ['Thầy Thạch nói: kiệu cũ'], nhin: 1, bieu: 'dutKhoat'}}}),
  canVat({neo: 'Không ai thắc mắc', ten: 'không ai thắc mắc', nen: NEN_SAN, phong: [1.0, 1.05], vat: [{loai: 'node', node: <DamDong nhin={-0.4} bieu="lo" seed="dd6" />}]}),
  dungNoi({neo: 'Chỉ tôi biết kiệu cũ', ten: 'chỉ tôi biết kiệu cũ ấy chưa từng đổi chủ', tam: [1370, 640], phong: [1.2, 1.3], doi: AN('thay'), them: [ThemLanh]}),
  dungNoi({neo: 'Ở giữa hai chiếc kiệu', ten: 'giữa hai chiếc kiệu là cô dâu giấy', tam: [830, 640], phong: [1.1, 1.2], doi: {...AN('thay'), ...HIEN('dau')}}),
  canVat({neo: 'Ở giữa hai chiếc kiệu', lech: 4.0, ten: 'áo đỏ vai gầy ngón út cong mặt phủ voan đỏ', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <CoDauCan />}]}),
  dungNoi({neo: 'Tôi đã làm nó giống tôi', ten: 'giống tôi đến từng đường kim', tam: [980, 700], phong: [1.2, 1.3],
    doi: {...AN('kieuMoi', 'kieuCay'), dong: {an: false, x: 1120, lat: false, h: -1}}, nguoi: {dong: {nhin: -1, bieu: 'buon'}}}),
  canVat({neo: 'Thiếu một dấu riêng', ten: 'ngón út cô dâu giấy duỗi thẳng giấu kín trong tay áo', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <NgonUtGiay />}]}),
  dungNoi({neo: 'Nhờ thế, dù họ ép tôi ký', ten: 'dù họ ép ký tên tôi cũng không dính vào kiệu', tam: [1000, 700], phong: [1.12, 1.2], nguoi: {dong: {nhin: -1, bieu: 'dutKhoat'}}}),
  canVat({neo: 'Tờ canh thiếp thật', ten: 'canh thiếp thật đã rút khỏi bụng, chỉ còn tờ giấy đỏ để trống', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <GiayDoTrong />}]}),
  dungNoi({neo: 'Cạnh đó, trên một chiếc giường tre', ten: 'giường tre khiêng ra giữa sân, cậu cả nằm bất động', tam: [960, 760], phong: [1.1, 1.2],
    doi: {...AN('dau', 'dong'), ...HIEN('giuong', 'cau')}}),
  canVat({neo: 'Cạnh đó, trên một chiếc giường tre', lech: 4.2, ten: 'mặt trắng như sáp mũi cắm ống thở', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <MatCau />}]}),
  dungNoi({neo: 'Một thanh niên hơn hai mươi', ten: 'như đứa trẻ mười một tuổi bị bỏ quên', tam: [960, 780], phong: [1.4, 1.15]}),
  dungNoi({neo: 'Ông Tần ngồi ở bàn chính', ten: 'ông Tần ngồi bàn chính áo dài đen chuỗi hạt', tam: [TAN], phong: [1.2, 1.26],
    doi: {...AN('giuong', 'cau'), ...HIEN('tan', 'banTan', 'gheTan')}, nguoi: {tan: {nhin: 1, bieu: 'thuong'}}}),
  dungNoi({neo: 'Bên phải ông là trưởng trấn', ten: 'bên phải ông là trưởng trấn', tam: [TRUONG, TAN], phong: [1.12, 1.2],
    doi: HIEN('truong', 'gheTr'), nguoi: {truong: {nhin: 1, bieu: 'thuong'}, tan: {nhin: 1, bieu: 'thuong'}}}),
  dungNoi({neo: 'Bên phải ông là trưởng trấn', lech: 3.0, ten: 'bên trái hai người công an mặc thường phục', tam: [CA1, CA2], phong: [1.12, 1.2],
    doi: HIEN('ca1', 'ca2', 'gheC1', 'gheC2'), nguoi: {ca1: {nhin: -1, bieu: 'thuong'}, ca2: {nhin: -1, bieu: 'thuong'}}}),
  dungNoi({neo: 'Chính họ, đêm mười năm trước', ten: 'chính họ đã chờ ở bến đò đêm mười năm trước', tam: [CA1, CA2], phong: [1.5, 1.6], cang: true,
    nguoi: {ca1: {nhin: -1, bieu: 'dutKhoat'}, ca2: {nhin: -1, bieu: 'dutKhoat'}}, them: [ThemLanh]}),
  dungNoi({neo: 'Cô Hà ngồi ở góc bàn khách', ten: 'cô Hà gầy rộc hai tay nắm lấy nhau', tam: [HA], phong: [1.2, 1.26],
    doi: {...AN('tan', 'banTan', 'gheTan', 'truong', 'gheTr', 'ca1', 'ca2', 'gheC1', 'gheC2'), ...HIEN('ha', 'banHa', 'gheHa')}, nguoi: {ha: {nhin: 1, nhinY: 0.4, bieu: 'buon', tayT: 30, tayP: 30}}}),
  canMat({neo: 'Ông Tần liếc sang cô', ten: 'ông Tần liếc sang cô rồi nhìn tôi, nụ cười không đổi', ai: TAN, doi: {...AN('ha', 'banHa', 'gheHa'), ...HIEN('tan', 'banTan', 'gheTan')}, nguoi: {tan: {bieu: 'thuong', nhin: 1}}}),
];
export const Canh27: React.FC = () => <CanhNhip dan={DAN27} nhip={NHIP27} mo={[true, false]} />;

// ======================================================================== cảnh 28: tráo lụa đỏ trên bậc tam cấp
const DAN28: DanCanh = {
  ...SAN, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 560, y: Y, lat: false, h: -1, bieu: 'buon'},
    thay: {vai: 'ld001-thay-thach', x: 120, y: Y - 150, h: 1, an: true, bieu: 'thuong', cam: {T: 'daiLuaDo', P: <But />}},
  },
  vat: {
    bac: {C: BacTamCap, x: 440, y: Y},
    banTho: {C: BanTho, x: 440, y: Y - 150},
    luaTrai: {C: LuaTraiBan, x: 440, y: Y - 150, an: true},
    kieu: {do: 'kieuHoa', x: KX, y: Y, cao: 520, bong: 700},
    luaBuoc: {C: LuaBuocCot, x: KX - 217, y: Y, an: true},
  },
};

// @@canh 28
export const NHIP28: Nhip[] = [
  dungNoi({neo: 'Giờ Tý gần điểm', ten: 'giờ Tý gần điểm', tam: [780, 660], phong: [1.0, 1.05], them: [ThemDen]}),
  diQua({neo: 'Thầy Thạch bước lên bậc', ten: 'thầy Thạch bước lên bậc tam cấp', tam: [380, 640], phong: [1.0, 1.08],
    doi: HIEN('thay'), nguoi: {thay: {di: {x: 230, tu: 0.2, den: 3.4}, nhin: 1, bieu: 'dutKhoat'}}}),
  dungNoi({neo: 'Thầy Thạch cất giọng', ten: 'thầy Thạch cất giọng, giờ lành đã đến', tam: [THAY], phong: [1.25, 1.32], doi: {thay: {x: 230}},
    nguoi: {thay: {noi: ['Thầy Thạch cất giọng'], tayT: 60, tayP: 20, nhin: 1}}}),
  dungNoi({neo: 'Xin cô dâu ký tên', ten: 'xin cô dâu ký tên lên lụa đỏ', tam: [440, 640], phong: [1.05, 1.12],
    nguoi: {thay: {noi: ['Xin cô dâu ký tên'], tayT: 60, nhin: 1}}}),
  canVat({neo: 'Cả sân lặng đi', ten: 'cả sân lặng đi', nen: NEN_SAN, phong: [1.0, 1.05], vat: [{loai: 'node', node: <DamDong nhin={-0.3} bieu="lo" seed="dd7" />}]}),
  canVat({neo: 'Ba trăm cặp mắt', ten: 'ba trăm cặp mắt quay về phía tôi', nen: NEN_SAN, phong: [1.1, 1.22], cang: true, vat: [{loai: 'node', node: <DamDong nhin={-1} bieu="so" seed="dd8" />}]}),
  canMat({neo: 'Tôi biết luật', ten: 'tôi biết luật', ai: DONG, nguoi: {dong: {bieu: 'dutKhoat', nhin: -0.5}}}),
  canVat({neo: 'Tôi biết luật', lech: 1.4, ten: 'cô dâu ký tên trước khi điểm mắt giấy', nen: NEN_SAN, vat: [{loai: 'giay', tieuDe: 'Luật nhà nghề', dong: [
    {neo: 'Tôi biết luật', chu: 'Cô dâu ký tên lên lụa đỏ trước khi điểm mắt giấy.', y: 300},
    {neo: 'Một khi tên đã ký', chu: 'Tên đã ký, hôn ước thành.', y: 470},
    {neo: 'Một khi tên đã ký', chu: 'Người sống mất ngày sinh, người đã khuất nhận lấy.', y: 580},
  ]}]}),
  canVat({neo: 'Một khi tên đã ký', ten: 'người sống mất ngày sinh người đã khuất nhận lấy', nen: NEN_SAN, vat: [{loai: 'giay', tieuDe: 'Luật nhà nghề', dong: [
    {neo: 'Tôi biết luật', chu: 'Cô dâu ký tên lên lụa đỏ trước khi điểm mắt giấy.', y: 300},
    {neo: 'Một khi tên đã ký', chu: 'Tên đã ký, hôn ước thành.', y: 470},
    {neo: 'Một khi tên đã ký', chu: 'Người sống mất ngày sinh, người đã khuất nhận lấy.', y: 580},
  ]}]}),
  dungNoi({neo: 'Tôi bước lên bậc', ten: 'tôi bước lên bậc', tam: [440, 640], phong: [1.1, 1.18],
    doi: {dong: {x: 650, y: Y - 150}}, nguoi: {dong: {nhin: -1, bieu: 'dutKhoat'}, thay: {nhin: 1}}}),
  dungNoi({neo: 'Thầy Thạch giao bút son', ten: 'thầy Thạch giao bút son vào tay tôi', tam: [THAY, DONG], phong: [1.12, 1.2],
    nguoi: {thay: {nhin: 1, tayP: 50, bieu: 'thuong'}, dong: {nhin: -1, tayT: 40, bieu: 'lo'}}}),
  dungNoi({neo: 'Thầy Thạch giao bút son', lech: 1.4, ten: 'ông trải tấm lụa đỏ lên bàn thờ nhỏ', tam: [440, 680], phong: [1.2, 1.3],
    doi: HIEN('luaTrai'), nguoi: {thay: {tayP: [[0.3, 20], [1.6, 70]], nhin: 0.5}, dong: {nhin: -1}}}),
  canMat({neo: 'Mắt ông ta dừng lại', ten: 'mắt ông ta dừng lại ở ống tay áo trái của tôi', ai: THAY, nguoi: {thay: {bieu: 'dutKhoat', nhin: 0.8}}}),
  dungNoi({neo: 'Tôi nói với thầy Thạch', ten: 'thưa thầy, theo luật nhà nghề', tam: [DONG], phong: [1.25, 1.3],
    nguoi: {dong: {noi: ['Tôi nói với thầy Thạch'], nhin: -1, bieu: 'buon'}, thay: {nhin: 1}}}),
  dungNoi({neo: 'Tôi nói với thầy Thạch', lech: 3.0, ten: 'trước khi điểm danh người thợ phải khấn, quay lưng về phía người ngoài', tam: [THAY, DONG], phong: [1.1, 1.18],
    nguoi: {dong: {nhin: -1, bieu: 'buon'}, thay: {nhin: 1, bieu: 'thuong'}}}),
  canMat({neo: 'Thầy Thạch nheo mắt', ten: 'thầy Thạch nheo mắt bước theo một bước', ai: THAY, nguoi: {thay: {bieu: 'dutKhoat', nhin: 0.5}}}),
  dungNoi({neo: 'Nghề nào cũng có luật', ten: 'thầy cúng sợ phạm luật hơn ai hết', tam: [THAY], phong: [1.15, 1.22], nguoi: {thay: {nhin: 1, bieu: 'thuong'}, dong: {nhin: -1}}}),
  dungNoi({neo: 'Ông ta dừng chân', ten: 'ông ta dừng chân, giơ tay ra hiệu cứ khấn', tam: [THAY], phong: [1.2, 1.26],
    nguoi: {thay: {tayT: [[0.5, 20], [1.4, 85]], tayP: 20, nhin: 1}}}),
  dungNoi({neo: 'Tôi quay lưng về phía', ten: 'quay lưng về ba trăm người hạ thấp người vái lạy', tam: [DONG], phong: [1.2, 1.28],
    doi: {dong: {lat: true, h: 1}}, nguoi: {dong: {cui: [[0.3, 0], [2.0, 0.9]], nhin: 1, bieu: 'buon'}, thay: {nhin: 1}}}),
  canVat({neo: 'Trong tay áo trái', ten: 'trong tay áo có một cuộn lụa đỏ khác nhỏ xíu', nen: NEN_SAN, phong: [1.0, 1.08], vat: [{loai: 'node', node: <CuonLuaNho />}]}),
  canVat({neo: 'Đêm hôm trước, ngồi', ten: 'đêm hôm trước ngồi khách phòng dưới ánh nến', nen: NEN_PHONG, phong: [1.0, 1.06], vat: [{loai: 'node', node: <NgoiKhauLua />}], them: [ThemAmVang]}),
  canVat({neo: 'Đêm hôm trước, ngồi', lech: 4.6, ten: 'khâu lên tấm lụa hai chữ từng mũi một', nen: NEN_PHONG, phong: [1.0, 1.06], vat: [{loai: 'node', node: <LuaKhauChu />}], them: [ThemAmVang]}),
  canVat({neo: 'Kiều Hạnh', ten: 'Kiều Hạnh', nen: NEN_PHONG, phong: [1.04, 1.12], vat: [{loai: 'node', node: <LuaKhauChu khoa />}]}),
  canVat({neo: 'Tôi tráo tấm lụa', ten: 'tôi tráo tấm lụa', nen: NEN_SAN, phong: [1.0, 1.06], cang: true, vat: [{loai: 'node', node: <TraoLua />}]}),
  canVat({neo: 'Bàn tay tôi không run', ten: 'bàn tay tôi không run', nen: NEN_SAN, phong: [1.0, 1.04],
    vat: [{loai: 'tay', x: 960, y: 520, s: 0.9, xoay: -4, dang: 'cam'}]}),
  canMat({neo: 'Đồ khâu ngoài giờ lành', ten: 'đồ khâu ngoài giờ lành chỉ là đồ chơi', ai: DONG, doi: {dong: {lat: false, h: -1}}, nguoi: {dong: {bieu: 'dutKhoat', nhin: -0.3}}}),
  dungNoi({neo: 'Đồ khâu ngoài giờ lành', lech: 3.0, ten: 'đúng giờ Tý lụa khâu tên mới ăn vào kiệu', tam: [1180, 640], phong: [1.0, 1.1], them: [ThemLanh]}),
  dungNoi({neo: 'Tôi nói đủ to', ten: 'cha tôi dạy, đốt hàng mã phải đốt cho hết', tam: [DONG], phong: [1.25, 1.32], cang: true,
    nguoi: {dong: {noi: ['Tôi nói đủ to'], tayP: [[0.4, 30], [1.4, 75]], nhin: 1, bieu: 'buon'}}}),
  canMat({neo: 'Chừa lại một mảnh', ten: 'chừa lại một mảnh là chừa lại một đường về', ai: DONG, nguoi: {dong: {bieu: 'dutKhoat', nhin: 0.4, noi: ['Chừa lại một mảnh']}}}),
  canMat({neo: 'Thầy Thạch quát lên', ten: 'thầy Thạch quát làm gì đấy', ai: THAY, nguoi: {thay: {bieu: 'so', nhin: 0.4, noi: ['Thầy Thạch quát lên']}}}),
  canMat({neo: 'Nhưng đã muộn', ten: 'nhưng đã muộn', ai: DONG, nguoi: {dong: {bieu: 'dutKhoat', nhin: 0}}}),
  diQua({neo: 'Tôi cầm tấm lụa đỏ có hai chữ', ten: 'cầm tấm lụa bước tới nửa chiếc kiệu cháy dở', tam: [700, 650], phong: [1.0, 1.1],
    doi: {dong: {x: 640, y: Y - 150}}, nguoi: {dong: {di: {x: 880, tu: 1.0, den: 3.8}, nhin: 1, bieu: 'buon'}}}),
  canVat({neo: 'Một nút thắt, chặt', ten: 'buộc vào cột kiệu một nút thắt chặt đúng nút thợ', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <NutBuocCot />}]}),
  dungNoi({neo: 'Cha chừa lại nửa chiếc kiệu', ten: 'cha chừa lại nửa chiếc kiệu nước mắt chảy dài', tam: [DONG], phong: [1.25, 1.32],
    doi: {...HIEN('luaBuoc'), dong: {x: 880, y: Y, lat: true, h: 1}}, nguoi: {dong: {noi: ['Cha chừa lại nửa chiếc kiệu'], bieu: 'buon', nhin: 1}}}),
  canVat({neo: 'Bác Lương chừa lại', ten: 'bác Lương chừa lại đôi giày', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'dao', ten: 'giayGiayDoi', x: 960, y: 640, s: 3.4, bong: true}]}),
  dungNoi({neo: 'Còn đây là hôn ước của chị Hạnh', ten: 'hôn ước của chị Hạnh chưa bị ai hủy, xin trả về cho chị', tam: [1050, 640], phong: [1.0, 1.1],
    nguoi: {dong: {noi: ['Còn đây là hôn ước của chị Hạnh'], bieu: 'buon', nhin: 1}}}),
];
export const Canh28: React.FC = () => <CanhNhip dan={DAN28} nhip={NHIP28} mo={[false, false]} />;


// Bàn tay mờ của cha đặt lên vai Đồng từ phía sau (cha không đứng trong khung nên vẽ lớp phủ).
const TayChaLenVai: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [6, 40], [0, 1], {...clamp, easing: ease});
  return (
    <SvgToanKhung>
      <g opacity={0.6 * p} stroke="#1b1414" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
        <path d={`M ${1800 - 30 * p} 650 L ${1700 - 30 * p} 840 L 1650 826 L ${1736 - 30 * p} 640 Z`} fill="#9a9aa4" />
        <circle cx={1646} cy={836} r={26} fill="#e9d3be" />
      </g>
    </SvgToanKhung>
  );
};
const ThemTayCha: Them = {loai: 'C', C: TayChaLenVai, lop: 'may'};

// ======================================================================== cảnh 29: lửa trắng, Kiều Hạnh bước ra từ kiệu
const DAN_LUA: DanCanh = {
  ...SAN, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 1560, lat: false, h: -1, bieu: 'lo'},
    hanh: {vai: 'ld001-hanh-ma', x: 1050, lat: false, h: -1, an: true, bieu: 'buon'},
    cau: {vai: 'ld001-cau-tan', x: 330, y: Y - 95, tu: 'nam', h: 1, bieu: 'nham'},
    cha: {vai: 'dv-dan-ong-gay', x: 1700, lat: false, h: -1, ma: 0.35, an: true, bieu: 'thuong'},
  },
  vat: {
    giuong: {C: GiuongTre, x: 330, y: Y},
    kieu: {do: 'kieuHoa', x: KX, y: Y, cao: 520, bong: 700},
    luaBuoc: {C: LuaBuocCot, x: KX - 217, y: Y},
  },
};

// @@canh 29
export const NHIP29: Nhip[] = [
  dungNoi({neo: 'Nửa chiếc kiệu cháy bùng lên', ten: 'nửa chiếc kiệu cháy bùng lên', tam: [1180, 640], phong: [1.0, 1.1], cang: true, them: [themLua('Nửa chiếc kiệu cháy bùng lên'), ThemLanh],
    nguoi: {dong: {nhin: -1, bieu: 'so'}}}),
  dungNoi({neo: 'Không phải lửa đỏ', ten: 'không phải lửa đỏ mà ngọn lửa màu trắng lạnh toát', tam: [1250, 700], phong: [1.3, 1.3], them: [themLua(), ThemLanh]}),
  dungNoi({neo: 'Không phải lửa đỏ', lech: 2.8, ten: 'bốc thẳng từ thanh nan cháy xém lên tận mái', tam: [1250, 760], tam1: [1250, 420], phong: [1.3, 1.4], them: [themLua(), ThemLanh]}),
  canVat({neo: 'Rồi tấm màn lụa đỏ', ten: 'rồi tấm màn lụa đỏ vén ra', nen: NEN_SAN, phong: [1.0, 1.08], vat: [{loai: 'node', node: <RemKieu />}], them: [ThemLanh]}),
  dungNoi({neo: 'Một cô gái bước xuống', ten: 'một cô gái bước xuống mười tám mười chín tuổi', tam: [1050, 620], phong: [1.2, 1.28], them: [themLua(), ThemLanh],
    doi: HIEN('hanh'), nguoi: {hanh: {nhin: -0.5, bieu: 'buon'}, dong: {nhin: -1, bieu: 'lo'}}}),
  dungNoi({neo: 'Mười tám, mười chín tuổi', ten: 'mười tám mười chín tuổi, đứng giữa sân', tam: [1050, 640], phong: [1.3, 1.36], them: [themLua(), ThemLanh],
    nguoi: {hanh: {nhin: -0.5, bieu: 'buon'}, dong: {nhin: -1}}}),
  canMat({neo: 'Tóc đen dài, ướt đẫm', ten: 'tóc đen dài ướt đẫm nhỏ nước từng giọt', ai: HANH, nguoi: {hanh: {bieu: 'buon', nhin: -0.3}}, them: [themGiot(960, 560)]}),
  dungNoi({neo: 'Cô mặc áo cưới đỏ', ten: 'áo cưới đỏ nhưng không phải áo mới', tam: [HANH], phong: [1.2, 1.28], them: [themLua(), ThemLanh],
    nguoi: {hanh: {nhin: -0.4, bieu: 'buon'}}}),
  canVat({neo: 'Áo cũ, thấm nước', ten: 'áo cũ thấm nước rách tả tơi dính rêu và bùn hồ', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <GauAoRach />}]}),
  canVat({neo: 'Cô đi chân trần', ten: 'cô đi chân trần hằn từng dấu chân ướt', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <ChanUot />}]}),
  dungNoi({neo: 'Cái nhìn của cô', ten: 'cái nhìn không dành cho ai ngoài một người', tam: [HANH], phong: [1.25, 1.3], them: [themLua(), ThemLanh],
    nguoi: {hanh: {nhin: -1, nhinY: 0.2, bieu: 'buon'}}}),
  diQua({neo: 'Cô bước thẳng đến giường tre', ten: 'cô bước thẳng đến giường tre', tam: [900, 660], phong: [1.0, 1.08], them: [themLua(), ThemLanh],
    nguoi: {hanh: {di: {x: 760, tu: 0.1, den: 1.5}, nhin: -1, bieu: 'buon'}}}),
  canVat({neo: 'Cô Hạnh cúi xuống', ten: 'nâng bàn tay cậu lên nắm lấy siết chặt', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <HaiTayHanhCau />}]}),
  dungNoi({neo: 'Máy thở cạnh giường', ten: 'máy thở kêu một tiếng dài rồi tắt', tam: [440, 760], phong: [1.25, 1.3], them: [ThemLanh, {loai: 'chu', chu: 'Tííííí...', tu: 0.2, den: 2.2, x: 560, y: 330, co: 70, mau: '#e8e0d0', xoay: -4}],
    nguoi: {hanh: {nhin: -1, bieu: 'buon'}}}),
  canVat({neo: 'Mặt cậu vẫn nhợt nhạt', ten: 'mặt cậu nhợt nhạt nhưng lồng ngực bắt đầu thở bằng sức của chính cậu', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <MatCau />}],
    them: [{loai: 'tro', so: 12, seed: 'hoi-tho-c8', mau: 'rgba(225,238,255,0.5)', vung: [760, 360, 1160, 760]}]}),
  dungNoi({neo: 'Cô quay đầu lại', ten: 'cô quay đầu lại', tam: [HANH], phong: [1.2, 1.28], them: [themLua(), ThemLanh],
    doi: {hanh: {h: 1}}, nguoi: {hanh: {nhin: 1, bieu: 'thuong'}}}),
  canMat({neo: 'Lần đầu tiên, cô nhìn ông Tần', ten: 'lần đầu tiên cô nhìn ông Tần, lặng lẽ như mặt hồ', ai: HANH, nguoi: {hanh: {bieu: 'thuong', nhin: 0.9}}, them: [ThemLanh]}),
  canMat({neo: 'Tôi chợt hiểu vì sao', ten: 'tôi chợt hiểu vì sao cô đưa tay cho cậu ấy', ai: DONG, nguoi: {dong: {bieu: 'lo', nhin: -1}}}),
  canVat({neo: 'Ai cầm hôn ước', ten: 'ai cầm hôn ước thì quyết hơi của cậu đi đâu', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <HaiTayHanhCau giot />}], them: [ThemLanh]}),
  dungNoi({neo: 'Nhà Tần dựng lễ', ten: 'nhà Tần dựng lễ để rút hơi người khác về cho cậu', tam: [440, 780], phong: [1.15, 1.22], them: [ThemLanh, ThemTro],
    doi: {hanh: {h: -1}}, nguoi: {hanh: {nhin: -1, bieu: 'buon'}}}),
  dungNoi({neo: 'Nhà Tần dựng lễ', lech: 3.3, ten: 'cô rút hơi về phía mình, như đi đón một đứa trẻ bị bỏ quên', tam: [HANH], phong: [1.25, 1.32], them: [ThemLanh],
    nguoi: {hanh: {nhin: -1, bieu: 'buon'}}}),
  dungNoi({neo: 'Sau lưng tôi, có một bàn tay', ten: 'sau lưng tôi có một bàn tay đặt lên vai', tam: [DONG], phong: [1.25, 1.32], them: [ThemAmVang, ThemTayCha],
    nguoi: {dong: {nhin: 0, bieu: 'lo'}}}),
  canMat({neo: 'Bàn tay ấm, ấm như', ten: 'bàn tay ấm như một ngày hè hồi nhỏ', ai: DONG, nguoi: {dong: {bieu: 'thuong', nhin: 0}}, them: [ThemAmVang]}),
  canMat({neo: 'Tôi không cần quay lại', ten: 'tôi không cần quay lại', ai: DONG, nguoi: {dong: {bieu: 'buon', nhin: 0}}, them: [ThemAmVang]}),
  dungNoi({neo: 'Mùi thuốc lào thoảng', ten: 'mùi thuốc lào thoảng nhẹ trong gió', tam: [DONG], phong: [1.2, 1.28], them: [ThemAmVang, ThemTayCha],
    nguoi: {dong: {bieu: 'thuong', nhin: 0}}}),
  canMat({neo: 'Cha, tôi thì thầm', ten: 'cha tôi thì thầm con xong rồi', ai: DONG, nguoi: {dong: {bieu: 'buon', nhin: 0, noi: ['Cha, tôi thì thầm', 'Con xong rồi']}}, them: [ThemAmVang]}),
];
export const Canh29: React.FC = () => <CanhNhip dan={DAN_LUA} nhip={NHIP29} mo={[false, false]} />;

// ======================================================================== cảnh 30: ông Tần bỏng tay, cô Hà chắn bát nước đen
const DAN30: DanCanh = {
  ...DAN_LUA,
  nguoi: {
    ...DAN_LUA.nguoi,
    hanh: {...DAN_LUA.nguoi.hanh, x: 760, an: true},
    tan: {vai: 'ld001-ong-tan', x: 1700, y: Y - 96, tu: 'ghe', h: -1, bieu: 'thuong', cam: {T: 'chuoiHat', P: <g />}},
    thay: {vai: 'ld001-thay-thach', x: 880, h: 1, an: true, bieu: 'so', cam: {T: <g />, P: <g />}},
    ha: {vai: 'ld001-co-ha', x: 1900, lat: false, h: -1, an: true, bieu: 'dutKhoat'},
  },
  vat: {
    ...DAN_LUA.vat,
    gheTan: {C: () => <GheGo lung="T" s={1.6} />, x: 1700, y: Y},
  },
};

const TayBongCan: React.FC<{lua?: boolean}> = ({lua = false}) => {
  const f = useCurrentFrame();
  return (
    <>
      <SvgToanKhung><rect x={0} y={0} width={1920} height={1080} fill="#1d222c" /></SvgToanKhung>
      <BanTayCan x={960} y={520} s={0.85} xoay={-4} dang="xoe" da={lua ? '#f5d5b8' : '#e0705a'} mauTay="#3b3b44" seed="tay-tan-bong" run={!lua} />
      {lua ? <Lua x={940} y={820} rong={340} mau="trang" muc={1} seed="lua-tay" /> : (
        <SvgToanKhung>
          {[[925, 500, 14], [990, 480, 16], [955, 545, 12], [1010, 540, 12], [915, 560, 10]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#f0b9a4" stroke="#8a3a30" strokeWidth={4} opacity={0.9} />)}
          {[0, 1, 2].map((k) => <ellipse key={k} cx={920 + k * 50} cy={450 - ((f * 3 + k * 70) % 220)} rx={24} ry={16} fill="#cfcfd4" opacity={0.4} />)}
        </SvgToanKhung>
      )}
    </>
  );
};

// Vết nước đen loang trên vai và ngực cô Hà.
const VetNuocDen: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [10, 28], [0, 1], {...clamp, easing: ease});
  return (
    <SvgToanKhung>
      <g opacity={p} fill="#0b0a0f">
        <ellipse cx={1265} cy={760} rx={60 * p} ry={44 * p} />
        <ellipse cx={1220} cy={800} rx={38 * p} ry={52 * p} />
        <ellipse cx={1310} cy={820} rx={30 * p} ry={22 * p} />
      </g>
    </SvgToanKhung>
  );
};
const themVetDen: Them = {loai: 'C', C: VetNuocDen, lop: 'may'};

// @@canh 30
export const NHIP30: Nhip[] = [
  dungNoi({neo: 'Ông Tần đứng bật dậy', ten: 'ông Tần đứng bật dậy ghế đổ rầm', tam: [1600, 700], phong: [1.15, 1.25], them: [themLua(undefined, undefined, 0.5), ThemLanh],
    doi: {...AN('dong'), tan: {tu: 'dung', y: Y}}, nguoi: {tan: {nhin: -1, bieu: 'so'}, gheTan: {xoay: [[0.1, 0], [0.6, -84]]}}}),
  canMat({neo: 'Mặt ông, lần đầu tiên', ten: 'mặt ông lần đầu tiên tái nhợt mất hết nụ cười', ai: TAN, nguoi: {tan: {bieu: 'so', nhin: -1}}, them: [ThemLanh]}),
  diQua({neo: 'Ông lao về phía nửa chiếc kiệu', ten: 'ông lao về phía nửa chiếc kiệu tay vươn ra', tam: [1500, 700], phong: [1.0, 1.1], them: [themLua(undefined, undefined, 0.5), ThemLanh],
    nguoi: {tan: {di: {x: 1380, tu: 0.2, den: 2.4, chay: true}, nhin: -1, bieu: 'dutKhoat', tayT: 80, tayP: 80}}}),
  dungNoi({neo: 'Ông lao về phía nửa chiếc kiệu', lech: 2.6, ten: 'ông gào lên, giọng khản đặc, ngăn lại', tam: [TAN], phong: [1.25, 1.3], them: [themLua(undefined, undefined, 0.5), ThemLanh],
    nguoi: {tan: {noi: [['Ông lao về phía nửa chiếc kiệu', 2.6]], nhin: -1, bieu: 'dutKhoat', tayT: 80, tayP: 80}}}),
  dungNoi({neo: 'Thầy Thạch!', ten: 'thầy Thạch phá lễ ngay', tam: [THAY, TAN], phong: [1.0, 1.08], them: [themLua(undefined, undefined, 0.5), ThemLanh],
    doi: HIEN('thay'), nguoi: {tan: {noi: ['Thầy Thạch!', 'Phá lễ ngay!'], nhin: -1, bieu: 'dutKhoat', tayT: 80}, thay: {nhin: 1, bieu: 'so'}}}),
  canVat({neo: 'Ngọn lửa trắng bén vào tay', ten: 'ngọn lửa trắng bén vào tay ông', nen: NEN_SAN, phong: [1.0, 1.06], cang: true, vat: [{loai: 'node', node: <TayBongCan lua />}], them: [ThemLanh]}),
  canVat({neo: 'Ông thét lên, ngã xuống', ten: 'bàn tay đỏ rực bốc khói da phồng rộp', nen: NEN_SAN, phong: [1.0, 1.1], cang: true, vat: [{loai: 'node', node: <TayBongCan />}]}),
  dungNoi({neo: 'Ông thét lên, ngã xuống', lech: 1.5, ten: 'ông ngã xuống ôm tay lăn lộn trên nền gạch', tam: [1380, 860], phong: [1.2, 1.28], them: [themLua(undefined, undefined, 0.5), ThemLanh],
    doi: {tan: {tu: 'nam', x: 1400, y: Y - 10, lat: false, h: 1}}, nguoi: {tan: {run: true, bieu: 'dutKhoat'}}}),
  diQua({neo: 'Thầy Thạch run run', ten: 'thầy Thạch run run bước lên tay thò vào túi vải đen', tam: [1000, 680], phong: [1.0, 1.1], them: [themLua(undefined, undefined, 0.5), ThemLanh],
    doi: AN('tan'), nguoi: {thay: {di: {x: 960, tu: 0.2, den: 2.6}, nhin: 1, bieu: 'so', run: true, tayP: 60}}}),
  canVat({neo: 'Thầy Thạch run run', lech: 2.7, ten: 'chiếc bát gỗ nhỏ nước đen sánh mùi tanh', nen: NEN_SAN, phong: [1.0, 1.08],
    vat: [{loai: 'tay', x: 960, y: 520, s: 0.9, xoay: -4, dang: 'cam', mauTay: '#625f67', dao: 'batGoNuocDen', daoX: 0, daoY: 40, daoS: 1.5}]}),
  dungNoi({neo: 'Thầy Thạch run run', lech: 4.3, ten: 'vừa niệm chú vừa hất bát, nước đen bắn ra như một con rắn', tam: [1160, 700], phong: [1.0, 1.06], them: [themLua(undefined, undefined, 0.5), themNuocDen, ThemLanh],
    doi: {dong: {an: false}}, nguoi: {thay: {noi: [['Thầy Thạch run run', 4.3]], tayP: [[0.1, 20], [1.0, 85]], nhin: 1, bieu: 'dutKhoat'}, dong: {nhin: -1, bieu: 'so'}}}),
  canMat({neo: 'Tôi giơ tay lên chắn', ten: 'tôi giơ tay lên chắn', ai: DONG, nguoi: {dong: {bieu: 'so', nhin: -1}}}),
  diQua({neo: 'Tôi giơ tay lên chắn', lech: 1.3, ten: 'một bóng người lao đến trước mặt tôi', tam: [1450, 700], phong: [1.0, 1.1], cang: true, them: [themLua(undefined, undefined, 0.5), ThemLanh],
    doi: {...AN('thay'), ha: {an: false, x: 1900}}, nguoi: {ha: {di: {x: 1260, tu: 0.1, den: 1.5, chay: true}, nhin: -1, bieu: 'dutKhoat'}, dong: {nhin: -1, bieu: 'so'}}}),
  canMat({neo: 'Cô Hà.', ten: 'cô Hà không nói một lời', ai: HA, cang: true, nguoi: {ha: {bieu: 'dutKhoat', nhin: -1}}}),
  dungNoi({neo: 'Cô đứng giữa tôi và bát', ten: 'cô đứng giữa tôi và bát nước đen hai tay giang rộng', tam: [1250, 720], phong: [1.1, 1.18], them: [themLua(undefined, undefined, 0.5), ThemLanh],
    doi: HIEN('thay'), nguoi: {ha: {tayT: 90, tayP: 90, nhin: -1, bieu: 'dutKhoat'}, thay: {nhin: 1, bieu: 'dutKhoat', tayP: 85}, dong: {nhin: -1, bieu: 'so'}}}),
  dungNoi({neo: 'Thứ nước ấy trúng', ten: 'thứ nước ấy trúng thẳng vào vai và ngực cô', tam: [HA], phong: [1.25, 1.3], them: [themLua(undefined, undefined, 0.5), themVetDen, ThemLanh], rung: [0.3],
    nguoi: {ha: {tayT: 90, tayP: 90, nhin: -1, bieu: 'so'}}}),
  dungNoi({neo: 'Cô loạng choạng', ten: 'cô loạng choạng ngã xuống bàn tay buông thõng', tam: [HA], phong: [1.15, 1.2], them: [themLua(undefined, undefined, 0.5), themVetDen, ThemLanh],
    nguoi: {ha: {cui: [[0.2, 0], [1.4, 0.9]], tayT: [[0, 90], [1.4, 10]], tayP: [[0, 90], [1.4, 10]], nhin: -1, bieu: 'buon'}, dong: {nhin: -1, bieu: 'so'}}}),
  canMat({neo: 'Tôi gào lên', ten: 'tôi gào lên: cô!', ai: DONG, chuyen: {ra: 'den', dai: 0.5}, nguoi: {dong: {bieu: 'dutKhoat', nhin: -1, noi: ['Tôi gào lên']}}}),
];
export const Canh30: React.FC = () => <CanhNhip dan={DAN30} nhip={NHIP30} mo={[false, false]} />;

// ======================================================================== cảnh 31: cậu Tần mở mắt rồi đi
const DAN31: DanCanh = {
  ...DAN_LUA,
  nguoi: {
    ...DAN_LUA.nguoi,
    hanh: {...DAN_LUA.nguoi.hanh, x: 760, an: false},
    ha: {vai: 'ld001-co-ha', x: 1330, y: Y - 20, tu: 'nam', lat: true, h: 1, an: true, bieu: 'buon'},
    tan: {vai: 'ld001-ong-tan', x: 1040, y: Y - 10, tu: 'nam', lat: false, h: 1, an: true, bieu: 'dutKhoat'},
    hon: {vai: 'dv-be-trai', s: 0.95, x: 600, lat: false, h: 1, ma: 0.55, an: true, bieu: 'thuong'},
  },
};

const MatHa: React.FC<{noi?: boolean}> = ({noi = false}) => (
  <>
    <SvgToanKhung>
      <rect x={0} y={0} width={1920} height={1080} fill="#1d222c" />
      <rect x={0} y={700} width={1920} height={380} fill="#3a3430" stroke="#1b1414" strokeWidth={8} />
    </SvgToanKhung>
    <NguoiPhang x={960} y={1290} s={2.5} vai="ld001-co-ha" seed="mat-ha-dat" quay={-0.1} nhin={0} nhinY={-0.3} noi={noi ? [[0, 900]] : undefined} bieu={[[0, 'buon']]} />
  </>
);

const TUT = 'Ngọn lửa trắng tắt';
const LUA31 = themLua(undefined, TUT, 0.5);

// @@canh 31
export const NHIP31: Nhip[] = [
  dungNoi({neo: 'Tôi quỳ xuống bên cô', ten: 'tôi quỳ xuống bên cô ôm lấy đầu cô', tam: [1480, 780], phong: [1.15, 1.25], them: [LUA31, ThemLanh],
    doi: {...AN('hanh'), dong: {tu: 'quy', x: 1660, y: Y, lat: false, h: -1}, ha: {an: false}}, nguoi: {dong: {bieu: 'buon', nhin: -1, cui: 0.3}}}),
  canVat({neo: 'Mắt cô vẫn mở', ten: 'mắt cô vẫn mở nhưng lờ đờ', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <MatHa />}], them: [ThemLanh]}),
  dungNoi({neo: 'Môi cô mấp máy', ten: 'môi cô mấp máy tôi cúi sát nghe một câu duy nhất', tam: [1480, 780], phong: [1.25, 1.35], them: [LUA31, ThemLanh],
    nguoi: {dong: {cui: [[0.4, 0.3], [2.4, 0.9]], nhin: -1, bieu: 'buon'}, ha: {noi: ['Môi cô mấp máy']}}}),
  canVat({neo: 'Cô xin lỗi, Đồng', ten: 'cô xin lỗi Đồng', nen: NEN_SAN, phong: [1.04, 1.12], vat: [{loai: 'node', node: <MatHa noi />}], them: [ThemLanh]}),
  dungNoi({neo: 'Phía sau chúng tôi, trên giường tre', ten: 'trên giường tre cậu cả chầm chậm mở mắt', tam: [440, 780], phong: [1.2, 1.3], them: [LUA31, ThemLanh],
    doi: HIEN('hanh'), nguoi: {hanh: {nhin: -1, bieu: 'buon'}, cau: {bieu: [[0, 'nham'], [2.8, 'thuong']]}}}),
  canVat({neo: 'Lần đầu tiên sau mười năm', ten: 'lần đầu tiên sau mười năm', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <MatCau mat />}], them: [ThemLanh]}),
  canVat({neo: 'Cậu nhìn trần nhà', ten: 'cậu nhìn trần nhà nhìn ngọn lửa trắng', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <MatCau bieu="thuong" nhin={0.3} nhinY={-0.9} />}], them: [ThemLanh]}),
  dungNoi({neo: 'Cậu nhìn trần nhà', lech: 2.7, ten: 'nhìn cô gái ướt đẫm đứng bên giường nắm tay mình', tam: [CAU, HANH], phong: [1.15, 1.22], them: [LUA31, ThemLanh],
    nguoi: {hanh: {nhin: -1, bieu: 'buon'}, cau: {bieu: 'thuong'}}}),
  canVat({neo: 'Rồi cậu mỉm cười', ten: 'cậu mỉm cười hiền trẻ ngây ngô', nen: NEN_SAN, phong: [1.06, 1.14], vat: [{loai: 'node', node: <MatCau bieu="thuong" nhin={0.4} nhinY={-0.3} />}], them: [ThemAmVang]}),
  dungNoi({neo: 'Rồi cậu mỉm cười', lech: 3.2, ten: 'như đứa trẻ vừa tỉnh dậy từ một giấc mơ dài', tam: [440, 780], phong: [1.1, 1.2], them: [LUA31, ThemAmVang],
    nguoi: {hanh: {nhin: -1, bieu: 'buon'}, cau: {bieu: 'thuong'}}}),
  canVat({neo: 'Đồng hồ điểm mười hai', ten: 'đồng hồ điểm mười hai tiếng, giữa giờ Tý', nen: NEN_SAN, phong: [1.0, 1.08], vat: [{loai: 'node', node: <DongHo />}],
    them: [{loai: 'chu', chu: 'Đong... đong... đong...', tu: 0.2, den: 2.1, x: 1400, y: 300, co: 66, mau: '#e8e0d0', xoay: 4}]}),
  canVat({neo: 'Đồng hồ điểm mười hai', lech: 1.2, ten: 'chính giữa giờ Tý', nen: NEN_SAN, phong: [1.1, 1.2], tam: [960, 400], vat: [{loai: 'node', node: <DongHo />}]}),
  canVat({neo: 'Cậu cả thở ra một hơi', ten: 'cậu Tần thở ra một hơi thật dài thật nhẹ', nen: NEN_SAN, phong: [1.04, 1.1], vat: [{loai: 'node', node: <MatCau bieu="nham" />}], them: [{loai: 'tro', so: 14, seed: 'hoi-tho', mau: 'rgba(225,238,255,0.5)', vung: [760, 360, 1160, 760]}]}),
  canVat({neo: 'Bàn tay cậu, trong bàn tay', ten: 'bàn tay cậu trong bàn tay Kiều Hạnh buông thõng xuống', nen: NEN_SAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <HaiTayHanhCau buong />}], them: [ThemLanh]}),
  dungNoi({neo: 'Cô Hạnh đặt tay cậu lên bụng', ten: 'Hạnh đặt tay cậu lên bụng', tam: [440, 780], phong: [1.2, 1.28], them: [LUA31, ThemLanh], nguoi: {hanh: {nhin: -1, bieu: 'buon'}}}),
  dungNoi({neo: 'Cô Hạnh đặt tay cậu lên bụng', lech: 2.5, ten: 'cậu đứng dậy khỏi chính thân mình, cậu bé mười một tuổi nắm tay cô', tam: [HANH, 'hon'], phong: [1.15, 1.22], them: [LUA31, ThemLanh],
    doi: {hon: {an: false}}, nguoi: {hon: {di: {x: 1005, tu: 0, den: 0.15}, nhin: -1, bieu: 'thuong', tayT: 55}, hanh: {nhin: 1, bieu: 'buon', tayP: 70}}}),
  dungNoi({neo: 'Ông Tần thôi lăn lộn', ten: 'ông Tần thôi lăn lộn', tam: ['tan'], phong: [1.2, 1.28], them: [LUA31, ThemLanh],
    doi: {...AN('hon', 'ha'), ...HIEN('tan'), hanh: {x: 700}}, nguoi: {tan: {nhin: -1, bieu: 'dutKhoat'}}}),
  canMat({neo: 'Ông nhìn giường tre', ten: 'ông nhìn bàn tay con trai buông xuống, không thốt một tiếng', ai: 'tan', nguoi: {tan: {bieu: 'met', nhin: -1}}, them: [ThemLanh]}),
  dungNoi({neo: 'Ngọn lửa trắng tắt', ten: 'ngọn lửa trắng tắt', tam: [1250, 640], phong: [1.2, 1.2], them: [LUA31]}),
  dungNoi({neo: 'Nửa chiếc kiệu vẫn đứng đó', ten: 'nửa chiếc kiệu vẫn đứng đó không cháy thêm một sợi nan', tam: [1180, 680], phong: [1.0, 1.12], them: [LUA31, ThemTro]}),
  dungNoi({neo: 'Cô Hà nằm trong tay tôi', ten: 'cô Hà nằm trong tay tôi không cử động', tam: [1480, 780], phong: [1.2, 1.3], them: [LUA31], chuyen: {ra: 'den', dai: 0.6}, doi: {...HIEN('ha'), ...AN('tan')},
    nguoi: {dong: {cui: 0.4, bieu: 'buon', nhin: -1}}}),
];
export const Canh31: React.FC = () => <CanhNhip dan={DAN31} nhip={NHIP31} mo={[false, false]} />;
