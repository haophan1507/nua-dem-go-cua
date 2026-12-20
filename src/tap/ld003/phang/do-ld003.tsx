// Đồ vẽ riêng cho ld003 (Đừng mở cửa bằng tay trái). Nét phẳng, viền #1b1414 như nhân vật, màu phẳng.
// Bộ đồ chơi quán phở là khối lắp ghép chung chung, không vẽ dấu hiệu hãng nào.
import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {CanhCuaReu, GO_TROC} from './nen-ld003';

export const V = '#1b1414';
const W = 1920, H = 1080;
export const DA_THU = '#f2cfb0', DA_ME = '#eac3a0', DA_BO = '#d9a77f', DA_LOAN = '#f2cfb0';
export const AO_THU = '#efd98a', AO_ME = '#6f8288', AO_BO = '#6f93b8', AO_KHAI = '#7d8f9c', AO_LOAN = '#7a8a9a';
const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';

export const Svg: React.FC<{children: React.ReactNode; mo?: number}> = ({children, mo = 1}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: mo, overflow: 'visible'}}>{children}</svg>
);
const R: React.FC<{x: number; y: number; w: number; h: number; f: string; r?: number; n?: number}> = ({x, y, w, h, f, r = 0, n = 4}) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={V} strokeWidth={n} strokeLinejoin="round" />
);
const P: React.FC<{d: string; f?: string; n?: number; o?: number}> = ({d, f = 'none', n = 4, o = 1}) => (
  <path d={d} fill={f} stroke={V} strokeWidth={n} strokeLinejoin="round" strokeLinecap="round" opacity={o} />
);
const tienDo = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ease});

