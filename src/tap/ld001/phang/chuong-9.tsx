// Chương 9 ld001 bản nét phẳng: cảnh 32–37, quản gia khai, ông Tần bị đưa đi, cô Hà trong bệnh viện,
// Kiều Hạnh lạy cha, đốt nửa chiếc kiệu tiễn cha và lời kết để cửa tiệm hé sáng.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {Den, Lua, Tro} from '../../../hoat-hinh/hieu-ung';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {BanTayCan} from '../../../hoat-hinh/phang/ban-tay';
import {GheGo, GiayGiayTheu, ManhGiayChay, QuyenSo} from '../../../hoat-hinh/phang/dao-cu';
import {CanhNhip, useNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {DoCode} from '../../../hoat-hinh/phang/do-code';
import './vai-ld001';

const DONG = 'dong';
const LUONG = 'luong';
const TAN = 'tan';
const HA = 'ha';
const HANH = 'hanh';
const CHA = 'cha';
const QG = 'qg';
const CA = 'ca';
const KIEU = 'kieu';
const Y = 1030;

const NEN_DON = 'don-cong-an';
const NEN_PHO = 'pho-tran';
const NEN_BV = 'benh-vien';
const NEN_TIEM = 'tiem-chay';
const NEN_SAN_TIEC = 'san-tiec';
const NEN_RUNG = 'rung';

const DON_SOM = {nen: NEN_DON, gio: 'dem' as const};
const PHO_NGAY = {nen: NEN_PHO, gio: 'ngay' as const};
const TIEM_NGAY = {nen: NEN_TIEM, gio: 'ngay' as const};
const BV_DEM = {nen: NEN_BV, gio: 'dem' as const};
const BV_SANG = {nen: NEN_BV, gio: 'ngay' as const};
const TIEM_DEM = {nen: NEN_TIEM, gio: 'dem' as const};

const hien = (frame: number, tu: number, dai = 20) => interpolate(frame, [tu, tu + dai], [0, 1], {...clamp, easing: ease});

// ---------------------------------------------------------------- cảnh 32: hồi ức đêm cưới, đồn công an và quyển sổ bìa da
const HoiUcDamCuoi: React.FC<{datTay?: boolean; damDong?: boolean}> = ({datTay = false, damDong = false}) => (
  <>
    <DoCode ten="kieuHoa" x={1280} y={Y} cao={600} bong={760} />
    <Lua x={1280} y={910} rong={210} mau="trang" muc={0.85} seed="lua-trang-c32" />
    <NguoiPhang x={240} y={945} s={0.72} vai="dv-dan-lang-nam" seed="dl-c32-1" bieu={[[0, 'so']]} nhin={1} />
    <NguoiPhang x={460} y={945} s={0.7} vai="dv-dan-lang-nu" seed="dl-c32-2" bieu={[[0, 'so']]} nhin={1} />
    <NguoiPhang x={1690} y={945} s={0.7} vai="dv-ba-cu" seed="dl-c32-3" bieu={[[0, 'so']]} nhin={-1} />
    {!damDong ? (
      <>
        <NguoiPhang x={datTay ? 760 : 940} y={Y} s={1.18} vai="ld001-hanh-ma" seed="hanh-ma-c32" lat={!datTay} quay={datTay ? -0.45 : -0.5} nhin={datTay ? -1 : 1} tayT={datTay ? 65 : 22} tayP={20} bieu={[[0, 'buon']]} />
        {datTay ? <NguoiPhang x={450} y={Y} s={1.18} vai="ld001-cau-tan" ma={0.65} seed="cau-tan-c32" quay={0.45} nhin={1} tayP={65} bieu={[[0, 'thuong']]} /> : null}
      </>
    ) : null}
  </>
);

// Quản gia thấy cô gái ướt đẫm đi ngang, để lại vệt nước trên gạch.
const HoiUcHanhDiNgang: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 120], [1500, 420], {...clamp, easing: ease});
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const px = 1500 - k * 190;
          return px > x ? <ellipse key={k} cx={px} cy={Y - 4} rx={44} ry={12} fill="#7494b0" opacity={0.6} /> : null;
        })}
      </svg>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {[0, 1, 2].map((k) => <ellipse key={k} cx={x + 40 + k * 22} cy={Y - 120 + ((f * 5 + k * 31) % 120)} rx={6} ry={11} fill="#8fb3cc" opacity={0.7} />)}
      </svg>
      <NguoiPhang x={x} y={Y} s={1.15} vai="ld001-hanh-ma" seed="hanh-ngang-c32" lat quay={-0.5} nhin={-1} bieu={[[0, 'buon']]} />
      <NguoiPhang x={260} y={Y} s={1.0} vai="dv-quan-gia" seed="qg-thay-c32" quay={0.4} nhin={1} tayP={80} run={[[0, 200]]} bieu={[[0, 'haHoc']]} />
    </>
  );
};

const HoiUcPhoDon: React.FC = () => (
  <>
    <NguoiPhang x={460} y={Y} s={1.15} vai="dv-dan-lang-nam" seed="pho-c32-1" quay={0.4} nhin={1} noi={[[10, 65]]} bieu={[[0, 'lo']]} />
    <NguoiPhang x={920} y={Y} s={1.15} vai="dv-dan-lang-nu" seed="pho-c32-2" quay={-0.3} nhin={-1} bieu={[[0, 'so']]} />
    <NguoiPhang x={1380} y={Y} s={1.15} vai="dv-ba-cu" seed="pho-c32-3" quay={-0.45} nhin={-1} bieu={[[0, 'lo']]} />
  </>
);

const HoiUcDemHanY: React.FC = () => (
  <>
    <Lua x={700} y={840} rong={280} muc={1.0} seed="han-y-c32-1" />
    <Lua x={1150} y={820} rong={320} muc={1.1} seed="han-y-c32-2" />
    <Tro so={34} seed="han-y-tro-c32" vung={[350, 150, 1550, 900]} mau="rgba(255,180,100,0.85)" />
    <NguoiPhang x={960} y={Y} s={1.1} vai="dv-dan-ong-gay" ma={0.45} seed="cha-han-y-c32" bieu={[[0, 'buon']]} />
  </>
);

const BanDon: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
    <rect x={-230} y={-225} width={460} height={38} rx={5} fill="#5c422c" />
    <rect x={-200} y={-187} width={30} height={187} fill="#3f2c1d" />
    <rect x={170} y={-187} width={30} height={187} fill="#3f2c1d" />
    <g transform="translate(-40 -225) scale(1.05)"><QuyenSo mo={1} /></g>
  </g>
);

const AnhBinhMinhDon: Them = {
  loai: 'den', x: 1220, y: 310, r: 620, mau: 'rgba(170,195,235,0.45)', muc: 0.36, seed: 'binh-minh-don',
};

