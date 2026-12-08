// Cảnh 19–21 (chương 6): lẻn vào kho đêm; đốt giấy vàng, tro xếp chữ cha (có hồi ức đêm cháy);
// bóng cha trong kiệu, gió ấm, Đồng vừa khóc vừa cười, dòng chữ tro cuối cùng.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {useCanh} from '../../hoat-hinh/cau';
import {Canh, type MocMay} from '../../hoat-hinh/Canh';
import {NhanVat} from '../../hoat-hinh/NhanVat';
import {TroChu, type DongTro} from '../../hoat-hinh/TroChu';
import {Den, Lua, Tro, Vat, rungVat} from '../../hoat-hinh/hieu-ung';
import {theoMoc} from '../../hoat-hinh/dong';

const Y = 1010;
const KHO = 'kho/nen/nen-kho-dem.webp';
const CHAU = {x: 990, y: 1015, cao: 150}; // chậu sành và xấp giấy vàng (kho/dc/bang-10-1)
const MIENG = {x: 950, y: 1015 - 112}; // miệng chậu
const DenTren: React.FC = () => <Den x={960} y={240} r={730} mau="rgba(255,165,65,0.85)" muc={0.45} seed="kho-tren" />;
const Kieu: React.FC<{xoay?: number}> = ({xoay = 0}) => (
  <>
    <Den x={1270} y={760} r={550} mau="rgba(230,40,30,0.55)" muc={0.35} seed="kho-do" />
    <Vat src="ld001/kieu-hoa.webp" x={1270} y={Y} cao={640} xoay={xoay} bong={820} loc="brightness(0.8) saturate(0.9)" />
  </>
);

// Cửa kho mở hé bên trái: vệt sáng đèn lồng ngoài sân hắt vào
const CuaHe: React.FC<{mo: number}> = ({mo}) => (
  <AbsoluteFill style={{opacity: mo, background: 'linear-gradient(100deg, rgba(255,200,130,0.45) 0%, rgba(255,200,130,0.12) 18%, rgba(255,200,130,0) 32%)', mixBlendMode: 'screen'}} />
);

export const Canh19: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const mo = n('Cánh cửa sắt'), vao = n('Tôi bước vào một mình');
  return (
    <Canh
      nen={KHO} mo={[true, false]}
      moc={[[0, 1.06, 500, 600], [vao, 1.03, 700, 600], [n('Chiếc kiệu cháy dở đứng'), 1.06, 1100, 600], [dur, 1.06, 1000, 620]]}
      toi={[[0, 0.55], [mo, 0.55], [mo + 30, 0.25], [dur, 0.2]]}
      rung={[mo]}
    >
      <CuaHe mo={theoMoc(frame, [[mo, 0], [mo + 20, 1]])} />
      <DenTren />
      <Kieu />
      <NhanVat vai="dv-ong-cu" tt="1-1" x={120} y={Y} cao={600} sang={0.5} vao={n('Bác đứng ngoài canh')} huongVao={-1} />
      <NhanVat vai="dv-co-gai-tre" tt="5-1" x={[[vao, 160], [vao + 150, 700]]} y={Y} cao={700} vao={vao} huongVao={-1} />
      <Den x={theoMoc(frame, [[vao, 240], [vao + 150, 780]])} y={640} r={300} mau="rgba(255,170,70,0.9)" muc={theoMoc(frame, [[vao, 0], [vao + 14, 0.6]])} seed="den-tay" />
    </Canh>
  );
};

// Hồi ức đêm cháy mười năm trước: tiệm cháy ngùn ngụt, dân trấn đứng xa, ông Tần đứng cuối đám đông
const DemChay: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#100604'}}>
    <Img src={staticFile('kho/nen/nen-tiem-chay-dem.webp')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7) sepia(0.6) saturate(1.6) hue-rotate(-15deg)'}} />
    <Lua x={700} y={760} rong={300} seed="chay-1" />
    <Lua x={1050} y={700} rong={360} seed="chay-2" />
    <Lua x={1400} y={780} rong={260} seed="chay-3" />
    <Tro so={60} seed="tan-chay" vung={[400, 100, 1600, 800]} mau="rgba(255,170,80,0.95)" />
    {[['dv-dan-lang-nam', '1-1', 260], ['dv-dan-lang-nu', '1-2', 420], ['dv-dan-lang-nam', '1-3', 1560], ['dv-dan-lang-nu', '1-1', 1700]].map(([vai, tt, x]) => (
      <NhanVat key={`${vai}${tt}${x}`} vai={vai as string} tt={tt as string} x={x as number} y={1075} cao={520} sang={0.35} />
    ))}
    <NhanVat vai="dv-dai-gia" tt="1-1" x={1840} y={1000} cao={430} sang={0.55} />
    <AbsoluteFill style={{background: 'rgba(255,90,20,1)', opacity: 0.12, mixBlendMode: 'screen'}} />
  </AbsoluteFill>
);

