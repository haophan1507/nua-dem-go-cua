// Bối cảnh riêng của ld003 (Đừng mở cửa bằng tay trái), nạp vào kho BOI_CANH khi import.
// Luật trái phải của tập: nhìn từ sau lưng người mở cửa, cửa kho ở BÊN TRÁI, cửa nhà vệ sinh ở BÊN PHẢI. Không lật gương.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {BOI_CANH} from '../../../hoat-hinh/phang/canh/ds-canh';
import type {BoiCanh} from '../../../hoat-hinh/phang/canh/kieu';
import {BongTreo, QuangSang} from '../../../hoat-hinh/phang/canh/khoi/den';
import {BanGo, CuaSo, OCua, TuongTrong} from '../../../hoat-hinh/phang/canh/khoi/nha';
import {Mua, PhoNgoai, Troi} from '../../../hoat-hinh/phang/canh/khoi/ngoai';
import {BaoTai, GiuongSat, KhungAnh, LoThung, ThungGo} from '../../../hoat-hinh/phang/canh/khoi/noi-that';
import {CongTac, TranhTre} from '../../../hoat-hinh/phang/canh/khoi/noi-that-2';
import {Dat, Hcn, K, Ke, Mang, Tron} from '../../../hoat-hinh/phang/canh/khoi/ve';
import {M, useMau} from '../../../hoat-hinh/phang/canh/mau';

export const SAN0 = 790;
export const REU = '#5d7a5c', REU_TOI = '#47604a', GO_TROC = '#8a6140';
const TUONG = '#d9cfb4', TUONG_TOI = '#b8ac8c';

// Nền gạch hoa: ô vuông theo phối cảnh, mỗi ô một bông bốn cánh
export const GachHoa: React.FC<{y?: number; mau?: string}> = ({y = SAN0, mau = '#b9a78c'}) => {
  const m = useMau();
  const B = 1140, hang = [0, 0.13, 0.31, 0.55, 1];
  const xTai = (i: number, t: number) => 960 + (i - 9) * (150 + 170 * t);
  return (
    <g>
      <Hcn x={-100} y={y} w={2120} h={B - y} f={mau} khongVien />
      {hang.slice(0, -1).map((t0, j) => Array.from({length: 18}, (_, i) => {
        const t1 = hang[j + 1], ya = y + (B - y) * t0, yb = y + (B - y) * t1;
        const xa = xTai(i, t0), xb = xTai(i + 1, t0), xc = xTai(i + 1, t1), xd = xTai(i, t1);
        if (xb < -120 && xc < -120) return null;
        if (xa > 2040 && xd > 2040) return null;
        const cx = (xa + xb + xc + xd) / 4, cy = (ya + yb) / 2, rx = (xb - xa) * 0.3, ry = (yb - ya) * 0.3;
        return (
          <g key={`${i}-${j}`}>
            {(i + j) % 2 ? <path d={`M ${xa} ${ya} L ${xb} ${ya} L ${xc} ${yb} L ${xd} ${yb} Z`} fill={m('#a58f74')} /> : null}
            <path d={`M ${cx - rx} ${cy} Q ${cx} ${cy - ry * 0.4} ${cx} ${cy - ry} Q ${cx} ${cy - ry * 0.4} ${cx + rx} ${cy} Q ${cx} ${cy + ry * 0.4} ${cx} ${cy + ry} Q ${cx} ${cy + ry * 0.4} ${cx - rx} ${cy} Z`} fill={m((i + j) % 2 ? '#d8c8aa' : '#8f5d4c')} opacity={0.75} />
          </g>
        );
      }))}
      <Ke d={`M -100 ${y} H 2020`} w={4} o={0.7} />
      <Mang d={`M -100 ${y} H 2020 V ${y + 36} H -100 Z`} o={0.14} />
    </g>
  );
};

// Chân tường gạch ốp thấp
const ChanTuong: React.FC<{mau?: string}> = ({mau = '#9aa58f'}) => (
  <g><Hcn x={-100} y={SAN0 - 130} w={2120} h={130} f={mau} khongVien /><Ke d={`M -100 ${SAN0 - 130} H 2020`} w={4} o={0.5} /></g>
);