// Trang sổ bìa da viết bằng code: toàn bộ dòng chữ đều lấy từ kịch bản và hiện dần theo câu kể.
const SoBiaDaCan: React.FC<{nhanDong?: boolean}> = ({nhanDong = false}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a0 = atCanh('Sổ ghi khoản tiền trả');
  const a4 = atCanh('Cuối cùng là một dòng');
  const d1 = hien(f, a0 + 6, 22);
  const d2 = hien(f, a0 + 44, 22);
  const d3 = hien(f, a0 + 88, 22);
  const d3b = hien(f, a0 + 132, 22);
  const d4 = hien(f, a4 + 8, 26);
  const sang = nhanDong ? hien(f, a4 + 14, 20) : 0;
  const dongStyle = (p: number): React.CSSProperties => ({
    opacity: p > 0 ? 1 : 0,
    clipPath: `inset(-12% ${100 - p * 100}% -12% 0)`,
  });
  return (
    <div style={{position: 'absolute', left: 260, top: 110, width: 1400, height: 860, rotate: '-1deg', background: '#3b2416', border: '10px solid #1b1414', borderRadius: 12, boxShadow: '0 28px 70px rgba(0,0,0,0.65)', padding: 34, boxSizing: 'border-box'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', display: 'flex', background: 'linear-gradient(170deg, #f2e7cb, #dfd0aa)', border: '6px solid #1b1414', borderRadius: 6, fontFamily: chuTay, color: '#211a16'}}>
        <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: 16, translate: '-50% 0', background: 'linear-gradient(90deg, rgba(0,0,0,0.18), rgba(0,0,0,0.03), rgba(0,0,0,0.22))'}} />
        <div style={{flex: 1, padding: '68px 64px', boxSizing: 'border-box'}}>
          <div style={{fontSize: 58, fontWeight: 700, marginBottom: 42, color: '#4c3828', ...dongStyle(d1)}}>Sổ chi phủ Tần</div>
          <div style={{fontSize: 54, fontWeight: 600, lineHeight: 1.4, marginBottom: 30, ...dongStyle(d1)}}>• Khoản trả thầy Thạch</div>
          <div style={{fontSize: 54, fontWeight: 600, lineHeight: 1.4, marginBottom: 30, ...dongStyle(d2)}}>• Khoản gửi cô Hà</div>
          <div style={{fontSize: 54, fontWeight: 600, lineHeight: 1.4, marginBottom: 30, ...dongStyle(d3)}}>• Khoản giữ miệng bác Lương</div>
          <div style={{fontSize: 54, fontWeight: 600, lineHeight: 1.4, ...dongStyle(d3b)}}>• Dàn xếp phía cô hầu Kiều Hạnh</div>
        </div>
        <div style={{flex: 1, padding: '165px 64px', boxSizing: 'border-box'}}>
          <div style={{height: 4, background: 'rgba(90,70,50,0.28)', marginBottom: 60}} />
          <div style={{fontSize: 60, fontWeight: 700, lineHeight: 1.45, color: `rgb(${33 + 142 * sang}, ${26 - 6 * sang}, ${22 - 4 * sang})`, ...dongStyle(d4)}}>
            ngày hai mươi tư tháng chín, chìm
          </div>
          <div style={{height: 4, background: 'rgba(90,70,50,0.28)', marginTop: 48}} />
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- cảnh 33: xe công an, tay quấn băng, thầy Thạch
const XeCongAn: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
    {/* đèn hiệu xanh đỏ trên nóc */}
    <rect x={-52} y={-292} width={52} height={24} rx={5} fill="#2f7bff" />
    <rect x={0} y={-292} width={52} height={24} rx={5} fill="#d62839" />
    {/* thân xe công an nét phẳng */}
    <path d="M -390 -45 L -382 -140 L -250 -162 L -165 -268 L 160 -268 L 285 -160 L 388 -142 L 395 -45 Z" fill="#eceee9" />
    <path d="M -392 -95 L 392 -95 L 395 -45 L -390 -45 Z" fill="#3a5943" />
    <rect x={-125} y={-132} width={250} height={26} rx={4} fill="#b3262b" strokeWidth={4} />
    {/* cửa kính tối, chừa ô sáng nhẹ */}
    <path d="M -150 -248 L 15 -248 L 15 -162 L -215 -162 Z" fill="#23303d" />
    <path d="M 35 -248 L 145 -248 L 245 -162 L 35 -162 Z" fill="#23303d" />
    <path d="M -386 -125 L -355 -125 L -355 -103 L -388 -103 Z" fill="#f3dd8a" strokeWidth={4} />
    {/* hai bánh xe */}
    {[-235, 235].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-44} r={54} fill="#25272c" />
        <circle cx={cx} cy={-44} r={26} fill="#9ca2aa" strokeWidth={5} />
      </g>
    ))}
  </g>
);

const TayTanQuanBang: React.FC = () => (
  <BanTayCan x={960} y={560} s={0.85} xoay={-8} dang="xoe" da="#f5d5b8" mauTay="#3b3b44" seed="tay-tan-bang">
    {/* dải băng trắng quấn quanh lòng bàn tay, vết bỏng đen thẫm thấm ra ngoài */}
    <path d="M -96 -60 Q 0 -90 96 -60 L 96 70 Q 0 100 -96 70 Z" fill="#ebe6da" stroke="#1b1414" strokeWidth={7} strokeLinejoin="round" />
    <path d="M -94 -30 Q 0 -56 94 -30 M -94 4 Q 0 -22 94 4 M -94 38 Q 0 12 94 38" stroke="#c9c0ad" strokeWidth={6} fill="none" strokeLinecap="round" />
    <ellipse cx={14} cy={4} rx={44} ry={32} fill="#2a1f1c" opacity={0.85} />
    <ellipse cx={4} cy={14} rx={24} ry={18} fill="#3c2b26" opacity={0.8} />
  </BanTayCan>
);

// Khung bên trong khoang sau xe công an: thấy phố chạy qua cửa kính khi ông Tần nhìn thẳng rồi quay đầu nhìn tiệm cũ.
const TrongXeCongAn: React.FC<{quayDau?: boolean}> = ({quayDau = false}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const chay = (f * 14) % 960;
  const q = quayDau ? interpolate(f, [dur * 0.22, dur * 0.78], [-0.08, -0.78], {...clamp, easing: ease}) : -0.05;
  const n = quayDau ? interpolate(f, [dur * 0.22, dur * 0.78], [0, -1], {...clamp, easing: ease}) : 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#1b2026'}}>
      {/* cảnh phố lướt qua cửa kính sau */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={0} width={1920} height={540} fill="#9cb0be" />
        <rect x={0} y={540} width={1920} height={540} fill="#62686e" />
        {[0, 1, 2, 3].map((k) => (
          <g key={k} transform={`translate(${1920 - chay - k * 540} 0)`}>
            <rect x={0} y={140} width={360} height={410} fill={k % 2 ? '#595551' : '#4a4744'} stroke="#1b1414" strokeWidth={8} />
            <rect x={60} y={240} width={220} height={310} fill="#2a2826" />
          </g>
        ))}
        {/* khung cửa xe công an và tựa đầu ghế sau */}
        <path fillRule="evenodd" fill="#23282e" stroke="#1b1414" strokeWidth={12}
          d="M 0 0 H 1920 V 1080 H 0 Z M 230 110 H 1690 Q 1740 110 1740 160 V 640 Q 1740 690 1690 690 H 230 Q 180 690 180 640 V 160 Q 180 110 230 110 Z" />
        <rect x={280} y={110} width={34} height={580} fill="#1b1f24" stroke="#1b1414" strokeWidth={8} />
        <rect x={1440} y={110} width={34} height={580} fill="#1b1f24" stroke="#1b1414" strokeWidth={8} />
        <rect x={660} y={540} width={600} height={540} rx={45} fill="#2f353d" stroke="#1b1414" strokeWidth={10} />
      </svg>
      <NguoiPhang x={960} y={1040} s={1.55} vai="ld001-ong-tan" tu="ngoi" seed="tan-trong-xe" quay={q} nhin={n} bieu={[[0, 'buon']]} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <rect x={0} y={840} width={1920} height={240} fill="#1b1f24" stroke="#1b1414" strokeWidth={10} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- cảnh 34: bệnh viện, cô Hà tay liệt, môi lệch
const GiuongBenh: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
    <rect x={-320} y={-230} width={22} height={230} rx={4} fill="#8b959e" />
    <rect x={298} y={-270} width={22} height={270} rx={4} fill="#8b959e" />
    <rect x={-320} y={-110} width={640} height={36} rx={6} fill="#a4aeb7" />
    <rect x={-310} y={-150} width={620} height={46} rx={10} fill="#e5e9ec" />
    {/* gối ở bên trái, chăn phủ phần thân phải */}
    <rect x={-292} y={-174} width={118} height={32} rx={14} fill="#f2f4f6" strokeWidth={5} />
    <path d="M -90 -150 L 300 -150 L 300 -98 L -90 -98 Z" fill="#9fb6c7" />
  </g>
);

// Cận tay phải cô Hà buông thõng liệt khỏi mép giường bệnh.
const TayCoHaLiet: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={1920} height={430} fill="#e5e9ec" stroke="#1b1414" strokeWidth={10} />
      <rect x={0} y={420} width={1920} height={95} fill="#a4aeb7" stroke="#1b1414" strokeWidth={10} />
    </svg>
    <BanTayCan x={960} y={640} s={0.7} xoay={176} dang="cham" da="#d9a77f" mauTay="#d9cfae" seed="tay-ha-liet" />
  </>
);

