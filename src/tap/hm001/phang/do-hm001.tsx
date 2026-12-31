// Đồ riêng của hm001. Đồ cầm: gốc ở điểm cầm. Đồ lớn: gốc ở giữa đáy. Cỡ người lớn s = 1.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {VIEN} from '../../../hoat-hinh/phang/toc';

const V = {stroke: VIEN, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const CHU = 'Arial, "Segoe UI", sans-serif'; // Arial Black thiếu dấu tiếng Việt, bị lẫn hai phông
const Chu: React.FC<{x: number; y: number; s: number; f?: string; children: React.ReactNode}> = ({x, y, s, f = VIEN, children}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={CHU} fontWeight={900} fontSize={s} fill={f}>{children}</text>
);

const Lop: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);

// ---------------------------------------------------------------- dùi cui điện và tia điện
export const TiaDien: React.FC<{x?: number; y?: number; r?: number; seed?: string}> = ({x = 0, y = 0, r = 60, seed = 'tia'}) => {
  const f = useCurrentFrame();
  const k = Math.floor(f / 3);
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({length: 5}, (_, i) => {
        const a = (i / 5) * Math.PI * 2 + random(`${seed}-${k}-${i}`);
        const p = (t: number, l: number) => `${Math.cos(a + l) * r * t} ${Math.sin(a + l) * r * t}`;
        const d = `M ${p(0.2, 0)} L ${p(0.55, 0.3)} L ${p(0.65, -0.15)} L ${p(1, 0.1)}`;
        return <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke="#3aa8ff" strokeWidth={9} /><path d={d} stroke="#fff" strokeWidth={3.5} /></g>;
      })}
    </g>
  );
};
export const DuiCuiTem: React.FC<{bat?: boolean}> = ({bat = false}) => (
  <g>
    <rect x={-13} y={-20} width={26} height={60} rx={8} fill="#2a2a32" {...V} />
    <path d="M -13 -2 H 13 M -13 12 H 13 M -13 26 H 13" stroke="#55555f" strokeWidth={3} />
    <rect x={-10} y={-150} width={20} height={134} rx={9} fill="#3b3d48" {...V} />
    <rect x={-16} y={-170} width={32} height={28} rx={8} fill="#e3b43c" {...V} />
    <path d="M -9 -170 v -12 M 9 -170 v -12" {...V} />
    {/* tem giảm giá dán ôm thân dùi, nằm trọn trong bề ngang */}
    <rect x={-10} y={-104} width={20} height={36} fill="#ffd93b" />
    <path d="M -10 -104 H 10 M -10 -68 H 10" stroke={VIEN} strokeWidth={2} />
    <Chu x={0} y={-80} s={17} f="#d0262e">%</Chu>
    {bat ? <TiaDien y={-182} r={56} /> : null}
  </g>
);