// ---------------------------------------------------------------- bộ đồ chơi quán phở
// Gốc: giữa đáy tấm đế; rộng 660, cao khoảng 400 ở s = 1.
// hang: số hàng gạch tường đã lắp (0..5); ghe: số ghế (0..5); ghế cuối kênh một chân; góc trên bên trái lệch một mảnh
const VANG_T = '#e8c866', DO_T = '#c23b30', NAU_T = '#8f5a36';
const VienGach: React.FC<{x: number; y: number; w: number; h: number; f: string; nut?: boolean}> = ({x, y, w, h, f, nut}) => (
  <g>
    {nut ? Array.from({length: Math.max(1, Math.round(w / 34))}, (_, i, n = Math.max(1, Math.round(w / 34))) => <R key={i} x={x + (w / n) * (i + 0.5) - 9} y={y - 9} w={18} h={12} f={f} r={2} n={2.5} />) : null}
    <R x={x} y={y} w={w} h={h} f={f} n={3} />
    <rect x={x + 3} y={y + 3} width={w - 6} height={h * 0.22} fill="#fff" opacity={0.18} />
  </g>
);
export const GheTiHon: React.FC<{chan?: boolean}> = ({chan = true}) => (
  <g>
    <R x={-15} y={-34} w={8} h={34} f={DO_T} n={2.5} />
    {chan ? <R x={7} y={-34} w={8} h={34} f={DO_T} n={2.5} /> : <R x={7} y={-34} w={8} h={25} f={DO_T} n={2.5} />}
    <R x={-21} y={-44} w={42} h={12} f="#d94b3e" r={3} n={3} />
  </g>
);
export const NguoiTiHon: React.FC = () => (
  <g>
    <R x={-26} y={-70} w={52} h={70} f="#f2efe6" r={6} n={3} />
    <R x={-18} y={-56} w={36} h={56} f="#6f93b8" r={3} n={2.5} />
    <P d="M -26 -60 L -44 -26 M 26 -60 L 44 -26" n={14} />
    <path d="M -26 -60 L -44 -26 M 26 -60 L 44 -26" fill="none" stroke="#f2efe6" strokeWidth={8} strokeLinecap="round" />
    <R x={-20} y={-110} w={40} h={40} f="#f0c9a0" r={10} n={3} />
    <R x={-23} y={-128} w={46} h={24} f="#fbfaf5" r={8} n={3} />
    <circle cx={-8} cy={-92} r={3} fill={V} /><circle cx={8} cy={-92} r={3} fill={V} /><path d="M -5 -82 Q 0 -78 5 -82" fill="none" stroke={V} strokeWidth={2.5} strokeLinecap="round" />
  </g>
);
// Năm người tí hon ngồi quay lưng trên ghế (10.2): nón lá, túi chéo, mũ xe ôm, tay áo xắn, áo hoa
const KHACH_TI_HON = [['#8a5a68', '#e0c48a'], ['#b98a5a', '#2b2930'], ['#4f6f8a', '#3f7fa8'], ['#8fae7a', '#2b2930'], ['#cfa39c', '#2b2930']];
const KhachTiHon: React.FC<{i: number}> = ({i}) => {
  const [ao, dau] = KHACH_TI_HON[i];
  return (
    <g transform="translate(0 -44)">
      <R x={-20} y={-46} w={40} h={48} f={ao} r={6} n={3} />
      <path d="M -18 -38 L -30 -8 M 18 -38 L 30 -8" stroke={V} strokeWidth={13} strokeLinecap="round" /><path d={i === 3 ? 'M -18 -38 L -25 -22 M 18 -38 L 25 -22' : 'M -18 -38 L -30 -8 M 18 -38 L 30 -8'} stroke={ao} strokeWidth={8} strokeLinecap="round" />{i === 3 ? <path d="M -25 -22 L -30 -8 M 25 -22 L 30 -8" stroke="#f0c9a0" strokeWidth={8} strokeLinecap="round" /> : null}
      {i === 1 ? <><path d="M -16 -44 L 18 -4" stroke="#3a2f28" strokeWidth={5} /><R x={8} y={-14} w={20} h={16} f="#5e3d24" r={3} n={2.5} /></> : null}
      {i === 4 ? [[-10, -34], [8, -28], [-4, -16], [12, -12], [-13, -8]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4} fill="#b04f5f" />) : null}
      <R x={-17} y={-80} w={34} h={34} f="#f0c9a0" r={9} n={3} />
      {i === 0 ? <P d="M -36 -66 L 0 -102 L 36 -66 Z" f={dau} n={3} /> : <R x={-19} y={-86} w={38} h={i === 2 ? 26 : 22} f={dau} r={9} n={3} />}
    </g>
  );
};
export const QuanPhoDoChoi: React.FC<{nam?: boolean; hang?: number; bien?: boolean; quay?: boolean; doQuay?: boolean; ghe?: number; nguoi?: boolean; nguoiY?: number}> = ({nam, hang = 5, bien = true, quay = true, doQuay = true, ghe = 5, nguoi = true, nguoiY = 0}) => (
  <g>
    {/* đế */}
    {Array.from({length: 15}, (_, i) => <R key={i} x={-314 + i * 43} y={-52} w={20} h={12} f="#9db39a" r={2} n={2.5} />)}
    <P d="M -320 -44 H 320 L 334 -26 H -334 Z" f="#a9bfa6" n={3} />
    <R x={-334} y={-26} w={668} h={26} f="#87a084" r={3} />
    {/* tường vàng */}
    {Array.from({length: hang}, (_, j) => {
      const y = -44 - (j + 1) * 54, lech = j % 2 ? 47 : 0, ds: [number, number][] = [];
      let x = -290;
      if (lech) { ds.push([x, lech]); x += lech; }
      while (x < 290) { const w = Math.min(94, 290 - x); ds.push([x, w]); x += w; }
      return ds.map(([xx, w], i) => {
        const goc = j === 4 && i === 0; // mảnh góc trên bên trái gắn nhầm: nghiêng và nhô ra
        return <g key={`${j}-${i}`} transform={goc ? `translate(-11 -7) rotate(-6 ${xx + w / 2} ${y + 27})` : undefined}><VienGach x={xx} y={y} w={w} h={54} f={goc ? '#dcb84e' : VANG_T} nut={j === hang - 1} /></g>;
      });
    })}
    {/* biển đỏ */}
    {bien ? (
      <g transform="translate(48 0)">
        <R x={-120} y={-282} w={240} h={74} f={DO_T} r={5} />
        <R x={-110} y={-272} w={220} h={54} f="#a92f27" r={3} n={2} />
        <text x={0} y={-229} textAnchor="middle" fontFamily={CHU} fontWeight={900} fontSize={46} fill="#ffe08a" letterSpacing={6}>PHỞ</text>
      </g>
    ) : null}
    {nguoi ? <g transform={`translate(-96 ${-150 + nguoiY})`}><NguoiTiHon /></g> : null}
    {/* quầy */}
    {quay ? (
      <g>
        {[0, 1].map((j) => Array.from({length: 5}, (_, i) => <VienGach key={`${j}-${i}`} x={-200 + i * 88} y={-84 - j * 40} w={88} h={40} f={i % 2 === j ? NAU_T : '#9c6740'} />))}
        <R x={-210} y={-138} w={460} h={16} f="#e9dcc0" r={3} n={3} />
      </g>
    ) : null}
    {quay && doQuay ? (
      <g>
        {/* nồi nước dùng, chồng bát, bó hành */}
        <R x={-134} y={-186} w={78} h={48} f="#9aa3ab" r={6} n={3} /><R x={-140} y={-192} w={90} h={12} f="#b9c1c8" r={5} n={3} />
        {[0, 1, 2, 3].map((i) => <P key={i} d={`M ${20} ${-150 - i * 11} H 76 L 66 ${-139 - i * 11} H 30 Z`} f="#fbfaf5" n={2.5} />)}
        {[-14, -5, 5, 14].map((a) => <path key={a} d={`M 150 -140 L ${150 + a * 2.2} -190`} stroke={V} strokeWidth={10} strokeLinecap="round" />)}
        {[-14, -5, 5, 14].map((a) => <path key={a} d={`M 150 -140 L ${150 + a * 2.2} -190`} stroke="#4f9a4a" strokeWidth={6} strokeLinecap="round" />)}
        <R x={138} y={-158} w={24} h={10} f="#e9dcc0" r={3} n={2.5} />
      </g>
    ) : null}
    {/* năm ghế đẩu xếp dọc theo quầy; ghế cuối kênh */}
    {Array.from({length: ghe}, (_, i) => <g key={i} transform={`translate(${-200 + i * 100} -14)${i === 4 ? ' rotate(7)' : ''}`}><GheTiHon chan={i !== 4} />{nam ? <KhachTiHon i={i} /> : null}</g>)}
  </g>
);

