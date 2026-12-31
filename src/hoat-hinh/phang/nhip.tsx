// Bộ chạy nhịp (2026-12-08): một cảnh là một mảng nhịp, mỗi nhịp neo vào một câu kể và kéo tới nhịp sau.
// Mọi thời điểm trong nhịp ghi bằng neo câu (Tg), không ghi số khung, để đổi sang giọng thật chỉ cần căn lại câu bằng Whisper.
//
// Ba phần:
//  1. Kiểu dữ liệu: DanCanh (nền, người, đồ lớn đặt cố định), ChiTiet (phần thay đổi của từng người trong nhịp), Nhip.
//  2. CanhNhip: tìm mốc từng nhịp, render mỗi nhịp trong Sequence kèm một CanhCtx riêng (Canh, n(), e() bên trong chạy đúng).
//  3. Trạng thái giữa các nhịp: người đi tới đâu, cầm gì, mặt hướng đâu thì nhịp sau thấy đúng như vậy (apDoi, ketNhip, ketThuc).
//  Camera: canTam tính tâm phóng để tâm điểm hiện đúng chỗ mong muốn.
import React, {createContext, useContext} from 'react';
import {CuMayCtx} from '../cu-may';
import {KhauCtx} from './mieng-noi';
import {Sequence} from 'remotion';
import {FPS} from '../../types';
import {CanhCtx, timCau, type Cau} from '../cau';
import {type Gio, type MocMay} from '../Canh';
import {theoMoc, type Moc} from '../dong';
import {tinhHinh, type TuThe} from './ao';
import {AnhSangCanh, type AnhSang} from './anh-sang';
import type {BieuCam} from './NguoiPhang';
import type {TenDaoCu} from './dao-cu';
import {DOAN} from './vai';

// ---------------------------------------------------------------- thời điểm
// string: lúc câu bắt đầu · [neo, giây]: lệch giây · {e, lech}: lúc câu kết thúc · number: giây kể từ đầu nhịp
export type Tg = number | string | [string, number] | {e: string; lech?: number};

// ---------------------------------------------------------------- dàn cảnh
export type Do = TenDaoCu | React.ReactElement;
export type Cam = {T?: Do | null; P?: Do | null; xoayTheoTay?: boolean}; // T, P: theo màn hình; null bỏ đồ đang cầm

export type Nguoi = {
  vai: string; x: number; y?: number; s?: number; lat?: boolean; tu?: TuThe;
  h?: number; // hướng nhìn trên màn hình -1 (trái) .. 1 (phải); khuôn tự đổi sang nhìn người kia khi có hai người
  an?: boolean; // chưa vào khung hoặc đã rời
  lung?: boolean; // quay lưng về phía người xem (không thấy mặt); tay trái thật nằm bên trái màn hình
  phu?: boolean; // người đứng nền (quản gia): không tính khi người khác tự nhìn sang nhau
  ma?: number; tron?: number; vet?: number; cam?: Cam; bieu?: BieuCam; seed?: string; vienSang?: string; mauTay?: string;
  anhSang?: AnhSang | null; // ánh sáng riêng của người này; null thì không ăn theo cảnh
};
export type VatLon = {
  src?: string; C?: React.FC; // ảnh trong public/ (cũ) hoặc vẽ bằng code (gốc ở giữa đáy)
  do?: string; // đồ lớn trong kho code (canh/khoi/do-lon.tsx, DO_LON_TAT_CA), gốc giữa đáy; `cao` đổi cỡ theo chiều cao, mặc định cỡ thật
  dc?: string; s?: number; // đạo cụ cầm tay trong kho code (DAO_CU), gốc ở điểm cầm; s: tỉ lệ
  x: number; y?: number; cao?: number; lat?: boolean; xoay?: number; loc?: string; bong?: number; an?: boolean;
  truoc?: boolean; // vẽ đè lên người (cột, bàn chắn phía trước)
  tuong?: boolean; // gắn trên tường: vẽ cùng lớp nền, không trượt khỏi tường khi máy phóng
};
export type DanCanh = {
  nen: string; gio?: Gio; thoiTiet?: import('./canh/mau').ThoiTiet; loc?: string; // nen: mã bối cảnh code hoặc ảnh cũ; // loc: bộ lọc nền (LOC) để nền vẽ kỹ lùi xuống sau nhân vật phẳng
  y?: number; s?: number; // mặt đất và cỡ người mặc định
  sau?: React.ReactNode; vienSang?: string;
  mayTinh?: boolean; // máy quay đứng yên suốt nhịp, mọi lớp cùng tỉ lệ (edit-yeu-cau.md, Chuyển động); nhịp `dayMay` thì vẫn đẩy
  anhSang?: AnhSang; // nguồn sáng của cảnh, mọi người ăn theo (SANG trong anh-sang.tsx)
  nguoi: Record<string, Nguoi>;
  vat?: Record<string, VatLon>;
};

