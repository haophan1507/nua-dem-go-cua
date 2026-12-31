// Bộ khuôn nhịp (2026-12-08). Mỗi khuôn là một component nhận (dan, nhip) và một hàm dựng nhịp cùng tên viết thường:
//   dungNoi   một hai người trong khung, người nói mấp máy, người nghe nhìn sang
//   canMat    cận mặt một người, nền mờ hơn, máy đẩy chậm
//   canVat    cận bàn tay, đồ vật, tờ giấy có chữ viết bằng code
//   diQua     người hoặc xe đi vào ra khung, máy bám theo
//   hoiUc     bong bóng hồi ức hoặc cả khung nhuộm nâu cũ
//   chuyenCanh  đen dần hoặc lóe sáng ở đầu cuối cảnh
//   tay       nhịp khó: component tự viết, vẫn dùng Khung để có người, nền, máy quay
// Chữ tiếng động và hiệu ứng khác gắn lên mọi khuôn qua trường `them`.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Canh, type MocMay} from '../Canh';
import {chuTay} from '../GiayViet';
import {clamp, ease, theoMoc, type Moc} from '../dong';
import {Den, Tro, Vat, rungVat} from '../hieu-ung';
import {NguoiPhang, gocToi, type DoCam} from './NguoiPhang';
import {AnhSangCanh} from './anh-sang';
import {BanTayCan, HaiTayNam, type PropsBanTay} from './ban-tay';
import {DAO_CU} from './dao-cu';
import {DoCodeC, DcCodeC} from './do-code';
import {tinhHinh} from './ao';
import {DOAN} from './vai';
import {BongHoiUc, ChuBat, VetMui} from './hieu-ung-phang';
import {VIEN} from './toc';
import {
  gocDau, laMayTinh, mapTay, mayCua, mayTrong, useNhip, xTai,
  type ChiTiet, type DanCanh, type Do, type Nhip, type NhipChung, type NhipProps, type Tam, type Tg, type Them, type Toi, type VatLon,
} from './nhip';

export {GheGo, ChuoiHat, PhongBiNen} from './dao-cu';

const doThanhNode = (d: Do | null | undefined): React.ReactNode => {
  if (!d) return undefined;
  if (typeof d === 'string') { const C = DAO_CU[d]; return <C />; }
  return d;
};