// ---------------------------------------------------------------- cánh cửa gỗ xanh rêu tróc sơn (hai cửa giống hệt)
// Gốc: giữa chân cửa. mo 0..1: cánh mở về phía người xem, bản lề ở mép trái. Nắm cửa tròn ở mép phải.
const VET_TROC = [
  'M -70 -410 q 18 -16 34 4 q 14 22 -6 34 q -30 10 -36 -12 Z', 'M 20 -330 q 30 -6 34 22 q -6 30 -26 20 q -22 -14 -8 -42 Z',
  'M -84 -210 q 22 -8 24 26 q 6 40 -14 46 q -18 -8 -10 -72 Z', 'M 34 -120 q 26 -10 30 18 q 2 46 -18 44 q -24 -14 -12 -62 Z',
  'M -50 -60 q 40 -16 58 10 q 10 34 -8 40 l -50 0 q -14 -28 0 -50 Z', 'M -10 -446 q 26 -8 46 2 q -6 20 -24 18 q -22 0 -22 -20 Z',
];
export const CanhCuaReu: React.FC<{w?: number; h?: number; mo?: number; nam?: boolean}> = ({w = 200, h = 480, mo = 0, nam = true}) => {
  const a = Math.max(0, Math.min(1, mo)) * 1.22, c = Math.cos(a), lo = Math.sin(a) * 0.16; // bớt ngang theo góc, mép tự do to ra
  const px = (x: number) => -w / 2 + (x + w / 2) * c;
  const py = (x: number, y: number) => { const t = (x + w / 2) / w; return y * (1 + lo * t) + Math.sin(a) * 34 * t; };
  const tam = `M ${px(-w / 2)} ${py(-w / 2, 0)} L ${px(w / 2)} ${py(w / 2, 0)} L ${px(w / 2)} ${py(w / 2, -h)} L ${px(-w / 2)} ${py(-w / 2, -h)} Z`;
  const o4 = (x0: number, x1: number, y0: number, y1: number) => `M ${px(x0)} ${py(x0, y0)} L ${px(x1)} ${py(x1, y0)} L ${px(x1)} ${py(x1, y1)} L ${px(x0)} ${py(x0, y1)} Z`;
  return (
    <g>
      <K d={tam} f={REU} />
      <K d={o4(-w / 2 + 24, w / 2 - 24, -h + 30, -h * 0.55)} f={REU_TOI} net={2.5} />
      <K d={o4(-w / 2 + 24, w / 2 - 24, -h * 0.47, -34)} f={REU_TOI} net={2.5} />
      {[-0.17, 0.17].map((t) => <Ke key={t} d={`M ${px(w * t)} ${py(w * t, -h + 34)} L ${px(w * t)} ${py(w * t, -h * 0.55 - 4)} M ${px(w * t)} ${py(w * t, -h * 0.47 + 4)} L ${px(w * t)} ${py(w * t, -38)}`} o={0.45} />)}
      <g transform={`translate(${-w / 2 + (w / 2) * c} 0) scale(${c} ${h / 480})`}>
        {VET_TROC.map((d) => <K key={d} d={d} f={GO_TROC} net={1.5} o={0.95} />)}
      </g>
      {nam ? (
        <g transform={`translate(${px(w / 2 - 22)} ${py(w / 2 - 22, -h * 0.47)})`}>
          <Hcn x={-11} y={-26} w={22} h={60} r={6} f={M.kimToi} net={2.5} />
          <Tron cx={0} cy={-6} r={13} f="#b08a3e" net={3} />
          <Tron cx={-3} cy={-10} r={4} f="#ead08a" khongVien />
        </g>
      ) : null}
    </g>
  );
};

// Vệt sáng vàng đục dưới khe cửa (7.9 trở đi), gốc giữa chân cửa
export const KheSang: React.FC<{w?: number}> = ({w = CUA_W}) => (
  <g style={{mixBlendMode: 'screen'}}><path d={`M ${-w / 2} 0 H ${w / 2} L ${w * 0.85} 120 H ${-w * 0.85} Z`} fill="#ffc24a" opacity={0.5} /><rect x={-w / 2} y={-9} width={w} height={14} fill="#ffe08a" /><rect x={-w / 2 - 3} y={-CUA_H} width={7} height={CUA_H} fill="#ffc24a" opacity={0.7} /><rect x={w / 2 - 4} y={-CUA_H} width={7} height={CUA_H} fill="#ffc24a" opacity={0.7} /></g>
);
// Khung cửa đầy đủ. trong: nội dung sau cánh cửa (cắt theo ô)
export const KHO_X = 660, WC_X = 944, CUA_W = 200, CUA_H = 500;
export const OCuaReu: React.FC<{x: number; mo?: number; trong?: React.ReactNode; khe?: boolean}> = ({x, mo = 0, trong, khe}) => (
  <g transform={`translate(${x} ${SAN0})`}>
    <Hcn x={-CUA_W / 2} y={-CUA_H} w={CUA_W} h={CUA_H} f={M.toi} />
    {mo > 0 ? <LoThung d={`M ${-CUA_W / 2} ${-CUA_H} h ${CUA_W} v ${CUA_H} h ${-CUA_W} Z`}>{trong}</LoThung> : null}
    <K d={`M ${-CUA_W / 2 - 20} 0 V ${-CUA_H - 20} H ${CUA_W / 2 + 20} V 0 H ${CUA_W / 2} V ${-CUA_H} H ${-CUA_W / 2} V 0 Z`} f={M.go} />
    <CanhCuaReu w={CUA_W} h={CUA_H} mo={mo} />
    {khe ? <KheSang /> : null}
  </g>
);

