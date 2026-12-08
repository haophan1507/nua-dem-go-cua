// Tờ giấy viết tay chiếm cả khung (đơn đặt hàng, biên lai, chữ trên màn kiệu): từng dòng hiện ra khi lời kể đọc tới.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/DancingScript';
import {useCanh} from './cau';
import {clamp, ease, theoMoc} from './dong';

export const {fontFamily: chuTay} = loadFont('normal', {weights: ['600', '700'], subsets: ['vietnamese', 'latin']});

export type DongViet = {neo: string; chu: string; mau?: string; nhanNeo?: string; co?: number; cachTren?: number; run?: boolean};

export const GiayViet: React.FC<{
  nen: string; locNen?: string; // ảnh mờ phía sau tờ giấy
  tieuDe?: string; dong: DongViet[];
  giay?: string; // nền tờ giấy (CSS background); bỏ trống: giấy cũ màu kem
  dau?: {neo: string; chu: string}; // con dấu đỏ góc dưới phải
  rong?: number; cao?: number; xoay?: number;
}> = ({nen, locNen = '', tieuDe, dong, giay, dau, rong = 1400, cao = 940, xoay = -1.2}) => {
  const frame = useCurrentFrame();
  const {n} = useCanh();
  return (
    <AbsoluteFill style={{backgroundColor: '#15110d'}}>
      <Img src={staticFile(nen)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: `${locNen} blur(18px) brightness(0.7)`}} />
      <div style={{position: 'absolute', left: (1920 - rong) / 2, top: (1080 - cao) / 2, width: rong, height: cao, background: giay ?? 'linear-gradient(170deg, #efe4cc, #e2d3b2)', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', rotate: `${xoay}deg`,
        padding: '80px 110px', boxSizing: 'border-box', fontFamily: chuTay, color: '#1d1a17'}}>
        {tieuDe ? <div style={{fontSize: 68, fontWeight: 700, textAlign: 'center', marginBottom: 50}}>{tieuDe}</div> : null}
        {dong.map((d, k) => {
          const f = n(d.neo);
          const o = interpolate(frame, [f, f + 18], [0, 1], {...clamp, easing: ease});
          const nh = d.nhanNeo ? theoMoc(frame, [[n(d.nhanNeo), 0], [n(d.nhanNeo) + 20, 1]]) : 0;
          const run = d.run ? Math.sin(frame * 1.7 + k) * 0.6 : 0;
          return (
            <div key={k} style={{fontSize: d.co ?? 54, fontWeight: 600, lineHeight: 1.5, marginTop: d.cachTren ?? 10, opacity: o, translate: `${run}px ${(1 - o) * 8}px`,
              color: d.mau ?? (nh ? `rgb(${29 + 110 * nh}, ${26 - 10 * nh}, ${23 - 10 * nh})` : undefined)}}>{d.chu}</div>
          );
        })}
        {dau ? (
          <div style={{position: 'absolute', right: 120, bottom: 110, width: 190, height: 190, borderRadius: '50%', border: '7px solid rgba(190,30,30,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'rgba(190,30,30,0.85)', fontFamily: 'serif', fontWeight: 700, fontSize: 40, rotate: '-14deg', opacity: theoMoc(frame, [[n(dau.neo), 0], [n(dau.neo) + 10, 1]]), scale: String(theoMoc(frame, [[n(dau.neo), 1.3], [n(dau.neo) + 10, 1]]))}}>{dau.chu}</div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