// Cận mặt cô Hà trên gối bệnh viện: môi lệch sang một bên và nước mắt chảy xuống hai bên tai.
const MatCoHaBenhVien: React.FC<{nhinDong?: boolean; nhamGat?: boolean; sang?: boolean}> = ({nhinDong = false, nhamGat = false, sang = false}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const gat = nhamGat ? interpolate(f, [0, dur * 0.4, dur * 0.85], [0, 0.25, 0.08], {...clamp, easing: ease}) : 0;
  const q = nhinDong ? interpolate(f, [0, dur * 0.7], [-0.1, -0.7], {...clamp, easing: ease}) : -0.15;
  const n = nhinDong ? -0.9 : 0;
  const ny = nhinDong ? 0.1 : -0.7;
  return (
    <AbsoluteFill style={{backgroundColor: sang ? '#47555f' : '#18212b'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={110} width={1920} height={860} rx={60} fill="#dce3e7" stroke="#1b1414" strokeWidth={12} />
        <rect x={420} y={180} width={1080} height={720} rx={55} fill="#eef2f4" stroke="#1b1414" strokeWidth={10} />
      </svg>
      {/* cận mặt nằm trên gối: phóng to người, đầu ở giữa khung; gật đầu bằng cách hạ nhẹ */}
      <NguoiPhang x={960} y={1290 + gat * 40} s={2.5} vai="ld001-co-ha" seed="mat-ha-bv" quay={q} nhin={n} nhinY={ny} bieu={[[0, nhamGat ? 'nham' : 'buon']]} />
      {/* nước mắt chảy ngang xuống hai bên tai khi nằm ngửa */}
      {!nhamGat ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
          {[-1, 1].map((b, k) => {
            const p = ((f * 0.015 + k * 0.4) % 1);
            const x = 960 + b * (85 + p * 125);
            const y = 510 + p * 55;
            return <ellipse key={k} cx={x} cy={y} rx={12} ry={8} fill="#b9d9e8" opacity={Math.sin(Math.PI * p) * 0.85} />;
          })}
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- cảnh 35: đêm thứ tư trước tiệm, bác Lương, Kiều Hạnh
const TrangNonVaLa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {/* trăng non lưỡi liềm treo thấp */}
      <g transform="translate(1540 205) rotate(-18)">
        <path d="M 0 -55 A 55 55 0 1 0 0 55 A 42 52 0 1 1 0 -55 Z" fill="#f3ebc8" opacity={0.9} />
      </g>
      {/* lá khô lăn lóc trên nền gạch vỡ */}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const x = ((1920 - f * (2.6 + (k % 3) * 0.8) + k * 340) % 2100) - 90;
        const y = 945 + (k % 3) * 32 + Math.abs(Math.sin(f / 14 + k)) * -18;
        return <ellipse key={k} cx={x} cy={y} rx={14} ry={7} fill="#7a5e3d" stroke="#1b1414" strokeWidth={3} transform={`rotate(${f * 4 + k * 45} ${x} ${y})`} />;
      })}
    </svg>
  );
};
const ThemTrangLa: Them = {loai: 'C', C: TrangNonVaLa, lop: 'may'};

// Bậc cửa cao vừa tầm ngồi: mặt bậc ở 96 px, chân người ngồi thả xuống chạm nền.
const BacNgoi: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={7} strokeLinejoin="round">
    <rect x={-310} y={-96} width={620} height={96} rx={4} fill="#5e574e" />
    <path d="M -295 -80 H 295 M -295 -20 H 295" stroke="#998f82" strokeWidth={5} opacity={0.4} fill="none" />
  </g>
);

// Cận đôi chân trần bước trên mặt đường gạch ướt, để lại vệt nước nhỏ.
const ChanTranUotCan: React.FC = () => {
  const f = useCurrentFrame();
  const buoc = Math.abs(Math.sin(f / 14)) * 18;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #1b222c, #2f353d 55%, #3d3834)'}}>
      <svg width={1920} height={1080}>
        {[640, 790, 940].map((y) => <path key={y} d={`M 0 ${y} H 1920`} stroke="#1b1414" strokeWidth={6} opacity={0.45} />)}
        {/* hai vệt nước nhỏ in trên gạch */}
        <ellipse cx={720} cy={835} rx={78} ry={22} fill="#7494b0" opacity={0.55} />
        <ellipse cx={1140} cy={805} rx={78} ry={22} fill="#7494b0" opacity={0.55} />
        {/* gấu quần vải thô và bàn chân trần */}
        <g transform={`translate(720 ${790 - buoc})`}>
          <rect x={-48} y={-340} width={96} height={290} rx={12} fill="#6a5440" stroke="#1b1414" strokeWidth={8} />
          <ellipse cx={-12} cy={0} rx={68} ry={28} fill="#f5d5b8" stroke="#1b1414" strokeWidth={8} />
        </g>
        <g transform="translate(1140 790)">
          <rect x={-48} y={-340} width={96} height={290} rx={12} fill="#6a5440" stroke="#1b1414" strokeWidth={8} />
          <ellipse cx={-12} cy={0} rx={68} ry={28} fill="#f5d5b8" stroke="#1b1414" strokeWidth={8} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const VetNuocChan: React.FC = () => (
  <g>
    <ellipse cx={-30} cy={4} rx={36} ry={10} fill="#7494b0" opacity={0.58} />
    <ellipse cx={34} cy={8} rx={36} ry={10} fill="#7494b0" opacity={0.58} />
  </g>
);

const MoiRunLuong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <ellipse cx={960} cy={663} rx={17} ry={5 + Math.abs(Math.sin(f * 1.3)) * 8} fill="#5d1c1f" stroke="#1b1414" strokeWidth={5} />
    </svg>
  );
};
const ThemMoiRunLuong: Them = {loai: 'C', C: MoiRunLuong, lop: 'man'};

const NuocMatTrongSuot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {[875, 1045].map((x, k) => {
        const y = 545 + ((f * 1.4 + k * 56) % 135);
        const o = Math.sin(Math.PI * (((f * 1.4 + k * 56) % 135) / 135));
        return <path key={x} d={`M ${x} ${y - 22} Q ${x - 10} ${y} ${x} ${y + 12} Q ${x + 10} ${y} ${x} ${y - 22} Z`} fill="#d8eef8" opacity={o * 0.78} />;
      })}
    </svg>
  );
};
const ThemNuocMatSuot: Them = {loai: 'C', C: NuocMatTrongSuot, lop: 'man'};

// Bác Lương ôm Kiều Hạnh và cô tan thành làn hơi nước bay lên phía trăng non.
const BacOmHanhTan: React.FC<{lenTroi?: boolean}> = ({lenTroi = false}) => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const tan = lenTroi ? 1 : interpolate(f, [dur * 0.18, dur * 0.92], [0, 1], {...clamp, easing: ease});
  const bay = lenTroi ? interpolate(f, [0, dur], [0, 1], clamp) : 0;
  return (
    <>
      {!lenTroi ? (
        <>
          <NguoiPhang x={1080} y={Y} s={1.2} vai="dv-ong-cu" seed="luong-om-c35" quay={0.5} nhin={1} tayP={68} tayT={58} bieu={[[0, 'buon']]} />
          <div style={{opacity: Math.max(0, 1 - tan * 0.92)}}>
            <NguoiPhang x={1230} y={Y - tan * 45} s={1.2} vai="ld001-hanh-tho" seed="hanh-tan-c35" ma={tan * 0.9} quay={-0.45} nhin={-1} bieu={[[0, 'thuong']]} />
          </div>
        </>
      ) : null}
      {/* làn hơi nước mỏng bay lên phía mái nhà đổ và trăng non */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {Array.from({length: 14}, (_, k) => {
          const r = (s: string) => random(`hoi-${k}-${s}`);
          const y = 760 - (tan * 380 + bay * 520) * (0.4 + r('v') * 0.7) - k * 18;
          const x = 1230 + Math.sin(f / 16 + k) * 42 + bay * 220 + (r('x') - 0.5) * 140;
          const o = (lenTroi ? 0.42 : tan * 0.55) * (0.5 + 0.5 * Math.sin(f / 12 + k));
          return <ellipse key={k} cx={x} cy={y} rx={42 + r('r') * 55} ry={18 + r('q') * 22} fill="#dce6f0" opacity={o} style={{filter: 'blur(9px)'}} />;
        })}
      </svg>
    </>
  );
};

// Cận đôi giày giấy đặt trên bậc cửa cháy xém: cửa tối bên trái, mũi giày quay sang phải (ra ngoài).
const GiayQuayRaNgoai: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(90deg, #161414 0%, #2a2420 42%, #3a3739 100%)'}}>
    <svg width={1920} height={1080}>
      <rect x={0} y={760} width={1920} height={320} fill="#4c4742" stroke="#1b1414" strokeWidth={10} />
      <rect x={0} y={0} width={540} height={760} fill="#141111" stroke="#1b1414" strokeWidth={10} />
      <g transform="translate(960 725) scale(3.5)"><GiayGiayTheu doi /></g>
    </svg>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- cảnh 36: đốt nửa kiệu, tay cha đặt lên đầu, cha cười rồi tan vào lửa
const TayChaLenDau: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const ha = interpolate(f, [0, dur * 0.5], [-160, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #1a1b24, #282423)'}}>
      <div style={{position: 'absolute', left: 960, top: 1050, width: 0, height: 0, transform: 'scale(2.1)'}}>
        <NguoiPhang x={0} y={240} s={1} vai="dv-co-gai-tre" seed="dong-cui-c36" nhinY={0.6} bieu={[[0, 'buon']]} />
      </div>
      <div style={{opacity: 0.88}}>
        <BanTayCan x={960} y={440 + ha} s={0.7} xoay={180} dang="cham" da="#d9a77f" mauTay="#7d6a56" seed="tay-cha-len-dau" />
      </div>
    </AbsoluteFill>
  );
};

const AnhLuaMat: React.FC<{x?: number; y?: number}> = ({x = 960, y = 560}) => {
  const f = useCurrentFrame();
  return <Den x={x} y={y} r={420} mau="rgba(255,145,45,0.88)" muc={0.45 + 0.14 * Math.sin(f / 3)} seed="lua-mat-c36" />;
};

const ChaTanVaoLua: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const tan = interpolate(f, [0, dur * 0.42], [0, 1], {...clamp, easing: ease});
  const muc = interpolate(f, [dur * 0.55, dur], [1.15, 0.35], clamp);
  return (
    <>
      <g>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform={`translate(1020 ${Y})`}><GheGo lung="P" s={1.6} /></g>
        </svg>
        <div style={{opacity: Math.max(0, 1 - tan)}}>
          <NguoiPhang x={1020} y={Y - 96} s={1.2} vai="dv-dan-ong-gay" tu="ghe" ma={0.25 + tan * 0.65} seed="cha-tan-c36" quay={-0.45} nhin={-1} bieu={[[0, 'thuong']]} />
        </div>
      </g>
      <Lua x={1380} y={910} rong={280} muc={muc} seed="lua-kieu-tan-c36" />
      <Tro so={46} seed="tro-cha-tan-c36" vung={[880, 180, 1650, 920]} mau="rgba(255,185,95,0.9)" />
    </>
  );
};

