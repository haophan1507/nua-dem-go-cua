// Chương 5 ld001 bản nét phẳng: cảnh 14–18. Cảnh 14 (cô Hà quỳ, lời thú tội) nằm trong chuong-4.tsx vì cùng nền và cùng người;
// ở đây là cảnh 15 (bộ khung cô dâu, canh thiếp), 16 (chữ trên đất, chìa đồng), 17 (vào kho, ba tờ giấy vàng), 18 (thầy Thạch, tờ cuối, bến đò).
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {Den, Lua} from '../../../hoat-hinh/hieu-ung';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {BanTayCan, TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {CanhThiep, ChumChiaKhoa, DenDau, QuangDenDau, ToCatHangMa, Keo} from '../../../hoat-hinh/phang/dao-cu';
import {CanhNhip, ketThuc, useNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc, type VatCanh} from '../../../hoat-hinh/phang/khuon';
import {DoCode} from '../../../hoat-hinh/phang/do-code';

export {Canh14, NHIP14} from './chuong-4';
import {HanhBenHo} from './chuong-4';

const DONG = 'dong';
const LUONG = 'luong';
const QG = 'qg';
const KHUNG = 'khung';
const KIEU = 'kieu';
const Y = 1030;
const NEN_TIEM = 'tiem-chay';
const NEN_KHO = 'kho';
const NEN_SONG = 'ben-song';
const NEN_TIEM_KY = 'tiem-hang-ma';
const TIEM_CHIEU = {nen: NEN_TIEM, gio: 'chieu' as const};
const TIEM_DEM = {nen: NEN_TIEM, gio: 'dem' as const};
const KHO = {nen: NEN_KHO, gio: 'dem' as const};
const BuiNang: Them = {loai: 'tro', so: 24, mau: 'rgba(255,230,190,0.7)', seed: 'bui-nang-c5', vung: [250, 300, 1750, 1030]};
const DEN_TREN: Them = {loai: 'den', x: 960, y: 240, r: 730, mau: 'rgba(255,165,65,0.85)', muc: 0.48, seed: 'kho-tren-c5'};
const KIEU_DO: Them = {loai: 'den', x: 1270, y: 760, r: 520, mau: 'rgba(230,40,30,0.5)', muc: 0.32, seed: 'kho-do-c5'};
const DEN_CAM: Them = {loai: 'den', x: 700, y: 780, r: 360, mau: 'rgba(255,170,70,0.9)', muc: 0.42, seed: 'den-cam-c5'};
const hien = (frame: number, tu: number, dai = 18) => interpolate(frame, [tu, tu + dai], [0, 1], {...clamp, easing: ease});

// Thầy Thạch và ông Tần dùng đúng vai đã đăng ký ở vai-ld001.ts như các chương khác.
const VAI_THAY = 'ld001-thay-thach';
const VAI_TAN = 'ld001-ong-tan';

const DaoRocGiay: React.FC = () => (
  <g>
    <path d="M -10 20 L 10 20 L 8 -76 L -8 -76 Z" fill="#8a5a34" stroke="#1b1414" strokeWidth={5} />
    <path d="M -8 -76 L 8 -76 L 4 -156 L -5 -146 Z" fill="#b9bec5" stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" />
    <path d="M -10 -18 L 10 -18" stroke="#1b1414" strokeWidth={5} />
  </g>
);

const CanKhungDau: React.FC = () => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <DoCode ten="hinhNhanTre" x={960} y={2317} cao={1597} />
  </AbsoluteFill>
);

// Canh thiếp gấp tư, dấu sáp Tần Thị rồi mở dần.
const GiayDoGap: React.FC<{dau?: boolean; moDan?: boolean}> = ({dau = false, moDan = false}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const mo = moDan ? interpolate(f, [dur * 0.42, dur * 0.9], [0, 1], {...clamp, easing: ease}) : 0;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <g transform="translate(960 820) scale(5)">
          <CanhThiep mo={mo} />
          {dau && mo < 0.45 ? (
            <g opacity={1 - mo * 2}>
              <circle cx={0} cy={-35} r={14} fill="#8e1a14" stroke="#1b1414" strokeWidth={4} />
              <circle cx={0} cy={-35} r={10} fill="none" stroke="#d85a4a" strokeWidth={2} />
              <text x={0} y={-32} textAnchor="middle" fontSize={6.5} fontWeight={700} fill="#e7a089" fontFamily="serif">TẦN THỊ</text>
            </g>
          ) : null}
        </g>
      </svg>
      <TayTronCan x={1090 + mo * 110} y={825} s={0.43} xoay={-28} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="boc-sap-c5" />
    </>
  );
};

const CanhTreKho: React.FC = () => (
  <g>
    <path d="M 0 -12 L -18 132" stroke="#1b1414" strokeWidth={11} strokeLinecap="round" />
    <path d="M 0 -12 L -18 132" stroke="#b69a61" strokeWidth={5} strokeLinecap="round" />
    <path d="M -7 42 L 5 45 M -13 88 L -1 91" stroke="#5b3a22" strokeWidth={4} />
  </g>
);

const ChiaDong: React.FC = () => (
  <g>
    <circle cx={0} cy={0} r={19} fill="none" stroke="#1b1414" strokeWidth={12} />
    <circle cx={0} cy={0} r={19} fill="none" stroke="#a8823a" strokeWidth={6} />
    <path d="M 0 20 L 0 105 L 18 105 L 18 88 L 10 88 L 10 72 L 20 72 L 20 56 L 0 56" fill="#a8823a" stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" />
  </g>
);

// Ba ngón là chi tiết báo giờ canh ba, nên nhịp này mới vẽ ngón; mọi tay khác vẫn là tay tròn.
const TayBaNgon: React.FC<{x: number; y: number}> = ({x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0}}>
    <svg width={520} height={560} viewBox="-260 -360 520 560" style={{position: 'absolute', left: -260, top: -360, overflow: 'visible'}}>
      <path d="M -105 70 L 105 70 L 135 290 L -135 290 Z" fill="#8d8d94" stroke="#1b1414" strokeWidth={10} />
      {[-62, 0, 62].map((xx, k) => <rect key={xx} x={xx - 27} y={-210 + (k === 1 ? -24 : 0)} width={54} height={245 + (k === 1 ? 24 : 0)} rx={27} fill="#d9a77f" stroke="#1b1414" strokeWidth={9} />)}
      <path d="M -112 -10 Q -110 115 -70 140 L 70 140 Q 110 115 112 -10 Z" fill="#d9a77f" stroke="#1b1414" strokeWidth={10} />
      <path d="M -102 45 Q -160 15 -160 -40 Q -150 -75 -122 -48 L -72 15" fill="#d9a77f" stroke="#1b1414" strokeWidth={10} strokeLinecap="round" />
    </svg>
  </div>
);

const ChiaVaBaNgon: React.FC = () => (
  <>
    <TayTronCan x={610} y={710} s={0.58} xoay={-18} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="nhan-chia-c5">
      <g transform="translate(0 -15) scale(0.52)"><ChiaDong /></g>
    </TayTronCan>
    <TayBaNgon x={1320} y={530} />
  </>
);

const TraoChiaCan: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const p = interpolate(f, [0, Math.max(1, dur * 0.78)], [0, 1], {...clamp, easing: ease});
  return (
    <>
      <TayTronCan x={750} y={720} s={0.58} xoay={-18} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="doi-tay-nhan-chia-c5" />
      <TayTronCan x={1200 - p * 350} y={400 + p * 240} s={0.5} xoay={28} da="#d9a77f" mauTay="#8d8d94" seed="luong-trao-chia-c5">
        <g transform="translate(0 -12) scale(0.52)"><ChiaDong /></g>
      </TayTronCan>
    </>
  );
};

// ---------------------------------------------------------------- đạo cụ cho cảnh 15 và 16
const BanLamViec: React.FC = () => (
  <g>
    <rect x={-190} y={-230} width={380} height={38} rx={5} fill="#513221" stroke="#1b1414" strokeWidth={7} />
    <rect x={-164} y={-192} width={28} height={192} fill="#3b271c" stroke="#1b1414" strokeWidth={7} />
    <rect x={136} y={-192} width={28} height={192} fill="#3b271c" stroke="#1b1414" strokeWidth={7} />
    <g transform="translate(-58 -224) rotate(82) scale(0.62)"><ToCatHangMa /></g>
    <g transform="translate(52 -218) rotate(72) scale(0.62)"><Keo /></g>
  </g>
);
// Tấm mái tôn bác Lương dựng tạm: hai cột gỗ, tấm tôn nghiêng có gân.
const MaiTon: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
    <rect x={-330} y={-560} width={16} height={560} fill="#5b3a22" />
    <rect x={314} y={-520} width={16} height={520} fill="#5b3a22" />
    <path d="M -400 -560 L 400 -610 L 400 -575 L -400 -525 Z" fill="#8b9299" />
    {[-300, -200, -100, 0, 100, 200, 300].map((x) => <path key={x} d={`M ${x} ${-558 - (x + 400) / 16} L ${x} ${-523 - (x + 400) / 16}`} stroke="#5b6269" strokeWidth={5} />)}
  </g>
);

