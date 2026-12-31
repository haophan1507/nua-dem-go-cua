// Đồ và động tác riêng của chương 2 hm001 (chương 7 dùng lại Dieu, tran, QuatBai, BaiSan, LatCatTran). Thời gian là khung hình tính từ đầu nhịp.
import React from 'react';
import {AbsoluteFill, Easing, Freeze, interpolate, random, useCurrentFrame} from 'remotion';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {NguoiPhang, viTriTay, viTriVai} from '../../../hoat-hinh/phang/NguoiPhang';
import {BanTayCan} from '../../../hoat-hinh/phang/ban-tay';
import {gocDau, type DanCanh, type Nguoi} from '../../../hoat-hinh/phang/nhip';
import type {TuThe} from '../../../hoat-hinh/phang/ao';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import {DOAN, MA_VAI, NHOM_VAI, type VaiPhang} from '../../../hoat-hinh/phang/vai';
import './vai-hm001';
import {AT, AoQuan, DUNG, GHE, KHANG, Nhay, QUY, trenTran, vang} from './chung';
import {Bong, ChuT, Dat, Di, Svg, nay, type PropsNguoi} from './do-ch01';
import {DuiCuiTem, TiaDien} from './do-hm001';

const V = {stroke: VIEN, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const DA_QUY = '#f5d5b8';

// ---------------------------------------------------------------- vai thêm
const them = (ma: string, v: VaiPhang) => { if (!DOAN[ma]) MA_VAI.push(ma); DOAN[ma] = v; NHOM_VAI[ma] = 'hm001'; };
them('hm001-tiep-vien-1-dung-toc', {...DOAN['hm001-tiep-vien-1'], ten: 'Cô tiếp viên váy đỏ, tóc dựng vì điện truyền sang', kieuToc: 'dungMuc'});
them('hm001-tiep-vien-2-dung-toc', {...DOAN['hm001-tiep-vien-2'], ten: 'Cô tiếp viên váy xanh, tóc dựng vì điện truyền sang', kieuToc: 'dungMuc'});
them('hm001-quy-phu-ong', {...DOAN[QUY], ten: 'Quý phú ông dưới âm phủ: áo gấm vàng, khăn xếp', phuDau: undefined, mu: 'khanXep', mauMu: '#7a1722', phuThan: ['dayChuyen'], mauPhu: '#e3b43c', ao: {kieu: 'aoDaiNam', mau: '#d9a22a', phu: '#8a1f2c'}, quan: {mau: '#f1eee6'}});
them('hm001-quan-ly', {...DOAN['dv-quan-gia'], ten: 'Quản lý Kim Đỉnh đòi tiền bia', rau: ['riaMong'], tuoi: 1, ao: {kieu: 'vest', mau: '#5a2f56', phu: '#f4f1ea', caVat: '#e3b43c'}, quan: {mau: '#33223c'}});
export const TV1 = 'hm001-tiep-vien-1', TV2 = 'hm001-tiep-vien-2', QL = 'hm001-quan-ly', DJ = 'hm001-chinh-nhac';

export const mat = (vai: string, tu: TuThe | undefined, x: number, y: number, s: number): [number, number] => [x, y - gocDau(vai, tu, s)];

// ---------------------------------------------------------------- cầu thang, cái bóng
export const KhangAo: React.FC<{duong: [number, number, number][]; s?: number} & Partial<PropsNguoi>> = ({duong, s = 0.98, ...p}) => {
  const f = useCurrentFrame(), x = theoMoc(f, duong.map(([t, a]) => [t, a]), Easing.linear), y = theoMoc(f, duong.map(([t, , b]) => [t, b]), Easing.linear);
  return <><Di duong={duong} vai={DUNG} seed="khang" s={s} quay={-0.5} bieu={[[0, 'met']]} {...p} deu anTay={{T: 0, P: 0}} /><AoQuan x={x} y={y} s={s} /></>;
};
// Bóng trên tường: các cánh tay thừa co lại lần lượt (chiếu ngược lúc dang ra), ánh hồng của quán loang tới
export const BongRut: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [0, 100], [0, 1], clamp);
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(255,79,168,.75) 0%, rgba(255,79,168,.2) 45%, rgba(255,79,168,0) 75%)', opacity: 0.25 + 0.75 * k}} />
      <Svg o={0.74}>
        <g transform={`translate(${620 - 130 * k} ${800 + Math.sin(f / 5) * 5}) scale(1.18)`}><Bong gay quay={-1} /></g>
        <g transform={`translate(${1130 - 130 * k} ${845 + Math.sin(f / 5 + 1.5) * 6}) scale(1.22)`}><Freeze frame={Math.max(0, 96 - f)}><Bong tay={[-60, -60, 8, 26, 46, 64]} quay={-1} /></Freeze></g>
      </Svg>
    </>
  );
};
// Cái bóng cậu mập giữ hai vạt áo, lạch bạch
export const BongVat: React.FC = () => {
  const f = useCurrentFrame(), l = Math.sin(f / 5);
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(255,79,168,.8) 0%, rgba(255,150,205,.35) 55%, rgba(255,79,168,.1) 100%)'}} />
      <Svg o={0.8}><g transform={`translate(${1000 - f * 1.5} ${900 - Math.abs(l) * 12}) rotate(${l * 3}) scale(1.45)`}>
        <Bong />
        <g fill="#14121c" stroke="#14121c" strokeLinecap="round" strokeLinejoin="round">
          {[-1, 1].map((b) => <g key={b}><path d={`M ${b * 78} -286 Q ${b * 172} -210 ${b * 96} -132`} fill="none" strokeWidth={34} /><circle cx={b * 92} cy={-130} r={22} /><path d={`M ${b * 60} -160 L ${b * 150} -150 L ${b * (166 + l * 6)} -34 L ${b * 34} -26 Z`} strokeWidth={6} /></g>)}
        </g>
      </g></Svg>
    </>
  );
};

// ---------------------------------------------------------------- hộp đêm: ghế, áo, đồ
// áo khoác dù đen của Quý vắt trên lưng ghế xô pha (cả chương 2)
export const AoVat: React.FC<{x?: number; y?: number}> = ({x = 1010, y = 606}) => (
  <Dat x={x} y={y}><path d="M -92 -14 Q 0 -30 92 -12 L 104 96 L 74 104 L 66 60 L 62 150 Q 0 164 -58 150 L -64 58 L -76 112 L -106 102 Z" fill="#262833" {...V} /><path d="M -84 -10 Q 0 -26 86 -8 L 84 26 Q 0 12 -84 24 Z" fill="#f4c531" {...V} strokeWidth={3} /><path d="M 0 14 V 156" {...V} strokeWidth={3} /></Dat>
);
export const GheDau: React.FC = () => <g><path d="M -10 -140 H 10 V -10 H -10 Z" fill="#7c8088" {...V} /><path d="M -54 0 Q 0 -22 54 0 Z" fill="#55585f" {...V} /><rect x={-74} y={-158} width={148} height={34} rx={15} fill="#8a2a58" {...V} /></g>;
const SAN2 = <><Nhay x={330} y={955} s={0.88} vai="hm001-khach-1" seed="k1" /><Nhay x={1670} y={985} s={0.92} vai="hm001-khach-2" seed="k2" pha={2} /></>, SAN4 = <Nhay x={1670} y={985} s={0.92} vai="hm001-khach-2" seed="k2" pha={2} />;
// hai người: Quý trái, Khang phải, áo vắt lưng ghế
export const quy2: Nguoi = {vai: AT, x: 690, y: GHE, tu: 'ghe', s: 1.05, h: 1};
export const khang2: Nguoi = {vai: DUNG, x: 960, y: GHE, tu: 'ghe', s: 1.05, h: -1};
export const ghe2 = (quy: Partial<Nguoi> = {}, khang: Partial<Nguoi> = {}, nhay = true): DanCanh => ({...vang({quy: {...quy2, ...quy}, khang: {...khang2, ...khang}}), sau: <><AoVat x={830} />{nhay ? SAN2 : null}</>});
// bốn người: Quý ghế đẩu cạnh nhà vệ sinh, Khang ngồi giữa hai cô
export const ghe4 = (p: {quy?: Partial<Nguoi>; khang?: Partial<Nguoi>; tv1?: Partial<Nguoi>; tv2?: Partial<Nguoi>} = {}, nhay = true): DanCanh => ({
  ...vang({quy: {vai: AT, x: 296, y: GHE, tu: 'ghe', s: 1, h: 1, ...p.quy}, tv1: {vai: TV1, x: 560, y: GHE, tu: 'ghe', s: 1, h: 1, ...p.tv1}, khang: {vai: DUNG, x: 820, y: GHE, tu: 'ghe', s: 1, h: 0, ...p.khang}, tv2: {vai: TV2, x: 1080, y: GHE, tu: 'ghe', s: 1, h: -1, ...p.tv2}}, {ghe: {C: GheDau, x: 296, y: 952}}),
  sau: <><AoVat x={690} />{nhay ? SAN4 : null}</>});
