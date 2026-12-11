// Khối phố, chợ, vỉa hè: nhà ống, cửa cuốn, biển hiệu, cột điện, dây điện, đèn đường, xe máy, sạp chợ, ô dù, quán nước, ghế nhựa.
// Gốc khối: giữa đáy (chân trên mặt đất) trừ khi ghi khác. Tọa độ sân khấu 1920×1080. Chỉ khai màu gốc ban ngày.
import React, {useId} from 'react';
import {random} from 'remotion';
import {M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';
import {Troi} from './ngoai';

export const BE_TONG = '#a9a69c', BE_TONG_TOI = '#8a877e';
export const TON_XANH = '#4f7a62', TON_XANH_TOI = '#3b5e4b', TON_NAU = '#8a5a3c';
export const BAT_XANH = '#6f8a7a', BAT_NAU = '#8d7556', BAT_DO = '#a8473d';
export const TUONG_NHA = ['#c9bfa6', '#b9b2a0', '#c5a98c', '#a9b3ad', '#d2c4a0', '#b8a58f'];

// ---------------------------------------------------------------- dây điện
// Một sợi dây võng giữa hai điểm
export const Day: React.FC<{x1: number; y1: number; x2: number; y2: number; sag?: number; w?: number}> = ({x1, y1, x2, y2, sag = 40, w = 2.6}) => {
  const m = useMau();
  return <path d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}`} fill="none" stroke={m.vien} strokeWidth={w} strokeLinecap="round" opacity={0.85} />;
};
// Chùm dây chằng chịt giữa hai cột: n sợi, lệch nhau theo seed
export const ChumDay: React.FC<{x1: number; y1: number; x2: number; y2: number; n?: number; sag?: number; seed?: string}> = ({x1, y1, x2, y2, n = 7, sag = 50, seed = 'cd'}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const a = (random(`${seed}-a-${i}`) - 0.5) * 70, b = (random(`${seed}-b-${i}`) - 0.5) * 70;
      return <Day key={i} x1={x1} y1={y1 + a} x2={x2} y2={y2 + b} sag={sag * (0.6 + random(`${seed}-s-${i}`) * 0.8)} w={i % 3 === 0 ? 3.4 : 2.2} />;
    })}
  </g>
);

// Cột điện bê tông, hai xà ngang có sứ; cao: chiều cao từ đất. Đỉnh ở (x, y - cao).
export const CotDien: React.FC<{x: number; y: number; cao?: number; hop?: boolean}> = ({x, y, cao = 560, hop = true}) => {
  const t = y - cao;
  return (
    <g>
      <K d={`M ${x - 15} ${y} L ${x - 11} ${t} L ${x + 11} ${t} L ${x + 15} ${y} Z`} f={BE_TONG} />
      <Mang d={`M ${x + 3} ${t} L ${x + 11} ${t} L ${x + 15} ${y} L ${x + 5} ${y} Z`} />
      <Hcn x={x - 80} y={t + 30} w={160} h={10} f={M.kimToi} net={2.5} />
      <Hcn x={x - 56} y={t + 96} w={112} h={10} f={M.kimToi} net={2.5} />
      {[-70, -35, 35, 70].map((d) => <Hcn key={d} x={x + d - 4} y={t + 18} w={8} h={14} r={3} f={M.giay} net={2} />)}
      {[-48, 48].map((d) => <Hcn key={d} x={x + d - 4} y={t + 84} w={8} h={14} r={3} f={M.giay} net={2} />)}
      {hop ? <Hcn x={x - 30} y={t + 130} w={60} h={74} r={4} f={M.kim} /> : null}
      {hop ? <Ke d={`M ${x - 22} ${t + 150} h 44 M ${x - 22} ${t + 168} h 44`} o={0.5} /> : null}
      <Hcn x={x - 22} y={y - 10} w={44} h={10} f={BE_TONG_TOI} />
    </g>
  );
};
// Điểm sứ trên cột điện, để kéo dây: [x, y] các đầu dây
export const DauDay = (x: number, y: number, cao = 560): [number, number][] => {
  const t = y - cao;
  return [[x - 70, t + 18], [x - 35, t + 18], [x + 35, t + 18], [x + 70, t + 18], [x - 48, t + 84], [x + 48, t + 84]];
};

// Đèn đường: cột cong, đầu đèn quay về `huong` (1 phải, -1 trái). Bóng đèn ở (x + huong*120, y - cao - 38).
export const DenDuong: React.FC<{x: number; y: number; cao?: number; huong?: 1 | -1; bat?: boolean}> = ({x, y, cao = 500, huong = 1, bat = true}) => {
  const m = useMau();
  const h = huong, t = y - cao;
  return (
    <g>
      <K d={`M ${x - 11} ${y} L ${x - 7} ${t} L ${x + 7} ${t} L ${x + 11} ${y} Z`} f={BE_TONG} />
      <Hcn x={x - 18} y={y - 14} w={36} h={14} f={BE_TONG_TOI} />
      <path d={`M ${x} ${t + 6} Q ${x} ${t - 54} ${x + h * 110} ${t - 40}`} fill="none" stroke={m.vien} strokeWidth={14} strokeLinecap="round" />
      <path d={`M ${x} ${t + 6} Q ${x} ${t - 54} ${x + h * 110} ${t - 40}`} fill="none" stroke={m(BE_TONG)} strokeWidth={8} strokeLinecap="round" />
      <K d={`M ${x + h * 92} ${t - 52} Q ${x + h * 120} ${t - 62} ${x + h * 156} ${t - 44} Q ${x + h * 150} ${t - 30} ${x + h * 100} ${t - 32} Z`} f={M.kimToi} />
      {bat ? <ellipse cx={x + h * 122} cy={t - 34} rx={18} ry={6} fill={m.sang('#ffd98a')} /> : null}
    </g>
  );
};
export const DauDenDuong = (x: number, y: number, cao = 500, huong: 1 | -1 = 1): [number, number] => [x + huong * 122, y - cao - 34];

// ---------------------------------------------------------------- nhà ống
// Mặt tiền nhà ống: thân tường, các tầng cửa sổ và ban công, tầng trệt có cửa cuốn kéo lên `cuon` (0 đóng hẳn, 1 mở hẳn), mái tôn hiên, biển hiệu.
export type NhaOngProps = {
  x: number; y: number; w?: number; h?: number; tang?: number; mau?: string; seed?: string;
  cua?: 'cuon' | 'mo' | 'kin'; cuon?: number; bien?: string; mauBien?: string; hien?: string; sang?: boolean; mai?: 'phang' | 'doc';
};
export const NhaOng: React.FC<NhaOngProps> = ({x, y, w = 330, h = 640, tang = 3, mau = TUONG_NHA[0], seed = 'nha', cua = 'cuon', cuon = 0.55, bien, mauBien = M.do, hien = TON_XANH, sang = false, mai = 'phang'}) => {
  const m = useMau();
  const x0 = x - w / 2, top = y - h;
  const hTret = 250, hTang = (h - hTret - 30) / Math.max(1, tang - 1);
  const cw = w * 0.72, cx0 = x - cw / 2;
  return (
    <g>
      {/* thân */}
      <Hcn x={x0} y={top} w={w} h={h} f={mau} />
      <Mang d={`M ${x0 + w * 0.82} ${top} H ${x0 + w} V ${y} H ${x0 + w * 0.82} Z`} o={0.1} />
      {/* mái bằng, gờ mái */}
      {mai === 'doc' ? <K d={`M ${x0 - 8} ${top} L ${x} ${top - 70} L ${x0 + w + 8} ${top} Z`} f={M.ngoi} /> : <Hcn x={x0 - 10} y={top - 16} w={w + 20} h={18} f={M.voiToi} />}
      {/* các tầng trên */}
      {Array.from({length: tang - 1}, (_, j) => {
        const yy = top + 38 + j * hTang;
        const bat = sang && random(`${seed}-sg-${j}`) < 0.5;
        return (
          <g key={j}>
            <Hcn x={x0 + 26} y={yy} w={w - 52} h={hTang - 54} f={M.voiToi} o={0.25} khongVien />
            {[0, 1].map((k) => {
              const wx = k === 0 ? x0 + 44 : x0 + w - 44 - 92;
              return (
                <g key={k}>
                  <Hcn x={wx} y={yy + 14} w={92} h={hTang - 100} f={bat && k === 0 ? '#ffd98a' : M.toi} sang={bat && k === 0} />
                  <Ke d={`M ${wx + 46} ${yy + 14} v ${hTang - 100}`} w={3} o={0.6} />
                </g>
              );
            })}
            {/* lan can */}
            <Hcn x={x0 + 12} y={yy + hTang - 78} w={w - 24} h={26} f={M.kim} />
            {Array.from({length: Math.floor((w - 40) / 22)}, (_, i) => <Ke key={i} d={`M ${x0 + 28 + i * 22} ${yy + hTang - 76} v 22`} w={2.5} o={0.6} />)}
          </g>
        );
      })}
      {/* tầng trệt */}
      <Hcn x={x0} y={y - hTret} w={w} h={hTret} f={mau} khongVien />
      <Mang d={`M ${x0} ${y - hTret} H ${x0 + w} v 18 H ${x0} Z`} o={0.15} />
      {cua !== 'kin' ? (
        <g>
          <Hcn x={cx0} y={y - hTret + 34} w={cw} h={hTret - 34} f={M.toi} />
          {cua === 'cuon' ? (
            <g>
              <Hcn x={cx0} y={y - hTret + 34} w={cw} h={(hTret - 34) * (1 - cuon)} f={M.goToi} />
              {Array.from({length: Math.floor(((hTret - 34) * (1 - cuon)) / 12)}, (_, i) => <Ke key={i} d={`M ${cx0 + 2} ${y - hTret + 46 + i * 12} h ${cw - 4}`} w={2} o={0.45} />)}
              <Hcn x={cx0 - 6} y={y - hTret + 34 + (hTret - 34) * (1 - cuon) - 2} w={cw + 12} h={14} r={5} f={M.kimToi} />
            </g>
          ) : (
            <g>
              <Hcn x={cx0 + cw * 0.34} y={y - 150} w={cw * 0.66} h={150} f={M.toi} />
              {[0.1, 0.5].map((t) => <Hcn key={t} x={cx0 + cw * t} y={y - 120} w={cw * 0.28} h={60} f={M.goToi} o={0.5} khongVien />)}
            </g>
          )}
        </g>
      ) : (
        <g>
          <Hcn x={cx0} y={y - 200} w={cw} h={200} f={M.goToi} />
          <Ke d={`M ${x} ${y - 200} V ${y}`} w={3} o={0.6} />
          <Hcn x={x - 36} y={y - 120} w={14} h={30} r={4} f={M.vang} net={2} />
        </g>
      )}
      {/* mái hiên tôn */}
      <K d={`M ${x0 + 14} ${y - hTret - 8} H ${x0 + w - 14} L ${x0 + w + 26} ${y - hTret + 46} H ${x0 - 26} Z`} f={hien} />
      {Array.from({length: 9}, (_, i) => <Ke key={i} d={`M ${x0 + 14 + i * ((w - 28) / 8)} ${y - hTret - 8} L ${x0 - 26 + i * ((w + 52) / 8)} ${y - hTret + 46}`} o={0.4} />)}
      <Mang d={`M ${x0 - 26} ${y - hTret + 30} H ${x0 + w + 26} l -4 16 H ${x0 - 26} Z`} o={0.15} />
      {/* biển hiệu */}
      {bien ? (
        <g>
          <Hcn x={x0 + 16} y={y - hTret - 62} w={w - 32} h={46} r={3} f={mauBien} />
          <text x={x} y={y - hTret - 28} textAnchor="middle" fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif' fontWeight={800} fontSize={30} fill={m('#f4ead0')} letterSpacing={2}>{bien}</text>
        </g>
      ) : null}
    </g>
  );
};

// Dãy nhà ống liền nhau: danh sách [rộng, cao, số tầng], bắt đầu từ x0; trả về các nhà đã xếp
export const DayNhaOng: React.FC<{x0: number; y: number; ds: {w: number; h: number; tang: number; cua?: 'cuon' | 'mo' | 'kin'; cuon?: number; bien?: string; mauBien?: string; hien?: string; sang?: boolean; mai?: 'phang' | 'doc'}[]; seed?: string}> = ({x0, y, ds, seed = 'dn'}) => {
  let x = x0;
  return (
    <g>
      {ds.map((d, i) => {
        const cx = x + d.w / 2;
        x += d.w;
        return <NhaOng key={i} x={cx} y={y} {...d} mau={TUONG_NHA[i % TUONG_NHA.length]} seed={`${seed}-${i}`} />;
      })}
    </g>
  );
};

// Vỉa hè: dải bê tông lát ô, mép bó vỉa. Phủ x0..x1, mặt vỉa hè từ y đến y + dai.
export const ViaHe: React.FC<{y: number; dai?: number; x0?: number; x1?: number}> = ({y, dai = 120, x0 = -100, x1 = 2020}) => (
  <g>
    <Hcn x={x0} y={y} w={x1 - x0} h={dai} f={BE_TONG} khongVien />
    <Hcn x={x0} y={y + dai - 14} w={x1 - x0} h={14} f={BE_TONG_TOI} />
    <Ke d={`M ${x0} ${y} H ${x1}`} w={4} o={0.7} />
    {Array.from({length: Math.ceil((x1 - x0) / 140)}, (_, i) => <Ke key={i} d={`M ${x0 + i * 140} ${y} v ${dai - 14}`} o={0.25} />)}
    <Mang d={`M ${x0} ${y} H ${x1} v 30 H ${x0} Z`} o={0.12} />
  </g>
);
// Mặt đường nhựa có vạch
export const MatDuong: React.FC<{y: number; x0?: number; x1?: number; h?: number}> = ({y, x0 = -100, x1 = 2020, h = 330}) => (
  <g>
    <Hcn x={x0} y={y} w={x1 - x0} h={h} f="#6e6c68" khongVien />
    {Array.from({length: 8}, (_, i) => <Hcn key={i} x={x0 + 60 + i * 280} y={y + h * 0.55} w={140} h={10} f="#cfc9b4" khongVien o={0.7} />)}
    <Mang d={`M ${x0} ${y} H ${x1} v 40 H ${x0} Z`} o={0.15} />
  </g>
);

// ---------------------------------------------------------------- xe máy dựng
export const XeMay: React.FC<{mau?: string; lat?: boolean}> = ({mau = M.do, lat}) => (
  <g transform={lat ? 'scale(-1 1)' : undefined}>
    {[-70, 70].map((dx) => <g key={dx}><Tron cx={dx} cy={-38} r={38} f={M.toi} net={3} /><Tron cx={dx} cy={-38} r={14} f={M.kim} net={2.5} /></g>)}
    <K d="M -70 -38 L -36 -46 L 4 -40 L 34 -110 L 70 -38 L 52 -38 L 30 -84 L -4 -34 Z" f={M.kimToi} net={2.5} />
    <K d="M -92 -92 Q -88 -126 -40 -122 L 10 -118 Q 36 -112 34 -92 L 14 -66 L -34 -62 Q -64 -62 -92 -92 Z" f={mau} />
    <K d="M -90 -122 Q -100 -128 -74 -134 L -4 -130 L 0 -118 Z" f={M.toi} />
    <K d="M 28 -128 L 30 -176 L 44 -178 L 54 -126 Z" f={M.kim} net={2.5} />
    <Hcn x={22} y={-188} w={46} h={12} r={5} f={M.kimToi} net={2.5} />
    <K d="M 54 -118 Q 76 -116 74 -98 L 52 -98 Z" f={mau} />
    <Tron cx={72} cy={-120} r={9} f="#ffe9a8" net={2.5} sang />
    <Mang d="M -90 -92 Q -60 -66 14 -66 L 20 -78 Z" o={0.12} />
  </g>
);
// Hàng xe máy dựng sát nhau: n chiếc, cách nhau `gian`
export const HangXe: React.FC<{x: number; y: number; n?: number; gian?: number; seed?: string}> = ({x, y, n = 3, gian = 150, seed = 'xe'}) => {
  const cs = [M.do, M.kimToi, M.xanh, M.tim, '#c9a44a'];
  return (
    <g>
      {Array.from({length: n}, (_, i) => (
        <g key={i} transform={`translate(${x + i * gian} ${y})`}><XeMay mau={cs[Math.floor(random(`${seed}-${i}`) * cs.length)]} lat={random(`${seed}-l-${i}`) < 0.4} /></g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- chợ, quán nước
// Thúng mủng tre đan, nhìn nghiêng nhẹ. r: nửa rộng.
export const ThungMung: React.FC<{r?: number; mau?: string}> = ({r = 60, mau = M.tre}) => (
  <g>
    <K d={`M ${-r} ${-r * 0.5} Q ${-r * 0.9} 0 ${-r * 0.6} 0 L ${r * 0.6} 0 Q ${r * 0.9} 0 ${r} ${-r * 0.5} Z`} f={mau} />
    {[-0.5, -0.15, 0.2, 0.55].map((t) => <Ke key={t} d={`M ${r * t} ${-r * 0.48} V -2`} w={2} o={0.4} />)}
    <Ke d={`M ${-r * 0.9} ${-r * 0.22} H ${r * 0.9}`} w={2} o={0.4} />
    <Tron cx={0} cy={-r * 0.5} r={r} ry={r * 0.2} f={M.treToi} />
    <Mang d={`M ${-r * 0.55} 0 L ${r * 0.55} 0 Q ${r * 0.9} 0 ${r} ${-r * 0.5} L ${r * 0.4} ${-r * 0.3} Z`} o={0.1} />
  </g>
);
// Rổ nhựa, két nhựa xếp chồng: n tầng
export const KetNhua: React.FC<{w?: number; n?: number; mau?: string[]}> = ({w = 110, n = 3, mau = ['#3f5a73', '#7a5a6a', '#6f8366']}) => (
  <g>
    {Array.from({length: n}, (_, i) => (
      <g key={i}>
        <Hcn x={-w / 2 + (i % 2) * 6} y={-(i + 1) * 46} w={w} h={46} r={3} f={mau[i % mau.length]} net={2.5} />
        {Array.from({length: 6}, (_, k) => <Ke key={k} d={`M ${-w / 2 + 14 + (i % 2) * 6 + k * ((w - 28) / 5)} ${-(i + 1) * 46 + 12} v 22`} w={2.5} o={0.35} />)}
      </g>
    ))}
  </g>
);
// Sạp chợ: bàn gỗ, hai cột tre, mái bạt chùng có rách, hàng bày trên bàn. Chân sạp ở y. w: rộng mái.
export const SapCho: React.FC<{w?: number; cao?: number; bat?: string; seed?: string; hang?: 'thung' | 'ket' | 'trong'}> = ({w = 340, cao = 330, bat = BAT_XANH, seed = 'sap', hang = 'thung'}) => {
  const bw = w * 0.86, x0 = -bw / 2;
  return (
    <g>
      {/* cột tre */}
      {[x0 + 8, x0 + bw - 18].map((cx, i) => (
        <g key={i}>
          <Hcn x={cx} y={-cao} w={12} h={cao} r={3} f={M.tre} net={2.5} />
          {[0.25, 0.5, 0.75].map((t) => <Ke key={t} d={`M ${cx} ${-cao * t} h 12`} w={3} o={0.6} />)}
        </g>
      ))}
      {/* mái bạt */}
      <K d={`M ${-w / 2} ${-cao + 40} L ${-w / 2 + 44} ${-cao - 36} L ${w / 2 - 44} ${-cao - 36} L ${w / 2} ${-cao + 40} L ${w / 2 - 14} ${-cao + 62} L ${w / 2 - 50} ${-cao + 44} L ${w / 2 - 80} ${-cao + 66} L ${w / 4} ${-cao + 46} L ${w / 8} ${-cao + 62} L 0 ${-cao + 44} L ${-w / 6} ${-cao + 64} L ${-w / 3} ${-cao + 44} L ${-w / 2 + 40} ${-cao + 60} Z`} f={bat} />
      <Ke d={`M ${-w / 4} ${-cao - 34} L ${-w / 3} ${-cao + 40} M ${w / 4} ${-cao - 34} L ${w / 3} ${-cao + 40} M 0 ${-cao - 34} V ${-cao + 40}`} o={0.35} />
      <Mang d={`M ${-w / 2} ${-cao + 40} L ${-w / 2 + 44} ${-cao - 36} L ${w / 2 - 44} ${-cao - 36} L ${w / 2} ${-cao + 40} Z`} sang o={0.1} />
      {/* bàn gỗ */}
      <Hcn x={x0} y={-120} w={bw} h={120} f={M.goToi} />
      {Array.from({length: Math.floor(bw / 70)}, (_, i) => <Ke key={i} d={`M ${x0 + 35 + i * 70} -112 v 104`} w={2.5} o={0.4} />)}
      <Hcn x={x0 - 12} y={-134} w={bw + 24} h={20} r={3} f={M.go} />
      {/* hàng bày */}
      {hang === 'thung' ? [x0 + 60, 0, x0 + bw - 70].map((cx, i) => <g key={i} transform={`translate(${cx} -134) scale(0.8)`}><ThungMung r={52} mau={i === 1 ? M.treToi : M.tre} /></g>) : null}
      {hang === 'ket' ? <g transform={`translate(${x0 + 70} -134) scale(0.7)`}><KetNhua n={2} /></g> : null}
      {hang === 'ket' ? <g transform={`translate(${x0 + bw - 80} -134) scale(0.7)`}><KetNhua n={3} /></g> : null}
      {hang !== 'trong' ? Array.from({length: 5}, (_, i) => <Tron key={i} cx={x0 + 120 + i * 24 + random(`${seed}-${i}`) * 10} cy={-140} r={9} ry={7} f={[M.la, M.vang, M.do, M.cay, M.la][i]} net={2} />) : null}
    </g>
  );
};

// Ô dù chợ cắm đất: cột, mái dù hình nón dẹt. Gốc: chân cột. cao: tới đỉnh mái.
export const ODuCho: React.FC<{r?: number; cao?: number; mau?: string}> = ({r = 170, cao = 300, mau = BAT_DO}) => (
  <g>
    <Hcn x={-6} y={-cao} w={12} h={cao} f={M.kim} net={2.5} />
    <Hcn x={-26} y={-12} w={52} h={12} r={3} f={M.kimToi} />
    <K d={`M ${-r} ${-cao + 52} Q ${-r * 0.6} ${-cao - 30} 0 ${-cao - 44} Q ${r * 0.6} ${-cao - 30} ${r} ${-cao + 52} Q ${r * 0.66} ${-cao + 38} ${r * 0.33} ${-cao + 52} Q 0 ${-cao + 38} ${-r * 0.33} ${-cao + 52} Q ${-r * 0.66} ${-cao + 38} ${-r} ${-cao + 52} Z`} f={mau} />
    {[-0.55, -0.2, 0.2, 0.55].map((t) => <Ke key={t} d={`M 0 ${-cao - 42} Q ${r * t * 0.9} ${-cao} ${r * t} ${-cao + 46}`} o={0.35} />)}
    <Mang d={`M 0 ${-cao - 44} Q ${r * 0.6} ${-cao - 30} ${r} ${-cao + 52} Q ${r * 0.66} ${-cao + 38} ${r * 0.33} ${-cao + 52} Z`} o={0.12} />
  </g>
);

// Ghế nhựa thấp nhìn nghiêng, quay mặt sang phải. Cao khoảng 100.
export const GheNhua: React.FC<{mau?: string; lat?: boolean}> = ({mau = '#b3383c', lat}) => (
  <g transform={lat ? 'scale(-1 1)' : undefined}>
    <Hcn x={-26} y={-52} w={7} h={52} f={mau} net={2} />
    <Hcn x={20} y={-52} w={7} h={52} f={mau} net={2} />
    <K d="M -30 -56 H 32 L 34 -48 H -30 Z" f={mau} net={2.5} />
    <K d="M -28 -56 Q -34 -84 -30 -104 L -20 -104 Q -22 -84 -18 -56 Z" f={mau} net={2.5} />
    <Mang d="M -28 -56 H 32 V -52 H -28 Z" o={0.12} />
  </g>
);
// Bàn nước thấp: mặt tròn nhỏ, chân thấp, có ấm trà và ly. Cao khoảng 70.
export const BanNuoc: React.FC<{am?: boolean}> = ({am = true}) => (
  <g>
    <Hcn x={-22} y={-66} w={8} h={66} f={M.kimToi} net={2} />
    <Hcn x={14} y={-66} w={8} h={66} f={M.kimToi} net={2} />
    <Tron cx={0} cy={-70} r={56} ry={10} f={M.goSang} />
    {am ? (
      <g>
        <K d="M -30 -76 Q -34 -112 -10 -112 Q 14 -112 10 -76 Z" f={M.giay} net={2.5} />
        <K d="M 10 -96 Q 30 -100 28 -86 L 10 -86" f="none" net={2.5} />
        <Hcn x={-18} y={-124} w={16} h={12} r={3} f={M.giayToi} net={2} />
        <Hcn x={22} y={-90} w={14} h={18} r={3} f={M.giay} net={2} />
        <Hcn x={38} y={-86} w={14} h={14} r={3} f={M.giay} net={2} />
      </g>
    ) : null}
  </g>
);
// Xe nước chè: thùng kính nhỏ trên bánh, ô che
export const XeNuoc: React.FC = () => (
  <g>
    <Tron cx={-60} cy={-24} r={24} f={M.toi} net={3} />
    <Tron cx={60} cy={-24} r={24} f={M.toi} net={3} />
    <Hcn x={-90} y={-130} w={180} h={86} r={4} f={M.xanh} />
    <Hcn x={-80} y={-122} w={160} h={50} f={M.giayToi} o={0.5} khongVien />
    <Hcn x={-96} y={-142} w={192} h={16} r={4} f={M.goSang} />
    <Hcn x={-4} y={-300} w={8} h={160} f={M.kim} net={2.5} />
    <K d="M -120 -250 Q 0 -330 120 -250 Z" f={BAT_DO} />
  </g>
);

// Cổng chợ xây: hai trụ, xà ngang có mái ngói nhỏ
export const CongCho: React.FC<{w?: number; cao?: number}> = ({w = 360, cao = 420}) => (
  <g>
    {[-w / 2, w / 2 - 60].map((px, i) => <g key={i}><Hcn x={px} y={-cao} w={60} h={cao} f={BE_TONG} /><Mang d={`M ${px + 40} ${-cao} H ${px + 60} V 0 H ${px + 40} Z`} /><Hcn x={px - 8} y={-18} w={76} h={18} f={BE_TONG_TOI} /></g>)}
    <Hcn x={-w / 2 - 10} y={-cao - 18} w={w + 20} h={70} f={BE_TONG} />
    <K d={`M ${-w / 2 - 30} ${-cao - 18} L ${-w / 2 + 20} ${-cao - 62} L ${w / 2 - 20} ${-cao - 62} L ${w / 2 + 30} ${-cao - 18} Z`} f={M.ngoi} />
    <Ke d={`M ${-w / 2 + 20} ${-cao - 46} H ${w / 2 - 20}`} o={0.4} />
    <Mang d={`M ${-w / 2 - 10} ${-cao + 30} H ${w / 2 + 10} V ${-cao + 52} H ${-w / 2 - 10} Z`} o={0.12} />
  </g>
);

// Cây xanh vỉa hè: thân, tán tròn nhiều mảng
export const CayPho: React.FC<{cao?: number; r?: number; seed?: string}> = ({cao = 380, r = 150, seed = 'cp'}) => (
  <g>
    <K d={`M -16 0 Q -12 ${-cao * 0.5} -8 ${-cao} L 8 ${-cao} Q 12 ${-cao * 0.5} 18 0 Z`} f={M.goToi} />
    <K d={`M 0 ${-cao * 0.6} Q ${r * 0.5} ${-cao * 0.7} ${r * 0.6} ${-cao * 0.86}`} f="none" net={7} />
    {[[0, -cao - r * 0.3, 1], [-r * 0.65, -cao - r * 0.1, 0.72], [r * 0.7, -cao - r * 0.05, 0.78], [-r * 0.2, -cao - r * 0.75, 0.62]].map(([cx, cy, k], i) => (
      <Tron key={i} cx={cx as number} cy={cy as number} r={r * (k as number)} ry={r * (k as number) * 0.82} f={i % 2 ? M.cay : M.cayToi} />
    ))}
    {Array.from({length: 5}, (_, i) => <Tron key={i} cx={(random(`${seed}-x-${i}`) - 0.5) * r * 1.6} cy={-cao - r * 0.2 + (random(`${seed}-y-${i}`) - 0.5) * r} r={16} ry={12} f={M.la} khongVien o={0.5} />)}
  </g>
);

// ---------------------------------------------------------------- chung cư, trường, bến xe
// Cửa sắt chung cư cũ: khung sắt, hai cánh có chấn song, ổ khóa, số nhà. Gốc giữa đáy; rộng 150, cao 300.
export const CuaSat: React.FC<{so?: string; mau?: string; he?: boolean}> = ({so = '12', mau = TON_XANH, he = false}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-82} y={-318} w={164} h={318} f={M.goToi} />
      <Hcn x={-70} y={-306} w={140} h={306} f={he ? M.toi : mau} />
      <Ke d="M 0 -306 V 0" w={3} o={0.7} />
      {[-1, 1].map((s) => Array.from({length: 4}, (_, i) => <Ke key={`${s}${i}`} d={`M ${s * (10 + i * 15) - (s > 0 ? 0 : 0)} -290 V -150`} w={3} f={M.kimToi} o={0.9} />))}
      {[-1, 1].map((s) => <Hcn key={s} x={s < 0 ? -62 : 10} y={-290} w={52} h={150} f="none" net={2.5} />)}
      <Tron cx={-12} cy={-110} r={6} f={M.vang} net={2} />
      <Tron cx={12} cy={-110} r={6} f={M.vang} net={2} />
      <Hcn x={-20} y={-350} w={40} h={26} r={3} f={M.giay} net={2.5} />
      <text x={0} y={-330} textAnchor="middle" fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif' fontWeight={700} fontSize={20} fill={m(M.toi)}>{so}</text>
      <Mang d="M 20 -306 H 70 V 0 H 20 Z" o={0.1} />
    </g>
  );
};
// Dây phơi quần áo: kéo từ (x1,y1) tới (x2,y2); n món đồ treo, màu theo seed
export const DayPhoi: React.FC<{x1: number; y1: number; x2: number; y2: number; n?: number; seed?: string}> = ({x1, y1, x2, y2, n = 6, seed = 'ph'}) => {
  const m = useMau();
  const cs = [M.giay, M.xanh, M.vang, M.tim, M.do, '#6f8aa3'];
  const pt = (t: number): [number, number] => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 22];
  return (
    <g>
      <path d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + 44} ${x2} ${y2}`} fill="none" stroke={m.vien} strokeWidth={3} />
      {Array.from({length: n}, (_, i) => {
        const [a, b] = pt((i + 0.6) / (n + 0.2)), k = random(`${seed}-${i}`), w = 56 + k * 40, h = 70 + random(`${seed}-h-${i}`) * 70, c = cs[Math.floor(random(`${seed}-c-${i}`) * cs.length)];
        return k < 0.5
          ? <K key={i} d={`M ${a - w / 2} ${b} H ${a + w / 2} L ${a + w / 2 - 8} ${b + h} H ${a - w / 2 + 8} Z`} f={c} net={2.5} />
          : <K key={i} d={`M ${a - w / 2} ${b} H ${a + w / 2} V ${b + h * 0.35} L ${a + w * 0.2} ${b + h * 0.4} L ${a + w * 0.2} ${b + h} H ${a - w * 0.2} L ${a - w * 0.2} ${b + h * 0.4} L ${a - w / 2} ${b + h * 0.35} Z`} f={c} net={2.5} />;
      })}
    </g>
  );
};
// Dãy lớp học hai tầng: tường vôi, cửa sổ đều, hành lang tầng hai có lan can, cửa lớp tầng một, mái tôn. Gốc: giữa đáy; w rộng.
export const DayLop: React.FC<{x: number; y: number; w?: number; h?: number; seed?: string}> = ({x, y, w = 1700, h = 440, seed = 'lop'}) => {
  const x0 = x - w / 2, n = Math.floor(w / 210), buoc = w / n;
  return (
    <g>
      <Hcn x={x0} y={y - h} w={w} h={h} f={M.voi} />
      <Mang d={`M ${x0} ${y - 60} H ${x0 + w} V ${y} H ${x0} Z`} o={0.14} />
      <Hcn x={x0 - 14} y={y - h - 40} w={w + 28} h={46} f={TON_XANH} />
      {Array.from({length: 18}, (_, i) => <Ke key={i} d={`M ${x0 + i * (w / 17)} ${y - h - 40} v 46`} o={0.3} />)}
      {/* hành lang tầng hai */}
      <Hcn x={x0} y={y - h * 0.5 - 14} w={w} h={16} f={BE_TONG_TOI} />
      <Hcn x={x0} y={y - h * 0.5 - 90} w={w} h={76} f="none" net={2.5} />
      {Array.from({length: Math.floor(w / 26)}, (_, i) => <Ke key={i} d={`M ${x0 + 12 + i * 26} ${y - h * 0.5 - 88} v 72`} w={2.5} o={0.5} />)}
      {Array.from({length: n}, (_, i) => {
        const cx = x0 + (i + 0.5) * buoc;
        const sang = random(`${seed}-${i}`) < 0.3;
        return (
          <g key={i}>
            <Hcn x={cx - 70} y={y - h + 60} w={140} h={100} f={sang ? '#ffd98a' : M.toi} sang={sang} />
            <Ke d={`M ${cx} ${y - h + 60} v 100 M ${cx - 70} ${y - h + 110} h 140`} w={3} o={0.7} />
            <Hcn x={cx - 60} y={y - 210} w={120} h={210} f={M.goToi} />
            <Hcn x={cx - 50} y={y - 200} w={100} h={110} f={M.toi} />
            <Ke d={`M ${cx} ${y - 210} V ${y}`} w={3} o={0.6} />
          </g>
        );
      })}
      {Array.from({length: n + 1}, (_, i) => <Hcn key={i} x={x0 + i * buoc - 11} y={y - h} w={22} h={h} f={M.voiToi} />)}
    </g>
  );
};
// Cột cờ: cột sắt, lá cờ đỏ sao vàng bay sang phải, đế bậc. Gốc: chân cột.
export const CotCo: React.FC<{cao?: number}> = ({cao = 700}) => (
  <g>
    <Hcn x={-40} y={-24} w={80} h={24} f={BE_TONG_TOI} />
    <Hcn x={-28} y={-44} w={56} h={20} f={BE_TONG} />
    <Hcn x={-6} y={-cao} w={12} h={cao} f={M.kim} net={2.5} />
    <Tron cx={0} cy={-cao - 8} r={10} f={M.vang} net={2.5} />
    <K d={`M 6 ${-cao + 14} Q 90 ${-cao + 2} 180 ${-cao + 18} L 178 ${-cao + 130} Q 90 ${-cao + 118} 6 ${-cao + 134} Z`} f={M.do} />
    <K d={`M 92 ${-cao + 40} L 102 ${-cao + 66} L 130 ${-cao + 68} L 108 ${-cao + 84} L 116 ${-cao + 110} L 92 ${-cao + 94} L 70 ${-cao + 110} L 78 ${-cao + 84} L 56 ${-cao + 68} L 84 ${-cao + 66} Z`} f={M.vang} net={2} />
  </g>
);
// Xe khách nhìn nghiêng, đầu xe quay sang phải. Rộng khoảng 760, cao 300. Gốc: giữa đáy.
export const XeKhach: React.FC<{mau?: string; tuyen?: string; den?: boolean}> = ({mau = M.xanh, tuyen = 'HÀ NỘI', den = false}) => {
  const m = useMau();
  return (
    <g>
      <Hcn x={-380} y={-290} w={760} h={250} r={26} f={mau} />
      <Hcn x={-380} y={-100} w={760} h={60} r={10} f={M.giay} />
      <Hcn x={-380} y={-110} w={760} h={14} f={M.vang} khongVien />
      {Array.from({length: 8}, (_, i) => <Hcn key={i} x={-350 + i * 76} y={-262} w={64} h={92} r={8} f={den && i % 3 === 1 ? '#ffd98a' : M.toi} sang={den && i % 3 === 1} />)}
      <K d="M 290 -262 H 354 Q 372 -262 372 -240 V -170 H 290 Z" f={M.toi} />
      <Hcn x={-370} y={-290} w={730} h={20} r={8} f={M.giayToi} />
      <Hcn x={290} y={-310} w={76} h={26} r={4} f={M.toi} />
      <text x={328} y={-290} textAnchor="middle" fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif' fontWeight={800} fontSize={16} fill={m('#ffcf7a')}>{tuyen}</text>
      <Hcn x={-36} y={-262} w={50} h={190} r={4} f={M.goToi} khongVien o={0.6} />
      <Hcn x={364} y={-100} w={30} h={42} r={6} f={M.kimToi} />
      <Tron cx={372} cy={-132} r={11} f="#ffe9a8" net={2.5} sang />
      {[-250, 250].map((cx) => <g key={cx}><Tron cx={cx} cy={-42} r={42} f={M.toi} net={3} /><Tron cx={cx} cy={-42} r={18} f={M.kim} net={2.5} /></g>)}
      <Mang d="M -380 -140 H 380 V -100 H -380 Z" o={0.12} />
    </g>
  );
};
// Mái che bến xe: mái tôn nghiêng dài chống bằng cột thép, tới `x1`; y: mặt đất. Trần mái ở y - cao.
export const MaiBen: React.FC<{x0: number; x1: number; y: number; cao?: number}> = ({x0, x1, y, cao = 600}) => (
  <g>
    <K d={`M ${x0} ${y - cao - 20} L ${x1} ${y - cao - 80} V ${y - cao - 30} L ${x0} ${y - cao + 40} Z`} f={TON_XANH} />
    {Array.from({length: 14}, (_, i) => <Ke key={i} d={`M ${x0 + i * ((x1 - x0) / 13)} ${y - cao + 40 - i * (70 / 13) - 60} v 60`} o={0.3} />)}
    {[x0 + 60, (x0 + x1) / 2, x1 - 60].map((cx, i) => <Hcn key={i} x={cx - 10} y={y - cao + 40 - ((cx - x0) / (x1 - x0)) * 70} w={20} h={cao - 40 + ((cx - x0) / (x1 - x0)) * 70} f={M.kim} net={2.5} />)}
  </g>
);