// ---------------------------------------------------------------- chi tiết một người trong một nhịp
export type Di = {x: number; tu?: Tg; den?: Tg; chay?: boolean; vao?: boolean; ra?: boolean}; // vao: hiện lúc bắt đầu đi; ra: ẩn khi tới nơi
export type Noi = string | [string, number?, number?]; // neo; lệch đầu (giây); lệch cuối so với hết câu (giây, âm là dừng sớm)
export type Toi = [number, number] | {giua: [string, string]; dy?: number}; // điểm bàn tay chĩa tới (px màn hình) hoặc điểm giữa hai người
export type Khoang = boolean | [Tg, Tg][];
export type ChiTiet = {
  bieu?: BieuCam | [Tg, BieuCam][];
  noi?: Noi[]; giat?: Tg[]; run?: Khoang; moHoi?: Khoang; ngui?: Khoang;
  nhin?: string | number; // khóa người cần nhìn, hoặc hướng -1..1
  nhinY?: number | [Tg, number][];
  cui?: number | [Tg, number][]; // cúi chào 0..1
  tayT?: number | [Tg, number][]; tayP?: number | [Tg, number][]; // theo màn hình; độ giơ tay (0 buông, 90 ngang)
  anTay?: {T?: boolean | Tg; P?: boolean | Tg}; // ẩn tay gốc (từ đầu nhịp, hoặc từ một mốc) khi có cánh tay khác vẽ đè: khách cầm đũa, bưng bát
  tayMat?: {T?: [Tg, number][]; P?: [Tg, number][]}; // tay gập khuỷu đưa lên má 0..1 (lau mặt, vã nước); 0 là tay thường theo tayT/tayP
  toi?: {T?: Toi; P?: Toi}; // tay chĩa tới điểm (tính bằng gocToi); thắng tayT/tayP
  cam?: Cam; di?: Di; hien?: [Tg, Tg];
  liec?: [Tg, number][]; // mắt liếc trái phải theo thời gian (-1..1), thay cho hướng nhìn của mắt, không đổi hướng mặt
  vet?: number | [Tg, number][]; // vết trắng thái dương 0..1 theo thời gian
  tron?: number | [Tg, number][]; // mặt trơn 0..1 theo thời gian (thắng `tron` của người trong dàn cảnh)
  tan?: [Tg, Tg, number?]; // tan chảy thành vũng bùn đen trong khoảng này rồi mất hẳn (nhịp sau nhớ doi an: true); số thứ ba: nâng vũng bùn lên mấy px (nền đò, mạn đò che chân)
  // chỉ cho đồ lớn (vật) trong dàn cảnh:
  xoay?: number | [Tg, number][]; // góc nghiêng (độ) theo thời gian
  rung?: [Tg, number?, number?][]; // rung lắc tắt dần: [thời điểm, độ dài (khung), biên (độ)]
  sang?: number | [Tg, number][]; // nhân độ sáng của đồ (0..1)
  mo?: number | [Tg, number][]; // độ đậm (opacity)
};