// Cánh tay Quý thò từ mép khung, dí dùi cui. (x, y): đầu dùi; goc: hướng dùi (độ, 0 thẳng lên, 90 sang phải)
export const TayDui: React.FC<{x: number; y: number; goc?: number; s?: number; vao?: number; rut?: number; bat?: boolean}> = ({x, y, goc = 62, s = 1, vao = 8, rut = 1e6, bat}) => {
  const f = useCurrentFrame(), k = vao <= 0 ? 0 : interpolate(f, [0, vao], [1, 0], {...clamp, easing: ease}), r = interpolate(f, [rut, rut + 9], [0, 1], {...clamp, easing: ease});
  return (
    <Svg><g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s}) translate(0 ${182 + (k + r) * 520})`}>
      <path d="M 0 0 Q 20 260 -20 900" fill="none" stroke={VIEN} strokeWidth={46} /><path d="M 0 0 Q 20 260 -20 900" fill="none" stroke={DA_QUY} strokeWidth={36} />
      <DuiCuiTem bat={bat} /><circle cx={0} cy={10} r={21} fill={DA_QUY} {...V} />
    </g></Svg>
  );
};
export const Dua: React.FC<{can?: boolean}> = ({can}) => <g><path d="M -62 -18 Q 0 78 62 -18 Z" fill="#3f8a3c" {...V} /><path d="M -50 -18 Q 0 58 50 -18 Z" fill="#f2f0d8" /><path d={can ? 'M -44 -18 Q -34 22 0 32 Q 40 20 44 -18 L 26 -18 Q 24 2 8 0 Q -8 2 -10 -18 Z' : 'M -44 -18 Q 0 46 44 -18 Z'} fill="#e8434e" />{[[-24, -6], [18, 6], [-4, 14]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={3.5} ry={5.5} fill={VIEN} />)}</g>;
export const LyCam: React.FC = () => <g><path d="M -24 -58 H 24 L 18 34 H -18 Z" fill="#e8f3f5" {...V} /><path d="M -21 -34 H 21 L 16 30 H -16 Z" fill="#ff9d2e" /><path d="M 8 -40 L 26 -96" stroke="#e8434e" strokeWidth={7} strokeLinecap="round" /><circle cx={-22} cy={-56} r={17} fill="#ffb648" {...V} strokeWidth={3} /></g>;
export const ChaiRuou: React.FC = () => <g transform="rotate(34)"><path d="M -17 60 V -18 Q -17 -38 -7 -46 V -88 H 7 V -46 Q 17 -38 17 -18 V 60 Z" fill="#6b1f3a" {...V} /><rect x={-17} y={-6} width={34} height={36} fill="#fff6d8" {...V} strokeWidth={3} /></g>;
export const GiayCao: React.FC = () => <g><path d="M -44 -6 Q -40 -34 -26 -30 Q 4 6 48 10 Q 58 22 44 24 H 6 Q -18 16 -30 0 L -34 26 H -42 Z" fill="#c8243c" {...V} /></g>;
export const Bia: React.FC = () => <g><path d="M -13 60 V -14 Q -13 -30 -6 -36 V -66 H 6 V -36 Q 13 -30 13 -14 V 60 Z" fill="#5a8a4a" {...V} /><rect x={-13} y={2} width={26} height={30} fill="#fff6d8" /></g>;

// Ba điều dặn: bàn tay giơ từng ngón, vẽ to
export const BaNgon: React.FC<{n: number; tu?: number}> = ({n, tu = 0}) => {
  const f = useCurrentFrame() - tu, len = interpolate(f, [0, 9], [620, 0], {...clamp, easing: ease});
  return <Svg><g transform={`translate(960 ${800 + len}) rotate(${Math.sin(f / 9) * 2})`}>
    <path d="M 0 120 Q 10 300 0 700" stroke={VIEN} strokeWidth={196} /><path d="M 0 120 Q 10 300 0 700" stroke={DA_QUY} strokeWidth={180} />
    {[-86, 0, 86].slice(0, n).map((x, i) => { const k = interpolate(f, [8 + i * 7, 15 + i * 7], [0, 1], {...clamp, easing: ease}); return <g key={x}><path d={`M ${x * 0.8} 0 L ${x * 1.25} ${-60 - 300 * k}`} stroke={VIEN} strokeWidth={92} strokeLinecap="round" /><path d={`M ${x * 0.8} 0 L ${x * 1.25} ${-60 - 300 * k}`} stroke={DA_QUY} strokeWidth={78} strokeLinecap="round" /></g>; })}
    <rect x={-150} y={-80} width={300} height={240} rx={92} fill={DA_QUY} {...V} strokeWidth={8} /><rect x={-128} y={-92} width={256} height={60} rx={30} fill={DA_QUY} />
    <path d="M -138 40 Q -60 120 70 60" fill="none" stroke={VIEN} strokeWidth={84} strokeLinecap="round" /><path d="M -138 40 Q -60 120 70 60" fill="none" stroke={DA_QUY} strokeWidth={70} strokeLinecap="round" />
  </g></Svg>;
};
// Bên tối im lặng và bên sáng ồn ào: cái bóng bò tới ranh giới thì bị tiếng nhạc thổi bật lại
export const ChiaDoi: React.FC = () => {
  const f = useCurrentFrame(), x = theoMoc(f, [[0, 260], [48, 610], [56, 610], [64, 220], [98, 170]]), rung = f > 54 && f < 74 ? Math.sin(f * 2.2) * 10 : 0;
  return (
    <AbsoluteFill style={{background: '#0a0911'}}>
      <Svg>
        <ellipse cx={420} cy={560} rx={460} ry={420} fill="#1b1a2c" />
        <g transform={`translate(${x + rung} 930) scale(1.35) rotate(${f > 56 ? -10 : 0})`} opacity={0.95}><g stroke="#4b4570" strokeWidth={10}><Bong tay={[-30, -30, -30, -30, -30, -30]} quay={1} /></g><Bong tay={[-30, -30, -30, -30, -30, -30]} quay={1} />{[-34, 34].map((d) => <circle key={d} cx={d + 14} cy={-400} r={8} fill="#cfc8ff" />)}</g>
        <path d="M 980 -10 L 940 280 L 990 560 L 940 820 L 980 1090 H 1940 V -10 Z" fill="#8f2f7e" stroke="#ff7ac0" strokeWidth={12} />
        <path d="M 1100 -10 H 1240 L 1500 1090 H 1200 Z M 1700 -10 H 1820 L 1640 1090 H 1330 Z" fill="#ffd0ea" opacity={0.18} />
        {[0, 1, 2].map((i) => { const t = ((f * 1.5 + i * 22) % 66) / 66; return <path key={i} d={`M ${1180 - t * 330} ${540 - 90 - t * 300} Q ${1100 - t * 480} 540 ${1180 - t * 330} ${540 + 90 + t * 300}`} fill="none" stroke="#ffe27a" strokeWidth={16} strokeLinecap="round" opacity={1 - t} />; })}
        <g transform={`translate(1310 760) scale(${1.25 + 0.05 * Math.abs(Math.sin(f / 5))})`}><rect x={-110} y={-330} width={220} height={500} rx={18} fill="#2a2430" {...V} /><circle cy={-210} r={62} fill="#171319" {...V} /><circle cy={-210} r={24} fill="#6a6470" /><circle cy={20} r={88} fill="#171319" {...V} /><circle cy={20} r={34} fill="#6a6470" /></g>
      </Svg>
      <Nhay x={1690} y={1010} s={1.05} vai="hm001-khach-1" seed="cd" />
      <Svg><ChuT x={420} y={170} s={96} f="#8d86b8" vien="#0a0911">im</ChuT><ChuT x={1560} y={170} s={120 + 10 * Math.sin(f / 5)} f="#ffe27a" vien="#1b1414">ỒN</ChuT></Svg>
    </AbsoluteFill>
  );
};
export const Sao: React.FC<{x: number; y: number; r?: number; pha?: number}> = ({x, y, r = 30, pha = 0}) => { const f = useCurrentFrame(), k = 0.6 + 0.4 * Math.sin(f / 4 + pha); return <Svg><path transform={`translate(${x} ${y}) scale(${k})`} d={`M 0 ${-r} Q ${r * 0.12} ${-r * 0.12} ${r} 0 Q ${r * 0.12} ${r * 0.12} 0 ${r} Q ${-r * 0.12} ${r * 0.12} ${-r} 0 Q ${-r * 0.12} ${-r * 0.12} 0 ${-r} Z`} fill="#fff3a8" stroke={VIEN} strokeWidth={3} /></Svg>; };

// ---------------------------------------------------------------- hồi ức bị trói
export const DayTroi: React.FC<{x: number[]; y: number; cao?: number}> = ({x, y, cao = 120}) => <Svg>{x.map((a) => <g key={a}><path d={`M ${a - 14} ${y - cao} Q ${a} ${y - cao - 14} ${a + 14} ${y - cao} L ${a + 16} ${y + 16} H ${a - 16} Z`} fill="#8a5a34" {...V} /><rect x={a - 17} y={y - cao * 0.55} width={34} height={26} rx={4} fill="#d9b43a" {...V} strokeWidth={4} /></g>)}</Svg>;
export const CuaKhoaNgoai: React.FC<{khoa?: number; mat?: boolean}> = ({khoa = 0, mat: coMat}) => {
  const f = useCurrentFrame(), k = interpolate(f, [khoa, khoa + 5], [-34, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{background: '#c9b48a'}}>
      <Svg><rect x={0} y={960} width={1920} height={140} fill="#7a5a3c" {...V} /><rect x={650} y={110} width={600} height={860} fill="#5e3d24" {...V} strokeWidth={8} /><rect x={690} y={150} width={520} height={820} fill="#8a5a34" {...V} /><rect x={780} y={230} width={340} height={260} fill="#1a1512" {...V} strokeWidth={8} /></Svg>
      {coMat ? <div style={{position: 'absolute', left: 784, top: 234, width: 332, height: 252, overflow: 'hidden'}}><div style={{position: 'absolute', left: -784, top: -234, width: 1920, height: 1080}}><NguoiPhang x={950} y={675} s={1} vai={KHANG} seed="khang" bieu={[[0, 'buon']]} nhinY={0.3} nhin={[[0, 0], [16, 0], [24, 1]]} /></div></div> : null}
      <Svg>{[850, 950, 1050].map((x) => <path key={x} d={`M ${x} 230 V 490`} stroke="#3a3f46" strokeWidth={18} />)}
        <rect x={1040} y={640} width={260} height={34} rx={8} fill="#7c8088" {...V} /><g transform="translate(1170 700)"><path d={`M -38 ${k} V ${-46 + k} Q 0 ${-100 + k} 38 ${-46 + k} V ${k}`} fill="none" stroke={VIEN} strokeWidth={26} /><path d={`M -38 ${k} V ${-46 + k} Q 0 ${-100 + k} 38 ${-46 + k} V ${k}`} fill="none" stroke="#c9ccd2" strokeWidth={15} /><rect x={-64} y={-10} width={128} height={110} rx={14} fill="#d9a23a" {...V} strokeWidth={7} /><circle cy={36} r={13} fill={VIEN} /><path d="M 0 40 V 68" stroke={VIEN} strokeWidth={10} strokeLinecap="round" /></g></Svg>
    </AbsoluteFill>
  );
};
export const ToMo: React.FC = () => <g transform="scale(1.5)"><path d="M -46 -36 Q -28 -80 0 -76 Q 30 -80 46 -36 Z" fill="#fff" {...V} strokeWidth={4} /><path d="M -54 -36 H 54 Q 46 18 0 20 Q -46 18 -54 -36 Z" fill="#7fb3d0" {...V} strokeWidth={4} /><path d="M 20 -56 L 70 -120 M 34 -52 L 84 -112" stroke="#8a5a34" strokeWidth={7} strokeLinecap="round" /></g>;

// ---------------------------------------------------------------- cảnh đếm
// Bảng đen chép dãy số thiếu bảy
export const BangDen: React.FC = () => <Svg><g fontFamily={chuTay} fontWeight={700} fill="#eef5ee"><text x={960} y={420} textAnchor="middle" fontSize={92}>1 2 3 4 5 6 8 9 10</text></g><path d="M 690 460 H 1230" stroke="#eef5ee" strokeWidth={5} opacity={0.6} /></Svg>;
export const ThuVien: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [0, 14, 18], [560, 0, 0], {...clamp, easing: ease}), xoc = f > 13 && f < 22 ? Math.sin(f * 3) * 6 : 0;
  return <Svg><g transform={`translate(${xoc} ${k - 560 + 560})`}>
    <path d="M 420 330 L 960 90 L 1500 330 Z" fill="#c9a23a" {...V} strokeWidth={8} /><rect x={440} y={330} width={1040} height={620} fill="#f1e6cf" {...V} strokeWidth={8} />
    <rect x={560} y={350} width={800} height={110} rx={8} fill="#7a1722" {...V} /><ChuT x={960} y={430} s={74} f="#ffe27a">THƯ VIỆN TIÊU THỊ</ChuT>
    {[500, 680, 1200, 1380].map((x) => <rect key={x} x={x} y={490} width={50} height={460} fill="#fffaf0" {...V} />)}{[580, 1270].map((x) => <rect key={x} x={x} y={560} width={90} height={200} fill="#8fc4dc" {...V} />)}<rect x={840} y={600} width={240} height={350} fill="#6b3620" {...V} /><path d="M 960 600 V 950" {...V} />
    <rect x={400} y={940} width={1120} height={40} fill="#d9d2c0" {...V} /></g>
    {f > 13 ? [360, 1560, 480, 1440].map((x, i) => <circle key={x} cx={x + (i % 2 ? 1 : -1) * (f - 13) * 3} cy={980 - (f - 13) * 1.4} r={Math.max(0, 60 - (f - 13) * 1.6)} fill="#e9dcc0" opacity={0.7} />) : null}
  </Svg>;
};
// Mạng treo trên một người đếm thiếu: sợi dây kết mười hạt số, chỗ số bảy chỉ còn một sợi chỉ
export const MangTreo: React.FC = () => {
  const f = useCurrentFrame(), g = Math.sin(f / 13) * 3.2, dut = interpolate(f, [20, 70], [0, 1], clamp);
  const ys = Array.from({length: 10}, (_, i) => 40 + (9 - i) * 62); // số 10 ở trên cùng
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#5a2f68, #1c1430 75%)'}}>
      <NguoiPhang x={420} y={1080} s={1.5} vai={DUNG} seed="khang" quay={0.6} nhin={1} nhinY={-0.2} bieu={[[0, 'vui']]} tayP={[[0, 20], [14, 128], [24, 110], [34, 128], [44, 110], [54, 128], [64, 110]]} />
      <div style={{position: 'absolute', inset: 0, transformOrigin: '1240px -40px', rotate: `${g}deg`}}>
        <Svg><path d={`M 1240 -60 V ${ys[7] + 28} M 1240 ${ys[5] - 28} V 760`} stroke={VIEN} strokeWidth={20} /><path d={`M 1240 -60 V ${ys[7] + 28} M 1240 ${ys[5] - 28} V 760`} stroke="#d9b98a" strokeWidth={11} />
          <path d={`M 1240 ${ys[7] + 24} V ${ys[5] - 24}`} stroke="#d9b98a" strokeWidth={4.5 - 2 * dut} />
          {[-1, 1].map((b) => <path key={b} d={`M 1240 ${ys[7] + 26} q ${b * 26 * dut} 8 ${b * 34 * dut} 30 M 1240 ${ys[5] - 26} q ${b * 26 * dut} -8 ${b * 30 * dut} -26`} fill="none" stroke="#d9b98a" strokeWidth={5} strokeLinecap="round" />)}
          {ys.map((y, i) => i === 6 ? <g key={i} opacity={0.6 + 0.4 * Math.sin(f / 4)}><circle cx={1330} cy={y} r={34} fill="none" stroke="#fff6d8" strokeWidth={4} strokeDasharray="10 9" /><ChuT x={1330} y={y + 15} s={42} f="#ff8a7a">7?</ChuT></g> : <g key={i}><circle cx={1240} cy={y} r={30} fill="#fff6d8" {...V} /><ChuT x={1240} y={y + 13} s={i === 9 ? 32 : 38} f="#c22a22">{i + 1}</ChuT></g>)}
        </Svg>
        <NguoiPhang x={1240} y={1090} s={0.95} vai={AT} seed="quy" tu="treo" quay={0} nhinY={-1} nhin={0} bieu={[[0, 'soLang'], [48, 'hoangSo']]} tayT={168} tayP={168} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- quyển sổ của cậu ấm, sóng nhạc
export const SoCauAm: React.FC<{dong: [number, string, string][]}> = ({dong}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#3a1f48'}}><Svg><g transform="rotate(-2 960 540)">
      <rect x={270} y={70} width={1380} height={1100} rx={18} fill="#8a1f2c" {...V} strokeWidth={9} /><rect x={310} y={104} width={1300} height={1100} rx={8} fill="#fbf8ee" {...V} />
      <ChuT x={960} y={220} s={82} f="#c22a22">SỔ CỦA CẬU ẤM</ChuT><path d="M 380 256 H 1540" {...V} />
      {dong.map(([tu, viec, tien], i) => { const p = interpolate(f, [tu, tu + 26], [0, 1], clamp), y = 380 + i * 150; return <g key={i}>
        <path d={`M 380 ${y + 32} H 1540`} stroke="#b9b3a4" strokeWidth={4} /><clipPath id={`so-${i}`}><rect x={370} y={y - 80} width={1190 * p} height={120} /></clipPath>
        <g clipPath={`url(#so-${i})`} fontFamily={chuTay} fontWeight={700} fontSize={68} fill="#1f3f8a"><text x={390} y={y + 8}>{viec}</text><text x={1530} y={y + 8} textAnchor="end" fill="#c22a22">{tien}</text></g>
        {p > 0 && p < 1 ? <g transform={`translate(${390 + 1150 * p} ${y + 4})`}><path d="M 0 0 L 22 -40 L 150 -200 L 178 -178 L 48 -18 Z" fill="#e3b43c" {...V} /><circle cx={130} cy={-120} r={46} fill={DA_QUY} {...V} /><path d="M 160 -90 Q 420 160 760 1100" fill="none" stroke={VIEN} strokeWidth={76} /><path d="M 160 -90 Q 420 160 760 1100" fill="none" stroke={DA_QUY} strokeWidth={64} /></g> : null}
      </g>; })}
    </g></Svg></AbsoluteFill>
  );
};
// Dải sóng nhạc chạy ngang; khe: khung hình mà khe im lặng trôi tới giữa màn hình (không có khe thì bỏ trống); noi: bài sau gối lên bài trước
export const SongNhac: React.FC<{khe?: number; gop?: boolean}> = ({khe, gop}) => {
  const f = useCurrentFrame(), v = khe ? theoMoc(f, [[0, 0], [khe, 1]]) : 0, xk = khe ? 1960 - 1000 * v : 1e5, tay = khe ? interpolate(f, [khe + 2, khe + 20], [-700, 0], {...clamp, easing: ease}) : 0;
  const day = !khe && !gop ? interpolate(f, [0, 22, 30, 60], [0, 60, -40, 20], clamp) : 0;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#221638, #120c20)'}}>
      {!khe && !gop ? <Svg><ellipse cx={1420} cy={250} rx={420} ry={250} fill="#54479a" opacity={0.75} /><g transform={`translate(${1420 + Math.sin(f * 1.7) * 6} ${440 + day}) scale(.82)`}><g stroke="#6a60a0" strokeWidth={9}><Bong tay={[-30, -30, -30, -30, -30, -30]} quay={-1} /></g><Bong tay={[-30, -30, -30, -30, -30, -30]} quay={-1} /></g></Svg> : null}
      <Svg>
        {Array.from({length: 48}, (_, i) => {
          const x = 20 + i * 40, h = (70 + 190 * Math.abs(Math.sin(f / 5 + i * 0.9) * Math.sin(i * 1.7 + f / 11))) * (Math.abs(x - xk) < 210 ? 0.02 : 1), sau = x > xk;
          return <rect key={i} x={x - 13} y={690 - h} width={26} height={h * 2} rx={13} fill={gop ? (i < 26 ? '#ff4fa8' : '#3fd8ff') : khe && !sau ? '#ff4fa8' : khe ? '#3fd8ff' : ['#ff4fa8', '#a86cff', '#3fd8ff'][i % 3]} />;
        })}
        {gop ? Array.from({length: 9}, (_, i) => { const h = 90 + 130 * Math.abs(Math.sin(f / 4 + i)); return <rect key={i} x={890 + i * 36} y={690 - h} width={18} height={h * 2} rx={9} fill="#ffe27a" />; }) : null}
      </Svg>
      {khe ? <><Svg><path d={`M ${xk - 14} -40 L ${xk - 26} ${tay + 300}`} stroke="#5b5488" strokeWidth={96} strokeLinecap="round" /></Svg><BanTayCan x={xk - 20} y={tay + 440} s={0.95} xoay={180} da="#3b3560" mauTay="#3b3560" dang={[[0, 'cham'], [khe + 16, 'xoe']]} />
        {f > khe + 4 ? <Svg><path d={`M ${xk - 200} 960 H ${xk + 200} M ${xk - 200} 940 V 980 M ${xk + 200} 940 V 980`} stroke="#fff6d8" strokeWidth={7} /><ChuT x={xk} y={1036} s={52} f="#fff6d8" vien="#1b1414">vài giây im lặng</ChuT></Svg> : null}</> : null}
      {gop ? <Svg><ChuT x={480} y={330} s={64} f="#ff9dd0" vien="#1b1414">bài trước</ChuT><ChuT x={1460} y={330} s={64} f="#9fecff" vien="#1b1414">bài sau</ChuT><path d="M 890 390 H 1200 M 890 370 V 410 M 1200 370 V 410" stroke="#ffe27a" strokeWidth={8} /></Svg> : null}
    </AbsoluteFill>
  );
};
export const BanDia: React.FC = () => {
  const f = useCurrentFrame();
  return <g><rect x={-330} y={-240} width={660} height={240} rx={14} fill="#2a2036" {...V} /><path d="M -300 -190 H 300" stroke="#ff4fa8" strokeWidth={9} /><path d="M -300 -40 H 300" stroke="#3fd8ff" strokeWidth={9} /><ChuT x={0} y={-90} s={62} f="#fff4fb">DJ</ChuT>
    <path d="M -350 -266 H 350 L 330 -236 H -330 Z" fill="#4a3a5c" {...V} />{[-190, 190].map((x) => <g key={x} transform={`translate(${x} -276) scale(1 .34)`}><circle r={104} fill="#171319" {...V} /><g transform={`rotate(${f * 7})`}><circle r={36} fill="#ff4fa8" /><path d="M 0 0 L 90 -20" stroke="#6a6470" strokeWidth={9} /></g></g>)}</g>;
};
// cận bắp chân Khang: dùi cui đặt sẵn
export const BapChan: React.FC<{dat?: number}> = ({dat = 20}) => (
  <><Svg><rect x={0} y={0} width={1920} height={420} fill="#8a2a58" {...V} strokeWidth={9} /><path d="M 0 330 H 1920" stroke={VIEN} strokeWidth={5} opacity={0.4} /><rect x={0} y={960} width={1920} height={130} fill="#33223c" {...V} />
    {[900, 1260].map((x) => <g key={x}><path d={`M ${x - 116} 160 H ${x + 116} V 470 Q ${x} 500 ${x - 116} 470 Z`} fill="#3a3f52" {...V} strokeWidth={9} /><path d={`M ${x - 92} 474 Q ${x - 122} 640 ${x - 62} 860 H ${x + 62} Q ${x + 122} 640 ${x + 92} 474 Q ${x} 502 ${x - 92} 474 Z`} fill="#fbe0c8" {...V} strokeWidth={9} /><path d={`M ${x - 66} 800 H ${x + 66} V 880 H ${x - 66} Z`} fill="#fff" {...V} strokeWidth={7} /><path d={`M ${x - 96} 970 Q ${x - 100} 862 ${x} 868 Q ${x + 104} 862 ${x + 100} 970 Z`} fill="#f1eee6" {...V} strokeWidth={9} /></g>)}</Svg>
    <TayDui x={792} y={650} goc={78} s={2.3} vao={dat} /></>
);
// Hai bàn tay nắm chặt trên ghế, điện truyền sang
export const NamTay: React.FC<{dien?: number; siet?: number}> = ({dien = 1e6, siet = 8}) => {
  const f = useCurrentFrame(), k = siet ? interpolate(f, [0, siet], [230, 0], {...clamp, easing: ease}) : 0, rung = f >= dien ? Math.sin((f - dien) * 1.25) * 5 : 0; // tay đứng yên, có điện mới run nhẹ (2026-12-29: rung ngẫu nhiên bị nhìn thành lỗi)
  const ong = (d: string, w: number, c: string) => <><path d={d} fill="none" stroke={VIEN} strokeWidth={w + 16} strokeLinecap="round" /><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" /></>;
  return <><Svg><rect width={1920} height={1080} fill="#8a2a58" /><path d="M 480 0 V 700 M 1440 0 V 700 M 0 760 H 1920" stroke={VIEN} strokeWidth={7} opacity={0.4} />
    <g transform={`translate(${rung} ${rung * 0.6})`}>
      {ong('M 2080 300 Q 1500 470 1090 640', 118, '#2b3f74')}{ong('M 1180 602 L 1060 650', 100, '#f2cfb0')}<circle cx={1000} cy={668} r={118} fill="#f2cfb0" {...V} strokeWidth={9} />
      <g transform={`translate(${-k} ${-k * 0.4})`}>{ong('M -160 220 Q 420 330 800 560', 150, '#d8413c')}{ong('M 720 512 L 860 590', 120, '#fbe0c8')}<circle cx={920} cy={618} r={128} fill="#fbe0c8" {...V} strokeWidth={9} />{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M ${960 + i * 14} ${548 + i * 52} Q ${1060 + i * 8} ${560 + i * 50} ${1072 - i * 6} ${610 + i * 42}`} fill="none" stroke={VIEN} strokeWidth={56} strokeLinecap="round" /><path d={`M ${960 + i * 14} ${548 + i * 52} Q ${1060 + i * 8} ${560 + i * 50} ${1072 - i * 6} ${610 + i * 42}`} fill="none" stroke="#fbe0c8" strokeWidth={41} strokeLinecap="round" /></g>)}</g>
    </g>
    {f >= dien ? <>{[0, 1, 2, 3].map((i) => { const x = 420 + ((f - dien) * 60 + i * 330) % 1300; return <TiaDien key={i} x={x} y={560 + Math.abs(x - 1000) * -0.32 + 90} r={120} seed={`nt${i}`} />; })}</> : null}
  </Svg></>;
};
// Khang và cô váy xanh cùng nảy bật khỏi ghế, tay vẫn nắm nhau
export const NayDoi: React.FC = () => {
  const f = useCurrentFrame(), len = Math.abs(Math.sin(Math.min(f, 44) / 14)) * 170 * Math.max(0.15, 1 - f / 60);
  return <>{([[820, DUNG, 'khang'], [1080, 'hm001-tiep-vien-2-dung-toc', 'tv2']] as const).map(([x, v, k], i) => <NguoiPhang key={k} x={x} y={GHE - len} s={1} vai={v} seed={k} tu="ghe" quay={0} nhin={0} bieu={[[0, 'kinhHai']]} run={[[0, 40]]} tayT={i ? 70 : 140} tayP={i ? 140 : 70} />)}
    {f < 34 ? <Svg>{[0, 1, 2].map((i) => <TiaDien key={i} x={840 + i * 110} y={690 - len} r={130} seed={`nd${i}`} />)}</Svg> : null}</>;
};
// ba cái bàn khách, miếng dưa bay vèo qua rồi đậu lên đầu ông khách
export const DuaBay: React.FC = () => {
  const f = useCurrentFrame(), x = theoMoc(f, [[2, -60], [30, 1560]], Easing.linear), y = f < 30 ? 420 - Math.sin(Math.PI * Math.min(1, (f + 6) / 37)) * 230 : 0;
  const B: [number, string][] = [[360, 'hm001-khach-1'], [960, 'hm001-khach-2'], [1560, 'hm001-khach-3']];
  return <>
    {B.map(([bx, v], i) => { const t = 4 + i * 11; return <React.Fragment key={bx}><NguoiPhang x={bx} y={980} s={1.05} vai={v} seed={v} quay={0} nhin={[[0, -1], [t, -1], [t + 8, 1]]} nhinY={i === 2 ? [[0, -0.4], [28, -0.4], [34, -1]] : -0.7} bieu={[[0, 'vui'], [t, 'haHoc'], [t + 18, i === 2 ? 'nghiNgo' : 'dai']]} giat={[t]} />
      <Dat x={bx} y={1060}><path d="M -190 -196 H 190 L 200 -168 H -200 Z" fill="#8fb8c8" {...V} /><path d="M -16 -168 H 16 V 0 H -16 Z" fill="#3a2f40" {...V} /><g transform="translate(-100 -258) scale(1.05)"><Bia /></g><path d="M 80 -240 H 124 L 116 -196 H 88 Z" fill="#e8f3f5" {...V} /></Dat></React.Fragment>; })}
    {f < 30 ? <Dat x={x} y={y} xoay={f * 26} s={1.25}><Dua can /></Dat> : <Dat x={1560} y={mat('hm001-khach-3', 'dung', 1560, 980, 1.05)[1] - 122 + Math.max(0, 4 - (f - 30)) * -5} xoay={-8} s={1.2}><Dua can /></Dat>}
    {[0, 1, 2, 3, 4].map((i) => { const t = f - 6 - i * 5; return t > 0 && t < 16 ? <Dat key={i} x={interpolate(6 + i * 5, [2, 30], [-60, 1560])} y={250 + t * t * 1.6}><circle r={9} fill="#e8434e" {...V} strokeWidth={3} /></Dat> : null; })}
  </>;
};
// tóc dựng cao hơn hồi tối: thêm lớp gai phía sau đầu, thước đo bên cạnh
export const TocCao: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => { const f = useCurrentFrame(), k = interpolate(f, [4, 16], [0.2, 1], {...clamp, easing: Easing.out(Easing.back(2))}); return <Dat x={x} y={y} s={s}><path d={`M -98 0 ${[-92, -56, -18, 22, 60, 92].map((a, i) => `L ${a * 1.12 - 10} ${-120 - (i % 2 ? 128 : 98) * k} L ${a + 16} ${-104}`).join(' ')} L 98 0 Z`} fill="#1d1b24" {...V} /></Dat>; };

// ---------------------------------------------------------------- mặt cắt: trần nhà ở trên, hộp đêm ở dưới
export const X_THANG = 420, Y_TRAN = 500;
export const LatCatTran: React.FC<{tren?: React.ReactNode; duoi?: React.ReactNode; giua?: React.ReactNode; tatDen?: boolean}> = ({tren, duoi, giua, tatDen}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#17131a'}}>
      <Svg>
        <path d="M -20 500 V 190 L 960 10 L 1940 190 V 500 Z" fill="#4a3a34" {...V} />{[0, 1, 2].map((i) => <path key={i} d={`M -20 ${270 + i * 90} L 960 ${90 + i * 90} L 1940 ${270 + i * 90}`} fill="none" stroke="#6a4a32" strokeWidth={18} />)}
        {tatDen ? null : <><path d="M 700 70 V 170" stroke={VIEN} strokeWidth={6} /><circle cx={700} cy={190} r={22} fill="#ffe7a8" {...V} /><circle cx={700} cy={190} r={230} fill="#ffcf7a" opacity={0.16} /></>}
        <rect x={1600} y={390} width={120} height={110} fill="#8a6136" {...V} /><path d="M 1600 390 L 1720 500 M 1720 390 L 1600 500" stroke={VIEN} strokeWidth={5} opacity={0.5} /><circle cx={1790} cy={456} r={44} fill="#a9b3c2" {...V} />
        <rect x={-20} y={540} width={1960} height={560} fill="#4a2a58" />{Array.from({length: 14}, (_, i) => <rect key={i} x={i * 142} y={540} width={66} height={440} fill="#3f2350" />)}<rect x={-20} y={1000} width={1960} height={100} fill="#33223c" {...V} />
        {[700, 1180, 1660].map((x, i) => <path key={x} d={`M ${x - 16} 540 H ${x + 16} L ${x + 150 + Math.sin(f / 20 + i * 2) * 120} 1040 H ${x - 150 + Math.sin(f / 20 + i * 2) * 120} Z`} fill={['#ff4fa8', '#8a5cff', '#3fd8ff'][i]} opacity={0.2} />)}
        {[110, 240].map((x) => <g key={x}><rect x={x - 58} y={640} width={116} height={366} rx={10} fill="#2a2430" {...V} /><circle cx={x} cy={740} r={34} fill="#171319" {...V} /><circle cx={x} cy={880} r={46 + 3 * Math.abs(Math.sin(f / 5))} fill="#171319" {...V} /></g>)}
        <g stroke={VIEN} strokeWidth={4} fill="#9aa0a8">{[X_THANG - 62, X_THANG + 48].map((x) => <rect key={x} x={x} y={420} width={14} height={590} />)}{Array.from({length: 10}, (_, i) => <rect key={i} x={X_THANG - 62} y={446 + i * 58} width={124} height={11} />)}</g>
      </Svg>
      {duoi}{giua}
      <Svg><rect x={-20} y={Y_TRAN} width={X_THANG - 100 + 20} height={42} fill="#5a4030" {...V} /><rect x={X_THANG + 100} y={Y_TRAN} width={470} height={42} fill="#5a4030" {...V} /><rect x={1024} y={Y_TRAN} width={920} height={42} fill="#5a4030" {...V} /></Svg>
      {tren}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- lối trên trần: Diệu, bài, dãy bóng đèn
export const DX = 1000, DY = 1000, DS = 1.1; // chỗ ngồi của Diệu
export const QX = 1400; // chỗ ngồi của Quý
const MA_D = 'hm001-manocanh';
export const matD = mat(MA_D, 'bet', DX, DY, DS);
// q: hướng đầu, mỗi đơn vị 45 độ: 0 nhìn thẳng, 1 sang phải, -1 sang trái, 4 quay hẳn vào tường. noi: khoảng đang nói (đầu khẽ lắc, có quầng sáng lạnh)
export const Dieu: React.FC<{q?: Moc | number; tay?: Moc | number; noi?: [number, number][]; cam?: React.ReactNode; lung?: boolean; x?: number; y?: number; s?: number; quang?: number}> = ({q = 1, tay = 12, noi = [], cam, lung, x = DX, y = DY, s = DS, quang = 0.5}) => {
  const f = useCurrentFrame(), so = (v: Moc | number) => (typeof v === 'number' ? v : theoMoc(f, v)), dang = noi.some(([a, b]) => f >= a && f < b);
  const Q = so(q) + (dang ? [0, 0.14, -0.05, 0.1, -0.12][Math.floor(f / 5) % 5] : 0), k = Math.max(-1, Math.min(1, Q)), tP = so(tay);
  const [mx, my] = mat(MA_D, 'bet', x, y, s), [vx, vy] = viTriVai({vai: MA_D, tu: 'bet', x, y, s}, 'T'), g = Q * 45;
  const net = (lech: number) => { const a = ((g + lech) * Math.PI) / 180; return {x: 92 * Math.sin(a), c: Math.cos(a)}; };
  return (
    <>
      {dang ? <AbsoluteFill style={{background: `radial-gradient(circle 330px at ${mx}px ${my}px, rgba(150,225,235,${quang}) 0%, rgba(150,225,235,0) 100%)`}} /> : null}
      <Freeze frame={0}><NguoiPhang x={x} y={y} s={s} vai={MA_D} seed="dieu" tu="bet" tron={1} quay={k * 0.6} anTay={{T: 0}} tayP={tP} cam={{P: cam}} lung={lung} /></Freeze>
      <Svg>
        <g transform={`translate(${vx} ${vy}) scale(${s})`}><path d="M 14 -14 L -20 -4 Q -28 10 -16 22 L 16 18 Z" fill="#8f8a9c" {...V} /><ellipse cx={-21} cy={8} rx={8} ry={13} fill="#c9a882" {...V} transform="rotate(16 -21 8)" /></g>
        {lung ? null : <g transform={`translate(${mx} ${my}) scale(${s}) rotate(${k * 2})`} fill="none" strokeLinecap="round" opacity={0.82}>
          {[-24, 24].map((l) => { const e = net(l); return e.c < 0.12 ? null : <g key={l} transform={`translate(${e.x} 4) scale(${e.c} 1)`}><path d="M -17 0 Q 0 12 17 0" stroke="#5b4636" strokeWidth={6} /><path d="M -12 5 L -17 12 M 0 8 V 16 M 12 5 L 17 12" stroke="#5b4636" strokeWidth={4} /><path d="M -14 -28 Q 0 -36 14 -28" stroke="#a5835f" strokeWidth={5} /></g>; })}
          {(() => { const e = net(0); return e.c < 0.12 ? null : <g transform={`translate(${e.x} 46) scale(${e.c} 1)`}><path d="M -15 0 Q -8 -8 0 -3 Q 8 -8 15 0 Q 0 12 -15 0 Z" fill="#b5505a" stroke="#7a3038" strokeWidth={3} /></g>; })()}
        </g>}
      </Svg>
    </>
  );
};
export const LaBai: React.FC<{n?: number; up?: boolean}> = ({n = 0, up}) => up
  ? <g><rect x={-27} y={-38} width={54} height={76} rx={7} fill="#fbf8ee" {...V} strokeWidth={4} /><rect x={-19} y={-30} width={38} height={60} rx={4} fill="#3f5a9a" /><path d="M -12 -18 L 12 6 M 12 -18 L -12 6 M -12 6 L 0 18 L 12 6" stroke="#dfe8ff" strokeWidth={3} fill="none" /></g>
  : <g><rect x={-27} y={-38} width={54} height={76} rx={7} fill="#fbf8ee" {...V} strokeWidth={4} /><ChuT x={-8} y={-6} s={28} f={n % 2 ? '#1b1414' : '#c8102e'}>{['A', '7', 'K', '3', 'Q', '9'][n % 6]}</ChuT><path transform="translate(10 18) scale(.5)" d={n % 2 ? 'M 0 -26 C -34 2 -14 22 0 8 C 14 22 34 2 0 -26 Z M 0 8 L -9 26 H 9 Z' : 'M 0 24 C -46 -8 -24 -36 0 -14 C 24 -36 46 -8 0 24 Z'} fill={n % 2 ? '#1b1414' : '#c8102e'} /></g>;
export const QuatBai: React.FC<{n?: number; up?: boolean; tu?: number}> = ({n = 4, up, tu = 0}) => <g transform="translate(0 -16)">{Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(i - (n - 1) / 2) * 17}) translate(0 -34)`}><LaBai n={i + tu} up={up} /></g>)}</g>;
// lá bài nằm trên sàn: ép dẹt
export const BaiNam: React.FC<{x: number; y: number; n?: number; up?: boolean; xoay?: number; s?: number}> = ({x, y, n, up = true, xoay = 0, s = 1}) => <Svg><g transform={`translate(${x} ${y}) scale(${1.15 * s} ${0.52 * s}) rotate(${xoay})`}><LaBai n={n} up={up} /></g></Svg>;
// ván bài chia sẵn cho hai người, chồng bài ở giữa. phan: phần nào còn nằm trên sàn
export const BaiSan: React.FC<{dieu?: boolean; quy?: boolean; chong?: boolean; mo?: number[]}> = ({dieu = true, quy = true, chong = true, mo = []}) => <>
  {dieu ? [0, 1, 2, 3].map((i) => <BaiNam key={i} x={DX + 96 + i * 17} y={1024 - i * 3} xoay={8 + i * 5} />) : null}
  {quy ? [0, 1, 2, 3].map((i) => <BaiNam key={i} x={QX - 158 + i * 17} y={1024 - i * 3} xoay={-10 + i * 5} />) : null}
  {chong ? [0, 1, 2, 3, 4].map((i) => <BaiNam key={i} x={(DX + QX) / 2 - 6} y={962 - i * 5} />) : null}
  {mo.map((n, i) => <BaiNam key={`m${i}`} x={(DX + QX) / 2 - 40 + i * 34} y={1006} n={n} up={false} xoay={(i % 2 ? 1 : -1) * 9} />)}
