// Hằng và dàn dùng chung từ chương 2 của ld003. Chương 1 giữ bản riêng.
import React from 'react';
import {DoCodeC} from '../../../hoat-hinh/phang/do-code';
import {CauThangGo} from '../../../hoat-hinh/phang/canh/khoi/noi-that-2';
import type {ChiTiet, DanCanh, Nguoi, Nhip, Them, VatLon} from '../../../hoat-hinh/phang/nhip';
import './vai-ld003';
import {GheTua, LichTreo, Svg, ToLich} from './do-ld003';
import {LICH_X, LICH_Y, TU_X} from './nen-ld003';
import {GHE_A, GHE_B} from './nen-quan';
import {CAO_GHE, DauBep, DayGhe, QuaySau, QuayTruoc, VongDo} from './do-quan';

export const Y = 1010, GHE = Y - 96;
export const chu = (c: string, tu: number, den: number, x = 960, y = 200, co = 72, xoay = -3): Them => ({loai: 'chu', chu: c, tu, den, x, y, co, xoay});
export const lop = (C: React.FC): Them => ({loai: 'C', lop: 'may', C});
export const Thang: React.FC = () => <CauThangGo w={560} h={560} n={8} />;
export const THANG: VatLon = {C: Thang, x: 1640, y: Y - 60};
export const THANG2: VatLon = {...THANG, x: 1680};
export const MAY: VatLon = {do: 'mayKhauDap', x: 700, y: Y + 36, cao: 285, truoc: true};
export const GHE_MAY: VatLon = {C: () => <GheTua lung={false} />, x: 700, y: Y};
export const TU: VatLon = {do: 'tuQuanAoGo', x: TU_X, y: Y - 70, cao: 600};
export const lichTreo = (thang: string, soNgay: number, gach: number, vong = false): VatLon => ({
  C: () => (vong ? <g transform="scale(0.3)"><ToLich gach={gach} thang={thang} soNgay={soNgay} /><VongDo /></g> : <LichTreo thang={thang} soNgay={soNgay} gach={gach} />), x: LICH_X, y: LICH_Y, tuong: true,
});
export const CUOI = {nen: 'ld003-cuoi-nha', gio: 'ngay' as const};
export const XeDap = DoCodeC('xeDapCu', 640);

// Một nhịp dùng dàn cảnh khác với cảnh chứa nó (cắt sang chỗ khác rồi quay lại). Nhịp này không được có `doi`.
export const doiDan = (n: Nhip, d: DanCanh): Nhip => { const C = n.C; return {...n, nguoi: undefined, C: (p) => <C {...p} dan={d} nhip={n} />}; };

// ---------------------------------------------------------------- quán phở
export const THU_LUNG: Nguoi = {vai: 'ld003-thu', x: 1620, y: 1340, s: 1.9, lung: true, phu: true};
export const THU_CUA: Nguoi = {vai: 'ld003-thu', x: 1720, y: 806, s: 0.92, h: -1, phu: true};
// Nhìn từ ngưỡng cửa. khach: vai ngồi ghế 1, 2, 3...
export const quanA = (o: {khach?: string[]; thu?: boolean; bep?: React.ReactNode | null; trao?: boolean; batDay?: number; nen?: string; vat?: Record<string, VatLon>; q?: {can?: number; con?: boolean; day5?: boolean; up?: boolean}; nguoi?: Record<string, Nguoi>; gheTruoc?: boolean} = {}): DanCanh => ({
  nen: o.nen ?? 'ld003-quan-pho', gio: 'ngay', y: Y, s: 1.1, sau: o.bep === undefined ? <DauBep /> : o.bep,
  nguoi: {
    ...Object.fromEntries((o.khach ?? []).map((v, i) => [`k${i + 1}`, {vai: v, x: GHE_A[i], y: Y - CAO_GHE, tu: 'ghe', lung: true} as Nguoi])),
    ...(o.thu ? {thu: THU_LUNG} : {}), ...o.nguoi,
  },
  vat: {quay: {C: () => <QuayTruoc trao={o.trao} batDay={o.batDay} {...o.q} />, x: 0, y: 0}, ghe: {C: () => <DayGhe />, x: 0, y: 0, truoc: !!o.khach || !!o.gheTruoc}, ...o.vat},
});
// Nhìn từ sau quầy ra cửa kho
export const quanB = (o: {khach?: string[]; thu?: boolean; vat?: Record<string, VatLon>; nguoi?: Record<string, Nguoi>} = {}): DanCanh => ({
  nen: 'ld003-quan-pho-trong', gio: 'ngay', y: Y - 60, s: 1.2,
  nguoi: {
    ...Object.fromEntries((o.khach ?? []).map((v, i) => [`k${i + 1}`, {vai: v, x: GHE_B[i], y: 868, tu: 'ghe', bieu: 'dai', h: 0} as Nguoi])),
    ...(o.thu ? {thu: THU_CUA} : {}), ...o.nguoi,
  },
  vat: {quay: {C: QuaySau, x: 0, y: 0, truoc: true}, ...o.vat},
});
export const DAI: ChiTiet = {bieu: 'dai', nhin: 0, nhinY: 0.15};
// Khách đang cầm đũa (dùng kèm KhachAn): tay phải do KhachAn vẽ nên ẩn tay gốc, không thành ba cánh tay
export const DAI_AN: ChiTiet = {...DAI, anTay: {P: true}};
export {Svg};
