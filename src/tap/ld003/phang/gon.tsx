// Lối viết gọn cho nhịp chương 5 tới 10 của ld003: D đứng nói, M cận mặt, C cận vật tự vẽ, H hồi ức nâu, E đổi dàn. Dàn dùng chung của các chương sau cũng ở đây.
import React from 'react';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import type {ChiTiet, DanCanh, Nguoi, Nhip, NhipChung, Tam, Them, VatLon} from '../../../hoat-hinh/phang/nhip';
import {NguoiPhang, type BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {tinhHinh} from '../../../hoat-hinh/phang/ao';
import {DOAN} from '../../../hoat-hinh/phang/vai';
import {chu, CUOI, doiDan, lichTreo, Svg, THANG, THANG2, Y} from './chung';
import {HoiNuoc, V} from './do-ld003';
import {useCurrentFrame} from 'remotion';

type Ng = Record<string, ChiTiet>;
type O = Partial<Omit<NhipChung, 'neo' | 'ten' | 'nguoi'>> & {an?: string[]; nen?: string; gio?: DanCanh['gio']; tam1?: Tam; doiMat?: boolean; giuNguoi?: boolean; phong?: [number, number]; giu?: boolean; nenKy?: string; canh?: React.ReactNode; tam?: [number, number]; dich?: [number, number]};
export const D = (neo: string, ten: string, tam: Tam, phong: [number, number], nguoi: Ng = {}, o: O = {}): Nhip => dungNoi({neo, ten, phong, nguoi, ...o, tam} as Parameters<typeof dungNoi>[0]);
export const M = (neo: string, ten: string, ai: string, ct: ChiTiet = {}, o: O = {}): Nhip => canMat({neo, ten, ai, phong: [1.75, 1.88], nguoi: {[ai]: ct}, ...o} as Parameters<typeof canMat>[0]);
export const C = (neo: string, ten: string, node: React.ReactNode, o: O = {}): Nhip => canVat({neo, ten, locNen: 'brightness(1)', phong: [1.0, 1.1], vat: [{loai: 'node', node}], ...o} as Parameters<typeof canVat>[0]);
export const H = (neo: string, ten: string, nenKy: string, canh: React.ReactNode, o: O = {}): Nhip => hoiUc({kieu: 'khung', neo, ten, nenKy, canh, tam: [960, 600], phong: [1.0, 1.1], ...o} as Parameters<typeof hoiUc>[0]);
export const E = doiDan;
export {chu};

export const LICH = (gach: number): VatLon => lichTreo('THÁNG SÁU', 30, gach, true);
type Dan = Partial<DanCanh> & {nguoi: Record<string, Nguoi>};
// Gian ngoài theo giờ đồng hồ (hậu tố tên nền), g: số ngày đã gạch trên lịch
export const GN = (hau: string, gach: number, {nguoi, vat, ...o}: Dan): DanCanh => ({nen: `ld003-gian-ngoai${hau}`, gio: 'ngay', y: Y, s: 1.2, nguoi, vat: {thang: THANG, lich: LICH(gach), ...vat}, ...o});
export const CN = (hau: string, {nguoi, vat, ...o}: Dan): DanCanh => ({...CUOI, nen: `ld003-cuoi-nha${hau}`, y: Y, s: 1.2, nguoi, vat: {thang: THANG2, ...vat}, ...o});
export const PHONG = (nen: string, {nguoi, vat, ...o}: Dan): DanCanh => ({nen, gio: 'dem', y: Y, s: 1.2, nguoi, vat, ...o});

export const SANG_VANG: Them = {loai: 'den', x: 700, y: 520, r: 900, mau: 'rgba(255,200,90,0.9)', muc: 0.35, seed: 'vang'};
export const DEN_NHA: Them = {loai: 'den', x: 760, y: 420, r: 900, mau: 'rgba(255,205,130,0.8)', muc: 0.45, seed: 'den-nha'};
export const KHOI_NOI: Them = {loai: 'C', lop: 'may', C: () => <><HoiNuoc x={500} y={480} cao={460} day={0.6} s={1.3} /></>};

// Một người vẽ rời (dùng trong hồi ức, cận tự vẽ)
export const Ai: React.FC<{vai: string; x: number; y?: number; s?: number; bieu?: BieuCam; quay?: number; nhinY?: number; lung?: boolean; tu?: Nguoi['tu']; tayT?: number; tayP?: number; cam?: React.ReactNode; camT?: React.ReactNode; noi?: [number, number][]; di?: [number, number, number?]; ma?: number; run?: boolean}> = ({vai, x, y = Y, s = 1.2, bieu = 'thuong', quay = 0, nhinY = 0, lung, tu, tayT = 8, tayP = 8, cam, camT, noi, di, ma, run}) => (
  <NguoiPhang x={di ? [[di[0], x], [di[2] ?? di[0] + 90, di[1]]] : x} y={y} s={s} vai={vai} seed={`ai-${vai}`} lung={lung} tu={tu} ma={ma} quay={quay * 0.75} nhin={[[0, quay]]} nhinY={[[0, nhinY]]} bieu={[[0, bieu]]} noi={noi} tayT={tayT} tayP={tayP} cam={cam || camT ? {P: cam, T: camT} : undefined} run={run ? [[0, 999]] : []} />
);
// Người nằm trên giường nhìn từ trên xuống: gối sau đầu, chăn phủ tới ngực
export const NamGiuong: React.FC<{ds: {vai: string; x: number; bieu?: BieuCam; nhin?: number; nhinY?: number; chop?: boolean; nghieng?: number; run?: boolean}[]; toi?: number; uot?: boolean; chan?: string; s?: number; goi?: number[]}> = ({ds, toi = 0, uot, chan = '#7d93ad', s = 2, goi = []}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Svg><rect width={1920} height={1080} fill="#d8c79a" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M ${i * 84} 0 V 1080`} stroke="#bfa974" strokeWidth={9} opacity={0.6} />)}
        {[...ds.map(({x}) => x), ...goi].map((x) => <g key={x}><path d={`M ${x - 250} 210 Q ${x - 280} 420 ${x - 250} 620 Q ${x} 660 ${x + 250} 620 Q ${x + 280} 420 ${x + 250} 210 Q ${x} 170 ${x - 250} 210 Z`} fill="#eef1f4" stroke={V} strokeWidth={8} />{uot ? <ellipse cx={x} cy={450} rx={220} ry={160} fill="#9fb9c4" opacity={0.6} /> : null}</g>)}</Svg>
      {ds.map(({vai, x, bieu = 'thuong', nhin = 0, nhinY = 0, nghieng = 0, run}) => <div key={x} style={{position: 'absolute', inset: 0, transform: `rotate(${nghieng}deg)`, transformOrigin: `${x}px 430px`}}><NguoiPhang x={x} y={430 - tinhHinh(DOAN[vai], 'dung').face * s} s={s} vai={vai} seed={`nam${x}`} nhin={[[0, nhin]]} quay={nhin * 0.5} nhinY={[[0, nhinY]]} bieu={[[0, bieu]]} tayT={4} tayP={4} run={run ? [[0, 999]] : []} /></div>)}
      <Svg><path d={`M -60 ${770 + Math.sin(f / 30) * 6} Q 480 ${724 + Math.sin(f / 30) * 8} 960 ${770 + Math.sin(f / 30) * 6} T 1980 ${760} V 1140 H -60 Z`} fill={chan} stroke={V} strokeWidth={9} /><path d="M 300 830 Q 360 940 320 1080 M 820 840 Q 780 950 840 1080 M 1380 830 Q 1440 950 1390 1080 M 1700 830 Q 1660 950 1720 1080" stroke="#000" strokeWidth={7} opacity={0.16} fill="none" />
        {toi ? <rect width={1920} height={1080} fill="#131a2e" opacity={toi} /> : null}</Svg>
    </div>
  );
};
