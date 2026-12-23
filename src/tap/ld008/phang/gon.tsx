// Lối viết gọn của ld008 (chương 2–8): D đứng nói, M cận mặt, C cận vật tự vẽ, H hồi ức nâu, E đổi dàn trong một nhịp. Dàn cảnh dùng chung của các chương sau ở cuối file.
import React from 'react';
import {SANG, type AnhSang} from '../../../hoat-hinh/phang/anh-sang';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {NguoiPhang, type BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {CanhNhip, type ChiTiet, type DanCanh, type Nguoi, type Nhip, type NhipChung, type Tam, type Them, type VatLon} from '../../../hoat-hinh/phang/nhip';
import './vai-ld008';
import {ChanBa, MamNho} from './do-ld008';
import {DEN_HIEN, HIEN, NEM} from './nen-ld008';

export const Y = 1010;
type Ng = Record<string, ChiTiet>;
type O = Partial<Omit<NhipChung, 'neo' | 'ten' | 'nguoi'>> & {an?: string[]; nen?: string; gio?: DanCanh['gio']; tam?: Tam; tam1?: Tam; doiMat?: boolean; giuNguoi?: boolean; phong?: [number, number]; giu?: boolean; dich?: [number, number]; toi?: number; locNen?: string};
export const D = (neo: string, ten: string, tam: Tam, phong: [number, number], nguoi: Ng = {}, o: O = {}): Nhip => dungNoi({neo, ten, phong, nguoi, ...o, tam} as Parameters<typeof dungNoi>[0]);
export const M = (neo: string, ten: string, ai: string, ct: ChiTiet = {}, o: O = {}): Nhip => canMat({neo, ten, ai, phong: [1.85, 1.97], nguoi: {[ai]: ct}, ...o} as Parameters<typeof canMat>[0]);
export const C = (neo: string, ten: string, node: React.ReactNode, o: O = {}): Nhip => canVat({neo, ten, locNen: 'brightness(0.5)', phong: [1.0, 1.07], vat: [{loai: 'node', node}], ...o} as Parameters<typeof canVat>[0]);
export const H = (neo: string, ten: string, nenKy: string, canh: React.ReactNode, o: O = {}): Nhip => hoiUc({kieu: 'khung', neo, ten, nenKy, canh, tam: [960, 640], phong: [1.08, 1.16], ...o} as Parameters<typeof hoiUc>[0]);
// Một nhịp dùng dàn cảnh khác với cảnh chứa nó; nhịp này không được có `doi`
export const E = (d: DanCanh, n: Nhip): Nhip => { const K = n.C; return {...n, anhSang: n.anhSang ?? d.anhSang ?? null, nguoi: undefined, C: (p) => <K {...p} dan={d} nhip={n} />}; };
// Hồi ức nâu của mẹ, xanh của ông Chắt: nền nhuộm màu, phủ một lớp màu mỏng lên cả người
const phu = (mau: string): Them => ({loai: 'C', lop: 'man', C: () => <div style={{position: 'absolute', inset: 0, background: mau, mixBlendMode: 'multiply'}} />});
const NAU = phu('rgba(214,160,92,0.55)');
export const N = (d: DanCanh, n: Nhip): Nhip => E({...d, loc: 'sepia(0.8) saturate(0.9) brightness(0.95)'}, {...n, them: [...(n.them ?? []), NAU]});
export const chu = (c: string, tu: number, den: number, x = 960, y = 180, co = 72, xoay = -3, mau?: string): Them => ({loai: 'chu', chu: c, tu, den, x, y, co, xoay, ...(mau ? {mau} : {})});
export const canh = (d: DanCanh, n: Nhip[], mo?: [boolean, boolean]): React.FC => { const K: React.FC = () => <CanhNhip dan={d} nhip={n} mo={mo} />; return K; };
export const may = (K: React.FC): Them => ({loai: 'C', lop: 'may', C: () => <K />});
export const man = (K: React.FC): Them => ({loai: 'C', lop: 'man', C: () => <K />});
export const ng = (vai: string, x: number, o: Partial<Nguoi> = {}): Nguoi => ({vai: `ld008-${vai}`, x, ...o});

// Một người vẽ rời (hồi ức, cận tự vẽ)
export const Ai: React.FC<{vai: string; x: number; y?: number; s?: number; bieu?: BieuCam; quay?: number; nhinY?: number; lung?: boolean; tu?: Nguoi['tu']; tayT?: number; tayP?: number; cam?: React.ReactNode; camT?: React.ReactNode; noi?: [number, number][]; di?: [number, number, number?]; ma?: number; run?: boolean; as?: AnhSang | null}> = ({vai, x, y = Y, s = 1.2, bieu = 'thuong', quay = 0, nhinY = 0, lung, tu, tayT = 8, tayP = 8, cam, camT, noi, di, ma, run, as}) => (
  <NguoiPhang x={di ? [[di[0], x], [di[2] ?? di[0] + 90, di[1]]] : x} y={y} s={s} vai={vai} seed={`ai-${vai}-${x}`} lung={lung} tu={tu} ma={ma} quay={quay * 0.75} nhin={[[0, quay]]} nhinY={[[0, nhinY]]} bieu={[[0, bieu]]} noi={noi} tayT={tayT} tayP={tayP} cam={cam || camT ? {P: cam, T: camT} : undefined} run={run ? [[0, 999]] : []} {...(as === undefined ? {} : {anhSang: as})} />
);

// ---------------------------------------------------------------- dàn dùng chung
type Dan = Partial<DanCanh> & {nguoi: Record<string, Nguoi>};
export const S_HIEN = {...SANG.denBan, nguon: DEN_HIEN};
export const S_BUONG = {...SANG.denBan, nguon: [1500, 216] as [number, number]};
const TroiDem: React.FC = () => <rect x={-152} y={-534} width={304} height={534} fill="#0b0f1c" />;
// Cửa gian giữa đóng, cài then (thay cho ô trời đêm): vat: {troiDem: CUA_THEN}
const CuaThen: React.FC = () => <g stroke="#1b1414" strokeWidth={4}><rect x={-152} y={-534} width={152} height={534} fill="#4c3220" /><rect x={0} y={-534} width={152} height={534} fill="#4c3220" /><path d="M -124 -500 H -26 V -300 H -124 Z M 26 -500 H 124 V -300 H 26 Z M -124 -210 H -26 V -30 H -124 Z M 26 -210 H 124 V -30 H 26 Z" fill="#432b1b" /><rect x={-120} y={-272} width={240} height={30} rx={6} fill="#7a5434" /><rect x={-70} y={-284} width={22} height={54} fill="#33241a" /><rect x={48} y={-284} width={22} height={54} fill="#33241a" /></g>;
export const CUA_THEN: VatLon = {C: CuaThen, x: 960, y: 795, tuong: true};
// hiên nhìn từ sân (người trên hiên y HIEN, s 1)
export const HIEN_D = (gio: DanCanh['gio'], {nguoi, ...o}: Dan): DanCanh => ({nen: 'ld008-hien', gio, y: HIEN, s: 1, ...(gio === 'dem' ? {anhSang: S_HIEN} : {}), nguoi, ...o});
export const NHA_NGAY = ({nguoi, ...o}: Dan): DanCanh => ({nen: 'nha-que', gio: 'ngay', y: Y, s: 1.2, nguoi, ...o});
export const NHA_DEM = ({nguoi, vat, ...o}: Dan): DanCanh => ({nen: 'nha-que', gio: 'dem', y: Y, s: 1.2, anhSang: SANG.denVang, loc: 'sepia(0.55) saturate(1.7) brightness(2.1)', nguoi, vat: {troiDem: {C: TroiDem, x: 960, y: 795, tuong: true}, ...vat}, ...o});
export const SAN = (gio: DanCanh['gio'], {nguoi, ...o}: Dan): DanCanh => ({nen: 'san-nha-que', gio, y: Y, s: 1.2, nguoi, ...o});
export const BEP_D = (gio: DanCanh['gio'], {nguoi, ...o}: Dan): DanCanh => ({nen: 'bep', gio, y: Y, s: 1.2, nguoi, ...o});
export const BUONG_D = (gio: 'ngay' | 'chieu' | 'dem', {nguoi, vat, ...o}: Dan): DanCanh => ({
  nen: 'ld008-buong', gio, y: Y, s: 1.2, anhSang: gio === 'ngay' ? undefined : S_BUONG,
  nguoi: {ba: ng('ba', 1010, {y: NEM + 6, tu: 'bet', h: 0, bieu: 'liet'}), ...nguoi}, vat: {chan: {C: ChanBa, x: 1030, y: NEM + 34, truoc: true}, ...vat}, ...o,
});
export const CHAN_DE = ({nguoi, ...o}: Dan): DanCanh => ({nen: 'ld008-chan-de', gio: 'ngay', y: Y, s: 1.1, nguoi, ...o});
export const S_BEN: AnhSang = {...SANG.denBan, nguon: [700, 420]};
export const BEN_D = ({nguoi, ...o}: Dan): DanCanh => ({nen: 'ld008-ben', gio: 'dem', thoiTiet: 'mua', y: Y, s: 1.05, anhSang: S_BEN, nguoi, ...o});
// đò đêm: hồi ức xanh đen
export const DO_D = ({nguoi, ...o}: Dan): DanCanh => ({nen: 'tren-do', gio: 'dem', y: Y, s: 1.15, loc: 'hue-rotate(-8deg) saturate(1.3) brightness(1.25)', anhSang: {...SANG.denBan, nguon: [960, 330]}, nguoi, ...o});
export const MAM_HIEN = (x = 1000): Record<string, VatLon> => ({mam: {C: () => <MamNho />, x, y: HIEN + 14, truoc: true}});
