// Bảng duyệt đồ lớn trong cảnh (khoi/do-lon.tsx): mỗi món có hai ô, ban ngày và đêm (BangMau 'dem'), đặt trên vạch sàn
// cạnh một người đứng s 1,2 (dv-chang-trai-tre) để so cỡ. Đồ treo (áo dài cưới) gốc ở điểm móc, treo ở y 110.
// Gọi: npx remotion still BangDoLon out.png (3 cột, mỗi món hai hàng liền: ngày rồi đêm).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {NguoiPhang} from '../NguoiPhang';
import {BangMau, type Gio} from './mau';
import {DO_LON_TAT_CA} from './khoi/do-lon';

const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const CW = 1240, CH = 640, COT = 3, SAN = 590, X_NGUOI = 150, X_DO = 760;
const TAT_CA = Object.keys(DO_LON_TAT_CA);
type DoLonBang = {C: React.FC; nhan: string; rong: number; cao: number; treo?: boolean; nhom?: string};
// Lọc để render từng phần: `nhom` (xe, nha, tl, ngoai, bv), hoặc `tu` và `den` (chỉ số bắt đầu, kết thúc không tính), hoặc `ten` (danh sách khóa).
export type PropsBangDoLon = {nhom?: string; tu?: number; den?: number; ten?: string[]};
const NEN: Record<Gio, string> = {ngay: '#cdbf9f', chieu: '#c9a07a', dem: '#3a4162'};
const PHU: Record<Gio, [string, number]> = {dem: ['rgba(18,26,58,1)', 0.14], ngay: ['rgba(0,0,0,1)', 0], chieu: ['rgba(90,50,30,1)', 0.08]};

export const BangDoLon: React.FC<PropsBangDoLon> = ({nhom, tu = 0, den = 9999, ten: dsTen}) => {
  const TEN = TAT_CA.filter((k) => !dsTen || dsTen.includes(k)).filter((k) => !nhom || (DO_LON_TAT_CA[k] as DoLonBang).nhom === nhom).slice(tu, den);
  return (
  <AbsoluteFill style={{backgroundColor: '#14171f'}}>
    {TEN.flatMap((ten, i) => {
      const d = DO_LON_TAT_CA[ten] as DoLonBang;
      const C = d.C as React.FC;
      return (['ngay', 'dem'] as Gio[]).map((gio, g) => {
        const ox = (i % COT) * CW, oy = (Math.floor(i / COT) * 2 + g) * CH;
        return (
          <div key={`${ten}-${gio}`} style={{position: 'absolute', left: ox + 6, top: oy + 6, width: CW - 12, height: CH - 12, overflow: 'hidden', background: NEN[gio], borderRadius: 10}}>
            <div style={{position: 'absolute', left: 0, top: SAN - 1030, width: 1920, height: 1080}}>
              <NguoiPhang x={X_NGUOI} y={1030} s={1.2} seed={`bdl-${ten}-${g}`} vai="dv-chang-trai-tre" quay={0.5} />
            </div>
            <svg width={CW - 12} height={CH - 12} style={{position: 'absolute', left: 0, top: 0}}>
              <line x1={0} x2={CW} y1={SAN} y2={SAN} stroke={gio === 'dem' ? '#4a5070' : '#8a7c5e'} strokeWidth={3} />
              <BangMau gio={gio}>
                <g transform={`translate(${X_DO} ${d.treo ? 110 : SAN})`}><C /></g>
              </BangMau>
            </svg>
            <div style={{position: 'absolute', inset: 0, background: PHU[gio][0], opacity: PHU[gio][1], mixBlendMode: 'multiply', pointerEvents: 'none'}} />
            <div style={{position: 'absolute', left: 16, top: 10, fontFamily: CHU, fontSize: 26, fontWeight: 700, color: gio === 'dem' ? '#e6e6ee' : '#2a2630'}}>{d.nhan}</div>
            <div style={{position: 'absolute', left: 16, top: 44, fontFamily: CHU, fontSize: 18, color: gio === 'dem' ? '#9aa0b8' : '#5a5348'}}>{ten} · {gio === 'dem' ? 'đêm' : 'ngày'} · rộng {d.rong} cao {d.cao}</div>
          </div>
        );
      });
    })}
  </AbsoluteFill>
  );
};
