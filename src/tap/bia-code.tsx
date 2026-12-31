// Ảnh nhân vật của bìa vẽ bằng code (thay ảnh thumbBg). Khóa trong episode.json: "thumbCode".
// Mỗi bìa là một component vẽ kín khung ảnh của Thumbnail (760×720) hoặc TikTokCover (doc: 1080×960), tọa độ là tọa độ trong khung đó.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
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
import {DOAN} from '../hoat-hinh/phang/vai';
import type {AnhSang} from '../hoat-hinh/phang/anh-sang';
import {CanhCuaReu} from './ld003/phang/nen-ld003';
import './ld008/phang/vai-ld008'; // khai vai ld008-* vào DOAN
import {HIEN, HOC} from './ld008/phang/nen-ld008'; // khai nền ld008-hien

import './hm001/phang/vai-hm001'; // khai vai hm001-* vào DOAN
import {DuiCuiTem, TiaDien} from './hm001/phang/do-hm001';
import {Hac} from './hm001/phang/do-ch09'; // khai nền hm001-dien-trong

// Vật sau tên truyện của hm001 (thumbVat "duiCuiTem"): dùi cui điện dán tem, nghiêng, đang bật
DO_LON_TAT_CA.duiCuiTem = {nhan: 'dùi cui điện dán tem (hm001)', rong: 170, cao: 300, nhom: 'nha',
  C: () => <g transform="translate(-40 -56) rotate(18)"><DuiCuiTem bat /></g>} as (typeof DO_LON_TAT_CA)[string];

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