// ---------------------------------------------------------------- gói hàng giấy báo buộc dây đỏ. Gốc giữa; rộng 440, cao 300. Cầm tay thì thu nhỏ.
export const GoiQua: React.FC<{diaChi?: boolean}> = ({diaChi = true}) => (
  <g>
    <P d="M -212 -140 L -190 -152 L 196 -150 L 220 -128 L 214 136 L 192 152 L -198 150 L -222 130 Z" f="#d8cfb8" n={6} />
    {/* chữ báo cũ: vạch xám */}
    {Array.from({length: 11}, (_, i) => <path key={i} d={`M ${-196 + (i % 3) * 8} ${-126 + i * 25} H ${-70 + (i % 4) * 12} M ${-30 + (i % 3) * 10} ${-126 + i * 25} H ${90 - (i % 2) * 20} M ${124} ${-126 + i * 25} H ${196 - (i % 3) * 9}`} stroke="#8d8678" strokeWidth={5} opacity={0.5} />)}
    <rect x={-180} y={-112} width={96} height={56} fill="#9c9484" opacity={0.55} />
    {/* góc sờn */}
    {[[-206, -138], [208, -136], [204, 138], [-208, 138]].map(([x, y], i) => <path key={i} d={`M ${x - 16} ${y + 10} l 12 -18 l 8 14 l 14 -10 l 2 18 Z`} fill="#b79a6a" stroke={V} strokeWidth={2.5} />)}
    {diaChi ? (
      <g transform="rotate(-2)">
        <R x={18} y={34} w={186} h={92} f="#f3ead4" n={3} />
        <text x={34} y={68} fontFamily={chuTay} fontWeight={700} fontSize={29} fill="#2b3a6b">Gửi: cháu Thư</text>
        <path d="M 34 88 q 12 -8 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 20 0 M 32 108 q 12 -8 24 0 t 24 0 t 24 0 t 24 0" fill="none" stroke="#2b3a6b" strokeWidth={3.5} strokeLinecap="round" />
      </g>
    ) : null}
    {/* dây ni lông đỏ */}
    <path d="M 0 -152 V 150 M -218 -10 H 218" stroke={V} strokeWidth={19} /><path d="M 0 -152 V 150 M -218 -10 H 218" stroke="#d2342c" strokeWidth={12} />
    <P d="M 0 -10 Q -62 -62 -64 -22 Q -62 10 0 -10 Q 62 -62 64 -22 Q 62 10 0 -10 Z" f="#d2342c" n={4} />
    <path d="M -4 -6 Q -30 30 -46 34 M 4 -6 Q 24 34 44 30" fill="none" stroke="#d2342c" strokeWidth={9} strokeLinecap="round" />
  </g>
);
// Chú đưa thư: chỉ thấy xe đạp và hai bàn tay đưa gói hàng ra
export const ChuDuaThu: React.FC = () => {
  const f = useCurrentFrame();
  const p = tienDo(f, 0, 26);
  return (
    <g>
      <g transform={`translate(${1010 - 60 * (1 - p)} ${600 + 30 * (1 - p)}) rotate(-3) scale(1.12)`}><GoiQua /></g>
    </g>
  );
};
export const GoiQuaCan: React.FC<{s?: number}> = ({s = 1.9}) => (
  <Svg><ellipse cx={960} cy={900} rx={520} ry={40} fill="rgba(0,0,0,0.35)" /><g transform={`translate(960 560) rotate(-3) scale(${s})`}><GoiQua /></g></Svg>
);

// ---------------------------------------------------------------- hộp đồ chơi: nắp in hình quán phở; mo 0..1 nắp nhấc lên, lộ mảnh giấy
export const HopDoChoi: React.FC<{moTu?: number}> = ({moTu}) => {
  const f = useCurrentFrame();
  const mo = moTu === undefined ? 0 : tienDo(f, moTu, moTu + 26);
  return (
    <Svg>
      <ellipse cx={960} cy={985} rx={640} ry={36} fill="rgba(0,0,0,0.35)" />
      <R x={400} y={560} w={1120} h={400} f="#8f5a36" n={8} r={6} />
      {mo > 0 ? (
        <g>
          <R x={424} y={580} w={1072} h={360} f="#3b2a20" n={5} />
          {Array.from({length: 34}, (_, i) => <R key={i} x={450 + random(`hx-${i}`) * 980} y={720 + random(`hy-${i}`) * 180} w={34 + random(`hw-${i}`) * 40} h={26} f={['#e8c866', '#c23b30', '#8f5a36', '#a9bfa6', '#f2efe6'][i % 5]} r={3} n={3} />)}
        </g>
      ) : null}
      <g transform={`translate(0 ${-330 * mo}) rotate(${-4 * mo} 960 540)`}>
        <R x={380} y={150} w={1160} h={800} f="#d9b45a" n={9} r={8} />
        <R x={412} y={182} w={1096} h={736} f="#f3e6c4" n={5} r={4} />
        <g transform="translate(960 850) scale(1.46)"><QuanPhoDoChoi nguoi={false} /></g>
        <R x={412} y={182} w={1096} h={74} f="#b3332a" n={4} r={4} />
        <text x={960} y={234} textAnchor="middle" fontFamily={CHU} fontWeight={900} fontSize={44} fill="#ffe9b0" letterSpacing={4}>QUÁN PHỞ KIỂU CŨ</text>
      </g>
      {mo > 0 ? <g transform={`translate(960 ${720 - 40 * mo}) rotate(5) scale(${0.6 + 0.4 * mo})`} opacity={mo}><P d="M -150 -96 L 150 -100 L 154 96 L -148 100 Z" f="#f7f0dc" n={6} /><path d="M 0 -98 V 98 M -150 0 H 152" stroke="#cdbf9c" strokeWidth={5} /></g> : null}
    </Svg>
  );
};