// ---------------------------------------------------------------- bình cứu hỏa (một vai của tập)
export const BinhCuuHoa: React.FC<{mac?: 'khong' | 'ao' | 'vay'}> = ({mac = 'khong'}) => (
  <g>
    <rect x={-52} y={-230} width={104} height={230} rx={34} fill="#d0262e" {...V} />
    <rect x={-34} y={-170} width={68} height={74} rx={8} fill="#f4f1ea" {...V} strokeWidth={3} />
    <Chu x={0} y={-138} s={20} f="#d0262e">CỨU</Chu>
    <Chu x={0} y={-112} s={20} f="#d0262e">HỎA</Chu>
    <rect x={-20} y={-262} width={40} height={36} rx={8} fill="#44464f" {...V} />
    <path d="M -4 -262 L -34 -292 H 14 M 18 -250 Q 84 -250 74 -170 L 70 -120" fill="none" stroke={VIEN} strokeWidth={14} strokeLinecap="round" />
    <path d="M -4 -262 L -34 -292 H 14 M 18 -250 Q 84 -250 74 -170 L 70 -120" fill="none" stroke="#55585f" strokeWidth={6} strokeLinecap="round" />
    {mac === 'ao' ? (
      <g>
        <path d="M -54 -228 Q 0 -246 54 -228 L 96 -92 L 66 -78 L 52 -150 L 60 -30 L 12 -34 L 0 -190 L -12 -34 L -60 -30 L -52 -150 L -66 -78 L -96 -92 Z" fill="#25365e" {...V} />
        <path d="M -44 -60 H -16 M 16 -60 H 44" stroke="#e9c25a" strokeWidth={7} strokeLinecap="round" />
        <path d="M -22 -234 L 0 -192 L 22 -234" fill="none" {...V} />
      </g>
    ) : null}
    {mac === 'vay' ? (
      <g>
        <path d="M -52 -176 Q 0 -160 52 -176 L 104 -6 Q 0 26 -104 -6 Z" fill="#ff8fb4" {...V} />
        {[[-44, -110], [10, -74], [52, -40], [-62, -36], [-6, -132], [30, -118], [-20, -36]].map(([x, y]) => (
          <g key={`${x}${y}`}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x + Math.cos(i * 1.256) * 9} cy={y + Math.sin(i * 1.256) * 9} r={6} fill="#fff6d8" />)}<circle cx={x} cy={y} r={5} fill="#f2a31f" /></g>
        ))}
        <path d="M -52 -176 Q 0 -160 52 -176" fill="none" stroke="#c9436e" strokeWidth={10} />
        {/* cúc và son tô lên vòi */}
        {[-150, -126, -102].map((y) => <circle key={y} cx={0} cy={y} r={6} fill="#fff" {...V} strokeWidth={2.5} />)}
        <path d="M 58 -116 q 12 -12 14 0 q 2 -12 14 0 q -6 16 -14 18 q -8 -2 -14 -18 Z" fill="#c8102e" />
        {[-1, 1].map((b) => <ellipse key={b} cx={b * 30} cy={-204} rx={11} ry={7} fill="#ff9db8" opacity={0.85} />)}
      </g>
    ) : null}
  </g>
);

// ---------------------------------------------------------------- ma nơ canh: mặt trơn, khớp gỗ; cụt tay phải (bên trái màn hình)
export const ManoCanh: React.FC<Omit<React.ComponentProps<typeof NguoiPhang>, 'vai' | 'tron'> & {du?: boolean}> = ({du = false, x, y, s = 1, ...p}) => (
  <>
    <NguoiPhang x={x} y={y} s={s} {...p} vai={du ? 'hm001-manocanh-moi' : 'hm001-manocanh'} tron={du ? 0 : 1} anTay={du ? undefined : {T: 0}} />
    {!du && typeof x === 'number' && typeof s === 'number' ? (
      <Lop><g transform={`translate(${x - 56 * s} ${y - 172 * s}) scale(${s})`}>
        {/* mỏm vai nhựa: ống tay cụt chìa ra, đầu có chốt gỗ */}
        <path d="M 6 -16 L -24 -8 Q -30 6 -18 16 L 10 14 Z" fill="#8f8a9c" {...V} />
        <ellipse cx={-23} cy={4} rx={8} ry={13} fill="#c9a882" {...V} transform="rotate(16 -23 4)" />
      </g></Lop>
    ) : null}
  </>
);

