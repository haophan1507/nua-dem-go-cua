// Chương 5 ld001 bản nét phẳng: cảnh 14–18, bộ khung cô dâu, canh thiếp, lời thú nhận và chữ trên đất.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {BatThuoc, BienLai, CanhThiep, ChumChiaKhoa, GiayGiayTheu, Keo, ToCatHangMa} from '../../../hoat-hinh/phang/dao-cu';
import {CanhNhip, useNhip, type DanCanh, type Nhip, type Them, type ThemCtx} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';

const DONG = 'dong';
const LUONG = 'luong';
const HA = 'ha';
const QG = 'qg';
const KHUNG = 'khung';
const Y = 1030;
const LOC = 'blur(1.4px) saturate(0.78) contrast(0.92)';
const NEN_TIEM = 'kho/nen/nen-tiem-chay-dem.webp';
const NEN_SAN = 'kho/nen/nen-san-nha-que-ngay.webp';
const NEN_SONG = 'kho/nen/nen-ben-song-dem.webp';
const KHUNG_SRC = 'kho/dc/bang-09-1.webp';
const TIEM_NGAY = {nen: NEN_TIEM, gio: 'ngay' as const, loc: 'blur(1.4px) brightness(1.75) saturate(0.55) sepia(0.25) contrast(0.92)'};
const BuiNang: Them = {loai: 'tro', so: 24, mau: 'rgba(255,250,230,0.75)', seed: 'bui-nang-c5', vung: [250, 300, 1750, 1030]};
const hien = (frame: number, tu: number, dai = 18) => interpolate(frame, [tu, tu + dai], [0, 1], {...clamp, easing: ease});

// ---------------------------------------------------------------- đạo cụ chỉ dùng trong chương 5
const ChoiQuet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g transform={`rotate(${Math.sin(f / 15) * 5})`}>
      <path d="M 0 45 L 0 -218" stroke="#1b1414" strokeWidth={15} strokeLinecap="round" />
      <path d="M 0 45 L 0 -218" stroke="#8a5a34" strokeWidth={7} strokeLinecap="round" />
      <path d="M -12 -20 L 12 -20 L 12 2 L -12 2 Z" fill="#b3262b" stroke="#1b1414" strokeWidth={4} />
      <path d="M 0 38 Q -48 62 -62 126 Q 0 104 62 126 Q 48 62 0 38 Z" fill="#b69a61" stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" />
      {[-42, -21, 0, 21, 42].map((x) => <path key={x} d={`M 0 48 L ${x} 116`} stroke="#6d5434" strokeWidth={4} opacity={0.65} />)}
    </g>
  );
};

const BanLamViec: React.FC = () => (
  <g>
    <rect x={-190} y={-230} width={380} height={38} rx={5} fill="#513221" stroke="#1b1414" strokeWidth={7} />
    <rect x={-164} y={-192} width={28} height={192} fill="#3b271c" stroke="#1b1414" strokeWidth={7} />
    <rect x={136} y={-192} width={28} height={192} fill="#3b271c" stroke="#1b1414" strokeWidth={7} />
    <g transform="translate(-58 -224) rotate(82) scale(0.62)"><ToCatHangMa /></g>
    <g transform="translate(52 -218) rotate(72) scale(0.62)"><Keo /></g>
    <g transform="translate(130 -194)">
      <path d="M -28 0 L 28 0 L 22 -48 L -22 -48 Z" fill="#5b3a22" stroke="#1b1414" strokeWidth={5} />
      <ellipse cx={0} cy={-48} rx={24} ry={7} fill="#d9c996" stroke="#1b1414" strokeWidth={4} />
    </g>
  </g>
);

const MatBanLamViec: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={510} width={1920} height={570} fill="#3b271c" stroke="#1b1414" strokeWidth={10} />
      <path d="M 0 620 H 1920 M 0 900 H 1920" stroke="#6a4530" strokeWidth={8} opacity={0.45} />
      <g transform="translate(570 830) rotate(78) scale(2.1)"><ToCatHangMa /></g>
      <g transform="translate(1370 780) rotate(70) scale(1.8)"><Keo /></g>
      <g transform="translate(1450 500)">
        <path d="M -70 150 L 70 150 L 55 20 L -55 20 Z" fill="#5b3a22" stroke="#1b1414" strokeWidth={8} />
        <ellipse cx={0} cy={20} rx={58} ry={15} fill="#d9c996" stroke="#1b1414" strokeWidth={7} />
      </g>
    </svg>
    <TayTronCan x={930} y={690} s={0.62} xoay={-28} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="don-ban-c5">
      <g transform="rotate(68) scale(0.8)"><ToCatHangMa /></g>
    </TayTronCan>
  </>
);

const DaoRocGiay: React.FC = () => (
  <g>
    <path d="M -10 20 L 10 20 L 8 -76 L -8 -76 Z" fill="#8a5a34" stroke="#1b1414" strokeWidth={5} />
    <path d="M -8 -76 L 8 -76 L 4 -156 L -5 -146 Z" fill="#b9bec5" stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" />
    <path d="M -10 -18 L 10 -18" stroke="#1b1414" strokeWidth={5} />
  </g>
);

// Cận phần bụng đan kín: tay tròn rạch lớp lót, mò, miết rồi rút canh thiếp.
const BungKhungCan: React.FC<{cheDo: 'xem' | 'rach' | 'mo' | 'miet' | 'rut'}> = ({cheDo}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const p = interpolate(f, [0, Math.max(1, dur * 0.82)], [0, 1], {...clamp, easing: ease});
  const rach = cheDo === 'xem' ? 0 : cheDo === 'rach' ? 30 + p * 250 : 280;
  const x = cheDo === 'rach' ? 1240 - p * 300 : cheDo === 'mo' ? 1160 - p * 260 : cheDo === 'miet' ? 1040 + Math.sin(f / 12) * 48 : 1130 - p * 250;
  const y = cheDo === 'rach' ? 650 - p * 60 : cheDo === 'mo' ? 610 + p * 100 : cheDo === 'miet' ? 610 + Math.sin(f / 16) * 24 : 650 - p * 130;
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
        </TayTronCan>
      ) : null}
    </>
  );
};

const CanKhungDau: React.FC = () => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <Img src={staticFile(KHUNG_SRC)} style={{position: 'absolute', left: 570, top: 330, width: 780, height: 2380, objectFit: 'contain', filter: 'brightness(1.25) saturate(0.65)'}} />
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