const MAY_NOI: MocMay = [0, 1.1, 950, 640];

export const Canh20: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const chay = n('Tôi châm lửa'), xanh = n('Lửa bốc lên', 1.8), khoi = n('Khói bay lên');
  const hoiUc = n('Rồi tôi nhớ đêm ấy'), to5 = n('Tờ thứ năm'), tan = n('Tro tan');
  const dong: DongTro[] = [
    {tu: n('Mạc Đồng'), chu: 'Mạc Đồng', den: n('Tờ giấy vàng thứ hai')},
    {tu: n('Con gái ngoan'), chu: 'Con gái ngoan', den: n('Tờ giấy vàng thứ hai')},
    {tu: n('Cô Hà bán'), chu: 'Cô Hà bán ngày sinh con', den: n('Nó yếu')},
    {tu: n('Cha biết'), chu: 'Cha biết. Cha không giận.', den: n('Tờ thứ ba')},
    {tu: n('Nó yếu'), chu: 'Nó yếu, nó sợ.', den: n('Tờ thứ ba')},
    {tu: n('Họ cần con'), chu: 'Họ cần con làm cô dâu sống', den: n('Cha nói: lấy mạng'), run: true},
    {tu: n('Cha đến xin họ'), chu: 'Cha đến xin họ.', den: n('Một mạng đổi'), run: true},
    {tu: n('Cha nói: lấy mạng'), chu: 'Lấy mạng ta, đừng lấy con ta.', den: n('Tôi nghẹn'), run: true},
    {tu: n('Một mạng đổi'), chu: 'Một mạng đổi một canh thiếp.', den: n('Tôi nghẹn'), run: true},
    {tu: n('Họ đặt hạn'), chu: 'Hạn mười năm.', den: n('Tôi nghẹn'), run: true},
    {tu: n('Đêm hàn y, cha'), chu: 'Đêm hàn y, cha tự đốt tiệm.', den: hoiUc},
    {tu: n('Lửa là nhân chứng'), chu: 'Lửa là nhân chứng.', den: hoiUc},
    {tu: n('Họ không ra tay'), chu: 'Họ không ra tay. Họ chỉ nhìn.', den: hoiUc},
    {tu: n('Nhưng cha không đốt hết'), chu: 'Nhưng cha không đốt hết.', den: n('Đốt cho hết')},
    {tu: n('Cha chừa lại nửa'), chu: 'Cha chừa lại nửa chiếc kiệu.', den: n('Đốt cho hết')},
    {tu: n('Đốt cho hết'), chu: 'Đốt cho hết. Chừa một mảnh.'},
    {tu: n('Con còn nhớ không'), chu: 'Con còn nhớ không?'},
  ];
  return (
    <Canh
      nen={KHO} mo={[false, false]}
      moc={[[0, 1.06, 1000, 620], [chay, 1.1, 950, 640], [n('Nó lơ lửng'), 1.14, 950, 560], [n('Tôi đưa tay bịt miệng'), 1.08, 850, 620], [n('Tờ giấy vàng thứ hai'), 1.14, 950, 560],
        [n('Tôi nghẹn'), 1.1, 800, 640], [n('Tờ thứ tư'), 1.14, 950, 560], [to5, 1.14, 950, 560], [n('Đốt hàng mã phải'), 1.1, 850, 620], [dur - 20, 1.1, 950, 640], [dur, ...MAY_NOI.slice(1)] as MocMay]}
      canCanh={[{noi: <DemChay />, tu: hoiUc, den: to5, s: [1.0, 1.08]}]}
      truoc={<TroChu x={MIENG.x + 80} y={330} co={64} dong={dong} tan={tan} />}
    >
      <DenTren />
      <Kieu xoay={rungVat(frame, tan + 40, 30, 0.4)} />
      <Den x={MIENG.x} y={MIENG.y} r={420} mau={frame < xanh ? 'rgba(255,150,50,0.9)' : 'rgba(110,170,255,0.85)'} muc={theoMoc(frame, [[chay, 0], [chay + 15, 0.6]])} seed="lua-chau" />
      <Vat src="kho/dc/bang-01-1.webp" x={600} y={1005} cao={120} bong={120} />
      <Den x={600} y={950} r={240} mau="rgba(255,170,70,0.9)" muc={0.45} seed="den-dat" />
      {/* cột khói thẳng tắp như bị kéo lên */}
      <div style={{position: 'absolute', left: MIENG.x - 40, top: 80, width: 80, height: MIENG.y - 80, background: 'linear-gradient(0deg, rgba(200,205,215,0.45), rgba(200,205,215,0))', filter: 'blur(14px)',
        opacity: theoMoc(frame, [[khoi, 0], [khoi + 40, 0.8], [tan, 0.8], [tan + 40, 0.3]])}} />
      <Vat src="kho/dc/bang-10-1.webp" x={CHAU.x} y={CHAU.y} cao={CHAU.cao} bong={220} />
      <Lua x={MIENG.x} y={MIENG.y} rong={90} mau={frame < xanh ? 'cam' : 'xanh'} muc={theoMoc(frame, [[chay, 0], [chay + 10, 1]])} seed="chau-sanh" />
      <NhanVat vai="dv-co-gai-tre" tt="1-4" lat chop x={720} y={Y} cao={560} giat={[n('Tay tôi run')]}
        mat={[[n('Tôi đưa tay bịt miệng'), 'khoc'], [n('Tờ giấy vàng thứ hai'), null], [n('Tôi nghẹn'), 'khoc'], [n('Tờ thứ tư'), null], [n('Đốt hàng mã phải'), 'nham'], [tan, null]]} />
    </Canh>
  );
};