</>;
// dãy bóng đèn dọc lối đi; no: khung hình từng bóng nổ, tính từ bóng xa nhất (bên phải)
export const CHO_DEN: [number, number][] = [[1800, 372], [1440, 330], [1090, 318]];
export const BongDay: React.FC<{no?: (number | undefined)[]; nhap?: boolean}> = ({no = [], nhap}) => {
  const f = useCurrentFrame();
  return <Svg>{CHO_DEN.map(([x, y], i) => {
    const t = no[i] ?? 1e9, tat = f >= t, m = nhap && i === 0 && [0, 3, 4].includes(Math.floor(f / 4) % 7) ? 0.25 : 1, p = f - t;
    return <g key={x}>
      {tat ? null : <circle cx={x} cy={y} r={260} fill="#ffcf7a" opacity={0.13 * m} />}
      <path d={`M ${x} ${y - 130} V ${y - 24}`} stroke={VIEN} strokeWidth={6} /><rect x={x - 11} y={y - 34} width={22} height={20} rx={4} fill="#55585f" {...V} strokeWidth={4} />
      {tat ? <path d={`M ${x - 14} ${y - 14} L ${x - 18} ${y + 4} L ${x - 6} ${y - 4} L ${x + 2} ${y + 10} L ${x + 8} ${y - 4} L ${x + 18} ${y + 2} L ${x + 14} ${y - 14} Z`} fill="#6b6f78" {...V} strokeWidth={4} /> : <circle cx={x} cy={y + 4} r={20} fill="#ffe7a8" {...V} opacity={0.4 + 0.6 * m} />}
      {tat && p < 26 ? <>{p < 5 ? <circle cx={x} cy={y} r={70 + p * 26} fill="#fff6d8" opacity={0.9 - p * 0.16} /> : null}{Array.from({length: 9}, (_, j) => <path key={j} transform={`translate(${x + (random(`mx${i}${j}`) - 0.5) * p * 26} ${y + (random(`my${i}${j}`) - 0.7) * p * 14 + p * p * 0.9}) rotate(${p * 30 + j * 40})`} d="M -9 6 L 0 -11 L 10 5 Z" fill="#fff3c4" {...V} strokeWidth={3} />)}</> : null}
    </g>;
  })}</Svg>;
};
// tối từ phải sang trái theo số bóng đã nổ
export const ToiTran: React.FC<{k: Moc}> = ({k}) => { const f = useCurrentFrame(), v = theoMoc(f, k); return <AbsoluteFill style={{background: `linear-gradient(270deg, rgba(6,5,12,.95) ${v * 72 - 20}%, rgba(6,5,12,0) ${v * 100 + 6}%)`}} />; };
// đống đồ hỏng hai bên Diệu (trong truyện cô ngồi giữa đống đồ)
const DoHong: React.FC = () => <Svg>
  <g transform="translate(640 900) rotate(-7)"><rect x={-120} y={-120} width={240} height={120} fill="#8a6136" {...V} /><path d="M -120 -120 L 120 0 M 120 -120 L -120 0" stroke={VIEN} strokeWidth={5} opacity={0.45} /></g>
  <g transform="translate(610 770) rotate(9)"><rect x={-130} y={-50} width={260} height={76} rx={10} fill="#2a1c36" {...V} /><text y={10} textAnchor="middle" fontFamily='Arial, "Segoe UI", sans-serif' fontWeight={900} fontSize={54} fill="#8a6a86">KIM ĐỈ</text><path d="M 96 -48 L 74 -10 L 100 4 L 84 24" fill="none" stroke={VIEN} strokeWidth={5} /></g>
  <g transform="translate(800 912)"><ellipse cx={0} cy={-34} rx={46} ry={34} fill="#55585f" {...V} /><circle cx={0} cy={-34} r={17} fill="#22202a" {...V} /><path d="M 40 -20 q 40 30 70 6" fill="none" stroke={VIEN} strokeWidth={9} /></g>