// ---------------------------------------------------------------- hiệu ứng gắn lên mọi khuôn
export type ThemCtx = {at: (t: Tg) => number; atCanh: (t: Tg) => number; dur: number; fps: number};
export type Them =
  | {loai: 'chu'; chu: string; tu: Tg; den?: Tg; x: number; y: number; co?: number; mau?: string; xoay?: number}
  | {loai: 'den'; x: number; y: number; r: number; mau: string; muc?: number; seed?: string}
  | {loai: 'tro'; so?: number; mau?: string; seed?: string; vung?: [number, number, number, number]}
  | {loai: 'mui'; tu: Tg; den?: Tg; x0: number; y0: number; x1: number; y1: number; mau: string; day?: number; so?: number; bien?: number; mo?: number; giua?: number}
  | {loai: 'mach'; tu?: Tg; den?: Tg; nhip?: number} // viền đỏ đập theo mạch
  | {loai: 'C'; C: React.FC<ThemCtx>; lop?: 'may' | 'man'};

export type KieuChuyen = 'den' | 'loe';
export type NhipChung = {
  neo: string; lech?: number; ten?: string;
  doi?: Record<string, Partial<Nguoi> & Partial<VatLon>>; // đổi trạng thái ngay từ đầu nhịp, kéo dài sang nhịp sau
  nguoi?: Record<string, ChiTiet>;
  them?: Them[];
  anhSang?: AnhSang | null; // thay ánh sáng của cảnh cho riêng nhịp này; null là tắt
  cang?: boolean; // cảnh căng: máy đẩy nhanh hơn (tới 1.15)
  rung?: Tg[];
  // cú máy trên khung tĩnh (cu-may.tsx). di: [lúc, độ phóng, tâm x, tâm y] trên khung đang thấy; lac: [từ, đến, biên px, đều?]; nhac: nhún theo phách
  cuMay?: {di?: [Tg, number, number, number][]; lac?: [Tg, Tg, number, boolean?][]; nhac?: number};
  dayMay?: boolean; // chỉ có nghĩa khi dàn cảnh khai mayTinh: cho máy đẩy ở riêng nhịp này
  chuyen?: {vao?: KieuChuyen; ra?: KieuChuyen; dai?: number}; // chỉ dùng ở đầu cuối cảnh
};
export type NhipProps = {dan: DanCanh; nhip: Nhip; mo: [boolean, boolean]};
export type Nhip = NhipChung & {C: React.FC<NhipProps>};

// ---------------------------------------------------------------- ngữ cảnh nhịp
const NhipCtx = createContext<{i0Canh: number} | null>(null);

export const useNhip = () => {
  const c = useContext(CanhCtx), k = useContext(NhipCtx);
  if (!c || !k) throw new Error('useNhip() chỉ dùng trong CanhNhip');
  const so = (neo: string, lech: number, ket: boolean, tuCanh: boolean) => {
    const i = timCau(c.cau, neo, tuCanh ? k.i0Canh : c.i0);
    return Math.round((c.cau[i][ket ? 'end' : 'start'] + lech) * c.fps) - c.tu;
  };
  const tinh = (t: Tg, tuCanh: boolean): number => {
    if (typeof t === 'number') return Math.round(t * c.fps);
    if (typeof t === 'string') return so(t, 0, false, tuCanh);
    if (Array.isArray(t)) return so(t[0], t[1], false, tuCanh);
    return so(t.e, t.lech ?? 0, true, tuCanh);
  };
  const at = (t: Tg) => tinh(t, false);
  const atCanh = (t: Tg) => tinh(t, true); // tìm từ câu mở cảnh: dùng cho chữ đã hiện từ nhịp trước (dòng trên tờ đơn)
  const noi = (n: Noi): [number, number] => {
    const [neo, a = 0, b = 0] = typeof n === 'string' ? [n] : n;
    return [so(neo, a, false, false), so(neo, b, true, false)];
  };
  const khoang = (k: Khoang | undefined): [number, number][] =>
    !k ? [] : k === true ? [[0, c.dur]] : k.map(([a, b]) => [at(a), at(b)]);
  const moc = (v: number | [Tg, number][] | undefined, mac: number): number | Moc => {
    if (v === undefined) return mac;
    if (typeof v === 'number') return v;
    const m = v.map(([t, g]) => [at(t), g] as [number, number]).sort((a, b) => a[0] - b[0]);
    return m.length === 1 ? m[0][1] : m;
  };
  return {at, atCanh, noi, khoang, moc, dur: c.dur, fps: c.fps};
};