// ---------------------------------------------------------------- Hắc Mẫu: sáu tay, đẹp và dịu dàng
export const HacMau: React.FC<{x: number; y: number; s?: number; du?: boolean; seed?: string}> = ({x, y, s = 1, du = false, seed = 'hac'}) => {
  const f = useCurrentFrame();
  const tay = (b: number, ex: number, ey: number, hx: number, hy: number, i: number) => {
    const lac = Math.sin(f / 30 + i * 1.3) * 7;
    const d = `M ${b * 48} -236 Q ${b * ex} ${ey} ${b * hx} ${hy + lac}`;
    return (
      <g key={`${b}${i}`} fill="none" strokeLinecap="round">
        <path d={d} stroke={VIEN} strokeWidth={34} />
        <path d={d} stroke="#4b1f52" strokeWidth={24} />
        <circle cx={b * hx} cy={hy + lac} r={16} fill={du ? '#2e2740' : '#4a3f5c'} {...V} />
        <circle cx={b * hx} cy={hy + lac + 2} r={20} fill="none" stroke="#e3b43c" strokeWidth={4} opacity={0.9} />
      </g>
    );
  };
  return (
    <>
      <Lop><g transform={`translate(${x} ${y}) scale(${s})`}>
        <circle cx={0} cy={-330} r={170} fill="none" stroke="#e3b43c" strokeWidth={8} opacity={0.6} />
        {[-1, 1].map((b) => tay(b, 190, -330, 190, -410, 0))}
        {[-1, 1].map((b) => tay(b, 200, -170, 226, -236, 1))}
      </g></Lop>
      <NguoiPhang x={x} y={y} s={s} vai="hm001-hac-mau" seed={seed} tayT={38} tayP={38} />
      <Lop><g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M -56 -418 L -44 -468 L -20 -438 L 0 -486 L 20 -438 L 44 -468 L 56 -418 Q 0 -440 -56 -418 Z" fill="#e3b43c" {...V} />
        <circle cx={0} cy={-448} r={8} fill="#c8102e" {...V} strokeWidth={3} />
      </g></Lop>
    </>
  );
};

// Bóng Khang trên tường, số tay chọn được (2 hoặc 6); bóng đổ, không viền
export const BongTay: React.FC<{tay?: number}> = ({tay = 6}) => (
  <g opacity={0.55} fill="#07060c" stroke="#07060c" strokeLinecap="round">
    <ellipse cx={0} cy={-390} rx={92} ry={88} stroke="none" />
    <path d="M -86 -300 Q 0 -330 86 -300 L 110 -60 L 70 0 H -70 L -110 -60 Z" stroke="none" />
    {Array.from({length: Math.max(0, tay)}, (_, i) => {
      const b = i % 2 ? 1 : -1, t = Math.floor(i / 2);
      const [hx, hy] = [[140, -110], [250, -300], [200, -500]][t] ?? [150, -200];
      const [ex, ey] = [[130, -230], [200, -220], [260, -360]][t] ?? [120, -200];
      return <g key={i}><path d={`M ${b * 66} -276 Q ${b * ex} ${ey} ${b * hx} ${hy}`} fill="none" strokeWidth={34} /><circle cx={b * hx} cy={hy} r={24} stroke="none" /></g>;
    })}
  </g>
);