const DongTroAm: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={5}>
    <path d="M -210 0 Q -90 -68 0 -74 Q 110 -66 210 0 Z" fill="#2c2725" />
    <path d="M -140 -12 Q -30 -52 95 -16" fill="none" stroke="#574b44" strokeWidth={6} opacity={0.65} />
    {[-85, -18, 45, 110].map((x, k) => (
      <ellipse key={k} cx={x} cy={-22 - (k % 2) * 14} rx={16} ry={6} fill="#ff6a1e" stroke="none" opacity={0.72} />
    ))}
  </g>
);

const NhatManhGiayTro: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const p = interpolate(f, [0, dur * 0.65], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #1b1715, #2b231e)'}}>
      <svg width={1920} height={1080}>
        <ellipse cx={960} cy={920} rx={580} ry={220} fill="#25201e" stroke="#1b1414" strokeWidth={9} />
        {[-180, -60, 70, 210].map((dx, k) => (
          <ellipse key={k} cx={960 + dx} cy={830 + (k % 2) * 35} rx={36} ry={12} fill="#ff6a1e" opacity={0.42} />
        ))}
      </svg>
      <BanTayCan x={760 + p * 120} y={680 - p * 40} s={0.8} xoay={-25} dang="cam" da="#f5d5b8" mauTay="#2e3452" seed="nhat-giay-tro">
        <g transform="translate(0 20) scale(3.2)">
          <ManhGiayChay chay={0.9} />
          <path d="M -2 -16 L 8 -26" stroke="#b3262b" strokeWidth={4} strokeLinecap="round" />
        </g>
      </BanTayCan>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- cảnh 37: mảnh giấy đỏ son, cửa tiệm hé sáng, lời kết yên
const ManhGiayDoSon: React.FC = () => (
  <BanTayCan x={960} y={640} s={0.95} xoay={6} dang="cam" da="#f5d5b8" mauTay="#2e3452" seed="giay-son-cuoi">
    <g transform="translate(0 30) scale(3.2)">
      <path d="M -28 0 L 28 0 L 24 -26 L 10 -34 L 2 -44 L -12 -32 L -24 -22 Z" fill="#9c2125" stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" />
      <path d="M -6 -10 Q 2 -20 12 -24" stroke="#e8493f" strokeWidth={4.5} strokeLinecap="round" />
    </g>
  </BanTayCan>
);

// Ánh sáng vàng ấm lọt qua khe cửa tiệm cháy đang hé mở mỗi đêm hàn y.
const CuaTiemHe: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    <polygon points="895,435 942,435 1090,940 830,940" fill="rgba(255,195,95,0.48)" />
    <rect x={896} y={435} width={44} height={470} fill="rgba(255,220,145,0.68)" />
  </svg>
);

const ThemCuaHe: Them = {loai: 'C', C: CuaTiemHe, lop: 'may'};

// ======================================================================== cảnh 32: quản gia khai ở đồn công an
const DAN32: DanCanh = {
  ...DON_SOM, y: Y, s: 1.2,
  nguoi: {
    qg: {vai: 'dv-quan-gia', x: 160, h: 1, bieu: 'lo', an: true, cam: {T: 'quyenSoDong', P: <g />}},
    ca: {vai: 'dv-cong-an', x: 1360, y: Y - 96, tu: 'ghe', h: -1, an: true},
    dan1: {vai: 'dv-dan-lang-nam', x: 340, h: 1, an: true},
    dan2: {vai: 'dv-dan-lang-nu', x: 660, h: 1, an: true},
    dan3: {vai: 'dv-ba-cu', x: 970, h: 1, an: true},
  },
  vat: {
    ban: {C: BanDon, x: 1360, y: Y - 40, an: true},
    ghe: {C: () => <GheGo lung="P" s={1.6} />, x: 1360, y: Y, an: true},
  },
};

