// Đồ và hiệu ứng ld003 từ chương 2: quầy phở, bát phở, người đứng bếp che nửa mặt, khách ăn, năm cái bóng, khung chia đôi dạy luật cửa, đồ lặt vặt.
import React, {useId} from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import type {VaiPhang} from '../../../hoat-hinh/phang/vai';
import type {BieuCam} from '../../../hoat-hinh/phang/bieu-cam';
import {tinhHinh} from '../../../hoat-hinh/phang/ao';
import {useNhip, type Tg} from '../../../hoat-hinh/phang/nhip';
import {AO_THU, DA_BO, DA_THU, GheTiHon, HoiNuoc, Svg, V, VetBong} from './do-ld003';
import {GHE_A, MatDongHoCan, OKho, OQuan} from './nen-quan';
import {CanhCuaReu} from './nen-ld003';

const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const R: React.FC<{x: number; y: number; w: number; h: number; f: string; r?: number; n?: number}> = ({x, y, w, h, f, r = 0, n = 4}) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={V} strokeWidth={n} strokeLinejoin="round" />;
const P: React.FC<{d: string; f?: string; n?: number; o?: number}> = ({d, f = 'none', n = 4, o = 1}) => <path d={d} fill={f} stroke={V} strokeWidth={n} strokeLinejoin="round" strokeLinecap="round" opacity={o} />;
const tienDo = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: ease});
export const AO_BEP = '#f2efe6';

// ---------------------------------------------------------------- bát phở. Gốc giữa đáy; miệng bát rộng 200.
// day 1 đầy .. 0 cạn; mieng: còn đúng miếng cuối (một lát thịt, vài sợi bánh); ry: độ nghiêng nhìn vào lòng bát
export const BatPho: React.FC<{day?: number; mieng?: boolean; ry?: number}> = ({day = 1, mieng, ry = 30}) => {
  const k = 0.5 + 0.42 * day, cy = -92 + (1 - day) * ry * 0.7, id = `bat-${useId().replace(/:/g, '')}`;
  return (
    <g>
      <ellipse cx={0} cy={2} rx={62} ry={9} fill="rgba(0,0,0,0.3)" />
      <R x={-40} y={-14} w={80} h={14} f="#e8e4d8" r={4} />
      <P d={`M -100 -92 Q -92 -12 -38 -8 H 38 Q 92 -12 100 -92 Z`} f="#fbfaf5" />
      <path d="M -90 -62 Q 0 -38 90 -62" fill="none" stroke="#4a7aa8" strokeWidth={5} />
      <ellipse cx={0} cy={-92} rx={100} ry={ry} fill="#eceadf" stroke={V} strokeWidth={4} />
      <clipPath id={id}><ellipse cx={0} cy={-92} rx={98} ry={ry - 2} /></clipPath>
      <g clipPath={`url(#${id})`}>{/* nước dùng khuất sau mép trước của bát */}
      <ellipse cx={0} cy={cy} rx={100 * k} ry={ry * k} fill={day < 0.03 && !mieng ? '#dfdccf' : '#d9a95e'} stroke="#a9793c" strokeWidth={2} />
      {day > 0.03 ? (
        <g transform={`translate(0 ${cy}) scale(${k} ${(k * ry) / 30})`}>
          {[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M ${-74 + Math.abs(i) * 6} ${i * 6} q 18 ${-8} 37 0 t 37 0 t 37 0 t ${30 - Math.abs(i) * 8} 0`} fill="none" stroke="#fdfbf2" strokeWidth={5.5} strokeLinecap="round" />)}
          {day > 0.3 ? [[-34, -6, -12], [8, 4, 8], [40, -8, 22]].map(([x, y, g]) => <g key={x} transform={`translate(${x} ${y}) rotate(${g})`}><path d="M -24 0 Q -20 -11 2 -10 Q 26 -10 24 2 Q 18 11 -4 9 Q -24 10 -24 0 Z" fill="#d98a7c" stroke="#8c4a40" strokeWidth={2} /><path d="M -14 -2 Q 0 -6 14 0" stroke="#f1b9ac" strokeWidth={2.5} fill="none" /></g>) : null}
          {Array.from({length: Math.round(14 * day)}, (_, i) => <ellipse key={i} cx={(random(`h-${i}`) - 0.5) * 130} cy={(random(`hh-${i}`) - 0.5) * 36} rx={4.5} ry={2.6} fill={i % 3 ? '#4f9a4a' : '#86c069'} />)}
        </g>
      ) : null}
      </g>
      {mieng ? <g transform={`translate(8 ${-92 + ry * 0.45}) scale(1 ${ry / 34})`}><path d="M -40 2 q 12 -8 24 0 t 24 0 M -34 9 q 12 -8 24 0 t 18 0" fill="none" stroke="#fdfbf2" strokeWidth={5} strokeLinecap="round" /><path d="M -14 -4 Q -8 -16 14 -14 Q 36 -14 34 -1 Q 28 9 6 7 Q -14 8 -14 -4 Z" fill="#d98a7c" stroke="#8c4a40" strokeWidth={2.5} /></g> : null}
    </g>
  );
};
// Đôi đũa: gốc ở chỗ tay cầm, đầu đũa chúc xuống trái
export const Dua: React.FC<{dai?: number; soi?: boolean}> = ({dai = 150, soi}) => (
  <g>
    {[0, 9].map((d) => <g key={d}><path d={`M ${40 + d} ${-52 + d * 0.4} L ${-dai * 0.62 + d * 0.4} ${dai * 0.78 - d * 0.5}`} stroke={V} strokeWidth={11} strokeLinecap="round" /><path d={`M ${40 + d} ${-52 + d * 0.4} L ${-dai * 0.62 + d * 0.4} ${dai * 0.78 - d * 0.5}`} stroke="#b98148" strokeWidth={6} strokeLinecap="round" /></g>)}
    {soi ? [-12, -4, 4, 12].map((x) => <path key={x} d={`M ${-dai * 0.6 + x} ${dai * 0.7} q -5 18 1 34 t -2 26`} stroke="#fdfbf2" strokeWidth={5} fill="none" strokeLinecap="round" />) : null}
  </g>
);

// ---------------------------------------------------------------- quầy gỗ
const gach = (x0: number, y0: number, n: number, hang: number, w: number, h: number) => Array.from({length: hang}, (_, j) => Array.from({length: n}, (_, i) => <R key={`${i}-${j}`} x={x0 + i * w} y={y0 + j * h} w={w} h={h} f={(i + j) % 2 ? '#9c6740' : '#8f5a36'} n={3} />));
// Nhìn từ ngưỡng cửa: mặt quầy y 640; nồi to bằng cái thúng, chồng bát, bó hành. trao: nồi sôi trào; batDay: ba bát đầy chờ sẵn (4.3)
// can: số bát cạn còn để trên quầy (từ chương 5); con: thêm cái bát con trước ghế 4; day5: bát đầy trước ghế 5; up: muôi úp trên miệng nồi (9.9)
export const QuayTruoc: React.FC<{trao?: boolean; batDay?: number; chong?: boolean; can?: number; con?: boolean; day5?: boolean; up?: boolean}> = ({trao, batDay = 0, chong = true, can = 0, con, day5, up}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {gach(130, 664, 8, 2, 207, 110)}
      <R x={96} y={636} w={1724} h={30} f="#efe3c8" r={6} n={5} />
      {/* nồi nước dùng */}
      <g transform="translate(500 636)">
        {trao ? <g>{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-120 + i * 30} -150 q ${Math.sin(f / 6 + i) * 4} ${40 + (i % 3) * 34} 0 ${60 + (i % 4) * 26}`} stroke="#f6ecd2" strokeWidth={15 + (i % 3) * 4} strokeLinecap="round" fill="none" opacity={0.95} />)}</g> : null}
        <g style={{mixBlendMode: 'normal'}}>
          {!trao ? null : null}
          <path d="M -140 -150 H 140 L 128 -8 Q 0 8 -128 -8 Z" fill="#9aa3ab" stroke={V} strokeWidth={5} />
          <R x={-168} y={-118} w={30} h={20} f="#7c8088" r={8} /><R x={138} y={-118} w={30} h={20} f="#7c8088" r={8} />
          <path d="M -108 -126 L -100 -24" stroke="#fff" strokeWidth={14} opacity={0.28} strokeLinecap="round" />
          <ellipse cx={0} cy={-150} rx={142} ry={26} fill="#c9d0d5" stroke={V} strokeWidth={5} /><ellipse cx={0} cy={-148} rx={124} ry={19} fill="#d9a95e" stroke="#8a5a34" strokeWidth={3} />
          {Array.from({length: trao ? 16 : 8}, (_, i) => { const t = ((f * (trao ? 2.4 : 1) + i * 13) % 40) / 40; return <ellipse key={i} cx={(random(`s-${i}`) - 0.5) * 200} cy={-148 + (random(`sy-${i}`) - 0.5) * 20 - (trao ? 14 * t : 0)} rx={(trao ? 22 : 10) * t + 3} ry={(trao ? 14 : 5) * t + 2} fill="#fbf1d8" stroke="#b98b4a" strokeWidth={2} opacity={1 - t * 0.6} />; })}
          {trao ? Array.from({length: 6}, (_, i) => { const t = ((f * 1.6 + i * 17) % 60) / 60; return <path key={i} d={`M ${-116 + i * 46} -136 v ${30 + 90 * t}`} stroke="#f6ecd2" strokeWidth={16} strokeLinecap="round" opacity={0.95} />; }) : null}
        </g>
      </g>
      {chong ? (
        <g>
          {(can ? [1110] : [1110, 1290]).map((x, k) => Array.from({length: 5 - k}, (_, i) => <P key={`${x}-${i}`} d={`M ${x - 72} ${606 - i * 21} H ${x + 72} L ${x + 48} ${634 - i * 21} H ${x - 48} Z`} f="#fbfaf5" n={4} />))}
          <g transform="translate(1440 634)">{[-26, -16, -6, 6, 16, 26].map((a) => <g key={a}><path d={`M ${a * 0.3} -10 L ${a * 2} -112`} stroke={V} strokeWidth={17} strokeLinecap="round" /><path d={`M ${a * 0.3} -10 L ${a * 2} -112`} stroke={a % 4 ? '#4f9a4a' : '#6cb35e'} strokeWidth={10} strokeLinecap="round" /></g>)}<R x={-20} y={-38} w={40} h={14} f="#c23b30" r={4} n={3} /></g>
        </g>
      ) : null}
      {Array.from({length: batDay}, (_, i) => <g key={i} transform={`translate(${GHE_A[i] + 78} 638) scale(0.62)`}><BatPho /></g>)}
      {Array.from({length: can}, (_, i) => <g key={i} transform={`translate(${GHE_A[i]} 638) scale(0.62)`}><BatPho day={0} /></g>)}
      {con ? <g transform={`translate(${GHE_A[3]} 638) scale(0.36)`}><BatPho day={0} /></g> : null}
      {day5 ? <g transform={`translate(${GHE_A[4] + 40} 638) scale(0.62)`}><BatPho /></g> : null}
      {up ? <g transform="translate(500 478)"><path d="M 40 -8 L 210 -60" stroke={V} strokeWidth={22} strokeLinecap="round" /><path d="M 40 -8 L 210 -60" stroke="#c9d0d5" strokeWidth={12} strokeLinecap="round" /><P d="M -66 10 Q -60 -52 0 -54 Q 60 -52 66 10 Z" f="#c9d0d5" n={5} /></g> : null}
    </g>
  );
};
// Ghế đẩu nhựa đỏ to bằng thật (mặt ghế cao 128), ghế 5 kênh một chân. nguoi ngồi: tu 'ghe', y = sàn - 128
export const CAO_GHE = 128;
const GheDo: React.FC<{kenh?: boolean}> = ({kenh}) => <g transform={kenh ? 'rotate(5)' : undefined}><ellipse cx={0} cy={2} rx={72} ry={9} fill="rgba(0,0,0,0.25)" /><g transform="scale(2.9)"><GheTiHon chan={!kenh} /></g></g>;
export const DayGhe: React.FC<{y?: number; bo?: number[]}> = ({y = 1010, bo = []}) => <g>{GHE_A.map((x, i) => (bo.includes(i) ? null : <g key={x} transform={`translate(${x} ${y})`}><GheDo kenh={i === 4} /></g>))}</g>;
export const GheDoLe: React.FC<{kenh?: boolean}> = ({kenh}) => <GheDo kenh={kenh} />;

