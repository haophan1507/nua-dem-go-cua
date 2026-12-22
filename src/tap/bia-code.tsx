// Ảnh nhân vật của bìa vẽ bằng code (thay ảnh thumbBg). Khóa trong episode.json: "thumbCode".
// Mỗi bìa là một component vẽ kín khung ảnh của Thumbnail (760×720) hoặc TikTokCover (doc: 1080×960), tọa độ là tọa độ trong khung đó.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Den, Lua, Tro} from '../hoat-hinh/hieu-ung';
import {NguoiPhang} from '../hoat-hinh/phang/NguoiPhang';
import {DoCode} from '../hoat-hinh/phang/do-code';
import {NenCode} from '../hoat-hinh/phang/canh/NenCode';
import {BangMau} from '../hoat-hinh/phang/canh/mau';
import './pa001/phang/vai-pa001'; // khai vai pa001-* vào DOAN
import './ld002/phang/vai-ld002'; // khai vai ld002-* vào DOAN
import './ld003/phang/vai-ld003'; // khai vai ld003-* vào DOAN
import {viTriTay} from '../hoat-hinh/phang/NguoiPhang';
import {DO_LON_TAT_CA} from '../hoat-hinh/phang/canh/khoi/do-lon';
import {CanhCuaReu} from './ld003/phang/nen-ld003';
import {DauBep} from './ld003/phang/do-quan';

// Vật sau tên truyện của ld003 (thumbVat "cuaXanhReu"): cánh cửa xanh rêu trong khung gỗ, khai vào kho đồ lớn để VatBia dùng
DO_LON_TAT_CA.cuaXanhReu = {nhan: 'cửa xanh rêu tróc sơn (ld003)', rong: 250, cao: 524, nhom: 'nha',
  C: () => (
    <g>
      <path d="M -125 0 V -524 H 125 V 0 H 102 V -502 H -102 V 0 Z" fill="#8a5a34" stroke="#1a1412" strokeWidth={5} />
      <CanhCuaReu w={200} h={500} />
    </g>
  )} as (typeof DO_LON_TAT_CA)[string];

type Bo = {k: number; nenX: number; nenY: number; dong: [number, number, number]; cha: [number, number, number];
  kieu: [number, number, number]; lua: [number, number, number][]};

const BO_YT: Bo = {k: 0.62, nenX: -140, nenY: 30, cha: [365, 650, 0.74], dong: [530, 690, 0.88], kieu: [745, 690, 440], lua: [[700, 700, 200], [790, 700, 180]]};
const BO_DOC: Bo = {k: 0.85, nenX: -280, nenY: 40, dong: [540, 950, 1.5], cha: [235, 910, 1.25], kieu: [940, 930, 660], lua: [[860, 940, 260], [1040, 945, 240]]};

const BiaLd001: React.FC<{doc?: boolean}> = ({doc}) => {
  const b = doc ? BO_DOC : BO_YT;
  const [dx, dy, ds] = b.dong, [cx, cy, cs] = b.cha, [kx, ky, kc] = b.kieu;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#05060c'}}>
      {/* nền: sân tối ban đêm, vẽ ở khung 1920×1080 rồi thu phóng */}
      <div style={{position: 'absolute', left: b.nenX, top: b.nenY, width: 1920, height: 1080, transformOrigin: '0 0', transform: `scale(${b.k * 1.0})`}}>
        <NenCode ma="kho" gio="dem" />
      </div>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(4,6,16,0.55) 0%, rgba(4,6,16,0.1) 45%, rgba(4,6,16,0.35) 100%)'}} />
      <AbsoluteFill style={{background: 'rgba(10,16,40,0.45)', mixBlendMode: 'multiply'}} />
      <Den x={kx} y={ky - kc * 0.35} r={kc * 0.9} mau="rgba(235,60,30,0.75)" muc={0.5} seed="bia-kieu" />
      <BangMau gio="dem">
        <DoCode ten="kieuHoa" x={kx} y={ky} cao={kc} loc="brightness(1.1) saturate(1.15)" />
      </BangMau>
      {/* hồn cha: xanh lạnh, mờ, đứng sau lưng Đồng */}
      <Den x={cx} y={cy - cs * 250} r={cs * 330} mau="rgba(110,190,255,0.55)" muc={0.45} seed="bia-ma" />
      <AbsoluteFill style={{filter: 'sepia(1) hue-rotate(175deg) saturate(2.4) brightness(1.05)'}}>
      <NguoiPhang x={cx} y={cy} s={cs} vai="dv-dan-ong-gay" ma={0.6} seed="bia-cha" quay={0.45} nhin={1} bieu={[[0, 'buon']]} vienSang="rgba(150,210,255,0.5)" />
      </AbsoluteFill>
      {b.lua.map(([x, y, r], i) => <Lua key={i} x={x} y={y} rong={r} muc={1.05} seed={`bia-lua-${i}`} />)}
      {/* Mạc Đồng nhìn nghiêng, mắt hướng về kiệu, ánh lửa hắt vào mặt */}
      <NguoiPhang x={dx} y={dy} s={ds} lat vai="dv-co-gai-tre" seed="bia-dong" quay={0.75} nhin={1} nhinY={0.1} bieu={[[0, 'lo']]} tayT={14} tayP={22}
        vienSang="rgba(255,120,60,0.75)" />
      <Den x={kx - 120} y={dy - ds * 260} r={ds * 230} mau="rgba(255,110,40,0.7)" muc={0.32} seed="bia-mat" />
      <Tro so={doc ? 46 : 32} seed="bia-tro" mau="rgba(255,170,80,0.95)" />
    </AbsoluteFill>
  );
};