// Trong quán nhìn qua khe: chỉ thấy ánh vàng đục và hơi nước, chưa thấy đồ đạc
const AnhVang: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-110} y={-520} width={220} height={530} fill="#e0a336" />
      <rect x={-110} y={-520} width={220} height={530} fill="#ffdf8a" opacity={0.45 + 0.08 * Math.sin(f / 9)} />
      {Array.from({length: 5}, (_, i) => {
        const t = ((f * 1.1 + i * 106) % 530);
        return <ellipse key={i} cx={-60 + (i % 3) * 60 + Math.sin(f / 22 + i) * 14} cy={-t} rx={70} ry={48} fill="#fff6dc" opacity={0.35 * Math.sin((t / 530) * Math.PI)} />;
      })}
    </g>
  );
};

// Cuối nhà: mảng tường cuối, hai cánh cửa sát nhau. Cầu thang đặt trong dàn cảnh (cùng lớp với người).
const CuoiNha: React.FC<{mo?: number; trong?: React.ReactNode; moWc?: number; khe?: boolean}> = ({mo = 0, trong = <AnhVang />, moWc = 0, khe}) => (
  <g>
    <TuongTrong y1={SAN0} mau={TUONG} mauToi={TUONG_TOI} gach={[[300, 150, 130, 100], [1170, 560, 150, 110]]} seed="ld3-cuoi" />
    <ChanTuong />
    <Hcn x={-100} y={-60} w={2120} h={116} f="#c9bea2" />
    <Ke d="M -100 56 H 2020" w={4} o={0.6} />
    <GachHoa />
    {/* bờ tường trái: chạn, móc treo nón và áo mưa */}
    <Dat x={240} y={SAN0 + 10}><ThungGo w={210} h={150} nap /></Dat>
    <Dat x={200} y={SAN0 - 146} s={0.8}><BaoTai w={110} h={120} /></Dat>
    <Ke d="M 150 300 H 400" w={10} f={M.go} o={1} />
    <K d="M 330 306 L 296 350 L 290 560 L 376 560 L 368 350 Z" f="#6f8fa0" />
    <K d="M 178 360 Q 226 296 274 360 Q 226 376 178 360 Z" f={M.giay} />
    <OCuaReu x={KHO_X} mo={mo} trong={trong} khe={khe} />
    <OCuaReu x={WC_X} mo={moWc} trong={<AnhVang />} khe={khe} />
    <Dat x={802} y={470} s={0.9}><CongTac /></Dat>
    {/* dây điện, ống nước chạy nổi, đúng kiểu nhà cũ */}
    <Ke d="M 802 440 V 120 H 2020" w={5} f={M.kimToi} o={0.6} />
    <Dat x={960} y={56}><BongTreo dai={70} bat={mo === 0} /></Dat>
  </g>
);
// Vệt sáng vàng tràn qua khe cửa ra sàn và tường
const VetVang: React.FC<{mo: number}> = ({mo}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={mo}>
    <path d={`M ${KHO_X - 60} ${SAN0} L ${KHO_X + 100} ${SAN0} L ${KHO_X + 560} 1140 L ${KHO_X - 90} 1140 Z`} fill="#ffc24a" opacity={0.4} />
    <path d={`M ${KHO_X + 20} ${SAN0 - CUA_H} L ${KHO_X + 100} ${SAN0 - CUA_H} L ${KHO_X + 900} 60 L ${KHO_X + 900} 900 L ${KHO_X + 100} ${SAN0} Z`} fill="#ffc24a" opacity={0.12} />
  </g>
);
const QuangNgay: React.FC = () => <QuangSang x={1700} y={200} r={900} mau="#fff0cf" muc={0.5} />;

