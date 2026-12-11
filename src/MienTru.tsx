// Composition "MienTru": intro 5 giây ở đầu bản YouTube (edit-yeu-cau.md, Đoạn mở).
// 1) Tên kênh chữ góc cạnh vẽ bằng code (src/chuGocCanh.tsx), nét kéo dài mọc tiếp từ đoạn thẳng của chữ; hai tiếng gõ cửa, chữ rung theo.
// 2) Tiếng cửa kẽo kẹt: một khe sáng dọc mở rộng như cánh cửa hé, tên kênh tan đi.
// 3) Trong vùng sáng là bảng miễn trừ (chữ ở channel/channel.json mục mienTru), rồi tắt về đen.
// Xuất ra file cố định: scripts/mien-tru.mjs.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {ChuGocCanh, type NetKeo} from './chuGocCanh';
import channel from '../channel/channel.json';
import {fontFamily as chuThuong} from './ui';

export const TIEU_DE = channel.mienTru.tieuDe.replace('{name}', channel.name);
export const DOAN_MIEN_TRU: string[] = channel.mienTru.doan;

// Mốc thời gian, giây
export const MOC = {
  go1: 0.55, go2: 1.2,       // hai tiếng gõ cửa
  ket: 1.65,                 // cửa bắt đầu kẽo kẹt
  khe: [1.85, 2.75],         // khe sáng mở từ giữa ra hết khung
  tenTat: [2.0, 2.55],       // tên kênh tan đi
  bang: [2.45, 2.85],        // bảng miễn trừ hiện
  tat: [4.55, 5.0],          // tắt về đen
  tong: 5.0,
};
export const DAI_MIEN_TRU = Math.round(MOC.tong * 30);

export type MienTruProps = {amThanh: boolean; khongNet?: boolean; khongSang?: boolean}; // khongNet, khongSang: ảnh đo nét chữ

const MAU = '#DDE3EC';
const kep = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ra = Easing.out(Easing.cubic);

// Nét kéo dài: mọc tiếp từ đầu mút một đoạn thẳng của chữ (toạ độ ô chữ trong src/chuGocCanh.tsx).
// Chỉ số chữ tính cả dấu cách: N0 ử1 a2 _3 Đ4 ê5 m6 _7 G8 õ9 _10 C11 ử12 a13.
const NET: NetKeo[] = [
  {chu: 0, tu: [5, 105], huong: 'xuong', dai: 120, bd: 0.4, xong: 2.2, ghi: 'N, thân trái'},
  {chu: 0, tu: [65, 5], huong: 'len', dai: 90, bd: 0.55, xong: 2.2, ghi: 'N, thân phải'},
  {chu: 4, tu: [10, 105], huong: 'xuong', dai: 230, bd: 0.2, xong: 2.3, ghi: 'Đ, thân'},
  {chu: 4, tu: [0, 55], huong: 'trai', toi: [2, 50], bd: 0.15, xong: 1.4, ghi: 'Đ, gạch ngang nối sang thân a'},
  {chu: 5, tu: [50, 72], huong: 'phai', toi: [6, 5], bd: 0.6, xong: 1.6, ghi: 'ê, gạch giữa nối sang thân m'},
  {chu: 6, tu: [40, 105], huong: 'xuong', dai: 80, bd: 0.7, xong: 2.3, ghi: 'm, chân giữa'},
  {chu: 8, tu: [65, 5], huong: 'phai', dai: 70, bd: 0.3, xong: 2.2, ghi: 'G, gạch trên'},
  {chu: 11, tu: [62, 5], huong: 'phai', dai: 36, bd: 0.5, xong: 2.0, ghi: 'C, gạch trên (ngắn để không chạm dấu hỏi)'},
  {chu: 12, tu: [50, 105], huong: 'xuong', dai: 70, bd: 0.75, xong: 2.3, ghi: 'ử cuối, thân phải'},
  {chu: 13, tu: [50, 40], huong: 'phai', dai: 300, bd: 0.1, xong: 2.3, ghi: 'a cuối, gạch trên'},
  {chu: 13, tu: [50, 105], huong: 'xuong', dai: 140, bd: 0.45, xong: 2.2, ghi: 'a cuối, thân'},
];