// ld002 Mượn mặt: em Ba mất mặt (mặt trơn) đứng trước, ánh trăng xanh ngọc hắt lên khoảng da trắng; Nha phía sau, sợ, ôm gương đồng.
const BO2_YT = {k: 0.62, nenX: -300, nenY: 20, ba: [400, 760, 1.15], nha: [640, 740, 1.05]} as const;
const BO2_DOC = {k: 0.85, nenX: -420, nenY: 20, ba: [430, 955, 1.45], nha: [760, 935, 1.3]} as const;
const BiaLd002: React.FC<{doc?: boolean}> = ({doc}) => {
  const b = doc ? BO2_DOC : BO2_YT;
  const [bx, by, bs] = b.ba, [nx, ny, ns] = b.nha;
  return (
    <AbsoluteFill style={{overflow: "hidden", background: "#05080c"}}>
      <div style={{position: "absolute", left: b.nenX, top: b.nenY, width: 1920, height: 1080, transformOrigin: "0 0", transform: `scale(${b.k})`}}>
        <NenCode ma="nha-que" gio="dem" />
      </div>
      <AbsoluteFill style={{background: "linear-gradient(to bottom, rgba(4,10,14,0.6) 0%, rgba(4,10,14,0.15) 45%, rgba(4,10,14,0.4) 100%)"}} />
      <AbsoluteFill style={{background: "rgba(8,30,32,0.45)", mixBlendMode: "multiply"}} />
      {/* ánh trăng xanh ngọc rọi vào khoảng mặt trắng của em Ba */}
      <Den x={bx} y={by - bs * 300} r={bs * 360} mau="rgba(150,235,205,0.6)" muc={0.5} seed="bia2-trang" />
      <NguoiPhang x={nx} y={ny} s={ns} vai="ld002-nha" seed="bia2-nha" quay={-0.6} nhin={-1} nhinY={0.1} bieu={[[0, "so"]]}
        vienSang="rgba(150,235,205,0.45)" />
      <NguoiPhang x={bx} y={by} s={bs} vai="ld002-em-ba" tron={1} seed="bia2-ba" quay={0.05} vienSang="rgba(190,255,230,0.8)" />
    </AbsoluteFill>
  );
};