const CUOI_NHA: BoiCanh = {
  ten: 'ld003: cuối nhà, hai cánh cửa xanh rêu sát nhau (trái kho, phải nhà vệ sinh)',
  trong: true, san: SAN0, diem: {kho: [KHO_X, 1000], wc: [WC_X, 1000], thang: [1500, 1030]},
  Sau: () => <CuoiNha />, Quang: QuangNgay,
};
const MoDan: React.FC = () => {
  const f = useCurrentFrame();
  const mo = interpolate(f, [26, 62], [0, 1], {...clamp, easing: ease});
  return <><CuoiNha mo={mo} /><VetVang mo={mo} /><g opacity={mo}><QuangSang x={KHO_X + 40} y={500} r={620} mau="#ffc45a" muc={2.4} /></g></>;
};
const CUOI_NHA_MO_DAN: BoiCanh = {...CUOI_NHA, ten: 'ld003: cuối nhà, cửa kho mở dần, ánh vàng tràn ra', Sau: MoDan, Quang: undefined};
const CUOI_NHA_MO: BoiCanh = {
  ...CUOI_NHA, ten: 'ld003: cuối nhà, cửa kho đã mở, ánh vàng',
  Sau: () => <><CuoiNha mo={1} /><VetVang mo={1} /></>, Quang: () => <QuangSang x={KHO_X + 40} y={500} r={620} mau="#ffc45a" muc={2.4} />,
};

// Mở bằng tay phải: sau cửa chỉ là cái kho, không có ánh vàng
const GachKho: React.FC = () => (
  <g>
    <Hcn x={-110} y={-520} w={220} h={540} f={M.gachToi} khongVien />
    {Array.from({length: 12}, (_, j) => <Ke key={j} d={`M -110 ${-500 + j * 44} H 110 M ${-60 + (j % 2) * 40} ${-500 + j * 44} v 44 M ${40 + (j % 2) * 30} ${-500 + j * 44} v 44`} f={M.vua} w={2.5} o={0.5} />)}
    {[-360, -220].map((y) => <g key={y}><Hcn x={-110} y={y} w={220} h={12} f={M.go} /><Hcn x={-30} y={y - 46} w={56} h={46} f="#b79a6a" /><Tron cx={64} cy={y - 30} r={28} f={M.kimToi} /></g>)}
    <Hcn x={-40} y={-70} w={120} h={70} f="#9c8f7b" />
  </g>
);
const CUOI_NHA_KHO: BoiCanh = {...CUOI_NHA, ten: 'ld003: cuối nhà, cửa kho mở ra cái kho thật', Sau: () => <CuoiNha mo={1} trong={<GachKho />} />};

// Cửa đập (8.7): cửa nhà vệ sinh mở ra sập vào, riêng cửa kho đứng im
export const nhipDap = (f: number, ph = 0) => { const t = ((f + ph) % 26) / 26; return t < 0.55 ? Math.sin((t / 0.55) * Math.PI * 0.5) * 0.7 : t < 0.68 ? 0.7 * (1 - (t - 0.55) / 0.13) : 0; };
const CuoiNhaDap: React.FC = () => <CuoiNha moWc={nhipDap(useCurrentFrame())} khe />;

