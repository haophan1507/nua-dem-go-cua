// Vẽ một bối cảnh code thành lớp SVG phủ đúng ô nền cũ (x -96..2016, y -54..1134), tọa độ bên trong là tọa độ sân khấu.
import React from 'react';
import {BOI_CANH} from './ds-canh';
import {BangMau, type Gio, type ThoiTiet} from './mau';

const KHUNG = {position: 'absolute' as const, left: -96, top: -54, width: 2112, height: 1188, overflow: 'visible' as const};

export const NenCode: React.FC<{ma: string; gio: Gio; tt?: ThoiTiet; lop?: 'sau' | 'truoc'}> = ({ma, gio, tt = 'quang', lop = 'sau'}) => {
  const bc = BOI_CANH[ma];
  if (!bc) throw new Error(`NenCode: không có bối cảnh "${ma}" trong BOI_CANH`);
  const {Sau, Quang, Truoc} = bc;
  if (lop === 'truoc' && !Truoc) return null;
  return (
    <svg style={KHUNG} viewBox="-96 -54 2112 1188">
      <BangMau gio={gio} tt={tt}>
        {lop === 'sau' ? <><Sau />{Quang ? <Quang /> : null}</> : Truoc ? <Truoc /> : null}
      </BangMau>
    </svg>
  );
};