// @@canh 32
export const NHIP32: Nhip[] = [
  hoiUc({kieu: 'khung', neo: 'Đêm ấy, ba trăm người khách', ten: 'ba trăm người khách đều đã thấy', nenKy: NEN_SAN_TIEC, canh: <HoiUcDamCuoi damDong />, tam: [520, 640], phong: [1.0, 1.1]}),
  hoiUc({kieu: 'khung', neo: 'Cả ba trăm người', ten: 'một cô gái ướt đẫm bước ra từ kiệu', nenKy: NEN_SAN_TIEC, canh: <HoiUcDamCuoi />, tam: [960, 620], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Cô nắm tay cậu cả', ten: 'Kiều Hạnh nắm tay cậu cả dắt đi', nenKy: NEN_SAN_TIEC, canh: <HoiUcDamCuoi datTay />, tam: [780, 640], phong: [1.04, 1.12]}),
  hoiUc({kieu: 'khung', neo: 'Không ai kể lại cho ai', ten: 'sáng hôm sau cả trấn đều biết', nenKy: NEN_PHO, canh: <HoiUcPhoDon />, tam: [920, 640], phong: [1.0, 1.08]}),
  dungNoi({neo: 'Người đầu tiên khai là quản gia', ten: 'quản gia đứng trước đồn công an', tam: [QG], phong: [1.12, 1.2],
    doi: {qg: {an: false, x: 160}, ca: {an: false}, ban: {an: false}, ghe: {an: false}},
    nguoi: {qg: {nhin: 1, bieu: 'lo'}, ca: {nhin: -1}}, them: [AnhBinhMinhDon]}),
  dungNoi({neo: 'Ông ta không đến đồn công an trấn', ten: 'công an trấn vừa ngồi chung bàn với ông Tần', tam: [QG], phong: [1.25, 1.32],
    nguoi: {qg: {nhin: 1, bieu: 'lo'}, ca: {nhin: -1}}, them: [AnhBinhMinhDon]}),
  diQua({neo: 'Ông ta đi bốn mươi cây số', ten: 'đi bốn mươi cây số lên công an huyện, đến lúc tờ mờ sáng',
    nguoi: {qg: {di: {x: 560, tu: 0.1, den: 3.2, vao: true}, nhin: 1}, ca: {nhin: -1}}, them: [AnhBinhMinhDon]}),
  dungNoi({neo: 'Ông ta đi bốn mươi cây số', lech: 3.3, ten: 'quản gia vest nhăn, mắt thâm, ôm quyển sổ', tam: [560, 640], phong: [1.3, 1.4],
    doi: {qg: {x: 560}}, nguoi: {qg: {bieu: 'lo', nhin: 1}, ca: {nhin: -1}}, them: [AnhBinhMinhDon]}),
  dungNoi({neo: 'Mười năm nay ông giữ sổ ấy', ten: 'giữ sổ ấy như giữ một quả bom', tam: [QG, CA], phong: [1.12, 1.2],
    nguoi: {qg: {noi: ['Mười năm nay ông giữ sổ ấy'], bieu: 'so', run: true, nhin: 1}, ca: {nhin: -1, bieu: 'dutKhoat'}}}),
  hoiUc({kieu: 'khung', neo: 'Đêm ấy ông đã thấy', ten: 'đêm ấy ông thấy cô gái ướt đẫm đi ngang, để lại vệt nước trên gạch', nenKy: 'hien-phu-tan', canh: <HoiUcHanhDiNgang />, tam: [960, 640], phong: [1.0, 1.08]}),
  canVat({neo: 'Sổ ghi khoản tiền trả', ten: 'trang sổ ghi tiền thầy Thạch, cô Hà, bác Lương, nhà Hạnh', nen: NEN_DON, phong: [1.0, 1.06], tam: [620, 520],
    vat: [{loai: 'node', node: <SoBiaDaCan />}]}),
  canVat({neo: 'Cuối cùng là một dòng', ten: 'dòng ghi ngày hai mươi tư tháng chín, chìm', nen: NEN_DON, phong: [1.06, 1.18], tam: [1220, 560], cang: true,
    vat: [{loai: 'node', node: <SoBiaDaCan nhanDong />}], them: [{loai: 'mach', nhip: 34}]}),
  dungNoi({neo: 'Sau đó người trong trấn tự khai', ten: 'người trong trấn kéo nhau tự khai', an: [QG], tam: [850, 640], phong: [1.0, 1.06],
    doi: {qg: {an: true}, dan1: {an: false}, dan2: {an: false}, dan3: {an: false}},
    nguoi: {dan1: {nhin: 1}, dan2: {nhin: 1}, dan3: {nhin: 1}, ca: {nhin: -1}}}),
  dungNoi({neo: 'Sau đó người trong trấn tự khai', lech: 1.4, ten: 'hết người này đến người khác', an: [QG], tam: [520, 640], tam1: [860, 640], phong: [1.15, 1.24],
    nguoi: {dan1: {noi: [['Sau đó người trong trấn tự khai', 1.4]], nhin: 1}, dan2: {nhin: 1}, dan3: {nhin: 1}, ca: {nhin: -1}}}),
  dungNoi({neo: 'Mười năm nay họ ngậm miệng', ten: 'mười năm ngậm miệng vì ông Tần quá giàu quá quyền thế quá khéo', an: [QG], tam: [780, 640], phong: [1.05, 1.12],
    nguoi: {dan1: {bieu: 'lo'}, dan2: {bieu: 'lo'}, dan3: {bieu: 'lo'}, ca: {bieu: 'dutKhoat'}}}),
  hoiUc({kieu: 'khung', neo: 'Thầy Thạch biến mất ngay trong đêm', ten: 'người ta nói thầy Thạch chạy lên núi, tôi không hỏi', nenKy: NEN_RUNG,
    canh: <NguoiPhang x={[[0, 320], [90, 1480]]} y={Y} s={1.15} vai="ld001-thay-thach" seed="thay-chay-c33" quay={0.6} nhin={1} chay={[[0, 90]]} bieu={[[0, 'so']]} />,
    tam: [960, 640], phong: [1.0, 1.08], chuyen: {ra: 'den', dai: 0.7}}),
];
export const Canh32: React.FC = () => <CanhNhip dan={DAN32} nhip={NHIP32} mo={[true, false]} />;

// ======================================================================== cảnh 33: ông Tần lên xe công an, thầy Thạch biến mất
const DAN33: DanCanh = {
  ...PHO_NGAY, y: Y, s: 1.2,
  nguoi: {
    tan: {vai: 'ld001-ong-tan', x: 660, h: 1, bieu: 'buon'},
    ca: {vai: 'dv-cong-an', x: 1020, h: -1, bieu: 'dutKhoat'},
    dong: {vai: 'dv-co-gai-tre', x: 540, lat: true, h: 1, bieu: 'buon', an: true},
  },
  vat: {
    xe: {C: XeCongAn, x: 1460, y: Y},
  },
};

// @@canh 33
export const NHIP33: Nhip[] = [
  dungNoi({neo: 'Ông Tần bị đưa đi', ten: 'ông Tần bị đưa lên xe công an ngày thứ ba', tam: [TAN, CA], phong: [1.06, 1.14],
    nguoi: {tan: {nhin: 1, tayP: 28, bieu: 'buon'}, ca: {nhin: -1, tayT: 36}}}),
  canVat({neo: 'Bàn tay phải của ông còn quấn băng', ten: 'bàn tay phải quấn băng vết bỏng đen', nen: NEN_PHO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TayTanQuanBang />}]}),
  canVat({neo: 'Ông nhìn thẳng phía trước', ten: 'ngồi trong xe công an mắt trống rỗng', nen: NEN_PHO, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <TrongXeCongAn />}]}),
  diQua({neo: 'Khi xe chạy qua tiệm hàng mã', ten: 'xe chạy qua tiệm hàng mã cũ', ...TIEM_NGAY, tam: [960, 680], phong: [1.0, 1.06],
    doi: {tan: {an: true}, ca: {an: true}, dong: {an: false, x: 540}, xe: {x: 1950}},
    nguoi: {xe: {di: {x: -350, tu: 0.1, den: 1.9}}, dong: {nhin: 1, bieu: 'buon'}}}),
  canVat({neo: 'Khi xe chạy qua tiệm hàng mã', lech: 2.0, ten: 'ông Tần quay đầu nhìn một lần, thật chậm', nen: NEN_TIEM, phong: [1.0, 1.08], chuyen: {ra: 'den', dai: 0.65},
    vat: [{loai: 'node', node: <TrongXeCongAn quayDau />}]}),
];
export const Canh33: React.FC = () => <CanhNhip dan={DAN33} nhip={NHIP33} mo={[false, false]} />;

// ======================================================================== cảnh 34: bệnh viện huyện, cô Hà nằm liệt tay phải, môi lệch
const DAN34: DanCanh = {
  ...BV_DEM, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 740, lat: true, y: Y - 96, tu: 'ghe', h: 1, bieu: 'buon'},
    ha: {vai: 'ld001-co-ha', x: 1520, y: Y - 95, tu: 'nam', h: -1, bieu: 'nham'},
  },
  vat: {
    ghe: {C: () => <GheGo lung="T" s={1.6} />, x: 740, y: Y},
    giuong: {C: GiuongBenh, x: 1310, y: Y},
  },
};

// @@canh 34
export const NHIP34: Nhip[] = [
  dungNoi({neo: 'Cô Hà vẫn còn sống', ten: 'cô Hà nằm trên giường bệnh viện huyện', tam: [DONG, HA], phong: [1.02, 1.08],
    nguoi: {ha: {tayT: 86, tayP: 14, bieu: 'nham'}, dong: {nhin: 1, bieu: 'buon'}}}),
  canVat({neo: 'Cô tỉnh vào chiều ngày thứ hai', ten: 'tay phải liệt hẳn buông thõng khỏi mép giường', nen: NEN_BV, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TayCoHaLiet />}]}),
  canVat({neo: 'Cô tỉnh vào chiều ngày thứ hai', lech: 2.2, ten: 'môi lệch sang một bên', nen: NEN_BV, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <MatCoHaBenhVien />}]}),
  dungNoi({neo: 'Tôi ngồi cạnh giường cô cả đêm', ten: 'ngồi cạnh giường cả đêm không nói gì', tam: [DONG, HA], phong: [1.08, 1.15],
    nguoi: {ha: {tayT: 86, bieu: 'buon', nhinY: -0.7}, dong: {nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Sáng ngày thứ ba, tôi nói', ten: 'sáng ngày thứ ba Đồng nói con chưa tha cho cô', ...BV_SANG, tam: [DONG, HA], phong: [1.14, 1.22],
    nguoi: {dong: {noi: ['Sáng ngày thứ ba, tôi nói'], nhin: 1, bieu: 'buon'}, ha: {tayT: 86, bieu: 'buon'}}}),
  canMat({neo: 'Có thể con không tha cho cô', ten: 'có thể con không tha cho cô được', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {noi: ['Có thể con không tha cho cô'], bieu: 'buon', nhin: 1}}}),
  dungNoi({neo: 'Nhưng sau này cô cứ đến tiệm', ten: 'nhưng sau này cửa tiệm mở cho cô', ...BV_SANG, tam: [DONG, HA], phong: [1.16, 1.24],
    nguoi: {dong: {noi: ['Nhưng sau này cô cứ đến tiệm'], bieu: 'thuong', nhin: 1}, ha: {tayT: 86, bieu: 'buon', nhin: -1}}}),
  canVat({neo: 'Cô Hà nhắm mắt lại', ten: 'cô Hà nhắm mắt gật đầu rất chậm', nen: NEN_BV, phong: [1.0, 1.08], chuyen: {ra: 'den', dai: 0.7},
    vat: [{loai: 'node', node: <MatCoHaBenhVien nhamGat sang />}]}),
];
export const Canh34: React.FC = () => <CanhNhip dan={DAN34} nhip={NHIP34} mo={[false, false]} />;

// ======================================================================== cảnh 35: đêm thứ tư trước tiệm, Kiều Hạnh lạy cha, bác Lương gọi Con
const DAN35: DanCanh = {
  ...TIEM_DEM, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 580, y: Y - 96, tu: 'ghe', lat: true, h: 1, bieu: 'buon'},
    luong: {vai: 'dv-ong-cu', x: 1650, y: Y, h: -1, bieu: 'buon', an: true},
    hanh: {vai: 'ld001-hanh-tho', x: 1750, y: Y, h: -1, bieu: 'thuong', an: true},
  },
  vat: {
    bacThem: {C: BacNgoi, x: 750, y: Y},
    vetNuoc: {C: VetNuocChan, x: 1320, y: Y, an: true},
  },
};