// Chữ trên canh thiếp chỉ gồm những dòng có trong kịch bản và hiện dần theo câu đọc.
const CanhThiepChu: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const dong = [
    {neo: 'Mạc Đồng', chu: 'Mạc Đồng', top: 200, co: 76},
    {neo: 'Nữ', chu: 'Nữ', top: 320, co: 62},
    {neo: 'Sinh giờ Tý', chu: 'Sinh giờ Tý, đêm mồng một tháng mười, năm Nhâm Ngọ', top: 425, co: 52},
    {neo: 'Và dòng ký tên người viết', chu: 'Mạc Hà', top: 680, co: 70},
  ];
  const td = hien(f, atCanh('Tờ canh thiếp'), 24);
  return (
    <div style={{position: 'absolute', left: 330, top: 120, width: 1260, height: 880, rotate: '-1deg', background: 'linear-gradient(155deg, #b3262b, #8e1a14)', border: '10px solid #e3b43c', boxShadow: '0 26px 70px rgba(0,0,0,0.6)', fontFamily: chuTay, color: '#160d0c'}}>
      <div style={{position: 'absolute', inset: 28, border: '4px solid #e3b43c', opacity: 0.85}} />
      <div style={{position: 'absolute', left: 100, right: 100, top: 62, textAlign: 'center', fontSize: 70, fontWeight: 700, opacity: td, clipPath: `inset(-10% ${100 - td * 100}% -10% 0)`}}>Canh thiếp</div>
      {dong.map((d) => {
        const p = hien(f, atCanh(d.neo), 30);
        return <div key={d.neo} style={{position: 'absolute', left: 110, width: d.neo === 'Và dòng ký tên người viết' ? 1000 : 1060, top: d.top, fontSize: d.co, fontWeight: 600, lineHeight: 1.3, textAlign: d.neo === 'Và dòng ký tên người viết' ? 'right' : 'left', rotate: d.neo === 'Và dòng ký tên người viết' ? '-3deg' : '0deg', opacity: p > 0 ? 1 : 0, clipPath: `inset(-10% ${100 - p * 100}% -10% 0)`}}>{d.chu}</div>;
      })}
    </div>
  );
};

// ---------------------------------------------------------------- hồi ức và hiệu ứng riêng
const BienLaiNho: React.FC = () => (
  <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
    <g transform="translate(230 405) scale(2.15)">
      <BienLai>
        <text x={0} y={-86} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1d1a17">hai mươi triệu</text>
        <text x={0} y={-64} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1d1a17">Mạc Hà</text>
      </BienLai>
    </g>
  </svg>
);

const CoHaDanDi: React.FC = () => (
  <>
    <NguoiPhang x={120} y={430} s={0.5} vai="dv-phu-nu-trung-nien" seed="ha-dua-di-c5" bieu={[[0, 'buon']]} nhin={1} quay={0.45} tayP={58} />
    <NguoiPhang x={290} y={430} s={0.45} vai="dv-be-gai" seed="be-dua-di-c5" bieu={[[0, 'buon']]} nhin={-1} quay={-0.4} tayT={58} />
  </>
);

const CoHaChao: React.FC = () => (
  <>
    <NguoiPhang x={135} y={430} s={0.55} vai="dv-phu-nu-trung-nien" seed="ha-nau-chao-c5" bieu={[[0, 'buon']]} nhin={1} quay={0.45} tayT={58} tayP={50} cam={{T: <BatThuoc hoi={false} />}} />
    <NguoiPhang x={325} y={430} s={0.5} vai="dv-be-gai" seed="be-nhan-chao-c5" bieu={[[0, 'buon']]} nhin={-1} quay={-0.4} tayT={55} />
  </>
);

const HanhBong: React.FC = () => <NguoiPhang x={230} y={440} s={0.82} vai="dv-co-gai-lang" seed="kieu-hanh-c5" bieu={[[0, 'buon']]} nhin={-0.3} nhinY={0.35} />;

const HanhBenHo: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const y = interpolate(f, [dur * 0.45, dur], [1010, 1160], {...clamp, easing: ease});
  const mo = interpolate(f, [dur * 0.55, dur], [1, 0.35], clamp);
  return (
    <>
      <NguoiPhang x={1260} y={y} s={1.2} vai="dv-co-gai-lang" seed="hanh-duoi-ho-c5" ma={0.35} bieu={[[0, 'buon']]} nhinY={0.5} />
      <AbsoluteFill style={{top: 760, background: 'linear-gradient(180deg, rgba(36,61,79,0.15), rgba(25,48,68,0.95))', opacity: 1 - mo * 0.25}} />
    </>
  );
};

const ChaDayBung: React.FC = () => {
  const {noi} = useNhip();
  return (
    <>
      <NguoiPhang x={125} y={430} s={0.54} vai="dv-dan-ong-gay" seed="cha-day-bung-c5" nhin={1} quay={0.5} tayP={55} noi={[noi('Cha tôi dạy')]} />
      <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(325 405)">
          <ellipse cx={0} cy={-300} rx={48} ry={62} fill="none" stroke="#5b3a22" strokeWidth={12} />
          <path d="M -55 -225 L 55 -225 L 70 -65 L -70 -65 Z M -50 -90 L 50 -90 M -58 -180 L 58 -80 M 58 -180 L -58 -80" fill="none" stroke="#5b3a22" strokeWidth={10} strokeLinejoin="round" />
          <path d="M -45 -65 L -28 0 M 45 -65 L 28 0" stroke="#5b3a22" strokeWidth={11} />
        </g>
      </svg>
    </>
  );
};

const ChaVaLuong: React.FC = () => {
  const {noi} = useNhip();
  return (
    <>
      <NguoiPhang x={610} y={Y} s={1.2} vai="dv-dan-ong-gay" seed="cha-ke-hanh-c5" nhin={1} quay={0.55} bieu={[[0, 'buon']]} noi={[noi('Cô gái hầu trong phủ Tần')]} />
      <NguoiPhang x={1280} y={Y} s={1.2} vai="dv-ong-cu" seed="luong-nghe-hanh-c5" lat nhin={-1} bieu={[[0, 'buon']]} />
    </>
  );
};

const ChaDiTim: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const x = interpolate(f, [0, dur], [420, 1320], {...clamp, easing: ease});
  return <NguoiPhang x={x} y={Y} s={1.2} vai="dv-dan-ong-gay" seed="cha-di-tim-c5" nhin={1} quay={0.55} bieu={[[0, 'dutKhoat']]} />;
};

const NuocMatHa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {[0, 1].map((k) => {
        const y = 555 + ((f * 1.5 + k * 58) % 125);
        const o = Math.sin(Math.PI * (((f * 1.5 + k * 58) % 125) / 125));
        return <path key={k} d={`M ${910 + k * 100} ${y - 22} Q ${900 + k * 100} ${y} ${910 + k * 100} ${y + 10} Q ${920 + k * 100} ${y} ${910 + k * 100} ${y - 22} Z`} fill="#b9d9e8" opacity={o * 0.72} />;
      })}
    </svg>
  );
};
const ThemNuocMatHa: Them = {loai: 'C', C: NuocMatHa, lop: 'man'};

