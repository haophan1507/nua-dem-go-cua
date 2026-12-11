// Khối tâm linh, hàng mã: ngựa giấy, nhà giấy, tranh cắt giấy đỏ, bó tre, xấp giấy màu. Gốc ở giữa đáy
// (đồ treo: gốc ở điểm móc dây, vẽ xuôi xuống).
import React from 'react';
import {M} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';

// Ngựa giấy đứng, cao khoảng 150, rộng 170, nhìn sang phải. `mau`: màu thân; bờm, yên đỏ.
export const NguaGiay: React.FC<{mau?: string; bom?: string}> = ({mau = M.giay, bom = M.do}) => (
  <g>
    {/* chân sau, xa */}
    <Hcn x={-58} y={-70} w={12} h={70} f={M.giayToi} />
    <Hcn x={34} y={-70} w={12} h={70} f={M.giayToi} />
    {/* đuôi */}
    <K d="M -70 -112 q -34 10 -30 60 q 14 -20 24 -46 Z" f={bom} />
    {/* thân */}
    <K d="M -74 -118 Q -76 -66 -40 -64 L 50 -64 Q 78 -66 74 -112 Q 60 -130 0 -128 Q -60 -132 -74 -118 Z" f={mau} />
    {/* cổ, đầu */}
    <K d="M 40 -120 L 66 -176 Q 72 -196 92 -196 L 118 -170 Q 124 -158 112 -154 L 88 -160 L 76 -112 Z" f={mau} />
    <K d="M 62 -170 Q 56 -196 84 -204 L 88 -194 Q 70 -186 72 -166 Z" f={bom} />
    <Tron cx={92} cy={-180} r={3.5} f={M.toi} khongVien />
    {/* yên */}
    <K d="M -26 -128 Q 0 -146 28 -128 L 24 -100 L -22 -100 Z" f={bom} />
    <Ke d="M -20 -100 v 30 M 20 -100 v 30" w={3} o={0.6} />
    {/* chân trước, gần */}
    <Hcn x={-44} y={-70} w={13} h={70} f={mau} />
    <Hcn x={48} y={-70} w={13} h={70} f={mau} />
    <Mang d="M -74 -84 Q -40 -62 74 -84 L 74 -64 L -74 -64 Z" o={0.1} />
  </g>
);

// Nhà giấy hai mái, rộng khoảng 200, cao 190
export const NhaGiay: React.FC<{mai?: string; tuong?: string; tang?: 1 | 2}> = ({mai = M.ngoi, tuong = M.giay, tang = 1}) => {
  const hT = tang === 2 ? 130 : 80;
  return (
    <g>
      <Hcn x={-104} y={-14} w={208} h={14} f={M.goSang} />
      <Hcn x={-84} y={-14 - hT} w={168} h={hT} f={tuong} />
      {Array.from({length: tang}, (_, j) => (
        <g key={j}>
          {[-56, 0, 56].map((dx) => <Hcn key={dx} x={dx - 16} y={-14 - hT + 14 + j * 60} w={32} h={38} f={dx === 0 && j === tang - 1 ? M.do : M.goToi} />)}
        </g>
      ))}
      <K d={`M -118 ${-14 - hT} L -70 ${-hT - 74} L 70 ${-hT - 74} L 118 ${-14 - hT} Z`} f={mai} />
      {[-1, 1].map((b) => <K key={b} d={`M ${b * 118} ${-14 - hT} q ${b * 14} -6 ${b * 16} -22`} f="none" />)}
      <Ke d={`M -94 ${-hT - 40} H 94`} o={0.4} />
      <Mang d={`M -84 ${-14 - hT} H 84 V ${-14 - hT + 16} H -84 Z`} />
    </g>
  );
};

// Treo: dây từ móc (gốc) xuống, vật treo ở cuối dây. dai: độ dài dây. Cảnh không cử động dây; lắc nhẹ dùng `xoay`.
export const Treo: React.FC<{dai: number; xoay?: number; children: React.ReactNode}> = ({dai, xoay = 0, children}) => (
  <g transform={`rotate(${xoay})`}>
    <Ke d={`M 0 0 V ${dai}`} w={2.5} o={0.8} />
    <g transform={`translate(0 ${dai})`}>{children}</g>
  </g>
);
// Ngựa, nhà treo: chuyển gốc vật (đáy) thành đỉnh để móc dây
export const VatTreo: React.FC<{cao: number; children: React.ReactNode}> = ({cao, children}) => (
  <g>
    <Ke d={`M -40 0 L 0 -20 L 40 0`} w={2} o={0.7} />
    <g transform={`translate(0 ${cao})`}>{children}</g>
  </g>
);

