// Ảnh nhân vật của bìa vẽ bằng code (thay ảnh thumbBg). Khóa trong episode.json: "thumbCode".
// Mỗi bìa là một component vẽ kín khung ảnh của Thumbnail (760×720) hoặc TikTokCover (doc: 1080×960), tọa độ là tọa độ trong khung đó.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Den, Lua, Tro} from '../hoat-hinh/hieu-ung';
import {NguoiPhang} from '../hoat-hinh/phang/NguoiPhang';
import {DoCode} from '../hoat-hinh/phang/do-code';
import {NenCode} from '../hoat-hinh/phang/canh/NenCode';
import {BangMau} from '../hoat-hinh/phang/canh/mau';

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

export const BIA_CODE: Record<string, React.FC<{doc?: boolean}>> = {ld001: BiaLd001};