// ---------------------------------------------------------------- gian ngoài: cửa sắt xếp ra phố, tủ treo đồ khách, lịch, đồng hồ
export const LICH_X = 880, LICH_Y = 470;
const CuaSatXep: React.FC<{x: number; w: number; h: number}> = ({x, w, h}) => (
  <g>
    {[-1, 1].map((b) => (
      <g key={b}>
        {Array.from({length: 4}, (_, i) => <Hcn key={i} x={x + b * (w / 2 - 12 - i * 15) - 5} y={SAN0 - h} w={10} h={h} f={M.kim} net={2} />)}
        {[0.2, 0.5, 0.8].map((t) => <Ke key={t} d={`M ${x + b * (w / 2 - 8)} ${SAN0 - h * t} L ${x + b * (w / 2 - 62)} ${SAN0 - h * t + 26} M ${x + b * (w / 2 - 8)} ${SAN0 - h * t + 26} L ${x + b * (w / 2 - 62)} ${SAN0 - h * t}`} w={3} o={0.6} />)}
      </g>
    ))}
  </g>
);
const AO_KHACH = ['#b86a74', '#7a93a8', '#e8e2d4', '#8d7aa0', '#c79a52', '#6f8a7a'];
// Mặt đồng hồ treo tường, kim chỉ đúng giờ h, phút p
export const MatDongHo: React.FC<{r?: number; h: number; p?: number}> = ({r = 48, h, p = 0}) => {
  const kim = (goc: number, dai: number) => `M 0 0 L ${Math.sin((goc * Math.PI) / 180) * r * dai} ${-Math.cos((goc * Math.PI) / 180) * r * dai}`;
  return (
    <g>
      <Tron cx={0} cy={0} r={r} f={M.giay} net={Math.max(4, r * 0.06)} />
      {Array.from({length: 12}, (_, i) => <Ke key={i} d={`M ${Math.sin((i * Math.PI) / 6) * r * 0.8} ${-Math.cos((i * Math.PI) / 6) * r * 0.8} L ${Math.sin((i * Math.PI) / 6) * r * 0.92} ${-Math.cos((i * Math.PI) / 6) * r * 0.92}`} w={Math.max(3, r * 0.05)} o={0.8} />)}
      <Ke d={kim((h % 12) * 30 + p * 0.5, 0.5)} w={Math.max(5, r * 0.09)} o={0.95} /><Ke d={kim(p * 6, 0.76)} w={Math.max(3, r * 0.055)} o={0.95} />
      <Tron cx={0} cy={0} r={Math.max(4, r * 0.07)} f={M.do} net={2} />
    </g>
  );
};
// Cửa sắt xếp kéo kín: nan dày, đèn đường hắt qua khe thành vệt trên sàn
const CuaSatDong: React.FC = () => {
  const m = useMau();
  return (
    <g>
      <Hcn x={44} y={SAN0 - 576} w={372} h={576} f="#6a7d88" />
      {Array.from({length: 17}, (_, i) => <Hcn key={i} x={54 + i * 21.5} y={SAN0 - 566} w={11} h={566} f={M.kim} net={2} />)}
      {[0.18, 0.5, 0.82].map((t) => <Ke key={t} d={Array.from({length: 8}, (_, i) => `M ${58 + i * 43} ${SAN0 - 560 * t} l 43 26 M ${58 + i * 43} ${SAN0 - 560 * t + 26} l 43 -26`).join(' ')} w={3} o={0.6} />)}
      {m.dem ? <g style={{mixBlendMode: 'screen'}}>{Array.from({length: 8}, (_, i) => <path key={i} d={`M ${68 + i * 43} ${SAN0} h 9 l ${150 + i * 22} 330 h -34 Z`} fill="#ffcf7a" opacity={0.34} />)}{Array.from({length: 16}, (_, i) => <rect key={i} x={66 + i * 21.5} y={SAN0 - 560} width={8} height={556} fill="#ffcf7a" opacity={0.55} />)}</g> : null}
    </g>
  );
};
const gianNgoai = (h = 9, p = 0, dong = false): BoiCanh => ({
  ten: 'ld003: gian ngoài nhà ống, cửa sắt xếp ra phố, giá treo đồ khách, kệ vải, lịch, đồng hồ',
  trong: true, san: SAN0, diem: {cua: [230, 1030], may: [760, 1030], thang: [1640, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN0} mau={TUONG} mauToi={TUONG_TOI} seed="ld3-ngoai" />
      <ChanTuong />
      <Hcn x={-100} y={-60} w={2120} h={110} f="#c9bea2" />
      <Ke d="M -100 50 H 2020" w={4} o={0.6} />
      <GachHoa />
      {dong ? <CuaSatDong /> : <><OCua x={230} y={SAN0} w={340} h={560} ma="ld3-pho"><PhoNgoai y={SAN0} seed="ld3-pho" /><Mua x={40} y={200} w={380} h={620} so={46} seed="ld3-mua" /></OCua>
      <CuaSatXep x={230} w={340} h={560} /></>}
      {/* kệ vải cuộn trên cao */}
      <Hcn x={500} y={330} w={300} h={14} f={M.go} />
      <Ke d="M 530 344 L 530 372 M 770 344 L 770 372" w={6} f={M.goToi} o={1} />
      {['#b24a5a', '#e0c070', '#5f86a0', '#efe6d2', '#7a9a72', '#a9789a'].map((c, i) => <g key={c}><Hcn x={510 + i * 47} y={250 - (i % 3) * 14} w={40} h={80 + (i % 3) * 14} r={14} f={c} /><Tron cx={530 + i * 47} cy={256 - (i % 3) * 14} r={14} ry={7} f="#e9ddc6" net={2} /></g>)}
      <Dat x={1112} y={260} s={1}><MatDongHo r={48} h={h} p={p} /></Dat>
      {/* giá treo đồ khách */}
      <Ke d="M 1180 320 H 1500" w={9} f={M.kimToi} o={1} />
      <Ke d="M 1190 320 V 190 M 1490 320 V 190" w={4} o={0.7} />
      {AO_KHACH.map((c, i) => {
        const x = 1206 + i * 52, l = 190 + (i % 3) * 46;
        return <g key={c}><Ke d={`M ${x + 20} 320 v 18`} w={4} o={0.9} /><K d={`M ${x - 6} 356 L ${x + 20} 336 L ${x + 48} 356 L ${x + 44 + (i % 2) * 8} ${356 + l} L ${x - 4 - (i % 2) * 8} ${356 + l} Z`} f={c} /></g>;
      })}
    </g>
  ),
  Quang: () => <QuangSang x={230} y={500} r={720} mau="#fff0cf" muc={dong ? 0.3 : 1.1} />,
});
const GIAN_NGOAI = gianNgoai();