// Khung người chưa có tư thế hai tay chống đất, nên thêm hai cánh tay tròn ở lớp trước khi cô Hà quỳ gục.
const HaiTayChongDat: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    {[-1, 1].map((b) => (
      <g key={b}>
        <path d={`M ${1400 + b * 70} 805 Q ${1400 + b * 100} 885 ${1400 + b * 150} 975`} fill="none" stroke="#1b1414" strokeWidth={55} strokeLinecap="round" />
        <path d={`M ${1400 + b * 70} 805 Q ${1400 + b * 100} 885 ${1400 + b * 150} 975`} fill="none" stroke="#d9cfae" strokeWidth={39} strokeLinecap="round" />
        <circle cx={1400 + b * 150} cy={980} r={31} fill="#f5d5b8" stroke="#1b1414" strokeWidth={7} />
      </g>
    ))}
  </svg>
);

const Suong: React.FC<ThemCtx> = () => {
  const f = useCurrentFrame();
  return (
    <>
      {[0, 1, 2].map((k) => (
        <AbsoluteFill key={k} style={{opacity: 0.3 - k * 0.055, translate: `${((f * (0.35 + k * 0.2)) % 1920) - 900 * k}px 0`, background: `radial-gradient(ellipse 920px 220px at ${28 + k * 27}% ${60 + k * 10}%, rgba(225,232,240,0.92), rgba(225,232,240,0))`}} />
      ))}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(210,220,232,0.3), rgba(210,220,232,0.12) 60%, rgba(210,220,232,0.28))'}} />
    </>
  );
};
const ThemSuong: Them = {loai: 'C', C: Suong, lop: 'man'};

const CuaSauPhu: React.FC = () => {
  const f = useCurrentFrame();
  const dong = interpolate(f, [0, 48], [0.35, 1], {...clamp, easing: ease});
  return (
    <g>
      <path d="M -180 0 L -180 -520 L 180 -520 L 180 0" fill="#51463c" stroke="#1b1414" strokeWidth={10} />
      <rect x={-115} y={-475} width={230} height={475} fill="#17191d" stroke="#1b1414" strokeWidth={8} />
      <g transform={`translate(-110 -465) scale(${dong} 1)`}>
        <rect x={0} y={0} width={220} height={465} fill="#4a3222" stroke="#1b1414" strokeWidth={8} />
        <path d="M 30 0 V 465 M 190 0 V 465 M 0 150 H 220 M 0 330 H 220" stroke="#2a1b13" strokeWidth={8} />
        <circle cx={185} cy={245} r={10} fill="#a8823a" stroke="#1b1414" strokeWidth={4} />
      </g>
    </g>
  );
};

const ThanCay: React.FC = () => (
  <g>
    <path d="M -155 40 Q -105 -250 -150 -610 L 30 -610 Q 65 -270 105 40 Z" fill="#2d241e" stroke="#1b1414" strokeWidth={12} />
    <path d="M -95 10 Q -45 -260 -90 -580 M 25 10 Q 45 -260 0 -570" fill="none" stroke="#5a4130" strokeWidth={17} opacity={0.55} />
  </g>
);

const GoVai: React.FC = () => (
  <g>
    <path d="M -38 -28 Q 0 -52 38 -28 L 46 32 Q 0 52 -46 32 Z" fill="#6d5b49" stroke="#1b1414" strokeWidth={5} />
    <path d="M -28 -24 Q 0 5 28 -24 M -35 20 Q 0 0 35 20" fill="none" stroke="#a08a70" strokeWidth={4} opacity={0.55} />
  </g>
);

const ChiaKhoaCan: React.FC = () => (
  <TayTronCan x={960} y={570} s={0.7} xoay={-12} run da="#d9a77f" mauTay="#8d8d94" seed="chia-phu-tan-c5">
    <g transform="scale(0.52)"><ChumChiaKhoa lac={7} /></g>
  </TayTronCan>
);

const KyUcLuong: React.FC = () => (
  <>
    <NguoiPhang x={125} y={425} s={0.55} vai="dv-ong-cu" seed="ky-uc-luong-c5" bieu={[[0, 'buon']]} nhin={1} tayP={58} />
    <NguoiPhang x={335} y={425} s={0.55} vai="dv-co-gai-tre" seed="ky-uc-dong-c5" lat bieu={[[0, 'buon']]} nhin={-1} tayT={58} />
    <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(230 390) scale(0.75)"><GiayGiayTheu doi /></g>
    </svg>
  </>
);

// ---------------------------------------------------------------- cảnh 18: chữ trên đất và ba ngón tay
const CanhTreKho: React.FC = () => (
  <g>
    <path d="M 0 -12 L -18 132" stroke="#1b1414" strokeWidth={11} strokeLinecap="round" />
    <path d="M 0 -12 L -18 132" stroke="#b69a61" strokeWidth={5} strokeLinecap="round" />
    <path d="M -7 42 L 5 45 M -13 88 L -1 91" stroke="#5b3a22" strokeWidth={4} />
  </g>
);

const ChuTrenDat: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const viet = atCanh('Bác chỉ cúi xuống');
  const doc = atCanh('Tôi đọc');
  const chu = 'Cha con tự đốt.';
  const x = 1200 + Math.sin(f / 18) * 22;
  const y = 360 + Math.sin(f / 23) * 14;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg, #c4a67b, #9b7b55)'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 90}, (_, k) => {
          const x0 = random(`dat-c5-x-${k}`) * 1920, y0 = random(`dat-c5-y-${k}`) * 1080;
          return <ellipse key={k} cx={x0} cy={y0} rx={3 + random(`dat-c5-r-${k}`) * 12} ry={2 + random(`dat-c5-q-${k}`) * 5} fill={k % 2 ? '#6f5438' : '#e0c79d'} opacity={0.16 + random(`dat-c5-o-${k}`) * 0.2} />;
        })}
        <path d="M 120 880 Q 600 820 1050 900 T 1870 860" fill="none" stroke="#76583b" strokeWidth={8} opacity={0.3} />
      </svg>
      <div style={{position: 'absolute', left: 300, top: 430, width: 1250, transform: 'perspective(900px) rotateX(43deg) rotate(-5deg)', fontFamily: chuTay, fontWeight: 700, fontSize: 148, color: '#57402b', textShadow: '0 3px 0 rgba(235,210,165,0.55)', whiteSpace: 'pre'}}>
        {[...chu].map((c, k) => {
          const p = hien(f, viet + 42 + k * 8, 8);
          const sang = hien(f, doc, 12);
          return <span key={k} style={{opacity: p, color: sang > 0 ? `rgb(${87 - sang * 25}, ${64 - sang * 18}, ${43 - sang * 12})` : undefined}}>{c}</span>;
        })}
      </div>
      <TayTronCan x={x} y={y} s={0.4} xoay={28} run da="#d9a77f" mauTay="#8d8d94" seed="viet-dat-c5">
        <g transform="scale(0.62)"><CanhTreKho /></g>
      </TayTronCan>
    </AbsoluteFill>
  );
};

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