export const MienTru: React.FC<MienTruProps> = ({amThanh, khongNet, khongSang}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // gõ cửa: chữ giật nhẹ và sáng lên trong vài khung
  const goCua = [MOC.go1, MOC.go2].reduce((a, g) => a + interpolate(t, [g, g + 0.03, g + 0.22], [0, 1, 0], kep), 0);
  const lech = goCua * (Math.sin(frame * 2.7) * 4);

  const hienTen = interpolate(t, [0, 0.35], [0, 1], kep) * interpolate(t, MOC.tenTat, [1, 0], kep);
  const zoom = interpolate(t, [0, MOC.tenTat[1]], [1, 1.06]);
  const khe = interpolate(t, MOC.khe, [0, 1], {...kep, easing: Easing.inOut(Easing.cubic)});
  const vien = interpolate(t, [MOC.khe[0], MOC.khe[0] + 0.15, MOC.khe[1] - 0.1, MOC.khe[1]], [0, 1, 1, 0], kep);
  const bang = interpolate(t, MOC.bang, [0, 1], kep);
  const tat = interpolate(t, MOC.tat, [1, 0], kep);
  const rongKhe = khe * 1920;

  return (
    <AbsoluteFill style={{backgroundColor: '#06070A', opacity: tat}}>
      {/* tên kênh và nét mảnh */}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: hienTen,
        transform: `translateX(${lech}px) scale(${zoom})`, filter: `brightness(${1 + goCua * 0.5})`}}>
        <ChuGocCanh chu={TIEU_DE} mau={MAU} tiLe={1.25} sang={!khongSang} nets={khongNet ? [] : NET}
          tienDo={(n) => interpolate(t, [n.bd, n.xong], [0, 1], {...kep, easing: ra})} />
      </AbsoluteFill>

      {/* khe sáng: cánh cửa hé từ giữa ra hai bên, trong là bảng miễn trừ */}
      <AbsoluteFill style={{clipPath: `inset(0 ${(1920 - rongKhe) / 2}px)`}}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #2E333D 0%, #171A21 55%, #0A0B0F 100%)'}} />
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: bang}}>
          <div style={{maxWidth: 1300, fontFamily: chuThuong, fontWeight: 600, fontSize: 40, lineHeight: 1.7, color: '#F1EEE8',
            textAlign: 'center', textShadow: '0 2px 18px rgba(0,0,0,0.6)'}}>
            {DOAN_MIEN_TRU.map((d, i) => <p key={i} style={{margin: i ? '0.9em 0 0' : 0}}>{d}</p>)}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
      {/* hai mép cửa sáng khi đang hé */}
      {[-1, 1].map((s) => (
        <div key={s} style={{position: 'absolute', top: 0, bottom: 0, width: 3, left: 960 + (s * rongKhe) / 2 - 1.5,
          background: '#F4F1EA', opacity: vien, boxShadow: '0 0 30px 10px rgba(235,230,215,0.35)'}} />
      ))}

      {amThanh ? (
        <>
          {/* go-cua-ba-tieng: ba tiếng cốc ở 0,05 / 0,25 / 0,50 giây; tách lấy tiếng thứ nhất và thứ ba */}
          <Sequence from={Math.round(MOC.go1 * fps)} durationInFrames={8}>
            <Audio src={staticFile('sfx/go-cua-ba-tieng/go-cua-ba-tieng.mp3')} trimBefore={1} trimAfter={7} />
          </Sequence>
          <Sequence from={Math.round(MOC.go2 * fps)} durationInFrames={8}>
            <Audio src={staticFile('sfx/go-cua-ba-tieng/go-cua-ba-tieng.mp3')} trimBefore={14} trimAfter={21} />
          </Sequence>
          {/* cua-go-ket: đoạn kẽo kẹt rõ nhất 1,9–3,0 giây */}
          <Sequence from={Math.round(MOC.ket * fps)} durationInFrames={45}>
            <Audio src={staticFile('sfx/cua-go-ket/cua-go-ket.mp3')} trimBefore={57} trimAfter={102}
              volume={(f) => interpolate(f, [0, 4, 30, 45], [0, 1, 1, 0], kep)} />
          </Sequence>
        </>
      ) : null}
    </AbsoluteFill>
  );
};