// ---------------------------------------------------------------- buồng trên gác: giường, tủ quần áo, bàn học, cửa sổ
export const TU_X = 1560;
const BUONG: BoiCanh = {
  ten: 'ld003: buồng hai anh em trên gác, giường, bàn học, cửa sổ, tranh dán tường (tủ quần áo đặt trong dàn cảnh)',
  trong: true, san: SAN0, diem: {giuong: [1060, 1030], ban: [340, 1030], tu: [TU_X, 1030]},
  Sau: () => {
    const m = useMau();
    return (
      <g>
        <TuongTrong y1={SAN0} mau="#c9d2c4" mauToi="#a3ae9d" gach={[[1230, 120, 140, 90]]} seed="ld3-buong" />
        <Hcn x={-100} y={-60} w={2120} h={110} f="#bdb79f" />
        <Ke d="M -100 50 H 2020" w={4} o={0.6} />
        <Hcn x={-100} y={SAN0} w={2120} h={350} f="#a8906e" khongVien />
        <Ke d={`M -100 ${SAN0} H 2020`} w={4} o={0.7} />
        {[0.2, 0.45, 0.75].map((t) => <Ke key={t} d={`M -100 ${SAN0 + 350 * t} H 2020`} o={0.25} />)}
        <CuaSo x={720} y={420} w={230} h={230} ma="ld3-buong" song={3}><Troi y={0} h={600} trang={[690, 260]} /><Mua x={590} y={290} w={260} h={260} so={26} seed="ld3-mua2" /></CuaSo>
        <Dat x={340} y={420}><TranhTre w={110} h={140} kieu={1} /></Dat>
        <Dat x={490} y={390}><KhungAnh w={90} h={110} chan={false} /></Dat>
        <Dat x={1060} y={SAN0 + 22}><GiuongSat w={500} /></Dat>
        <g>
          <BanGo x={330} y={SAN0 + 26} w={380} cao={220} />
          {[['#2a6fb0', 26], ['#b3463f', 22], ['#d9b55a', 30], ['#5f8a5a', 20]].map(([c, h], i) => <Hcn key={i} x={180} y={SAN0 - 194 - [26, 48, 78, 98][i]} w={120 - i * 8} h={h as number} r={3} f={c as string} net={2.5} />)}
        </g>
        <Dat x={960} y={50}><BongTreo dai={90} bat={m.dem} /></Dat>
      </g>
    );
  },
  Quang: () => { const m = useMau(); return m.dem ? <QuangSang x={960} y={180} r={900} muc={0.75} /> : <QuangSang x={720} y={320} r={760} mau="#fff3d6" muc={1.3} />; },
};