</Svg>;
export const tran = (nguoi: DanCanh['nguoi'] = {}, p: {no?: (number | undefined)[]; nhap?: boolean} = {}): DanCanh => trenTran(nguoi, undefined, <><DoHong /><BongDay {...p} /></>);
export const quyBet = (them: Partial<Nguoi> = {}): Nguoi => ({vai: AT, x: QX, y: 1000, tu: 'bet', h: -1, s: 1.1, ...them});
export const tayD = (goc: number) => viTriTay({vai: MA_D, tu: 'bet', x: DX, y: DY, s: DS}, 'P', goc);
// Quý chui lên khỏi miệng thang ở mép trái
export const ChuiLen: React.FC<{tu?: number; den?: number; vai?: string; bieu?: PropsNguoi['bieu']}> = ({tu = 0, den = 40, vai = AT, bieu = [[0, 'met']]}) => {
  const f = useCurrentFrame(), y = theoMoc(f, [[tu, 1370], [tu + (den - tu) * 0.45, 1230], [tu + (den - tu) * 0.55, 1230], [den, 1105]]);
  return <><Svg><ellipse cx={220} cy={926} rx={150} ry={26} fill="#0b0910" {...V} /></Svg><div style={{position: 'absolute', inset: 0, clipPath: 'inset(-500px -500px 152px -500px)'}}><NguoiPhang x={220} y={y} s={1.1} vai={vai} seed="quy" quay={0.7} nhin={1} bieu={bieu} tayT={60} tayP={60} /></div></>;
};
export const Tien: React.FC<{n?: number; tu?: number; cach?: number; x?: number; y?: number; s?: number}> = ({n = 5, tu = 0, cach = 5, x = 960, y = 700, s = 1}) => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: n}, (_, i) => { const a = tu + i * cach; return f < a ? null : <g key={i} transform={`translate(${x + (i - (n - 1) / 2) * 70 * s} ${y - i * 7}) rotate(${(i - (n - 1) / 2) * 7}) scale(${s * nay(f, a)})`}><rect x={-160} y={-74} width={320} height={148} rx={8} fill={i % 2 ? '#e9c9d9' : '#d5e4c4'} {...V} strokeWidth={6} /><rect x={-144} y={-58} width={288} height={116} rx={4} fill="none" stroke="#7a1722" strokeWidth={4} /><ChuT x={0} y={-16} s={33} f="#7a1722">ÂM PHỦ</ChuT><ChuT x={0} y={36} s={48} f="#7a1722">10.000</ChuT></g>; })}</Svg>;
};
export const MuaTien: React.FC = () => { const f = useCurrentFrame(); return <Svg>{Array.from({length: 22}, (_, i) => { const x = 80 + ((i * 337) % 1760), y = ((i * 211 + f * (7 + (i % 4))) % 1200) - 100; return Math.abs(x - 960) < 190 && y > 330 ? null : <g key={i} transform={`translate(${x + Math.sin(f / 9 + i) * 26} ${y}) rotate(${Math.sin(f / 8 + i) * 50})`}><rect x={-52} y={-25} width={104} height={50} rx={5} fill={i % 2 ? '#e9c9d9' : '#d5e4c4'} {...V} strokeWidth={3.5} /><circle r={13} fill="none" stroke="#7a1722" strokeWidth={4} /></g>; })}</Svg>; };
export const TimBay: React.FC<{x: number; pha?: number}> = ({x, pha = 0}) => { const f = useCurrentFrame() + pha; return <Svg>{[0, 1, 2, 3].map((i) => { const t = ((f + i * 22) % 88) / 88; return <path key={i} transform={`translate(${x + (i - 1.5) * 90 + Math.sin(f / 10 + i) * 14} ${520 - t * 260}) scale(${1.1 + 0.4 * t})`} d="M 0 24 C -46 -8 -24 -36 0 -14 C 24 -36 46 -8 0 24 Z" fill="#e8436e" stroke={VIEN} strokeWidth={4} opacity={1 - t} />; })}</Svg>; };
export const ThungTien: React.FC = () => <g><path d="M -130 -96 Q -90 -170 -40 -120 Q 0 -186 50 -122 Q 90 -160 130 -96 Z" fill="#d5e4c4" {...V} />{[-80, -10, 62].map((x, i) => <g key={x} transform={`translate(${x} -122) rotate(${i * 14 - 16})`}><rect x={-46} y={-22} width={92} height={44} fill={i % 2 ? '#e9c9d9' : '#eef2dc'} {...V} strokeWidth={3.5} /><circle r={11} fill="none" stroke="#7a1722" strokeWidth={4} /></g>)}<rect x={-140} y={-100} width={280} height={100} rx={5} fill="#c98f58" {...V} /><path d="M -140 -60 H 140" stroke="#e7cf9a" strokeWidth={16} /></g>;