// ---------------------------------------------------------------- vị trí, camera
export const mapTay = (lat: boolean | undefined, ben: 'T' | 'P'): 'T' | 'P' => (lat ? (ben === 'T' ? 'P' : 'T') : ben);

// x của một người hoặc đồ tại khung f (có tính đoạn đi)
export const xTai = (x0: number, di: Di | undefined, f: number, at: (t: Tg) => number, dur: number) => {
  if (!di) return x0;
  const f0 = di.tu === undefined ? 0 : at(di.tu), f1 = Math.max(f0 + 1, di.den === undefined ? dur : at(di.den));
  return theoMoc(f, [[0, x0], [f0, x0], [f1, di.x]]);
};

export const gocDau = (vai: string, tu: TuThe | undefined, s: number): number => {
  const V = DOAN[vai];
  if (!V) throw new Error(`Không có vai "${vai}" trong DOAN`);
  return -tinhHinh(V, tu ?? 'dung').face * s; // khoảng cách từ chân tới tâm mặt (px)
};

export type Tam = string | string[] | [number, number] | {mat: string};
export const TAM_MAN: [number, number] = [960, 530]; // chỗ tâm điểm nên rơi trên màn hình khi cận

// [độ phóng, tâm x, tâm y] của lớp nhân vật sao cho điểm f hiện gần đúng chỗ muốn: a = mức kéo về giữa (0 giữ nguyên, 1 hẳn giữa)
export const canTam = (s: number, f: [number, number], c: [number, number] = TAM_MAN): [number, number, number] => {
  const se = Math.max(s, 1.03);
  const a = Math.min(1, (se - 1) / 0.3);
  const k = a / (1 - se);
  const bien = se < 1.3 ? [[120, 1800], [380, 1080]] : [[0, 1920], [0, 1080]];
  const lim = (v: number, [lo, hi]: number[]) => Math.max(lo, Math.min(hi, v));
  return [s, lim(f[0] + k * (c[0] - f[0]), bien[0]), lim(f[1] + k * (c[1] - f[1]), bien[1])];
};

export const mayTrong = (dur: number, s: [number, number], f0: [number, number], f1: [number, number] = f0, c: [number, number] = TAM_MAN): MocMay[] => {
  const a = canTam(s[0], f0, c), b = canTam(s[1], f1, c);
  return [[0, ...a] as MocMay, [dur, ...b] as MocMay];
};

// Máy tĩnh: chỉ giữ khung hình đầu nhịp
export const laMayTinh = (dan: DanCanh, nhip: NhipChung) => !!dan.mayTinh && !nhip.dayMay;
export const mayCua = (dan: DanCanh, nhip: NhipChung, may: MocMay[]): MocMay[] => (laMayTinh(dan, nhip) ? [may[0]] : may);

// ---------------------------------------------------------------- trạng thái giữa các nhịp
const baoCam = (a?: Cam, b?: Cam): Cam | undefined => (b ? {...a, ...b} : a);
const laNguoi = (dan: DanCanh, k: string) => k in dan.nguoi;
const bieuCuoi = (b: ChiTiet['bieu']): BieuCam | undefined => (b === undefined ? undefined : typeof b === 'string' ? b : b[b.length - 1]?.[1]);