// ---------------------------------------------------------------- cái kho bé: tường gạch, ba tấm ván làm kệ, đồ linh tinh
const KHO_LD3: BoiCanh = {
  ten: 'ld003: cái kho rất bé, tường gạch trần, ba tấm ván đóng kệ, đồ linh tinh phủ bụi',
  trong: true, san: SAN0,
  Sau: () => (
    <g>
      <Hcn x={-100} y={-60} w={2120} h={1200} f="#3a332e" khongVien />
      <Hcn x={460} y={-60} w={1000} h={SAN0 + 60} f={M.gach} khongVien />
      {Array.from({length: 22}, (_, j) => <Ke key={j} d={`M 460 ${-40 + j * 38} H 1460 ${Array.from({length: 12}, (_, i) => `M ${500 + i * 90 + (j % 2) * 45} ${-40 + j * 38} v 38`).join(' ')}`} f={M.vua} w={3} o={0.55} />)}
      <g><K d="M 1186 112 L 1204 78 L 1246 84 L 1272 62 L 1322 74 L 1340 104 L 1364 122 L 1342 156 L 1318 168 L 1282 162 L 1250 178 L 1214 160 L 1198 142 Z" f="#a7a59d" /><Ke d="M 1226 104 l 34 8 l 22 -10 M 1290 136 l 26 -12 M 1236 142 l 22 4" f="#7f7d76" w={3} o={0.8} /></g>
      <K d="M 460 -60 L 300 -200 L 60 1140 L 460 790 Z" f={M.gachToi} /><K d="M 1460 -60 L 1620 -200 L 1860 1140 L 1460 790 Z" f={M.gachToi} />
      <K d="M 460 790 H 1460 L 1860 1140 H 60 Z" f="#7d7263" />
      {[230, 430, 630].map((y, j) => (
        <g key={y}>
          <Hcn x={452} y={y} w={1016} h={20} f={M.go} />
          <Ke d={`M 560 ${y + 20} l 0 34 M 1360 ${y + 20} l 0 34`} w={10} f={M.goToi} o={1} />
          {j === 0 ? <><Hcn x={520} y={150} w={170} h={80} f="#b79a6a" /><Hcn x={720} y={174} w={120} h={56} f="#7a93a8" /><K d="M 900 230 q -20 -90 40 -96 q 60 6 40 96 Z" f="#8f7f66" /><Hcn x={1060} y={130} w={90} h={100} f="#a8473d" /><Tron cx={1290} cy={186} r={44} f={M.kimToi} /><Tron cx={1290} cy={186} r={26} f={M.toi} /></> : null}
          {j === 1 ? <><Hcn x={500} y={352} w={90} h={78} r={10} f="#6f8366" /><Hcn x={620} y={370} w={200} h={60} f="#c9b79a" /><Hcn x={880} y={336} w={70} h={94} f="#5d6f7c" /><Hcn x={960} y={350} w={70} h={80} f="#d9b55a" /><K d="M 1120 430 L 1140 330 H 1260 L 1280 430 Z" f="#8a5a34" /></> : null}
          {j === 2 ? <><Dat x={600} y={630}><BaoTai w={130} h={130} /></Dat><Hcn x={740} y={540} w={150} h={90} f="#9c8f7b" /><Tron cx={1010} cy={590} r={40} f="#3f5a73" /><Hcn x={1120} y={556} w={240} h={74} f="#b79a6a" /></> : null}
        </g>
      ))}
      <Dat x={620} y={800}><ThungGo w={220} h={130} /></Dat>
      <Dat x={1290} y={806}><BaoTai w={170} h={150} /></Dat>
      <Ke d="M 1030 800 L 1000 660" w={12} f={M.tre} o={1} />
    </g>
  ),
  Quang: () => <QuangSang x={960} y={420} r={700} mau="#fff0cf" muc={0.9} />,
};