// ---------------------------------------------------------------- cảnh 22
// dọc lối đi: bóng xa nhất tắt trước, bóng tối nuốt từng khung một
export const HanhLang: React.FC<{no: number[]}> = ({no}) => {
  const f = useCurrentFrame(), z = [7, 5.2, 3.9, 2.9, 2.1, 1.5], cx = 960, cy = 470;
  const o = (d: number) => ({x: cx - 1000 / d, y: cy - 560 / d, w: 2000 / d, h: 1200 / d});
  const i1 = no.filter((t) => f >= t).length;
  return (
    <AbsoluteFill style={{background: '#4a3426'}}><Svg>
      {[...z].reverse().map((d, r) => { const a = o(d), i = z.length - 1 - r; return <g key={d}><rect x={a.x} y={a.y} width={a.w} height={a.h} fill={['#241a16', '#2c201a', '#35271f', '#3e2d23', '#463328', '#4a372a'][i]} {...V} strokeWidth={30 / d + 3} /><path d={`M ${a.x} ${a.y + a.h * 0.86} H ${a.x + a.w}`} stroke="#1b1414" strokeWidth={18 / d} /></g>; })}
      <path d={`M 0 1130 L ${cx - 143} 556 H ${cx + 143} L 1920 1130 Z`} fill="#6a4a34" stroke={VIEN} strokeWidth={5} />{[-0.6, -0.2, 0.2, 0.6].map((t) => <path key={t} d={`M ${cx + t * 143} 556 L ${cx + t * 1500} 1130`} stroke={VIEN} strokeWidth={4} opacity={0.4} />)}
      {z.map((d, i) => { const y = cy - 470 / d, t = no[i] ?? 1e9, tat = f >= t; return <g key={d}><path d={`M ${cx} ${cy - 560 / d} V ${y}`} stroke={VIEN} strokeWidth={14 / d} />{tat ? null : <circle cx={cx} cy={y} r={620 / d} fill="#ffcf7a" opacity={0.13} />}<circle cx={cx} cy={y + 20 / d} r={52 / d} fill={tat ? '#33303a' : '#ffe7a8'} {...V} strokeWidth={14 / d} /></g>; })}
      {i1 ? (() => { const d = z[Math.min(i1, z.length) - 1], a = o(d); return <><defs><radialGradient id="hl-toi"><stop offset={0.62} stopColor="#05040a" /><stop offset={1} stopColor="#05040a" stopOpacity={0} /></radialGradient></defs><ellipse cx={cx} cy={a.y + a.h / 2 + 20} rx={a.w * 0.86} ry={a.h * 0.86} fill="url(#hl-toi)" /></>; })() : null}
      {no.map((t, i) => (f >= t && f < t + 4 ? <circle key={t} cx={cx} cy={cy - 450 / z[i]} r={260 / z[i]} fill="#fff6d8" opacity={0.85} /> : null))}
    </Svg><AbsoluteFill style={{background: '#05040a', opacity: 0.1 * i1}} /></AbsoluteFill>
  );
};
// ma nơ canh rời khớp, đổ sụp thành một đống nhựa
export const ManoSup: React.FC<{tu?: number; san?: boolean}> = ({tu = 14, san}) => {
  const f = useCurrentFrame(), t = san ? 1e3 : f - tu;
  const roi = (y0: number, y1: number, tre: number) => { const p = Math.max(0, t - tre), y = y0 + p * p * 1.5; if (y < y1) return y; const q = p - Math.sqrt((y1 - y0) / 1.5); return y1 - Math.max(0, Math.sin(Math.min(Math.PI, q / 3))) * 26; };
  const g = (den: number, tre: number, dai = 16) => interpolate(t, [tre, tre + dai], [0, den], {...clamp, easing: Easing.out(Easing.quad)});
  if (t < 0) return <Dieu q={0.6} tay={40} />;
  const NH = '#e9cfae', [mx, my] = matD;
  const mieng = (x: number, y: number, xoay: number, n: React.ReactNode) => <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${DS})`}>{n}</g>;
  return <Svg>
    <ellipse cx={DX} cy={1006} rx={230} ry={20} fill="#000" opacity={0.35} />
    {[-1, 1].map((b) => <React.Fragment key={b}>{mieng(DX + b * (60 + g(70, 6)), 970, b * g(40, 6), <g><rect x={-62} y={-17} width={124} height={34} rx={17} fill="#5d5869" {...V} /><circle cx={b * 62} r={17} fill="#c9a882" {...V} /></g>)}</React.Fragment>)}
    {mieng(DX + g(20, 4), roi(870, 940, 2), g(-24, 4), <path d="M -58 -74 Q 0 -92 58 -74 L 72 66 Q 0 82 -72 66 Z" fill="#8f8a9c" {...V} />)}
    {mieng(DX + 76 + g(130, 3), roi(850, 984, 3), g(100, 3), <g><rect x={-13} y={-8} width={26} height={112} rx={13} fill={NH} {...V} /><rect x={-17} y={-14} width={34} height={46} rx={14} fill="#8f8a9c" {...V} /><circle cy={-10} r={11} fill="#c9a882" {...V} /><circle cy={104} r={17} fill={NH} {...V} /></g>)}
    {mieng(mx - g(150, 8, 26), roi(my, 918, 6), g(-230, 8, 28), <g><ellipse rx={98} ry={94} fill="#eee0cc" {...V} /><path d="M -56 2 Q -38 14 -22 2 M 22 2 Q 38 14 56 2" stroke="#5b4636" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M -15 46 Q -8 38 0 43 Q 8 38 15 46 Q 0 58 -15 46 Z" fill="#b5505a" /><rect x={-15} y={90} width={30} height={22} fill="#c9a882" {...V} /></g>)}
  </Svg>;
};
export const BaiRoi: React.FC<{x: number; y0: number; y1: number; n?: number; cach?: number; s?: number; rong?: number; truot?: boolean}> = ({x, y0, y1, n = 10, cach = 6, s = 1, rong = 160, truot}) => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: n}, (_, i) => { const t = f - i * cach; if (t < 0) return truot ? <g key={i} transform={`translate(${x - 230 + i * 12} ${y0 - 6}) scale(${s * 1.1} ${s * 0.5})`}><LaBai up /></g> : null; const vao = truot ? Math.min(1, t / 12) : 1, p = truot ? Math.max(0, t - 12) : t, y = y0 + p * 7.5; if (y > y1) return null;
    return <g key={i} transform={`translate(${truot && vao < 1 ? x - 230 + i * 12 + (230 - i * 12) * vao : x + Math.sin(p / 9 + i * 2) * rong * Math.min(1, p / 30)} ${truot && vao < 1 ? y0 - 6 : y}) rotate(${Math.sin(p / 8 + i) * 46}) scale(${s * (p > 0 ? Math.cos(p / 6 + i) * 0.5 + 0.7 : 1.1)} ${s * (p > 0 ? 1 : 0.5)})`}><LaBai n={i} up={i % 3 !== 1} /></g>; })}</Svg>;
};
export const CauDao: React.FC = () => {
  const f = useCurrentFrame(), no = f >= 4;
  return <AbsoluteFill style={{background: '#372140'}}><Svg><path d="M 960 -20 V 200 M 860 -20 V 200 M 1060 -20 V 200" stroke={VIEN} strokeWidth={22} /><rect x={660} y={190} width={600} height={720} rx={16} fill="#7c8088" {...V} strokeWidth={10} /><rect x={710} y={240} width={500} height={620} rx={8} fill="#2b2e36" {...V} /><path d="M 960 270 L 900 390 H 950 L 930 490 L 1024 350 H 968 L 996 270 Z" fill="#ffd93b" {...V} />
    <g transform={`translate(960 680) rotate(${no ? 118 : 0})`}><rect x={-26} y={-150} width={52} height={170} rx={14} fill="#c2362e" {...V} strokeWidth={8} /></g><circle cx={960} cy={680} r={46} fill="#9aa0a8" {...V} />
    {no ? <><circle cx={960} cy={620} r={120 + f * 34} fill="#fff6d8" opacity={Math.max(0, 0.95 - f * 0.05)} />{[0, 1, 2].map((i) => <TiaDien key={i} x={820 + i * 140} y={600 + (i % 2) * 90} r={300} seed={`cd${i}`} />)}{Array.from({length: 14}, (_, i) => <circle key={i} cx={960 + (random(`cx${i}`) - 0.5) * f * 90} cy={620 + (random(`cy${i}`) - 0.6) * f * 50 + f * f} r={8} fill="#ffcf3b" />)}</> : null}</Svg></AbsoluteFill>;
};
// ba trăm người đứng im trong tối: Freeze nên không thở, không chớp mắt
const DAM = ['hm001-khach-1', 'hm001-khach-2', 'hm001-khach-3', 'hm001-tiep-vien-1', 'dv-sinh-vien-nam', 'dv-co-gai-thanh-pho', 'dv-dan-ong-trung-nien', 'dv-co-gai-toc-nhuom', 'dv-chang-trai-tre', 'dv-phu-nu-tre'];
export const BaTram: React.FC<{sang?: number}> = ({sang = 0.3}) => <Freeze frame={12}><>
  {([[640, 0.42, 14], [740, 0.52, 12], [860, 0.66, 10], [1000, 0.84, 8], [1190, 1.08, 6]] as const).map(([y, s, n], h) => <div key={y} style={{position: 'absolute', inset: 0, filter: `brightness(${sang * (0.55 + h * 0.14)}) saturate(.45)`}}>
    {Array.from({length: n}, (_, i) => <NguoiPhang key={i} x={(1920 / n) * (i + 0.5) + (h % 2 ? 40 : -24)} y={y + (random(`dy${h}${i}`) - 0.5) * 16} s={s} vai={DAM[(i * 3 + h * 5) % DAM.length]} seed={`bt${h}${i}`} quay={0} bieu={[[0, 'dai']]} anhSang={null} vienSang="rgba(0,0,0,0)" />)}</div>)}
</></Freeze>;