// Cận phần bụng đan kín: tay tròn rạch lớp lót, mò, miết, rút canh thiếp rồi nhét tờ giấy đỏ trắng vào chỗ cũ.
const BungKhungCan: React.FC<{cheDo: 'xem' | 'rach' | 'mo' | 'miet' | 'rut' | 'nhet'}> = ({cheDo}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const p = interpolate(f, [0, Math.max(1, dur * 0.82)], [0, 1], {...clamp, easing: ease});
  const rach = cheDo === 'xem' ? 0 : cheDo === 'rach' ? 30 + p * 250 : 280;
  const x = {xem: 0, rach: 1240 - p * 300, mo: 1160 - p * 260, miet: 1040 + Math.sin(f / 12) * 48, rut: 1130 - p * 250, nhet: 1200 - p * 220}[cheDo];
  const y = {xem: 0, rach: 650 - p * 60, mo: 610 + p * 100, miet: 610 + Math.sin(f / 16) * 24, rut: 650 - p * 130, nhet: 760 - p * 200}[cheDo];
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={250} y={40} width={1420} height={1000} rx={90} fill="#8a6b45" stroke="#1b1414" strokeWidth={14} />
        {Array.from({length: 12}, (_, k) => <path key={`v${k}`} d={`M ${300 + k * 120} 60 L ${300 + k * 120} 1020`} stroke="#5b3a22" strokeWidth={25} opacity={0.8} />)}
        {Array.from({length: 9}, (_, k) => <path key={`h${k}`} d={`M 270 ${100 + k * 110} L 1650 ${100 + k * 110}`} stroke="#b08b58" strokeWidth={21} opacity={0.85} />)}
        <rect x={500} y={170} width={920} height={740} rx={35} fill="#d9c996" stroke="#1b1414" strokeWidth={10} />
        <path d="M 560 240 Q 960 190 1360 245 M 555 820 Q 960 870 1365 815" fill="none" stroke="#efe3c2" strokeWidth={16} opacity={0.45} />
        {rach > 0 ? (
          <>
            <path d={`M ${960 - rach / 2} 530 Q 960 500 ${960 + rach / 2} 535`} fill="none" stroke="#1b1414" strokeWidth={18} strokeLinecap="round" />
            {cheDo !== 'rach' ? <path d={`M ${960 - rach / 2} 530 Q 960 680 ${960 + rach / 2} 535 Q 960 470 ${960 - rach / 2} 530 Z`} fill="#2a1b13" opacity={0.92} /> : null}
          </>
        ) : null}
      </svg>
      {cheDo !== 'xem' ? (
        <TayTronCan x={x} y={y} s={0.55} xoay={cheDo === 'miet' ? -70 : -35} run={cheDo === 'miet'} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed={`bung-khung-${cheDo}`}>
          {cheDo === 'rach' ? <g transform="rotate(28) scale(0.85)"><DaoRocGiay /></g> : null}
          {cheDo === 'rut' && p > 0.42 ? <g transform="translate(0 -12) scale(0.72)"><CanhThiep mo={0} /></g> : null}
          {cheDo === 'nhet' ? <rect x={-30} y={-72} width={60} height={78} fill="#b3262b" stroke="#1b1414" strokeWidth={5} transform="rotate(-8)" /> : null}
        </TayTronCan>
      ) : null}
    </>
  );
};

// Hai tay tròn gấp tờ giấy đỏ rồi cất vào ngực áo.
const CatCanhThiep: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const p = interpolate(f, [dur * 0.25, dur * 0.9], [0, 1], {...clamp, easing: ease});
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={0} y={900} width={1920} height={180} fill="#3b271c" stroke="#1b1414" strokeWidth={9} />
        <g transform={`translate(${960 + p * 120} ${760 - p * 360}) scale(5)`} opacity={1 - Math.max(0, p - 0.85) * 6}><CanhThiep mo={0} /></g>
        <path d="M 1000 130 Q 1180 190 1260 380 L 1500 380 L 1500 0 L 1000 0 Z" fill="#2e3452" stroke="#1b1414" strokeWidth={12} opacity={0.9} />
      </svg>
      <TayTronCan x={940 + p * 140} y={850 - p * 380} s={0.52} xoay={-24} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="cat-canh-thiep" />
    </>
  );
};

const NgonUtKhung: React.FC = () => <BanTayCan x={800} y={840} s={0.95} xoay={18} dang="ut" ngonUtCong da="#c79a5a" mauTay="#9a7338" seed="ut-khung-c5" />;

// Canh thiếp: từng dòng chỉ hiện đúng lúc lời kể đọc tới; `dich` là số khung lệch so với đầu câu.
const CanhThiepChu: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const dong = [
    {neo: 'Nét bút tròn mềm', dich: 55, chu: 'Mạc Đồng', top: 200, co: 76, ky: false},
    {neo: 'Nữ', dich: 0, chu: 'Nữ', top: 320, co: 62, ky: false},
    {neo: 'Sinh giờ Tý', dich: 0, chu: 'Sinh giờ Tý, đêm mồng một tháng mười, năm Nhâm Ngọ', top: 425, co: 52, ky: false},
    {neo: 'Dưới cùng là hai chữ Mạc Hà', dich: 30, chu: 'Mạc Hà', top: 680, co: 70, ky: true},
  ];
  const td = hien(f, atCanh('Bóc lớp sáp ra') + 50, 24);
  return (
    <div style={{position: 'absolute', left: 330, top: 120, width: 1260, height: 880, rotate: '-1deg', background: 'linear-gradient(155deg, #b3262b, #8e1a14)', border: '10px solid #e3b43c', boxShadow: '0 26px 70px rgba(0,0,0,0.6)', fontFamily: chuTay, color: '#160d0c'}}>
      <div style={{position: 'absolute', inset: 28, border: '4px solid #e3b43c', opacity: 0.85}} />
      <div style={{position: 'absolute', left: 100, right: 100, top: 62, textAlign: 'center', fontSize: 70, fontWeight: 700, opacity: td, clipPath: `inset(-10% ${100 - td * 100}% -10% 0)`}}>Canh thiếp</div>
      {dong.map((d) => {
        const p = hien(f, atCanh(d.neo) + d.dich, 30);
        return <div key={d.chu} style={{position: 'absolute', left: 110, width: d.ky ? 1000 : 1060, top: d.top, fontSize: d.co, fontWeight: 600, lineHeight: 1.3, textAlign: d.ky ? 'right' : 'left', rotate: d.ky ? '-3deg' : '0deg', opacity: p > 0 ? 1 : 0, clipPath: `inset(-10% ${100 - p * 100}% -10% 0)`}}>{d.chu}</div>;
      })}
    </div>
  );
};

// Chữ bác Lương viết trên đất bụi: từng nét một, rồi sáng lên lúc Đồng đọc.
const ChuTrenDat: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const viet = atCanh('Bác nhìn khung tre') + 125;
  const doc = atCanh('Tôi đọc');
  const chu = 'Cha con tự đốt.';
  const x = 1200 + Math.sin(f / 18) * 22;
  const y = 360 + Math.sin(f / 23) * 14;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg, #6d5a45, #43362b)'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 90}, (_, k) => {
          const x0 = random(`dat-c5-x-${k}`) * 1920, y0 = random(`dat-c5-y-${k}`) * 1080;
          return <ellipse key={k} cx={x0} cy={y0} rx={3 + random(`dat-c5-r-${k}`) * 12} ry={2 + random(`dat-c5-q-${k}`) * 5} fill={k % 2 ? '#2c231b' : '#a38a67'} opacity={0.16 + random(`dat-c5-o-${k}`) * 0.2} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 300, top: 430, width: 1250, transform: 'perspective(900px) rotateX(43deg) rotate(-5deg)', fontFamily: chuTay, fontWeight: 700, fontSize: 148, color: '#d9c7a4', textShadow: '0 3px 0 rgba(20,14,10,0.55)', whiteSpace: 'pre'}}>
        {[...chu].map((c, k) => {
          const p = hien(f, viet + k * 6, 8);
          const sang = hien(f, doc, 12);
          return <span key={k} style={{opacity: p, color: sang > 0 ? `rgb(${217 + sang * 30}, ${199 + sang * 26}, ${164 + sang * 14})` : undefined}}>{c}</span>;
        })}
      </div>
      <TayTronCan x={x} y={y} s={0.4} xoay={28} run da="#d9a77f" mauTay="#8d8d94" seed="viet-dat-c5">
        <g transform="scale(0.62)"><CanhTreKho /></g>
      </TayTronCan>
    </AbsoluteFill>
  );
};


// ---------------------------------------------------------------- hồi ức nhỏ ở cảnh 15
const ChaDayBung: React.FC = () => {
  const {noi} = useNhip();
  return (
    <>
      <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={425} width={460} height={40} fill="#6b4a2e" opacity={0.6} />
      </svg>
      <DoCode ten="hinhNhanTre" x={345} y={432} cao={330} />
      <NguoiPhang x={110} y={432} s={0.5} vai="dv-dan-ong-gay" seed="cha-day-bung-c5" nhin={1} quay={0.5} nhinY={0.3} tayP={75} noi={[noi('Cha dạy')]} bieu={[[0, 'thuong']]} />
      <NguoiPhang x={215} y={436} s={0.34} vai="dv-be-gai" seed="dong-nho-day-bung" lat nhin={-1} quay={-0.5} nhinY={0.3} bieu={[[0, 'lo']]} />
    </>
  );
};

// ---------------------------------------------------------------- kho đêm: chậu, lửa, tro, đèn
const CHAU_X = 1000;
const CHAU_Y = 1040;
const MIENG_X = 1000;
const MIENG_Y = 935;
const TuiNau: React.FC<{mo?: boolean}> = ({mo = false}) => (
  <g stroke="#1b1414" strokeWidth={5} strokeLinejoin="round">
    <path d="M -30 8 Q -52 -94 0 -126 Q 52 -94 30 8" fill="none" stroke="#6b513b" strokeWidth={9} />
    <path d={mo ? 'M -48 -4 Q 0 -28 48 -4 L 40 82 Q 0 102 -40 82 Z' : 'M -42 -4 Q 0 10 42 -4 L 38 82 Q 0 98 -38 82 Z'} fill="#9a8261" />
    <path d="M -42 -4 Q 0 14 42 -4" fill="none" stroke="#d0b88d" />
    {mo ? <ellipse cx={0} cy={-5} rx={39} ry={12} fill="#3c2d23" /> : <path d="M -24 14 Q 0 26 24 14" fill="none" stroke="#6b513b" />}
  </g>
);
const TuiDat: React.FC = () => <g transform="translate(0 -82)"><TuiNau mo /></g>;
const DenSan: React.FC = () => (
  <g transform="translate(0 -124) scale(1.1)"><QuangDenDau r={250} seed="den-dat-c5" /><DenDau seed="den-dat-c5" /></g>
);
const DenHaXuong: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh('Tôi đặt đèn xuống');
  const x = interpolate(f, [a, a + 34], [790, 430], {...clamp, easing: ease});
  const y = interpolate(f, [a, a + 34], [720, Y - 136], {...clamp, easing: ease});
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><g transform={`translate(${x} ${y}) scale(1.1)`}><QuangDenDau r={250} seed="den-ha-c5" /><DenDau seed="den-ha-c5" /></g></svg>;
};