// ---------------------------------------------------------------- sân trụ sở phường (6.2, 10.4): nhà hai gian mái hiên, phòng trực có đồng hồ, cột cờ
const SAN_PHUONG: BoiCanh = {
  ten: 'ld003: sân trụ sở phường, mái hiên, phòng trực', trong: false, san: SAN0,
  Sau: () => (
    <g>
      <Troi y={-60} h={700} />
      <Hcn x={-100} y={200} w={2120} h={SAN0 - 200} f="#e3cf8e" net={4} />
      <Ke d={`M -100 ${SAN0 - 110} H 2020`} w={4} o={0.5} /><Hcn x={-100} y={SAN0 - 108} w={2120} h={108} f="#b98f62" khongVien />
      <K d="M -100 120 H 2020 V 214 H -100 Z" f="#a8473d" net={5} /><Ke d={Array.from({length: 42}, (_, i) => `M ${-90 + i * 50} 124 V 210`).join(' ')} w={3} o={0.35} />
      <Hcn x={-100} y={212} w={2120} h={22} f="#8a5a34" net={4} />
      {[120, 700, 1300, 1860].map((x) => <g key={x}><Hcn x={x - 24} y={232} w={48} h={SAN0 - 232} f="#f1e6c8" net={4} /><Hcn x={x - 34} y={SAN0 - 40} w={68} h={40} f="#cbb98e" net={4} /></g>)}
      <Hcn x={250} y={360} w={320} h={210} f="#6f93a0" net={5} /><Ke d="M 410 360 V 570 M 250 465 H 570" w={7} f={M.go} o={1} />
      <Hcn x={860} y={330} w={280} h={460} f="#4a4238" net={5} /><Hcn x={874} y={344} w={252} h={446} f="#d8c79a" khongVien /><Hcn x={874} y={690} w={252} h={100} f="#a58f74" khongVien />
      <Hcn x={1420} y={360} w={320} h={210} f="#6f93a0" net={5} /><Ke d="M 1580 360 V 570 M 1420 465 H 1740" w={7} f={M.go} o={1} />
      <Hcn x={790} y={246} w={420} h={66} r={5} f="#a8473d" net={4} /><text x={1000} y={294} textAnchor="middle" fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif' fontWeight={900} fontSize={42} fill="#ffe08a">PHÒNG TRỰC</text>
      <Dat x={1000} y={450}><MatDongHo r={62} h={9} p={0} /></Dat>
      <Hcn x={-100} y={SAN0} w={2120} h={350} f="#b9b1a0" khongVien /><Ke d={`M -100 ${SAN0} H 2020`} w={5} o={0.7} />
      {[0.2, 0.5].map((t) => <Ke key={t} d={`M -100 ${SAN0 + 350 * t} H 2020`} o={0.3} />)}{Array.from({length: 9}, (_, i) => <Ke key={i} d={`M ${960 + (i - 4) * 240} ${SAN0} L ${960 + (i - 4) * 420} 1140`} o={0.3} />)}
    </g>
  ),
  Quang: () => <QuangSang x={1500} y={200} r={900} mau="#fff0cf" muc={0.6} />,
};

Object.assign(BOI_CANH, {
  'ld003-san-phuong': SAN_PHUONG,
  'ld003-cuoi-nha-khe': {...CUOI_NHA, ten: 'ld003: cuối nhà, sáng vàng hắt dưới khe cả hai cửa', Sau: () => <CuoiNha khe />, Quang: undefined},
  'ld003-cuoi-nha-dap': {...CUOI_NHA, ten: 'ld003: cuối nhà, cửa nhà vệ sinh đập, cửa kho đứng im', Sau: CuoiNhaDap, Quang: undefined},
  'ld003-gian-ngoai-820': gianNgoai(8, 20), 'ld003-gian-ngoai-845': gianNgoai(8, 45), 'ld003-gian-ngoai-0h5': gianNgoai(12, 5, true), 'ld003-gian-ngoai-2h': gianNgoai(1, 55, true),
  'ld003-gian-ngoai-6h': gianNgoai(6, 5), 'ld003-gian-ngoai-14h': gianNgoai(14, 5), 'ld003-gian-ngoai-17h': gianNgoai(17, 5), 'ld003-gian-ngoai-18h': gianNgoai(18, 30), 'ld003-gian-ngoai-22h': gianNgoai(22, 15),
  'ld003-gian-ngoai-23h': gianNgoai(23, 0), 'ld003-gian-ngoai-2330': gianNgoai(23, 20), 'ld003-gian-ngoai-2357': gianNgoai(23, 57),
  'ld003-cuoi-nha': CUOI_NHA, 'ld003-cuoi-nha-mo-dan': CUOI_NHA_MO_DAN, 'ld003-cuoi-nha-mo': CUOI_NHA_MO,
  'ld003-cuoi-nha-kho': CUOI_NHA_KHO, 'ld003-gian-ngoai': GIAN_NGOAI,
  'ld003-gian-ngoai-dong': gianNgoai(9, 0, true), 'ld003-gian-ngoai-toi': gianNgoai(21, 30, true), 'ld003-gian-ngoai-khuya': gianNgoai(1, 20, true),
  'ld003-gian-ngoai-som': gianNgoai(4, 40), 'ld003-gian-ngoai-trua': gianNgoai(11, 40), 'ld003-gian-ngoai-12': gianNgoai(12, 1), 'ld003-gian-ngoai-chieu': gianNgoai(16, 30), 'ld003-gian-ngoai-13': gianNgoai(12, 55), 'ld003-buong': BUONG, 'ld003-kho': KHO_LD3,
});