// @@canh 35
export const NHIP35: Nhip[] = [
  dungNoi({neo: 'Chuyện cuối cùng xảy ra', ten: 'đêm thứ tư trước cửa tiệm hàng mã cũ', tam: [860, 640], phong: [1.0, 1.06],
    nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [ThemTrangLa]}),
  dungNoi({neo: 'Tôi ngồi trên bậc cửa', ten: 'Đồng ngồi bậc cửa dưới trăng non', tam: [780, 620], phong: [1.14, 1.22],
    nguoi: {dong: {nhin: 1, nhinY: -0.35, bieu: 'lo'}}, them: [ThemTrangLa]}),
  diQua({neo: 'Tôi ngồi trên bậc cửa', lech: 1.8, ten: 'gió lá rụng, bác Lương bước tới', tam: [900, 650], phong: [1.0, 1.07],
    doi: {luong: {an: false, x: 1650}}, nguoi: {luong: {di: {x: 920, tu: 0.1, den: 2.6, vao: true}, nhin: -1}, dong: {nhin: 1}}, them: [ThemTrangLa]}),
  dungNoi({neo: 'Bác ngồi xuống cạnh tôi', ten: 'bác ngồi cạnh lưng còng tay trên gối mắt đỏ', tam: [DONG, LUONG], phong: [1.12, 1.2],
    doi: {luong: {tu: 'ghe', x: 920, y: Y - 96}}, nguoi: {luong: {nhin: 1, tayT: 32, tayP: 32, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}, them: [ThemTrangLa]}),
  dungNoi({neo: 'Bác ngồi xuống cạnh tôi', lech: 2.2, ten: 'bác không nhìn tôi, hai người im lặng chờ dưới trăng', tam: [750, 650], phong: [1.15, 1.06],
    nguoi: {luong: {nhin: 1, bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}, them: [ThemTrangLa]}),
  canVat({neo: 'Rồi có tiếng bước chân', ten: 'tiếng bước chân trần nhẹ trên đường ướt', nen: NEN_TIEM, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <ChanTranUotCan />}]}),
  diQua({neo: 'Kiều Hạnh bước ra từ bóng tối', ten: 'Kiều Hạnh bước ra từ bóng tối không mặc áo cưới', tam: [1200, 650], phong: [1.0, 1.08],
    doi: {hanh: {an: false, x: 1750}}, nguoi: {hanh: {di: {x: 1320, tu: 0.1, den: 1.6, vao: true}, nhin: -1}, luong: {nhin: 1}, dong: {nhin: 1}}, them: [ThemTrangLa]}),
  dungNoi({neo: 'Cô đã đưa cậu cả', ten: 'cô đã đưa cậu cả đến nơi cần đến, quay lại một đêm để từ biệt', tam: [1200, 650], phong: [1.12, 1.2],
    doi: {hanh: {x: 1320}}, nguoi: {hanh: {nhin: -1, bieu: 'thuong'}, luong: {nhin: 1}, dong: {nhin: 1}}, them: [ThemTrangLa]}),
  dungNoi({neo: 'Lần này cô không mặc áo cưới', ten: 'áo vải thô bạc màu tóc búi gọn', an: [DONG, LUONG], tam: [1320, 640], phong: [1.28, 1.38],
    nguoi: {hanh: {nhin: -1, bieu: 'thuong'}}, them: [ThemTrangLa]}),
  canMat({neo: 'Lần này cô không mặc áo cưới', lech: 3.5, ten: 'mặt tròn mắt cong như cô gái làng', ai: HANH, phong: [2.0, 2.12],
    nguoi: {hanh: {bieu: 'thuong', nhin: -0.4}}}),
  dungNoi({neo: 'Đôi chân trần của cô', ten: 'đôi chân trần để lại hai vệt nước nhỏ trên gạch', tam: [960, 670], phong: [1.02, 1.09],
    doi: {vetNuoc: {an: false}}, nguoi: {hanh: {nhin: -1}, luong: {nhin: 1, bieu: 'so'}, dong: {nhin: 1}}, them: [ThemTrangLa]}),
  dungNoi({neo: 'Bác Lương đứng dậy', ten: 'bác Lương đứng dậy môi run', tam: [LUONG, HANH], phong: [1.14, 1.22],
    doi: {luong: {tu: 'dung', x: 920, y: Y}}, nguoi: {luong: {nhin: 1, bieu: 'so', run: true}, hanh: {nhin: -1}, dong: {nhin: 1}}, them: [ThemTrangLa]}),
  dungNoi({neo: 'Bác giơ tay lên', ten: 'giơ tay định chạm rồi thu về sợ tan', tam: [LUONG, HANH], phong: [1.22, 1.3],
    nguoi: {luong: {nhin: 1, bieu: 'buon', run: true, tayP: [[0.2, 10], [1.6, 86], [2.4, 86], [3.6, 14]]}, hanh: {nhin: -1, bieu: 'thuong'}, dong: {nhin: 1}}, them: [ThemTrangLa]}),
  canMat({neo: 'Cô Hạnh mỉm cười', ten: 'Kiều Hạnh mỉm cười', ai: HANH, phong: [2.05, 2.15],
    nguoi: {hanh: {bieu: 'thuong', nhin: -0.6}}}),
  dungNoi({neo: 'Cô Hạnh mỉm cười', lech: 1.4, ten: 'quỳ xuống trán chạm nền gạch ba lạy', tam: [960, 710], phong: [1.06, 1.14],
    doi: {hanh: {tu: 'quy', x: 1320, y: Y}},
    nguoi: {hanh: {nhin: -1, nhinY: 0.9, tayT: 62, tayP: 62, cui: [[0, 0.2], [0.4, 1], [0.9, 0.2], [1.4, 1], [1.9, 0.2], [2.4, 1], [3.0, 0.35]]}, luong: {nhin: 1, nhinY: 0.4, bieu: 'buon'}, dong: {nhin: 1}},
    them: [ThemTrangLa]}),
  canMat({neo: 'Bác Lương mở miệng', ten: 'bác Lương mở miệng mười năm chưa nói', ai: LUONG, phong: [2.1, 2.22],
    nguoi: {luong: {bieu: 'so', run: true, nhin: 0.4}}, them: [ThemMoiRunLuong]}),
  canMat({neo: 'Tôi nín thở', ten: 'Đồng nín thở', ai: DONG, phong: [2.0, 2.12], cang: true,
    nguoi: {dong: {bieu: 'so', nhin: 1}}}),
  dungNoi({neo: 'Mười năm, từ đêm hàn y ấy', ten: 'mười năm từ đêm hàn y ấy bác chưa nói một lời', tam: [LUONG, HANH], phong: [1.14, 1.22],
    nguoi: {luong: {nhin: 1, bieu: 'buon', run: true}, hanh: {nhin: -1, bieu: 'thuong'}, dong: {nhin: 1}}, them: [ThemTrangLa]}),
  canMat({neo: 'Con, giọng bác khản đặc', ten: 'giọng bác khản đặc gọi Con', ai: LUONG, phong: [2.1, 2.25], cang: true,
    nguoi: {luong: {noi: ['Con, giọng bác khản đặc'], bieu: 'buon', run: true, nhin: 0.6}}, them: [ThemNuocMatSuot]}),
  dungNoi({neo: 'Con, giọng bác khản đặc', lech: 3.3, ten: 'tiếng Con vang lên sau mười năm', tam: [960, 680], phong: [1.14, 1.24],
    nguoi: {luong: {noi: ['Con'], bieu: 'buon', run: true, nhin: 1}, hanh: {nhin: -1, bieu: 'buon'}, dong: {nhin: 1, bieu: 'so'}}, them: [ThemTrangLa]}),
  canMat({neo: 'Tôi hiểu nốt điều mười năm', ten: 'Đồng hiểu ra Hạnh là con gái bác', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'so', nhin: 1}}}),
  canMat({neo: 'Cô hầu ấy là con gái bác', ten: 'Hạnh nhìn bác, nước mắt trong suốt', ai: HANH, phong: [2.05, 2.18],
    nguoi: {hanh: {bieu: 'buon', nhin: -0.6, nhinY: [[0, 0.5], [0.6, 0]]}}, them: [ThemNuocMatSuot]}),
  dungNoi({neo: 'Bác ôm cô', ten: 'bác ôm Hạnh và cô tan thành hơi nước', an: [LUONG, HANH], tam: [1080, 660], phong: [1.12, 1.22],
    giua: <BacOmHanhTan />, nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [ThemTrangLa]}),
  dungNoi({neo: 'Bác ôm cô', lech: 3.5, ten: 'hơi nước bay lên phía mái đổ và trăng', an: [LUONG, HANH], tam: [1150, 460], tam1: [1350, 220], phong: [1.04, 1.12],
    giua: <BacOmHanhTan lenTroi />, nguoi: {dong: {nhin: 1, nhinY: -0.6, bieu: 'buon'}}, them: [ThemTrangLa]}),
  canVat({neo: 'Chỉ còn lại đôi giày giấy bé xíu', ten: 'đôi giày giấy đỏ trên bậc cửa quay ra ngoài', nen: NEN_TIEM, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <GiayQuayRaNgoai />}]}),
  dungNoi({neo: 'Lần này, nó quay ra ngoài', ten: 'mũi giày quay ra ngoài', an: [LUONG, HANH], tam: [DONG], phong: [1.15, 1.24],
    nguoi: {dong: {nhin: 1, nhinY: 0.4, bieu: 'buon'}}, them: [ThemTrangLa]}),
  dungNoi({neo: 'Tôi biết giờ đã đến', ten: 'Đồng biết giờ đã đến, đứng dậy', an: [LUONG, HANH], tam: [DONG], phong: [1.2, 1.28], chuyen: {ra: 'den', dai: 0.65},
    doi: {dong: {tu: 'dung', x: 580, y: Y}}, nguoi: {dong: {nhin: 1, nhinY: 0.2, bieu: 'dutKhoat'}}, them: [ThemTrangLa]}),
];
export const Canh35: React.FC = () => <CanhNhip dan={DAN35} nhip={NHIP35} mo={[false, false]} />;