// Cửa sắt và ổ khóa trong cảnh cận; chìa xoay hai vòng.
const CuaSat: React.FC = () => {
  const f = useCurrentFrame();
  const goc = interpolate(f, [0, 44], [0, 720], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #20262c, #10151a)'}}>
      <svg width={1920} height={1080}>
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <g key={k}>
            <rect x={k * 330 - 20} y={-20} width={322} height={1120} fill={k % 2 ? '#293139' : '#242c33'} stroke="#111418" strokeWidth={8} />
            {[90, 350, 720, 980].map((y) => <circle key={y} cx={k * 330 + 35} cy={y} r={10} fill="#59616a" stroke="#111418" strokeWidth={5} />)}
          </g>
        ))}
        <rect x={-20} y={430} width={1960} height={64} fill="#343d45" stroke="#111418" strokeWidth={8} />
        <path d="M 870 610 L 870 480 Q 870 395 960 395 Q 1050 395 1050 480 L 1050 610" fill="none" stroke="#111418" strokeWidth={42} />
        <path d="M 870 610 L 870 480 Q 870 395 960 395 Q 1050 395 1050 480 L 1050 610" fill="none" stroke="#818990" strokeWidth={25} />
        <rect x={820} y={570} width={280} height={230} rx={28} fill="#8b713c" stroke="#1b1414" strokeWidth={9} />
        <circle cx={960} cy={670} r={20} fill="#1b1414" />
        <rect x={951} y={670} width={18} height={56} fill="#1b1414" />
        <g transform={`translate(960 690) rotate(${goc})`}>
          <rect x={-7} y={-8} width={14} height={116} fill="#b9b5ad" stroke="#1b1414" strokeWidth={5} />
          <circle cx={0} cy={133} r={31} fill="#b9b5ad" stroke="#1b1414" strokeWidth={6} />
          <circle cx={0} cy={133} r={12} fill="#20262c" stroke="#1b1414" strokeWidth={4} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const ChauSanh: React.FC = () => <DoCode ten="huSanh" x={CHAU_X} y={CHAU_Y} cao={210} bong={230} />;
const VAT_CHAU: VatCanh = {loai: 'node', node: <ChauSanh />};

// Lửa chậu giữa hai câu `tu` và `den`: màu cam rồi ngả xanh, kèm quầng sáng; `muc` là độ cháy.
const LuaChau: React.FC<{tu: string; den?: string; muc?: number; xanhSau?: number; seed: string}> = ({tu, den, muc = 1, xanhSau = 45, seed}) => {
  const f = useCurrentFrame();
  const {atCanh, dur} = useNhip();
  const a = atCanh(tu), b = den ? atCanh(den) : dur + 100;
  if (f < a || f > b + 40) return null;
  const m = interpolate(f, [a, a + 10, b, b + 40], [0, muc, muc, 0], clamp);
  const xanh = f > a + xanhSau;
  return (
    <>
      <Den x={MIENG_X} y={MIENG_Y} r={400} mau={xanh ? 'rgba(110,170,255,0.85)' : 'rgba(255,150,50,0.9)'} muc={0.5 * m} seed={`lua-den-${seed}`} />
      <Lua x={MIENG_X} y={MIENG_Y} rong={94 * Math.min(1, 0.5 + muc * 0.5)} mau={xanh ? 'xanh' : 'cam'} muc={m} seed={`lua-${seed}`} />
    </>
  );
};
const themLua = (tu: string, den: string | undefined, seed: string, muc = 1, xanhSau = 45): Them => ({loai: 'C', C: () => <LuaChau tu={tu} den={den} muc={muc} xanhSau={xanhSau} seed={seed} />, lop: 'may'});

// Cột khói bay thẳng tắp như bị một bàn tay vô hình kéo lên.
const KhoiThang: React.FC<{tu: string}> = ({tu}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh(tu);
  const o = interpolate(f, [a, a + 30], [0, 0.7], clamp);
  return <div style={{position: 'absolute', left: MIENG_X - 34, top: 90, width: 68, height: MIENG_Y - 90, background: 'linear-gradient(0deg, rgba(205,211,220,0.52), rgba(205,211,220,0))', filter: 'blur(13px)', opacity: o}} />;
};
const themKhoi = (tu: string): Them => ({loai: 'C', C: () => <KhoiThang tu={tu} />, lop: 'may'});

const GiayVangRoi: React.FC<{neo: string}> = ({neo}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh(neo);
  if (f < a || f > a + 44) return null;
  const x = interpolate(f, [a, a + 34], [930, MIENG_X], {...clamp, easing: ease});
  const y = interpolate(f, [a, a + 34], [760, MIENG_Y - 18], {...clamp, easing: ease});
  const r = interpolate(f, [a, a + 34], [-18, 205], {...clamp, easing: ease});
  const o = interpolate(f, [a + 31, a + 43], [1, 0], clamp);
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}><g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-28} y={-38} width={56} height={76} fill="#e6c34a" stroke="#1b1414" strokeWidth={5} /><rect x={-15} y={-20} width={30} height={26} fill="#f2ecd6" stroke="#1b1414" strokeWidth={3} /></g></svg>;
};

//  xoay lơ lửng trên miệng chậu, chưa ghép thành chữ.
const TroXoay: React.FC<{neo: string; run?: boolean; so?: number}> = ({neo, run = false, so = 22}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const t = f - atCanh(neo);
  if (t < 0) return null;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {Array.from({length: so}, (_, k) => {
        const r = (s: string) => random(`xoay-${neo}-${k}-${s}`);
        const vong = r('a') * Math.PI * 2 + t / (run ? 4.5 : 11) * (0.7 + r('v'));
        const rr = 38 + r('r') * 145;
        const jit = run ? Math.sin(f * 2.1 + k) * 8 : 0;
        const x = MIENG_X + Math.cos(vong) * rr + jit;
        const y = MIENG_Y - 145 + Math.sin(vong) * rr * 0.5 - (k % 5) * 34;
        return <rect key={k} x={x} y={y} width={5 + r('w') * 10} height={3 + r('h') * 7} rx={1.5} fill={k % 3 ? '#b8ad98' : '#71685d'} opacity={0.35 + r('o') * 0.55} transform={`rotate(${vong * 57.3 + k * 17} ${x} ${y})`} />;
      })}
    </svg>
  );
};

type DongTro = {neo: string; chu: string};
type TuyTro = {run?: boolean; nhanh?: boolean; co?: number; cach?: number; x?: number; y?: number};
// Chữ do những mảnh tro ghép lại. Hiện đúng câu, run khi cha viết vội.
const TroChu: React.FC<{dong: DongTro[]; seed: string} & TuyTro> = ({dong, seed, run = false, nhanh = false, co = 60, cach = 76, x = 960, y = 170}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <defs>{dong.map((d, k) => <clipPath key={k} id={`${seed}-cat-${k}`}><rect x={x - 760} y={y + k * cach - co} width={1520 * interpolate(f, [atCanh(d.neo), atCanh(d.neo) + (nhanh ? 10 : 25)], [0, 1], {...clamp, easing: ease})} height={co * 1.45} /></clipPath>)}</defs>
      {dong.map((d, k) => {
        const a = atCanh(d.neo);
        const p = interpolate(f, [a, a + (nhanh ? 10 : 25)], [0, 1], {...clamp, easing: ease});
        if (p <= 0) return null;
        const jx = run ? Math.sin(f * 1.8 + k * 2.3) * 3.5 : 0;
        const jy = run ? Math.cos(f * 1.35 + k) * 2.2 : 0;
        return (
          <g key={k} clipPath={`url(#${seed}-cat-${k})`} opacity={p}>
            <text textAnchor="middle" x={x + jx} y={y + k * cach + jy} fontFamily={chuTay} fontSize={co} fontWeight={600} fill="#d8cfba" stroke="#4b423a" strokeWidth={1.7} paintOrder="stroke" style={{filter: 'drop-shadow(0 0 8px rgba(210,195,165,0.28))'}}>{d.chu}</text>
          </g>
        );
      })}
      {dong.flatMap((d, k) => Array.from({length: 5}, (_, j) => {
        const a = atCanh(d.neo);
        const q = interpolate(f, [a, a + (nhanh ? 10 : 25)], [0, 1], {...clamp, easing: ease});
        if (q <= 0 || q >= 1) return null;
        const r = (s: string) => random(`${seed}-${k}-${j}-${s}`);
        const tx = x - 380 + r('x') * 760;
        const ty = y + k * cach - co * 0.45;
        const px = interpolate(q, [0, 1], [MIENG_X + (r('sx') - 0.5) * 160, tx]);
        const py = interpolate(q, [0, 1], [MIENG_Y - 20 - r('sy') * 100, ty]);
        return <rect key={`${k}-${j}`} x={px} y={py} width={5 + r('w') * 9} height={4 + r('h') * 7} fill="#b9ae9a" opacity={Math.sin(Math.PI * q) * 0.85} transform={`rotate(${q * 240 + r('r') * 90} ${px} ${py})`} />;
      }))}
    </svg>
  );
};
const themTro = (dong: DongTro[], seed: string, tuy: TuyTro = {}): Them => ({loai: 'C', C: () => <TroChu dong={dong} seed={seed} {...tuy} />, lop: 'man'});

const TRO1: DongTro[] = [{neo: 'Mạc Đồng', chu: 'Mạc Đồng.'}, {neo: 'Con gái ngoan', chu: 'Con gái ngoan.'}];
const TRO2: DongTro[] = [
  {neo: 'Cô Hà ký tờ giấy ấy', chu: 'Cô Hà ký tờ giấy ấy.'}, {neo: 'Cha biết', chu: 'Cha biết.'},
  {neo: 'Cha không giận', chu: 'Cha không giận.'}, {neo: 'Nó yếu, nó sợ', chu: 'Nó yếu, nó sợ.'},
];
const TRO3: DongTro[] = [
  {neo: 'Kiều Hạnh là đứa bác Lương', chu: 'Kiều Hạnh là đứa bác Lương thương như con.'},
  {neo: 'Cha làm cái kiệu này', chu: 'Cha làm cái kiệu này cho lễ của nó.'},
  {neo: 'Cha không biết lễ ấy', chu: 'Cha không biết lễ ấy lấy mạng người.'},
];
const TRO4: DongTro[] = [
  {neo: 'Xung hỷ lấy ngày sinh', chu: 'Xung hỷ lấy ngày sinh cô dâu làm thuốc cho cậu cả.'},
  {neo: 'Người ký tên mất ngày sinh', chu: 'Người ký tên mất ngày sinh, tuổi thọ đi theo.'},
];
const TRO5: DongTro[] = [{neo: 'Lễ hỏng, họ lục sổ cả huyện', chu: 'Lễ hỏng, họ lục sổ cả huyện, ra tên con.'}];
const TRO6: DongTro[] = [{neo: 'Đêm hai mươi chín, cha đưa con đi', chu: 'Đêm hai mươi chín, cha đưa con đi.'}];
const TRO7: DongTro[] = [
  {neo: 'Cha hiểu, tro viết', chu: 'Cha hiểu.'}, {neo: 'Cả trấn này là của họ', chu: 'Cả trấn này là của họ.'}, {neo: 'Không đường nào chạy được', chu: 'Không đường nào chạy được.'},
];
const TRO8: DongTro[] = [{neo: 'Họ cho cha một lối', chu: 'Họ cho cha một lối.'}, {neo: 'Cha nhận', chu: 'Cha nhận.'}];
const TRO_NHO: TuyTro = {run: true, co: 48, cach: 58, y: 120};

