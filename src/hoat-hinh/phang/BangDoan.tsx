// Hai bảng duyệt đoàn nét phẳng: cả đoàn đứng thẳng cùng tỉ lệ, và bảng tư thế, biểu cảm, hồn ma.
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {NguoiPhang, gocToi, tamVoi, viTriTay, viTriVai, type BieuCam} from './NguoiPhang';
import {BanTayCan, HaiTayNam, type DangTay} from './ban-tay';
import {VIEN} from './toc';
import {ease} from '../dong';
import type {TuThe} from './ao';
import {DOAN, MA_VAI, NHOM_VAI, type KieuAo, type KieuPhuThan, type VaiPhang} from './vai';
import {BC, BIEU_CAM_MA} from './bieu-cam';

const NEN = '#8a8a8a';
const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';

const Nhan: React.FC<{x: number; y: number; w: number; dong1: string; dong2?: string}> = ({x, y, w, dong1, dong2}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', fontFamily: CHU, color: '#141414', lineHeight: 1.2}}>
    <div style={{fontSize: 21, fontWeight: 700}}>{dong1}</div>
    {dong2 ? <div style={{fontSize: 18, fontWeight: 400}}>{dong2}</div> : null}
  </div>
);

// Bảng cả đoàn: 7 cột, đứng thẳng, nhìn thẳng, cùng một cỡ để thấy cao thấp. nhom: 'cu' (26 vai gốc), 'tre', 'lon', 'nghe-ma', 'tat-ca'
const COT_DOAN = 7, H_DOAN = 380;
const dsVai = (nhom = 'cu') => MA_VAI.filter((m) => nhom === 'tat-ca' || NHOM_VAI[m] === nhom);
export const tinhBangDoan = ({props}: {props: {nhom?: string}}) => ({height: Math.max(400, Math.ceil(dsVai(props.nhom).length / COT_DOAN) * H_DOAN + 60)});
export const BangDoanPhang: React.FC<{nhom?: string}> = ({nhom = 'cu'}) => {
  const COT = COT_DOAN, W = 2400 / COT, H = H_DOAN, S = 0.66;
  return (
    <AbsoluteFill style={{backgroundColor: NEN}}>
      {dsVai(nhom).map((ma, i) => {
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
// Hàng 7, 8 (2026-12-11): 11 tư thế thêm. Cao cả bảng 3800: Root đặt Still BangTuThePhang cao 3800.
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
      {/* hàng 7, 8: tư thế thêm (2026-12-11) */}
      {(() => {
        const dongV = DOAN[dong];
        const r7 = 7 * H + 335, r8 = 8 * H + 335, cx = (i: number) => i * W + W / 2;
        const lab = (Y: number, i: number, a: string, b: string) => <Nhan x={cx(i)} y={Y + 18} w={W - 16} dong1={a} dong2={b} />;
        const Ghe: React.FC<{x: number; y: number}> = ({x, y}) => (
          <svg style={{position: 'absolute', left: 0, top: 0, width: 2400, height: 3800, overflow: 'visible', pointerEvents: 'none'}}>
            <rect x={x - 70} y={y} width={140} height={10} fill="#6b4a32" stroke={VIEN} strokeWidth={4} />
            <path d={`M ${x - 58} ${y + 10} L ${x - 58} ${y + 96 * S} M ${x + 58} ${y + 10} L ${x + 58} ${y + 96 * S}`} stroke={VIEN} strokeWidth={6} />
          </svg>
        );
        void dongV;
        return (
          <>
            <NguoiPhang x={cx(0)} y={r7} s={S} seed="p0" vai={dong} tu="bet" />{lab(r7, 0, dong, 'ngồi bệt')}
            <NguoiPhang x={cx(1)} y={r7} s={S} seed="p1" vai={dong} tu="boGoi" bieu={[[0, 'buon']]} />{lab(r7, 1, dong, 'ngồi bó gối')}
            <Ghe x={cx(2)} y={r7} /><NguoiPhang x={cx(2)} y={r7} s={S} seed="p2" vai={dong} tu="ghe" />{lab(r7, 2, dong, 'ngồi ghế (y = mặt ghế)')}
            <NguoiPhang x={cx(3) + 230 * S} y={r7} s={S} seed="p3" vai={dong} tu="sap" />{lab(r7, 3, dong, 'nằm sấp')}
            <NguoiPhang x={cx(4) + 230 * S} y={r7} s={S} seed="p4" vai={dong} tu="co" bieu={[[0, 'ngui']]} />{lab(r7, 4, dong, 'nằm co')}
            <NguoiPhang x={cx(5)} y={r7} s={S} seed="p5" vai={dong} tu="lay" />{lab(r7, 5, dong, 'quỳ lạy')}
            <NguoiPhang x={cx(6)} y={r7} s={S} seed="p6" vai={dong} tu="bo" bieu={[[0, 'so']]} />{lab(r7, 6, dong, 'bò')}
            <NguoiPhang x={cx(0)} y={r8} s={S} seed="q0" vai={dong} tu="nga" bieu={[[0, 'so']]} />{lab(r8, 0, dong, 'ngã ngồi')}
            <NguoiPhang x={cx(1)} y={r8} s={S} seed="q1" vai="dv-ba-cu" tu="khom" />{lab(r8, 1, 'dv-ba-cu', 'đứng khom')}
            <NguoiPhang x={cx(2)} y={r8} s={S} seed="q2" vai="dv-ma-nu-ao-do" tu="treo" ma={1} bieu={[[0, 'matTrang']]} />{lab(r8, 2, 'dv-ma-nu-ao-do', 'treo, ma 1')}
            <NguoiPhang x={cx(3)} y={r8} s={S} seed="q3" vai={dong} tu="nep" quay={0.8} bieu={[[0, 'lo']]} />{lab(r8, 3, dong, 'nghiêng người nép')}
            <NguoiPhang x={cx(4)} y={r8} s={S} seed="q4" vai="dv-thieu-nu" tu="boGoi" bieu={[[0, 'khoc']]} />{lab(r8, 4, 'dv-thieu-nu', 'bó gối, khóc')}
            <Ghe x={cx(5)} y={r8} /><NguoiPhang x={cx(5)} y={r8} s={S} seed="q5" vai="dv-ma-nu-ao-do" tu="ghe" ma={0.6} />{lab(r8, 5, 'dv-ma-nu-ao-do', 'ghế, áo dài')}
            <NguoiPhang x={cx(6)} y={r8} s={S} seed="q6" vai="dv-dan-ong-gay" tu="lay" />{lab(r8, 6, 'dv-dan-ong-gay', 'quỳ lạy')}
          </>
        );
      })()}
    </AbsoluteFill>
  );
};

// ---- Bảng áo: mọi kiểu áo (8 gốc, 22 thêm) trên một người hợp kiểu, rồi phụ kiện thân và kiểu quần
type MauAo = {vai: string; ao?: Partial<VaiPhang['ao']>; quan?: Partial<VaiPhang['quan']>; ex?: Partial<VaiPhang>};
const MAU_AO: Record<KieuAo, MauAo> = {
  aoYem: {vai: 'dv-co-gai-tre'}, baBa: {vai: 'dv-thieu-nu'}, soMi: {vai: 'dv-co-gai-tre-2'}, vest: {vai: 'dv-quan-gia'}, aoDai: {vai: 'dv-thay-cung'},
  caSa: {vai: 'dv-su-thay'}, thun: {vai: 'dv-be-gai'}, dongPhuc: {vai: 'dv-cong-an'},
  thunIn: {vai: 'dv-chang-trai-tre', ao: {mau: '#2b2f3f', phu: '#f4c531', caVat: '#f4c531', hinh: 'baSet', tayNgan: true}}, khoacMoAo: {vai: 'dv-chang-trai-tre', ao: {mau: '#262833', phu: '#2b2f3f', caVat: '#f4c531', hinh: 'baSet'}},
  aoNauSong: {vai: 'dv-dan-lang', ao: {mau: '#6b4a32'}},
  aoTuThan: {vai: 'dv-phu-nu-trung-nien', ao: {mau: '#6a4a3a', phu: '#d98f8f', caVat: '#c8a45a'}, quan: {mau: '#1d1c22'}},
  aoDaiNam: {vai: 'dv-ong-cu', ao: {mau: '#2b3a6a', phu: '#d9b43a'}, quan: {mau: '#ece6d6'}},
  aoKhoacGio: {vai: 'dv-chang-trai-tre', ao: {mau: '#2f6a8a', phu: '#e0a73a', tayNgan: false}},
  aoLen: {vai: 'dv-co-gai-tre-2', ao: {mau: '#b9694a', phu: '#8a4a34'}},
  aoPhao: {vai: 'dv-phu-nu-tre', ao: {mau: '#c23a3a'}},
  aoBlouse: {vai: 'dv-can-bo-xa', ao: {mau: '#f6f6f2', phu: '#9fc2dc', tayNgan: false}},
  aoBenhNhan: {vai: 'dv-dan-ong-gay', ao: {mau: '#d4e4ee', phu: '#7a9bbd'}},
  aoBoDoi: {vai: 'dv-cong-an', ao: {mau: '#5a6a3a', caVat: undefined}},
  aoHocSinh: {vai: 'dv-be-gai-2', ao: {mau: '#f4f1ea', phu: '#d8262c'}, quan: {mau: '#2a3a6a', kieu: 'dai'}},
  vayLien: {vai: 'dv-co-gai-tre-2', ao: {mau: '#c25a7a', phu: '#f0d0d8'}},
  aoCuoiTrang: {vai: 'dv-thieu-nu', ao: {mau: '#f4f1ea', phu: '#e6cdd6'}},
  aoDaiCuoiDo: {vai: 'dv-co-gai-tre', ao: {mau: '#b3262b', phu: '#e0b84a'}, quan: {mau: '#f0e6c8'}},
  aoTang: {vai: 'dv-phu-nu-trung-nien', ao: {mau: '#e4dcc4'}, ex: {giay: 'chanTran'}},
  aoMua: {vai: 'dv-chang-trai-tre', ao: {mau: '#e0c43a', tayNgan: false}},
  aoHoodie: {vai: 'dv-chang-trai-tre', ao: {mau: '#5a5f6e', phu: '#d9d9de', tayNgan: false}},
  aoThunBaLo: {vai: 'dv-dan-ong-trung-nien', ao: {mau: '#efe9d8'}},
  aoNgu: {vai: 'dv-co-gai-tre-2', ao: {mau: '#a9c4de', phu: '#ffffff'}, quan: {mau: '#a9c4de'}},
  daoBao: {vai: 'dv-thay-cung', ao: {mau: '#2a2f4a', phu: '#d9b43a', caVat: '#8c2b2b'}},
  aoDa: {vai: 'dv-chang-trai-quyen-quy', ao: {mau: '#1c1b20'}},
  tapDe: {vai: 'dv-phu-nu-trung-nien', ao: {mau: '#d9cfae', phu: '#e8e4d6'}},
  yemDao: {vai: 'dv-co-gai-lang', ao: {mau: '#e9a598', phu: '#b8554a', caVat: '#f0d36a'}},
};
export const vaiMauAo = (k: KieuAo): VaiPhang => {
  const m = MAU_AO[k], b = DOAN[m.vai];
  return {...b, ...(m.ex ?? {}), ten: k, ao: {...b.ao, kieu: k, ...(m.ao ?? {})}, quan: {...b.quan, ...(m.quan ?? {})}};
};

export const BangAo: React.FC = () => {
  const COT = 8, W = 2400 / COT, H = 380, S = 0.66;
  const ds = Object.keys(MAU_AO) as KieuAo[];
  const co = DOAN['dv-co-gai-tre-2'];
  const phu: [string, KieuPhuThan[], Partial<VaiPhang>?][] = [
    ['túi đeo chéo', ['tuiCheo']], ['ba lô', ['balo']], ['đồng hồ + vòng tay', ['dongHo', 'vongTay']], ['khăn quàng cổ', ['khanQuang']],
    ['thắt lưng', ['thatLung']], ['dây chuyền', ['dayChuyen']], ['thẻ đeo cổ', ['theDeo']], ['băng tang + huy hiệu', ['bangTang', 'huyHieu']],
    ['ba lô + khăn + túi', ['balo', 'khanQuang', 'tuiCheo'], {mauPhu: '#4f7a5a'}],
    ['váy dài', [], {quan: {mau: '#6b5a8c', kieu: 'vayDai'}}], ['váy ngắn', [], {quan: {mau: '#c25a7a', kieu: 'vayNgan'}, giay: 'giay'}],
    ['quần ống loe', [], {quan: {mau: '#5c4737', kieu: 'loe'}}],
  ];
  return (
    <AbsoluteFill style={{backgroundColor: NEN}}>
      {ds.map((k, i) => {
        const cx = (i % COT) * W + W / 2, chan = Math.floor(i / COT) * H + 330;
        return (
          <React.Fragment key={k}>
            <NguoiPhang x={cx} y={chan} s={S} seed={`ao-${k}`} vai={vaiMauAo(k)} />
            <Nhan x={cx} y={chan + 18} w={W - 10} dong1={k} dong2={vaiMauAo(k).ao.kieu === k ? MAU_AO[k].vai : ''} />
          </React.Fragment>
        );
      })}
      {phu.map(([t, ds2, ex], i) => {
        const cx = (i % COT) * W + W / 2, chan = (4 + Math.floor(i / COT)) * H + 330;
        const v: VaiPhang = {...co, ten: t, phuThan: ds2, ...(ex ?? {})};
        return (
          <React.Fragment key={t}>
            <NguoiPhang x={cx} y={chan} s={S} seed={`pt-${i}`} vai={v} />
            <Nhan x={cx} y={chan + 18} w={W - 10} dong1={t} dong2={ds2.join(', ')} />
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// ---- Bảng biểu cảm: 17 biểu cảm × ba hướng mặt (quay -0,6; 0; 0,6), chỉ thấy đầu
export const BangBieuCam: React.FC = () => {
  const COT = 4, W = 2400 / COT, H = 250, S = 0.8;
  const ds = BIEU_CAM_MA;
  void BC;
  return (
    <AbsoluteFill style={{backgroundColor: NEN}}>
      {ds.map((b, i) => {
        const x0 = (i % COT) * W, y0 = Math.floor(i / COT) * H;
        const ma = b === 'matTrang' || b === 'cuoiGan';
        return (
          <React.Fragment key={b}>
            <div style={{position: 'absolute', left: x0, top: y0, width: W, height: H - 30, overflow: 'hidden'}}>
              {[-0.6, 0, 0.6].map((q, j) => (
                <NguoiPhang key={j} x={W / 2 + (j - 1) * 190} y={105 + 292 * S} s={S} seed={`bc-${b}-${j}`} vai={ma ? 'dv-ma-nu-ao-do' : 'dv-co-gai-tre'} ma={ma ? 1 : 0} quay={q} bieu={[[0, b]]} />
              ))}
            </div>
            <Nhan x={x0 + W / 2} y={y0 + H - 34} w={W - 16} dong1={b} />
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
