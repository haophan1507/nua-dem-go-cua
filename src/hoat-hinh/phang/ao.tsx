// Áo, quần, giày, tay áo của đoàn nét phẳng. Hình học tính một lần từ `dang` và tư thế (tinhHinh),
// chi tiết áo vẽ trong "hệ tọa độ thân": vai ở y = 0, đáy áo thường ở y = 122, rồi giãn theo rong và k.
import React from 'react';
import type {VaiPhang} from './vai';
import {VIEN} from './toc';

export type TuThe = 'dung' | 'ngoi' | 'quy' | 'xom' | 'nam';

export type HinhHoc = {
  cao: number; w: number; chan: number; lw: number; // lw: bề ngang chân
  hip: number; sY: number; bY: number; face: number; // face: tâm mặt
  sw: number; hw: number; k: number;
  dai: boolean; hem: number; loe: number; // áo dài che chân: gấu áo và độ loe
  rach: boolean; // áo cưới cũ: gấu rách răng cưa, rêu bùn, viền vàng
  tu: TuThe;
};

const AO_DAI: VaiPhang['ao']['kieu'][] = ['aoDai', 'caSa'];

export const tinhHinh = (vai: VaiPhang, tu: TuThe): HinhHoc => {
  const d = vai.dang ?? {};
  const cao = d.cao ?? 1, rong = d.rong ?? 1, gu = d.gu ?? 0;
  const chan = 88 * cao;
  const ha = tu === 'ngoi' ? 0.45 * chan : tu === 'quy' ? chan - 34 : tu === 'xom' ? 0.75 * chan : 0;
  const hip = -(chan + 4) + ha;
  const sY = hip - 130 * cao;
  const bY = hip - 8;
  const w = rong * (cao < 1 ? 0.8 + 0.2 * cao : 1); // trẻ con: thân hẹp lại một chút
  const dai = AO_DAI.includes(vai.ao.kieu);
  const hem = tu === 'dung' || tu === 'nam' ? -(4 + 0.32 * chan) : -10; // nằm: chân duỗi thẳng như đứng
  return {
    cao, w, chan, lw: 32 * (0.65 + 0.35 * Math.min(1, cao)), hip, sY, bY, face: sY - 70 + 14 * gu,
    sw: 58 * w, hw: 70 * w, k: (dai ? hem - sY : bY - sY) / 122,
    dai, hem, loe: vai.ao.kieu === 'caSa' ? 1.5 : 1.3, rach: !!vai.ao.cuoi, tu,
  };
};

// Đường viền thân: người thường (đúng như Đồng) hoặc áo dài, cà sa loe xuống gần đất.
// lac: gấu áo dài lắc ngang (hồn ma phập phồng như trong nước); áo cưới cũ có gấu rách răng cưa.
export const thanPath = (g: HinhHoc, lac = 0) => {
  if (!g.dai) {
    const my = (g.sY + g.bY) / 2, b = g.w > 1.2 ? g.hw * (1 + (g.w - 1.2) * 1.2) : 0; // người béo: bụng phình hai bên
    return b ? `M ${-g.sw} ${g.sY} Q 0 ${g.sY - 14} ${g.sw} ${g.sY} Q ${b} ${my} ${g.hw} ${g.bY} Q 0 ${g.bY + 16} ${-g.hw} ${g.bY} Q ${-b} ${my} ${-g.sw} ${g.sY} Z`
      : `M ${-g.sw} ${g.sY} Q 0 ${g.sY - 14} ${g.sw} ${g.sY} L ${g.hw} ${g.bY} Q 0 ${g.bY + 16} ${-g.hw} ${g.bY} Z`;
  }
  const wy = g.bY, my = (wy + g.hem) / 2, hf = g.hw * g.loe;
  let gau = `Q ${lac * 0.8} ${g.hem + 14} ${-hf + lac} ${g.hem}`;
  if (g.rach) {
    const n = 10;
    gau = Array.from({length: n}, (_, i) => {
      const t = (i + 1) / n;
      return `L ${hf * (1 - 2 * t) + lac} ${g.hem + (i % 2 === 0 ? 14 + ((i * 7) % 5) * 3 : 1)}`;
    }).join(' ');
  }
  return `M ${-g.sw} ${g.sY} Q 0 ${g.sY - 14} ${g.sw} ${g.sY} L ${g.hw} ${wy} Q ${g.hw * 1.1 + lac * 0.5} ${my} ${hf + lac} ${g.hem} ${gau} Q ${-g.hw * 1.1 + lac * 0.5} ${my} ${-g.hw} ${wy} Z`;
};