// ld003 Đừng mở cửa bằng tay trái (vẽ lại 2026-12-23, nghiêng về thứ đáng sợ): tay trái của Thư (bên phải màn hình) đặt trên nắm cửa
// xanh rêu hé mở; bóng người đứng bếp to choán gần kín ô cửa, trùm lên Thư; ánh vàng chỉ lọt qua khe quanh bóng. Mặt Thư khuất sáng,
// mắt trợn; không má hồng, mồ hôi, miệng gợn sóng.
// Cửa được đặt theo bàn tay: nắm cửa luôn nằm đúng trong tay Thư. Cánh vẽ lật gương: bản lề bên phải, nắm bên trái.
type Bo3 = {k: number; nenX: number; nenY: number; thu: [number, number, number]; goc: number; w: number; h: number; mo: number; bep: [number, number, number]}; // bep: giữa mặt bóng người đứng bếp (tính từ góc khung) và cỡ
// cùng phép phối cảnh với CanhCuaReu: tìm gốc cửa (cx, cy) để nắm cửa trùng điểm (hx, hy)
const gocCua = (hx: number, hy: number, {w, h, mo}: {w: number; h: number; mo: number}): [number, number] => {
  const a = mo * 1.22, c = Math.cos(a), lo = Math.sin(a) * 0.16, v = (w - 22) / w;
  return [hx + (-w / 2 + (w - 22) * c), hy + h * 0.47 * (1 + lo * v) - Math.sin(a) * 34 * v];
};
const THU_BIA = {...DOAN['ld003-thu'], maHong: false, dang: {...DOAN['ld003-thu'].dang, dauTo: 0.92}};
const SANG_BIA3: AnhSang = {nen: '#d2c5c2', mau: '#ffb84a', huong: [-0.75, -0.65], vien: 7, manh: 0.9, khuat: 0.58, phan: 0.36};
// Bóng người đứng bếp, gốc ở giữa mặt, vai rộng 350: mũ kéo thấp, tóc mái che mắt, chỉ hở cằm và miệng mím
const BongBep: React.FC<{id: string}> = ({id}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id={`${id}-t`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c110b" /><stop offset="0.5" stopColor="#0b0706" /><stop offset="1" stopColor="#050405" /></linearGradient>
      <linearGradient id={`${id}-c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120a07" /><stop offset="1" stopColor="#54321d" /></linearGradient>
    </defs>
    <path d="M -36 70 V 122 Q -44 146 -104 160 Q -168 174 -176 246 L -200 620 H 200 L 176 246 Q 168 174 104 160 Q 44 146 36 122 V 70 Z" fill={`url(#${id}-t)`} />
    <path d="M -62 -40 Q -70 40 -44 82 Q -22 110 0 110 Q 22 110 44 82 Q 70 40 62 -40 Z" fill={`url(#${id}-c)`} />
    <path d="M -20 80 H 20" fill="none" stroke="#0a0504" strokeWidth={4} />
    <path d="M -74 -50 Q -84 40 -66 96 L -56 58 L -46 78 L -36 44 L -24 62 L -12 38 L 2 60 L 14 40 L 26 64 L 38 44 L 48 76 L 58 56 L 67 92 Q 84 40 74 -50 Z" fill="#0b0706" />
    <path d="M -82 -22 L -84 -74 Q -116 -112 -90 -146 Q -76 -178 -34 -166 Q 2 -190 38 -168 Q 82 -176 92 -142 Q 112 -108 84 -74 L 82 -22 Q 0 -40 -82 -22 Z" fill="#1a100b" />
    <path d="M -84 -74 Q 0 -92 84 -74 M -38 -92 Q -46 -124 -38 -146 M 2 -96 V -152 M 42 -92 Q 52 -122 44 -146" fill="none" stroke="#050303" strokeWidth={5} opacity={0.8} />
  </g>
);
const BO3_YT: Bo3 = {k: 0.8, nenX: -560, nenY: 0, thu: [402, 778, 1.13], goc: 62, w: 560, h: 1180, mo: 0.93, bep: [386, 202, 1]};
const BO3_DOC: Bo3 = {k: 1.05, nenX: -700, nenY: -40, thu: [495, 1040, 1.5], goc: 62, w: 740, h: 1500, mo: 0.93, bep: [470, 270, 1.33]};
const BiaLd003: React.FC<{doc?: boolean}> = ({doc}) => {
  const b = doc ? BO3_DOC : BO3_YT, {w, h} = b;
  const [tx, ty, ts] = b.thu, [bx, by, bs] = b.bep;
  const tay = viTriTay({x: tx, y: ty, s: ts, vai: THU_BIA}, 'P', b.goc);
  const hx = tay[0] + 8 * ts, hy = tay[1] - 12 * ts;
  const [cx, cy] = gocCua(hx, hy, b);
  const x0 = cx - w / 2, y0 = cy - h, id = doc ? 'bia3-doc' : 'bia3-yt';
  const svg = (n: React.ReactNode, style?: React.CSSProperties) => (
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible', ...style}}>{n}</svg>
  );
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#05060c'}}>
      <div style={{position: 'absolute', left: b.nenX, top: b.nenY, width: 1920, height: 1080, transformOrigin: '0 0', transform: `scale(${b.k})`}}>
        <NenCode ma="kho" gio="dem" />
      </div>
      <AbsoluteFill style={{background: 'rgba(3,4,10,0.7)'}} />
      {/* ô cửa: ánh vàng đục sáng nhất quanh đầu và vai bóng, tối dần ra mép */}
      {svg(<g>
        <defs>
          <radialGradient id={`${id}-o`} gradientUnits="userSpaceOnUse" cx={bx} cy={by + 40 * bs} r={430 * bs}><stop offset="0" stopColor="#ffdf8c" /><stop offset="0.42" stopColor="#f0a52e" /><stop offset="0.75" stopColor="#9c4f12" /><stop offset="1" stopColor="#3d1a0a" /></radialGradient>
          <clipPath id={`${id}-k`}><rect x={x0} y={y0} width={w} height={h} /></clipPath>
        </defs>
        <g clipPath={`url(#${id}-k)`}>
          <rect x={x0} y={y0} width={w} height={h} fill={`url(#${id}-o)`} />
          <g transform={`translate(${bx} ${by}) scale(${bs})`} style={{filter: `drop-shadow(0 0 ${10 * bs}px rgba(255,200,100,0.8))`}}><BongBep id={id} /></g>
        </g>
      </g>)}
      <BangMau gio="ngay">
        {svg(<g transform={`translate(${cx} ${cy})`}>
          <path d={`M ${-w / 2 - 30} 0 V ${-h - 30} H ${w / 2 + 30} V 0 H ${w / 2} V ${-h} H ${-w / 2} V 0 Z`} fill="#7a4e2c" stroke="#1a1412" strokeWidth={6} />
          <g transform="scale(-1 1)"><CanhCuaReu w={w} h={h} mo={b.mo} /></g>
        </g>, {filter: 'brightness(0.55) saturate(0.9)'})}
      </BangMau>
      {/* ánh vàng lọt qua khe, hắt lên mép cánh cửa rồi tắt dần */}
      {svg(<g><defs><linearGradient id={`${id}-m`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffb040" stopOpacity="0.75" /><stop offset="1" stopColor="#ffb040" stopOpacity="0" /></linearGradient></defs>
        <rect x={hx - 22 * Math.cos(b.mo * 1.22)} y={0} width={120 * bs} height="100%" fill={`url(#${id}-m)`} /></g>, {mixBlendMode: 'screen', opacity: 0.42})}
      {/* seed giữ tên cũ "bia3b-thu": đổi seed là đổi nét vẽ của bìa đã duyệt */}
      <NguoiPhang x={tx} y={ty} s={ts} vai={THU_BIA} seed="bia3b-thu" quay={-0.15} nhin={-0.7} nhinY={-0.5} bieu={[[0, 'soLang']]} tayT={10} tayP={b.goc} anhSang={SANG_BIA3} vienSang="rgba(255,170,60,0.55)" />
      {/* bàn tay trái trên nắm cửa: ánh từ khe rọi đúng chỗ này, vì đó là ý của tên truyện */}
      {svg(<g><defs><radialGradient id={`${id}-tay`}><stop offset="0" stopColor="#ffc060" stopOpacity="0.85" /><stop offset="1" stopColor="#ffc060" stopOpacity="0" /></radialGradient></defs>
        <circle cx={tay[0]} cy={tay[1]} r={95 * bs} fill={`url(#${id}-tay)`} /></g>, {mixBlendMode: 'screen', opacity: 0.6})}
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, transparent 78%, rgba(3,3,8,0.6) 100%)'}} />
    </AbsoluteFill>
  );
};

// ld008 Bốn đám giỗ: đêm mưa, Ngần đứng trên hiên cầm bài vị vừa gỡ khăn đỏ, liếc xuống; trong hốc ngay dưới chân có hai bàn chân trẻ con ướt.
// Nền là hiên nhà trong phim, đặt sao cho mép hiên ở y `san` và miệng hốc ở x `hoc`.
const BaiViKhanDo: React.FC = () => (
  <g stroke="#1b1414" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -30 4 Q -44 40 -30 84 Q -16 74 -8 88 Q 4 72 16 80 Q 34 40 30 4 Z" fill="#8e1a20" />
    <path d="M -29 14 V -76 Q 0 -100 29 -76 V 14 Z" fill="#c8925a" />
    <path d="M -21 8 V -70 Q 0 -87 21 -70 V 8" fill="none" stroke="#6e4526" strokeWidth={2} />
    <path d="M -9 -66 V -18 M 1 -70 V -14 M 11 -66 V -24" stroke="#2a1c18" strokeWidth={3.4} strokeDasharray="8 5" />
    <path d="M -38 -8 Q -20 6 0 -2 Q 22 6 38 -10 Q 44 22 26 34 Q 0 44 -28 34 Q -44 20 -38 -8 Z" fill="#d3262e" />
    <path d="M -22 8 Q -16 22 -20 32 M 14 6 Q 10 22 16 32 M -14 46 V 72 M 12 44 V 68" fill="none" stroke="#5e1216" strokeWidth={2.6} />
  </g>
);
// Bàn chân trẻ con nhìn từ trước: ống chân chìm vào bóng tối, năm ngón tròn, đọng nước
const ChanTre: React.FC<{id: string}> = ({id}) => (
  <g strokeLinejoin="round">
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0.1" stopColor="#8fb4c8" stopOpacity="0" /><stop offset="0.85" stopColor="#b9d6e2" /></linearGradient></defs>
    <path d="M -15 -84 V -18 H 15 V -84 Z" fill={`url(#${id})`} />
    <path d="M -17 -34 Q -32 -14 -30 -2 H 30 Q 32 -14 17 -34 Z" fill="#b9d6e2" />
    {[[-24, 9], [-10, 7.5], [2, 7], [13, 6.5], [23, 6]].map(([x, r]) => <circle key={x} cx={x} cy={0} r={r} fill="#cfe6ee" stroke="#1b1414" strokeWidth={2.4} />)}
    <path d="M -8 -26 q -5 9 0 12 q 5 -3 0 -12 Z M 9 -60 q -4 8 0 11 q 4 -3 0 -11 Z" fill="#eefaff" />
  </g>
);
type Bo8 = {k: number; san: number; hoc: number; ngan: [number, number]; vi: number; chan: [number, number, number]};
const NGAN_BIA = {...DOAN['ld008-ngan'], maHong: false};
const BO8_YT: Bo8 = {k: 1.35, san: 402, hoc: 500, ngan: [530, 0.95], vi: 1.35, chan: [500, 682, 1.85]};
const BO8_DOC: Bo8 = {k: 1.55, san: 590, hoc: 540, ngan: [570, 1.2], vi: 1.7, chan: [540, 905, 2.1]};
const BiaLd008: React.FC<{doc?: boolean}> = ({doc}) => {
  const b = doc ? BO8_DOC : BO8_YT, [nx, ns] = b.ngan, [cx, cy, cs] = b.chan;
  const goc = 62, tay = viTriTay({x: nx, y: b.san, s: ns, vai: NGAN_BIA}, 'T', goc);
  const svg = (n: React.ReactNode, style?: React.CSSProperties) => (
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible', ...style}}>{n}</svg>
  );
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#05060c'}}>
      <div style={{position: 'absolute', left: b.hoc - HOC.x * b.k, top: b.san - HIEN * b.k, width: 1920, height: 1080, transformOrigin: '0 0', transform: `scale(${b.k})`}}>
        <NenCode ma="ld008-hien" gio="dem" />
      </div>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(4,6,16,0.45) 0%, rgba(4,6,16,0.1) 50%, rgba(4,6,16,0.25) 100%)'}} />
      {/* ánh xanh lạnh trong hốc, hai bàn chân ướt và vũng nước */}
      <Den x={cx} y={cy - 20 * cs} r={150 * cs} mau="rgba(110,190,230,0.6)" muc={0.62} seed="bia8-hoc" />
      {svg(<g transform={`translate(${cx} ${cy}) scale(${cs})`}>
        <ellipse cx={0} cy={8} rx={92} ry={11} fill="#9cc6da" opacity={0.45} />
        <g transform="translate(-37 0)"><ChanTre id={doc ? 'b8d1' : 'b8y1'} /></g>
        <g transform="translate(37 0) scale(-1 1)"><ChanTre id={doc ? 'b8d2' : 'b8y2'} /></g>
      </g>)}
      <NguoiPhang x={nx} y={b.san} s={ns} vai={NGAN_BIA} seed="bia8-ngan" quay={-0.15} nhin={-0.35} nhinY={1} bieu={[[0, 'soLang']]} tayT={goc} tayP={12} vienSang="rgba(255,205,110,0.85)" />
      {svg(<g transform={`translate(${tay[0]} ${tay[1]}) rotate(-6) scale(${b.vi})`}><BaiViKhanDo /></g>)}
      {/* bàn tay nắm ngoài khăn */}
      {svg(<circle cx={tay[0] + 6 * ns} cy={tay[1] + 22 * ns} r={19 * ns} fill="#f5d5b8" stroke="#1b1414" strokeWidth={5} />)}
      {/* mưa xiên */}
      {svg(<g stroke="#cfe0ee" strokeLinecap="round">{Array.from({length: doc ? 46 : 30}, (_, i) => {
        const x = random(`b8x-${i}`) * 1150 - 20, y = random(`b8y-${i}`) * 960, l = 22 + random(`b8l-${i}`) * 26;
        return <path key={i} d={`M ${x} ${y} l ${-l * 0.35} ${l}`} strokeWidth={2.4} opacity={0.2 + random(`b8o-${i}`) * 0.25} />;
      })}</g>)}
    </AbsoluteFill>
  );
};