// Tranh cắt giấy đỏ dán tường: hình chữ nhật đỏ có hoa văn khoét đối xứng. Gốc: tâm.
export const TranhCatDo: React.FC<{w?: number; h?: number; kieu?: 0 | 1 | 2}> = ({w = 80, h = 120, kieu = 0}) => (
  <g>
    <Hcn x={-w / 2} y={-h / 2} w={w} h={h} r={3} f={M.do} />
    <g opacity={0.9}>
      {kieu === 0 ? <><Tron cx={0} cy={-h * 0.15} r={w * 0.26} f={M.doToi} khongVien /><K d={`M ${-w * 0.3} ${h * 0.3} Q 0 ${h * 0.05} ${w * 0.3} ${h * 0.3}`} f="none" net={4} /></> : null}
      {kieu === 1 ? <K d={`M 0 ${-h * 0.38} L ${w * 0.3} 0 L 0 ${h * 0.38} L ${-w * 0.3} 0 Z`} f={M.doToi} /> : null}
      {kieu === 2 ? [-1, 0, 1].map((j) => <Tron key={j} cx={0} cy={j * h * 0.28} r={w * 0.16} f={M.doToi} khongVien />) : null}
    </g>
    <Hcn x={-w / 2 + 6} y={-h / 2 + 6} w={w - 12} h={h - 12} f="none" net={2} />
  </g>
);

// Bó tre (nan làm khung hàng mã) dựng nghiêng vào tường: cao h, nghiêng `xoay` độ
export const BoTre: React.FC<{h?: number; so?: number}> = ({h = 360, so = 6}) => (
  <g>
    {Array.from({length: so}, (_, i) => {
      const x = (i - so / 2) * 9;
      return <g key={i}><Hcn x={x} y={-h + (i % 2) * 24} w={10} h={h - (i % 2) * 24} r={4} f={i % 3 === 0 ? M.treToi : M.tre} net={2} />{[0.3, 0.62].map((t) => <Ke key={t} d={`M ${x} ${-h * t} h 10`} w={2} o={0.6} />)}</g>;
    })}
    <Hcn x={-so * 4.5 - 6} y={-h * 0.45} w={so * 9 + 12} h={10} f={M.do} />
  </g>
);

// Xấp giấy màu xếp chồng trên mặt bàn: rộng w, mỗi tờ một màu
export const XapGiayMau: React.FC<{w?: number; mau?: string[]; lech?: number}> = ({w = 150, mau = [M.vang, M.do, M.giay], lech = 6}) => (
  <g>
    {mau.map((c, i) => (
      <K key={i} d={`M ${-w / 2 + i * lech} ${-i * 9} L ${w / 2 + i * lech * 0.4} ${-i * 9} L ${w / 2 + i * lech * 0.4 - 6} ${-i * 9 - 12} L ${-w / 2 + i * lech + 6} ${-i * 9 - 12} Z`} f={c} net={2} />
    ))}
  </g>
);

// Chồng sách, sổ dày
export const ChongSo: React.FC<{w?: number; so?: number; mau?: string[]}> = ({w = 170, so = 4, mau = [M.tim, M.giay, M.xanh, M.giayToi]}) => (
  <g>
    {Array.from({length: so}, (_, i) => <Hcn key={i} x={-w / 2 + (i % 2) * 8} y={-(i + 1) * 22} w={w - 8} h={22} r={3} f={mau[i % mau.length]} net={2.5} />)}
  </g>
);

// Lọ bút lông
export const LoBut: React.FC = () => (
  <g>
    <Ke d="M -6 -60 L -18 -110 M 6 -60 L 22 -104" w={6} o={1} f={M.go} />
    <K d="M -30 -66 Q -34 -10 -20 0 L 20 0 Q 34 -10 30 -66 Z" f={M.giay} />
    <Tron cx={-6} cy={-34} r={9} f={M.do} khongVien o={0.7} />
    <Hcn x={-32} y={-72} w={64} h={10} r={4} f={M.giayToi} />
  </g>
);