// ld003 Đừng mở cửa bằng tay trái: Thư nhìn thẳng ra người xem, sợ, tay trái của Thư (bên phải màn hình) đặt trên nắm cửa;
// cửa xanh rêu hé mở, trong là ánh vàng của quán phở và bóng người đứng bếp không rõ mặt.
// Cửa được đặt theo bàn tay: nắm cửa luôn nằm đúng trong tay Thư. Cánh vẽ lật gương: bản lề bên phải, nắm bên trái.
type Bo3 = {k: number; nenX: number; nenY: number; thu: [number, number, number]; goc: number; w: number; h: number; mo: number; bep: [number, number, number]}; // bep: gốc người đứng bếp tính từ góc trái trên ô cửa, cỡ
const BO3_YT: Bo3 = {k: 0.8, nenX: -560, nenY: 0, thu: [372, 775, 1.2], goc: 62, w: 490, h: 1120, mo: 0.93, bep: [160, 405, 0.78]};
const BO3_DOC: Bo3 = {k: 1.05, nenX: -700, nenY: -40, thu: [440, 1000, 1.55], goc: 62, w: 640, h: 1330, mo: 0.93, bep: [205, 470, 0.97]};
const BiaLd003: React.FC<{doc?: boolean}> = ({doc}) => {
  const b = doc ? BO3_DOC : BO3_YT;
  const [tx, ty, ts] = b.thu, {w, h} = b;
  const tay = viTriTay({x: tx, y: ty, s: ts, vai: 'ld003-thu'}, 'P', b.goc);
  const hx = tay[0] + 8 * ts, hy = tay[1] - 12 * ts; // nắm cửa nhích lên để còn lộ ra trên bàn tay
  // cùng phép phối cảnh với CanhCuaReu: tìm gốc cửa (cx, cy) để nắm cửa trùng bàn tay
  const a = b.mo * 1.22, c = Math.cos(a), lo = Math.sin(a) * 0.16, v = (w - 22) / w;
  const cx = hx + (-w / 2 + (w - 22) * c), cy = hy + h * 0.47 * (1 + lo * v) - Math.sin(a) * 34 * v;
  const x0 = cx - w / 2, y0 = cy - h;
  const id = doc ? 'bia3-doc' : 'bia3-yt';
  const svg = (n: React.ReactNode, style?: React.CSSProperties) => (
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible', ...style}}>{n}</svg>
  );
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#05060c'}}>
      <div style={{position: 'absolute', left: b.nenX, top: b.nenY, width: 1920, height: 1080, transformOrigin: '0 0', transform: `scale(${b.k})`}}>
        <NenCode ma="kho" gio="dem" />
      </div>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(4,6,16,0.6) 0%, rgba(4,6,16,0.25) 50%, rgba(4,6,16,0.45) 100%)'}} />
      {/* ô cửa: ánh vàng, hơi nước, bóng người đứng bếp */}
      <div style={{position: 'absolute', left: x0, top: y0, width: w, height: h, overflow: 'hidden', background: 'radial-gradient(ellipse 75% 60% at 35% 45%, #fff0b8 0%, #ffd061 45%, #d98a1e 100%)'}}>
        <div style={{position: 'absolute', inset: 0, filter: 'brightness(0.13) sepia(0.6) saturate(1.4)'}}>
          <DauBep x={b.bep[0]} y={b.bep[1]} s={b.bep[2]} tayT={10} tayP={10} />
        </div>
        <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(255,226,150,0.6) 0%, rgba(255,214,120,0.12) 70%, transparent 100%)'}} />
      </div>
      <BangMau gio="ngay">
        {svg(<g transform={`translate(${cx} ${cy})`}>
          <path d={`M ${-w / 2 - 30} 0 V ${-h - 30} H ${w / 2 + 30} V 0 H ${w / 2} V ${-h} H ${-w / 2} V 0 Z`} fill="#7a4e2c" stroke="#1a1412" strokeWidth={6} />
          <g transform="scale(-1 1)"><CanhCuaReu w={w} h={h} mo={b.mo} /></g>
        </g>, {filter: 'brightness(0.8)'})}
      </BangMau>
      {/* ánh vàng tràn ra ngoài, hắt lên mép cánh cửa và sau lưng Thư */}
      {svg(<g><defs><radialGradient id={id}><stop offset="0" stopColor="#ffc24a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffc24a" stopOpacity="0" /></radialGradient></defs>
        <ellipse cx={x0 + w * 0.22} cy={cy - h * 0.55} rx={w * 0.95} ry={h * 0.6} fill={`url(#${id})`} /></g>, {mixBlendMode: 'screen', opacity: 0.55})}
      <NguoiPhang x={tx} y={ty} s={ts} vai="ld003-thu" seed="bia3-thu" quay={0.2} nhin={0.9} bieu={[[0, 'hoangSo']]} tayT={10} tayP={b.goc} vienSang="rgba(255,200,90,0.9)" />
    </AbsoluteFill>
  );
};

export const BIA_CODE: Record<string, React.FC<{doc?: boolean}>> = {ld001: BiaLd001, ld002: BiaLd002, ld003: BiaLd003};