// Nhìn từ sau quầy: mặt quầy ở dưới khung, khách ngồi phía bên kia
export const MAT_QUAY = 812;
export const QuaySau: React.FC = () => (
  <g>
    <P d={`M -120 ${MAT_QUAY} H 2040 V 950 H -120 Z`} f="#efe3c8" n={6} />
    <path d={`M -120 ${MAT_QUAY + 12} H 2040`} stroke="#fff" strokeWidth={8} opacity={0.5} />
    <R x={-120} y={950} w={2160} h={220} f="#8f5a36" n={6} />
    {[0, 1].map((j) => <path key={j} d={`M -120 ${1000 + j * 60} H 2040`} stroke={V} strokeWidth={3} opacity={0.5} />)}
  </g>
);

// ---------------------------------------------------------------- người đứng bếp: mũ đầu bếp kéo thấp và tóc mái che hết mắt, chỉ lộ mũi miệng (người dùng chốt 2026-12-17, không làm nhòe mặt).
// doi: 1 thì hình cứ đổi qua lại giữa ba dáng (có mũ, già thấp đầu trần, trẻ cao đầu trần), không dáng nào thấy mắt
const VAI_BEP: VaiPhang = {ten: 'người đứng bếp', da: '#d9a77f', toc: '#2b2930', kieuToc: 'ngan', nam: true, ao: {kieu: 'tapDe', mau: AO_BEP, phu: '#6f93b8'}, quan: {mau: '#3a3d4a'}, giay: 'dep', mauGiay: '#3a2f28'};
const DANG_BEP: {v: VaiPhang; mu: boolean; bieu: [number, BieuCam][]}[] = [
  {v: VAI_BEP, mu: true, bieu: [[0, 'thuong']]},
  {v: {...VAI_BEP, toc: '#b9b9c0', dang: {cao: 0.9, rong: 1.12}}, mu: false, bieu: [[0, 'buon']]},
  {v: {...VAI_BEP, toc: '#3a2a20', dang: {cao: 1.07, rong: 0.9}}, mu: false, bieu: [[0, 'nheNhom']]},
];
export const MaiCheMat: React.FC<{toc: string; mu: boolean}> = ({toc, mu}) => (
  <g>
    <P d="M -106 22 Q -118 -110 0 -114 Q 118 -110 106 22 L 97 44 Q 88 18 78 34 Q 64 44 50 27 Q 36 46 18 31 Q 2 44 -14 28 Q -32 47 -48 28 Q -62 44 -78 33 Q -88 18 -97 44 Z" f={toc} n={5} />
    <path d="M -60 -30 Q -66 0 -62 24 M -24 -40 Q -32 -6 -28 22 M 14 -40 Q 20 -8 16 20 M 52 -32 Q 62 -4 58 22" fill="none" stroke="#000" strokeWidth={4} strokeLinecap="round" opacity={0.28} />
    {mu ? (
      <g>
        <P d="M -94 -62 Q -146 -104 -108 -138 Q -92 -176 -42 -160 Q 0 -188 42 -160 Q 92 -176 108 -138 Q 146 -104 94 -62 Z" f="#fbfaf5" n={5} />
        <path d="M -44 -78 Q -54 -110 -44 -134 M 2 -78 V -146 M 46 -78 Q 58 -108 48 -134" fill="none" stroke="#b9b5a8" strokeWidth={5} strokeLinecap="round" />
        <P d="M -108 -66 Q 0 -88 108 -66 L 110 -18 Q 0 -38 -110 -18 Z" f="#f3f0e6" n={5} />
      </g>
    ) : <path d="M -58 -72 Q -20 -96 26 -92" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.16} />}
  </g>
);
export const DauBep: React.FC<{x?: number; y?: number; s?: number; doi?: number; tayT?: number | Moc; tayP?: number | Moc; camP?: React.ReactNode}> = ({x = 800, y = 812, s = 1.2, doi = 0, tayT = 40, tayP = 46, camP}) => {
  const f = useCurrentFrame();
  const k = doi ? Math.floor(f / 22) % 3 : 0; // cắt thẳng giữa ba dáng, không chồng mờ
  const ve = (i: number) => {
    const {v, mu, bieu} = DANG_BEP[i];
    return (
      <div key={i} style={{position: 'absolute', inset: 0}}>
        <NguoiPhang x={x} y={y} s={s} vai={v} seed="bep" bieu={bieu} tayT={tayT} tayP={tayP} cam={camP ? {P: camP} : undefined} />
        <svg width={1} height={1} style={{position: 'absolute', left: x, top: y + tinhHinh(v, 'dung').face * s, overflow: 'visible'}}><g transform={`scale(${s})`}><MaiCheMat toc={v.toc} mu={mu} /></g></svg>
      </div>
    );
  };
  return <div style={{position: 'absolute', inset: 0}}>{ve(k)}</div>;
};
// Tay người đứng bếp đặt bát xuống từ phía sau quầy (khung nhìn từ sau quầy). vet: thấy mảng da sáng trên mu tay phải
export const TayDatBat: React.FC<{x: number; dat?: number; rut?: number; s?: number}> = ({x, dat = 12, rut = 40, s = 0.5}) => {
  const f = useCurrentFrame();
  const p = tienDo(f, dat - 12, dat), q = tienDo(f, rut, rut + 16);
  const y = 1240 - 330 * p;
  return (
    <>
      <Svg><g transform={`translate(${x} ${p < 1 ? y : 910})`}><BatPho /></g></Svg>
      {q < 1 ? <TayTronCan x={x + 118 + 10 * q} y={(p < 1 ? y : 910) - 30 + 420 * q} s={s} xoay={-12} da={DA_BO} mauTay={AO_BEP} tuDuoi seed="bep-dat" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- khách ngồi ăn (khung nhìn từ sau quầy). Tay và bát vẽ đè trên quầy.
// nhip: số khung một lần gắp; day: mốc lượng phở còn; hup: từ khung nào thì bưng bát lên húp
export type Khach = {x: number; da: string; tay: string; ngan?: boolean; day?: [number, number][]; nhip?: number; hup?: number; het?: number; dung?: boolean};
export const KhachAn: React.FC<{ds: Khach[]}> = ({ds}) => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <clipPath id="sau-quay"><rect x={-200} y={-200} width={2400} height={200 + MAT_QUAY - 3} /></clipPath>{/* tay khuất sau mặt quầy */}
      {ds.map((k, i) => {
        const day = k.day ? interpolate(f, k.day.map((d) => d[0]), k.day.map((d) => d[1]), clamp) : 1;
        const n = k.nhip ?? 40, ph = (((f + i * 11) % n) / n), len = k.dung ? 0 : Math.max(0, Math.sin(ph * Math.PI * 2)) ** 0.7;
        const h = k.hup === undefined ? 0 : tienDo(f, k.hup, k.hup + 10) * (k.het === undefined ? 1 : 1 - tienDo(f, k.het, k.het + 10));
        const by = 910 - 165 * h, mix = (a: number, b: number) => a + (b - a) * len;
        // vai, khuỷu, cổ tay: hai đoạn nối nhau, bàn tay ở trên miệng bát, không vắt xuống dưới
        const tayA = (b: number, ex: number, ey: number, hx: number, hy: number) => {
          const d = `M ${k.x + b * 82} 750 L ${k.x + b * ex} ${ey} L ${k.x + b * hx} ${hy}`, cang = `M ${k.x + b * ex} ${ey} L ${k.x + b * hx} ${hy}`;
          return <><g clipPath="url(#sau-quay)"><path d={d} fill="none" stroke={V} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={k.tay} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" />{k.ngan ? <path d={cang} fill="none" stroke={k.da} strokeWidth={32} strokeLinecap="round" /> : null}<circle cx={k.x + b * 73} cy={753} r={18} fill={k.tay} /></g><circle cx={k.x + b * hx} cy={hy} r={21} fill={k.da} stroke={V} strokeWidth={5} /></>;
        };
        const hx = mix(98, 104), hy = mix(752, 646), tx = mix(14, 8), ty = mix(822 + 10 * (1 - day), 696), co = len > 0.25 && day > 0.1;
        const ux = (hx - tx) / Math.hypot(hx - tx, hy - ty), uy = (hy - ty) / Math.hypot(hx - tx, hy - ty);
        return (
          <g key={k.x}>
            {h > 0 ? null : tayA(1, mix(124, 150), mix(850, 770), hx, hy)}
            <g transform={`translate(${k.x} ${by}) rotate(${-8 * h}) scale(${1 + 0.06 * h})`}><BatPho day={h > 0 ? Math.min(day, 0.3 * (1 - h)) : day} mieng={day <= 0.06 && day > 0.01 && h === 0} /></g>
            {h > 0 ? <>{tayA(-1, 150, 806 - 20 * h, 94, by - 46)}{tayA(1, 150, 806 - 20 * h, 94, by - 46)}</> : (
              <>
                {co ? [-9, -2, 5, 12].map((o) => <path key={o} d={`M ${k.x + tx + o} ${ty} q -4 ${(816 - ty) * 0.3} 1 ${(816 - ty) * 0.55} t 0 ${(816 - ty) * 0.45}`} stroke="#fdfbf2" strokeWidth={5} fill="none" strokeLinecap="round" />) : null}
                {[0, 8].map((o) => <g key={o}>{[[10, V], [5.5, '#b98148']].map(([w, c]) => <path key={c} d={`M ${k.x + hx + ux * 52 + o * 0.9} ${hy + uy * 52 + o * 0.6} L ${k.x + tx + o * 0.4} ${ty}`} stroke={c as string} strokeWidth={w as number} strokeLinecap="round" />)}</g>)}
                <circle cx={k.x + hx} cy={hy} r={21} fill={k.da} stroke={V} strokeWidth={5} />
              </>
            )}
          </g>
        );
      })}
    </Svg>
  );
};

// ---------------------------------------------------------------- cái bóng: gầy như que củi, xám ngoét, hõm mắt tối, miệng há không khép được, nước rỉ đục lờ.
// Gốc giữa chân, cao khoảng 640. cui 0..1 cúi xuống; quay -1..1 đầu quay về phía khe cửa
export const CaiBong: React.FC<{cui?: number | Moc; quay?: number | Moc; seed?: string; mo?: number; nuoc?: boolean}> = ({cui = 0, quay = 0, seed = 'b', mo = 0.93, nuoc = true}) => {
  const f = useCurrentFrame();
  const c = typeof cui === 'number' ? cui : theoMoc(f, cui), q = typeof quay === 'number' ? quay : theoMoc(f, quay);
  const lac = Math.sin(f / 26 + random(seed) * 6) * 2.4;
  const hy = -560 + 96 * c, hx = lac * 2;
  const XAM = '#8b9794', DAM = '#66726f';
  const giot = (k: number) => { const t = ((f * 1.5 + k * 23 + random(`${seed}-${k}`) * 40) % 70) / 70; return <ellipse key={k} cx={(k - 1) * 12 + q * 26} cy={84 + 190 * t * t} rx={5.5} ry={9 + 5 * t} fill="#c9d3c4" stroke="#6f7c76" strokeWidth={2} opacity={t < 0.9 ? 0.95 : 0} />; };
  return (
    <g opacity={mo}>
      {/* thân như que củi */}
      <path d={`M ${hx * 0.5} ${hy + 92} C ${-6 + lac} ${-400 + 60 * c} 6 -330 0 -190 M 0 -190 L -22 0 M 0 -190 L 24 0`} fill="none" stroke={V} strokeWidth={38} strokeLinecap="round" />
      <path d={`M -62 ${-410 + 52 * c} Q 0 ${-440 + 52 * c} 62 ${-410 + 52 * c} M -62 ${-410 + 52 * c} Q -86 -300 -74 -150 M 62 ${-410 + 52 * c} Q 88 -300 76 -150`} fill="none" stroke={V} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${hx * 0.5} ${hy + 92} C ${-6 + lac} ${-400 + 60 * c} 6 -330 0 -190 M 0 -190 L -22 0 M 0 -190 L 24 0`} fill="none" stroke={XAM} strokeWidth={28} strokeLinecap="round" />
      <path d={`M -62 ${-410 + 52 * c} Q 0 ${-440 + 52 * c} 62 ${-410 + 52 * c} M -62 ${-410 + 52 * c} Q -86 -300 -74 -150 M 62 ${-410 + 52 * c} Q 88 -300 76 -150`} fill="none" stroke={XAM} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M -17 ${-372 + 44 * c + i * 30} q 17 12 34 0`} fill="none" stroke={DAM} strokeWidth={5} strokeLinecap="round" />)}
      {[-74, 76].map((x) => <path key={x} d={`M ${x} -150 l -10 34 M ${x} -150 l 1 38 M ${x} -150 l 12 32`} stroke={DAM} strokeWidth={6} strokeLinecap="round" />)}
      {/* đầu dài, hàm trễ như bị vặn gãy */}
      <g transform={`translate(${hx} ${hy}) rotate(${lac * 0.6 + 5 * q})`}>
        <path d="M -62 -24 Q -66 -96 0 -98 Q 66 -96 62 -24 Q 58 24 46 62 Q 40 112 4 112 Q -36 112 -44 64 Q -58 24 -62 -24 Z" fill={XAM} stroke={V} strokeWidth={5} />
        <path d="M 40 -70 Q 56 -20 40 60 Q 34 104 8 106 Q 30 60 34 -10 Z" fill="#000" opacity={0.14} />
        {[-50, -30, -8, 16, 38, 54].map((x, i) => <path key={x} d={`M ${x * 0.7} -94 Q ${x * 1.3} ${-60 + (i % 2) * 14} ${x * 1.18} ${-10 + (i % 3) * 26}`} stroke="#3b4342" strokeWidth={5} fill="none" strokeLinecap="round" />)}
        {[-1, 1].map((b) => <g key={b}><ellipse cx={b * 25 + q * 22} cy={-18} rx={18} ry={22} fill="#171a1c" /><ellipse cx={b * 25 + q * 22} cy={-18} rx={24} ry={28} fill="#171a1c" opacity={0.3} /></g>)}
        <path d={`M ${-21 + q * 24} 34 Q ${q * 24} 18 ${21 + q * 24} 32 Q ${29 + q * 24} 66 ${16 + q * 24} 90 Q ${6 + q * 24} 100 ${-10 + q * 24} 92 Q ${-30 + q * 24} 70 ${-21 + q * 24} 34 Z`} fill="#14090b" stroke={V} strokeWidth={4} />
        {nuoc ? <><path d={`M ${-8 + q * 24} 92 q -4 24 0 ${40 + 8 * Math.sin(f / 9)} M ${8 + q * 24} 94 q 4 16 0 ${26 + 6 * Math.cos(f / 8)}`} stroke="#b9c6b8" strokeWidth={8} strokeLinecap="round" fill="none" />{[0, 1, 2].map(giot)}</> : null}
      </g>
    </g>
  );
};
// Nước từ miệng bóng tràn qua trán, má khách, nhỏ xuống bát. (x, y): đỉnh đầu người ngồi
export const NuocTran: React.FC<{ds: [number, number][]; tu?: number}> = ({ds, tu = 0}) => {
  const f = useCurrentFrame();
  return (
    <Svg mo={interpolate(f, [tu, tu + 20], [0, 1], clamp)}>
      {ds.map(([x, y], i) => (
        <g key={i}>
          {[-74, -34, 10, 52, 84].map((dx, k) => {
            const c = [130, 64, 176, 92, 148][k], d = `M ${x + dx * 0.35} ${y - 6} C ${x + dx * 0.9} ${y + 20} ${x + dx + 10} ${y + c * 0.5} ${x + dx - 4} ${y + c * 0.7} T ${x + dx + (k % 2 ? 6 : -5)} ${y + 40 + c}`;
            return <g key={k}><path d={d} fill="none" stroke="#a9bdb8" strokeWidth={[20, 12, 24, 14, 18][k]} strokeLinecap="round" opacity={0.5} /><path d={d} pathLength={100} fill="none" stroke="#e6efe6" strokeWidth={[9, 6, 11, 6, 8][k]} strokeLinecap="round" strokeDasharray="16 84" strokeDashoffset={-((f * 1.6 + k * 31) % 100)} opacity={0.75} /></g>;
          })}
          {[0, 1, 2, 3].map((k) => { const t = ((f * 1.6 + k * 19 + i * 7) % 60) / 60; return <ellipse key={k} cx={x - 60 + k * 42} cy={y + 190 + 130 * t * t} rx={6} ry={10} fill="#cbd6c8" stroke="#6f7c76" strokeWidth={2} opacity={t < 0.92 ? 0.95 : 0} />; })}
        </g>
      ))}
    </Svg>
  );
};

