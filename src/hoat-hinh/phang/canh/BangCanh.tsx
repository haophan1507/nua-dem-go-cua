// Bảng duyệt một bối cảnh code: bốn ô ngày, chiều, đêm, đêm mưa (hoặc sương), mỗi ô có hai người đứng ở y 1030, s 1,2
// để so cỡ với đồ đạc. Gọi: npx remotion still BangCanh --props='{"ma":"tiem-hang-ma"}'
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {NguoiPhang} from '../NguoiPhang';
import {Canh} from '../../Canh';
import {CanhCtx} from '../../cau';
import {NenCode} from './NenCode';
import {BOI_CANH} from './ds-canh';
import type {Gio, ThoiTiet} from './mau';

const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const O: [Gio, ThoiTiet, string][] = [['ngay', 'quang', 'ngày'], ['chieu', 'quang', 'chiều'], ['dem', 'quang', 'đêm'], ['dem', 'mua', 'đêm mưa']];
const PHU: Record<Gio, [string, number]> = {dem: ['rgba(18,26,58,1)', 0.14], ngay: ['rgba(0,0,0,1)', 0], chieu: ['rgba(90,50,30,1)', 0.08]};

export type BangCanhProps = {ma: string; suong?: boolean};
export const BangCanh: React.FC<BangCanhProps> = ({ma, suong}) => {
  const bc = BOI_CANH[ma];
  const ds = suong ? O.map((o, i) => (i === 3 ? (['ngay', 'suong', 'sáng sương'] as [Gio, ThoiTiet, string]) : o)) : O;
  return (
    <AbsoluteFill style={{backgroundColor: '#14171f'}}>
      {ds.map(([gio, tt, nhan], i) => (
        <div key={i} style={{position: 'absolute', left: (i % 2) * 960, top: Math.floor(i / 2) * 540 + 60, width: 1920, height: 1080, transform: 'scale(0.5)', transformOrigin: '0 0', overflow: 'hidden'}}>
          <NenCode ma={ma} gio={gio} tt={tt} />
          <NguoiPhang x={620} y={1030} s={1.2} seed={`bc-${i}-a`} vai="dv-chang-trai-tre" quay={0.5} />
          <NguoiPhang x={1080} y={1030} s={1.2} seed={`bc-${i}-b`} vai="dv-ba-cu" quay={-0.5} />
          <NenCode ma={ma} gio={gio} tt={tt} lop="truoc" />
          <AbsoluteFill style={{background: PHU[gio][0], opacity: PHU[gio][1], mixBlendMode: 'multiply'}} />
          <div style={{position: 'absolute', left: 24, top: 18, fontFamily: CHU, fontSize: 44, fontWeight: 700, color: '#fff', textShadow: '0 2px 8px #000'}}>{nhan}</div>
        </div>
      ))}
      <div style={{position: 'absolute', left: 20, top: 12, fontFamily: CHU, fontSize: 30, fontWeight: 700, color: '#eee'}}>{ma}: {bc?.ten}</div>
    </AbsoluteFill>
  );
};

// Thử bối cảnh code trong khung cảnh thật (Canh: máy quay phóng 1,15, thị sai, lớp trước người, góc tối, hạt nhiễu)
export const ThuNenCode: React.FC<BangCanhProps & {gio?: Gio; tt?: ThoiTiet}> = ({ma, gio = 'dem', tt = 'quang'}) => (
  <CanhCtx.Provider value={{cau: [], i0: 0, tu: 0, dur: 120, fps: 30}}>
    <Canh nen={ma} gio={gio} thoiTiet={tt} mo={[false, false]} moc={[[0, 1.15, 820, 600]]}>
      <NguoiPhang x={560} y={1030} s={1.2} seed="thu-a" vai="dv-chang-trai-tre" quay={0.5} />
      <NguoiPhang x={1000} y={1030} s={1.2} seed="thu-b" vai="dv-ba-cu" quay={-0.5} />
    </Canh>
  </CanhCtx.Provider>
);