// Chi tiết áo, vẽ trong hệ tọa độ thân; được cắt theo thân nên không tràn ra ngoài
export const ChiTietAo: React.FC<{vai: VaiPhang; g: HinhHoc}> = ({vai, g}) => {
  const {ao, da} = vai;
  const phu = ao.phu;
  const V = {stroke: VIEN, strokeLinejoin: 'round' as const};
  let ct: React.ReactNode = null;
  switch (ao.kieu) {
    case 'aoYem': // yếm: đúng như bản đã duyệt của Đồng
      ct = (
        <g>
          <path d="M -30 2 L -36 18 M 30 2 L 36 18" stroke={VIEN} strokeWidth={4} />
          <path d="M -40 18 L 40 18 L 50 126 Q 0 136 -50 126 Z" fill={phu} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
          <rect x={-34} y={62} width={24} height={22} rx={3} fill="none" stroke="#b9a983" strokeWidth={3} />
          <rect x={10} y={62} width={24} height={22} rx={3} fill="none" stroke="#b9a983" strokeWidth={3} />
          <path d="M -16 94 l 8 -6 l 4 8 Z M 14 106 l 9 2 l -5 7 Z" fill="#c8b48a" />
        </g>
      );
      break;
    case 'baBa':
      ct = (
        <g>
          {phu ? [[-30, 44], [24, 62], [-16, 90], [34, 100], [-42, 72], [12, 36], [-6, 110]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill={phu} opacity={0.85} />) : null}
          <path d="M -17 0 L 0 28 L 17 0" fill={da} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 0 28 L 0 120" stroke={VIEN} strokeWidth={3} opacity={0.5} />
          {[46, 70, 94].map((y) => <circle key={y} cx={0} cy={y} r={3.2} fill={VIEN} opacity={0.65} />)}
        </g>
      );
      break;
    case 'soMi':
      ct = (
        <g>
          <path d="M 0 0 L 0 122" stroke={VIEN} strokeWidth={3} opacity={0.4} />
          {[40, 66, 92].map((y) => <circle key={y} cx={0} cy={y} r={3.2} fill={VIEN} opacity={0.6} />)}
          <rect x={-36} y={46} width={22} height={24} rx={3} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
          {[-1, 1].map((b) => (
            <g key={b}>
              <path d={`M ${b * 17} -2 L ${b * 1} 30 L ${b * 28} 22 Z`} fill={ao.mau} />
              <path d={`M ${b * 17} -2 L ${b * 1} 30 L ${b * 28} 22 Z`} fill="#fff" opacity={0.3} />
              <path d={`M ${b * 17} -2 L ${b * 1} 30 L ${b * 28} 22 Z`} fill="none" strokeWidth={4} {...V} />
            </g>
          ))}
          <path d="M -9 0 L 0 14 L 9 0 Z" fill={da} />
        </g>
      );
      break;
    case 'vest':
      ct = (
        <g>
          <path d="M -22 0 L 0 76 L 22 0 Z" fill={phu ?? '#f1ede4'} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
          {ao.caVat ? (
            <g>
              <path d="M -5 76 L 5 76 L 9 24 L 0 16 L -9 24 Z" fill={ao.caVat} stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
              <path d="M -8 4 L 8 4 L 6 17 L -6 17 Z" fill={ao.caVat} stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
            </g>
          ) : <path d="M -10 0 L 0 16 L 10 0 Z" fill={da} />}
          <path d="M -22 0 L -38 46 L -4 78 M 22 0 L 38 46 L 4 78" fill="none" stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
          {[96, 110].map((y) => <circle key={y} cx={0} cy={y} r={3.4} fill={VIEN} opacity={0.7} />)}
          <path d="M 0 78 L 0 122" stroke={VIEN} strokeWidth={3} opacity={0.5} />
        </g>
      );
      break;
    case 'dongPhuc':
      ct = (
        <g>
          {[-1, 1].map((b) => (
            <g key={b}>
              <path d={`M ${b * 18} -2 L ${b * 2} 32 L ${b * 30} 24 Z`} fill="#e8e6da" stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
              <rect x={b * 40 - 12} y={2} width={24} height={9} rx={2} fill="#3d4630" stroke={VIEN} strokeWidth={3} />
              <rect x={b * 28 - 12} y={42} width={24} height={26} rx={3} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.6} />
              <path d={`M ${b * 28 - 12} 50 L ${b * 28 + 12} 50`} stroke={VIEN} strokeWidth={3} opacity={0.6} />
            </g>
          ))}
          {ao.caVat ? <path d="M -5 74 L 5 74 L 8 30 L 0 24 L -8 30 Z" fill={ao.caVat} stroke={VIEN} strokeWidth={3} strokeLinejoin="round" /> : null}
          <path d="M 0 32 L 0 98" stroke={VIEN} strokeWidth={3} opacity={0.5} />
          <rect x={-66} y={98} width={132} height={13} fill="#2a2420" stroke={VIEN} strokeWidth={4} />
          <rect x={-9} y={96} width={18} height={17} rx={2} fill="#d9b43a" stroke={VIEN} strokeWidth={3} />
        </g>
      );
      break;
    case 'aoDai':
      ct = (
        <g>
          {phu ? <rect x={-9} y={8} width={18} height={116} fill={phu} stroke={VIEN} strokeWidth={3} /> : null}
          <path d="M -16 0 Q 0 12 16 0" fill="none" stroke={VIEN} strokeWidth={4} />
          <path d="M -12 4 Q 24 10 46 30 L 54 118" fill="none" stroke={VIEN} strokeWidth={3} opacity={0.55} />
          {!phu ? <path d="M -22 40 L -26 118 M 24 60 L 28 118 M -4 70 L -6 122" stroke="#000" strokeWidth={4} opacity={0.18} strokeLinecap="round" /> : null}
          <path d="M 0 72 L 0 124" stroke={VIEN} strokeWidth={3} opacity={0.4} />
          {ao.cuoi ? (
            <g>
              {/* áo cưới cũ: rêu bùn hồ ở gấu, viền vàng sờn ở cổ, nẹp giữa và một đường thêu gần gấu */}
              <path d="M 0 12 L 0 122" stroke="#b8923a" strokeWidth={5} opacity={0.85} />
              <path d="M -16 0 Q 0 12 16 0" fill="none" stroke="#b8923a" strokeWidth={6} />
              <path d="M -76 100 Q 0 112 76 100" fill="none" stroke="#b8923a" strokeWidth={5} strokeDasharray="9 7" opacity={0.8} />
              {[[-52, 114, 30, 11], [34, 118, 36, 11], [-8, 108, 22, 8]].map(([x, y, rx, ry], i) => <ellipse key={`r${i}`} cx={x} cy={y} rx={rx} ry={ry} fill="#3f4a2c" opacity={0.6} />)}
              {[[-18, 120, 26, 9], [60, 112, 20, 8], [-70, 106, 18, 7]].map(([x, y, rx, ry], i) => <ellipse key={`b${i}`} cx={x} cy={y} rx={rx} ry={ry} fill="#3d2f22" opacity={0.55} />)}
            </g>
          ) : null}
        </g>
      );
      break;
    case 'caSa':
      ct = (
        <g>
          <path d="M -60 0 L -30 0 L 66 124 L 22 124 Z" fill="#000" opacity={0.16} />
          <path d="M -30 0 L 66 124" stroke={VIEN} strokeWidth={3} opacity={0.6} />
          <path d="M -14 40 L -22 124 M 8 60 L 4 124 M -40 30 L -50 118" stroke={VIEN} strokeWidth={3} opacity={0.3} />
          {Array.from({length: 12}, (_, i) => {
            const t = i / 11, x = -26 * (1 - t) * (1 - t) + 26 * t * t, y = 2 * (1 - t) * (1 - t) + 2 * t * t + 2 * 2 * t * (1 - t) * 60;
            return <circle key={i} cx={x} cy={y} r={4.2} fill={phu} stroke={VIEN} strokeWidth={2} />;
          })}
          <circle cx={0} cy={62} r={6.5} fill={phu} stroke={VIEN} strokeWidth={2.5} />
        </g>
      );
      break;
    case 'thun':
      ct = (
        <g>
          <path d="M -20 0 Q 0 22 20 0" fill={da} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
          <path d="M -20 0 Q 0 22 20 0" fill="none" stroke="#000" strokeWidth={8} opacity={0.12} transform="translate(0 3)" />
          {phu ? <circle cx={0} cy={66} r={15} fill={phu} opacity={0.85} /> : null}
        </g>
      );
      break;
  }
  return (
    <g transform={`translate(0 ${g.sY}) scale(${g.w} ${g.k})`}>{ct}</g>
  );
};

