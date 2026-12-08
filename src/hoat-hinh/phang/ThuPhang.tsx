// Bản thử nét phẳng (2026-12-08): 21 câu đầu chương 1 ld001, nhân vật vẽ bằng SVG, cứ một hai câu đổi góc hoặc có chuyển động mới.
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame, type CalculateMetadataFunction} from 'remotion';
import {Audio} from '@remotion/media';
import {FPS} from '../../footagePlan';
import {CanhCtx, timCau, useCanh, type Cau} from '../cau';
import {Canh} from '../Canh';
import {Den, Lua, Tro, Vat, rungVat} from '../hieu-ung';
import {theoMoc} from '../dong';
import {NguoiPhang} from './NguoiPhang';
import {BongHoiUc, ChuBat, KhoaCua, Tua, Than, VetMui} from './hieu-ung-phang';

const KHO = 'kho/nen/nen-kho-dem.webp';
const Y = 1010;
const KIEU = {x: 1300, cao: 640};
const S = 1.2; // cỡ nhân vật
// Nền vẽ kỹ làm mềm và bớt màu để nhân vật nét phẳng nổi lên, hợp nhau hơn
const LOC = 'blur(1.4px) saturate(0.78) contrast(0.92)';

const Kieu: React.FC<{xoay?: number}> = ({xoay = 0}) => (
  <>
    <Den x={KIEU.x} y={760} r={520} mau="rgba(230,40,30,0.5)" muc={0.35} seed="kho-do" />
    <Vat src="ld001/kieu-hoa.webp" x={KIEU.x} y={Y} cao={KIEU.cao} xoay={xoay} bong={820} loc="brightness(0.85) saturate(0.9)" />
  </>
);
const DenTren: React.FC = () => <Den x={960} y={240} r={730} mau="rgba(255,165,65,0.85)" muc={0.55} seed="kho-tren" />;

// 1. Đám cháy năm xưa
const C1: React.FC = () => {
  const {dur} = useCanh();
  return (
    <Canh nen="kho/nen/nen-tiem-chay-dem.webp" locNen={LOC} mo={[true, false]} moc={[[0, 1.0, 960, 560], [dur, 1.12, 960, 520]]}>
      {[180, 560, 960, 1360, 1740].map((x, k) => <Lua key={x} x={x} y={800} rong={420} muc={1.3} seed={`chay-sau-${k}`} />)}
      {[360, 760, 1160, 1560].map((x, k) => <Lua key={x} x={x} y={1070} rong={360} muc={1.1} seed={`chay-truoc-${k}`} />)}
      <Den x={960} y={800} r={900} mau="rgba(255,120,40,0.8)" muc={0.6} seed="chay" />
      <Tro so={40} seed="tro-chay" mau="rgba(255,180,90,0.9)" />
      <ChuBat chu="MƯỜI NĂM TRƯỚC" tu={4} den={dur} x={960} y={180} co={84} xoay={-3} />
    </Canh>
  );
};

// 2. Mười năm sau: xe đen đến đón
const C2: React.FC = () => {
  const {n, e, dur} = useCanh();
  const xe = n('Mười năm sau', 1.2), le = n('Mười năm sau', 3.6);
  return (
    <Canh nen="kho/nen/nen-pho-tran-ngay.webp" gio="ngay" locNen="blur(1.4px) saturate(0.75) brightness(1.05)" mo={[false, true]} moc={[[0, 1.0, 960, 560], [le, 1.04, 1100, 600], [dur, 1.1, 1250, 640]]}>
      <ChuBat chu="MƯỜI NĂM SAU" tu={2} den={xe + 10} x={960} y={170} co={84} xoay={-3} />
      <Vat src="kho/dc/bang-09-3.webp" x={theoMoc(useCurrentFrame(), [[xe, -500], [xe + 45, 760]])} y={1000} cao={300} bong={600} />
      <NguoiPhang x={1420} y={1000} s={S} seed="dong" vienSang="rgba(255,255,255,0.3)" quay={[[0, 0], [xe, -0.8]]} nhin={[[0, 0], [xe, -1]]}
        bieu={[[0, 'thuong'], [le, 'lo']]} moHoi={[[le + 20, e('Mười năm sau')]]} tayP={[[0, 8], [le, 8], [le + 10, 30]]} />
    </Canh>
  );
};