// ======================================================================== cảnh 14: bộ khung cô dâu ở sân sau
const DAN14: DanCanh = {
  ...TIEM_NGAY, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 480, lat: true, h: 1},
    qg: {vai: 'dv-quan-gia', x: 1950, h: -1, an: true, phu: true},
    luong: {vai: 'dv-ong-cu', x: 1650, h: 1, an: true, cam: {P: <ChoiQuet />}},
  },
  vat: {
    khung: {src: KHUNG_SRC, x: 2150, y: Y, cao: 640, bong: 310, loc: 'brightness(1.18) saturate(0.62)', an: true},
    ban: {C: BanLamViec, x: 250, y: Y},
  },
};

// @@canh 14
export const NHIP14: Nhip[] = [
  diQua({neo: 'Hôm sau, quản gia cho xe chở', ten: 'khung cô dâu được chở tới', tam: [900, 650], tam1: [1000, 650], phong: [1.0, 1.06],
    nguoi: {qg: {di: {x: 1550, tu: 0.2, den: 3.4, vao: true}, nhin: -1}, khung: {di: {x: 1180, tu: 0.2, den: 3.5, vao: true}}, dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  dungNoi({neo: 'Ông chủ muốn tiết kiệm thời gian', ten: 'quản gia nói lời ông chủ', tam: [DONG, QG, KHUNG], phong: [1.12, 1.2],
    nguoi: {qg: {noi: ['Ông chủ muốn tiết kiệm thời gian'], nhin: -1}, dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  dungNoi({neo: 'Đó là một bộ khung', ten: 'máy lia dọc bộ khung tre', an: [DONG, QG], tam: [1180, 650], tam1: [1180, 390], phong: [1.18, 1.34],
    doi: {qg: {an: true}}, them: [BuiNang]}),
  canVat({neo: 'Đầu khung là', ten: 'quả bóng tre rỗng không mặt', nen: NEN_TIEM, phong: [1.0, 1.07],
    vat: [{loai: 'node', node: <CanKhungDau />}], them: [BuiNang]}),
  canVat({neo: 'Riêng phần bụng', ten: 'bụng đan kín có giấy lót', nen: NEN_TIEM, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <BungKhungCan cheDo="xem" />}], them: [BuiNang]}),
  dungNoi({neo: 'Tôi đứng nhìn nó', ten: 'Đồng đứng nhìn bộ khung', tam: [DONG, KHUNG], phong: [1.1, 1.18],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  dungNoi({neo: 'Dáng nó, nếu nhìn từ phía sau', ten: 'dáng giống Đồng đến phải quay đi', tam: [DONG, KHUNG], phong: [1.16, 1.25], cang: true,
    doi: {khung: {lat: true}}, nguoi: {dong: {nhin: -1, bieu: 'so', liec: [[0, 1], [1.3, -1]]}}, them: [BuiNang]}),
  dungNoi({neo: 'Bác Lương quét sân', ten: 'bác Lương quét sân không nhìn khung', tam: [DONG, LUONG], phong: [1.0, 1.07],
    doi: {luong: {an: false}}, nguoi: {luong: {di: {x: 1510, tu: 0.1, den: 2.8}, nhin: 1, nhinY: 0.85, tayP: [[0, 34], [0.7, 52], [1.4, 32], [2.1, 52]]}, dong: {nhin: 1}}, them: [BuiNang]}),
  canVat({neo: 'Tôi dọn bàn', ten: 'dọn bàn nhóm keo cắt giấy', nen: NEN_TIEM, phong: [1.0, 1.07],
    doi: {dong: {x: 520}}, vat: [{loai: 'node', node: <MatBanLamViec />}], them: [BuiNang]}),
  dungNoi({neo: 'Và theo luật nhà nghề', ten: 'Đồng cúi kiểm bụng khung', an: [LUONG], tam: [DONG, KHUNG], phong: [1.12, 1.22],
    doi: {dong: {tu: 'xom', x: 850}, luong: {an: true}}, nguoi: {dong: {nhin: 1, nhinY: 0.75, tayP: 65, bieu: 'dutKhoat'}}, them: [BuiNang]}),
  hoiUc({kieu: 'bong', neo: 'Cha tôi dạy', ten: 'cha dạy người giấy phải rỗng', quanh: DONG, tam: [DONG, KHUNG], phong: [1.12, 1.18], dx: 250, dy: -300, r: 205,
    noi: <ChaDayBung />, nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [BuiNang]}),
  canVat({neo: 'Mà đã rỗng', ten: 'bụng rỗng và vật bị bỏ trong', nen: NEN_TIEM, tam: [900, 520], tam1: [1020, 570], phong: [1.02, 1.12],
    vat: [{loai: 'node', node: <BungKhungCan cheDo="xem" />}], them: [BuiNang, {loai: 'mach', tu: 'Trong bụng người giấy', nhip: 40}]}),
  canMat({neo: 'Thợ nào làm ẩu', ten: 'lời dạy về thợ làm ẩu', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {bieu: 'so', nhin: 1, nhinY: 0.65}}, them: [BuiNang]}),
];
export const Canh14: React.FC = () => <CanhNhip dan={DAN14} nhip={NHIP14} mo={[false, false]} />;

// ======================================================================== cảnh 15: rạch bụng, lấy canh thiếp
const DAN15: DanCanh = {
  ...TIEM_NGAY, y: Y, s: 1.2,
  nguoi: {dong: {vai: 'dv-co-gai-tre', x: 700, lat: true, h: 1, tu: 'xom'}},
  vat: {khung: {src: KHUNG_SRC, x: 1280, y: Y, cao: 640, bong: 310, loc: 'brightness(1.18) saturate(0.62)'}},
};

// @@canh 15
export const NHIP15: Nhip[] = [
  canVat({neo: 'Tôi lấy con dao rọc giấy', ten: 'dao rạch lớp giấy lót', nen: NEN_TIEM, phong: [1.0, 1.06],
    doi: {dong: {cam: {P: <DaoRocGiay />}}}, vat: [{loai: 'node', node: <BungKhungCan cheDo="rach" />}], them: [BuiNang]}),
  canVat({neo: 'Tôi lấy con dao rọc giấy', lech: 3.1, ten: 'thò tay vào bụng khung', nen: NEN_TIEM, phong: [1.05, 1.12],
    vat: [{loai: 'node', node: <BungKhungCan cheDo="mo" />}], them: [BuiNang]}),
  canVat({neo: 'Tôi khựng lại', ten: 'khựng lại rồi miết quanh góc giấy', nen: NEN_TIEM, phong: [1.08, 1.14], cang: true,
    vat: [{loai: 'node', node: <BungKhungCan cheDo="miet" />}], them: [BuiNang, {loai: 'mach', nhip: 38}]}),
  canVat({neo: 'Tôi khựng lại', lech: 3.2, ten: 'rút góc giấy trơn ra ngoài', nen: NEN_TIEM, phong: [1.02, 1.1],
    doi: {dong: {cam: {P: 'canhThiepDong'}}}, vat: [{loai: 'node', node: <BungKhungCan cheDo="rut" />}], them: [BuiNang]}),
  canVat({neo: 'Một tờ giấy đỏ', ten: 'tờ giấy đỏ gấp bốn dán sáp', nen: NEN_TIEM, phong: [1.0, 1.07],
    vat: [{loai: 'node', node: <GiayDoGap />}], them: [BuiNang]}),
  canVat({neo: 'Mặt ngoài in con dấu', ten: 'dấu Tần Thị và lớp sáp bị bóc', nen: NEN_TIEM, phong: [1.04, 1.12],
    doi: {dong: {cam: {P: 'canhThiepMo'}}}, vat: [{loai: 'node', node: <GiayDoGap dau moDan />}], them: [BuiNang]}),
  canVat({neo: 'Tờ canh thiếp', ten: 'mở ra tờ canh thiếp', nen: NEN_TIEM,
    vat: [{loai: 'node', node: <CanhThiepChu />}], them: [BuiNang]}),
  canVat({neo: 'Giấy đỏ viền vàng', ten: 'giấy đỏ viền vàng chữ đen', nen: NEN_TIEM,
    vat: [{loai: 'node', node: <CanhThiepChu />}], them: [BuiNang]}),
  canVat({neo: 'Mạc Đồng', ten: 'tên Mạc Đồng và chữ Nữ', nen: NEN_TIEM, cang: true,
    vat: [{loai: 'node', node: <CanhThiepChu />}], them: [{loai: 'mach', nhip: 38}]}),
  canVat({neo: 'Sinh giờ Tý', ten: 'giờ sinh đêm mồng một tháng mười', nen: NEN_TIEM, cang: true,
    vat: [{loai: 'node', node: <CanhThiepChu />}], them: [BuiNang]}),
  canMat({neo: 'Ngày sinh của tôi', ten: 'ngày sinh của Đồng, đêm hàn y', ai: DONG, phong: [2.0, 2.2], cang: true,
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true, nhin: 1, nhinY: 0.6}}, them: [{loai: 'mach', nhip: 32}]}),
  canVat({neo: 'Và dòng ký tên người viết', ten: 'chữ ký Mạc Hà ngoằn ngoèo', nen: NEN_TIEM, cang: true, chuyen: {ra: 'den', dai: 0.65},
    vat: [{loai: 'node', node: <CanhThiepChu />}], them: [{loai: 'mach', nhip: 30}]}),
];
export const Canh15: React.FC = () => <CanhNhip dan={DAN15} nhip={NHIP15} mo={[false, false]} />;

// ======================================================================== cảnh 16: cô Hà quỳ và thú nhận
const BacThem: React.FC = () => (
  <g>
    <rect x={-190} y={-60} width={380} height={60} fill="#6a6258" stroke="#1b1414" strokeWidth={7} />
    <path d="M -180 -47 H 180" stroke="#a9a091" strokeWidth={6} opacity={0.45} />
  </g>
);
const BatDat: React.FC = () => <g transform="scale(1.2)"><BatThuoc hoi={false} /></g>;
const DAN16: DanCanh = {
  nen: NEN_SAN, gio: 'ngay', loc: 'blur(1.4px) saturate(0.72) brightness(0.98)', y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 200, lat: true, h: 1, cam: {P: 'canhThiepMo'}},
    ha: {vai: 'dv-phu-nu-trung-nien-gia', x: 1400, y: Y, h: -1, tu: 'ngoi', an: true, cam: {T: <BatThuoc hoi={false} />, P: <g />}},
  },
  vat: {
    bacThem: {C: BacThem, x: 1400, y: Y},
    batDat: {C: BatDat, x: 1240, y: Y, an: true},
  },
};

// @@canh 16
export const NHIP16: Nhip[] = [
  diQua({neo: 'Tôi đứng dậy, cầm tờ giấy', ten: 'Đồng cầm canh thiếp qua hẻm', nen: 'kho/nen/nen-duong-lang-ngay.webp', gio: 'ngay', loc: LOC, tam: [650, 700], tam1: [1050, 700], phong: [1.0, 1.06],
    nguoi: {dong: {di: {x: 1300, tu: 0.1, den: 3.7}, nhin: 1, bieu: 'dutKhoat'}}}),
  dungNoi({neo: 'Cô Hà đang ngồi trước thềm', ten: 'cô Hà ôm bát thuốc nguội', tam: [DONG, HA], phong: [1.0, 1.08],
    doi: {dong: {x: 500, y: Y, tu: 'dung'}, ha: {an: false}},
    nguoi: {dong: {di: {x: 650, tu: 0.1, den: 2.4}, nhin: 1}, ha: {nhin: -1, bieu: 'buon', tayT: 55, tayP: 55}}}),
  dungNoi({neo: 'Cô nhìn thấy tôi', ten: 'cô nhìn thấy tờ giấy đỏ', tam: [DONG, HA], phong: [1.18, 1.28],
    nguoi: {dong: {nhin: 1, tayP: 58}, ha: {nhin: -1, bieu: 'so', tayT: 55, tayP: 55}}}),
  dungNoi({neo: 'Cô đặt bát xuống đất', ten: 'cô đặt bát xuống, tay run', tam: [DONG, HA], phong: [1.12, 1.22],
    doi: {ha: {cam: {T: <g />}}, batDat: {an: false}},
    nguoi: {ha: {tayT: [[0, 55], [1.4, 5]], tayP: [[0, 55], [1.4, 8]], run: [[0.8, 2.9]], bieu: 'so'}, dong: {nhin: 1, tayP: 58}}}),
  dungNoi({neo: 'Cô, tôi nói', ten: 'Đồng hỏi ai viết canh thiếp', tam: [DONG, HA], phong: [1.22, 1.32],
    nguoi: {dong: {noi: ['Cô, tôi nói', 'Cô viết tờ này à?'], nhin: 1, bieu: 'dutKhoat', tayP: 58}, ha: {nhin: -1, bieu: 'so'}}}),
  canMat({neo: 'Cô Hà không nói', ten: 'cô Hà im lặng', ai: HA, phong: [1.9, 2.02],
    nguoi: {ha: {bieu: 'buon', nhin: -1}}}),
  dungNoi({neo: 'Cô quỳ xuống', ten: 'cô Hà quỳ xuống giữa sân', tam: [DONG, HA], phong: [1.05, 1.12],
    doi: {ha: {tu: 'quy', y: Y}}, giua: <HaiTayChongDat />,
    nguoi: {ha: {cui: 0.65, nhinY: 0.85, bieu: 'buon'}, dong: {nhin: 1, bieu: 'so'}}}),
  dungNoi({neo: 'Giữa sân đất, trước mặt tôi', ten: 'quỳ trước mặt Đồng hai tay chống đất', tam: [DONG, HA], phong: [1.02, 1.1], giua: <HaiTayChongDat />,
    nguoi: {ha: {cui: 0.88, nhinY: 0.95, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
  hoiUc({kieu: 'bong', neo: 'Giữa sân đất, trước mặt tôi', lech: 4.3, ten: 'người đã đón nuôi và nấu cháo', quanh: DONG, dx: 240, dy: -220, r: 185, tam: [DONG, HA], phong: [1.08, 1.15],
    noi: <CoHaChao />, giua: <HaiTayChongDat />, nguoi: {ha: {cui: 0.88, nhinY: 0.95, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
  canMat({neo: 'Cô nợ, cô nói', ten: 'cô Hà thú nhận món nợ', ai: HA, phong: [1.95, 2.08],
    nguoi: {ha: {noi: ['Cô nợ, cô nói', 'Cô nợ họ'], bieu: 'buon', nhin: -1}}}),
  hoiUc({kieu: 'bong', neo: 'Hồi ấy cô đánh bài', ten: 'nợ hai mươi triệu vì đánh bài', quanh: HA, dx: -260, dy: -220, r: 185, tam: [DONG, HA], phong: [1.12, 1.18],
    noi: <BienLaiNho />, nguoi: {ha: {noi: ['Hồi ấy cô đánh bài'], bieu: 'so', cui: 0.6}, dong: {nhin: 1}}}),
  canMat({neo: 'Nhà họ Tần nói', ten: 'nhà Tần hứa trả nợ giùm', ai: HA, phong: [1.95, 2.08],
    nguoi: {ha: {noi: ['Nhà họ Tần nói', 'Họ chỉ cần ngày sinh con'], bieu: 'lo', nhin: -1}}}),
  dungNoi({neo: 'Họ nói, chỉ là xem', ten: 'chỉ xem tuổi, nói không làm hại', tam: [DONG, HA], phong: [1.15, 1.25],
    nguoi: {ha: {noi: ['Họ nói, chỉ là xem', 'Họ còn nói, không làm hại gì'], bieu: 'buon', cui: 0.55}, dong: {nhin: 1, bieu: 'lo'}}}),
  canMat({neo: 'Cô ngẩng lên', ten: 'cô ngẩng lên nước mắt lấm đất', ai: HA, phong: [2.0, 2.14],
    nguoi: {ha: {bieu: 'buon', nhin: -1, nhinY: -0.25, cui: [[0, 0.65], [0.8, 0.1]]}}, them: [ThemNuocMatHa]}),
  canMat({neo: 'Cô tin họ, Đồng à', ten: 'cô ngu vì đã tin họ', ai: HA, phong: [2.0, 2.14],
    nguoi: {ha: {noi: ['Cô tin họ, Đồng à', 'Cô ngu, cô đã tin họ đấy'], bieu: 'buon', nhin: -1}}, them: [ThemNuocMatHa]}),
  dungNoi({neo: 'Đến khi cha con mất', ten: 'đến khi cha mất mới hiểu', tam: [DONG, HA], phong: [1.15, 1.25],
    nguoi: {ha: {noi: ['Đến khi cha con mất', 'Hiểu họ cần ngày sinh con để làm gì'], bieu: 'buon', cui: 0.6}, dong: {nhin: 1, bieu: 'buon'}}}),
  hoiUc({kieu: 'bong', neo: 'Cô sợ quá, cô đưa con đi', ten: 'vì sợ nên đưa Đồng rời trấn', quanh: HA, dx: -260, dy: -220, r: 185, tam: [DONG, HA], phong: [1.1, 1.17],
    noi: <CoHaDanDi />, nguoi: {ha: {noi: [['Cô sợ quá, cô đưa con đi', 0, -3.8]], bieu: 'buon', cui: 0.6}, dong: {nhin: 1}}}),
  hoiUc({kieu: 'bong', neo: 'Cô sợ quá, cô đưa con đi', lech: 3.8, ten: 'mỗi năm vẫn nhận tiền vì sợ', quanh: HA, dx: -260, dy: -220, r: 185, tam: [DONG, HA], phong: [1.13, 1.2],
    noi: <BienLaiNho />, nguoi: {ha: {noi: [['Cô sợ quá, cô đưa con đi', 3.8, 0]], bieu: 'buon', cui: 0.6}, dong: {nhin: 1, bieu: 'lo'}}}),
  dungNoi({neo: 'Họ cần ngày sinh của con', ten: 'Đồng hỏi họ cần ngày sinh làm gì', tam: [DONG, HA], phong: [1.22, 1.34], cang: true,
    nguoi: {dong: {noi: ['Họ cần ngày sinh của con để làm gì hả cô?'], nhin: 1, bieu: 'dutKhoat', tayP: 58}, ha: {nhin: -1, bieu: 'so'}}}),
  canMat({neo: 'Cô Hà nhắm mắt', ten: 'cô Hà nhắm mắt', ai: HA, phong: [1.95, 2.05],
    nguoi: {ha: {bieu: 'nham', nhin: -1}}}),
  dungNoi({neo: 'Mười năm trước, cô nói', ten: 'mười năm trước đã chọn một người', tam: [DONG, HA], phong: [1.15, 1.24],
    nguoi: {ha: {noi: ['Mười năm trước, cô nói'], bieu: 'buon', cui: 0.5}, dong: {nhin: 1}}}),
  hoiUc({kieu: 'bong', neo: 'Một cô hầu trong phủ', ten: 'cô hầu Kiều Hạnh có ngày sinh khớp', quanh: HA, dx: -270, dy: -220, r: 185, tam: [DONG, HA], phong: [1.12, 1.18],
    noi: <HanhBong />, nguoi: {ha: {noi: ['Một cô hầu trong phủ', 'Con bé Kiều Hạnh', 'Ngày sinh khớp'], bieu: 'buon'}, dong: {nhin: 1, bieu: 'lo'}}}),
  hoiUc({kieu: 'khung', neo: 'Họ làm lễ, nhưng hỏng', ten: 'lễ hỏng, Kiều Hạnh chìm dưới hồ', nenKy: NEN_SONG, canh: <HanhBenHo />, tam: [1150, 650], phong: [1.0, 1.1]}),
  dungNoi({neo: 'Họ bảo nó dại dột', ten: 'Đồng lặng đi khi nghe tên Kiều Hạnh', tam: [DONG, HA], phong: [1.16, 1.26],
    nguoi: {ha: {noi: ['Họ bảo nó dại dột'], bieu: 'buon'}, dong: {nhin: 1, bieu: 'so'}}}),
  hoiUc({kieu: 'khung', neo: 'Cô gái hầu trong phủ Tần', ten: 'cha từng kể Kiều Hạnh với bác Lương', nenKy: 'kho/nen/nen-tiem-hang-ma-dem.webp', canh: <ChaVaLuong />, tam: [960, 650], phong: [1.0, 1.08]}),
  canMat({neo: 'Cô gái hầu trong phủ Tần', lech: 3.8, ten: 'Đồng nhớ lời cha kể rất khẽ', ai: DONG, phong: [1.95, 2.08],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}}),
  canMat({neo: 'Lễ hỏng, cô Hà nói', ten: 'lễ hỏng nên cần người khác', ai: HA, phong: [1.95, 2.08],
    nguoi: {ha: {noi: ['Lễ hỏng, cô Hà nói'], bieu: 'buon', nhin: -1}}}),
  dungNoi({neo: 'Họ nhớ ngày sinh con', ten: 'họ nhớ ngày sinh cô đã đưa', tam: [DONG, HA], phong: [1.15, 1.24],
    nguoi: {ha: {noi: ['Họ nhớ ngày sinh con cô đã đưa'], bieu: 'buon', cui: 0.55}, dong: {nhin: 1, bieu: 'so'}}}),
  hoiUc({kieu: 'khung', neo: 'Cha con biết', ten: 'cha biết rồi đi tìm nhà họ Tần', nenKy: 'kho/nen/nen-san-dinh-dem.webp', canh: <ChaDiTim />, tam: [960, 650], phong: [1.0, 1.1]}),
  dungNoi({neo: 'Tôi chờ cô nói tiếp', ten: 'Đồng chờ nhưng cô không nói', tam: [DONG, HA], phong: [1.12, 1.2],
    nguoi: {ha: {bieu: 'buon', cui: 0.75}, dong: {nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Cô gục đầu xuống đất', ten: 'cô gục đầu thở khó nhọc', tam: [DONG, HA], phong: [1.08, 1.16], giua: <HaiTayChongDat />,
    nguoi: {ha: {cui: 1, nhinY: 1, run: true, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Tôi không đỡ cô dậy', ten: 'Đồng không đỡ cũng không bỏ đi', tam: [DONG, HA], phong: [1.03, 1.1], giua: <HaiTayChongDat />,
    nguoi: {ha: {cui: 1, nhinY: 1, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
  canMat({neo: 'Tôi đứng đó, giữa sân', ten: 'không thể hận không thể tha', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.65}}}),
  dungNoi({neo: 'Tôi đứng đó, giữa sân', lech: 4.0, ten: 'cũng không thể bỏ mặc cô', tam: [DONG, HA], phong: [1.08, 1.18], giua: <HaiTayChongDat />, chuyen: {ra: 'den', dai: 0.8},
    nguoi: {ha: {cui: 1, nhinY: 1, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
];
export const Canh16: React.FC = () => <CanhNhip dan={DAN16} nhip={NHIP16} mo={[false, false]} />;

// ======================================================================== cảnh 17: bờ sông sương, chùm chìa khóa phủ Tần
const DAN17: DanCanh = {
  nen: NEN_SONG, gio: 'dem', loc: 'blur(1.4px) brightness(1.38) saturate(0.55) contrast(0.9)', y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 420, lat: true, h: 1, cam: {P: 'canhThiepMo'}},
    luong: {vai: 'dv-ong-cu', x: 1800, h: -1, an: true, cam: {P: <ChumChiaKhoa lac={6} />, T: <g />}},
  },
  vat: {
    cua: {C: CuaSauPhu, x: 1650, y: Y, an: true},
    thanCay: {C: ThanCay, x: 160, y: Y + 40, truoc: true},
  },
};

// @@canh 17
export const NHIP17: Nhip[] = [
  diQua({neo: 'Rạng sáng hôm sau', ten: 'Đồng đi dọc bờ sông trong sương', tam: [600, 700], tam1: [900, 700], phong: [1.0, 1.06],
    nguoi: {dong: {di: {x: 900, tu: 0.1, den: 4.5}, nhin: 1, bieu: 'buon'}}, them: [ThemSuong]}),
  dungNoi({neo: 'Sương mù dày đặc', ten: 'sương phủ mặt sông trắng đục', an: [DONG], tam: [960, 540], tam1: [1200, 500], phong: [1.05, 1.16], them: [ThemSuong]}),
  dungNoi({neo: 'Từ phía xa, tôi thấy', ten: 'bóng lưng còng của bác Lương', tam: [1200, 650], phong: [1.08, 1.18],
    doi: {luong: {an: false, x: 1750, y: 960, s: 0.78}}, nguoi: {luong: {di: {x: 1400, tu: 0.2, den: 4.3}, nhin: -1, bieu: 'buon'}, dong: {nhin: 1, bieu: 'lo'}}, them: [ThemSuong]}),
  dungNoi({neo: 'Bác vừa bước ra', ten: 'bác bước ra từ cửa sau phủ Tần', tam: [1450, 650], phong: [1.12, 1.2],
    doi: {cua: {an: false}, luong: {x: 1580, y: Y, s: 1.0}, dong: {x: 500}}, nguoi: {luong: {di: {x: 1450, tu: 0.3, den: 2.8}, nhin: -1, liec: [[0, -1], [0.9, 1], [1.8, -1]], bieu: 'lo'}, dong: {nhin: 1}}, them: [ThemSuong]}),
  dungNoi({neo: 'Bác vừa bước ra', lech: 3.4, ten: 'đóng cửa khẽ rồi lẩn vào hẻm', tam: [1150, 660], tam1: [1000, 660], phong: [1.06, 1.14],
    nguoi: {luong: {di: {x: 1100, tu: 0.1, den: 3.2}, nhin: -1, bieu: 'lo'}, dong: {nhin: 1}}, them: [ThemSuong]}),
  dungNoi({neo: 'Tôi núp sau thân cây', ten: 'Đồng núp sau thân cây', tam: [DONG, LUONG], phong: [1.08, 1.15],
    doi: {dong: {tu: 'xom', x: 250, y: Y}}, nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [ThemSuong]}),
  dungNoi({neo: 'Bác đi ngang chỗ tôi', ten: 'bác đi ngang mặt tái vạt áo phồng', tam: [800, 680], tam1: [650, 680], phong: [1.08, 1.17],
    doi: {luong: {x: 1100, y: 975, s: 0.9, cam: {T: <GoVai />}}},
    nguoi: {luong: {di: {x: 200, tu: 0.1, den: 4.4, ra: true}, nhin: -1, nhinY: 0.2, bieu: 'buon'}, dong: {nhin: 1, bieu: 'so'}}, them: [ThemSuong]}),
  canVat({neo: 'Chùm chìa khóa', ten: 'bác có chùm chìa khóa phủ Tần', nen: NEN_SONG, phong: [1.0, 1.1], cang: true,
    vat: [{loai: 'node', node: <ChiaKhoaCan />}], them: [ThemSuong, {loai: 'mach', nhip: 36}]}),
  canMat({neo: 'Một cơn lạnh chạy dọc', ten: 'cơn lạnh chạy dọc sống lưng', ai: DONG, phong: [2.0, 2.2], cang: true,
    nguoi: {dong: {bieu: 'so', giat: [0], run: true, moHoi: true, nhin: 1}}, them: [ThemSuong]}),
  hoiUc({kieu: 'bong', neo: 'Hóa ra từ đầu đến cuối', ten: 'người Đồng tin cũng có chìa nhà Tần', quanh: DONG, dx: 270, dy: -220, r: 185, tam: [DONG], phong: [1.16, 1.22],
    noi: <KyUcLuong />, nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [ThemSuong]}),
  canMat({neo: 'Hóa ra từ đầu đến cuối', lech: 4.3, ten: 'niềm tin duy nhất cũng rung chuyển', ai: DONG, phong: [2.0, 2.2], cang: true, chuyen: {ra: 'den', dai: 0.75},
    nguoi: {dong: {bieu: 'so', run: true, nhin: 1}}, them: [ThemSuong, {loai: 'mach', nhip: 32}]}),
];
export const Canh17: React.FC = () => <CanhNhip dan={DAN17} nhip={NHIP17} mo={[false, false]} />;

// ======================================================================== cảnh 18: bác Lương viết trên đất, trao chìa canh ba
const DAN18: DanCanh = {
  ...TIEM_NGAY, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 200, lat: true, h: 1},
    luong: {vai: 'dv-ong-cu', x: 1900, h: -1, an: true},
  },
  vat: {bacThem: {C: BacThem, x: 650, y: Y}},
};

// @@canh 18
export const NHIP18: Nhip[] = [
  diQua({neo: 'Tôi về tiệm trước', ten: 'Đồng về tiệm trước', tam: [600, 700], tam1: [750, 700], phong: [1.0, 1.06],
    nguoi: {dong: {di: {x: 650, tu: 0.05, den: 0.95}, nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Tôi ngồi xuống bậc cửa', ten: 'ngồi bậc cửa chờ bác Lương', tam: [DONG], phong: [1.14, 1.22],
    doi: {dong: {tu: 'ngoi', x: 650, y: Y}}, nguoi: {dong: {nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Một lúc sau, bác Lương về', ten: 'bác Lương trở về', tam: [DONG, LUONG], phong: [1.0, 1.08],
    nguoi: {luong: {di: {x: 1250, tu: 0.1, den: 1.55, vao: true}, nhin: -1, bieu: 'buon'}, dong: {nhin: 1}}}),
  dungNoi({neo: 'Bác đứng trước mặt tôi', ten: 'hai người im lặng nhìn nhau', tam: [DONG, LUONG], phong: [1.14, 1.23],
    nguoi: {luong: {nhin: -1, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
  canMat({neo: 'Chắc bác đã đoán ra', ten: 'bác đoán ra rồi không chối', ai: LUONG, phong: [1.9, 2.04],
    nguoi: {luong: {bieu: 'buon', nhin: -1, cui: 0.18}}}),
  dungNoi({neo: 'Bác chỉ cúi xuống', ten: 'bác ngồi xổm nhặt cành tre', tam: [DONG, LUONG], phong: [1.04, 1.12],
    doi: {luong: {tu: 'xom', x: 1200, y: Y, cam: {P: <CanhTreKho />}}},
    nguoi: {luong: {tayP: [[0, 8], [1.0, 55]], nhinY: 0.9, cui: 0.5, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
  canVat({neo: 'Bác chỉ cúi xuống', lech: 4.0, ten: 'từng nét chữ run trên đất bụi', nen: NEN_TIEM, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <ChuTrenDat />}]}),
  canVat({neo: 'Bác chỉ cúi xuống', lech: 7.0, ten: 'Đồng đọc Cha con tự đốt', nen: NEN_TIEM, phong: [1.04, 1.12], cang: true,
    vat: [{loai: 'node', node: <ChuTrenDat />}], them: [{loai: 'mach', tu: 'Tôi đọc', nhip: 34}]}),
  dungNoi({neo: 'Bác Lương không giải thích', ten: 'bác không giải thích thêm', tam: [DONG, LUONG], phong: [1.08, 1.16],
    nguoi: {luong: {nhinY: 0.85, bieu: 'buon'}, dong: {nhin: 1, bieu: 'so'}}}),
  canVat({neo: 'Bác đứng dậy, móc từ trong vạt áo', ten: 'bác đặt chìa đồng vào tay Đồng', nen: NEN_TIEM, phong: [1.0, 1.08],
    doi: {luong: {tu: 'dung', y: Y, cam: {P: <ChiaDong />}}}, vat: [{loai: 'node', node: <TraoChiaCan />}]}),
  canVat({neo: 'Bác đứng dậy, móc từ trong vạt áo', lech: 3.7, ten: 'chìa trong tay và ba ngón chỉ canh ba', nen: NEN_TIEM, phong: [1.0, 1.08],
    doi: {dong: {cam: {P: <ChiaDong />}}, luong: {cam: {P: <g />}}}, vat: [{loai: 'node', node: <ChiaVaBaNgon />}]}),
  canMat({neo: 'Tôi hiểu: canh ba', ten: 'Đồng hiểu canh ba và bác có chìa', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1, nhinY: 0.55}}}),
  dungNoi({neo: 'Bác canh kho giùm', ten: 'bác canh kho để ở gần thứ trong kho', tam: [DONG, LUONG], phong: [1.08, 1.2], chuyen: {ra: 'den', dai: 0.85},
    nguoi: {luong: {nhin: 1, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}}),
];
export const Canh18: React.FC = () => <CanhNhip dan={DAN18} nhip={NHIP18} mo={[false, false]} />;