// Đổi trạng thái ở đầu nhịp
export const apDoi = (dan: DanCanh, nhip: NhipChung): DanCanh => {
  if (!nhip.doi) return dan;
  const nguoi = {...dan.nguoi}, vat = {...(dan.vat ?? {})};
  for (const [k, d] of Object.entries(nhip.doi)) {
    if (k in nguoi) nguoi[k] = {...nguoi[k], ...(d as Partial<Nguoi>), cam: baoCam(nguoi[k].cam, (d as Partial<Nguoi>).cam)};
    else if (k in vat) vat[k] = {...vat[k], ...(d as Partial<VatLon>)};
    else throw new Error(`Nhịp "${nhip.neo}": doi nói tới "${k}" nhưng dàn cảnh không có người hay đồ nào tên đó`);
  }
  return {...dan, nguoi, vat};
};

// Trạng thái cuối nhịp: đã đi tới đâu, quay mặt hướng nào, đang cầm gì, nét mặt cuối
export const ketNhip = (dan: DanCanh, nhip: NhipChung): DanCanh => {
  if (!nhip.nguoi) return dan;
  const nguoi = {...dan.nguoi}, vat = {...(dan.vat ?? {})};
  for (const [k, c] of Object.entries(nhip.nguoi)) {
    if (!laNguoi(dan, k) && !(k in vat)) throw new Error(`Nhịp "${nhip.neo}": nguoi nói tới "${k}" nhưng dàn cảnh không có`);
    if (laNguoi(dan, k)) {
      const p = {...nguoi[k]};
      if (c.di) {
        if (c.di.x !== p.x) p.h = c.di.x > p.x ? 1 : -1;
        p.x = c.di.x;
        if (c.di.ra) p.an = true; else if (c.di.vao) p.an = false;
      }
      p.cam = baoCam(p.cam, c.cam);
      const b = bieuCuoi(c.bieu);
      if (b) p.bieu = b;
      if (typeof c.nhin === 'number') p.h = c.nhin;
      nguoi[k] = p;
    } else if (c.di) {
      const p = {...vat[k], x: c.di.x};
      if (c.di.ra) p.an = true; else if (c.di.vao) p.an = false;
      vat[k] = p;
    }
  }
  return {...dan, nguoi, vat};
};

// Trạng thái cuối của một dãy nhịp (để cảnh sau cùng chỗ đi tiếp)
export const ketThuc = (dan: DanCanh, nhip: Nhip[]): DanCanh => nhip.reduce((d, n) => ketNhip(apDoi(d, n), n), dan);

// Ánh sáng của một nhịp: khai ở nhịp thì dùng; đổi nền, đổi giờ hoặc cả khung hồi ức thì không còn theo nguồn sáng của cảnh
const sangNhip = (dan: DanCanh, n: Nhip): AnhSang | null => {
  if (n.anhSang !== undefined) return n.anhSang;
  const p = n as {nen?: string; nenKy?: string; gio?: Gio; kieu?: string};
  const khac = (p.nen && p.nen !== dan.nen) || (p.gio && p.gio !== (dan.gio ?? 'dem')) || p.kieu === 'khung';
  return khac ? null : dan.anhSang ?? null;
};

// ---------------------------------------------------------------- bộ chạy
const loiNeo = (n: Nhip, tu: number, e: unknown) => {
  throw new Error(`Nhịp "${n.ten ?? n.neo}" (neo "${n.neo}"): ${e instanceof Error ? e.message : String(e)}`);
};