// ======================================================================== cảnh 36: đốt nửa kiệu trong tiệm cháy, cha cười gật đầu tan vào lửa
const DAN36: DanCanh = {
  ...TIEM_DEM, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 180, lat: true, h: 1, bieu: 'buon'},
    cha: {vai: 'dv-dan-ong-gay', x: 1020, y: Y - 96, tu: 'ghe', h: -1, ma: 0.35, bieu: 'thuong', an: true},
  },
  vat: {
    kieu: {do: 'kieuHoa', x: 1380, y: Y, cao: 600, bong: 760},
    gheCha: {C: () => <GheGo lung="P" s={1.6} />, x: 1020, y: Y, an: true},
    tro: {C: DongTroAm, x: 1380, y: Y, an: true},
  },
};

const LUA_KIEU: Them = {loai: 'C', C: () => <Lua x={1380} y={910} rong={280} muc={1.1} seed="lua-kieu-c36" />, lop: 'may'};
const DEN_KIEU: Them = {loai: 'den', x: 1300, y: 720, r: 620, mau: 'rgba(255,150,55,0.88)', muc: 0.55, seed: 'den-lua-c36'};

// @@canh 36
export const NHIP36: Nhip[] = [
  diQua({neo: 'Tôi đứng dậy, bước vào trong tiệm', ten: 'Đồng bước vào trong tiệm cháy', tam: [750, 680], phong: [1.0, 1.07],
    nguoi: {dong: {di: {x: 640, tu: 0.1, den: 1.5}, nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Nửa chiếc kiệu hoa cháy dở', ten: 'nửa chiếc kiệu đặt giữa sàn đất', tam: [1080, 680], phong: [1.08, 1.16],
    nguoi: {dong: {nhin: 1, bieu: 'buon'}}}),
  dungNoi({neo: 'Nửa chiếc kiệu hoa cháy dở', lech: 2.4, ten: 'sàn đất quét sạch tro nan gãy', tam: [1180, 740], tam1: [1320, 680], phong: [1.14, 1.24],
    nguoi: {dong: {nhin: 1, nhinY: 0.4, bieu: 'buon'}}}),
  dungNoi({neo: 'Bên cạnh nó, một bóng người ngồi', ten: 'bên cạnh kiệu cha ngồi lưng còng tay trên gối', tam: [1080, 660], phong: [1.08, 1.18],
    doi: {cha: {an: false}, gheCha: {an: false}}, nguoi: {cha: {nhin: -1, cui: 0.25, tayT: 30, tayP: 30}, dong: {nhin: 1, bieu: 'so'}}}),
  canMat({neo: 'Cha.', ten: 'Đồng gọi Cha không khóc', ai: DONG, phong: [2.05, 2.18],
    nguoi: {dong: {noi: ['Cha.'], bieu: 'buon', nhin: 1}}}),
  dungNoi({neo: 'Tôi quỳ xuống trước mặt ông', ten: 'Đồng quỳ chắp tay nói lời đợi mười năm', tam: [860, 700], phong: [1.06, 1.15],
    doi: {dong: {tu: 'quy', x: 640, y: Y}}, nguoi: {dong: {noi: ['Tôi quỳ xuống trước mặt ông'], tayT: 62, tayP: 62, nhin: 1, bieu: 'buon'}, cha: {nhin: -1}}}),
  canMat({neo: 'Rằng con đã sống tốt', ten: 'nói với cha con đã sống tốt làm thợ', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {noi: ['Rằng con đã sống tốt.', 'Rằng con đã học nghề, làm thợ, không bỏ nhà mình.'], tayT: 62, tayP: 62, bieu: 'buon', nhin: 1}}}),
  dungNoi({neo: 'Rằng con cảm ơn cha', ten: 'cảm ơn cha vì đã đổi mạng, đã chừa lại cái kiệu cho chị Hạnh', tam: [860, 700], phong: [1.12, 1.22],
    nguoi: {dong: {noi: ['Rằng con cảm ơn cha'], tayT: 62, tayP: 62, nhin: 1, bieu: 'buon'}, cha: {nhin: -1}}}),
  canMat({neo: 'Bóng ông không nói', ten: 'bóng cha lặng im nhìn con', ai: CHA, phong: [1.95, 2.08],
    nguoi: {cha: {bieu: 'thuong', nhin: -0.7}}}),
  canVat({neo: 'Bàn tay ông đặt lên đầu tôi', ten: 'tay cha đặt lên đầu nhẹ ấm mùi thuốc lào', nen: NEN_TIEM, phong: [1.0, 1.07],
    vat: [{loai: 'node', node: <TayChaLenDau />}],
    them: [{loai: 'mui', tu: 0.3, x0: 960, y0: 360, x1: 960, y1: 680, mau: 'rgba(225,195,140,0.58)', day: 5, so: 3, bien: 18, mo: 0.55, giua: 32}]}),
  dungNoi({neo: 'Tôi châm lửa', ten: 'Đồng châm lửa nói đốt cho hết', tam: [960, 680], phong: [1.08, 1.18],
    doi: {dong: {tu: 'xom', x: 700, y: Y}}, nguoi: {dong: {noi: ['Đốt hàng mã phải đốt cho hết, tôi nói, giọng nghẹn.'], tayP: [[0, 20], [0.7, 78]], nhin: 1, bieu: 'buon'}, cha: {nhin: -1}},
    them: [{loai: 'C', C: () => <Lua x={1350} y={920} rong={140} muc={0.65} seed="lua-moi-c36" />, lop: 'may'}, DEN_KIEU]}),
  canMat({neo: 'Chừa lại một mảnh', ten: 'giọng nghẹn chừa lại một đường về', ai: DONG, phong: [2.05, 2.18],
    nguoi: {dong: {noi: ['Chừa lại một mảnh là chừa lại một đường về.'], bieu: 'buon', nhin: 1}},
    them: [{loai: 'C', C: () => <AnhLuaMat x={1050} y={560} />, lop: 'may'}]}),
  dungNoi({neo: 'Lửa bốc lên từ nan kiệu', ten: 'lửa vàng đỏ rực rỡ bùng lên từ nan kiệu', tam: [1120, 660], phong: [1.04, 1.14],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}, cha: {nhin: -1, bieu: 'thuong'}}, them: [LUA_KIEU, DEN_KIEU, {loai: 'tro', so: 32, seed: 'tro-lua-c36', vung: [950, 200, 1750, 920], mau: 'rgba(255,180,90,0.9)'}]}),
  dungNoi({neo: 'Ánh lửa soi sáng khuôn mặt cha', ten: 'ánh lửa soi sáng rõ khuôn mặt cha lần cuối', tam: [1080, 640], phong: [1.2, 1.32],
    doi: {cha: {ma: 0.08}}, nguoi: {cha: {nhin: -1, bieu: 'thuong'}, dong: {nhin: 1}}, them: [LUA_KIEU, DEN_KIEU]}),
  canMat({neo: 'Ánh lửa soi sáng khuôn mặt cha', lech: 2.6, ten: 'khuôn mặt cha cười rõ trong ánh lửa', ai: CHA, phong: [2.0, 2.15],
    nguoi: {cha: {bieu: 'thuong', nhin: -0.7}}, them: [DEN_KIEU, {loai: 'C', C: () => <AnhLuaMat x={960} y={520} />, lop: 'may'}]}),
  canMat({neo: 'Ông gật đầu, rất nhẹ', ten: 'cha gật đầu nhẹ như với học trò cuối', ai: CHA, phong: [2.05, 2.18],
    nguoi: {cha: {bieu: 'thuong', nhin: -0.7, cui: [[0, 0], [0.8, 0.35], [2.2, 0.05]]}}, them: [DEN_KIEU, {loai: 'C', C: () => <AnhLuaMat x={960} y={520} />, lop: 'may'}]}),
  dungNoi({neo: 'Rồi ông tan vào ánh lửa', ten: 'cha tan vào ánh lửa còn đống tro ấm', an: [CHA, 'gheCha'], tam: [1040, 680], phong: [1.06, 1.14],
    giua: <ChaTanVaoLua />, nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_KIEU]}),
  dungNoi({neo: 'Cháy mãi, đến khi chỉ còn', ten: 'Đồng ngồi nhìn lửa tàn chỉ còn tro ấm', an: [CHA, 'gheCha', KIEU], tam: [1060, 760], phong: [1.1, 1.18],
    doi: {cha: {an: true}, gheCha: {an: true}, kieu: {an: true}, tro: {an: false}}, nguoi: {dong: {nhin: 1, nhinY: 0.6, bieu: 'buon'}},
    them: [{loai: 'den', x: 1380, y: 960, r: 340, mau: 'rgba(255,115,40,0.75)', muc: 0.35, seed: 'than-am-c36'}]}),
  canVat({neo: 'Tôi đưa tay vào tro', ten: 'tay nhặt từ tro một mảnh nhỏ bằng móng tay', nen: NEN_TIEM, phong: [1.0, 1.07],
    vat: [{loai: 'node', node: <NhatManhGiayTro />}]}),
  canVat({neo: 'Tôi đưa tay vào tro', lech: 2.8, ten: 'giấy đỏ cháy dở còn một nửa nét son', nen: NEN_TIEM, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <ManhGiayDoSon />}]}),
  canMat({neo: 'Chỉ cần bỏ nó vào túi áo', ten: 'chỉ cần bỏ nó vào túi áo, cha sẽ còn một đường về', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 0.4}}}),
  hoiUc({kieu: 'khung', neo: 'Nhưng tôi nhớ lời ông dạy', ten: 'nhớ ông đã vương vấn nhân gian suốt mười năm vì Hạnh', nenKy: NEN_TIEM, canh: <HoiUcDemHanY />, tam: [960, 620], phong: [1.02, 1.1], chuyen: {ra: 'den', dai: 0.6}}),
];
export const Canh36: React.FC = () => <CanhNhip dan={DAN36} nhip={NHIP36} mo={[false, false]} />;