// 3. Đêm thứ ba, khóa trong kho
const C3: React.FC = () => {
  const {n, dur} = useCanh();
  const khoa = n('Đêm thứ ba', 1.0);
  return (
    <Canh nen={KHO} locNen={LOC} moc={[[0, 1.1, 700, 620], [dur, 1.14, 680, 640]]} rung={[khoa]}>
      <DenTren />
      <NguoiPhang x={700} y={Y} s={S} seed="dong" quay={[[0, 0], [khoa, -1]]} nhin={[[0, 0], [khoa, -1]]} giat={[khoa]} bieu={[[0, 'thuong'], [khoa, 'so']]} />
      <ChuBat chu="CẠCH!" tu={khoa} den={dur} x={260} y={420} co={110} xoay={-10} />
    </Canh>
  );
};

// 4–6. Kiệu giữa kho, tự rung, có người ho
const C4: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const rung = n('Nó tự rung lên'), ho = n('Bên trong có người ho');
  const xoay = rungVat(frame, rung, 40, 1.4) + rungVat(frame, rung + 14, 30, 1.0);
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, false]} moc={[[0, 1.0, 700, 560], [30, 1.0, 960, 560], [rung, 1.06, 1050, 600], [ho, 1.12, 1100, 560], [dur, 1.14, 1100, 560]]} rung={[rung]}>
      <DenTren />
      <Kieu xoay={xoay} />
      <NguoiPhang x={560} y={Y} s={S} seed="dong" quay={[[0, 0], [20, 0.7]]} nhin={[[0, 0], [20, 1]]} giat={[rung, ho]}
        bieu={[[0, 'thuong'], [rung, 'so'], [ho + 20, 'lo']]} run={[[rung, rung + 40]]} tayT={[[0, 8], [ho, 8], [ho + 8, 40]]} tayP={[[0, 8], [ho, 8], [ho + 8, 40]]} />
      <ChuBat chu="RUNG... RUNG..." tu={rung} den={ho} x={1300} y={300} co={80} xoay={4} />
      <ChuBat chu="khụ... khụ..." tu={ho + 4} den={dur} x={1320} y={330} co={70} xoay={-4} mau="#cfd8e6" />
    </Canh>
  );
};

// 7. Hồi ức tiếng ho, cha hút thuốc lào
const C5: React.FC = () => {
  const {dur} = useCanh();
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, false]} moc={[[0, 1.12, 1000, 560], [dur, 1.16, 900, 520]]}>
      <DenTren />
      <Kieu />
      <NguoiPhang x={560} y={Y} s={S} seed="dong" quay={0.4} nhin={[[0, 1], [20, 0.4]]} nhinY={[[0, 0], [20, -1]]} bieu={[[0, 'lo'], [24, 'buon']]} tayT={40} tayP={[[0, 40], [20, 12]]} />
      <BongHoiUc tu={10} den={dur} x={880} y={330} tuDau={[600, 470]} r={210}>
        <NguoiPhang x={190} y={500} s={0.95} vai="dv-dan-ong-gay" tu="ngoi" seed="cha" quay={-0.3} bieu={[[0, 'buon']]} nhinY={-0.3} />
      </BongHoiUc>
    </Canh>
  );
};

// 8. Áp tay lên màn kiệu: Cha, con về rồi
const C6: React.FC = () => {
  const {n, e, dur} = useCanh();
  const toi = n('Tôi áp tay', 0.3);
  const cha = e('Tôi áp tay') - 42;
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, false]} moc={[[0, 1.06, 900, 600], [toi + 60, 1.14, 1050, 560], [dur, 1.2, 1060, 540]]}>
      <DenTren />
      <Kieu />
      <NguoiPhang x={[[toi, 560], [toi + 60, 960]]} y={Y} s={S} seed="dong" quay={0.8} nhin={1}
        bieu={[[0, 'buon'], [cha, 'thuong']]} tayP={[[toi + 50, 10], [toi + 70, 85]]} noi={[[cha, e('Tôi áp tay')]]} />
    </Canh>
  );
};

// 9. Cận mặt: Lần này, con sẽ đốt cho hết
const C7: React.FC = () => {
  const frame = useCurrentFrame();
  const {e, dur} = useCanh();
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, false]} moc={[[0, 2.3, 970, 660], [dur, 2.45, 975, 650]]}>
      <DenTren />
      <Den x={1080} y={440} r={260} mau="rgba(255,120,40,0.85)" muc={0.4 + 0.15 * Math.sin(frame / 3)} seed="lua-mat" />
      <NguoiPhang x={960} y={Y} s={S} seed="dong" quay={0.6} nhin={1} bieu={[[0, 'dutKhoat']]} noi={[[4, e('Lần này')]]} />
    </Canh>
  );
};