// ---------------------------------------------------------------- lớp hiệu ứng `them`
const Mach: React.FC<{tu: number; den: number; nhip: number}> = ({tu, den, nhip}) => {
  const frame = useCurrentFrame();
  if (frame < tu || frame >= den) return null;
  const ph = ((frame - tu) % nhip) / nhip;
  const xung = Math.exp(-ph * 9) * 0.9 + Math.exp(-Math.abs(ph - 0.28) * 14) * 0.45;
  // nhịp ngắn (câu nửa giây) không đủ 20 khung cho hiện vào và mờ đi: thu hai đoạn lại cho mốc vẫn tăng dần
  const m = Math.min(10, (den - tu - 1) / 2);
  const vao = m > 0 ? interpolate(frame, [tu, tu + m, den - m, den], [0, 1, 1, 0], clamp) : 0;
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 35%, rgba(150,10,10,${0.3 * xung * vao}) 100%)`}} />;
};

const LopThem: React.FC<{them?: Them[]; lop: 'may' | 'man'}> = ({them, lop}) => {
  const {at, atCanh, dur, fps} = useNhip();
  if (!them) return null;
  return (
    <>
      {them.map((t, k) => {
        if (t.loai === 'chu') {
          if (lop !== 'man') return null;
          const a = at(t.tu);
          return <ChuBat key={k} chu={t.chu} tu={a} den={t.den === undefined ? a + 45 : at(t.den)} x={t.x} y={t.y} co={t.co} mau={t.mau} xoay={t.xoay} />;
        }
        if (t.loai === 'mach') {
          if (lop !== 'man') return null;
          return <Mach key={k} tu={t.tu === undefined ? 0 : at(t.tu)} den={t.den === undefined ? dur : at(t.den)} nhip={t.nhip ?? 26} />;
        }
        if (t.loai === 'C') {
          if ((t.lop ?? 'man') !== lop) return null;
          return <t.C key={k} at={at} atCanh={atCanh} dur={dur} fps={fps} />;
        }
        if (lop !== 'may') return null;
        if (t.loai === 'den') return <Den key={k} x={t.x} y={t.y} r={t.r} mau={t.mau} muc={t.muc} seed={t.seed ?? `them-${k}`} />;
        if (t.loai === 'tro') return <Tro key={k} so={t.so} mau={t.mau} seed={t.seed ?? `them-${k}`} vung={t.vung} />;
        return <VetMui key={k} tu={at(t.tu)} den={t.den === undefined ? dur : at(t.den)} x0={t.x0} y0={t.y0} x1={t.x1} y1={t.y1} mau={t.mau} day={t.day} so={t.so} bien={t.bien} mo={t.mo} giua={t.giua} />;
      })}
    </>
  );
};

// Người tan chảy: thân lún xuống, sẫm lại, mờ dần; vũng bùn đen loang ra dưới chân
const TanChay: React.FC<{x: number; y: number; s: number; tu: number; den: number; nang?: number; children: React.ReactNode}> = ({x, y, s, tu, den, nang = 0, children}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [tu, den], [0, 1], clamp);
  const vung = interpolate(t, [0, 0.8], [0, 1], clamp);
  return (
    <>
      {vung > 0 ? (
        <svg width={1} height={1} style={{position: 'absolute', left: x, top: y - nang, overflow: 'visible'}}>
          <path d={`M ${-170 * s * vung} 2 Q ${-120 * s * vung} ${-24 * s * vung} ${-30 * s * vung} ${-18 * s * vung} Q ${70 * s * vung} ${-32 * s * vung} ${165 * s * vung} 0 Q ${110 * s * vung} ${24 * s * vung} 0 ${20 * s * vung} Q ${-120 * s * vung} ${26 * s * vung} ${-170 * s * vung} 2 Z`} fill="#17130f" stroke="#0b0908" strokeWidth={4} />
          <ellipse cx={-50 * s * vung} cy={-4 * s} rx={46 * s * vung} ry={5 * s * vung} fill="#4a4136" opacity={0.7} />
        </svg>
      ) : null}
      {/* chìm dần qua mặt đất: phần dưới vũng bùn bị cắt, nên trông như chảy xuống chứ không bẹp */}
      <div style={{position: 'absolute', inset: 0, clipPath: t > 0 ? `inset(-2000px -2000px ${1080 - y + nang * Math.min(1, t * 5)}px -2000px)` : undefined}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: `${x}px ${y}px`, transform: `translateY(${480 * s * t}px) scale(${1 - 0.12 * t}, ${1 + 0.12 * t})`, filter: t > 0 ? `brightness(${1 - 0.88 * Math.min(1, t * 1.5)})` : undefined}}>{children}</div>
      </div>
      {t > 0 && t < 1 ? (
        <svg width={1} height={1} style={{position: 'absolute', left: x, top: y - nang, overflow: 'visible'}}>
          {Array.from({length: 11}, (_, k) => {
            const p = ((f + k * 7) % 26) / 26, cao = Math.max(0, 400 - 480 * t) * s;
            return <ellipse key={k} cx={(k - 5) * 15 * s} cy={-cao * (1 - p) * (0.5 + 0.1 * (k % 5))} rx={7 * s} ry={15 * s} fill="#17130f" opacity={Math.min(1, t * 5) * Math.min(1, 4 * (1 - p))} />;
          })}
        </svg>
      ) : null}
    </>
  );
};

// Đen dần hoặc lóe sáng ở đầu, cuối cảnh
const Chuyen: React.FC<{c?: NhipChung['chuyen']}> = ({c}) => {
  const frame = useCurrentFrame();
  const {dur, fps} = useNhip();
  if (!c) return null;
  const dai = Math.round((c.dai ?? 0.9) * fps);
  const lop = (kieu: 'den' | 'loe', o: number) => (
    <AbsoluteFill style={{background: kieu === 'den' ? '#000' : 'radial-gradient(circle at 50% 45%, #fff6dc, #fff 60%)', opacity: o, mixBlendMode: kieu === 'loe' ? 'screen' : undefined}} />
  );
  return (
    <>
      {c.vao ? lop(c.vao, interpolate(frame, [0, c.vao === 'loe' ? Math.round(dai * 0.5) : dai], [1, 0], {...clamp, easing: ease})) : null}
      {c.ra ? lop(c.ra, interpolate(frame, [dur - dai, dur], [0, 1], {...clamp, easing: ease})) : null}
    </>
  );
};

// ---------------------------------------------------------------- khung: nền, đồ lớn, người, hiệu ứng
// Cử động nhẹ tự thêm ở tập máy tĩnh (2026-12-29): người đang nói mà không khai tay thì vung một tay theo lời, người đang nghe thì gật nhẹ.
// Nhịp đã khai tay, cúi, liếc, đi cho người ấy thì giữ nguyên.
const LANG_YEN: (string | undefined)[] = ['nham', 'dai', 'kinhHai'];
const dienNhe = (dan: DanCanh, nhip: NhipChung, k: string, ct: ChiTiet, giay: number): ChiTiet => {
  const st = dan.nguoi[k], bieu = typeof ct.bieu === 'string' ? ct.bieu : ct.bieu?.[0]?.[1] ?? st.bieu;
  if (!dan.mayTinh || giay < 1.4 || st.lung || st.phu || (st.tu && st.tu !== 'dung' && st.tu !== 'ghe') || LANG_YEN.includes(bieu)) return ct;
  if (ct.tayT !== undefined || ct.tayP !== undefined || ct.toi || ct.tayMat || ct.anTay || ct.cui !== undefined || ct.di || ct.run || ct.cam) return ct;
  if (ct.noi?.length) {
    const tay = !st.cam?.P ? 'tayP' : !st.cam?.T ? 'tayT' : null;
    if (!tay) return ct;
    const m: [Tg, number][] = [[0, 8]]; let i = 0;
    for (let t = 0.25; t < giay - 0.5; t += 0.55) m.push([t, i++ % 2 ? 26 : i % 4 === 1 ? 62 : 48]);
    return {...ct, [tay]: [...m, [giay - 0.2, 10]]};
  }
  const coNoi = Object.entries(nhip.nguoi ?? {}).some(([j, c]) => j !== k && c.noi?.length);
  return coNoi && giay > 1.8 ? {...ct, cui: [[0, 0], [giay * 0.45, 0], [giay * 0.45 + 0.18, 0.2], [giay * 0.45 + 0.4, 0]]} : ct;
};

type KhungProps = {
  dan: DanCanh; nhip: NhipChung; mo: [boolean, boolean]; may: MocMay[];
  locThem?: string; an?: string[]; doiMat?: boolean; cull?: boolean; giua?: React.ReactNode; nen?: string; gio?: DanCanh['gio'];
};

const MAC_DINH_Y = 1030, MAC_DINH_S = 1.2;

export const Khung: React.FC<KhungProps> = ({dan, nhip, mo, may: mayGoc, locThem = '', an = [], doiMat = true, giua, nen, gio, cull = true}) => {
  const {at, noi, khoang, moc, dur} = useNhip();
  const may = mayCua(dan, nhip, mayGoc);
  // Người nằm sát mép: cắt quá 25% bề ngang (tính cả đầu lẫn cuối nhịp, lề an toàn 40 px) thì ẩn, trừ người đang nói hoặc đi.
  const mid = Math.round(dur / 2);
  const nua = (k: string) => {
    const st = dan.nguoi[k], V = DOAN[st.vai], g = tinhHinh(V, st.tu ?? 'dung');
    return Math.max(70 * g.w, 112 * (V.dang?.dauTo ?? 1)) * (st.s ?? dan.s ?? MAC_DINH_S);
  };
  const sat = (k: string) => {
    const ct = nhip.nguoi?.[k];
    if (ct?.di || ct?.noi?.length || ct?.hien) return false;
    const hw = nua(k);
    return [may[0], may[may.length - 1]].some(([, zs, ox]) => {
      const xm = ox + (dan.nguoi[k].x - ox) * zs, w = hw * zs;
      return (Math.max(0, 40 - (xm - w)) + Math.max(0, xm + w - 1880)) / (2 * w) > 0.25;
    });
  };
  const giu = (k: string) => !an.includes(k) && (!dan.nguoi[k].an || !!nhip.nguoi?.[k]?.di?.vao) && !(cull && sat(k));
  const ks = Object.keys(dan.nguoi);
  const vis = ks.filter(giu);
  const yK = (k: string) => dan.nguoi[k].y ?? dan.y ?? MAC_DINH_Y;
  const xGiua = (k: string) => xTai(dan.nguoi[k].x, nhip.nguoi?.[k]?.di, mid, at, dur);

  // khoảng cách tối thiểu giữa hai người đứng yên: 1,1 lần tổng nửa bề ngang (đầu hoặc hông, lấy số lớn)
  vis.forEach((a, i) => vis.slice(i + 1).forEach((b) => {
    if (nhip.nguoi?.[a]?.di || nhip.nguoi?.[b]?.di) return;
    const d = Math.abs(dan.nguoi[a].x - dan.nguoi[b].x), min = 1.1 * (nua(a) + nua(b));
    if (d < min) throw new Error(`Nhịp "${nhip.ten ?? nhip.neo}": "${a}" và "${b}" đứng cách ${Math.round(d)} px, tối thiểu ${Math.round(min)} px (người chồng lên nhau). Dời x trong dàn cảnh hoặc doi.`);
  }));

  // người đang nói trong nhịp, người nhìn
  const noiDuoc = vis.filter((k) => nhip.nguoi?.[k]?.noi?.length);
  const huongCua = (k: string): number => {
    const st = dan.nguoi[k], ct = nhip.nguoi?.[k];
    if (typeof ct?.nhin === 'number') return ct.nhin;
    const dich = (j: string) => Math.sign(xGiua(j) - xGiua(k)) || (st.h ?? 0);
    if (typeof ct?.nhin === 'string') return dich(ct.nhin);
    if (ct?.di && ct.di.x !== st.x) return ct.di.x > st.x ? 1 : -1;
    if (doiMat) {
      const cho = vis.filter((j) => j !== k && !dan.nguoi[j].phu);
      if (cho.length) {
        const chinh = noiDuoc.length === 1 && noiDuoc[0] !== k && cho.includes(noiDuoc[0]) ? noiDuoc[0] : cho.reduce((a, b) => (Math.abs(xGiua(a) - xGiua(k)) <= Math.abs(xGiua(b) - xGiua(k)) ? a : b));
        return dich(chinh);
      }
    }
    return st.h ?? 0;
  };

  const diemToi = (t: Toi): [number, number] => {
    if (Array.isArray(t)) return t;
    const [a, b] = t.giua;
    const s = dan.nguoi[a].s ?? dan.s ?? MAC_DINH_S;
    return [(xGiua(a) + xGiua(b)) / 2, yK(a) - 140 * s + (t.dy ?? 0)];
  };

  const ve = (k: string) => {
    const st = dan.nguoi[k], ct: ChiTiet = dienNhe(dan, nhip, k, nhip.nguoi?.[k] ?? {}, dur / 30);
    const y = yK(k), s = st.s ?? dan.s ?? MAC_DINH_S, lat = !!st.lat;
    const f0 = ct.di?.tu === undefined ? 0 : at(ct.di.tu), f1 = Math.max(f0 + 1, ct.di?.den === undefined ? dur : at(ct.di.den));
    const x: number | Moc = ct.di ? [[0, st.x], [f0, st.x], [f1, ct.di.x]] : st.x;
    let hien: [number, number] | undefined;
    if (ct.hien) hien = [at(ct.hien[0]), at(ct.hien[1])];
    else if (ct.di?.vao) hien = [f0, dur + 1];
    else if (ct.di?.ra) hien = [0, f1];
    const h = huongCua(k), dau = lat ? -1 : 1;
    // tay: màn hình T, P; thân T, P đổi chỗ khi lat
    const gocTay = (sc: 'T' | 'P'): number | Moc => {
      const toi = ct.toi?.[sc];
      if (toi) return gocToi({vai: st.vai, tu: st.tu, x: xGiua(k), y, s, lat}, mapTay(lat, sc), diemToi(toi));
      return moc(sc === 'T' ? ct.tayT : ct.tayP, 8);
    };
    const tayMan = {T: gocTay('T'), P: gocTay('P')};
    const anTay: {T?: number; P?: number} = {}, tayMat: {T?: number | Moc; P?: number | Moc} = {};
    (['T', 'P'] as const).forEach((sc) => {
      const a = ct.anTay?.[sc], b = mapTay(lat, sc);
      if (a !== undefined && a !== false) anTay[b] = a === true ? 0 : at(a);
      if (ct.tayMat?.[sc]) tayMat[b] = moc(ct.tayMat[sc], 0);
    });
    const camG = {...st.cam, ...ct.cam};
    const cam: DoCam = {xoayTheoTay: camG.xoayTheoTay};
    (['T', 'P'] as const).forEach((sc) => { cam[mapTay(lat, sc)] = doThanhNode(camG[sc]); });
    const bieu: [number, import('./NguoiPhang').BieuCam][] = typeof ct.bieu === 'string' ? [[0, ct.bieu]]
      : [[0, st.bieu ?? 'thuong'], ...((ct.bieu ?? []).map(([t, b]) => [at(t), b]) as [number, import('./NguoiPhang').BieuCam][])];
    const nguoi = (
      <NguoiPhang key={k} x={x} y={y} s={s} lat={lat} seed={st.seed ?? k} vai={st.vai} tu={st.tu} lung={st.lung} ma={st.ma} tron={ct.tron === undefined ? st.tron ?? 0 : moc(ct.tron, st.tron ?? 0)} vet={ct.vet === undefined ? st.vet ?? 0 : moc(ct.vet, st.vet ?? 0)}
        quay={dau * h * 0.75} nhin={ct.liec ? moc(ct.liec.map(([t, g]) => [t, g * dau] as [Tg, number]), 0) : dau * h} nhinY={moc(ct.nhinY, 0)}
        tayT={tayMan[mapTay(lat, 'T')]} tayP={tayMan[mapTay(lat, 'P')]} anTay={anTay} tayMat={tayMat}
        cui={moc(ct.cui, 0)} noi={(ct.noi ?? []).map(noi)} run={khoang(ct.run)} moHoi={khoang(ct.moHoi)} ngui={khoang(ct.ngui)} giat={(ct.giat ?? []).map(at)}
        bieu={bieu} cam={cam} hien={hien} chay={ct.di?.chay ? [[f0, f1]] : []} vienSang={st.vienSang ?? dan.vienSang} anhSang={st.anhSang} />
    );
    return ct.tan ? <TanChay key={k} x={st.x} y={y} s={s} tu={at(ct.tan[0])} den={at(ct.tan[1])} nang={ct.tan[2]}>{nguoi}</TanChay> : nguoi;
  };

  const veVat = (k: string, v: VatLon) => {
    const ct = nhip.nguoi?.[k];
    if (v.an && !ct?.di?.vao) return null;
    const x = xTai(v.x, ct?.di, 0, at, dur);
    const f0 = ct?.di?.tu === undefined ? 0 : at(ct.di.tu), f1 = ct?.di?.den === undefined ? dur : at(ct.di.den);
    const xm: number | Moc = ct?.di ? [[0, v.x], [f0, v.x], [Math.max(f0 + 1, f1), ct.di.x]] : x;
    const rungs = (ct?.rung ?? []).map(([t, d, b]) => [at(t), d ?? 40, b ?? 1.2] as [number, number, number]);
    return <VatTheo key={k} v={v} x={xm} y={v.y ?? dan.y ?? MAC_DINH_Y} hien={ct?.di?.vao ? [f0, dur + 1] : ct?.di?.ra ? [0, f1] : undefined}
      xoay={moc(ct?.xoay, v.xoay ?? 0)} rungs={rungs} sang={moc(ct?.sang, 1)} mo={moc(ct?.mo, 1)} />;
  };

  const sapXep = vis.slice().sort((a, b) => yK(a) - yK(b) || xGiua(a) - xGiua(b));
  const vatTheo = Object.entries(dan.vat ?? {});
  return (
    <>
      <Canh nen={nen ?? dan.nen} gio={gio ?? dan.gio ?? 'dem'} thoiTiet={dan.thoiTiet} locNen={`${dan.loc ?? ''} ${locThem}`.trim()} moc={may} phangLop={laMayTinh(dan, nhip)} mo={mo}
        rung={(nhip.rung ?? []).map(at)} sau={dan.sau} tuong={vatTheo.some(([, v]) => v.tuong) ? vatTheo.filter(([, v]) => v.tuong).map(([k, v]) => veVat(k, v)) : undefined} man={<LopThem them={nhip.them} lop="man" />}>
        {vatTheo.filter(([, v]) => !v.truoc && !v.tuong).map(([k, v]) => veVat(k, v))}
        {sapXep.map(ve)}
        {vatTheo.filter(([, v]) => v.truoc).map(([k, v]) => veVat(k, v))}
        {giua}
        <LopThem them={nhip.them} lop="may" />
      </Canh>
      <Chuyen c={nhip.chuyen} />
    </>
  );
};

const VatTheo: React.FC<{v: VatLon; x: number | Moc; y: number; hien?: [number, number]; xoay?: number | Moc; rungs?: [number, number, number][]; sang?: number | Moc; mo?: number | Moc}> = ({v, x, y, hien, xoay = 0, rungs = [], sang = 1, mo = 1}) => {
  const frame = useCurrentFrame();
  if (hien && (frame < hien[0] || frame >= hien[1])) return null;
  const X = typeof x === 'number' ? x : theoMoc(frame, x);
  const goc = (typeof xoay === 'number' ? xoay : theoMoc(frame, xoay)) + rungs.reduce((a, [t, d, b]) => a + rungVat(frame, t, d, b), 0);
  const sa = typeof sang === 'number' ? sang : theoMoc(frame, sang), op = typeof mo === 'number' ? mo : theoMoc(frame, mo);
  if (v.src) {
    const loc = sa === 1 ? v.loc : `${v.loc ?? ''} brightness(${sa})`.trim();
    return <Vat src={v.src} x={X} y={y} cao={v.cao ?? 300} lat={v.lat} xoay={goc} loc={loc} mo={op} bong={v.bong ?? 0} />;
  }
  const C = v.C ?? (v.do ? DoCodeC(v.do, v.cao) : v.dc ? DcCodeC(v.dc, v.s) : null);
  if (!C) throw new Error('Đồ vật thiếu src, C, do hoặc dc');
  const loc = `${v.loc ?? ''} ${sa === 1 ? '' : `brightness(${sa})`}`.trim() || undefined;
  const bong = v.bong ?? 0;
  return (
    <svg width={1} height={1} style={{position: 'absolute', left: X, top: y, overflow: 'visible', opacity: op, filter: loc}}>
      {bong ? <ellipse cx={0} cy={0} rx={bong / 2} ry={bong * 0.04} fill="rgba(0,0,0,0.35)" /> : null}
      <g transform={`rotate(${goc})${v.lat ? ' scale(-1 1)' : ''}`}><C /></g>
    </svg>
  );
};

// ---------------------------------------------------------------- máy quay mặc định
const diemNguoi = (dan: DanCanh, nhip: NhipChung, k: string, f: number, at: (t: Tg) => number, dur: number, mat: boolean): [number, number] => {
  const st = dan.nguoi[k];
  const vat = dan.vat?.[k];
  if (!st && vat) return [xTai(vat.x, nhip.nguoi?.[k]?.di, f, at, dur), (vat.y ?? dan.y ?? MAC_DINH_Y) - (vat.cao ?? 300) * 0.5];
  if (!st) throw new Error(`Nhịp "${nhip.neo}": không có người "${k}" trong dàn cảnh`);
  const s = st.s ?? dan.s ?? MAC_DINH_S, y = st.y ?? dan.y ?? MAC_DINH_Y;
  const gd = gocDau(st.vai, st.tu, s);
  return [xTai(st.x, nhip.nguoi?.[k]?.di, f, at, dur), y - gd * (mat ? 1 : 0.85)];
};
const hienKy = (dan: DanCanh, nhip: NhipChung, k: string) => !dan.nguoi[k].an || !!nhip.nguoi?.[k]?.di?.vao;

const dichTam = (dan: DanCanh, nhip: NhipChung, t: Tam, f: number, at: (t: Tg) => number, dur: number): [number, number] => {
  if (typeof t === 'string') return diemNguoi(dan, nhip, t, f, at, dur, false);
  if (Array.isArray(t) && typeof t[0] === 'number') return t as [number, number];
  if (Array.isArray(t)) {
    const ds = (t as string[]).map((k) => diemNguoi(dan, nhip, k, f, at, dur, true));
    return [ds.reduce((a, d) => a + d[0], 0) / ds.length, ds.reduce((a, d) => a + d[1], 0) / ds.length];
  }
  return diemNguoi(dan, nhip, (t as {mat: string}).mat, f, at, dur, true);
};

// Tâm mặc định của khung rộng: người đang nói (nặng 60%) cộng trung bình mọi người đang hiện
const tamMacDinh = (dan: DanCanh, nhip: NhipChung, f: number, at: (t: Tg) => number, dur: number, an: string[]): [number, number] => {
  const vis = Object.keys(dan.nguoi).filter((k) => hienKy(dan, nhip, k) && !an.includes(k));
  if (!vis.length) return [960, 700];
  const ds = vis.map((k) => diemNguoi(dan, nhip, k, f, at, dur, false));
  const tb: [number, number] = [ds.reduce((a, d) => a + d[0], 0) / ds.length, ds.reduce((a, d) => a + d[1], 0) / ds.length];
  const nd = vis.filter((k) => nhip.nguoi?.[k]?.noi?.length);
  if (nd.length !== 1 || vis.length < 2) return tb;
  const p = diemNguoi(dan, nhip, nd[0], f, at, dur, false);
  return [p[0] * 0.6 + tb[0] * 0.4, p[1] * 0.6 + tb[1] * 0.4];
};

// ---------------------------------------------------------------- DungNoi
export type ThamDungNoi = {
  phong?: [number, number]; // độ phóng đầu, cuối nhịp; mặc định 1.0 → 1.06 (cang: 1.15)
  tam?: Tam; tam1?: Tam; // tâm máy (người, nhóm người, điểm px, hoặc {mat: người}); tam1 là tâm cuối nếu máy trượt
  theo?: string; // máy bám theo người đang đi (tâm đầu là chỗ lúc bắt đầu, tâm cuối là chỗ lúc kết thúc)
  an?: string[]; doiMat?: boolean; giua?: React.ReactNode; nen?: string;
  giuNguoi?: boolean; // không tự ẩn người sát mép khung (khi bát, bóng của họ vẫn được vẽ riêng)
  gio?: DanCanh['gio']; loc?: string; // thay giờ và bộ lọc nền cho riêng nhịp này (đổi địa điểm trong cảnh mở đầu)
};
export const DungNoi: React.FC<NhipProps> = ({dan, nhip, mo}) => {
  const p = nhip as Nhip & ThamDungNoi;
  const {at, dur} = useNhip();
  const an = p.an ?? [];
  const s: [number, number] = p.phong ?? [1.0, nhip.cang ? 1.15 : 1.06];
  const t0 = p.theo ? dichTam(dan, nhip, p.theo, 0, at, dur) : p.tam ? dichTam(dan, nhip, p.tam, Math.round(dur / 2), at, dur) : tamMacDinh(dan, nhip, Math.round(dur / 2), at, dur, an);
  const t1 = p.theo ? dichTam(dan, nhip, p.theo, dur, at, dur) : p.tam1 ? dichTam(dan, nhip, p.tam1, Math.round(dur / 2), at, dur) : t0;
  const may = mayTrong(dur, s, t0, t1);
  // kiểm tra: mặt người được nhắm phải nằm trong 25–60% chiều cao khung (và không sát mép ngang) sau khi tính máy quay
  if (p.tam && s[0] >= 1.25) {
    const ten = typeof p.tam === 'string' ? [p.tam] : Array.isArray(p.tam) && typeof p.tam[0] === 'string' ? (p.tam as string[]) : !Array.isArray(p.tam) ? [(p.tam as {mat: string}).mat] : [];
    const nhom = ten.length > 1 && !p.tam1 ? [ten.join('+')] : ten;
    for (const k of nhom) {
      const f = k.includes('+') ? dichTam(dan, nhip, k.split('+'), Math.round(dur / 2), at, dur) : diemNguoi(dan, nhip, k, Math.round(dur / 2), at, dur, true);
      for (const [, zs, ox, oy] of [may[0], may[may.length - 1]]) {
        const fx = ox + (f[0] - ox) * zs, fy = oy + (f[1] - oy) * zs;
        if (fy < 0.25 * 1080 || fy > 0.6 * 1080 || fx < 0.05 * 1920 || fx > 0.95 * 1920)
          throw new Error(`Nhịp "${nhip.ten ?? nhip.neo}": mặt "${k}" rơi ở (${Math.round(fx)}, ${Math.round(fy)}) sau máy quay, ngoài vùng 25–60% chiều cao khung. Đổi phong, tam hoặc tam1.`);
      }
    }
  }
  return <Khung dan={p.loc === undefined ? dan : {...dan, loc: p.loc}} nhip={nhip} mo={mo} may={may} an={an} doiMat={p.doiMat} giua={p.giua} nen={p.nen} gio={p.gio} cull={!p.giuNguoi} />;
};
export const dungNoi = (p: NhipChung & ThamDungNoi): Nhip => ({...p, C: DungNoi});

// diQua: DungNoi có máy bám theo người đi; không ghi `theo` thì bám người đầu tiên có `di`
export const diQua = (p: NhipChung & ThamDungNoi): Nhip => ({...p, theo: p.theo ?? (p.tam ? undefined : Object.entries(p.nguoi ?? {}).find(([, c]) => c.di)?.[0]), C: DungNoi} as Nhip);

// chuyenCanh: DungNoi kèm đen dần hoặc lóe sáng ở đầu cuối nhịp
export const chuyenCanh = (p: NhipChung & ThamDungNoi): Nhip => ({...p, C: DungNoi});

// ---------------------------------------------------------------- CanMat
export type ThamCanMat = {
  ai: string; // người được cận
  phong?: [number, number]; // mặc định 2.1 → 2.25 (cang: 2.45)
  mo?: number; // độ mờ thêm cho nền (px), mặc định 5
  giu?: boolean; // giữ các người khác trong khung (mặc định ẩn)
  dich?: [number, number]; // dời tâm máy khỏi mặt (px) để mặt lệch trái phải
};
export const CanMat: React.FC<NhipProps> = ({dan, nhip, mo}) => {
  const p = nhip as Nhip & ThamCanMat;
  const {at, dur} = useNhip();
  const s: [number, number] = p.phong ?? [2.1, nhip.cang ? 2.45 : 2.25];
  const m = diemNguoi(dan, nhip, p.ai, Math.round(dur / 2), at, dur, true);
  const t: [number, number] = [m[0] + (p.dich?.[0] ?? 0), m[1] + (p.dich?.[1] ?? 0)];
  const an = p.giu ? [] : Object.keys(dan.nguoi).filter((k) => k !== p.ai);
  const nhipNguoi = {...nhip, nguoi: {...nhip.nguoi}};
  return <Khung dan={dan} nhip={nhipNguoi} mo={mo} may={mayTrong(dur, s, t, [t[0] + 10, t[1]])} an={an} locThem={`blur(${p.mo ?? 5}px) brightness(0.88)`} doiMat={false} />;
};
export const canMat = (p: NhipChung & ThamCanMat): Nhip => ({...p, C: CanMat});

// ---------------------------------------------------------------- CanVat
export type VatCanh =
  | ({loai: 'tay'; x: number | Moc; y: number | Moc; dao?: Do; daoX?: number; daoY?: number; daoS?: number; daoXoay?: number} & Omit<PropsBanTay, 'x' | 'y' | 'children'>)
  | {loai: 'hai'; x: number; y: number; s?: number; xoay?: number; lat?: boolean; nhan?: string; run?: boolean | [number, number][]}
  | {loai: 'dao'; ten: Do; x: number; y: number; s?: number; xoay?: number; bong?: boolean}
  | {loai: 'giay'; dong: DongGiay[]; tieuDe?: string; x?: number; y?: number; s?: number; xoay?: number}
  | {loai: 'node'; node: React.ReactNode};
export type DongGiay = {neo: string; chu: string; y: number; co?: number; mau?: string; nhanNeo?: string; rong?: number};
export type ThamCanVat = {
  vat: VatCanh[];
  phong?: [number, number]; tam?: [number, number]; tam1?: [number, number];
  nen?: string; locNen?: string; toi?: number;
};

// Tờ đơn lớn: viết từng dòng bằng code, dòng hiện dần theo câu kể (tìm neo từ câu mở cảnh nên dòng cũ vẫn còn khi sang nhịp sau)
export const GiayChu: React.FC<{dong: DongGiay[]; tieuDe?: string}> = ({dong, tieuDe}) => {
  const frame = useCurrentFrame();
  const {atCanh} = useNhip();
  return (
    <div style={{position: 'absolute', left: 340, top: 60, width: 1240, height: 960, rotate: '-1deg', background: '#efe3c2', border: `7px solid ${VIEN}`, borderRadius: 6, boxShadow: '0 26px 60px rgba(0,0,0,0.55)', fontFamily: chuTay, color: '#1d1a17'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 6, height: 38, background: '#d9c996', borderBottom: `5px solid ${VIEN}`}} />
      {tieuDe ? <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontSize: 72, fontWeight: 700}}>{tieuDe}</div> : null}
      {dong.map((d, k) => {
        const f = atCanh(d.neo);
        const p = interpolate(frame, [f, f + 34], [0, 1], {...clamp, easing: ease});
        const nh = d.nhanNeo ? theoMoc(frame, [[atCanh(d.nhanNeo), 0], [atCanh(d.nhanNeo) + 24, 1]]) : 0;
        const mau = d.mau ?? (nh ? `rgb(${29 + 130 * nh}, ${26 - 8 * nh}, ${23 - 6 * nh})` : undefined);
        return (
          <div key={k} style={{position: 'absolute', left: 90, width: d.rong ?? 1060, top: d.y - 60, fontSize: d.co ?? 50, fontWeight: 600, lineHeight: 1.3, color: mau,
            clipPath: `inset(-10% ${100 - p * 100}% -10% 0)`, opacity: p > 0 ? 1 : 0}}>{d.chu}</div>
        );
      })}
    </div>
  );
};

const VatCanhVe: React.FC<{v: VatCanh}> = ({v}) => {
  if (v.loai === 'tay') {
    const {loai, dao, daoX = 0, daoY = 0, daoS = 1, daoXoay = 0, ...r} = v;
    void loai;
    return (
      <BanTayCan {...r}>
        {dao ? <g transform={`translate(${daoX} ${daoY}) rotate(${daoXoay}) scale(${daoS})`}>{doThanhNode(dao)}</g> : null}
      </BanTayCan>
    );
  }
  if (v.loai === 'hai') return <HaiTayNam x={v.x} y={v.y} s={v.s} xoay={v.xoay} lat={v.lat} nhan={v.nhan} run={v.run} />;
  if (v.loai === 'giay') {
    const s = v.s ?? 1;
    return <div style={{position: 'absolute', inset: 0, transform: `translate(${v.x ?? 0}px, ${v.y ?? 0}px) rotate(${v.xoay ?? 0}deg) scale(${s})`, transformOrigin: '960px 540px'}}><GiayChu dong={v.dong} tieuDe={v.tieuDe} /></div>;
  }
  if (v.loai === 'dao') {
    const s = v.s ?? 3;
    return (
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {v.bong ? <ellipse cx={v.x} cy={v.y + 8 * s} rx={70 * s} ry={9 * s} fill="rgba(0,0,0,0.4)" /> : null}
        <g transform={`translate(${v.x} ${v.y}) rotate(${v.xoay ?? 0}) scale(${s})`}>{doThanhNode(v.ten)}</g>
      </svg>
    );
  }
  return <>{v.node}</>;
};

export const CanVat: React.FC<NhipProps> = ({dan, nhip, mo}) => {
  const p = nhip as Nhip & ThamCanVat;
  const {dur} = useNhip();
  const {atCanh} = useNhip();
  // tờ giấy: máy tự ôm trọn tiêu đề và các dòng đã hiện tới hết nhịp, chừa lề 110 px
  const giay = p.vat.find((v) => v.loai === 'giay') as Extract<VatCanh, {loai: 'giay'}> | undefined;
  let s: [number, number] = p.phong ?? [1.0, nhip.cang ? 1.2 : 1.08], t0 = p.tam ?? [960, 540], t1 = p.tam1 ?? t0, moc: MocMay[] | null = null;
  if (giay && !p.tam) {
    let top = 130, bot = giay.tieuDe ? 130 + 72 * 1.3 : 130;
    for (const d of giay.dong) {
      if (atCanh(d.neo) >= dur) continue;
      const co = d.co ?? 50, n = Math.ceil((d.chu.length * co * 0.44) / (d.rong ?? 1060));
      top = Math.min(top, d.y - 60 + 60 - 10); bot = Math.max(bot, d.y + n * co * 1.3 + 10);
    }
    const fit = Math.max(1.0, Math.min(1.55, 1080 / (bot - top + 2 * 110)));
    s = [fit * 0.97, fit]; t0 = t1 = [960, (top + bot) / 2];
    // đặt chính xác tâm tờ giấy giữa khung (origin o sao cho o + (t - o) * s = giữa khung)
    const o = (zs: number): [number, number, number] => [zs, (960 - t0[0] * zs) / (1 - zs), (540 - t0[1] * zs) / (1 - zs)];
    moc = [[0, ...o(s[0])] as MocMay, [dur, ...o(s[1])] as MocMay];
  }
  return (
    <>
      <Canh nen={p.nen ?? dan.nen} gio={dan.gio ?? 'dem'} locNen={p.locNen ?? `${dan.loc ?? ''} blur(14px) brightness(0.55)`} moc={mayCua(dan, nhip, moc ?? mayTrong(dur, s, t0, t1))} phangLop={laMayTinh(dan, nhip)} mo={mo}
        rung={[]} toi={p.toi ? [[0, p.toi]] : undefined} man={<LopThem them={nhip.them} lop="man" />}>
        {p.vat.map((v, k) => <VatCanhVe key={k} v={v} />)}
        <LopThem them={nhip.them} lop="may" />
      </Canh>
      <Chuyen c={nhip.chuyen} />
    </>
  );
};
export const canVat = (p: NhipChung & ThamCanVat): Nhip => ({...p, C: CanVat});

// ---------------------------------------------------------------- HoiUc
export type ThamHoiUc = ThamDungNoi & {
  kieu: 'bong' | 'khung';
  // kieu 'bong': bong bóng nảy ra cạnh đầu người `quanh`
  quanh?: string; dx?: number; dy?: number; r?: number; anh?: string; noi?: React.ReactNode; tuBong?: Tg; denBong?: Tg;
  // kieu 'khung': cả khung nhuộm nâu; `nenKy` thay nền, `canh` là cảnh trong ký ức (toạ độ sân khấu 1920 x 1080)
  nenKy?: string; canh?: React.ReactNode;
};
export const HoiUc: React.FC<NhipProps> = (q) => {
  const {dan, nhip, mo} = q;
  const p = nhip as Nhip & ThamHoiUc;
  const {at, dur} = useNhip();
  if (p.kieu === 'khung') {
    const s: [number, number] = p.phong ?? [1.0, 1.1];
    return (
      <>
        <Canh nen={p.nenKy ?? dan.nen} gio="chieu" locNen="sepia(0.9) saturate(0.8) contrast(0.92) brightness(0.8) blur(2px)" moc={mayCua(dan, nhip, mayTrong(dur, s, p.tam ? (p.tam as [number, number]) : [960, 600]))} phangLop={laMayTinh(dan, nhip)} mo={mo} man={<LopThem them={nhip.them} lop="man" />}>
          {p.canh}
          <LopThem them={nhip.them} lop="may" />
        </Canh>
        <AbsoluteFill style={{background: 'rgba(120,80,40,0.18)', mixBlendMode: 'multiply'}} />
        <Chuyen c={nhip.chuyen} />
      </>
    );
  }
  const quanh = p.quanh ?? Object.keys(dan.nguoi)[0];
  const st = dan.nguoi[quanh], s = st.s ?? dan.s ?? MAC_DINH_S;
  const dau = diemNguoi(dan, nhip, quanh, Math.round(dur / 2), at, dur, true);
  const r = p.r ?? 190;
  const bx = dau[0] + (p.dx ?? 250), by = dau[1] + (p.dy ?? -330);
  const bong = (
    <BongHoiUc tu={p.tuBong === undefined ? 6 : at(p.tuBong)} den={p.denBong === undefined ? dur : at(p.denBong)} x={bx} y={by} tuDau={[dau[0] + 40, dau[1] - 100 * s]} r={r} anh={p.anh}>
      <AnhSangCanh.Provider value={null}>{p.noi}</AnhSangCanh.Provider>
    </BongHoiUc>
  );
  return <DungNoi {...q} nhip={{...nhip, giua: <>{p.giua}{bong}</>} as Nhip} />;
};
export const hoiUc = (p: NhipChung & ThamHoiUc): Nhip => ({...p, C: HoiUc});

// ---------------------------------------------------------------- nhịp khó viết tay
export const tay = (p: NhipChung & {C: React.FC<NhipProps>}): Nhip => p;