// hm001 (tên đăng: Gen Z trừ tà): đêm trong điện chính, Hắc Mẫu bốn mắt nhe nanh trùm phía sau, Quý đứng trước giơ dùi cui đang nổ điện.
// Bỏ vòng nhựa đỏ trên tay Hắc Mẫu: đó là manh mối của truyện, không để lộ trên bìa.
type BoHm1 = {k: number; nenX: number; nenY: number; hac: [number, number, number]; quy: [number, number, number]; goc: number; dui: [number, number]};
const QUY_BIA = {...DOAN['hm001-quy'], maHong: false};
const BOH1_YT: BoHm1 = {k: 0.8, nenX: -290, nenY: 0, hac: [480, 800, 1.6], quy: [566, 876, 1.02], goc: 70, dui: [-14, 1.35]};
const BOH1_DOC: BoHm1 = {k: 1.05, nenX: -470, nenY: 0, hac: [540, 975, 1.95], quy: [660, 965, 1.18], goc: 70, dui: [-14, 1.7]};
// day: màu sương sáng ở đáy tranh, sau lưng Quý (r,g,b); bỏ trống thì đáy tối
const BiaHm001: React.FC<{doc?: boolean; day?: string}> = ({doc, day}) => {
  const b = doc ? BOH1_DOC : BOH1_YT, [hx, hy, hs] = b.hac, [qx, qy, qs] = b.quy, [dg, ds] = b.dui;
  const tay = viTriTay({x: qx, y: qy, s: qs, vai: QUY_BIA}, 'T', b.goc), a = (dg * Math.PI) / 180;
  const dau: [number, number] = [tay[0] + Math.sin(a) * 186 * ds, tay[1] - Math.cos(a) * 186 * ds]; // đầu dùi, chỗ nổ điện
  const svg = (n: React.ReactNode) => <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{n}</svg>;
  // người dùng góp ý 2026-12-29: màu phía sau đậm, tương phản hơn; điện bớt chói; phần dưới sau lưng Quý mờ nhẹ, hòa dần lên trên để Quý tách khỏi nền mà mặt Hắc Mẫu vẫn nét
  const hac = <Hac x={hx} y={hy} s={hs} moc={1} ha={0.15} vong={false} />;
  const sang = `radial-gradient(circle at ${dau[0]}px ${dau[1]}px, #000 0%, rgba(0,0,0,0.6) ${110 * ds}px, rgba(0,0,0,0.2) ${200 * ds}px, transparent ${290 * ds}px)`;
  const sau = (
    <AbsoluteFill style={{background: '#05060c'}}>
      {/* người dùng chốt 2026-12-30: Hắc Mẫu giữ đen tuyền, chiều sâu tạo bằng ánh sáng. Ba lớp: nền hơi mờ, Hắc Mẫu đen, rồi bản sắc độ gốc chỉ hiện ở vùng gần đầu dùi */}
      <AbsoluteFill style={{filter: 'saturate(1.45) contrast(1.22) brightness(1.12) blur(2px)'}}>
        <div style={{position: 'absolute', left: b.nenX, top: b.nenY, width: 1920, height: 1080, transformOrigin: '0 0', transform: `scale(${b.k})`}}>
          <NenCode ma="hm001-dien-trong" gio="dem" />
        </div>
        <AbsoluteFill style={{background: 'radial-gradient(circle at 63% 38%, rgba(84,30,140,0.6) 0%, rgba(8,5,18,0.85) 75%)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${hx}px ${dau[1] - 250 * ds}px, rgba(170,60,255,0.5) 0%, rgba(130,40,220,0.34) ${190 * ds}px, transparent ${310 * ds}px)`, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{filter: 'saturate(1.45) contrast(1.22) brightness(1.12) drop-shadow(0 0 16px rgba(4,0,12,0.9))'}}>{hac}</AbsoluteFill>
      <AbsoluteFill style={{WebkitMaskImage: sang, maskImage: sang}}>
        <AbsoluteFill style={{filter: 'saturate(1.35) brightness(1.55)'}}>{hac}</AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${dau[0]}px ${dau[1]}px, rgba(60,130,255,0.3) 0%, rgba(50,90,230,0.1) ${120 * ds}px, transparent ${210 * ds}px)`, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
  const dy = qy - 340 * qs; // ngang đầu Quý: mờ hẳn từ đây xuống
  const mo = `linear-gradient(to bottom, transparent ${dy - 90 * qs}px, #000 ${dy + 60 * qs}px)`;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#05060c'}}>
      {sau}
      <AbsoluteFill style={{WebkitMaskImage: mo, maskImage: mo}}><AbsoluteFill style={{filter: `blur(7px) brightness(${day ? 1 : 0.72})`}}>{sau}</AbsoluteFill>
        {day ? <AbsoluteFill style={{background: `linear-gradient(to bottom, rgba(${day},0) ${dy - 60 * qs}px, rgba(${day},0.5) ${dy + 110 * qs}px, rgba(${day},0.92) ${dy + 300 * qs}px)`}} /> : null}</AbsoluteFill>
      {/* ánh điện: quầng nhỏ, nhẹ, chỉ ôm sát đầu dùi */}
      <AbsoluteFill style={{background: `radial-gradient(circle at ${dau[0]}px ${dau[1]}px, rgba(150,215,255,0.85) 0%, rgba(80,170,255,0.42) ${45 * ds}px, rgba(60,140,255,0.14) ${95 * ds}px, transparent ${150 * ds}px)`, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{filter: 'brightness(1.02) saturate(1.1)'}}>
      <NguoiPhang x={qx} y={qy} s={qs} vai={QUY_BIA} seed="biah1-quy" quay={-0.2} nhin={-0.5} nhinY={-0.6} bieu={[[0, 'soLang']]} tayT={b.goc} tayP={14} vienSang="rgba(150,205,255,0.5)" />
      {svg(<>
        <g transform={`translate(${tay[0]} ${tay[1]}) rotate(${dg}) scale(${ds})`}><DuiCuiTem /></g>
        <circle cx={tay[0]} cy={tay[1]} r={20 * qs} fill={QUY_BIA.da} stroke="#1b1414" strokeWidth={5} />
        <g opacity={0.88}><TiaDien x={dau[0]} y={dau[1]} r={82 * ds} seed="biah1" /></g>
        <circle cx={dau[0]} cy={dau[1]} r={15 * ds} fill="#f2faff" />
      </>)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// hm001, bìa thử "GEN Z TRỪ TÀ": Quý áo ba tia sét mặt tỉnh bơ chích dùi cui vào Khang đang đờ ra, sau lưng là bóng tối bốn mắt đội vương miện (chưa lộ miệng).
type BoHm1b = {nen?: [number, number, number]; hac: [number, number, number]; quy: [number, number, number]; khang: [number, number, number]; goc: number; dui: [number, number]};
const KHANG_BIA = {...DOAN['hm001-khang-dung-toc'], maHong: false}, QUY_THUN_BIA = {...DOAN['hm001-quy-ao-thun'], maHong: false};
const BOH1B_YT: BoHm1b = {hac: [480, 760, 1.5], quy: [345, 800, 0.95], khang: [638, 800, 0.95], goc: 80, dui: [17, 1.12]};
const BOH1B_DOC: BoHm1b = {hac: [540, 960, 1.9], quy: [345, 950, 1.15], khang: [735, 950, 1.15], goc: 80, dui: [17, 1.4]};
// bản không có Hắc Mẫu: hai người to hơn, đứng trong hộp đêm. nen: [trái, trên, tỉ lệ] của bối cảnh
const BOH1C_YT: BoHm1b = {nen: [-1360, -240, 1.15], hac: [0, 0, 0], quy: [345, 812, 1.15], khang: [630, 812, 1.12], goc: 100, dui: [10, 1.3]};
const BOH1C_DOC: BoHm1b = {nen: [-1750, -330, 1.5], hac: [0, 0, 0], quy: [330, 960, 1.4], khang: [760, 960, 1.4], goc: 100, dui: [12, 1.6]};
const BiaHm001c: React.FC<{doc?: boolean}> = ({doc}) => <BiaHm001b doc={doc} khongHac />;
const BiaHm001b: React.FC<{doc?: boolean; khongHac?: boolean}> = ({doc, khongHac}) => {
  const b = khongHac ? (doc ? BOH1C_DOC : BOH1C_YT) : doc ? BOH1B_DOC : BOH1B_YT, [hx, hy, hs] = b.hac, [qx, qy, qs] = b.quy, [kx, ky, ks] = b.khang, [dg, ds] = b.dui;
  const tay = viTriTay({x: qx, y: qy, s: qs, vai: QUY_THUN_BIA}, 'P', b.goc), a = (dg * Math.PI) / 180;
  const dau: [number, number] = [tay[0] + Math.sin(a) * 186 * ds, tay[1] - Math.cos(a) * 186 * ds];
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(circle at 63% 35%, #43206a 0%, #170b2a 55%, #07060d 100%)'}}>
      {b.nen
        ? <><div style={{position: 'absolute', left: b.nen[0], top: b.nen[1], width: 1920, height: 1080, transformOrigin: '0 0', transform: `scale(${b.nen[2]})`}}><NenCode ma="hm001-hop-dem" gio="dem" /></div>
          <AbsoluteFill style={{background: 'radial-gradient(circle at 63% 45%, rgba(20,8,40,0.15) 0%, rgba(8,4,20,0.7) 85%)'}} /></>
        : <div style={{position: 'absolute', inset: 0, filter: 'contrast(1.7) brightness(0.85)'}}><Hac x={hx} y={hy} s={hs} vong={false} /></div>}
      <AbsoluteFill style={{background: `radial-gradient(circle at ${dau[0]}px ${dau[1]}px, rgba(90,190,255,0.7) 0%, rgba(60,150,255,0.25) ${120 * ds}px, transparent ${260 * ds}px)`, mixBlendMode: 'screen'}} />
      <NguoiPhang x={kx} y={ky} s={ks} vai={KHANG_BIA} seed="biah1b-khang" bieu={[[0, 'matTrang']]} tayT={16} tayP={16} vienSang="rgba(120,205,255,0.9)" />
      <NguoiPhang x={qx} y={qy} s={qs} vai={QUY_THUN_BIA} seed="biah1b-quy" quay={0.1} bieu={[[0, 'liet']]} tayT={14} tayP={b.goc} vienSang="rgba(120,205,255,0.7)" />
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <g transform={`translate(${tay[0]} ${tay[1]}) rotate(${dg}) scale(${ds})`}><DuiCuiTem /></g>
        <circle cx={tay[0]} cy={tay[1]} r={20 * qs} fill={QUY_THUN_BIA.da} stroke="#1b1414" strokeWidth={5} />
        <TiaDien x={dau[0]} y={dau[1]} r={95 * ds} seed="biah1" /><TiaDien x={dau[0]} y={dau[1]} r={55 * ds} seed="biah1b" />
        <circle cx={dau[0]} cy={dau[1]} r={14 * ds} fill="#fff" />
      </svg>
    </AbsoluteFill>
  );
};

// bìa có đáy sáng: Thumbnail không phủ thêm lớp tối ở mép dưới
export const BIA_DAY_SANG = new Set(['hm001']);
export const BIA_CODE: Record<string, React.FC<{doc?: boolean}>> = {ld001: BiaLd001, ld002: BiaLd002, ld003: BiaLd003, ld008: BiaLd008, hm001: (p) => <BiaHm001 {...p} day="70,160,255" />, hm001b: BiaHm001b, hm001c: BiaHm001c};