// Cú máy nhẹ tự động cho nhịp dài mà không ai di chuyển (2026-12-29, người dùng chê nhiều khung tĩnh): luân phiên phóng chậm, kéo lùi, lướt ngang.
// Chỉ chạy khi máy tĩnh và nhịp không khai cuMay; muốn nhịp ấy đứng yên hẳn thì khai `cuMay: {}`.
const NHE_TU = 2.7; // giây: nhịp ngắn hơn thì để tĩnh
export const cuMayNhe = (dan: DanCanh, n: NhipChung, k: number, dur: number, fps: number): NonNullable<NhipChung['cuMay']> | undefined => {
  if (n.cuMay || !laMayTinh(dan, n) || dur < NHE_TU * fps || Object.values(n.nguoi ?? {}).some((c) => c.di)) return undefined;
  const a = 0.2, b = dur / fps - 0.3;
  return {di: [[[a, 1, 960, 540], [b, 1.09, 960, 520]], [[a, 1.09, 960, 520], [b, 1, 960, 540]], [[a, 1.09, 905, 530], [b, 1.09, 1015, 530]]][k % 3] as [number, number, number, number][]};
};

// Cú máy và khẩu hình của một nhịp
const Goc: React.FC<{dan: DanCanh; k: number; nhip: Nhip; tu: number; children: React.ReactNode}> = ({dan, k, nhip, tu, children}) => {
  const {at, dur, fps} = useNhip(), khau = useContext(KhauCtx), m = nhip.cuMay ?? cuMayNhe(dan, nhip, k, dur, fps);
  const cu = m ? {di: m.di?.map(([t, s, x, y]) => [at(t), s, x, y] as [number, number, number, number]), lac: m.lac?.map(([a, b, bien, deu]) => ({tu: at(a), den: at(b), bien, deu})), nhac: m.nhac} : null;
  return <KhauCtx.Provider value={khau && {...khau, goc: tu}}><CuMayCtx.Provider value={cu}>{children}</CuMayCtx.Provider></KhauCtx.Provider>;
};

export const CanhNhip: React.FC<{dan: DanCanh; nhip: Nhip[]; mo?: [boolean, boolean]}> = ({dan, nhip, mo = [false, false]}) => {
  const c = useContext(CanhCtx);
  if (!c) throw new Error('CanhNhip chỉ dùng trong một cảnh (CanhCtx)');
  // mốc từng nhịp: tìm tuần tự từ câu mở cảnh
  let tu = c.i0;
  const i0 = nhip.map((n) => {
    try { tu = timCau(c.cau, n.neo, tu); } catch (e) { loiNeo(n, tu, e); }
    return tu;
  });
  const khung = nhip.map((n, k) => (k === 0 ? 0 : Math.max(1, Math.round((c.cau[i0[k]].start + (n.lech ?? 0)) * c.fps) - c.tu)));
  const het = (k: number) => (k + 1 < nhip.length ? khung[k + 1] : c.dur);
  const dans = nhip.reduce<DanCanh[]>((ds, n, k) => { ds.push(ketNhip(apDoi(k ? ds[k - 1] : dan, n), n)); return ds; }, []);
  return (
    <NhipCtx.Provider value={{i0Canh: c.i0}}>
      {nhip.map((n, k) => {
        const d0 = apDoi(k ? dans[k - 1] : dan, n);
        const dur = het(k) - khung[k];
        if (dur <= 0) throw new Error(`Nhịp "${n.ten ?? n.neo}" dài ${dur} khung: kiểm tra thứ tự neo và lech`);
        return (
          <Sequence key={`${k}-${n.neo}`} from={khung[k]} durationInFrames={dur} name={n.ten ?? n.neo}>
            <CanhCtx.Provider value={{cau: c.cau as Cau[], i0: i0[k], tu: c.tu + khung[k], dur, fps: c.fps ?? FPS}}>
              <AnhSangCanh.Provider value={sangNhip(d0, n)}>
                <Goc dan={d0} k={k} nhip={n} tu={c.tu + khung[k]}>
                  <n.C dan={d0} nhip={n} mo={[k === 0 ? mo[0] : false, k === nhip.length - 1 ? mo[1] : false]} />
                </Goc>
              </AnhSangCanh.Provider>
            </CanhCtx.Provider>
          </Sequence>
        );
      })}
    </NhipCtx.Provider>
  );
};