// Thẻ căn cước nền xanh bạc hà như thẻ Việt Nam (vẽ giản lược)
export const CanCuoc: React.FC = () => (
  <g>
    <rect x={-48} y={-31} width={96} height={62} rx={7} fill="#c4e8d6" {...V} strokeWidth={3.5} />
    <path d="M -46 14 Q -10 -6 16 10 T 46 4 V 22 Q 46 29 39 29 H -39 Q -46 29 -46 22 Z" fill="#9fd6bd" opacity={0.75} />
    <Chu x={0} y={-16} s={6.6} f="#b51f27">CĂN CƯỚC CÔNG DÂN</Chu>
    <rect x={-42} y={-7} width={23} height={29} rx={2} fill="#eef7f2" /><circle cx={-30.5} cy={2} r={6} fill="#3b3440" /><path d="M -40 22 Q -30 6 -21 22 Z" fill="#3b3440" />
    <path d="M -13 -4 h 30 M -13 5 h 52 M -13 14 h 42 M -13 22 h 26" stroke="#2f5a4a" strokeWidth={3} strokeLinecap="round" />
    <rect x={24} y={-10} width={15} height={11} rx={2.5} fill="#e3b43c" stroke={VIEN} strokeWidth={1.5} />
  </g>
);
// Bàn tay thò ra từ bóng tối, lật thẻ lịch sự: tay trắng bệch, bàn tay tròn như tay nhân vật
export const BanTayToi: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="hm001-tay-toi"><stop offset={0.45} stopColor="#0b0910" /><stop offset={1} stopColor="#0b0910" stopOpacity={0} /></radialGradient>
      <linearGradient id="hm001-tay-mo" gradientUnits="userSpaceOnUse" x1={-190} y1={0} x2={-70} y2={0}>
        <stop offset={0} stopColor="#0b0910" /><stop offset={1} stopColor="#dfe5e8" />
      </linearGradient>
    </defs>
    <ellipse cx={-190} cy={0} rx={120} ry={92} fill="url(#hm001-tay-toi)" />
    <path d="M -190 -2 Q -100 -18 0 2" fill="none" stroke={VIEN} strokeWidth={44} strokeLinecap="round" />
    <path d="M -190 -2 Q -100 -18 0 2" fill="none" stroke="url(#hm001-tay-mo)" strokeWidth={34} strokeLinecap="round" />
    <g transform="translate(62 -16) rotate(-12)"><CanCuoc /></g>
    <circle cx={14} cy={4} r={27} fill="#dfe5e8" {...V} />
  </g>
);
export const VongNhuaDo: React.FC = () => (
  <g fill="none"><ellipse cx={0} cy={0} rx={30} ry={14} stroke={VIEN} strokeWidth={18} /><ellipse cx={0} cy={0} rx={30} ry={14} stroke="#d0262e" strokeWidth={10} /><path d="M -20 -10 Q -6 -14 8 -13" stroke="#ff9a9a" strokeWidth={3} strokeLinecap="round" /></g>
);
export const PhongBiDo: React.FC = () => (
  <g>
    <rect x={-56} y={-40} width={112} height={78} rx={6} fill="#c8102e" {...V} />
    <path d="M -56 -36 L 0 6 L 56 -36" fill="none" {...V} />
    <circle cx={0} cy={4} r={14} fill="#e9c25a" {...V} strokeWidth={3} />
  </g>
);
export const ChuKyGiun: React.FC = () => (
  <g>
    <rect x={-170} y={-120} width={340} height={230} rx={8} fill="#f6f1e2" {...V} />
    <path d="M -140 -86 H 140 M -140 -60 H 100 M -140 -34 H 120" stroke="#8a8478" strokeWidth={6} strokeLinecap="round" />
    <path d="M -130 74 H 130" stroke={VIEN} strokeWidth={3} strokeDasharray="10 8" />
    <Chu x={-96} y={20} s={20}>Ký tên:</Chu>
    <path d="M -96 50 q 24 -34 46 -6 t 46 -2 q 20 -30 40 0 t 46 -6 q 14 -12 24 -2" fill="none" stroke="#1f3f8a" strokeWidth={9} strokeLinecap="round" />
  </g>
);
export const HoaDon: React.FC = () => (
  <g>
    <path d="M -76 -108 H 76 V 100 l -19 -10 l -19 10 l -19 -10 l -19 10 l -19 -10 l -19 10 l -19 -10 l -19 10 Z" fill="#fbf8ee" {...V} />
    <Chu x={0} y={-76} s={20}>HÓA ĐƠN</Chu>
    <path d="M -58 -54 H 58 M -58 -34 H 40 M -58 -14 H 58 M -58 6 H 26" stroke="#8a8478" strokeWidth={5} strokeLinecap="round" />
    <g transform="rotate(-14 20 48)" fill="none" stroke="#c8102e" strokeWidth={5}><circle cx={20} cy={48} r={36} /><g stroke="none"><Chu x={20} y={55} s={17} f="#c8102e">TIÊU THỊ</Chu></g></g>
  </g>
);
// Chữ viết bằng son: một phông, làm run nét bằng nhiễu, ngả sang trái (người viết bằng tay không thuận)
const Son: React.FC<{y?: number; s: number; children: string}> = ({y = 0, s, children}) => (
  <g transform={`translate(0 ${y}) skewX(14)`} filter="url(#hm001-son)">
    <text textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={s} fill="#c8102e" stroke="#c8102e" strokeWidth={s / 22} strokeLinejoin="round">{children}</text>
  </g>
);
const LocSon: React.FC = () => (
  <filter id="hm001-son" x="-20%" y="-60%" width="140%" height="220%">
    <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves={2} seed={7} result="n" />
    <feDisplacementMap in="SourceGraphic" in2="n" scale={3.5} xChannelSelector="R" yChannelSelector="G" />
  </filter>
);
export const DongSon: React.FC = () => (
  <g><LocSon /><Son y={12} s={32}>Đừng tin người trả tiền</Son></g>
);
export const LaBaiSon: React.FC = () => (
  <g>
    <LocSon />
    <rect x={-74} y={-104} width={148} height={208} rx={13} fill="#fbf8ee" {...V} />
    <rect x={-60} y={-90} width={120} height={180} rx={7} fill="none" stroke="#3f5a9a" strokeWidth={5} />
    <rect x={-50} y={-80} width={100} height={160} rx={4} fill="none" stroke="#3f5a9a" strokeWidth={2} strokeDasharray="6 6" />
    <g transform="rotate(-8)"><Son y={-4} s={20}>Mai, đếm</Son><Son y={26} s={20}>to lên.</Son></g>
  </g>
);
export const SoTuLanh: React.FC = () => (
  <g>
    <rect x={-70} y={-92} width={140} height={184} rx={10} fill="#2f4a6e" {...V} />
    <rect x={-56} y={-78} width={120} height={156} rx={4} fill="#f6f1e2" {...V} strokeWidth={3} />
    {[-48, -22, 4, 30, 56].map((y) => <path key={y} d={`M -44 ${y} H 50`} stroke="#8a8478" strokeWidth={4} strokeLinecap="round" />)}
    {[-70, -42, -14, 14, 42, 70].map((y) => <circle key={y} cx={-62} cy={y} r={6} fill="#c9ccd2" {...V} strokeWidth={2.5} />)}
  </g>
);
export const BanhBao: React.FC = () => (
  <g>
    {[-1, 1].map((b) => (
      <g key={b} transform={`translate(${b * 36} 0) rotate(${b * 10})`}>
        <path d={`M ${-b * 6} -36 Q ${b * 50} -38 ${b * 48} 6 Q ${b * 40} 34 ${-b * 6} 30 Q ${b * 10} 14 ${-b * 2} -2 Q ${b * 8} -18 ${-b * 6} -36 Z`} fill="#fdf6e6" {...V} />
        <ellipse cx={b * 8} cy={0} rx={9} ry={14} fill="#c98a5a" />
      </g>
    ))}
    <path d="M -8 -50 q -10 -14 2 -28 M 14 -52 q -10 -14 2 -28" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
);
export const QuatDo: React.FC<{mo?: boolean; so?: number}> = ({mo = true, so}) => (
  <g>
    {mo ? (
      <g>
        <path d="M 0 0 L -112 -74 Q 0 -178 112 -74 Z" fill="#d0262e" {...V} />
        {[-78, -40, 0, 40, 78].map((x) => <path key={x} d={`M 0 0 L ${x} ${-124 + Math.abs(x) * 0.44}`} stroke="#8a121a" strokeWidth={3.5} />)}
        <path d="M -90 -92 Q 0 -168 90 -92" fill="none" stroke="#e9c25a" strokeWidth={7} />
        {so ? <Chu x={0} y={-76} s={46} f="#fff6d8">{so}</Chu> : null}
      </g>
    ) : <path d="M -10 10 L -18 -130 Q 0 -146 18 -130 L 10 10 Z" fill="#d0262e" {...V} />}
    <circle cx={0} cy={0} r={8} fill="#e9c25a" {...V} strokeWidth={3} />
  </g>
);
export const Micro: React.FC = () => (
  <g>
    <path d="M -11 -30 L -8 46 H 8 L 11 -30 Z" fill="#33353f" {...V} />
    <circle cx={0} cy={-52} r={28} fill="#c9ccd2" {...V} />
    <path d="M -22 -62 H 22 M -27 -50 H 27 M -22 -38 H 22" stroke="#7c8088" strokeWidth={3} />
  </g>
);
export const CoiTay: React.FC<{quay?: number}> = ({quay = 0}) => (
  <g>
    <rect x={-13} y={0} width={26} height={54} rx={8} fill="#5e3d24" {...V} />
    <circle cx={0} cy={-36} r={46} fill="#d0262e" {...V} />
    <circle cx={0} cy={-36} r={20} fill="#2a2630" {...V} />
    <path d="M 40 -58 L 82 -76 V -16 L 42 -20 Z" fill="#8a121a" {...V} />
    <g transform={`rotate(${quay} 0 -36)`}><path d="M 0 -36 L -62 -36 L -62 -12" fill="none" stroke={VIEN} strokeWidth={12} strokeLinecap="round" /><circle cx={-62} cy={-6} r={11} fill="#c9ccd2" {...V} strokeWidth={3.5} /></g>
  </g>
);
export const BatMiBo: React.FC = () => (
  <g>
    <path d="M -84 -44 Q -70 30 0 30 Q 70 30 84 -44 Z" fill="#f4f1ea" {...V} />
    <ellipse cx={0} cy={-44} rx={84} ry={24} fill="#c98a3a" {...V} />
    <path d="M -54 -44 q 14 -10 28 0 t 28 0 t 28 0" fill="none" stroke="#f6d98a" strokeWidth={7} />
    {[[-36, -50], [6, -38], [40, -50]].map(([x, y]) => <rect key={x} x={x - 14} y={y - 8} width={28} height={16} rx={6} fill="#8a4a32" {...V} strokeWidth={3} />)}
    <path d="M -20 -84 q -16 -20 0 -40 M 22 -86 q -16 -20 0 -40" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
  </g>
);
export const GiuongCu: React.FC = () => (
  <g>
    <rect x={-290} y={-250} width={36} height={250} rx={10} fill="#8a5a34" {...V} />
    <rect x={254} y={-160} width={36} height={160} rx={10} fill="#8a5a34" {...V} />
    <rect x={-260} y={-110} width={520} height={56} rx={12} fill="#f1eee6" {...V} />
    <rect x={-244} y={-162} width={140} height={54} rx={24} fill="#fff" {...V} />
    <path d="M -110 -124 Q 60 -150 262 -116 V -52 H -90 Z" fill="#c9744a" {...V} />
    <path d="M -20 -130 v 74 M 80 -134 v 78 M 176 -130 v 74" stroke="#f3c48a" strokeWidth={8} opacity={0.8} />
    <rect x={-262} y={-58} width={524} height={22} fill="#5e3d24" {...V} />
  </g>
);
// Thùng gỗ to bằng tủ quần áo, nhìn chếch: mặt trước, mặt hông tối hơn, nắp hé, nhãn cam, bụi
export const ThungPhiToc: React.FC<{mo?: boolean}> = ({mo = true}) => (
  <g>
    <ellipse cx={14} cy={2} rx={170} ry={16} fill="#000" opacity={0.25} />
    {/* mặt hông */}
    <path d="M 70 -330 L 142 -372 V -40 L 70 0 Z" fill="#8a6136" {...V} />
    <path d="M 70 -247 L 142 -289 M 70 -165 L 142 -206 M 70 -83 L 142 -123" stroke={VIEN} strokeWidth={3} opacity={0.55} />
    <path d="M 82 -20 L 130 -350" stroke="#6b4826" strokeWidth={14} strokeLinecap="round" />
    {/* mặt trước */}
    <rect x={-130} y={-330} width={200} height={330} fill="#bf8f58" {...V} />
    <path d="M -130 -247 H 70 M -130 -165 H 70 M -130 -83 H 70" stroke={VIEN} strokeWidth={3} opacity={0.5} />
    {[-130, 50].map((x) => <rect key={x} x={x} y={-330} width={20} height={330} fill="#9c7040" {...V} strokeWidth={3} />)}
    {[-120, 60].map((x) => [-308, -188, -106, -22].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={3.5} fill={VIEN} />))}
    {/* miệng thùng và lòng tối */}
    <path d="M -130 -330 L -58 -372 H 142 L 70 -330 Z" fill="#2a1c12" {...V} />
    {/* nắp: tấm gỗ có bề dày, hé một bên khi mo */}
    <g transform={mo ? 'rotate(-9 -130 -332)' : undefined}>
      <path d="M -136 -346 L -62 -390 H 148 L 74 -346 Z" fill="#cfa06a" {...V} />
      <path d="M -136 -346 H 74 V -328 H -136 Z" fill="#a8764a" {...V} />
      <path d="M 74 -346 L 148 -390 V -372 L 74 -328 Z" fill="#7a5430" {...V} />
      <path d="M -96 -370 H 108" stroke={VIEN} strokeWidth={3} opacity={0.4} />
    </g>
    {/* nhãn cũ màu cam */}
    <g transform="rotate(-3 -30 -214)">
      <rect x={-102} y={-246} width={146} height={66} rx={6} fill="#f28a2e" {...V} strokeWidth={4} />
      <Chu x={-29} y={-212} s={27} f="#fff">PHI TỐC</Chu>
      <path d="M -84 -196 H -10 M 2 -196 H 26" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
    </g>
    {[[-80, -60, 26, 7], [-20, -130, 18, 5], [30, -40, 30, 8], [108, -160, 14, 20]].map(([x, y, rx, ry]) => <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} fill="#e9e2d0" opacity={0.3} />)}
  </g>
);
export const CuaBaKhoa: React.FC = () => (
  <g>
    <rect x={-170} y={-600} width={340} height={600} rx={6} fill="#14100f" {...V} />
    <rect x={-146} y={-576} width={292} height={576} fill="#2e2421" {...V} />
    <path d="M -96 -550 V -20 M -10 -550 V -20" stroke="#000" strokeWidth={4} opacity={0.45} />
    {[-430, -310, -190].map((y) => (
      <g key={y}>
        <rect x={50} y={y - 12} width={120} height={24} rx={6} fill="#7c8088" {...V} />
        <path d={`M 84 ${y} v -18 q 16 -22 32 0 v 18`} fill="none" stroke={VIEN} strokeWidth={10} />
        <rect x={76} y={y} width={48} height={44} rx={8} fill="#d9a23a" {...V} />
        <circle cx={100} cy={y + 18} r={6} fill={VIEN} />
      </g>
    ))}
    {/* sáu vết xước */}
    {[-104, -76, -48, -20, 8, 36].map((x, i) => <path key={x} d={`M ${x} ${-360 + (i % 2) * 16} C ${x - 4} -250 ${x - 22} -130 ${x - 18 - (i % 3) * 4} -6`} fill="none" stroke="#d8b184" strokeWidth={6} strokeLinecap="round" />)}
  </g>
);
export const LoaKeo: React.FC = () => (
  <g>
    <path d="M -46 -270 V -336 H 46 V -270" fill="none" stroke={VIEN} strokeWidth={14} strokeLinejoin="round" />
    <rect x={-96} y={-272} width={192} height={244} rx={18} fill="#2a2a33" {...V} />
    <circle cx={0} cy={-190} r={56} fill="#15141a" {...V} /><circle cx={0} cy={-190} r={22} fill="#4a4a55" />
    <circle cx={0} cy={-82} r={36} fill="#15141a" {...V} /><circle cx={0} cy={-82} r={14} fill="#4a4a55" />
    <rect x={-70} y={-262} width={140} height={14} rx={6} fill="#d0262e" />
    {[-60, 60].map((x) => <circle key={x} cx={x} cy={-18} r={22} fill="#15141a" {...V} />)}
  </g>
);
export const XeTaiLoa: React.FC = () => (
  <g>
    <rect x={-360} y={-150} width={480} height={90} rx={10} fill="#3f6c8a" {...V} />
    {[-290, -150, -10].map((x, i) => (
      <g key={x} transform={`translate(${x} -150)`}>
        <rect x={-64} y={-150 - (i === 1 ? 50 : 0)} width={128} height={150 + (i === 1 ? 50 : 0)} rx={10} fill="#2a2a33" {...V} />
        <circle cx={0} cy={-100 - (i === 1 ? 40 : 0)} r={40} fill="#15141a" {...V} /><circle cx={0} cy={-34} r={24} fill="#15141a" {...V} />
      </g>
    ))}
    <path d="M 120 -60 V -270 H 250 L 340 -170 V -60 Z" fill="#e8a81f" {...V} />
    <path d="M 146 -244 H 240 L 302 -176 H 146 Z" fill="#cfe6f2" {...V} />
    {[-270, -170, 240].map((x) => <g key={x}><circle cx={x} cy={-48} r={48} fill="#201d22" {...V} /><circle cx={x} cy={-48} r={18} fill="#c9ccd2" /></g>)}
  </g>
);
export const HomCongDuc: React.FC = () => (
  <g>
    <rect x={-110} y={-200} width={220} height={200} rx={10} fill="#8a2a20" {...V} />
    <rect x={-124} y={-226} width={248} height={34} rx={8} fill="#5e3d24" {...V} />
    <rect x={-48} y={-216} width={96} height={12} rx={4} fill="#160f0c" />
    <Chu x={0} y={-86} s={30} f="#e9c25a">CÔNG ĐỨC</Chu>
  </g>
);