// ---------------------------------------------------------------- ngõ hẹp có điểm tụ
// Ngõ sâu nhìn thẳng: hai tường cao hai bên cùng chạy về điểm tụ HEM_VP, đáy ngõ là bức tường có cửa. Toạ độ sân khấu.
// matHem(s, t, f): điểm trên tường trái (s = -1) hoặc phải (s = 1) ở độ sâu t (0 sát khung, HEM_XA là cuối ngõ), độ cao f (0 chân tường, 1 mép trên).
export const HEM_VP: [number, number] = [960, 560];
export const HEM_XA = 0.849; // độ sâu của bức tường cuối ngõ
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const matHem = (s: -1 | 1, t: number, f: number): [number, number] => {
  const x0 = s < 0 ? -100 : 2020;
  const bx = lerp(x0, HEM_VP[0], t), by = lerp(1134, HEM_VP[1], t), ty = lerp(-900, HEM_VP[1], t);
  return [bx, lerp(by, ty, f)];
};
const dsDiem = (p: [number, number][]) => `M ${p.map(([x, y]) => `${x} ${y}`).join(' L ')} Z`;
export const MatTuongHem: React.FC<{s: -1 | 1; t1: number; t2: number; f1: number; f2: number; f: string; net?: number; o?: number; khongVien?: boolean}> = ({s, t1, t2, f1, f2, f, net, o, khongVien}) => (
  <K d={dsDiem([matHem(s, t1, f1), matHem(s, t2, f1), matHem(s, t2, f2), matHem(s, t1, f2)])} f={f} net={net} o={o} khongVien={khongVien} />
);
// Phần nền của ngõ: trời hẹp, hai tường, sàn, tường cuối ngõ, ống nước, rêu, dây điện chằng chịt. Không có cửa cuối ngõ (bo vẽ thêm).
export const HemSau: React.FC<{seed?: string}> = ({seed = 'hem'}) => {
  const m = useMau();
  const xa = HEM_XA;
  const cuoi = [matHem(-1, xa, 1), matHem(1, xa, 1), matHem(1, xa, 0), matHem(-1, xa, 0)];
  const pTrai = dsDiem([[-100, -60], matHem(-1, 0.575, 1), matHem(-1, xa, 1), matHem(-1, xa, 0), [-100, 1134]]);
  const pPhai = dsDiem([[2020, -60], matHem(1, 0.575, 1), matHem(1, xa, 1), matHem(1, xa, 0), [2020, 1134]]);
  const rong = (s: -1 | 1, i: number) => {
    // đám rêu loang chân tường, nhiều lớp mờ
    const t0 = 0.02 + random(`${seed}-rt-${s}-${i}`) * 0.7, dt = 0.12 + random(`${seed}-rd-${s}-${i}`) * 0.2, fc = 0.05 + random(`${seed}-rf-${s}-${i}`) * 0.1;
    return dsDiem([matHem(s, t0, 0), matHem(s, t0 + dt * 0.3, fc), matHem(s, t0 + dt * 0.7, fc * 0.6), matHem(s, t0 + dt, 0)]);
  };
  const loang = (s: -1 | 1, i: number) => {
    const t0 = 0.05 + random(`${seed}-lt-${s}-${i}`) * 0.65, dt = 0.07 + random(`${seed}-ld-${s}-${i}`) * 0.1, f0 = 0.2 + random(`${seed}-lf-${s}-${i}`) * 0.5;
    return dsDiem([matHem(s, t0, f0), matHem(s, t0 + dt, f0 + 0.02), matHem(s, t0 + dt * 0.9, f0 - 0.07), matHem(s, t0 + dt * 0.1, f0 - 0.1)]);
  };
  const cua = (s: -1 | 1, t1: number, t2: number, mau: string, so: string) => (
    <g>
      <MatTuongHem s={s} t1={t1 - 0.01} t2={t2 + 0.01} f1={0} f2={0.285} f={M.goToi} />
      <MatTuongHem s={s} t1={t1} t2={t2} f1={0} f2={0.27} f={mau} />
      <K d={`M ${matHem(s, (t1 + t2) / 2, 0)[0]} ${matHem(s, (t1 + t2) / 2, 0)[1]} L ${matHem(s, (t1 + t2) / 2, 0.27)[0]} ${matHem(s, (t1 + t2) / 2, 0.27)[1]}`} f="none" net={2} o={0.6} />
      <MatTuongHem s={s} t1={t1} t2={t2} f1={0.3} f2={0.33} f={M.voiToi} khongVien o={0.7} />
      <text x={matHem(s, (t1 + t2) / 2, 0.3)[0]} y={matHem(s, (t1 + t2) / 2, 0.3)[1] - 6} textAnchor="middle" fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif' fontWeight={700} fontSize={16 * (1 - (t1 + t2) / 2)} fill={m(M.toi)}>{so}</text>
    </g>
  );
  const cuaSo = (s: -1 | 1, t1: number, t2: number) => (
    <g>
      <MatTuongHem s={s} t1={t1 - 0.012} t2={t2 + 0.012} f1={0.405} f2={0.535} f={M.voiToi} net={2.5} />
      <MatTuongHem s={s} t1={t1} t2={t2} f1={0.42} f2={0.52} f={M.toi} />
      {[0.25, 0.5, 0.75].map((u) => { const t = lerp(t1, t2, u), a = matHem(s, t, 0.42), b = matHem(s, t, 0.52); return <Ke key={u} d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} w={3} f={M.kimToi} o={1} />; })}
    </g>
  );
  const sanId = `hem-sky-${useId().replace(/:/g, '')}`;
  return (
    <g>
      {/* khoảng trời hẹp giữa hai mép tường */}
      <clipPath id={sanId}><path d={dsDiem([[matHem(-1, 0.575, 1)[0], -60], [matHem(1, 0.575, 1)[0], -60], matHem(1, xa, 1), matHem(-1, xa, 1)])} /></clipPath>
      <g clipPath={`url(#${sanId})`}><Troi trang={[1040, 120]} /></g>
      {/* tường cuối ngõ */}
      <K d={dsDiem([cuoi[0], cuoi[1], cuoi[2], cuoi[3]])} f={M.voi} />
      {/* hai tường */}
      <K d={pTrai} f={M.voiToi} />
      <K d={pPhai} f={M.voi} />
      <Mang d={pTrai} o={0.1} />
      {/* hàng gạch (vạch ngang) */}
      {[0.12, 0.24, 0.36, 0.48, 0.6, 0.72].map((f) => (
        <g key={f}>
          <Ke d={`M ${matHem(-1, 0, f)[0]} ${matHem(-1, 0, f)[1]} L ${matHem(-1, xa, f)[0]} ${matHem(-1, xa, f)[1]}`} o={0.18} />
          <Ke d={`M ${matHem(1, 0, f)[0]} ${matHem(1, 0, f)[1]} L ${matHem(1, xa, f)[0]} ${matHem(1, xa, f)[1]}`} o={0.18} />
        </g>
      ))}
      {/* vữa bong, vết ố loang */}
      {Array.from({length: 5}, (_, i) => <g key={i}><K d={loang(-1, i)} f={M.gachToi} o={0.12} khongVien /><K d={loang(1, i)} f={M.goToi} o={0.12} khongVien /></g>)}
      {/* cửa nhà hai bên */}
      {cua(-1, 0.2, 0.34, M.goToi, '12')}
      {cua(1, 0.34, 0.47, '#4a5a52', '14')}
      {cua(-1, 0.52, 0.6, M.go, '16')}
      {cuaSo(-1, 0.4, 0.47)}
      {cuaSo(1, 0.12, 0.2)}
      {cuaSo(1, 0.56, 0.62)}
      {/* ống nước chạy dọc tường phải và ống ngang tường trái */}
      <K d={`M ${matHem(1, 0.06, 0.62)[0]} ${matHem(1, 0.06, 0.62)[1]} L ${matHem(1, xa, 0.62)[0]} ${matHem(1, xa, 0.62)[1]}`} f="none" net={13} />
      <K d={`M ${matHem(1, 0.06, 0.62)[0]} ${matHem(1, 0.06, 0.62)[1]} L ${matHem(1, xa, 0.62)[0]} ${matHem(1, xa, 0.62)[1]}`} f="none" net={8} />
      <Hcn x={matHem(-1, 0.28, 0.7)[0] - 8} y={matHem(-1, 0.28, 0.7)[1]} w={16} h={matHem(-1, 0.28, 0)[1] - matHem(-1, 0.28, 0.7)[1]} f={M.kim} net={2.5} />
      {/* sàn */}
      <K d={dsDiem([[-100, 1134], matHem(-1, xa, 0), matHem(1, xa, 0), [2020, 1134]])} f={M.sanToi} />
      {Array.from({length: 9}, (_, i) => {
        const t = 0.05 + i * 0.1, a = matHem(-1, t, 0), b = matHem(1, t, 0);
        return <Ke key={i} d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} o={0.22} />;
      })}
      <Ke d={`M ${lerp(-100, 2020, 0.5)} 1134 L ${HEM_VP[0]} ${matHem(1, xa, 0)[1]}`} o={0.14} />
      <Tron cx={900} cy={940} r={190} ry={22} f="#5d6b73" khongVien o={0.3} />
      <Tron cx={1080} cy={720} r={50} ry={7} f="#5d6b73" khongVien o={0.3} />
      {/* rêu nhiều lớp mờ ở chân tường */}
      {Array.from({length: 6}, (_, i) => <g key={i}><K d={rong(-1, i)} f={M.cayToi} o={0.16} khongVien /><K d={rong(1, i)} f={M.cay} o={0.13} khongVien /></g>)}
      {/* dây điện chằng chịt từ tường này sang tường kia, càng xa càng thưa và sát */}
      {[0.1, 0.19, 0.3, 0.42, 0.55, 0.68].map((t, i) => {
        const a = matHem(-1, t, 0.55 + (i % 3) * 0.05), b = matHem(1, t, 0.5 + ((i + 1) % 3) * 0.05);
        return <g key={t}><Day x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} sag={(1 - t) * 34} w={2.2 + (1 - t) * 2} /><Day x1={a[0]} y1={a[1] - 22 * (1 - t)} x2={b[0]} y2={b[1] + 18 * (1 - t)} sag={(1 - t) * 24} w={2 + (1 - t)} /></g>;
      })}
      {/* lớp sương mờ ở cuối ngõ cho thấy chiều sâu */}
      <rect x={760} y={330} width={400} height={340} fill="#dfe6ea" opacity={m.dem ? 0.07 : 0.1} />
      <ellipse cx={960} cy={600} rx={340} ry={60} fill="#dfe6ea" opacity={m.dem ? 0.08 : 0.1} />
    </g>
  );
};