// Ống quần liền (đi bộ, đứng): hình chữ nhật bo góc như bản Đồng; quần ngắn thì nửa dưới màu da
export const ChanThang: React.FC<{ben: 1 | -1; ang: number; vai: VaiPhang; g: HinhHoc}> = ({ben, ang, vai, g}) => {
  const {quan, da} = vai;
  const L = g.chan, lw = g.lw, x0 = -lw / 2;
  const f = quan.kieu === 'sooc' ? 0.5 : quan.kieu === 'xanGau' ? 0.7 : 1;
  const ngan = f < 1;
  return (
    <g transform={`translate(${ben * 24 * g.w} ${g.hip}) rotate(${ang})`}>
      <rect x={x0} y={0} width={lw} height={L} rx={13} fill={ngan ? da : quan.mau} stroke={VIEN} strokeWidth={5} />
      {ngan ? <path d={`M ${x0} 13 Q ${x0} 0 ${x0 + 13} 0 L ${x0 + lw - 13} 0 Q ${x0 + lw} 0 ${x0 + lw} 13 L ${x0 + lw} ${L * f} L ${x0} ${L * f} Z`} fill={quan.mau} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" /> : null}
      <Giay vai={vai} y={L} />
    </g>
  );
};

export const Giay: React.FC<{vai: VaiPhang; y: number; x?: number}> = ({vai, y, x = 4}) => {
  const mau = vai.mauGiay ?? '#1a1716';
  if (vai.giay === 'giay') return <ellipse cx={x} cy={y} rx={24} ry={12} fill={mau} />;
  if (vai.giay === 'dep') {
    return (
      <g>
        <ellipse cx={x} cy={y} rx={23} ry={11} fill={vai.da} stroke={VIEN} strokeWidth={4} />
        <path d={`M ${x - 22} ${y + 7} Q ${x} ${y + 15} ${x + 22} ${y + 7}`} fill="none" stroke={mau} strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  }
  return <ellipse cx={x} cy={y} rx={23} ry={11} fill={vai.da} stroke={VIEN} strokeWidth={4} />;
};

// Chân hai đoạn cho tư thế ngồi, ngồi xổm: đùi từ hông ra gối, cẳng từ gối xuống đất
export const ChanGap: React.FC<{ben: 1 | -1; vai: VaiPhang; g: HinhHoc}> = ({ben, vai, g}) => {
  const {quan, da} = vai;
  const hx = ben * 24 * g.w;
  const xom = g.tu === 'xom';
  const kx = ben * (24 * g.w + (xom ? 44 : 16)), ky = xom ? g.hip - 26 : g.hip + 16;
  const fxx = ben * (24 * g.w + (xom ? 34 : 20)), fy = -4;
  const ngan = quan.kieu === 'sooc' || quan.kieu === 'xanGau';
  const ol = g.lw + 5;
  const seg = (a: number[], b: number[], w: number, c: string) => <path d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" />;
  const dui = [hx, g.hip + 6], goi = [kx, ky], ban = [fxx, fy];
  return (
    <g>
      {seg(dui, goi, ol, VIEN)}{seg(goi, ban, ol, VIEN)}
      {seg(goi, ban, g.lw, ngan ? da : quan.mau)}
      {seg(dui, goi, g.lw, quan.mau)}
      <circle cx={kx} cy={ky} r={g.lw / 2 - 1} fill={quan.mau} />
      <Giay vai={vai} y={fy} x={fxx + 4} />
    </g>
  );
};

// Quỳ: hai đùi thành một hình bầu dục ngang đáy, bàn chân thò hai bên
export const ChanQuy: React.FC<{vai: VaiPhang; g: HinhHoc; truoc?: boolean}> = ({vai, g, truoc}) => {
  if (!truoc) {
    return (
      <g>
        {[-1, 1].map((b) => <Giay key={b} vai={vai} y={-8} x={b * g.hw * 0.62} />)}
      </g>
    );
  }
  // quỳ nhìn thẳng: hai đùi chúc về phía người xem, đầu gối chạm đất
  return (
    <g>
      {[-1, 1].map((b) => <rect key={b} x={b * g.hw * 0.42 - (g.lw + 8) / 2} y={g.hip - 8} width={g.lw + 8} height={-(g.hip - 8)} rx={(g.lw + 8) / 2} fill={vai.quan.mau} stroke={VIEN} strokeWidth={5} />)}
    </g>
  );
};

// Tọa độ tâm bàn tay trong hệ tọa độ thân (trước khi lật `lat`): gốc vai, quay `-ben*(goc+4)`, bàn tay ở cuối tay
export const goiVai = (g: HinhHoc, ben: 1 | -1): [number, number] => [ben * 56 * g.w, g.sY + 10];
export const doDaiTay = (g: HinhHoc) => 106 * g.cao - 2;
export const toaDoTay = (g: HinhHoc, ben: 1 | -1, goc: number): [number, number] => {
  const [sx, sy] = goiVai(g, ben);
  const th = (-ben * (goc + 4) * Math.PI) / 180, L = doDaiTay(g);
  return [sx - L * Math.sin(th), sy + L * Math.cos(th)];
};

// Tay áo: dài, ngắn (nửa tay còn lại màu da), rộng (áo thụng, cà sa; bàn tay thò ra).
// cam: đồ cầm, vẽ sau cùng (trên bàn tay và tay áo), gốc (0,0) đúng ở điểm cầm.
// Mặc định đồ giữ thẳng đứng: xoay ngược góc tay. xoayTheoTay: đồ xoay cùng tay.
// lat: cả người bị lật scale(-1 1); đồ được lật ngược lại ngay tại điểm cầm nên chữ trên đồ không bao giờ thành chữ ngược
// (đồ vẫn đúng chiều như khi không lật; góc xoay của tay thì tự phản chiếu theo người).
export const TayAo: React.FC<{ben: 1 | -1; goc: number; vai: VaiPhang; g: HinhHoc; cam?: React.ReactNode; xoayTheoTay?: boolean; lat?: boolean}> = ({ben, goc, vai, g, cam, xoayTheoTay, lat}) => {
  const {ao, da} = vai;
  const La = 106 * g.cao;
  const hr = 12 + 4 * Math.min(1, g.cao);
  const rong = ao.tayRong || ao.kieu === 'caSa';
  return (
    <g transform={`translate(${ben * 56 * g.w} ${g.sY + 10}) rotate(${-ben * (goc + 4)})`}>
      {ao.tayNgan ? (
        <>
          <rect x={-12} y={-8} width={24} height={La} rx={12} fill={da} stroke={VIEN} strokeWidth={5} />
          <rect x={-15} y={-8} width={30} height={La * 0.46} rx={15} fill={ao.mau} stroke={VIEN} strokeWidth={5} />
        </>
      ) : rong ? null : (
        <>
          <rect x={-15} y={-8} width={30} height={La} rx={15} fill={ao.mau} stroke={VIEN} strokeWidth={5} />
          <rect x={-9} y={-2} width={8} height={La * 0.85} rx={4} fill="#fff" opacity={0.08} />
        </>
      )}
      <circle cx={0} cy={La - 2} r={hr} fill={da} stroke={VIEN} strokeWidth={5} />
      {rong ? <rect x={-22} y={-8} width={44} height={La * 0.84} rx={18} fill={ao.mau} stroke={VIEN} strokeWidth={5} /> : null}
      {cam ? (
        <g transform={`translate(0 ${La - 2})${xoayTheoTay ? '' : ` rotate(${ben * (goc + 4)})`}${lat ? ' scale(-1 1)' : ''}`}>{cam}</g>
      ) : null}
    </g>
  );
};