// ======================================================================== cảnh 37: mảnh giấy son, cửa tiệm hé sáng, lời kết yên
const DAN37: DanCanh = {
  ...TIEM_DEM, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 560, y: Y - 96, tu: 'ghe', lat: true, h: 1, bieu: 'thuong'},
  },
  vat: {
    bacThem: {C: BacNgoi, x: 560, y: Y},
    tro: {C: DongTroAm, x: 1100, y: Y},
  },
};

// @@canh 37
const LUA_LAN2: Them[] = [
  {loai: 'C', C: () => <Lua x={1100} y={900} rong={150} muc={0.7} seed="lua-lan2-c37" />, lop: 'may'},
  {loai: 'den', x: 1100, y: 800, r: 420, mau: 'rgba(255,150,55,0.88)', muc: 0.4, seed: 'den-lan2-c37'},
];
const CUA_HE: Them[] = [ThemCuaHe, {loai: 'den', x: 920, y: 740, r: 440, mau: 'rgba(255,190,95,0.85)', muc: 0.45, seed: 'cua-he-ket'}];

export const NHIP37: Nhip[] = [
  canVat({neo: 'Tôi thả mảnh giấy trở lại', ten: 'thả mảnh giấy đỏ còn nửa nét son trở lại đống tro', nen: NEN_TIEM, phong: [1.0, 1.07],
    vat: [{loai: 'node', node: <ManhGiayDoSon />}]}),
  dungNoi({neo: 'Tôi thả mảnh giấy trở lại', lech: 1.8, ten: 'châm lửa thêm một lần, ngồi nhìn cho đến khi nó thành tro hẳn', tam: [1000, 720], phong: [1.1, 1.2], them: LUA_LAN2,
    nguoi: {dong: {nhin: 0.8, nhinY: 0.6, bieu: 'buon'}}}),
  canMat({neo: 'Chừa lại là giữ cha', ten: 'chừa lại là giữ cha ở lại, đốt cho hết là để cha đi thanh thản', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 0.6}}, them: [LUA_LAN2[1]]}),
  dungNoi({neo: 'Thương cha thì phải để cha đi', ten: 'thương cha thì phải để cha đi', tam: [800, 700], phong: [1.14, 1.22], them: LUA_LAN2,
    nguoi: {dong: {nhin: 0.8, bieu: 'thuong'}}}),
  dungNoi({neo: 'Sáng hôm sau, gió thổi', ten: 'sáng hôm sau gió thổi đống tro bay khắp sân tiệm, không còn một mảnh', ...TIEM_NGAY, tam: [1000, 700], phong: [1.05, 1.12],
    nguoi: {dong: {nhin: 0.8, bieu: 'thuong'}}, them: [{loai: 'tro', so: 60, seed: 'gio-tro-c37', vung: [200, 300, 1700, 950], mau: 'rgba(200,190,180,0.6)'}]}),
  dungNoi({neo: 'Từ đó, mỗi đêm hàn y', ten: 'mỗi đêm hàn y đốt cho cha xấp giấy vàng, lần nào cũng đốt cho hết', tam: [760, 680], phong: [1.22, 1.32],
    nguoi: {dong: {nhin: 0.5, bieu: 'thuong'}}, them: CUA_HE}),
  // Lời kết của người kể và góc bình: giữ hình yên Đồng ngồi bậc cửa, cửa tiệm hé sáng, máy lùi chậm.
  dungNoi({neo: 'Truyện Nửa chiếc kiệu hoa', ten: 'truyện đến đây là hết, Đồng ngồi bậc cửa hé sáng', tam: [770, 700], phong: [1.3, 1.22],
    nguoi: {dong: {nhin: 0.5, bieu: 'thuong'}}, them: CUA_HE}),
  dungNoi({neo: 'Kể xong, mình cứ nghĩ mãi', ten: 'nghĩ mãi về câu luật nhà họ Mạc, nhà Tần đốt vì sợ', tam: [770, 700], tam1: [900, 640], phong: [1.22, 1.14],
    nguoi: {dong: {nhin: 0.5, bieu: 'thuong'}}, them: CUA_HE}),
  dungNoi({neo: 'Cha Đồng và bác Lương chừa lại', ten: 'chừa lại vì còn thương, Đồng chọn đốt cho hết', tam: [900, 640], tam1: [960, 600], phong: [1.14, 1.08],
    nguoi: {dong: {nhin: 0.5, bieu: 'thuong'}}, them: CUA_HE}),
  dungNoi({neo: 'Cùng một câu luật', ten: 'cùng một câu luật, người sợ thì đốt để chặn, người thương thì giữ', tam: [960, 600], phong: [1.08, 1.04],
    nguoi: {dong: {nhin: 0.5, bieu: 'thuong'}}, them: CUA_HE}),
  dungNoi({neo: 'Còn cô Hà, người bán', ten: 'còn cô Hà, người bán ngày sinh của cháu mình rồi lấy thân chắn bát nước đen', tam: [800, 680], phong: [1.18, 1.1],
    nguoi: {dong: {nhin: 0.5, bieu: 'buon'}}, them: CUA_HE}),
  canMat({neo: 'Nếu là Đồng, các bạn', ten: 'nếu là Đồng, các bạn có tha cho cô Hà không', ai: DONG, phong: [1.9, 2.0],
    nguoi: {dong: {nhin: 0.5, bieu: 'buon'}}, them: CUA_HE}),
  dungNoi({neo: 'Kể cho mình nghe', ten: 'kể cho mình nghe ở phần bình luận', tam: [860, 680], phong: [1.2, 1.1],
    nguoi: {dong: {nhin: 0.5, bieu: 'thuong'}}, them: CUA_HE}),
  dungNoi({neo: 'Và nếu thích những câu chuyện', ten: 'đăng ký Nửa Đêm Gõ Cửa, hình yên máy lùi chậm', tam: [960, 600], phong: [1.1, 1.0],
    chuyen: {ra: 'den', dai: 1.5}, nguoi: {dong: {nhin: 0.5, bieu: 'thuong'}},
    them: [...CUA_HE, {loai: 'tro', so: 18, seed: 'tro-ket-c37', vung: [300, 300, 1600, 1020], mau: 'rgba(255,220,165,0.45)'}]}),
];
export const Canh37: React.FC = () => <CanhNhip dan={DAN37} nhip={NHIP37} mo={[false, true]} />;