// Danh sách cho bảng duyệt: [tên, nhãn, hình, cỡ phóng, gốc y trong ô 0..1]
export const DS_DO_HM001: [string, string, React.ReactNode, number, number][] = [
  ['DuiCuiTem', 'dùi cui điện, tem giảm giá, đang bật', <DuiCuiTem bat />, 1.3, 0.75],
  ['BinhCuuHoa', 'bình cứu hỏa', <BinhCuuHoa />, 1, 0.82],
  ['BinhCuuHoa ao', 'bình khoác áo của Khang', <BinhCuuHoa mac="ao" />, 1, 0.82],
  ['BinhCuuHoa vay', 'bình mặc váy, tô son', <BinhCuuHoa mac="vay" />, 1, 0.82],
  ['BanTayToi', 'bàn tay trong bóng tối lật thẻ', <BanTayToi />, 1.2, 0.5],
  ['CanCuoc', 'thẻ căn cước', <CanCuoc />, 2.6, 0.5],
  ['VongNhuaDo', 'vòng nhựa đỏ', <VongNhuaDo />, 3.5, 0.5],
  ['PhongBiDo', 'phong bì đỏ', <PhongBiDo />, 2, 0.5],
  ['ChuKyGiun', 'cận chữ ký con giun', <ChuKyGiun />, 1.05, 0.5],
  ['HoaDon', 'hóa đơn dấu đỏ Tiêu thị', <HoaDon />, 1.5, 0.5],
  ['DongSon', 'dòng son trên ghế', <DongSon />, 0.92, 0.5],
  ['LaBaiSon', 'lá bài có dòng son', <LaBaiSon />, 1.55, 0.5],
  ['SoTuLanh', 'sổ của Tủ Lạnh', <SoTuLanh />, 1.7, 0.5],
  ['BanhBao', 'bánh bao bẻ đôi', <BanhBao />, 2.2, 0.55],
  ['QuatDo', 'quạt đỏ mở, đánh số', <QuatDo so={21} />, 1.6, 0.72],
  ['QuatDo gap', 'quạt đỏ gập', <QuatDo mo={false} />, 1.6, 0.72],
  ['Micro', 'micro', <Micro />, 2.2, 0.55],
  ['CoiTay', 'còi quay tay', <CoiTay />, 1.8, 0.55],
  ['BatMiBo', 'bát mì bò', <BatMiBo />, 1.8, 0.65],
  ['GiuongCu', 'giường cũ', <GiuongCu />, 0.68, 0.72],
  ['ThungPhiToc', 'thùng gỗ Phi Tốc, rỗng', <ThungPhiToc />, 0.82, 0.93],
  ['CuaBaKhoa', 'cửa ba ổ khóa, sáu vết xước', <CuaBaKhoa />, 0.57, 0.92],
  ['LoaKeo', 'loa kéo', <LoaKeo />, 0.9, 0.86],
  ['XeTaiLoa', 'xe tải chở loa', <XeTaiLoa />, 0.54, 0.72],
  ['HomCongDuc', 'hòm công đức', <HomCongDuc />, 1.3, 0.82],
  ['BongTay 6', 'bóng sáu tay trên tường', <BongTay tay={6} />, 0.6, 0.92],
  ['BongTay 2', 'bóng hai tay', <BongTay tay={2} />, 0.7, 0.9],
];