// Cận tay tròn thắp cây nhang đang cắm ở khe gạch.
const TayThapNhang: React.FC = () => (
  <>
    <TayTronCan x={760} y={830} s={0.4} xoay={-65} da="#f5d5b8" mauTay="#2e3452" seed="thap-nhang" />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M 790 812 L 1027 858" stroke="#6f4a2d" strokeWidth={9} strokeLinecap="round" />
      <path d="M 790 812 L 1027 858" stroke="#c9a46a" strokeWidth={4} strokeLinecap="round" />
      <circle cx={1028} cy={858} r={12} fill="#ff9c32" /><circle cx={1028} cy={858} r={5} fill="#fff1a8" />
    </svg>
  </>
);
const TayBitMieng: React.FC = () => {
  const f = useCurrentFrame();
  const len = interpolate(f, [0, 8], [140, 0], {...clamp, easing: ease});
  return <TayTronCan x={985 + len * 0.6} y={640 + len} s={0.34} xoay={-38} run tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="bit-mieng-c5" />;
};
const ThemBitMieng: Them = {loai: 'C', C: TayBitMieng, lop: 'man'};

// Cận thân kiệu: một tấm ván mộc còn trống đóng vào thân kiệu, bàn tay cầm bút son viết từng nét tên Hạnh lên đó.
const TenTrenKieu: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const p = hien(f, atCanh('Nhưng thầy Thạch đã điểm tên') + 25, 60);
  const dauX = 700 + p * 500;
  const dauY = 720 + Math.sin(p * 18) * 12;
  const S = 0.55, G = -28;
  const rad = G * Math.PI / 180;
  const day = 370 * S;
  const tx = day * Math.sin(rad), ty = -day * Math.cos(rad);
  return (
    <>
      <DoCode ten="kieuHoa" x={960} y={1100} cao={1100} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="rotate(-2 960 720)">
          <rect x={620} y={610} width={700} height={220} rx={10} fill="#d8bf8a" stroke="#1b1414" strokeWidth={10} />
          <path d="M 640 650 H 1300 M 640 790 H 1300" stroke="#b69a61" strokeWidth={5} opacity={0.7} />
          {[660, 1280].map((x) => <circle key={x} cx={x} cy={720} r={9} fill="#5b3a22" stroke="#1b1414" strokeWidth={4} />)}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 660, top: 612, width: 640, height: 216, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: chuTay, fontWeight: 700, fontSize: 150, color: '#c1272d', rotate: '-2deg', clipPath: `inset(-10% ${100 - Math.min(1, (dauX - 660) / 640) * 100}% -10% 0)`, textShadow: '0 0 6px rgba(193,39,45,0.35)', whiteSpace: 'nowrap'}}>Kiều Hạnh</div>
      <BanTayCan x={dauX - tx} y={dauY - ty} s={S} xoay={G} dang="cam" da="#d9a77f" mauTay="#625f67" seed="tay-but-son">
        <path d="M 0 -40 L 0 -330" stroke="#1b1414" strokeWidth={22} strokeLinecap="round" />
        <path d="M 0 -40 L 0 -330" stroke="#8a5a34" strokeWidth={12} strokeLinecap="round" />
        <path d="M -9 -330 Q 0 -400 9 -330 Z" fill="#c1272d" stroke="#1b1414" strokeWidth={4} />
      </BanTayCan>
    </>
  );
};

// Hồi ức Kiều Hạnh nghe lén, bị nhốt; cha và đêm bến đò.
const HanhNgheLen: React.FC = () => (
  <>
    <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={185} y={60} width={275} height={380} fill="#7a5a3a" opacity={0.55} />
      <rect x={160} y={55} width={26} height={390} fill="#4a3222" stroke="#1b1414" strokeWidth={5} />
      <path d="M 186 70 L 220 90 L 220 440 L 186 440 Z" fill="#e6c987" opacity={0.85} />
      <rect x={0} y={430} width={460} height={30} fill="#3b271c" opacity={0.7} />
    </svg>
    <NguoiPhang x={110} y={440} s={0.5} vai="dv-co-gai-lang" seed="hanh-nghe-len" quay={0.6} nhin={1} nhinY={-0.1} bieu={[[0, 'lo']]} tayP={85} />
    <NguoiPhang x={255} y={440} s={0.46} vai={VAI_THAY} seed="thay-noi-voi-tan" lat quay={-0.4} nhin={-1} bieu={[[0, 'thuong']]} />
    <NguoiPhang x={345} y={440} s={0.46} vai={VAI_TAN} seed="tan-nghe-thay" lat quay={-0.4} nhin={-1} bieu={[[0, 'thuong']]} />
  </>
);
const HanhBiNhot: React.FC = () => (
  <>
    <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={30} y={30} width={400} height={400} fill="#4a3a2d" stroke="#1b1414" strokeWidth={6} />
      <rect x={30} y={360} width={400} height={70} fill="#2f2219" />
      <rect x={255} y={85} width={110} height={85} fill="#1d2630" stroke="#1b1414" strokeWidth={5} />
      {[280, 310, 340].map((x) => <rect key={x} x={x - 4} y={85} width={8} height={85} fill="#2a2018" />)}
      <path d="M 260 170 L 230 430 L 380 430 L 362 170 Z" fill="#d9e2f0" opacity={0.12} />
      <rect x={45} y={150} width={110} height={225} fill="#5b3a22" stroke="#1b1414" strokeWidth={6} />
      {[70, 100, 130].map((x) => <rect key={x} x={x - 4} y={165} width={8} height={195} fill="#2a2018" />)}
      <circle cx={143} cy={265} r={7} fill="#c9a24a" stroke="#1b1414" strokeWidth={3} />
    </svg>
    <NguoiPhang x={260} y={425} s={0.6} vai="dv-co-gai-lang" tu="xom" seed="hanh-bi-nhot" quay={-0.5} nhin={-1} nhinY={0.2} bieu={[[0, 'buon']]} tayT={60} tayP={60} />
  </>
);
const ChaConBenDo: React.FC<{den?: boolean; xoa?: boolean}> = ({den = false, xoa = false}) => {
  const f = useCurrentFrame();
  const bay = Math.sin(f / 12) * 6;
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,40,70,0.25), rgba(15,30,55,0.5))'}} />
      <NguoiPhang x={820} y={Y} s={1.2} vai="dv-dan-ong-gay" seed="cha-ben-do-c5" quay={0.4} nhin={1} bieu={[[0, 'buon']]} tayP={xoa ? 60 : 30} />
      <NguoiPhang x={1030} y={Y + bay * 0.2} s={0.78} vai="dv-be-gai" seed="be-ben-do-c5" quay={-0.4} nhin={-1} bieu={[[0, 'buon']]} />
      {den ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'screen'}}><path d="M 1800 300 L 1010 560 L 1010 760 Z" fill="rgba(235,240,255,0.5)" /></svg>
          <NguoiPhang x={1650} y={Y} s={1.2} vai="dv-quan-gia" lat seed="qg-den-pin-c5" quay={-0.5} nhin={-1} bieu={[[0, 'thuong']]} tayP={60} />
        </>
      ) : null}
    </>
  );
};
const HangNguoiBen: React.FC<{chan?: boolean}> = ({chan = false}) => (
  <>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,40,70,0.25), rgba(15,30,55,0.5))'}} />
    <NguoiPhang x={430} y={Y} s={1.0} vai="dv-dan-ong-gay" seed="cha-hang-nguoi" quay={0.4} nhin={1} bieu={[[0, 'buon']]} />
    <NguoiPhang x={600} y={Y} s={0.66} vai="dv-be-gai" seed="be-hang-nguoi" quay={0.3} nhin={0.5} bieu={[[0, 'buon']]} />
    <NguoiPhang x={chan ? 1000 : 1250} y={Y} s={1.1} vai="dv-can-bo-xa" lat seed="truong-tran-c5" quay={-0.5} nhin={-1} bieu={[[0, 'thuong']]} />
    <NguoiPhang x={chan ? 1220 : 1500} y={Y} s={1.1} vai="dv-cong-an" lat seed="ca-1-c5" quay={-0.5} nhin={-1} bieu={[[0, 'dutKhoat']]} />
    <NguoiPhang x={chan ? 1440 : 1740} y={Y} s={1.1} vai="dv-cong-an" lat seed="ca-2-c5" quay={-0.5} nhin={-1} bieu={[[0, 'dutKhoat']]} />
    <NguoiPhang x={chan ? 1660 : 1880} y={Y} s={1.1} vai="dv-quan-gia" lat seed="qg-hang-nguoi" quay={-0.5} nhin={-1} bieu={[[0, 'thuong']]} tayP={25} />
  </>
);
const ChaDanhThuc: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><rect x={1000} y={900} width={700} height={70} fill="#6a5a3e" stroke="#1b1414" strokeWidth={8} /></svg>
    <NguoiPhang x={1350} y={940} s={1.0} vai="dv-be-gai" tu="nam" seed="be-ngu-c5" bieu={[[0, 'nham']]} />
    <NguoiPhang x={760} y={Y} s={1.2} vai="dv-dan-ong-gay" tu="xom" seed="cha-danh-thuc" quay={0.5} nhin={1} nhinY={0.4} bieu={[[0, 'buon']]} tayP={65} />
  </>
);

// Tia đèn pin quét qua khe cửa sắt: một luồng sáng lạnh trượt ngang trong kho tối.
const TiaDenPin: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const t = f / dur;
  const x = interpolate(t, [0, 1], [200, 1700]);
  return (
    <>
      <AbsoluteFill style={{background: 'rgba(5,8,14,0.55)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'screen'}}>
        <path d={`M 40 380 L ${x - 160} 1080 L ${x + 160} 1080 Z`} fill="rgba(225,235,255,0.42)" />
        <rect x={0} y={330} width={1920} height={40} fill="#0c1014" opacity={0.0} />
      </svg>
    </>
  );
};
const ThemTiaDenPin: Them = {loai: 'C', C: TiaDenPin, lop: 'man'};
const TuiGiayVang: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={880} width={1920} height={200} fill="#2a2018" stroke="#1b1414" strokeWidth={9} />
    <g transform="translate(900 880) scale(3.2)"><TuiNau mo /></g>
    <g transform="translate(1180 860) rotate(-14)"><rect x={-56} y={-76} width={112} height={152} fill="#e6c34a" stroke="#1b1414" strokeWidth={6} /><rect x={-30} y={-40} width={60} height={52} fill="#f2ecd6" stroke="#1b1414" strokeWidth={4} /></g>
  </svg>
);
const ChauNguoi: React.FC = () => (
  <>
    <ChauSanh />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 22}, (_, k) => <rect key={k} x={760 + random(`rai-x-${k}`) * 460} y={990 + random(`rai-y-${k}`) * 40} width={8 + random(`rai-w-${k}`) * 12} height={4 + random(`rai-h-${k}`) * 6} fill={k % 3 ? '#b8ad98' : '#71685d'} opacity={0.8} transform={`rotate(${random(`rai-r-${k}`) * 180} 960 1000)`} />)}
    </svg>
  </>
);