// ---------------------------------------------------------------- mảnh giấy của bố: chữ to, xiêu vẹo như chữ học sinh. hien: khung bắt đầu viết từng dòng
const CHU_BO: [string, number, number, number][][] = [
  [['Q', 0, 6, -6], ['u', 78, -4, 5], ['à', 138, 8, -4], ['c', 232, -3, 8], ['h', 284, 5, -5], ['o', 346, -6, 4], ['T', 442, 4, -7], ['h', 512, -5, 5], ['ư', 574, 7, -3], ['.', 644, 2, 0]],
  [['B', 0, -4, 5], ['ố', 80, 7, -6], ['s', 178, -5, 7], ['ắ', 232, 6, -4], ['p', 296, -3, 6], ['v', 402, 8, -6], ['ề', 462, -4, 4], ['.', 526, 4, 0]],
];
export const ManhGiay: React.FC<{dong1?: number; dong2?: number; s?: number; x?: number; y?: number; xoay?: number}> = ({dong1 = -99, dong2 = -99, s = 1, x = 960, y = 540, xoay = -3}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${s})`}>
      <P d="M -470 -300 L 466 -312 L 478 296 L -462 308 Z" f="#f7f0dc" n={8} />
      <path d="M 2 -306 V 300 M -466 0 H 472" stroke="#d9ccaa" strokeWidth={6} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M -440 ${-210 + i * 76} H 446`} stroke="#b9cbd8" strokeWidth={3} opacity={0.7} />)}
      {CHU_BO.map((d, j) => d.map(([c, cx, dy, r], i) => (
        <text key={`${j}-${i}`} x={-340 + cx} y={(j ? 150 : -60) + dy * 1.6} transform={`rotate(${r} ${-340 + cx} ${j ? 150 : -60})`} fontFamily={chuTay} fontWeight={700} fontSize={138} fill="#23357a" opacity={interpolate(f, [(j ? dong2 : dong1) + i * 2, (j ? dong2 : dong1) + i * 2 + 3], [0, 1], clamp)}>{c}</text>
      )))}
    </g>
  );
};
// Tay mẹ giữ mảnh giấy rất lâu; giat: khung Thư giật lại
export const TayMeCamGiay: React.FC<{giat?: number}> = ({giat = 9999}) => {
  const f = useCurrentFrame();
  const g = tienDo(f, giat, giat + 10);
  return (
    <>
      <Svg><g transform={`translate(${150 * g} ${520 * g}) rotate(${14 * g} 960 540)`}><ManhGiay s={0.95} y={470} /></g></Svg>
      <TayTronCan x={470} y={640} s={0.86} xoay={26} da={DA_ME} mauTay={AO_ME} tuDuoi seed="me-t" />
      <TayTronCan x={1440} y={650} s={0.86} xoay={-24} da={DA_ME} mauTay={AO_ME} tuDuoi seed="me-p" />
      {g > 0 ? <TayTronCan x={1010 + 150 * g} y={900 + 420 * g} s={0.66} xoay={4} da={DA_THU} mauTay={AO_THU} tuDuoi seed="thu-giat" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- tờ lịch tháng, bút đỏ gạch từng ngày. Gốc giữa; rộng 560, cao 660.
export const ToLich: React.FC<{gach?: number; net?: number; tu?: number; buoc?: number; dam?: number; thang?: string; soNgay?: number}> = ({gach = 14, net = 0, tu = 0, buoc = 12, dam = 9, thang = 'THÁNG TƯ', soNgay = 30}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <P d="M 0 -392 L -60 -330 M 0 -392 L 60 -330" n={5} /><circle cx={0} cy={-394} r={9} fill="#7c8088" stroke={V} strokeWidth={4} />
      <R x={-280} y={-330} w={560} h={660} f="#f7f0dc" n={7} r={4} />
      <R x={-280} y={-330} w={560} h={130} f="#b3332a" n={7} r={4} />
      <text x={0} y={-242} textAnchor="middle" fontFamily={CHU} fontWeight={900} fontSize={68} fill="#ffe9b0">{thang}</text>
      {Array.from({length: soNgay}, (_, i) => {
        const x = -228 + (i % 7) * 76, y = -140 + Math.floor(i / 7) * 92;
        const xong = i < gach, moi = !xong && i < gach + net, p = moi ? tienDo(f, tu + (i - gach) * buoc, tu + (i - gach) * buoc + 7) : xong ? 1 : 0;
        return (
          <g key={i}>
            <text x={x} y={y + 16} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={44} fill={i % 7 === 6 ? '#b3332a' : '#3a332e'}>{i + 1}</text>
            {p > 0 ? <path d={`M ${x - 26} ${y + 22} L ${x - 26 + 54 * p} ${y + 22 - 44 * p}`} stroke="#d2201c" strokeWidth={moi ? dam : 7} strokeLinecap="round" /> : null}
          </g>
        );
      })}
    </g>
  );
};
export const LichTreo: React.FC<{gach?: number; thang?: string; soNgay?: number}> = ({gach = 15, ...r}) => <g transform="scale(0.3)"><ToLich gach={gach} {...r} /></g>;
export const LichCan: React.FC<{gach: number; net: number; tu?: number; buoc?: number; dam?: number; thang?: string; soNgay?: number}> = ({gach, net, tu = 6, buoc = 14, dam = 9, thang, soNgay}) => {
  const f = useCurrentFrame();
  const i = Math.min(gach + net - 1, gach + Math.max(0, Math.floor((f - tu) / buoc)));
  const p = tienDo(f, tu + (i - gach) * buoc, tu + (i - gach) * buoc + 7);
  const S = 1.45, x = 960 + (-228 + (i % 7) * 76 - 26 + 54 * p) * S, y = 560 + (-140 + Math.floor(i / 7) * 92 + 22 - 44 * p) * S;
  return (
    <>
      <Svg><rect width={W} height={H} fill="#d9cfb4" /><g transform={`translate(960 560) scale(${S})`}><ToLich gach={gach} net={net} tu={tu} buoc={buoc} dam={dam} thang={thang} soNgay={soNgay} /></g>
        <g transform={`translate(${x} ${y}) rotate(48)`}><R x={-13} y={-250} w={26} h={222} f="#d2201c" n={6} r={6} /><P d="M -13 -30 L 0 0 L 13 -30 Z" f="#f0c9a0" n={5} /></g></Svg>
      <TayTronCan x={x + 122} y={y - 106} s={0.62} xoay={-28} da={DA_THU} mauTay={AO_THU} tuDuoi seed="thu-lich" />
    </>
  );
};

// ---------------------------------------------------------------- túi bánh pía bố mang về (gốc giữa đáy)
export const TuiBanhPia: React.FC = () => (
  <g>
    <P d="M -70 -300 Q -60 -400 0 -400 Q 60 -400 70 -300" n={12} /><path d="M -70 -300 Q -60 -400 0 -400 Q 60 -400 70 -300" fill="none" stroke="#e7e0cf" strokeWidth={6} />
    <P d="M -170 -300 L -190 -10 Q 0 24 190 -10 L 170 -300 Z" f="#eef0e6" n={7} o={0.95} />
    {[[-84, -66], [84, -66], [0, -66], [-84, -134], [84, -134], [0, -134]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={56} ry={32} fill="#e2a94e" stroke={V} strokeWidth={5} /><ellipse cx={x} cy={y - 7} rx={40} ry={18} fill="#f3cd7e" /><circle cx={x} cy={y - 8} r={8} fill="#c23b30" /></g>)}
    <R x={-118} y={-262} w={236} h={76} f="#c23b30" n={5} r={6} />
    <text x={0} y={-208} textAnchor="middle" fontFamily={CHU} fontWeight={900} fontSize={38} fill="#ffe9b0">BÁNH PÍA</text>
  </g>
);
// Bàn tay PHẢI của bố, vết bỏng cũ trên mu: gốc ở tâm bàn tay. Đặt trong lớp người.
export const VetBong: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><path d="M -62 -40 Q -30 -78 18 -62 Q 66 -50 54 -8 Q 60 30 12 34 Q -34 48 -58 14 Q -82 -12 -62 -40 Z" fill="#f0cdb0" stroke="#b98563" strokeWidth={5} /><path d="M -38 -26 Q -10 -40 14 -30 M -30 4 Q 0 -8 30 2" fill="none" stroke="#c99876" strokeWidth={5} strokeLinecap="round" /></g>
);
export const TayBoXoaDau: React.FC<{x?: number; y?: number}> = ({x = 980, y = 330}) => {
  const f = useCurrentFrame();
  const dx = Math.sin(f / 8) * 46;
  return <TayTronCan x={x + dx} y={y} s={0.94} xoay={34} da={DA_BO} mauTay={AO_BO} seed="bo-xoa"><g /></TayTronCan>;
};
export const TayBoCoVet: React.FC<{x?: number; y?: number}> = ({x = 980, y = 330}) => {
  const f = useCurrentFrame();
  const dx = Math.sin(f / 8) * 46;
  return <><TayBoXoaDau x={x} y={y} /><Svg><g transform={`translate(${x + dx} ${y}) rotate(12)`}><VetBong s={0.95} /></g></Svg></>;
};

// ---------------------------------------------------------------- mảnh nhựa rời và tờ hướng dẫn
const MAU_MANH = ['#e8c866', '#c23b30', '#8f5a36', '#a9bfa6', '#f2efe6', '#9aa3ab', '#4f9a4a'];
const Manh: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x} ${y}) rotate(${random(`mr-${k}`) * 180 - 90})`}><VienGach x={-30 - (k % 3) * 12} y={-16} w={60 + (k % 3) * 24} h={34} f={MAU_MANH[k % 7]} nut /></g>
);
export const ManhTungTrenSan: React.FC<{n?: number; rong?: number}> = ({n = 16, rong = 500}) => (
  <g>{Array.from({length: n}, (_, k) => <g key={k} transform={`translate(${(random(`sx-${k}`) - 0.5) * rong} ${(random(`sy-${k}`) - 0.5) * 60}) scale(0.3)`}><Manh x={0} y={0} k={k} /></g>)}</g>
);
export const ManhVaHuongDan: React.FC = () => {
  const f = useCurrentFrame();
  const lac = Math.sin(f / 16) * 6, keo = tienDo(f, 40, 70) - tienDo(f, 110, 136);
  return (
    <>
      <Svg>
        <rect width={W} height={H} fill="#7e6a50" />
        {[160, 420, 700, 960].map((y) => <path key={y} d={`M 0 ${y} H 1920`} stroke="#5e4c38" strokeWidth={5} opacity={0.6} />)}
        {Array.from({length: 46}, (_, k) => {
          const p = interpolate(f, [k * 0.4, k * 0.4 + 9], [0, 1], {...clamp, easing: ease});
          const x = 70 + random(`px-${k}`) * 1780, y = 90 + random(`py-${k}`) * 920;
          return <g key={k} opacity={p}><Manh x={x} y={y - 160 * (1 - p)} k={k} /></g>;
        })}
        <g transform="translate(560 560) rotate(-6)">
          <R x={-330} y={-400} w={660} h={800} f="#f7f0dc" n={7} r={4} />
          <text x={0} y={-330} textAnchor="middle" fontFamily={CHU} fontWeight={900} fontSize={44} fill="#b3332a">HƯỚNG DẪN LẮP</text>
          {[[-165, -160, 1], [165, -160, 2], [-165, 200, 3], [165, 200, 5]].map(([x, y, h], i) => (
            <g key={i}><R x={x - 145} y={y - 140} w={290} h={300} f="#e9f0f2" n={4} r={6} />
              <text x={x - 128} y={y - 96} fontFamily={CHU} fontWeight={900} fontSize={38} fill={V}>{i + 1}</text>
              <g transform={`translate(${x} ${y + 120}) scale(0.4)`}><QuanPhoDoChoi hang={h} bien={i > 2} quay={i > 1} doQuay={i > 2} ghe={i > 2 ? 5 : 0} nguoi={false} /></g></g>
          ))}
        </g>
        <g transform={`translate(${1290 - 420 * keo} ${640 - 130 * keo + lac}) rotate(-14) scale(1.7)`}><VienGach x={-48} y={-22} w={96} h={48} f="#e8c866" nut /></g>
      </Svg>
      <TayTronCan x={1370 - 420 * keo} y={740 - 130 * keo + lac} s={0.72} xoay={-10} da={DA_THU} mauTay={AO_THU} tuDuoi seed="thu-manh" />
    </>
  );
};
// Cận bộ đồ chơi: tay đặt người tí hon sau quầy (dat: khung bắt đầu hạ)
export const DoChoiCan: React.FC<{nguoi?: boolean; dat?: number; s?: number; y?: number; ghe?: number}> = ({nguoi = false, dat, s = 2.1, y = 930, ghe = 5}) => {
  const f = useCurrentFrame();
  const p = dat === undefined ? 1 : tienDo(f, dat, dat + 30), rut = dat === undefined ? 1 : tienDo(f, dat + 36, dat + 60);
  return (
    <>
      <Svg>
        <ellipse cx={960} cy={y + 8} rx={360 * s} ry={22 * s} fill="rgba(0,0,0,0.35)" />
        <g transform={`translate(960 ${y}) scale(${s})`}><QuanPhoDoChoi nguoi={nguoi || dat !== undefined} nguoiY={-190 * (1 - p)} ghe={ghe} /></g>
      </Svg>
      {dat !== undefined ? <TayTronCan x={960 - 96 * s} y={y - (150 + 150 + 190 * (1 - p)) * s - 420 * rut} s={0.62} xoay={6} da={DA_THU} mauTay={AO_THU} seed="thu-dat" /> : null}
    </>
  );
};
// Cái chân ghế cuối cùng trong tay anh Khải
export const ChanGheCuoi: React.FC = () => {
  const f = useCurrentFrame();
  const p = tienDo(f, 0, 18);
  return (
    <>
      <TayTronCan x={1060 + 160 * (1 - p)} y={640} s={1.15} xoay={-18} da="#f2cfb0" mauTay={AO_KHAI} tuDuoi seed="khai-chan" />
      <Svg><g transform={`translate(${900 + 160 * (1 - p)} 560) rotate(-12) scale(5.4)`}><R x={-5} y={-30} w={10} h={46} f={DO_T} n={2} r={1} /><R x={-9} y={-36} w={18} h={9} f="#d94b3e" n={2} r={2} /></g></Svg>
    </>
  );
};

// ---------------------------------------------------------------- khung TRÊN NÓC TỦ (1.4, 1.5, 10.2): máy ngang mặt quán, người đứng phía sau tủ
// Vẽ đè lên người: mặt nóc tủ từ y 640 trở xuống. Giữ nguyên số đo này ở cả ba cảnh.
export const NOC_Y = 640;
export const NocTu: React.FC<{quan?: boolean; vet?: boolean; nguoi?: boolean; nam?: boolean}> = ({quan = true, vet, nguoi = true, nam}) => (
  <Svg>
    <P d={`M -60 ${NOC_Y} H 1980 L 2080 990 H -160 Z`} f="#a8764a" n={7} />
    <path d={`M 300 ${NOC_Y} L 180 990 M 960 ${NOC_Y} V 990 M 1620 ${NOC_Y} L 1740 990`} stroke="#7a5230" strokeWidth={4} opacity={0.5} />
    {/* lớp bụi mỏng */}
    <path d={`M -60 ${NOC_Y} H 1980 L 2080 990 H -160 Z${vet ? ' M 410 770 H 1040 L 1060 920 H 380 Z' : ''}`} fillRule="evenodd" fill="#cfc4ac" opacity={vet ? 0.55 : 0.42} />
    <R x={-160} y={990} w={2240} h={140} f="#8a5a34" n={7} />
    {quan ? <g transform="translate(720 915) scale(1.02)"><ellipse cx={0} cy={2} rx={352} ry={16} fill="rgba(0,0,0,0.3)" /><QuanPhoDoChoi nguoi={nguoi} nam={nam} /></g> : null}
  </Svg>
);
// Nhìn từ trên xuống: lớp bụi, khoảng chữ nhật sạch bong đúng bằng cái đế
export const VetSachBui: React.FC = () => (
  <Svg>
    <rect width={W} height={H} fill="#a8764a" />
    {[230, 540, 850].map((y) => <path key={y} d={`M 0 ${y} H 1920`} stroke="#7a5230" strokeWidth={5} opacity={0.5} />)}
    {/* lớp bụi thủng một khoảng đúng bằng cái đế: vân ván bên trong liền với mặt tủ, không viền */}
    <path d={`M 0 0 H ${W} V ${H} H 0 Z M 520 360 H 1400 V 720 H 520 Z`} fillRule="evenodd" fill="#d3c9b2" opacity={0.62} />
    {Array.from({length: 120}, (_, i) => ({i, x: random(`bx-${i}`) * W, y: random(`by-${i}`) * H})).filter(({x, y}) => x < 505 || x > 1415 || y < 345 || y > 735).map(({i, x, y}) => <circle key={i} cx={x} cy={y} r={3 + random(`br-${i}`) * 7} fill={i % 2 ? '#efe7d4' : '#b9ad94'} opacity={0.5} />)}
  </Svg>
);

// ---------------------------------------------------------------- bàn là than cũ, mặt bàn phủ vải và hơi nước (gốc giữa chân bàn)
export const BanLaQuanAo: React.FC = () => {
  const f = useCurrentFrame();
  const x = Math.sin(f / 22) * 86;
  return (
    <g>
      <R x={-250} y={-230} w={26} h={230} f="#5e3d24" /><R x={224} y={-230} w={26} h={230} f="#5e3d24" />
      <P d="M -300 -262 H 300 L 296 -196 Q 150 -178 0 -194 Q -150 -178 -296 -196 Z" f="#e9e2d0" n={5} />
      <P d="M -170 -266 Q -60 -290 60 -270 Q 150 -262 220 -266 L 214 -252 H -168 Z" f="#b86a74" n={4} />
      <g transform={`translate(${x} -270)`}>
        <P d="M -70 0 L -54 -30 H 36 Q 70 -24 78 0 Z" f="#7c8088" n={5} /><P d="M -40 -30 Q -40 -66 0 -66 Q 36 -66 34 -30" n={14} /><path d="M -40 -30 Q -40 -66 0 -66 Q 36 -66 34 -30" fill="none" stroke="#5e3d24" strokeWidth={7} />
      </g>
    </g>
  );
};
// Hơi nước bốc lên: cụm khói tròn mờ, vùng giữa (x, y) đi lên
export const HoiNuoc: React.FC<{x: number; y: number; cao?: number; day?: number; s?: number; tu?: number}> = ({x, y, cao = 360, day = 0.6, s = 1, tu = 0}) => {
  const f = useCurrentFrame();
  const vao = interpolate(f, [tu, tu + 24], [0, 1], clamp);
  return (
    <Svg mo={vao}>
      {Array.from({length: 12}, (_, i) => {
        const t = ((f * 1.5 + i * (cao / 12)) % cao) / cao;
        return <ellipse key={i} cx={x + (random(`hn-${i}`) - 0.5) * 190 * s + Math.sin(f / 20 + i) * 18} cy={y - t * cao} rx={(50 + 60 * t) * s} ry={(36 + 46 * t) * s} fill="#fbfaf4" opacity={day * Math.sin(Math.min(1, t * 1.15) * Math.PI)} />;
      })}
    </Svg>
  );
};

// Ghế gỗ tựa nhìn thẳng, gốc giữa chân ghế, mặt ghế cao 96: người ngồi đặt `tu: 'ghe'`, y = sàn - 96
export const GheTua: React.FC<{lung?: boolean}> = ({lung = true}) => (
  <g>
    <ellipse cx={0} cy={2} rx={112} ry={12} fill="rgba(0,0,0,0.28)" />
    {lung ? <><R x={-82} y={-270} w={16} h={180} f="#7a4e2c" /><R x={66} y={-270} w={16} h={180} f="#7a4e2c" /><R x={-88} y={-282} w={176} h={30} f="#8f5f38" r={6} /><R x={-68} y={-206} w={136} h={20} f="#8f5f38" /></> : null}
    <R x={-74} y={-84} w={15} h={74} f="#5e3d24" /><R x={59} y={-84} w={15} h={74} f="#5e3d24" />
    <R x={-92} y={-84} w={18} h={84} f="#7a4e2c" /><R x={74} y={-84} w={18} h={84} f="#7a4e2c" />
    <R x={-72} y={-44} w={144} h={11} f="#5e3d24" n={3} />
    <R x={-102} y={-104} w={204} h={24} f="#a06c40" r={5} />
  </g>
);

// ---------------------------------------------------------------- túi váy cưới (cầm tay, gốc ở quai) và gối ôm
export const TuiVay: React.FC = () => (
  <g>
    <P d="M -16 0 Q -14 -16 0 -16 Q 14 -16 16 0" n={4} />
    <P d="M -34 0 H 34 L 46 150 Q 0 164 -46 150 Z" f="#f6f2ea" n={5} />
    <path d="M 0 4 V 150" stroke="#b9b0a0" strokeWidth={4} /><path d="M -26 132 Q -14 118 -4 134 Q 8 118 18 134 Q 28 120 34 134" fill="none" stroke="#d9a9b4" strokeWidth={5} strokeLinecap="round" />
  </g>
);
export const Goi: React.FC = () => <P d="M -74 -40 Q -86 -8 -74 34 Q 0 46 74 34 Q 86 -8 74 -40 Q 0 -52 -74 -40 Z" f="#b9cbe0" n={5} />;

// ---------------------------------------------------------------- khung CẬN TAY TRÊN NẮM CỬA (1.6, 2.5, 3.6, 4.2, 8.8, 10.1): nhìn từ sau lưng, TAY TRÁI từ bên trái vào, cửa trái là kho
// nam: khung bàn tay chạm nắm cửa; ngap: khung bắt đầu ngập ngừng giữa chừng
export const CanNamCua: React.FC<{da: string; mauTay: string; ngap?: number; nam?: number; rut?: number; tay?: 'T' | 'P'; phai?: React.ReactNode}> = ({da, mauTay, ngap = 20, nam = 70, rut, tay = 'T', phai}) => {
  const f = useCurrentFrame();
  const p = (0.55 * (ngap <= 0 ? 1 : tienDo(f, 0, ngap)) + 0.45 * tienDo(f, nam - 16, nam)) * (rut === undefined ? 1 : 1 - tienDo(f, rut, rut + 20));
  const run = f > ngap && f < nam - 16 ? Math.sin(f / 3) * 4 : 0;
  const NX = 842, NY = 520;
  return (
    <>
      <Svg>
        <rect width={W} height={H} fill="#d9cfb4" />
        <rect x={0} y={860} width={W} height={220} fill="#9aa58f" />
        {/* cửa trái: kho, nắm ở mép phải; cửa phải: nhà vệ sinh, giống hệt */}
        {[[420, 0], [1500, 1]].map(([x, k]) => (
          <g key={k} transform={`translate(${x} 1560)`}>
            <R x={-510} y={-1640} w={1020} h={1700} f="#8a5a34" n={8} />
            <g transform="scale(2.36 4.36)"><CanhCuaReu w={400} h={360} nam={false} /></g>
          </g>
        ))}
        {[NX, NX + 1080].map((x) => <g key={x}><R x={x - 36} y={NY - 96} w={72} h={230} f="#555960" n={7} r={18} /><circle cx={x} cy={NY} r={52} fill="#b08a3e" stroke={V} strokeWidth={8} /><circle cx={x - 14} cy={NY - 16} r={15} fill="#ead08a" /><path d={`M ${x} ${NY + 88} v 22`} stroke={V} strokeWidth={12} strokeLinecap="round" /></g>)}
        <path d="M 240 250 q 60 -50 110 6 q 40 70 -20 104 q -90 24 -110 -30 Z M 560 800 q 70 -30 90 46 q 10 90 -60 90 q -70 -40 -30 -136 Z" fill={GO_TROC} stroke={V} strokeWidth={3} />
      </Svg>
      <TayTronCan x={tay === 'T' ? 170 + (NX - 190) * p : 1620 - (1620 - NX - 20) * p} y={1010 - (1010 - NY) * p + run} s={0.8} xoay={(tay === 'T' ? 1 : -1) * (46 - 8 * p)} da={da} mauTay={mauTay} tuDuoi seed="nam-cua" />
      {phai}
    </>
  );
};
