// Bảng duyệt kho hình riêng của hm001 (không nằm trong video). Xem:
//   npx remotion still src/tap/hm001/bang-duyet.tsx Hm001Vai out/hm001/duyet/vai.png
//   (Hm001Quy: phương án cho Quý; Hm001Do: đạo cụ; Hm001Nguoi: ma nơ canh, Hắc Mẫu; BangCanh --props='{"ma":"hm001-hop-dem"}': nền)
import React from 'react';
import {AbsoluteFill, Composition, registerRoot, Still} from 'remotion';
import './phang/vai-hm001';
import './phang/nen-hm001';
import {TOC_QUY_THU} from './phang/toc-quy';
import {DS_DO_HM001, DuiCuiTem, HacMau, ManoCanh} from './phang/do-hm001';
import {NguoiPhang} from '../../hoat-hinh/phang/NguoiPhang';
import {DOAN, MA_VAI, NHOM_VAI} from '../../hoat-hinh/phang/vai';
import {BangCanh} from '../../hoat-hinh/phang/canh/BangCanh';

const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const Nhan: React.FC<{x: number; y: number; w: number; a: string; b?: string}> = ({x, y, w, a, b}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', fontFamily: CHU, color: '#141414', lineHeight: 1.2}}>
    <div style={{fontSize: 22, fontWeight: 700}}>{a}</div>{b ? <div style={{fontSize: 17}}>{b}</div> : null}
  </div>
);

const Vai: React.FC = () => {
  const ds = MA_VAI.filter((m) => NHOM_VAI[m] === 'hm001' && !m.includes('manocanh') && m !== 'hm001-hac-mau');
  return (
    <AbsoluteFill style={{backgroundColor: '#8a8a8a'}}>
      {ds.map((ma, i) => {
        const cx = (i % 7) * 343 + 171, chan = Math.floor(i / 7) * 460 + 390;
        return (
          <React.Fragment key={ma}>
            <NguoiPhang x={cx} y={chan} s={0.72} seed={ma} vai={ma} />
            <Nhan x={cx} y={chan + 18} w={330} a={ma.replace('hm001-', '')} b={DOAN[ma].ten} />
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// Thử tóc cho Quý (áo đã chốt bản C). Chọn xong thì đặt kieuToc trong vai-hm001.
const TEN_TOC = ['mái chéo tỉa nhọn', 'hai mái rẽ giữa', 'chỏm vểnh', 'buộc củ nhỏ', 'tỉa tầng, đuôi vểnh'];
const Quy: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#8a8a8a'}}>
    {TOC_QUY_THU.map((kieuToc, i) => {
      const x = 200 + i * 400;
      return (
        <React.Fragment key={kieuToc}>
          <NguoiPhang x={x} y={640} s={1.25} seed="quy" vai={{...DOAN['hm001-quy'], kieuToc}} tayP={32} cam={{P: <g transform="scale(0.62)"><DuiCuiTem /></g>}} />
          <Nhan x={x} y={680} w={390} a={String(i + 1)} b={TEN_TOC[i]} />
        </React.Fragment>
      );
    })}
  </AbsoluteFill>
);

const Nguoi: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#8a8a8a'}}>
    <ManoCanh x={260} y={820} s={1.15} seed="mnc1" />
    <Nhan x={260} y={850} w={400} a="Ma nơ canh Diệu nhập" b="mặt trơn, cụt tay phải" />
    <ManoCanh du x={640} y={820} s={1.15} seed="mnc2" />
    <Nhan x={640} y={850} w={400} a="Ma nơ canh mới" b="đủ hai tay (chương 10)" />
    <HacMau x={1330} y={820} s={1.15} />
    <Nhan x={1330} y={850} w={500} a="Hắc Mẫu" b="sáu tay, dịu dàng" />
  </AbsoluteFill>
);

const Do: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#8a8a8a'}}>
    {DS_DO_HM001.map(([ten, nhan, hinh, s, gy], i) => {
      const x = (i % 6) * 400, y = Math.floor(i / 6) * 440;
      return (
        <React.Fragment key={ten}>
          <svg width={392} height={432} style={{position: 'absolute', left: x + 4, top: y + 4, background: '#b9b4a8', borderRadius: 12, overflow: 'hidden'}}>
            <g transform={`translate(196 ${400 * gy}) scale(${s})`}>{hinh}</g>
          </svg>
          <Nhan x={x + 200} y={y + 390} w={390} a={nhan} />
        </React.Fragment>
      );
    })}
  </AbsoluteFill>
);

registerRoot(() => (
  <>
    <Still id="Hm001Vai" component={Vai} width={2400} height={1840} />
    <Still id="Hm001Quy" component={Quy} width={2000} height={780} />
    <Still id="Hm001Nguoi" component={Nguoi} width={1800} height={940} />
    <Still id="Hm001Do" component={Do} width={2400} height={2200} />
    <Composition id="BangCanh" component={BangCanh} width={1920} height={1140} fps={30} durationInFrames={1} defaultProps={{ma: 'hm001-hop-dem'}} />
  </>
));
