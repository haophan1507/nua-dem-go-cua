// Composition "HoatHinh": dựng các cảnh của một tập theo mốc câu. Mỗi lần render chỉ một vài cảnh (props canh),
// scripts/render-canh.mjs nối các clip và ghép audio (edit-yeu-cau.md, Dựng cảnh).
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, type CalculateMetadataFunction} from 'remotion';
import {Audio} from '@remotion/media';
import {TAP} from '../tap';
import {FPS} from '../types';
import {CanhCtx, chiaCanh, type Cau} from './cau';
import {KhauCtx, type NhipMieng} from './phang/mieng-noi';

export type HoatHinhProps = {
  ma: string;
  canh: number[]; // id cảnh cần dựng; rỗng = tất cả
  giong: string; // audio nghe thử trong Studio (giọng tạm hoặc giọng thật), trong public/
  amThanh: boolean; // false khi render từng cảnh (audio ghép sau)
  cau: Cau[]; // calculateMetadata điền
  khau?: NhipMieng[]; // calculateMetadata điền từ khau.json; tập không có file thì miệng đóng mở đều như cũ
};

const chon = (p: HoatHinhProps, fps: number) => {
  const tap = TAP[p.ma];
  if (!tap) throw new Error(`Chưa có dữ liệu cảnh cho ${p.ma} trong src/tap/`);
  const khoang = chiaCanh(p.cau, tap, fps);
  return khoang.map((k, j) => ({...k, def: tap[j]})).filter((k) => !p.canh.length || p.canh.includes(k.id));
};

export const tinhHoatHinh: CalculateMetadataFunction<HoatHinhProps> = async ({props}) => {
  // props.cau có sẵn (truyền từ script, ví dụ mốc câu bản cũ để soát hình) thì dùng luôn, không đọc cau.json
  let cau: Cau[] = props.cau ?? [];
  if (!cau.length) {
    const r = await fetch(staticFile(`${props.ma}/cau.json`));
    if (!r.ok) throw new Error(`Thiếu public/${props.ma}/cau.json: chạy node scripts/moc-cau.mjs ${props.ma}`);
    cau = await r.json();
  }
  let khau = props.khau ?? [];
  if (!khau.length) {
    const r = await fetch(staticFile(`${props.ma}/khau.json`));
    if (r.ok) khau = await r.json();
  }
  const ds = chon({...props, cau}, FPS);
  const dai = ds.reduce((a, k) => a + k.den - k.tu, 0);
  return {props: {...props, cau, khau}, durationInFrames: Math.max(1, dai)};
};

export const HoatHinh: React.FC<HoatHinhProps> = (p) => {
  const ds = chon(p, FPS);
  let o = 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {ds.map((k) => {
        const from = o; o += k.den - k.tu;
        const C = k.def.C;
        return (
          <Sequence key={k.id} from={from} durationInFrames={k.den - k.tu} name={`Cảnh ${k.id}: ${k.def.ten}`}>
            <CanhCtx.Provider value={{cau: p.cau, i0: k.i0, tu: k.tu, dur: k.den - k.tu, fps: FPS}}>
              <KhauCtx.Provider value={p.khau?.length ? {ds: p.khau, goc: k.tu} : null}><C /></KhauCtx.Provider>
            </CanhCtx.Provider>
            {p.amThanh ? <Audio src={staticFile(p.giong)} trimBefore={k.tu} trimAfter={k.den} /> : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