// 10–11. Cạch: kiệu nghiêng trái rồi trở về
const C8: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const ng = n('Chiếc kiệu nghiêng');
  const xoay = rungVat(frame, 0, 12, 1.6) + theoMoc(frame, [[ng, 0], [ng + 20, -5], [ng + 50, -5], [ng + 70, 0]]);
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, false]} moc={[[0, 1.0, 960, 540], [dur, 1.06, 1150, 560]]} rung={[0]}>
      <DenTren />
      <Kieu xoay={xoay} />
      <NguoiPhang x={760} y={Y} s={S} seed="dong" quay={0.7} nhin={1} giat={[0]} bieu={[[0, 'so']]} tayT={[[0, 10], [6, 60]]} tayP={[[0, 80], [6, 60]]} run={[[ng, ng + 60]]} />
      <ChuBat chu="CẠCH." tu={0} den={ng} x={1320} y={300} co={130} />
    </Canh>
  );
};

// 12. Tua đỏ đung đưa, không có gió
const C9: React.FC = () => {
  const {dur} = useCanh();
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, false]} moc={[[0, 2.0, 1300, 520], [dur, 2.2, 1300, 540]]} toi={[[0, 0.15], [dur, 0.3]]}>
      <DenTren />
      <Kieu />
      <Tua x={1150} y={452} so={6} cach={60} dai={170} />
    </Canh>
  );
};

// 13. Tôi đứng im
const C10: React.FC = () => {
  const {dur} = useCanh();
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, false]} moc={[[0, 1.7, 820, 520], [dur, 1.8, 820, 520]]} toi={[[0, 0.1], [dur, 0.2]]}>
      <DenTren />
      <Kieu />
      <NguoiPhang x={820} y={Y} s={S} seed="dong" quay={0.3} nhin={[[0, 0.8], [15, -0.6]]} bieu={[[0, 'so']]} moHoi={[[2, dur]]} run={[[0, dur]]} tayT={14} tayP={14} />
    </Canh>
  );
};

// 14–15. Ổ khóa ngoài cửa, chìa xoay hai vòng, tiếng giày đi xa
const C11: React.FC = () => {
  const {n, dur} = useCanh();
  const xoay = n('Lúc nãy', 1.6), giay = n('Lúc nãy', 3.6);
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, false]} moc={[[0, 1.0, 960, 540], [dur, 1.08, 960, 600]]} toi={[[0, 0.05]]}>
      <AbsoluteFill style={{left: -96, top: -54}}><KhoaCua xoayTu={xoay} xoayDen={xoay + 50} /></AbsoluteFill>
      <ChuBat chu="cạch... cạch..." tu={xoay + 8} den={giay} x={1350} y={360} co={64} mau="#d7cdb8" />
      <ChuBat chu="cộp" tu={giay} den={giay + 30} x={1500} y={880} co={56} mau="#a9a091" xoay={2} />
      <ChuBat chu="cộp" tu={giay + 28} den={giay + 58} x={1650} y={850} co={46} mau="#8f877a" xoay={-3} />
      <ChuBat chu="cộp" tu={giay + 56} den={giay + 86} x={1790} y={820} co={36} mau="#6f685e" xoay={2} />
    </Canh>
  );
};

// 16. Ngọn đèn dầu trên đống giấy bạc
const DongGiay: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    {[0, 1, 2, 3, 4, 5].map((k) => (
      <rect key={k} x={x - 120 + (k % 2) * 10} y={y - 22 * (k + 1)} width={240} height={24} rx={3} fill={k % 2 ? '#d9d6cf' : '#c9c5bb'} stroke="#1b1414" strokeWidth={5} transform={`rotate(${(k % 3 - 1) * 2} ${x} ${y - 22 * k})`} />
    ))}
  </svg>
);
const C12: React.FC = () => {
  const frame = useCurrentFrame();
  const {dur} = useCanh();
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, false]} moc={[[0, 1.25, 760, 700], [dur, 1.3, 760, 680]]}>
      <Den x={760} y={780} r={480} mau="rgba(255,170,70,0.9)" muc={0.55 + 0.12 * Math.sin(frame / 2.3) * Math.sin(frame / 5.1)} seed="den-giay" />
      <DongGiay x={760} y={Y} />
      <Vat src="kho/dc/bang-01-1.webp" x={760} y={Y - 132} cao={130} bong={0} />
      <NguoiPhang x={1120} y={Y} s={S} seed="dong" lat quay={0.5} nhin={1} nhinY={0.6} bieu={[[0, 'lo']]} />
    </Canh>
  );
};