// ---------------------------------------------------------------- khung chia đôi dạy luật cửa: TRÁI là quán, PHẢI là kho.
// moc: [thời điểm, bên đang mở]; null: cả hai đóng
export const ChiaDoi: React.FC<{moc: [Tg, 'T' | 'P' | null][]; nhan?: boolean}> = ({moc, nhan = true}) => {
  const f = useCurrentFrame();
  const {at} = useNhip();
  const ds = moc.map(([t, b]) => [at(t), b] as const).sort((a, b) => a[0] - b[0]);
  const mo = (ben: 'T' | 'P') => ds.reduce((v, [t, b]) => (f < t ? v : v + ((b === ben ? 1 : 0) - v) * tienDo(f, t, t + 7)), 0);
  const o = (ben: 'T' | 'P') => {
    const m = mo(ben), x0 = ben === 'T' ? 40 : 980, nx = ben === 'T' ? 250 : 650;
    return (
      <g key={ben}>
        <clipPath id={`cd-${ben}`}><rect x={x0} y={40} width={900} height={1000} rx={14} /></clipPath>
        <g clipPath={`url(#cd-${ben})`}>
          <rect x={x0} y={40} width={900} height={1000} fill="#d9cfb4" /><rect x={x0} y={820} width={900} height={220} fill="#a58f74" />
          <g transform={`translate(${x0 + 160} 130)`}>
            <clipPath id={`cdo-${ben}`}><rect x={0} y={0} width={580} height={700} /></clipPath>
            <rect x={-26} y={-26} width={632} height={726} fill="#8a5a34" stroke={V} strokeWidth={7} />
            <g clipPath={`url(#cdo-${ben})`}><g transform="translate(0 -20)">{ben === 'T' ? <><OQuan /><g transform="translate(-130 -40) scale(0.8)"><QuayTruoc /><DayGhe y={960} /></g></> : <OKho />}</g></g>
            <g transform={`translate(${290 - 0} 700)`}><CanhCuaReu w={580} h={700} mo={m} /></g>
          </g>
        </g>
        <rect x={x0} y={40} width={900} height={1000} rx={14} fill="#0b0d16" opacity={0.5 * (1 - m)} />
        <rect x={x0} y={40} width={900} height={1000} rx={14} fill="none" stroke={m > 0.5 ? (ben === 'T' ? '#ffc24a' : '#c9cfd3') : V} strokeWidth={m > 0.5 ? 14 : 9} />
        {nhan ? <text x={x0 + 450} y={112} textAnchor="middle" fontFamily={CHU} fontWeight={900} fontSize={62} fill={ben === 'T' ? '#ffd978' : '#f1efe8'} stroke={V} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">{ben === 'T' ? 'TAY TRÁI' : 'TAY PHẢI'}</text> : null}
        <g opacity={0}>{nx}</g>
      </g>
    );
  };
  return (
    <>
      <Svg><rect width={1920} height={1080} fill="#14131b" />{o('T')}{o('P')}</Svg>
      <TayTronCan x={300 + 60 * mo('T')} y={940 - 60 * mo('T')} s={0.62} xoay={28} da={DA_THU} mauTay={AO_THU} tuDuoi seed="cd-t" />
      <TayTronCan x={1620 - 60 * mo('P')} y={940 - 60 * mo('P')} s={0.62} xoay={-28} da={DA_THU} mauTay={AO_THU} tuDuoi seed="cd-p" />
    </>
  );
};

// ---------------------------------------------------------------- cận bát còn miếng cuối: đũa sắp gắp thì tay sau quầy nhấc bát đi (nhac: khung), hoặc gắp nốt (gap: khung)
export const CanMiengCuoi: React.FC<{nhac?: number; gap?: number; day?: [number, number][]; vet?: boolean; da?: string; mauTay?: string; khoi?: boolean; dat?: number; dua?: boolean}> = ({nhac, gap, day = [[0, 0.03]], vet, da = '#e3b48c', mauTay = '#8a6a58', khoi, dat, dua = true}) => {
  const f = useCurrentFrame();
  const n = nhac === undefined ? 0 : tienDo(f, nhac, nhac + 20), g = gap === undefined ? 0 : tienDo(f, gap - 14, gap), l = gap === undefined ? 0 : tienDo(f, gap + 6, gap + 26);
  const d = dat === undefined ? 1 : tienDo(f, dat - 14, dat);
  const muc = day.length > 1 ? interpolate(f, day.map((x) => x[0]), day.map((x) => x[1]), clamp) : day[0][1];
  const by = 930 - 620 * n - 700 * (1 - d), bx = 960 + 90 * n;
  const con = muc <= 0.06 && l < 0.15;
  const gat = dua && muc > 0.06 ? Math.max(0, Math.sin(f / 5)) * 90 : 0;
  const hx = 1262 - 20 * g + 60 * l + Math.sin(f / 15) * 6, hy = 388 - 22 * g - 350 * l - gat; // đầu đũa ở (hx - 242, hy + 305): trong lòng bát, trên mặt nước dùng
  return (
    <>
      <Svg>
        <g style={{filter: 'blur(5px)'}}>
          <rect x={-200} y={-200} width={2320} height={800} fill="#e3bd5c" />
          {[-60, 110, 280].map((y, j) => <path key={y} d={`M -200 ${y} H 2120 ${[0, 1, 2, 3, 4, 5, 6].map((i) => `M ${-100 + i * 350 + (j % 2) * 175} ${y} v 170`).join(' ')}`} stroke="#c79c3f" strokeWidth={6} fill="none" opacity={0.55} />)}
          <rect x={-200} y={450} width={2320} height={260} fill="#87a084" /><path d="M -200 450 H 2120" stroke={V} strokeWidth={5} opacity={0.5} />
        </g>
        <rect x={-200} y={690} width={2320} height={600} fill="#efe3c8" /><path d="M -200 690 H 2120" stroke={V} strokeWidth={8} /><path d="M -200 708 H 2120" stroke="#fff" strokeWidth={10} opacity={0.5} />
        <ellipse cx={960} cy={930} rx={300 * (1 - 0.5 * n)} ry={36} fill="rgba(60,40,20,0.35)" />
        <g transform={`translate(${bx} ${by}) scale(4.2)`}><BatPho day={Math.max(muc, 0)} mieng={con} ry={54} /></g>
      </Svg>
      {khoi ? <HoiNuoc x={960} y={560} cao={520} day={0.5} s={1.5} /> : null}
      {n > 0 || dat !== undefined ? (
        <>
          <TayTronCan x={bx + 400} y={by - 270} s={0.86} xoay={-28} da={DA_BO} mauTay={AO_BEP} seed="bep-nhac" />
          {vet ? <Svg><g transform={`translate(${bx + 400} ${by - 270}) rotate(-10)`}><VetBong s={0.9} /></g></Svg> : null}
        </>
      ) : null}
      {dua ? <><Svg><g transform={`translate(${hx} ${hy}) scale(2.3)`}><Dua dai={170} soi={muc > 0.06 && gat > 20} />{l > 0.02 ? <path transform="translate(-106 132)" d="M -14 -4 Q -8 -16 14 -14 Q 36 -14 34 -1 Q 28 9 6 7 Q -14 8 -14 -4 Z" fill="#d98a7c" stroke="#8c4a40" strokeWidth={2.5} /> : null}</g></Svg>
        <TayTronCan x={hx + 40} y={hy - 60} s={0.6} xoay={-52} da={da} mauTay={mauTay} tuDuoi seed="dua-can" /></> : null}
    </>
  );
};
// Bát thả vào chậu nước rửa
export const ChauRua: React.FC = () => {
  const f = useCurrentFrame(), p = tienDo(f, 2, 18), g = tienDo(f, 18, 60);
  return (
    <>
      <Svg>
        <rect width={1920} height={1080} fill="#87a084" /><rect y={760} width={1920} height={320} fill="#6f8a6d" />
        <ellipse cx={960} cy={900} rx={560} ry={60} fill="rgba(0,0,0,0.3)" />
        <P d="M 420 520 Q 440 900 620 920 H 1300 Q 1480 900 1500 520 Z" f="#9aa3ab" n={9} /><ellipse cx={960} cy={520} rx={540} ry={130} fill="#c9d0d5" stroke={V} strokeWidth={9} /><ellipse cx={960} cy={540} rx={490} ry={104} fill="#9fc0c9" />
        {[0.4, 0.7, 1].map((k) => <ellipse key={k} cx={960} cy={545} rx={470 * k * g} ry={98 * k * g} fill="none" stroke="#e9f4f5" strokeWidth={7} opacity={1 - g} />)}
        <g transform={`translate(960 ${640 - 420 * (1 - p)}) rotate(${-14 * p}) scale(1.7)`}><BatPho day={0} ry={40} /></g>
        <path d="M 470 560 Q 960 720 1450 560 Q 1440 650 1380 700 Q 960 800 540 700 Q 480 650 470 560 Z" fill="#9fc0c9" opacity={0.78} />
        {[[650, 600], [820, 660], [1180, 650], [1320, 590]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={15 + (i % 2) * 9} fill="#eef7f7" opacity={0.75} stroke="#7d9aa0" strokeWidth={3} />)}
      </Svg>
      {p < 1 || f < 30 ? <TayTronCan x={1190} y={600 - 420 * (1 - p) - 500 * tienDo(f, 20, 34)} s={0.7} xoay={-20} da={DA_BO} mauTay={AO_BEP} seed="tha-bat" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- đồ lặt vặt
// Mâm cơm nhà: bàn, đĩa đậu rán, rau luộc, bát canh, ba bát cơm. Gốc giữa chân bàn, vẽ đè lên người ngồi.
export const BanCom: React.FC = () => (
  <g>
    <R x={-430} y={-190} w={32} h={190} f="#5e3d24" /><R x={398} y={-190} w={32} h={190} f="#5e3d24" />
    <P d="M -470 -262 H 470 L 500 -186 H -500 Z" f="#a8764a" n={5} /><R x={-500} y={-188} w={1000} h={26} f="#8a5a34" n={5} />
    <g transform="translate(0 -222)"><ellipse cx={0} cy={4} rx={118} ry={24} fill="#fbfaf5" stroke={V} strokeWidth={4} />{[[-62, 0], [-22, 4], [20, 2], [60, 0], [-42, -15], [0, -14], [42, -15], [-14, -30], [22, -30]].map(([x, y], i) => <g key={i}><R x={x - 21} y={y - 18} w={42} h={21} f="#d99a3e" r={4} n={3} /><rect x={x - 17} y={y - 16} width={34} height={6} rx={3} fill="#f3cf86" /></g>)}</g>
    <g transform="translate(-226 -218)"><ellipse cx={0} cy={4} rx={84} ry={19} fill="#fbfaf5" stroke={V} strokeWidth={4} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-56 + i * 13} 4 q ${(i % 3) * 8 - 8} -26 ${20 - (i % 4) * 11} -32`} stroke={i % 2 ? '#4f8a3f' : '#6da654'} strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>
    <g transform="translate(228 -198) scale(0.62)"><P d="M -100 -60 Q -86 8 -38 10 H 38 Q 86 8 100 -60 Z" f="#f3efe2" /><ellipse cx={0} cy={-60} rx={100} ry={24} fill="#b7c98a" stroke={V} strokeWidth={5} /></g>
    {[-380, 380].map((x) => <g key={x} transform={`translate(${x} -206) scale(0.5)`}><P d="M -78 -60 Q -66 6 -30 8 H 30 Q 66 6 78 -60 Z" f="#fbfaf5" n={6} /><path d="M -70 -60 Q -40 -104 0 -100 Q 46 -104 70 -60 Z" fill="#fff" stroke={V} strokeWidth={6} /></g>)}
  </g>
);
// Cận đĩa đậu: tay mẹ gắp một miếng thả vào bát của Thư
export const GapDau: React.FC<{da: string; mauTay: string}> = ({da, mauTay}) => {
  const f = useCurrentFrame();
  const p = tienDo(f, 10, 46), tha = tienDo(f, 46, 54), x = 620 + 620 * p, y = 520 - Math.sin(p * Math.PI) * 150;
  const dau = (a: number, b: number, k: string) => <g key={k} transform={`translate(${a} ${b})`}><R x={-74} y={-44} w={148} h={78} f="#d99a3e" r={12} n={6} /><rect x={-60} y={-36} width={120} height={20} rx={9} fill="#f3cf86" /></g>;
  return (
    <>
      <Svg>
        <rect width={1920} height={1080} fill="#a8764a" /><path d="M 0 260 H 1920 M 0 560 H 1920 M 0 860 H 1920" stroke="#7a5230" strokeWidth={5} opacity={0.5} />
        <ellipse cx={540} cy={760} rx={430} ry={130} fill="rgba(0,0,0,0.25)" /><ellipse cx={540} cy={730} rx={420} ry={128} fill="#fbfaf5" stroke={V} strokeWidth={8} /><ellipse cx={540} cy={724} rx={340} ry={92} fill="none" stroke="#4a7aa8" strokeWidth={6} />
        {[[360, 720], [540, 750], [710, 720], [450, 660], [630, 662]].map(([a, b]) => dau(a, b, `${a}`))}
        <g transform="translate(1330 890) scale(2.5)"><P d="M -100 -92 Q -92 -12 -38 -8 H 38 Q 92 -12 100 -92 Z" f="#fbfaf5" /><path d="M -90 -62 Q 0 -38 90 -62" fill="none" stroke="#c2554a" strokeWidth={5} /><path d="M -94 -92 Q -60 -138 0 -134 Q 60 -138 94 -92 Q 0 -66 -94 -92 Z" fill="#fffdf6" stroke={V} strokeWidth={4} /></g>
        {dau(p < 1 ? x - 60 : 1250, p < 1 ? y + 60 : 560 + 10 * tha, 'gap')}
        <g transform={`translate(${x + 120 + 160 * tha} ${y - 130 - 150 * tha}) scale(2)`}><Dua dai={130} /></g>
      </Svg>
      <TayTronCan x={x + 170 + 160 * tha} y={y - 190 - 150 * tha} s={0.6} xoay={-40} da={da} mauTay={mauTay} tuDuoi seed="me-gap" />
    </>
  );
};
// Áo sơ mi đàn ông kẻ ô xanh: gốc giữa cổ áo, rộng 300
export const SoMiKe: React.FC<{id?: string}> = ({id = 'smk'}) => {
  const d = 'M -44 -6 L -118 20 L -176 132 L -120 160 L -98 112 L -100 330 H 100 L 98 112 L 120 160 L 176 132 L 118 20 L 44 -6 Q 0 26 -44 -6 Z';
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <P d={d} f="#8fb0cf" n={6} />
      <g clipPath={`url(#${id})`}>
        {Array.from({length: 15}, (_, i) => <path key={i} d={`M ${-190 + i * 27} -20 V 340`} stroke={i % 2 ? '#3f6790' : '#dbe7f1'} strokeWidth={i % 2 ? 8 : 4} opacity={0.75} />)}
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M -190 ${i * 27} H 190`} stroke={i % 2 ? '#3f6790' : '#dbe7f1'} strokeWidth={i % 2 ? 8 : 4} opacity={0.6} />)}
      </g>
      <path d="M 0 14 V 330" stroke={V} strokeWidth={4} />{[60, 120, 180, 240, 300].map((y) => <circle key={y} cx={0} cy={y} r={6} fill="#fbfaf5" stroke={V} strokeWidth={2.5} />)}
      <P d="M -44 -6 L -8 34 L 0 14 L 8 34 L 44 -6 Q 0 14 -44 -6 Z" f="#a9c4dc" n={5} />
      <P d="M 30 96 H 82 V 152 L 56 164 L 30 152 Z" f="none" n={4} />
    </g>
  );
};
// Cận đường khâu: khâu tới (0..nua) rồi tháo chỉ ra, lại khâu
export const KhauAo: React.FC<{da: string; mauTay: string}> = ({da, mauTay}) => {
  const f = useCurrentFrame();
  const t = (f % 150) / 150, p = t < 0.5 ? ease(t * 2) : ease(2 - t * 2), thao = t >= 0.5;
  const n = 14, x = 420 + 1080 * p;
  return (
    <>
      <Svg>
        <rect width={1920} height={1080} fill="#8fb0cf" />
        {Array.from({length: 17}, (_, i) => <path key={i} d={`M ${i * 120} 0 V 1080`} stroke={i % 2 ? '#3f6790' : '#dbe7f1'} strokeWidth={i % 2 ? 36 : 18} opacity={0.7} />)}
        {Array.from({length: 10}, (_, i) => <path key={i} d={`M 0 ${i * 120} H 1920`} stroke={i % 2 ? '#3f6790' : '#dbe7f1'} strokeWidth={i % 2 ? 36 : 18} opacity={0.55} />)}
        <path d="M 0 560 Q 960 530 1920 560" stroke="#22415f" strokeWidth={8} fill="none" /><path d="M 0 576 Q 960 546 1920 576" stroke="#000" strokeWidth={14} opacity={0.14} fill="none" />
        {Array.from({length: n}, (_, i) => { const sx = 420 + (i * 1080) / n; return sx < x - 30 ? <path key={i} d={`M ${sx} 610 l 46 -4`} stroke="#fbfaf5" strokeWidth={12} strokeLinecap="round" /> : null; })}
        <path d={`M ${x - 30} 606 Q ${x + 40} ${thao ? 760 : 520} ${x + 130} 470`} stroke="#fbfaf5" strokeWidth={7} fill="none" />
        <g transform={`translate(${x + 130} 470) rotate(${thao ? -30 : 28})`}><path d="M -84 0 H 74" stroke={V} strokeWidth={14} strokeLinecap="round" /><path d="M -84 0 H 74" stroke="#d6dbe0" strokeWidth={7} strokeLinecap="round" /></g>
      </Svg>
      <TayTronCan x={x + 230} y={440} s={0.74} xoay={-40} da={da} mauTay={mauTay} tuDuoi seed="khau" />
      <TayTronCan x={300} y={820} s={0.8} xoay={30} da={da} mauTay={mauTay} tuDuoi seed="giu-ao" />
    </>
  );
};
// Điện thoại đời cũ: gốc giữa máy, cao 130. sang: màn hình sáng
export const DtCu: React.FC<{sang?: boolean; nap?: boolean}> = ({sang = false, nap = true}) => (
  <g>
    <R x={-30} y={-66} w={60} h={132} f="#3b4654" r={14} n={4} /><R x={-21} y={-52} w={42} h={36} f={sang ? '#b7e08a' : '#20262c'} r={4} n={3} />
    {[0, 1, 2, 3].map((j) => [0, 1, 2].map((i) => <rect key={`${i}${j}`} x={-20 + i * 14} y={-6 + j * 15} width={11} height={9} rx={3} fill="#cfd6dc" />))}
    {nap ? null : <path d="M -30 10 L -8 24 L -22 44" stroke="#cfd6dc" strokeWidth={4} fill="none" />}
  </g>
);
export const DtCam: React.FC = () => <g transform="rotate(8) scale(0.72)"><DtCu /></g>;
// Điện thoại rơi xuống nền gạch, vỡ bung nắp lưng (roi: khung chạm đất)
export const DtRoi: React.FC<{roi?: number}> = ({roi = 12}) => {
  const f = useCurrentFrame(), p = interpolate(f, [0, roi], [0, 1], {...clamp, easing: (t) => t * t}), g = tienDo(f, roi, roi + 16);
  return (
    <Svg>
      <rect width={1920} height={1080} fill="#b9a78c" />{Array.from({length: 6}, (_, j) => Array.from({length: 9}, (_, i) => ((i + j) % 2 ? <rect key={`${i}-${j}`} x={i * 230 - 60} y={j * 200 - 40} width={230} height={200} fill="#a58f74" /> : null)))}
      <ellipse cx={960} cy={680} rx={120 + 160 * p} ry={26 + 30 * p} fill="rgba(0,0,0,0.3)" />
      <g transform={`translate(${940 - 40 * g} ${-260 + 880 * p - Math.sin(g * Math.PI) * 60}) rotate(${-70 + 130 * p + 14 * g}) scale(3.4)`}><DtCu nap={g === 0} /></g>
      {g > 0 ? <><g transform={`translate(${980 + 360 * g} ${620 + 120 * g - Math.sin(g * Math.PI) * 150}) rotate(${150 * g}) scale(3.2)`}><R x={-28} y={-46} w={56} h={92} f="#2c3540" r={12} /></g><g transform={`translate(${920 - 330 * g} ${640 + 160 * g - Math.sin(g * Math.PI) * 110}) rotate(${-110 * g}) scale(3)`}><R x={-19} y={-26} w={38} h={52} f="#d9c27a" r={4} /></g></> : null}
    </Svg>
  );
};
// Túi vải nâu buộc kín miệng (cầm tay, gốc ở nút buộc)
export const TuiVaiBuoc: React.FC = () => <g><P d="M -20 -26 Q 0 -44 20 -26 L 10 2 H -10 Z" f="#8a6a4c" /><P d="M -12 4 Q -70 40 -62 108 Q 0 138 62 108 Q 70 40 12 4 Z" f="#9c7a58" n={5} /><path d="M -14 2 H 14" stroke="#e9dcc0" strokeWidth={8} strokeLinecap="round" /><path d="M -28 44 Q -36 70 -30 96 M 22 40 Q 32 66 26 98" stroke="#6b4a32" strokeWidth={4} fill="none" /></g>;
// Cuộn vải vác tay, gốc giữa
export const CuonVai: React.FC = () => <g transform="rotate(-16)"><R x={-150} y={-34} w={300} h={64} f="#b86a74" r={12} n={5} /><path d="M -110 -14 H 110 M -120 10 H 120" stroke="#8f4a56" strokeWidth={4} /><ellipse cx={150} cy={-2} rx={17} ry={32} fill="#e9d5cf" stroke={V} strokeWidth={5} /><ellipse cx={150} cy={-2} rx={7} ry={14} fill="#8a5a34" /></g>;
export const CuonVaiDung: React.FC = () => <g><R x={-36} y={-280} w={72} h={280} f="#b86a74" r={12} n={5} /><path d="M -14 -250 V -20 M 12 -250 V -20" stroke="#8f4a56" strokeWidth={4} /><ellipse cx={0} cy={-278} rx={36} ry={14} fill="#e9d5cf" stroke={V} strokeWidth={5} /></g>;
export const MoRau: React.FC = () => <g>{[-30, -20, -10, 0, 10, 20, 30].map((a) => <g key={a}><path d={`M 0 0 L ${a * 1.5} 74`} stroke={V} strokeWidth={12} strokeLinecap="round" /><path d={`M 0 0 L ${a * 1.5} 74`} stroke={a % 20 ? '#4f9a4a' : '#79b55f'} strokeWidth={7} strokeLinecap="round" /></g>)}<R x={-13} y={4} w={26} h={12} f="#e9dcc0" r={4} n={3} /></g>;
// Bộ com lê treo móc, gốc ở móc
export const ComLe: React.FC = () => <g><P d="M 0 -4 q 14 -20 0 -26 q -12 0 -10 12" n={5} /><P d="M 0 -4 L -62 22 L -70 164 H 70 L 62 22 Z" f="#3d4254" n={5} /><P d="M -18 6 L 0 74 L 18 6 Z" f="#f2efe6" /><P d="M -5 14 H 5 L 8 60 L 0 72 L -8 60 Z" f="#8f2f36" n={3} /></g>;
export const MocTrong: React.FC = () => <g><P d="M 0 0 q 14 -20 0 -26 q -12 0 -10 12 M 0 0 L -70 34 H 70 Z" n={8} /><path d="M 0 0 q 14 -20 0 -26 q -12 0 -10 12 M 0 0 L -70 34 H 70 Z" stroke="#b98148" strokeWidth={4} fill="none" /></g>;

// Vở tập viết: mỗi vạch bút chì một người; co: số vạch lúc đầu, them: số vạch viết thêm
export const VoGach: React.FC<{co?: number; them?: number; buoc?: number}> = ({co = 6, them = 9, buoc = 9}) => {
  const f = useCurrentFrame(), tong = co + them, dang = Math.min(tong - 1, co + Math.floor(f / buoc));
  const cho = (i: number): [number, number] => [470 + Math.floor(i / 5) * 270 - (i >= 20 ? 1080 : 0) + (i % 5) * 46, i >= 20 ? 720 : 360];
  const [tx, ty] = cho(dang);
  return (
    <>
      <Svg>
        <rect width={1920} height={1080} fill="#7e6a50" /><g transform="rotate(-2 960 540)"><R x={300} y={110} w={1300} h={900} f="#f7f3e6" n={8} r={6} />
          {Array.from({length: 13}, (_, i) => <path key={i} d={`M 304 ${190 + i * 62} H 1596`} stroke="#a9c3dd" strokeWidth={3} />)}<path d="M 420 114 V 1006" stroke="#d98a8a" strokeWidth={4} />
          {Array.from({length: tong}, (_, i) => { const p = i < co ? 1 : tienDo(f, (i - co) * buoc, (i - co) * buoc + 6); const [x, y] = cho(i); return p > 0 ? <path key={i} d={i % 5 === 4 ? `M ${x - 200} ${y + 120} L ${x - 200 + 190 * p} ${y + 120 - 110 * p}` : `M ${x + (i % 3) * 3} ${y} l ${(i % 2) * 6 - 3} ${140 * p}`} stroke="#4a4a52" strokeWidth={10} strokeLinecap="round" /> : null; })}
        </g>
        <g transform={`translate(${tx + 8} ${ty + 120}) rotate(40)`}><R x={-12} y={-230} w={24} h={206} f="#e0b03c" n={5} /><P d="M -12 -26 L 0 0 L 12 -26 Z" f="#f0c9a0" /></g>
      </Svg>
      <TayTronCan x={tx + 118} y={ty + 18} s={0.6} xoay={-28} da={DA_THU} mauTay={AO_THU} tuDuoi seed="thu-gach" />
    </>
  );
};
// Vòng tròn đỏ nét run quanh ngày 20 (đặt trong hệ tọa độ của ToLich)
export const VongDo: React.FC<{tu?: number}> = ({tu}) => {
  const f = useCurrentFrame(), p = tu === undefined ? 1 : tienDo(f, tu, tu + 24);
  const x = -228 + (19 % 7) * 76, y = -140 + 2 * 92;
  const d = Array.from({length: 40}, (_, i) => { const a = (i / 39) * Math.PI * 2.15 - 1.4, r = 40 + (random(`vd-${i}`) - 0.5) * 8 + i * 0.12; return `${i ? 'L' : 'M'} ${x + Math.cos(a) * r * 1.02} ${y + Math.sin(a) * r * 0.86}`; }).join(' ');
  return <path d={d} pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - p)} fill="none" stroke="#c4161a" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />;
};

// Đồng hồ treo tường phóng to; gio: mốc [thời điểm, số giờ (thập phân)]. boong: rung nhẹ theo tiếng điểm
export const DongHoCan: React.FC<{gio: [Tg, number][]; boong?: boolean}> = ({gio, boong}) => {
  const f = useCurrentFrame();
  const {at} = useNhip();
  const ds = gio.map(([t, g]) => [at(t), g] as [number, number]).sort((a, b) => a[0] - b[0]);
  const g = ds.length > 1 ? interpolate(f, ds.map((d) => d[0]), ds.map((d) => d[1]), clamp) : ds[0][1];
  const h = ((g % 12) + 12) % 12, ph = boong ? f % 24 : 99;
  return (
    <Svg>
      <rect width={1920} height={1080} fill="#d9cfb4" /><path d="M 300 0 q 20 160 -30 300 t 20 260" stroke="#a99d80" strokeWidth={5} fill="none" opacity={0.6} />
      <circle cx={978} cy={562} r={410} fill="rgba(0,0,0,0.2)" /><circle cx={960} cy={540} r={412} fill="#7a4e2c" stroke={V} strokeWidth={10} />
      <g transform={`translate(960 540) rotate(${ph < 14 ? Math.sin(ph * 1.6) * 0.7 * (1 - ph / 14) : 0})`}><MatDongHoCan h={Math.floor(h)} p={(h - Math.floor(h)) * 60} /></g>
      {boong ? [0, 1, 2].map((k) => { const t = (f % 24) / 24; return <circle key={k} cx={960} cy={540} r={430 + k * 46 + 70 * t} fill="none" stroke="#fff6dc" strokeWidth={8} opacity={0.5 * (1 - t) * (1 - k * 0.25)} />; }) : null}
    </Svg>
  );
};

// Vòi nước công cộng: trụ xi măng, vòi đồng, nước chảy, vũng loang. Gốc giữa chân trụ; nước rơi lệch trái
export const VoiCong: React.FC<{loang?: number}> = ({loang = 1}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <ellipse cx={-110} cy={14} rx={190 + 120 * loang} ry={26 + 20 * loang} fill="#8fb4c4" stroke="#5f8796" strokeWidth={4} opacity={0.9} /><ellipse cx={-110} cy={12} rx={(60 + (f * 2) % 130)} ry={(60 + (f * 2) % 130) * 0.15} fill="none" stroke="#e6f3f6" strokeWidth={4} opacity={1 - ((f * 2) % 130) / 130} />
      <R x={-46} y={-260} w={92} h={260} f="#a9a598" n={5} r={6} /><R x={-58} y={-276} w={116} h={24} f="#c2beb0" n={5} r={5} />
      <P d="M -44 -206 H -96 Q -116 -206 -116 -184 V -168 H -92 V -180 H -44 Z" f="#b08a3e" n={5} /><R x={-82} y={-238} w={14} h={34} f="#b08a3e" /><R x={-100} y={-246} w={50} h={13} f="#c23b30" r={5} />
      <path d={`M -104 -166 Q ${-106 + Math.sin(f / 3) * 2} -80 -104 8`} stroke="#5f8796" strokeWidth={20} fill="none" strokeLinecap="round" /><path d={`M -104 -166 Q ${-106 + Math.sin(f / 3) * 2} -80 -104 8`} stroke="#cfe6ee" strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray="40 8" strokeDashoffset={-f * 9} />
    </g>
  );
};
// Sạp rau: hai mẹt rau trên thùng gỗ, cái cân. Gốc giữa chân
export const SapRau: React.FC = () => (
  <g>
    <R x={-250} y={-110} w={500} h={110} f="#a8764a" n={5} /><path d="M -250 -56 H 250 M -90 -110 V 0 M 90 -110 V 0" stroke={V} strokeWidth={4} opacity={0.6} />
    {[[-150, '#4f9a4a', '#79b55f'], [20, '#c2554a', '#e08a5a'], [170, '#6da654', '#4f8a3f']].map(([x, a, b], k) => <g key={k} transform={`translate(${x} -112)`}><ellipse cx={0} cy={0} rx={84} ry={20} fill="#c9a45c" stroke={V} strokeWidth={5} />{Array.from({length: 9}, (_, i) => (k === 1 ? <circle key={i} cx={-48 + (i % 5) * 24} cy={-12 - Math.floor(i / 5) * 20} r={15} fill={(i % 2 ? a : b) as string} stroke={V} strokeWidth={3.5} /> : <path key={i} d={`M ${-56 + i * 14} 0 q ${(i % 3) * 10 - 10} -30 ${(i % 4) * 8 - 12} -50`} stroke={(i % 2 ? a : b) as string} strokeWidth={14} strokeLinecap="round" fill="none" />))}</g>)}
  </g>
);
export const XoNuoc: React.FC = () => { const f = useCurrentFrame(); return <g><P d="M -62 -110 L -46 0 H 46 L 62 -110 Z" f="#5f86a8" n={5} /><ellipse cx={0} cy={-110} rx={62} ry={16} fill="#a9cbd8" stroke={V} strokeWidth={5} /><ellipse cx={0} cy={-109} rx={20 + (f % 40)} ry={5 + (f % 40) * 0.2} fill="none" stroke="#eef8fa" strokeWidth={3} opacity={1 - (f % 40) / 40} /><path d="M -60 -112 Q 0 -190 60 -112" stroke={V} strokeWidth={6} fill="none" /></g>; };
// Cận mặt nước phẳng dần; mat: bóng mặt người nhìn xuống (loang). tron: miệng xô, chậu hình tròn
export const MatNuoc: React.FC<{mat?: {da: string; toc: string; mu?: string}; phang?: number; nen?: string; duc?: boolean}> = ({mat, phang, nen = '#5f86a8', duc}) => {
  const f = useCurrentFrame(), s = phang === undefined ? 1 : 1 - tienDo(f, 0, phang);
  return (
    <Svg>
      <rect width={1920} height={1080} fill={nen} /><ellipse cx={960} cy={560} rx={800} ry={470} fill="#000" opacity={0.18} /><ellipse cx={960} cy={540} rx={790} ry={460} fill={duc ? '#9fb4ac' : '#9cc3d1'} stroke={V} strokeWidth={10} />
      {mat ? (
        <g opacity={0.6} transform={`translate(${960 + Math.sin(f / 14) * 14} ${560 + Math.cos(f / 17) * 8}) scale(${1 + 0.02 * Math.sin(f / 9)} ${0.8 + 0.04 * Math.cos(f / 11)})`}>
          {mat.mu ? <path d="M -420 -60 Q 0 -420 420 -60 Z" fill={mat.mu} stroke="#4a5a60" strokeWidth={7} /> : null}
          <ellipse cx={0} cy={40} rx={270} ry={260} fill={mat.da} stroke="#4a5a60" strokeWidth={7} /><path d="M -262 0 Q -240 -230 0 -232 Q 240 -230 262 0 Q 160 -110 0 -110 Q -160 -110 -262 0 Z" fill={mat.toc} />
          <ellipse cx={-96} cy={50} rx={24} ry={30} fill="#1b1a20" /><ellipse cx={96} cy={50} rx={24} ry={30} fill="#1b1a20" /><path d="M -56 170 Q 0 150 56 170" stroke="#4a2c28" strokeWidth={12} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      {[0, 1, 2, 3].map((k) => { const t = ((f + k * 22) % 88) / 88; return <ellipse key={k} cx={960} cy={540} rx={760 * t} ry={440 * t} fill="none" stroke="#f0fafc" strokeWidth={10 * (1 - t) + 2} opacity={(1 - t) * 0.8 * s} />; })}
      <path d="M 420 360 Q 560 250 760 210" stroke="#fff" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.45} />
    </Svg>
  );
};
// Cửa nhà vệ sinh hé, đôi dép để ngoài, vệt nước loang ra từ khe cửa. Không vẽ người.
export const CuaHe: React.FC<{mau?: string; dep?: string; mo?: number; tuong?: string}> = ({mau = '#7d9aa0', dep = '#4a3a2c', mo = 0.28, tuong = '#cfd6c8'}) => {
  const f = useCurrentFrame(), l = tienDo(f, 0, 110);
  const r = mo * 300;
  return (
    <Svg>
      <rect width={1920} height={1080} fill={tuong} /><rect y={840} width={1920} height={240} fill="#9c9484" /><path d="M 0 840 H 1920" stroke={V} strokeWidth={6} />
      {[200, 480, 1440, 1720].map((x) => <path key={x} d={`M ${x} 0 V 840`} stroke="#b2baa9" strokeWidth={5} />)}
      <R x={690} y={110} w={540} h={730} f="#8a5a34" n={8} /><rect x={730} y={150} width={460} height={690} fill="#15171d" stroke={V} strokeWidth={6} />
      <path d={`M ${1190 - r} 600 H 1190 V 840 H ${1190 - r} Z`} fill="#3a4a50" opacity={0.5} />
      <P d={`M 730 150 H ${1190 - r} L ${1190 - r - 26} 872 L 730 840 Z`} f={mau} n={7} /><circle cx={1190 - r - 62} cy={520} r={20} fill="#b08a3e" stroke={V} strokeWidth={5} />
      <path d={`M ${1190 - r} 846 Q 1250 ${870} ${1200 + 160 * l} ${910 + 40 * l} Q ${1100} ${980 + 60 * l} ${1000 - 200 * l} ${930 + 60 * l} Q 1010 870 ${1190 - r - 20} 866 Z`} fill="#a9c6cc" stroke="#6f909a" strokeWidth={5} opacity={0.85} />
      {[[560, 940, -12], [650, 956, 8]].map(([x, y, g]) => <g key={x} transform={`translate(${x} ${y}) rotate(${g}) scale(1.5)`}><ellipse cx={0} cy={0} rx={24} ry={46} fill={dep} stroke={V} strokeWidth={4} /><path d="M -22 -14 Q 0 -34 22 -14 L 18 2 Q 0 -14 -18 2 Z" fill="#c2554a" stroke={V} strokeWidth={3} /></g>)}
    </Svg>
  );
};
// Đám đông quay lưng, một lớp mờ ở tiền cảnh
export const DamDong: React.FC<{y?: number; vai?: string[]; x?: number[]}> = ({y = 1260, vai = ['dv-dan-lang-nam', 'dv-dan-lang-nu', 'dv-ba-cu', 'dv-dan-lang-nam', 'dv-dan-lang-nu'], x = [120, 470, 1340, 1620, 1880]}) => (
  <div style={{position: 'absolute', inset: 0, filter: 'brightness(0.5) saturate(0.7) blur(1.5px)'}}>{vai.map((v, i) => <NguoiPhang key={i} x={x[i]} y={y + (i % 2) * 40} s={1.75} vai={v} lung seed={`dd-${i}`} tayT={8} tayP={i % 3 ? 8 : 70} />)}</div>
);
// Giọt nước rơi từ tóc xuống nền gạch
export const GiotRoi: React.FC = () => {
  const f = useCurrentFrame(), t = (f % 44) / 44, p = Math.min(1, t * 2.2), g = Math.max(0, (t - 0.45) / 0.55);
  return (
    <Svg>
      <rect width={1920} height={1080} fill="#b9a78c" />{Array.from({length: 4}, (_, j) => Array.from({length: 6}, (_, i) => ((i + j) % 2 ? <rect key={`${i}-${j}`} x={i * 360 - 60} y={j * 300 - 40} width={360} height={300} fill="#a58f74" /> : null)))}
      <ellipse cx={960} cy={720} rx={230} ry={70} fill="#8fb0b4" stroke="#5f8084" strokeWidth={6} opacity={0.85} />
      {g > 0 ? [1, 0.6].map((k) => <ellipse key={k} cx={960} cy={720} rx={210 * g * k} ry={64 * g * k} fill="none" stroke="#eef8f8" strokeWidth={8} opacity={1 - g} />) : null}
      {p < 1 ? <path transform={`translate(960 ${-60 + 780 * p * p})`} d="M 0 -60 Q 40 0 0 30 Q -40 0 0 -60 Z" fill="#cbd6c8" stroke={V} strokeWidth={6} /> : null}
      {g > 0 && g < 0.5 ? [-1, 0, 1].map((k) => <circle key={k} cx={960 + k * 130 * g * 2} cy={690 - Math.sin(g * 2 * Math.PI) * (120 - Math.abs(k) * 30)} r={13} fill="#cbd6c8" stroke={V} strokeWidth={4} />) : null}
    </Svg>
  );
};
// Ghế nhựa chặn trước cửa kho
export const GheNhua: React.FC = () => <g><ellipse cx={0} cy={2} rx={76} ry={10} fill="rgba(0,0,0,0.3)" /><P d="M -50 -120 L -66 0 H -44 L -34 -108 M 50 -120 L 66 0 H 44 L 34 -108" f="#3f7fa8" n={5} /><R x={-62} y={-136} w={124} h={26} f="#4f93bd" r={8} n={5} /></g>;

// ---------------------------------------------------------------- chương 2: gia vị nước dùng, hình ảnh người đứng bếp trôi mất, muôi gõ thành nồi
export const GiaVi: React.FC = () => {
  const f = useCurrentFrame();
  const len = (k: number) => Math.sin(f / 20 + k * 1.6) * 16;
  const hien = (k: number) => tienDo(f, k * 24, k * 24 + 12);
  return (
    <>
      <Svg>
        <rect width={1920} height={1080} fill="#c98f3a" /><circle cx={960} cy={560} r={760} fill="#e6b455" /><circle cx={960} cy={560} r={520} fill="#f2cc78" />
        <g opacity={hien(0)} transform={`translate(430 ${430 + len(0)}) rotate(${f * 0.3}) scale(1.7)`}>{Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45})`}><P d="M 0 0 Q -22 -46 0 -104 Q 22 -46 0 0 Z" f="#7a4526" /><ellipse cx={0} cy={-58} rx={7} ry={14} fill="#c9803c" stroke={V} strokeWidth={2.5} /></g>)}<circle cx={0} cy={0} r={12} fill="#5a3018" stroke={V} strokeWidth={3} /></g>
        <g opacity={hien(1)} transform={`translate(850 ${330 + len(1)}) rotate(-20) scale(1.5)`}><P d="M -150 -30 Q -164 0 -150 30 H 150 Q 164 0 150 -30 Z" f="#a5622e" n={5} /><path d="M -140 -8 H 146 M -130 14 H 140" stroke="#6d3c1a" strokeWidth={4} /><ellipse cx={150} cy={0} rx={13} ry={30} fill="#d39a5c" stroke={V} strokeWidth={4} /><path d="M 150 -16 q -8 16 0 30" stroke={V} strokeWidth={4} fill="none" /></g>
        <g opacity={hien(2)} transform={`translate(1370 ${420 + len(2)}) rotate(12) scale(1.7)`}><P d="M -110 16 Q -120 -30 -70 -34 Q -56 -84 -18 -56 Q 4 -44 20 -44 Q 44 -96 78 -60 Q 94 -34 74 -18 Q 130 -6 108 34 Q 60 58 0 44 Q -70 58 -110 16 Z" f="#d8ab62" n={5} /><path d="M -70 -10 q 16 10 34 0 M 10 -16 q 18 12 40 0 M -30 22 q 24 10 50 0" stroke="#9a6f34" strokeWidth={4} fill="none" /><path d="M 60 -56 q 10 -8 16 4" stroke="#4d3018" strokeWidth={9} /></g>
        <g opacity={hien(3)} transform={`translate(960 ${790 + len(3)}) rotate(-8) scale(1.9)`}><P d="M -130 -14 Q -170 -50 -186 -16 Q -214 4 -184 22 Q -172 58 -132 24 H 132 Q 172 58 184 22 Q 214 4 186 -16 Q 170 -50 130 -14 Z" f="#f2ead6" n={5} /><path d="M -110 -2 H 100" stroke="#cbbf9f" strokeWidth={5} /></g>
      </Svg>
      <HoiNuoc x={960} y={960} cao={900} day={0.5} s={2.6} />
    </>
  );
};
// Bọc người đứng bếp: hình trôi tuột xuống như nước chảy qua kẽ tay
export const BepTroi: React.FC<{dai?: number}> = ({dai = 70}) => {
  const f = useCurrentFrame(), p = tienDo(f, 0, dai);
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.95 * p, transformOrigin: '800px 812px', transform: `translateY(${150 * p}px) scaleY(${1 + 0.5 * p})`}}><DauBep doi={1} /></div>;
};
export const MuoiGo: React.FC<{nhip?: number}> = ({nhip = 33}) => {
  const f = useCurrentFrame(), t = (f % nhip) / nhip, g = t < 0.16 ? 1 - t / 0.16 : tienDo(f % nhip, nhip * 0.55, nhip - 1), k = Math.max(0, (t - 0.16) / 0.7);
  return (
    <Svg>
      <rect width={1920} height={1080} fill="#171a26" /><circle cx={960} cy={620} r={620} fill="#3a2f2a" opacity={0.8} />
      <P d="M 560 560 H 1360 L 1320 1120 H 600 Z" f="#7d868e" n={9} /><ellipse cx={960} cy={560} rx={404} ry={92} fill="#a9b2b9" stroke={V} strokeWidth={9} /><ellipse cx={960} cy={566} rx={356} ry={72} fill="#b98d4a" /><path d="M 630 640 L 652 1040" stroke="#fff" strokeWidth={26} opacity={0.2} strokeLinecap="round" />
      {k > 0 && k < 1 ? [0, 1, 2].map((i) => <path key={i} d={`M ${1430 + i * 60 + 60 * k} ${430 - i * 10} q ${40 + i * 16} 110 0 ${220 + i * 20}`} stroke="#ffe6b0" strokeWidth={12} fill="none" strokeLinecap="round" opacity={(1 - k) * 0.9} />) : null}
      <g transform={`translate(1500 250) rotate(${30 * g})`}><path d="M 40 -210 L -70 220" stroke={V} strokeWidth={44} strokeLinecap="round" /><path d="M 40 -210 L -70 220" stroke="#c9d0d5" strokeWidth={28} strokeLinecap="round" /><P d="M -170 210 Q -160 330 -74 330 Q 10 326 24 214 Z" f="#c9d0d5" n={8} /><ellipse cx={-73} cy={212} rx={98} ry={24} fill="#8d969d" stroke={V} strokeWidth={7} /></g>
    </Svg>
  );
};