// ======================================================================== cảnh 15: bộ khung cô dâu, lấy canh thiếp
const DAN15: DanCanh = {
  ...TIEM_CHIEU, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 480, lat: true, h: 1},
    qg: {vai: 'dv-quan-gia', x: 2050, h: -1, an: true, phu: true},
  },
  vat: {
    mai: {C: MaiTon, x: 330, y: Y},
    ban: {C: BanLamViec, x: 250, y: Y},
    khung: {do: 'hinhNhanTre', x: 2150, y: Y, cao: 640, bong: 310, an: true},
  },
};

// @@canh 15
export const NHIP15: Nhip[] = [
  diQua({neo: 'Chiều hôm ấy, tôi sang tiệm cũ', ten: 'Đồng sang tiệm cũ lúc chiều', tam: [450, 700], tam1: [700, 700], phong: [1.0, 1.06],
    doi: {dong: {x: 100}}, nguoi: {dong: {di: {x: 480, tu: 0.1, den: 3.3}, nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Sân sau vẫn còn nền gạch khô', ten: 'sân sau, mái tôn bác Lương dựng tạm', tam: [DONG, 'ban'], phong: [1.0, 1.08],
    nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [BuiNang]}),
  diQua({neo: 'Quản gia cho xe chở', ten: 'khung cô dâu được chở tới', tam: [900, 650], tam1: [1000, 650], phong: [1.0, 1.06],
    nguoi: {qg: {di: {x: 1700, tu: 0.2, den: 2.4, vao: true}, nhin: -1}, khung: {di: {x: 1090, tu: 0.2, den: 2.5, vao: true}}, dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  dungNoi({neo: 'Ông chủ muốn tiết kiệm thời gian', ten: 'quản gia nói lời ông chủ', tam: [DONG, QG, KHUNG], phong: [1.12, 1.2],
    nguoi: {qg: {noi: ['Ông chủ muốn tiết kiệm thời gian'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  dungNoi({neo: 'Đó là bộ khung tre đan khéo', ten: 'máy lia dọc bộ khung tre', an: [DONG, QG], tam: [1180, 650], tam1: [1180, 390], phong: [1.18, 1.34],
    doi: {qg: {an: true}}, them: [BuiNang]}),
  canVat({neo: 'Đó là bộ khung tre đan khéo', lech: 3.2, ten: 'quả bóng tre rỗng, chưa vẽ mặt', nen: NEN_TIEM, phong: [1.0, 1.07],
    vat: [{loai: 'node', node: <CanKhungDau />}], them: [BuiNang]}),
  canVat({neo: 'Ngón út bên tay trái của nó', ten: 'ngón út bẻ cong sẵn', nen: NEN_TIEM, phong: [1.0, 1.07],
    vat: [{loai: 'node', node: <NgonUtKhung />}], them: [BuiNang, {loai: 'mach', nhip: 40}]}),
  dungNoi({neo: 'Theo luật nhà nghề', ten: 'Đồng cúi kiểm bụng khung', tam: [DONG, KHUNG], phong: [1.12, 1.22],
    doi: {dong: {tu: 'xom', x: 850}}, nguoi: {dong: {nhin: 1, nhinY: 0.75, tayP: 65, bieu: 'dutKhoat'}}, them: [BuiNang]}),
  hoiUc({kieu: 'bong', neo: 'Cha dạy', ten: 'cha dạy người giấy phải rỗng', quanh: DONG, tam: [DONG, KHUNG], phong: [1.12, 1.18], dx: 250, dy: -300, r: 205,
    noi: <ChaDayBung />, nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [BuiNang]}),
  canVat({neo: 'Cha dạy', lech: 2.6, ten: 'bụng rỗng, thứ trong bụng theo nó xuống dưới', nen: NEN_TIEM, tam: [900, 520], tam1: [1020, 570], phong: [1.02, 1.12],
    vat: [{loai: 'node', node: <BungKhungCan cheDo="xem" />}], them: [BuiNang, {loai: 'mach', nhip: 40}]}),
  dungNoi({neo: 'Và người giấy thế mạng', ten: 'người giấy phải giống người thật', tam: [DONG, KHUNG], phong: [1.1, 1.2],
    nguoi: {dong: {nhin: 1, bieu: 'lo', nhinY: 0.5}}, them: [BuiNang]}),
  canMat({neo: 'Thiếu một dấu', ten: 'thiếu một dấu hồn không nhận', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1, nhinY: 0.65}}, them: [BuiNang]}),
  canVat({neo: 'Tôi rạch lớp giấy lót', ten: 'dao rạch lớp giấy lót ở bụng khung', nen: NEN_TIEM, phong: [1.0, 1.06],
    doi: {dong: {cam: {P: <DaoRocGiay />}}}, vat: [{loai: 'node', node: <BungKhungCan cheDo="rach" />}], them: [BuiNang]}),
  canVat({neo: 'Tôi rạch lớp giấy lót', lech: 1.6, ten: 'thò tay vào bụng mò', nen: NEN_TIEM, phong: [1.05, 1.12],
    vat: [{loai: 'node', node: <BungKhungCan cheDo="mo" />}], them: [BuiNang]}),
  canVat({neo: 'Tôi rạch lớp giấy lót', lech: 3.1, ten: 'sờ thấy góc giấy bị tróc', nen: NEN_TIEM, phong: [1.08, 1.14], cang: true,
    vat: [{loai: 'node', node: <BungKhungCan cheDo="miet" />}], them: [BuiNang, {loai: 'mach', nhip: 38}]}),
  canVat({neo: 'Tôi rút ra một tờ giấy đỏ', ten: 'rút tờ giấy đỏ ra ngoài', nen: NEN_TIEM, phong: [1.02, 1.1],
    doi: {dong: {cam: {P: 'canhThiepDong'}}}, vat: [{loai: 'node', node: <BungKhungCan cheDo="rut" />}], them: [BuiNang]}),
  canVat({neo: 'Tôi rút ra một tờ giấy đỏ', lech: 2.3, ten: 'giấy đỏ gấp bốn dán sáp, dấu Tần Thị', nen: NEN_TIEM, phong: [1.0, 1.07],
    vat: [{loai: 'node', node: <GiayDoGap dau />}], them: [BuiNang]}),
  canVat({neo: 'Bóc lớp sáp ra', ten: 'bóc sáp mở tờ canh thiếp', nen: NEN_TIEM, phong: [1.04, 1.12],
    doi: {dong: {cam: {P: 'canhThiepMo'}}}, vat: [{loai: 'node', node: <GiayDoGap dau moDan />}], them: [BuiNang]}),
  canVat({neo: 'Bóc lớp sáp ra', lech: 2.0, ten: 'canh thiếp ghi tên tuổi giờ sinh cô dâu', nen: NEN_TIEM,
    vat: [{loai: 'node', node: <CanhThiepChu />}], them: [BuiNang]}),
  canVat({neo: 'Nhà trai cầm được nó', ten: 'nhà trai cầm được thì coi như hỏi được vợ', nen: NEN_TIEM,
    vat: [{loai: 'node', node: <CanhThiepChu />}], them: [BuiNang]}),
  canVat({neo: 'Nét bút tròn mềm', ten: 'tên Mạc Đồng và chữ Nữ', nen: NEN_TIEM, cang: true,
    vat: [{loai: 'node', node: <CanhThiepChu />}], them: [{loai: 'mach', nhip: 38}]}),
  canVat({neo: 'Sinh giờ Tý', ten: 'giờ sinh đêm mồng một tháng mười', nen: NEN_TIEM, cang: true,
    vat: [{loai: 'node', node: <CanhThiepChu />}], them: [BuiNang]}),
  canVat({neo: 'Dưới cùng là hai chữ Mạc Hà', ten: 'dưới cùng hai chữ Mạc Hà', nen: NEN_TIEM, cang: true,
    vat: [{loai: 'node', node: <CanhThiepChu />}], them: [{loai: 'mach', nhip: 30}]}),
  canMat({neo: 'Họ biết luật kiểm bụng', ten: 'họ muốn tôi tìm thấy nó', ai: DONG, phong: [2.0, 2.2], cang: true,
    nguoi: {dong: {bieu: 'lo', run: true, moHoi: true, nhin: 1, nhinY: 0.6}}, them: [{loai: 'mach', nhip: 32}]}),
  canVat({neo: 'Tôi gấp tờ giấy lại', ten: 'gấp tờ giấy cất vào ngực áo', nen: NEN_TIEM, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <CatCanhThiep />}]}),
  canVat({neo: 'Tôi gấp tờ giấy lại', lech: 3.0, ten: 'nhét tờ giấy đỏ trống vào chỗ cũ', nen: NEN_TIEM, phong: [1.02, 1.1],
    doi: {dong: {cam: {P: null}}}, vat: [{loai: 'node', node: <BungKhungCan cheDo="nhet" />}], them: [BuiNang]}),
  canVat({neo: 'Tôi nhìn ngón út bẻ cong sẵn', ten: 'nhìn ngón út bẻ cong rất lâu', nen: NEN_TIEM, phong: [1.0, 1.07],
    vat: [{loai: 'node', node: <NgonUtKhung />}], them: [BuiNang, {loai: 'mach', nhip: 42}]}),
];
export const Canh15: React.FC = () => <CanhNhip dan={DAN15} nhip={NHIP15} mo={[false, false]} />;

// ======================================================================== cảnh 16: bác Lương viết trên đất, trao chìa canh ba
const DAN16: DanCanh = {
  ...TIEM_DEM, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 850, lat: true, h: 1, tu: 'xom'},
    luong: {vai: 'dv-ong-cu', x: 1900, h: -1, an: true},
  },
  vat: {khung: {do: 'hinhNhanTre', x: 1180, y: Y, cao: 640, bong: 310}},
};

// @@canh 16
export const NHIP16: Nhip[] = [
  dungNoi({neo: 'Bác Lương đến lúc trời tối', ten: 'bác Lương đến lúc trời tối', tam: [DONG, LUONG], phong: [1.0, 1.06],
    nguoi: {luong: {di: {x: 1550, tu: 0.1, den: 1.2, vao: true}, nhin: -1, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Bác đứng sau lưng tôi', ten: 'bác đứng sau lưng mắt đỏ thở dốc', tam: [DONG, LUONG], phong: [1.1, 1.18],
    nguoi: {luong: {bieu: 'buon', run: [[0, 3]], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}}),
  dungNoi({neo: 'Bác nhìn khung tre', ten: 'bác nhìn khung tre rồi nhìn tôi', tam: [DONG, LUONG], phong: [1.05, 1.12],
    nguoi: {luong: {nhin: -1, liec: [[0, -1], [1.0, 1], [2.0, 1]], bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Bác nhìn khung tre', lech: 2.2, ten: 'bác ngồi xổm nhặt cành tre khô', tam: [DONG, LUONG], phong: [1.08, 1.16],
    doi: {luong: {tu: 'xom', x: 1500, y: Y, cam: {P: <CanhTreKho />}}},
    nguoi: {luong: {tayP: [[0, 8], [1.0, 55]], nhinY: 0.9, cui: 0.5, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
  canVat({neo: 'Bác nhìn khung tre', lech: 4.0, ten: 'viết lên lớp đất bụi từng nét một', nen: NEN_TIEM, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <ChuTrenDat />}]}),
  canVat({neo: 'Nét chữ run run', ten: 'nét chữ run của người quên cách cầm bút', nen: NEN_TIEM, phong: [1.02, 1.1],
    vat: [{loai: 'node', node: <ChuTrenDat />}]}),
  canMat({neo: 'Tôi đọc', ten: 'Đồng đọc từng chữ', ai: DONG, phong: [2.0, 2.16], cang: true,
    nguoi: {dong: {bieu: 'lo', nhin: 1, nhinY: 0.5}}, them: [{loai: 'mach', nhip: 34}]}),
  canVat({neo: 'Cha con tự đốt', ten: 'Cha con tự đốt', nen: NEN_TIEM, phong: [1.04, 1.12], cang: true,
    vat: [{loai: 'node', node: <ChuTrenDat />}], them: [{loai: 'mach', nhip: 34}]}),
  dungNoi({neo: 'Bác Lương không giải thích thêm', ten: 'bác không giải thích thêm', tam: [DONG, LUONG], phong: [1.08, 1.16],
    nguoi: {luong: {nhinY: 0.85, bieu: 'buon'}, dong: {nhin: 1, bieu: 'lo'}}}),
  canVat({neo: 'Bác đứng dậy, móc từ vạt áo', ten: 'bác đặt chìa đồng vào tay Đồng', nen: NEN_TIEM, phong: [1.0, 1.08],
    doi: {luong: {tu: 'dung', y: Y, cam: {P: <ChiaDong />}}}, vat: [{loai: 'node', node: <TraoChiaCan />}]}),
  canVat({neo: 'Bác đứng dậy, móc từ vạt áo', lech: 3.6, ten: 'chìa trong tay và ba ngón chỉ canh ba', nen: NEN_TIEM, phong: [1.0, 1.08],
    doi: {dong: {cam: {P: <ChiaDong />}}, luong: {cam: {P: <g />}}}, vat: [{loai: 'node', node: <ChiaVaBaNgon />}]}),
  canMat({neo: 'Tôi hiểu: canh ba', ten: 'Đồng hiểu canh ba', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1, nhinY: 0.55}}}),
  dungNoi({neo: 'Bác canh kho giùm', ten: 'bác canh kho để ở gần thứ trong kho', tam: [DONG, LUONG], phong: [1.08, 1.2],
    nguoi: {luong: {nhin: -1, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
  canMat({neo: 'Bác canh kho giùm', lech: 2.9, ten: 'vì muốn ở gần thứ nằm trong kho', ai: LUONG, phong: [1.95, 2.08], chuyen: {ra: 'den', dai: 0.85},
    nguoi: {luong: {bieu: 'buon', nhin: -1, nhinY: 0.2}}}),
];
export const Canh16: React.FC = () => <CanhNhip dan={DAN16} nhip={NHIP16} mo={[false, false]} />;

const THEM_L1 = (seed: string) => themLua('Tôi châm lửa, thả tờ giấy vàng', undefined, seed);
const ChaDay: React.FC = () => (
  <>
    <NguoiPhang x={140} y={460} s={0.55} vai="dv-dan-ong-gay" seed="cha-day-c5" quay={0.6} nhin={1} bieu={[[0, 'thuong']]} tayP={60} />
    <NguoiPhang x={305} y={460} s={0.42} vai="dv-be-gai" seed="be-day-c5" quay={-0.5} nhin={-1} bieu={[[0, 'thuong']]} />
    <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}><ellipse cx={235} cy={385} rx={38} ry={14} fill="#8a5a34" stroke="#1b1414" strokeWidth={6} /><path d="M 197 385 Q 203 427 235 430 Q 267 427 273 385" fill="#8a5a34" stroke="#1b1414" strokeWidth={6} /></svg>
  </>
);
const TanDenTiem: React.FC = () => (
  <>
    <NguoiPhang x={560} y={Y} s={1.2} vai="dv-dan-ong-gay" seed="cha-tan-den-tiem" quay={0.5} nhin={1} bieu={[[0, 'dutKhoat']]} />
    <NguoiPhang x={1350} y={Y} s={1.2} vai={VAI_TAN} lat seed="tan-den-tiem" quay={-0.5} nhin={-1} bieu={[[0, 'thuong']]} tayP={55} cam={{P: <CanhThiep mo={0} />}} />
  </>
);

// ======================================================================== cảnh 17: vào kho, đốt ba tờ giấy vàng, chữ tro
const DAN17: DanCanh = {
  ...KHO, y: Y, s: 1.2,
  nguoi: {
    luong: {vai: 'dv-ong-cu', x: 160, h: 1, bieu: 'buon', cam: {P: <ChumChiaKhoa lac={4} />}},
    dong: {vai: 'dv-co-gai-tre', x: 500, lat: true, h: 1, cam: {T: <TuiNau />, P: <DenDau seed="den-tay-c17" />}},
  },
  vat: {
    kieu: {do: 'kieuHoa', x: 1270, y: Y, cao: 640, bong: 820},
    chau: {do: 'huSanh', x: CHAU_X, y: CHAU_Y, cao: 210, bong: 230, an: true},
    denDat: {C: DenSan, x: 430, y: Y, an: true},
    tui: {C: TuiDat, x: 600, y: Y, an: true},
  },
};

// @@canh 17
export const NHIP17: Nhip[] = [
  diQua({neo: 'Đêm đó, đúng canh ba', ten: 'hai người lẻn vào kho', tam: [760, 660], tam1: [860, 660], phong: [1.0, 1.06],
    nguoi: {luong: {di: {x: 260, tu: 0.1, den: 1.9}, nhin: 1}, dong: {di: {x: 650, tu: 0.2, den: 1.95}, nhin: 1, tayP: 82}}, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Bác Lương mở khóa kho', ten: 'chìa xoay trong ổ khóa', nen: NEN_KHO, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <CuaSat />}], them: [{loai: 'chu', chu: 'cạch... cạch...', tu: 0.2, den: 2.0, x: 1370, y: 300, co: 58, mau: '#d7cdb8'}]}),
  dungNoi({neo: 'Bác Lương mở khóa kho', lech: 2.4, ten: 'bác đứng ngoài canh, bóng gù dưới trăng', tam: [DONG, LUONG], phong: [1.12, 1.2],
    nguoi: {luong: {bieu: 'buon', nhin: 1, tayP: 18}, dong: {nhin: -1, bieu: 'buon', tayP: 82}}, them: [DEN_TREN, KIEU_DO]}),
  diQua({neo: 'Tôi bước vào một mình', ten: 'Đồng cầm đèn bước vào', tam: [DONG], phong: [1.04, 1.1], doi: {luong: {an: true}},
    nguoi: {dong: {di: {x: 760, tu: 0.15, den: 2.5}, nhin: 1, tayP: 88}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  canMat({neo: 'Mùi khét, mùi thuốc lào', ten: 'mùi trong kho', ai: DONG, phong: [1.9, 2.05],
    nguoi: {dong: {bieu: 'ngui', ngui: [[0, 1.8]], nhin: 1}},
    them: [DEN_TREN, {loai: 'mui', tu: 0.1, x0: 1240, y0: 740, x1: 850, y1: 690, mau: 'rgba(205,180,130,0.55)', day: 5, so: 3, bien: 16, mo: 0.6, giua: 25}]}),
  dungNoi({neo: 'Chiếc kiệu cháy dở đứng', ten: 'kiệu đứng giữa kho như đứng giữa một cuộc đợi', tam: [DONG, KIEU], tam1: [1180, 610], phong: [1.04, 1.16],
    nguoi: {dong: {nhin: 1, bieu: 'buon', tayP: 88}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Tôi đặt đèn xuống, mở túi', ten: 'đặt đèn xuống và mở túi vải', tam: [DONG], phong: [1.15, 1.24],
    doi: {dong: {tu: 'xom', x: 700, cam: {T: <TuiNau mo />, P: <g />}}},
    nguoi: {dong: {nhin: 1, nhinY: 0.8, tayT: 45, tayP: 55, bieu: 'buon'}}, giua: <DenHaXuong />, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Tôi đặt đèn xuống, mở túi', lech: 2.1, ten: 'xấp giấy vàng, chậu sành, cây nhang', nen: NEN_KHO, phong: [1.35, 1.45], tam: [960, 760],
    doi: {chau: {an: false}, denDat: {an: false}, tui: {an: false}, dong: {cam: {T: <g />}}},
    vat: [VAT_CHAU, {loai: 'node', node: <TuiGiayVang />}], them: [DEN_TREN]}),
  canVat({neo: 'Tôi thắp nhang, cắm vào khe gạch', ten: 'thắp nhang cắm trước kiệu', nen: NEN_KHO, phong: [1.25, 1.35], tam: [930, 760],
    doi: {dong: {tu: 'xom', x: 850}}, vat: [VAT_CHAU, {loai: 'node', node: <TayThapNhang />}],
    them: [{loai: 'den', x: 1028, y: 858, r: 220, mau: 'rgba(255,170,70,0.9)', muc: 0.48, seed: 'nhang-c5'}]}),
  hoiUc({kieu: 'bong', neo: 'Việc tôi sắp làm', ten: 'cha dạy nói chuyện với người đã khuất', quanh: DONG, dx: 280, dy: -310, r: 220, tuBong: 0.3,
    noi: <ChaDay />, tam: [DONG, KIEU], phong: [1.08, 1.16], nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Cha, tôi nói', ten: 'con sẽ đốt cho cha một tờ', tam: [DONG, KIEU], phong: [1.15, 1.24],
    doi: {dong: {tu: 'quy', x: 850}}, nguoi: {dong: {noi: ['Cha, tôi nói', 'Con sẽ đốt cho cha một tờ', 'Cha nói cho con nghe với'], nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Tôi châm lửa, thả tờ giấy vàng', ten: 'châm lửa, thả tờ giấy vàng đầu tiên', tam: [DONG, 'chau'], phong: [1.12, 1.22],
    nguoi: {dong: {nhin: 1, nhinY: 0.6, tayP: [[0, 20], [0.5, 65], [1.6, 30]]}},
    giua: <GiayVangRoi neo="Tôi châm lửa, thả tờ giấy vàng" />, them: [DEN_TREN, KIEU_DO, THEM_L1('l1a')]}),
  canVat({neo: 'Lửa bốc lên màu cam', ten: 'lửa cam ngả sang xanh', nen: NEN_KHO, phong: [1.45, 1.6], tam: [960, 760],
    vat: [VAT_CHAU], them: [THEM_L1('l1b'), themKhoi('Lửa bốc lên màu cam')]}),
  dungNoi({neo: 'Lửa bốc lên màu cam', lech: 2.4, ten: 'hơi nóng và cột khói thẳng tắp', tam: [DONG, 'chau'], phong: [1.1, 1.2],
    nguoi: {dong: {giat: [0], bieu: 'lo', nhin: 1, nhinY: 0.5}}, them: [DEN_TREN, KIEU_DO, THEM_L1('l1c'), themKhoi('Lửa bốc lên màu cam')]}),
  canVat({neo: 'Tờ giấy cháy thành tro', ten: 'tro không chịu rơi xuống', nen: NEN_KHO, phong: [1.35, 1.45], tam: [960, 680],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Tờ giấy cháy thành tro" />}], them: [THEM_L1('l1d')]}),
  canVat({neo: 'Nó lơ lửng trên chậu', ten: 'những mảnh tro xoay lơ lửng', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 650],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Nó lơ lửng trên chậu" />}], them: [THEM_L1('l1e')]}),
  canVat({neo: 'Nó lơ lửng trên chậu', lech: 1.9, ten: 'tro xếp thành hàng thành nét', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 620],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Nó lơ lửng trên chậu" so={30} />}], them: [THEM_L1('l1f')]}),
  canVat({neo: 'Mạc Đồng', ten: 'Mạc Đồng, con gái ngoan', nen: NEN_KHO, cang: true,
    vat: [VAT_CHAU], them: [THEM_L1('l1g'), themTro(TRO1, 'tro-mot')]}),
  canMat({neo: 'Tôi đưa tay bịt miệng', ten: 'Đồng bịt miệng', ai: DONG, phong: [2.0, 2.16], cang: true,
    nguoi: {dong: {bieu: 'khoc', giat: [0], nhin: 1}}, them: [ThemBitMieng]}),
  canVat({neo: 'Đó là chữ của cha', ten: 'nét cuối kéo dài hơn người ta', nen: NEN_KHO, phong: [1.04, 1.14],
    vat: [VAT_CHAU], them: [THEM_L1('l1h'), themTro(TRO1, 'tro-mot'), {loai: 'mach', nhip: 36}]}),
  canVat({neo: 'Tờ thứ hai', ten: 'thả tờ giấy vàng thứ hai', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 700],
    vat: [VAT_CHAU, {loai: 'node', node: <GiayVangRoi neo="Tờ thứ hai" />}], them: [THEM_L1('l2a')]}),
  canVat({neo: 'Cô Hà ký tờ giấy ấy', ten: 'cô Hà ký tờ giấy ấy', nen: NEN_KHO,
    vat: [VAT_CHAU], them: [THEM_L1('l2b'), themTro(TRO2, 'tro-hai', {cach: 70, y: 180})]}),
  dungNoi({neo: 'Cha biết', ten: 'cha biết, cha không giận', tam: [1000, 570], phong: [1.08, 1.16],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, THEM_L1('l2c'), themTro(TRO2, 'tro-hai', {cach: 70, y: 180})]}),
  canVat({neo: 'Nó yếu, nó sợ', ten: 'nó yếu, nó sợ', nen: NEN_KHO, phong: [1.1, 1.2], tam: [960, 480],
    vat: [VAT_CHAU], them: [THEM_L1('l2d'), themTro(TRO2, 'tro-hai', {cach: 70, y: 180})]}),
  canVat({neo: 'Tờ thứ ba', ten: 'thả tờ thứ ba, chữ tro chậm lại', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 660],
    vat: [VAT_CHAU, {loai: 'node', node: <GiayVangRoi neo="Tờ thứ ba" />}, {loai: 'node', node: <TroXoay neo="Chữ tro chậm lại" run />}], them: [THEM_L1('l3a')]}),
  canVat({neo: 'Kiều Hạnh là đứa bác Lương', ten: 'Kiều Hạnh là đứa bác Lương thương như con', nen: NEN_KHO,
    vat: [VAT_CHAU], them: [THEM_L1('l3b'), themTro(TRO3, 'tro-ba', TRO_NHO)]}),
  dungNoi({neo: 'Cha làm cái kiệu này', ten: 'cha làm cái kiệu cho lễ của nó', tam: [1000, 560], phong: [1.06, 1.15],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO, THEM_L1('l3c'), themTro(TRO3, 'tro-ba', TRO_NHO)]}),
  canMat({neo: 'Cha không biết lễ ấy', ten: 'lễ ấy lấy mạng người', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'lo', nhin: 1, run: true}}}),
  dungNoi({neo: 'Lấy mạng là sao hả cha', ten: 'Đồng hỏi lấy mạng là sao', tam: [DONG, KIEU], phong: [1.15, 1.24],
    nguoi: {dong: {noi: ['Lấy mạng là sao hả cha?', 'tôi hỏi, giọng khản đi'], nhin: 1, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Xung hỷ lấy ngày sinh', ten: 'xung hỷ lấy ngày sinh cô dâu làm thuốc', nen: NEN_KHO, phong: [1.1, 1.18],
    vat: [VAT_CHAU], them: [THEM_L1('l4a'), themTro(TRO4, 'tro-bon', {co: 50, cach: 70, y: 150})]}),
  canVat({neo: 'Người ký tên mất ngày sinh', ten: 'người ký tên mất ngày sinh, tuổi thọ đi theo', nen: NEN_KHO, phong: [1.12, 1.2], cang: true,
    vat: [VAT_CHAU], them: [THEM_L1('l4b'), themTro(TRO4, 'tro-bon', {co: 50, cach: 70, y: 150}), {loai: 'mach', nhip: 34}]}),
  hoiUc({kieu: 'bong', neo: 'Hạnh nghe thầy Thạch nói', ten: 'Hạnh nghe thầy Thạch nói điều ấy với ông Tần', quanh: DONG, dx: 280, dy: -300, r: 215,
    noi: <HanhNgheLen />, tam: [DONG, KIEU], phong: [1.08, 1.16], nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO, THEM_L1('l4c')]}),
  hoiUc({kieu: 'bong', neo: 'Họ nhốt nó trong phủ', ten: 'họ nhốt nó, giữ bác Lương làm con tin', quanh: DONG, dx: 280, dy: -300, r: 215,
    noi: <HanhBiNhot />, tam: [DONG, KIEU], phong: [1.1, 1.18], nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO, THEM_L1('l4d')]}),
  dungNoi({neo: 'Nó không chịu ký', ten: 'nó không chịu ký', tam: [DONG, KIEU], phong: [1.12, 1.2],
    nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO, THEM_L1('l4e')]}),
  canVat({neo: 'Nhưng thầy Thạch đã điểm tên', ten: 'bút son điểm tên Hạnh lên kiệu', nen: NEN_KHO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TenTrenKieu />}], them: [KIEU_DO]}),
  dungNoi({neo: 'Tên đã lên kiệu', ten: 'tên đã lên kiệu thì chỗ của nó đã có', tam: [DONG, KIEU], tam1: [1180, 610], phong: [1.12, 1.2], cang: true,
    nguoi: {dong: {nhin: 1, bieu: 'lo'}, kieu: {rung: [[0.6, 30, 0.8]]}}, them: [DEN_TREN, KIEU_DO, THEM_L1('l4f'), {loai: 'mach', nhip: 40}]}),
  hoiUc({kieu: 'khung', neo: 'Đêm hai mươi bốn tháng chín', ten: 'đêm hai mươi bốn tháng chín nó xuống hồ', nenKy: NEN_SONG, canh: <HanhBenHo />, tam: [1150, 650], phong: [1.0, 1.1]}),
  dungNoi({neo: 'Cô dâu không còn', ten: 'cô dâu không còn thì lễ không làm được', tam: [DONG, KIEU], phong: [1.1, 1.18],
    nguoi: {dong: {nhin: 1, bieu: 'dutKhoat'}}, them: [DEN_TREN, KIEU_DO, THEM_L1('l4g')]}),
  dungNoi({neo: 'Tôi ngồi xuống sàn', ten: 'ngồi xuống sàn, nhớ chữ dại dột', tam: [DONG], phong: [1.2, 1.28],
    doi: {dong: {tu: 'xom', x: 850}}, nguoi: {dong: {nhin: 1, nhinY: 0.6, bieu: 'buon'}}, them: [DEN_TREN, THEM_L1('l4h')]}),
  canMat({neo: 'Hóa ra đó là chữ của kẻ', ten: 'chữ của kẻ đã đẩy một cô gái mười tám tuổi', ai: DONG, phong: [2.0, 2.16],
    nguoi: {dong: {bieu: 'khoc', nhin: 1}}}),
  canMat({neo: 'Cô ấy không dại dột', ten: 'cô ấy không dại dột, cô ấy đã chọn', ai: DONG, phong: [2.05, 2.25], cang: true,
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [{loai: 'mach', nhip: 40}]}),
];
export const Canh17: React.FC = () => <CanhNhip dan={DAN17} nhip={NHIP17} mo={[false, false]} />;

// ======================================================================== cảnh 18: thầy Thạch quét đèn pin, tờ cuối, bến đò
const DAN18: DanCanh = ketThuc(DAN17, NHIP17);
const BONG_TOI = 'brightness(0.45)';

// @@canh 18
export const NHIP18: Nhip[] = [
  dungNoi({neo: 'Tiếng ai mở khóa lớp cửa sắt', ten: 'tiếng ai mở khóa cửa sắt ngoài cùng', tam: [DONG, KIEU], phong: [1.1, 1.18],
    nguoi: {dong: {nhin: -1, liec: [[0, 0], [0.6, 1], [1.3, 1]], bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO, themLua('Tiếng ai mở khóa', 'Tôi hất tay áo', 'l5a', 0.4, 9999)]}),
  dungNoi({neo: 'Rồi ánh đèn pin quét qua khe cửa', ten: 'ánh đèn pin quét qua khe cửa', tam: [DONG, KIEU], phong: [1.1, 1.18],
    nguoi: {dong: {giat: [0.2], nhin: -1, bieu: 'so'}}, them: [ThemTiaDenPin, themLua('Tiếng ai mở khóa', 'Tôi hất tay áo', 'l5b', 0.4, 9999)]}),
  canMat({neo: 'Rồi ánh đèn pin quét qua khe cửa', lech: 2.7, ten: 'giọng đàn ông khô khốc rất gần', ai: DONG, phong: [2.0, 2.16], cang: true,
    nguoi: {dong: {bieu: 'lo', run: true, moHoi: true, nhin: -1}}, them: [{loai: 'mach', nhip: 34}]}),
  dungNoi({neo: 'Lão câm canh kho đâu rồi', ten: 'là thầy Thạch', tam: [DONG, KIEU], phong: [1.12, 1.2], loc: BONG_TOI,
    nguoi: {dong: {nhin: -1, bieu: 'lo', run: true}}, them: [ThemTiaDenPin, themLua('Tiếng ai mở khóa', 'Tôi hất tay áo', 'l5c', 0.4, 9999)]}),
  dungNoi({neo: 'Tôi hất tay áo vào chậu lửa', ten: 'hất tay áo vào chậu, tro tung lên, bóng tối đổ xuống', tam: [DONG, 'chau'], phong: [1.1, 1.2], loc: BONG_TOI,
    nguoi: {dong: {tayP: [[0, 20], [0.4, 75], [1.2, 30]], nhin: 1, bieu: 'lo'}}, them: [{loai: 'tro', so: 40, mau: 'rgba(190,180,160,0.9)', seed: 'tro-tung-c5', vung: [700, 500, 1300, 950]}]}),
  dungNoi({neo: 'Tôi lăn ra sau chiếc kiệu', ten: 'lăn ra sau chiếc kiệu, nín thở', tam: [DONG, KIEU], phong: [1.12, 1.2], loc: BONG_TOI,
    doi: {dong: {tu: 'bet', x: 1360}, kieu: {truoc: true}}, nguoi: {dong: {nhin: 1, bieu: 'lo', run: true}}, them: [KIEU_DO]}),
  dungNoi({neo: 'Mùi thuốc lào thoảng lên', ten: 'mùi thuốc lào nồng hẳn', tam: [DONG, KIEU], phong: [1.12, 1.2], loc: BONG_TOI,
    nguoi: {dong: {bieu: 'ngui', ngui: true, nhin: 1}}, them: [KIEU_DO, {loai: 'mui', tu: 0, x0: 700, y0: 800, x1: 1250, y1: 650, mau: 'rgba(205,180,130,0.5)', day: 5, so: 3, bien: 16, mo: 0.6, giua: 25}]}),
  dungNoi({neo: 'Tấm màn kiệu phồng lên', ten: 'tấm màn kiệu phồng lên che khuất như một cái ôm', tam: [KIEU, DONG], phong: [1.15, 1.25], loc: BONG_TOI,
    nguoi: {kieu: {rung: [[0.3, 50, 1.4]]}, dong: {bieu: 'nham', nhin: 1}}, them: [KIEU_DO]}),
  dungNoi({neo: 'Có tiếng gõ vào cánh cửa sắt', ten: 'tiếng gõ vào cánh cửa sắt', tam: [DONG, KIEU], phong: [1.08, 1.14], loc: BONG_TOI,
    nguoi: {dong: {bieu: 'lo', nhin: 1}}, them: [KIEU_DO, {loai: 'chu', chu: 'cộc... cộc...', tu: 0.2, den: 1.1, x: 420, y: 330, co: 56, mau: '#c8d0d8'}]}),
  dungNoi({neo: 'Rồi từ xa vọng đến một tiếng rầm', ten: 'tiếng rầm như chiếc xô gỗ bị đá văng', tam: [DONG, KIEU], phong: [1.08, 1.14], loc: BONG_TOI, rung: [0.6],
    nguoi: {dong: {giat: [0.6], bieu: 'lo', nhin: 1}}, them: [KIEU_DO, {loai: 'chu', chu: 'rầm!', tu: 0.5, den: 2.0, x: 1500, y: 300, co: 90, mau: '#d7cdb8', xoay: 6}]}),
  dungNoi({neo: 'Thầy Thạch chửi khẽ', ten: 'thầy chửi khẽ, tiếng giày xa dần', tam: [DONG, KIEU], phong: [1.12, 1.2], loc: BONG_TOI,
    nguoi: {dong: {bieu: 'lo', run: true, nhin: 1}}, them: [KIEU_DO]}),
  diQua({neo: 'Tôi nằm im sau kiệu', ten: 'nằm im cho đến khi giày đã xa hẳn mới bò ra', tam: [DONG, KIEU], phong: [1.05, 1.12], loc: BONG_TOI,
    doi: {kieu: {truoc: false}}, nguoi: {dong: {di: {x: 950, tu: 0.8, den: 2.6}, nhin: -1, bieu: 'lo'}}, them: [KIEU_DO]}),
  canVat({neo: 'Chậu lửa đã nguội', ten: 'chậu lửa đã nguội, tro rải khắp nền', nen: NEN_KHO, phong: [1.2, 1.3], tam: [960, 880],
    vat: [{loai: 'node', node: <ChauNguoi />}]}),
  canVat({neo: 'Trong túi chỉ còn một tờ giấy vàng', ten: 'trong túi chỉ còn một tờ giấy vàng', nen: NEN_KHO, phong: [1.0, 1.08], tam: [960, 700],
    vat: [{loai: 'node', node: <TuiGiayVang />}], them: [{loai: 'mach', nhip: 40}]}),
  canVat({neo: 'Tôi châm lửa', ten: 'châm lửa lần cuối, lửa lên rất thấp', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 760],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Lần này lửa lên rất thấp" run />}], them: [themLua('Tôi châm lửa', undefined, 'l6a', 0.35, 9999)]}),
  canVat({neo: 'Lễ hỏng, họ lục sổ cả huyện', ten: 'lễ hỏng, họ lục sổ ra tên con', nen: NEN_KHO, phong: [1.1, 1.18],
    vat: [VAT_CHAU], them: [themLua('Tôi châm lửa', undefined, 'l6b', 0.35, 9999), themTro(TRO5, 'tro-nam', TRO_NHO)]}),
  hoiUc({kieu: 'khung', neo: 'Ông Tần đến tiệm', ten: 'ông Tần đến tiệm mang theo tên con, cha nói không', nenKy: NEN_TIEM_KY, canh: <TanDenTiem />, tam: [960, 650], phong: [1.0, 1.1]}),
  canVat({neo: 'Đêm hai mươi chín, cha đưa con đi', ten: 'đêm hai mươi chín cha đưa con đi', nen: NEN_KHO, phong: [1.1, 1.2], cang: true,
    vat: [VAT_CHAU], them: [themLua('Tôi châm lửa', undefined, 'l6c', 0.35, 9999), themTro(TRO6, 'tro-sau', TRO_NHO), {loai: 'mach', nhip: 36}]}),
  hoiUc({kieu: 'khung', neo: 'Tôi biết đêm ấy', ten: 'cha đánh thức tôi dậy giữa khuya', nenKy: 'phong-ngu', canh: <ChaDanhThuc />, tam: [1000, 700], phong: [1.0, 1.1]}),
  hoiUc({kieu: 'khung', neo: 'Tôi nhớ cái bến đò ngoài trấn', ten: 'bến đò ngoài trấn, dựa vào vai cha ngủ gật', nenKy: NEN_SONG, canh: <ChaConBenDo />, tam: [960, 650], phong: [1.0, 1.1]}),
  hoiUc({kieu: 'khung', neo: 'Rồi ánh đèn pin quét ngang mặt', ten: 'ánh đèn pin quét ngang mặt, người đàn ông lễ phép', nenKy: NEN_SONG, canh: <ChaConBenDo den />, tam: [1200, 650], phong: [1.0, 1.1]}),
  hoiUc({kieu: 'khung', neo: 'Bến đò có sẵn một hàng người', ten: 'bến đò có sẵn một hàng người', nenKy: NEN_SONG, canh: <HangNguoiBen />, tam: [1100, 650], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Họ không động đến tôi', ten: 'không động đến tôi, không động đến cha', nenKy: NEN_SONG, canh: <HangNguoiBen />, tam: [800, 650], phong: [1.1, 1.18]}),
  hoiUc({kieu: 'khung', neo: 'Họ chỉ mời cha về uống trà', ten: 'đứng thành hàng chắn hết mọi lối ra bến', nenKy: NEN_SONG, canh: <HangNguoiBen chan />, tam: [960, 650], phong: [1.0, 1.1]}),
  canVat({neo: 'Cha hiểu, tro viết', ten: 'cả trấn này là của họ, không đường nào chạy được', nen: NEN_KHO, phong: [1.08, 1.16],
    vat: [VAT_CHAU], them: [themLua('Tôi châm lửa', undefined, 'l6d', 0.35, 9999), themTro(TRO7, 'tro-bay', TRO_NHO)]}),
  hoiUc({kieu: 'khung', neo: 'Tôi nhớ mình đã hỏi cha', ten: 'sao mình không đi nữa ạ', nenKy: NEN_SONG, canh: <ChaConBenDo />, tam: [960, 650], phong: [1.05, 1.12]}),
  hoiUc({kieu: 'khung', neo: 'Cha xoa đầu tôi', ten: 'cha xoa đầu tôi và nói mai đi', nenKy: NEN_SONG, canh: <ChaConBenDo xoa />, tam: [940, 650], phong: [1.1, 1.18]}),
  canMat({neo: 'Cha nói dối', ten: 'cha nói dối như người lớn nói dối trẻ con', ai: DONG, phong: [2.0, 2.16],
    nguoi: {dong: {bieu: 'khoc', nhin: 1, nhinY: 0.5}}}),
  canVat({neo: 'Một dòng nữa hiện ra', ten: 'một dòng nữa hiện ra, chậm, nét chữ run', nen: NEN_KHO, phong: [1.2, 1.3], tam: [960, 680],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Một dòng nữa hiện ra" run />}], them: [themLua('Tôi châm lửa', undefined, 'l6e', 0.35, 9999)]}),
  canVat({neo: 'Họ cho cha một lối', ten: 'họ cho cha một lối, cha nhận', nen: NEN_KHO, phong: [1.06, 1.14], cang: true,
    vat: [VAT_CHAU], them: [themLua('Tôi châm lửa', undefined, 'l6f', 0.35, 9999), themTro(TRO8, 'tro-tam', TRO_NHO), {loai: 'mach', nhip: 34}]}),
  canMat({neo: 'Rồi tờ giấy cháy hết', ten: 'tờ giấy cháy hết', ai: DONG, phong: [2.0, 2.2], chuyen: {ra: 'den', dai: 0.9},
    nguoi: {dong: {bieu: 'khoc', nhin: 1}}}),
];
export const Canh18: React.FC = () => <CanhNhip dan={DAN18} nhip={NHIP18} mo={[false, false]} />;
