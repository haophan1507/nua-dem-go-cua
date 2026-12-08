// Hai bảng duyệt đoàn nét phẳng: cả đoàn đứng thẳng cùng tỉ lệ, và bảng tư thế, biểu cảm, hồn ma.
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {NguoiPhang, gocToi, tamVoi, viTriTay, viTriVai, type BieuCam} from './NguoiPhang';
import {BanTayCan, HaiTayNam, type DangTay} from './ban-tay';
import {VIEN} from './toc';
import {ease} from '../dong';
import type {TuThe} from './ao';
import {DOAN, MA_VAI} from './vai';

const NEN = '#8a8a8a';
const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';

const Nhan: React.FC<{x: number; y: number; w: number; dong1: string; dong2?: string}> = ({x, y, w, dong1, dong2}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', fontFamily: CHU, color: '#141414', lineHeight: 1.2}}>
    <div style={{fontSize: 21, fontWeight: 700}}>{dong1}</div>
    {dong2 ? <div style={{fontSize: 18, fontWeight: 400}}>{dong2}</div> : null}
  </div>
);

// Bảng cả đoàn: 26 vai, 7 cột, đứng thẳng, nhìn thẳng, cùng một cỡ để thấy cao thấp
export const BangDoanPhang: React.FC = () => {
  const COT = 7, W = 2400 / COT, H = 380, S = 0.66;
  return (
    <AbsoluteFill style={{backgroundColor: NEN}}>
      {MA_VAI.map((ma, i) => {
        const cx = (i % COT) * W + W / 2, hang = Math.floor(i / COT);
        const chan = hang * H + 330;
        return (
          <React.Fragment key={ma}>
            <NguoiPhang x={cx} y={chan} s={S} seed={ma} vai={ma} />
            <Nhan x={cx} y={chan + 18} w={W - 16} dong1={ma} dong2={DOAN[ma].ten} />
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

type O = {nhan: string; ten?: string; vai: string; tu?: TuThe; quay?: number; bieu?: BieuCam; ma?: number};

// Đồ thử cầm tay (chỉ để duyệt khe cầm): sổ có chữ (kiểm chữ không bị ngược khi lật người) và nón lá. Gốc (0,0) là điểm cầm.
const SoThu: React.FC = () => (
  <g>
    <rect x={-24} y={-34} width={48} height={64} rx={4} fill="#7a2d2d" stroke={VIEN} strokeWidth={5} />
    <text x={0} y={6} textAnchor="middle" fontSize={20} fontWeight={700} fontFamily={CHU} fill="#f3e8c8">SỔ 12</text>
  </g>
);
const NonThu: React.FC = () => (
  <g>
    <path d="M -40 6 L 0 -44 L 40 6 Q 0 16 -40 6 Z" fill="#d6c086" stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -12 -22 L 14 -22" stroke={VIEN} strokeWidth={3} opacity={0.4} />
  </g>
);
// Dấu thử khe cầm: chấm tím ở điểm cầm; viTriTay phải trùng chấm này
const ChamThu: React.FC = () => <circle cx={0} cy={0} r={5} fill="#ff00ff" />;

// Ô kiểm viTriTay (đọc bằng scripts tạm): [vai, x, y, s, lat, ben, góc]
export const KIEM_TAY: {vai: string; x: number; y: number; s: number; lat: boolean; ben: 'T' | 'P'; goc: number}[] = [
  {vai: 'dv-co-gai-tre', x: 200, y: 2500, s: 0.5, lat: false, ben: 'P', goc: 70},
  {vai: 'dv-co-gai-tre', x: 500, y: 2500, s: 0.5, lat: false, ben: 'T', goc: 100},
  {vai: 'dv-dai-gia', x: 800, y: 2500, s: 0.5, lat: true, ben: 'P', goc: 40},
  {vai: 'dv-ong-cu', x: 1100, y: 2500, s: 0.5, lat: true, ben: 'T', goc: 120},
];

const Cheo: React.FC<{p: [number, number]}> = ({p}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, width: 2400, height: 2400, overflow: 'visible', pointerEvents: 'none'}}>
    <path d={`M ${p[0] - 16} ${p[1]} L ${p[0] - 9} ${p[1]} M ${p[0] + 9} ${p[1]} L ${p[0] + 16} ${p[1]} M ${p[0]} ${p[1] - 16} L ${p[0]} ${p[1] - 9} M ${p[0]} ${p[1] + 9} L ${p[0]} ${p[1] + 16}`} stroke="#00ffff" strokeWidth={2} />
  </svg>
);

// Bảng tư thế: hàng 1 bốn dáng và ba hướng mặt; hàng 2 bảy biểu cảm; hàng 3 ngồi, quỳ của ba vai và hồn ma.
// Phần thêm (gói A1): hàng 4 nằm, chạy, ma có tro; hàng 5 cầm đồ, nắm tay, kiểm tọa độ tay; hàng 6 bàn tay cận cảnh.
// Cao cả bảng 2560: Root cần Still BangTuThePhang cao 2560 (đang đặt 1200 cho ba hàng đầu).
export const BangTuThePhang: React.FC = () => {
  const dong = 'dv-co-gai-tre';
  const hang1: O[] = [
    {nhan: 'đứng', vai: dong, tu: 'dung'}, {nhan: 'ngồi', vai: dong, tu: 'ngoi'}, {nhan: 'quỳ', vai: dong, tu: 'quy'}, {nhan: 'ngồi xổm', vai: dong, tu: 'xom'},
    {nhan: 'quay -1', vai: dong, quay: -1}, {nhan: 'quay 0', vai: dong, quay: 0}, {nhan: 'quay 1', vai: dong, quay: 1},
  ];
  const BCS: BieuCam[] = ['thuong', 'lo', 'so', 'dutKhoat', 'buon', 'ngui', 'nham'];
  const hang2: O[] = BCS.map((b) => ({nhan: b, vai: dong, bieu: b}));
  const hang3: O[] = [
    {nhan: 'ngồi', vai: 'dv-ong-cu', tu: 'ngoi'}, {nhan: 'quỳ', vai: 'dv-ong-cu', tu: 'quy'},
    {nhan: 'ngồi', vai: 'dv-dai-gia', tu: 'ngoi'}, {nhan: 'quỳ', vai: 'dv-dai-gia', tu: 'quy'},
    {nhan: 'ngồi', vai: 'dv-thay-cung', tu: 'ngoi'}, {nhan: 'quỳ', vai: 'dv-thay-cung', tu: 'quy'},
    {nhan: 'ma 1', vai: 'dv-dan-ong-gay', ma: 1},
  ];
  const W = 2400 / 7, H = 385, S = 0.68;
  return (
    <AbsoluteFill style={{backgroundColor: NEN}}>
      {[hang1, hang2, hang3].map((hang, r) => hang.map((o, i) => {
        const cx = i * W + W / 2, chan = r * H + 335;
        return (
          <React.Fragment key={`${r}-${i}`}>
            <NguoiPhang x={cx} y={chan} s={S} seed={`tt-${r}-${i}`} vai={o.vai} tu={o.tu} quay={o.quay} ma={o.ma}
              bieu={o.bieu ? [[0, o.bieu]] : []} />
            <Nhan x={cx} y={chan + 18} w={W - 16} dong1={o.vai} dong2={o.nhan} />
          </React.Fragment>
        );
      }))}
      {/* hàng 4: nằm, chạy, hồn ma có tro */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const cx = i * W + W / 2, chan = 3 * H + 335;
        const Y = chan;
        const lab = (a: string, b: string) => <Nhan x={cx} y={Y + 18} w={W - 16} dong1={a} dong2={b} />;
        switch (i) {
          case 0: return <React.Fragment key={i}><NguoiPhang x={cx + 230 * S} y={Y} s={S} seed="n0" vai="dv-co-gai-tre" tu="nam" bieu={[[0, 'nham']]} />{lab('dv-co-gai-tre', 'nằm, nhắm mắt')}</React.Fragment>;
          case 1: return <React.Fragment key={i}><NguoiPhang x={cx - 100 * S} y={Y} s={S} seed="n1" vai="dv-ong-cu" tu="nam" lat />{lab('dv-ong-cu', 'nằm, lat')}</React.Fragment>;
          case 2: return <React.Fragment key={i}><Sequence from={-4} layout="none"><NguoiPhang x={[[-100, cx - 600 * ease(0.52)], [100, cx + 600 * (1 - ease(0.52))]]} y={Y} s={S} seed="c2" vai="dv-co-gai-tre" chay={[[-100, 100]]} /></Sequence>{lab('dv-co-gai-tre', 'chạy sang phải')}</React.Fragment>;
          case 3: return <React.Fragment key={i}><Sequence from={-4} layout="none"><NguoiPhang x={[[-100, cx + 600 * ease(0.52)], [100, cx - 600 * (1 - ease(0.52))]]} y={Y} s={S} seed="c3" vai="dv-chang-trai-quyen-quy" lat chay={[[-100, 100]]} /></Sequence>{lab('dv-chang-trai-quyen-quy', 'chạy sang trái, lat')}</React.Fragment>;
          case 4: return <React.Fragment key={i}><NguoiPhang x={cx} y={Y} s={S} seed="m4" vai="dv-ma-nu-ao-do" ma={1} />{lab('dv-ma-nu-ao-do', 'ma 1, áo cưới ướt, tro')}</React.Fragment>;
          case 5: return <React.Fragment key={i}><NguoiPhang x={cx} y={Y} s={S} seed="m5" vai="dv-chang-trai-quyen-quy" ma={0.7} />{lab('dv-chang-trai-quyen-quy', 'ma 0.7, tro')}</React.Fragment>;
          default: return <React.Fragment key={i}><NguoiPhang x={cx} y={Y} s={S} seed="m6" vai="dv-ma-nu-ao-do" ma={0.2} />{lab('dv-ma-nu-ao-do', 'ma 0.2 (thấy áo cưới)')}</React.Fragment>;
        }
      })}
      {/* hàng 5: cầm đồ ở tay P, T; lat; xoay theo tay; hai người nắm tay; kiểm viTriTay */}
      {(() => {
        const Y = 4 * H + 335, cx = (i: number) => i * W + W / 2;
        const lab = (i: number, a: string, b: string) => <Nhan x={cx(i)} y={Y + 18} w={W - 16} dong1={a} dong2={b} />;
        // hai người nắm tay: Đồng đưa tay P ra trước, ông Tần đứng đúng tầm với rồi tay T chĩa về bàn tay Đồng
        const A = {vai: 'dv-co-gai-tre', x: cx(4) + 20, y: Y, s: S};
        const goA = 55;
        const H1 = viTriTay(A, 'P', goA);
        const sv = viTriVai({vai: 'dv-dai-gia', x: 0, y: Y, s: S}, 'T');
        const L = tamVoi({vai: 'dv-dai-gia', x: 0, y: 0, s: S});
        const dy = H1[1] - sv[1];
        const bx = H1[0] + Math.sqrt(Math.max(0, L * L - dy * dy)) - sv[0];
        const B = {vai: 'dv-dai-gia', x: bx, y: Y, s: S};
        const goB = gocToi(B, 'T', H1);
        return (
          <>
            <NguoiPhang x={cx(0)} y={Y} s={S} seed="h0" vai="dv-co-gai-tre" tayP={70} cam={{P: <NonThu />}} />{lab(0, 'cầm tay P', 'nón (thẳng đứng)')}
            <NguoiPhang x={cx(1)} y={Y} s={S} seed="h1" vai="dv-co-gai-tre" tayT={70} cam={{T: <SoThu />}} />{lab(1, 'cầm tay T', 'sổ (sau thân)')}
            <NguoiPhang x={cx(2)} y={Y} s={S} seed="h2" vai="dv-co-gai-tre" lat tayP={70} tayT={30} cam={{P: <SoThu />, T: <NonThu />}} />{lab(2, 'lat, hai tay', 'chữ không ngược')}
            <NguoiPhang x={cx(3)} y={Y} s={S} seed="h3" vai="dv-ong-cu" tayP={110} cam={{P: <SoThu />, xoayTheoTay: true}} />{lab(3, 'xoayTheoTay', 'tay P 110 độ')}
            <NguoiPhang x={A.x} y={Y} s={S} seed="h4" vai={A.vai} tayP={goA} bieu={[[0, 'lo']]} />
            <NguoiPhang x={B.x} y={Y} s={S} seed="h5" vai={B.vai} tayT={goB} nhin={-1} />
            <Cheo p={H1} />
            <Nhan x={(cx(4) + cx(5)) / 2 + 40} y={Y + 18} w={2 * W - 16} dong1="nắm tay bằng gocToi" dong2={`Đồng tay P ${goA}, ông Tần tay T ${Math.round(goB)}`} />
          </>
        );
      })()}
      {/* hàng 5b: kiểm viTriTay: chấm tím trong khe cầm phải nằm giữa dấu + xanh */}
      {KIEM_TAY.map((k, j) => {
        const o = {vai: k.vai, x: k.x, y: k.y, s: k.s, lat: k.lat};
        return (
          <React.Fragment key={`k${j}`}>
            <NguoiPhang x={o.x} y={o.y} s={o.s} seed={`k${j}`} vai={o.vai} lat={o.lat} {...(k.ben === 'P' ? {tayP: k.goc, cam: {P: <ChamThu />}} : {tayT: k.goc, cam: {T: <ChamThu />}})} />
            <Cheo p={viTriTay(o, k.ben, k.goc)} />
          </React.Fragment>
        );
      })}
      <Nhan x={1900} y={5 * H + 380} w={2000} dong1="kiểm viTriTay: chấm tím phải nằm giữa dấu + xanh (lat và không lat, tay T và P)" />
      {/* hàng 6: bàn tay cận cảnh */}
      {(() => {
        const y0 = 5 * H + 20, Yc = y0 + 150, sc = 0.34, cx = (i: number) => i * W + W / 2;
        const ds: [DangTay, string, string?][] = [['xoe', 'xòe'], ['cham', 'chạm'], ['nam', 'nắm'], ['cam', 'cầm'], ['chi', 'chỉ']];
        return (
          <>
            {ds.map(([d], i) => <BanTayCan key={d} x={cx(i)} y={Yc} s={sc} dang={d} da="#f5d5b8" mauTay="#2e3452">{d === 'cam' ? <rect x={-14} y={-90} width={28} height={190} rx={8} fill="#7a4a2c" stroke={VIEN} strokeWidth={8} /> : null}</BanTayCan>)}
            <BanTayCan x={cx(5)} y={Yc} s={sc} dang="nam" da="#d9a77f" mauTay="#1d1c24" nhan="#2f9e6a" />
            <HaiTayNam x={cx(6) - 20} y={Yc - 10} s={0.26} nhan="#2f9e6a" khep={-30} />
            {ds.map(([d, t], i) => <Nhan key={`l${d}`} x={cx(i)} y={y0 + 290} w={W - 16} dong1={`ban-tay: ${d}`} dong2={t} />)}
            <Nhan x={cx(5)} y={y0 + 290} w={W - 16} dong1="ban-tay: nắm + nhẫn" dong2="ông Tần" />
            <Nhan x={cx(6)} y={y0 + 290} w={W - 16} dong1="HaiTayNam" dong2="nắm ngón út cong" />
          </>
        );
      })()}
    </AbsoluteFill>
  );
};