export const Canh21: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const bong = n('Trong nếp màn'), dung = n('Tôi chỉ đứng đó'), ngoi = n('Tôi ngồi xuống sàn');
  const gio = n('Một làn gió ấm'), cuoi = n('Cho đến khi tờ giấy');
  const run = frame >= dung && frame < ngoi ? Math.sin(frame * 2.1) * 3 : 0;
  return (
    <Canh
      nen={KHO} mo={[false, true]}
      moc={[MAY_NOI, [n('Tôi quay lại'), 1.04, 1050, 600], [bong, 1.14, 1250, 620], [dung, 1.06, 1000, 600], [gio, 1.1, 1100, 600], [ngoi, 1.06, 950, 640], [cuoi, 1.12, 950, 560], [dur, 1.16, 950, 540]]}
      truoc={<>
        <Tro so={40} mo={theoMoc(frame, [[gio, 0], [gio + 30, 0.9], [gio + 200, 0.9], [gio + 260, 0]])} seed="gio-am" vung={[200, 200, 1800, 1000]} mau="rgba(255,190,120,0.9)" />
        <TroChu x={MIENG.x + 80} y={330} co={60} xepTrong={22} tan={dur + 100} seed="tro-cuoi" dong={[
          {tu: n('Hạn mười năm tính'), chu: 'Hạn mười năm tính đến hạ nguyên.', run: true},
          {tu: n('Đêm ấy họ sẽ cần'), chu: 'Đêm ấy họ sẽ cần một cô dâu sống.', run: true},
        ]} />
      </>}
      toi={[[0, 0.05], [bong, 0.05], [bong + 30, 0.18], [cuoi, 0.18], [dur, 0.3]]}
    >
      <DenTren />
      <Kieu xoay={rungVat(frame, 0, 40, 0.5) + rungVat(frame, n('Tấm màn đỏ khẽ lay'), 50, 0.35)} />
      {/* bóng cha ngồi trong nửa kiệu còn lành */}
      <NhanVat vai="dv-dan-ong-gay" tt="3-2" lat x={1150} y={935} cao={380} ma={theoMoc(frame, [[bong, 0], [bong + 60, 1.4], [cuoi, 1.4], [dur, 0.4]])} />
      <Den x={1150} y={800} r={260} mau="rgba(170,210,255,0.8)" muc={theoMoc(frame, [[bong, 0], [bong + 60, 0.35], [cuoi, 0.35], [dur, 0.1]])} seed="hao-quang" />
      <Vat src="kho/dc/bang-10-1.webp" x={CHAU.x} y={CHAU.y} cao={CHAU.cao} bong={220} />
      <Lua x={MIENG.x} y={MIENG.y} rong={70} mau="xanh" muc={theoMoc(frame, [[0, 0.6], [cuoi, 0.5], [cuoi + 20, 1], [dur, 0.4]])} seed="chau-sanh" />
      <Den x={MIENG.x} y={MIENG.y} r={360} mau="rgba(110,170,255,0.85)" muc={0.45} seed="lua-chau" />
      {frame < dung || frame >= ngoi ? <Vat src="kho/dc/bang-01-1.webp" x={600} y={1005} cao={120} bong={120} /> : null}
      <NhanVat vai="dv-co-gai-tre" tt="1-4" lat chop x={720} y={Y} cao={560} hien={[0, dung]} giat={[n('Tôi quay lại')]} mat={[[n('Tôi quay lại'), 'khoc']]} />
      <NhanVat vai="dv-co-gai-tre" tt="5-2" chop x={640 + run * 0.3} y={Y} cao={700} hien={[dung, ngoi]} mat={[[n('Cha, tôi nói'), 'nham'], [n('Tấm màn đỏ khẽ lay'), null]]} />
      {frame >= dung && frame < ngoi ? <Den x={740 + run} y={560} r={280} mau="rgba(255,170,70,0.9)" muc={0.55} seed="den-tay" /> : null}
      <NhanVat vai="dv-co-gai-tre" tt="6-3" x={680} y={Y} cao={480} hien={[ngoi, dur]} mat={[[ngoi + 10, 'cuoi-meu'], [cuoi, null]]} giat={[cuoi + 10]} />
    </Canh>
  );
};