// 17–19. Mùi giấy ẩm, keo hồ, rồi mùi khét
const C13: React.FC = () => {
  const {n, dur} = useCanh();
  const keo = n('Mùi keo hồ'), khet = n('Và dưới hai mùi');
  const mui: [number, number] = [960 + 0.6 * 18 * S, Y - 266 * S];
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, false]} moc={[[0, 1.5, 960, 560], [khet, 1.6, 960, 540], [dur, 1.8, 960, 520]]}>
      <DenTren />
      <NguoiPhang x={960} y={Y} s={S} seed="dong" quay={[[0, 0], [khet, 0.3]]} nhinY={[[0, -0.5]]}
        bieu={[[0, 'thuong'], [keo, 'thuong'], [khet + 10, 'ngui']]} ngui={[[0, 30], [keo, keo + 30], [khet, khet + 50]]} />
      <VetMui tu={0} den={keo + 10} x0={560} y0={1000} x1={mui[0] - 30} y1={mui[1]} mau="#9fb39c" />
      <VetMui tu={keo} den={khet + 10} x0={1400} y0={1000} x1={mui[0] + 30} y1={mui[1]} mau="#e3c56a" />
      <VetMui tu={khet + 6} den={dur} x0={1500} y0={1080} x1={mui[0] + 40} y1={mui[1] + 10} mau="rgba(60,50,48,0.8)" day={12} so={3} />
    </Canh>
  );
};

// 20–21. Mười năm rồi vẫn nhận ra: lửa lóe lên trong mắt, than âm ỉ dưới sàn
const C14: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const doLa = n('Đó là mùi');
  const loe = Math.max(0, Math.sin(frame / 2.2)) * theoMoc(frame, [[0, 0], [8, 0.8], [doLa, 0.3], [doLa + 30, 0]]);
  return (
    <Canh nen={KHO} locNen={LOC} mo={[false, true]} moc={[[0, 1.6, 960, 520], [doLa, 1.4, 960, 560], [dur, 1.0, 960, 560]]} toi={[[0, 0], [dur - 40, 0.2], [dur, 0.6]]}>
      <DenTren />
      <Kieu />
      <Than tu={doLa} />
      <NguoiPhang x={760} y={Y} s={S} seed="dong" quay={0.4} nhin={[[0, 0], [doLa, 1]]} bieu={[[0, 'lo'], [doLa + 20, 'buon']]} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, rgba(255,110,30,0.65), rgba(255,60,0,0) 70%)', opacity: loe, mixBlendMode: 'screen'}} />
    </Canh>
  );
};

const CAT: {neo: string; C: React.FC}[] = [
  {neo: 'Cha tôi mất', C: C1}, {neo: 'Mười năm sau', C: C2}, {neo: 'Đêm thứ ba', C: C3}, {neo: 'Giữa kho là', C: C4},
  {neo: 'Tiếng ho ấy', C: C5}, {neo: 'Tôi áp tay', C: C6}, {neo: 'Lần này', C: C7}, {neo: 'Cạch', C: C8},
  {neo: 'Mấy sợi tua', C: C9}, {neo: 'Tôi đứng im', C: C10}, {neo: 'Cửa kho khóa', C: C11}, {neo: 'Trong kho chỉ còn', C: C12},
  {neo: 'Mùi giấy ẩm', C: C13}, {neo: 'Mười năm rồi', C: C14},
];
const HET = 'Khụ';

const chia = (cau: Cau[]) => {
  let tu = 0;
  const mo = CAT.map((c) => (tu = timCau(cau, c.neo, tu)));
  const het = Math.round(cau[timCau(cau, HET, tu)].start * FPS);
  return CAT.map((c, k) => ({...c, i0: mo[k], tu: Math.round(cau[mo[k]].start * FPS), den: k + 1 < CAT.length ? Math.round(cau[mo[k + 1]].start * FPS) : het}));
};

export type ThuPhangProps = {cau: Cau[]};
export const tinhThuPhang: CalculateMetadataFunction<ThuPhangProps> = async ({props}) => {
  const cau: Cau[] = await (await fetch(staticFile('ld001/cau.json'))).json();
  const ds = chia(cau);
  return {props: {...props, cau}, durationInFrames: ds[ds.length - 1].den};
};

export const ThuPhang: React.FC<ThuPhangProps> = ({cau}) => {
  const ds = chia(cau);
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {ds.map((k) => (
        <Sequence key={k.neo} from={k.tu} durationInFrames={k.den - k.tu} name={k.neo}>
          <CanhCtx.Provider value={{cau, i0: k.i0, tu: k.tu, dur: k.den - k.tu, fps: FPS}}>
            <k.C />
          </CanhCtx.Provider>
        </Sequence>
      ))}
      <Audio src={staticFile('ld001/giong-tam.wav')} trimAfter={ds[ds.length - 1].den} />
    </AbsoluteFill>
  );
};
