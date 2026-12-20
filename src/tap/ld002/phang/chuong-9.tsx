// Chương 9 ld002 (Đêm rằm), 2026-12-14: cảnh 38–43 theo bang-canh.md 9.1–9.6. Nha giữ vet 1.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi} from '../../../hoat-hinh/phang/khuon';
import {EmBe} from './do-ld002';
import {BaoTan, KeGuong, MatBao, SongTron, chuTroi, domBay} from './do-ld002-b';
import {chu, DEN_DAU, LUAT, NGOI, TRANG, XANH, Y} from './chung';

const NHA = 'nha', ME = 'me', LUC = 'luc', BACH = 'bach', CHA = 'cha';
const W = 1920, H = 1080;
const BeLon: React.FC = () => <g transform="translate(10 -30)"><EmBe s={1.35} ngu={false} /></g>;

// Bốn em về ôm chị trên mặt nước rồi mờ đi (toàn khung)
const BonEmVe: React.FC<{mo?: number}> = ({mo: moDich = 0}) => {
  const mo = interpolate(useCurrentFrame(), [15, 150], [0, moDich], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
  <>
    <svg width={W} height={H} style={{position: 'absolute'}}><rect width={W} height={H} fill="#13202c" /><ellipse cx={960} cy={1040} rx={1100} ry={200} fill="#2d4a5a" /></svg>
    <NguoiPhang x={960} y={Y} s={1.3} vai="ld002-nha" seed="nha-om" vet={1} tu="quy" quay={0} nhin={0} bieu={[[0, 'khoc']]} tayT={70} tayP={70} />
    {[['ld002-em-hai', 560, 1.1], ['ld002-em-ba', 1340, 1.0], ['ld002-em-tu', 1600, 0.9]].map(([v, x, s], k) => (
      <div key={k} style={{position: 'absolute', inset: 0, opacity: 1 - mo}}>
        <NguoiPhang x={x as number} y={Y} s={s as number} vai={v as string} seed={`ve-${k}`} quay={0} nhin={k === 0 ? 1 : -1} bieu={[[0, 'thuong']]} ma={0.3} />
        {k === 0 ? ( // em Hai bế em Út trước ngực
          <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform={`translate(${x as number} ${Y - 92})`}>
              <EmBe s={1.1} ngu={false} />
              <circle cx={-18} cy={30} r={12} fill="#e9d3c6" stroke="#1b1414" strokeWidth={4} /><circle cx={42} cy={22} r={12} fill="#e9d3c6" stroke="#1b1414" strokeWidth={4} />
            </g>
          </svg>
        ) : null}
      </div>
    ))}
  </>
  );
};
// Mặt Bảo tan thành nước, mắt em Út mỉm cười rồi tan
const MatTan: React.FC = () => <><MatBao kieu="ut" cuoi={0.5} /><BaoTan tu={3.6} den={6.6} /></>;

// ======================================================================== cảnh 38: bà dì không giận, "mặt cháu"
const DAN38: DanCanh = {
  nen: 'phong-ngu', gio: 'chieu', y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 560, h: 1, vet: 1},
    me: {vai: 'ld002-me', x: 1000, h: 1, cam: {T: <BeLon />}},
    luc: {vai: 'ld002-di-luc', x: 1460, h: -1},
  },
};

// @@canh 38
export const NHIP38: Nhip[] = [
  canMat({neo: 'Bà dì Lục không giận', ten: 'bà dì không giận; đó là điều tôi sợ nhất', ai: LUC, phong: [2.0, 2.1],
    nguoi: {luc: {bieu: 'cuoiGuong', nhin: -0.5}}, chuyen: {vao: 'den', dai: 0.4}}),
  dungNoi({neo: 'Bà bước vào buồng', ten: 'nhìn mẹ, nhìn tôi, nhìn đứa bé; Quế, con bé ngốc nói gì với cháu?', tam: [NHA, ME, LUC], phong: [1.05, 1.1],
    nguoi: {luc: {nhin: -1, bieu: 'cuoiGuong', di: {x: 1400, tu: 0.2}, noi: ['Quế, bà nói', 'Con bé ngốc nói gì']}, me: {nhin: 1, bieu: 'lo', tayT: 70, tayP: 70}, nha: {nhin: 1, bieu: 'so'}}}),
  dungNoi({neo: 'Mẹ không đáp', ten: 'mẹ không đáp, ôm Bảo chặt hơn', tam: {mat: ME}, phong: [1.6, 1.7],
    nguoi: {me: {nhin: 0.4, nhinY: 0.7, bieu: 'lo', tayT: 70, tayP: 70, run: true}}}),
  canMat({neo: 'Dì đã nói rồi, giọng bà dì Lục', ten: 'cái nôi là của cháu; chỉ cần một tiếng mẹ, mọi thứ sẽ về, cả mặt cháu', ai: LUC, phong: [2.1, 2.25],
    nguoi: {luc: {bieu: 'cuoiGuong', nhin: -0.6, noi: ['Dì đã nói rồi', 'Cái nôi là của cháu', 'Con trai là của cháu', 'Người ta nói gì', 'Chỉ cần nó gọi một tiếng', 'Một tiếng mẹ']}}}),
  canMat({neo: 'Mặt cháu, mẹ lặp lại', ten: 'mặt cháu, mẹ lặp lại rất nhỏ; phải, mặt cháu', ai: ME, phong: [2.2, 2.3],
    nguoi: {me: {bieu: 'buon', nhin: 0.3, noi: ['Mặt cháu, mẹ lặp lại']}}}),
  canVat({neo: 'Mẹ nhìn xuống', ten: 'trong lòng bà, mặt Bảo vẫn là mặt cô bé mười tuổi', nen: 'phong-ngu', phong: [1.04, 1.12],
    vat: [{loai: 'node', node: <MatBao kieu="que" />}], chuyen: {ra: 'den', dai: 0.6}}),
];
export const Canh38: React.FC = () => <CanhNhip dan={DAN38} nhip={NHIP38} />;

// ======================================================================== cảnh 39: xuống bến, lên đò, chỗ ngồi
const DAN39: DanCanh = {
  nen: 'tren-do', gio: 'dem', y: Y, s: 1.1,
  nguoi: {
    me: {vai: 'ld002-me', x: 380, tu: 'ngoi', y: NGOI, h: 1, cam: {T: <BeLon />}},
    nha: {vai: 'ld002-nha', x: 760, tu: 'ngoi', y: NGOI, h: 1, vet: 1, cam: {T: 'guongDong'}},
    luc: {vai: 'ld002-di-luc', x: 1140, h: -1},
    bach: {vai: 'ld002-ba-bach', x: 1560, h: -1, cam: {P: 'maiCheo'}},
    cha: {vai: 'ld002-cha', x: 1000, h: 1, an: true},
  },
};

// @@canh 39
export const NHIP39: Nhip[] = [
  dungNoi({neo: 'Tối hôm đó, bà dì Lục không cho ai', ten: 'không cho ai ăn; mẹ bế Bảo, cha nhóm lửa đốt nến', nen: 'san-nha-que', gio: 'dem', an: [BACH, NHA], tam: [ME, CHA, LUC], phong: [1.0, 1.06],
    doi: {me: {tu: 'dung', y: Y, x: 520}, cha: {an: false, x: 940, tu: 'khom'}, luc: {x: 1400}}, nguoi: {luc: {nhin: -1, tayP: 90}, cha: {nhin: -1}, me: {nhin: 1, tayT: 70, tayP: 70}},
    them: [DEN_DAU(940, 800), TRANG], chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Chúng tôi đi xuống bến đò', ten: 'xuống bến khi trăng tròn vừa lên; đêm rằm là đêm tốt nhất', nen: 'ben-song', gio: 'dem', an: [BACH, CHA], tam: [ME, NHA, LUC], phong: [1.0, 1.06],
    doi: {me: {x: 300}, nha: {tu: 'dung', y: Y, x: 700}, luc: {x: 1100}}, nguoi: {me: {di: {x: 700, tu: 0.3}}, nha: {di: {x: 1100, tu: 0.3}}, luc: {di: {x: 1500, tu: 0.3}, noi: ['Đêm rằm là đêm tốt nhất', 'Phải cho nó gọi ngay giữa hồ']}}, them: [TRANG]}),
  dungNoi({neo: 'Ở bến chỉ có một chiếc đò', ten: 'chỉ một chiếc đò ra được giữa hồ: đò bà Bạch', nen: 'ben-song', gio: 'dem', an: [ME, NHA, CHA], tam: [LUC, BACH], phong: [1.1, 1.16],
    doi: {luc: {x: 1000}, bach: {x: 1400}}, nguoi: {luc: {nhin: 1, bieu: 'cuoiGuong', tayP: 90}, bach: {nhin: -1, bieu: 'thuong', noi: ['Chèo đò thì chở cả hai bên']}}, them: [TRANG]}),
  dungNoi({neo: 'Nhưng bà dì Lục không biết chiều hôm ấy', ten: 'bà dì không biết chiều ấy bà Bạch đã kéo tôi lên; không biết con ngốc đã thuộc luật', nen: 'ben-song', gio: 'dem', an: [ME, CHA, LUC], tam: [NHA, BACH], phong: [1.15, 1.2],
    doi: {nha: {x: 900}, bach: {x: 1400}}, nguoi: {nha: {nhin: 1, bieu: 'cuoiGuong'}, bach: {nhin: -1}}, them: [TRANG]}),
  dungNoi({neo: 'Mặt mượn của ai, phải trả cho người ấy', ten: 'câu luật tôi nhẩm thầm', tam: {mat: NHA}, phong: [1.7, 1.8], nen: 'ben-song', gio: 'dem', an: [ME, CHA, LUC],
    nguoi: {nha: {nhin: 0.4, bieu: 'dutKhoat'}}, them: [TRANG, chuTroi('mặt mượn của ai...', 'rgba(255,240,210,0.7)', 3)]}),
  dungNoi({neo: 'Bà Bạch chèo đò ra giữa hồ', ten: 'chèo ra giữa hồ; cha đứng đờ trên bờ', nen: 'ben-song', gio: 'dem', an: [ME, NHA, LUC, BACH], tam: [CHA], phong: [1.2, 1.26],
    doi: {cha: {an: false, x: 900}}, nguoi: {cha: {nhin: 1, bieu: 'buon'}}, them: [TRANG]}),
  dungNoi({neo: 'Mẹ ngồi mũi đò, bế Bảo', ten: 'mẹ mũi đò bế Bảo; bà dì đứng đuôi tay chắp sau lưng; tôi ngồi giữa ôm gương', tam: [ME, NHA, LUC], phong: [1.0, 1.04],
    doi: {cha: {an: true}, me: {tu: 'ngoi', y: NGOI, x: 380}, nha: {tu: 'ngoi', y: NGOI, x: 760}, luc: {x: 1140}, bach: {x: 1560}},
    nguoi: {luc: {nhin: -1, bieu: 'cuoiGuong'}, bach: {nhin: -1, tayP: [[0, 40], [1.4, 80], [2.8, 40], [4.2, 80]]}}, them: [TRANG]}),
  canMat({neo: 'Gương phải do đứa còn nguyên mặt cầm', ten: 'gương phải đứa nguyên mặt cầm; xong thằng bé đến lượt nó', ai: LUC, phong: [2.1, 2.2],
    nguoi: {luc: {bieu: 'cuoiGuong', nhin: -0.6, noi: ['Gương phải do đứa', 'Con ngốc cầm gương', 'Xong việc thằng bé']}}, them: [TRANG]}),
  canMat({neo: 'Tôi kéo lọn tóc mai xuống', ten: 'kéo tóc mai che vệt trắng; chỉ cần bà nhìn lâu hơn', ai: NHA, phong: [2.1, 2.2], cang: true,
    nguoi: {nha: {bieu: 'lo', nhin: 0.4, vet: [[0, 1], [1.4, 0.3]]}}, them: [TRANG]}),
  dungNoi({neo: 'Đò dừng ở nơi nước sâu nhất', ten: 'đò dừng chỗ sâu nhất; mặt nước phẳng như gương, trăng nằm im', tam: [960, 560], phong: [1.0, 1.06],
    nguoi: {bach: {nhin: -1}}, them: [TRANG]}),
];
export const Canh39: React.FC = () => <CanhNhip dan={DAN39} nhip={NHIP39} />;

// ======================================================================== cảnh 40: gọi đi con; tôi đứng dậy đọc luật; hồ sôi
// @@canh 40
export const NHIP40: Nhip[] = [
  dungNoi({neo: 'Bây giờ, bà dì Lục nói', ten: 'bây giờ; mẹ nâng Bảo lên, nó nhìn mẹ, nhìn trăng, nhìn tôi', tam: [ME, NHA, LUC], phong: [1.05, 1.1],
    nguoi: {luc: {nhin: -1, noi: ['Bây giờ, bà dì Lục nói']}, me: {nhin: 1, tayT: [[0, 70], [1.2, 120]], tayP: [[0, 70], [1.2, 120]]}}, them: [TRANG]}),
  canVat({neo: 'Nó đã lớn đến cỡ một đứa trẻ ba', ten: 'lớn cỡ ba tháng, mặt đổi liên tục', nen: 'tren-do', phong: [1.0, 1.1],
    vat: [{loai: 'node', node: <MatBao kieu="doi" />}], them: [chu('BẢO: 3 THÁNG', 0.2, 3.0, 960, 150, 60, -2)]}),
  canMat({neo: 'Gọi đi con, bà dì Lục nói', ten: 'gọi đi con, giọng ngọt lịm: gọi mẹ', ai: LUC, phong: [2.2, 2.3], cang: true,
    nguoi: {luc: {bieu: 'cuoiGuong', nhin: -0.6, noi: ['Gọi đi con', 'Gọi mẹ']}}, them: [TRANG]}),
  dungNoi({neo: 'Tôi đứng dậy', ten: 'tôi đứng dậy, run nhưng đứng; giơ gương đồng lên đỉnh đầu, đón trăng', tam: [NHA], phong: [1.2, 1.3], cang: true,
    doi: {nha: {tu: 'dung', y: Y}}, nguoi: {nha: {nhin: 0.3, nhinY: 0.1, bieu: 'dutKhoat', run: [[0, 6]], tayT: [[0, 40], [6.0, 170]]}}, them: [TRANG]}),
  dungNoi({neo: 'Mặt mượn của ai, tôi nói', ten: 'đọc luật, giọng không run', tam: [NHA], phong: [1.3, 1.36], cang: true,
    nguoi: {nha: {nhin: 0.3, bieu: 'dutKhoat', tayT: 170, noi: ['Mặt mượn của ai, tôi nói']}},
    them: [TRANG, LUAT(['Mặt mượn của ai,', 'trả cho người ấy', 'trước khi đứa trẻ biết gọi mẹ.'], undefined, 0.2, 1.1)]}),
  canMat({neo: 'Bà dì Lục sững người', ten: 'bà sững người; lần đầu trong mắt bà có thứ giống sợ', ai: LUC, phong: [2.2, 2.3],
    nguoi: {luc: {bieu: [[0, 'so'], [1.0, 'gian']], nhin: -0.6, noi: ['Con ngốc kia, bà nói', 'Mày nói cái gì đấy']}}, them: [TRANG]}),
  canMat({neo: 'Tôi đọc luật, tôi đáp', ten: 'tôi đọc luật; luật của bà', ai: NHA, phong: [2.2, 2.3],
    nguoi: {nha: {bieu: 'dutKhoat', nhin: 0.6, vet: 1, noi: ['Tôi đọc luật, tôi đáp', 'Luật của bà']}}, them: [TRANG]}),
  canVat({neo: 'Mặt hồ bắt đầu sôi', ten: 'mặt hồ sôi không vì nóng; sóng tròn lan; trăng vỡ nghìn mảnh bạc', nen: 'tren-do', phong: [1.0, 1.1], cang: true,
    vat: [{loai: 'node', node: <SongTron vo={1} />}]}),
  dungNoi({neo: 'Bà Bạch dừng chèo', ten: 'bà Bạch dừng chèo; mẹ run; ĐỪNG! Quế, bảo nó gọi đi! ngay!', tam: [ME, NHA, LUC], phong: [1.05, 1.12], cang: true,
    nguoi: {bach: {nhin: -1}, me: {nhin: 1, run: true, tayT: 70, tayP: 70}, luc: {nhin: -1, bieu: 'gian', tayP: 150, noi: ['Đừng', 'Quế, bảo nó gọi đi', 'Gọi mẹ', 'Ngay']}},
    them: [TRANG, chu('ĐỪNG!', 2.0, 3.0, 1300, 220, 110, 4), chu('GỌI MẸ! NGAY!', 3.4, 5.0, 1300, 360, 70, -3)]}),
];
export const Canh40: React.FC = () => <CanhNhip dan={{...DAN39, nguoi: {...DAN39.nguoi, cha: {...DAN39.nguoi.cha, an: true}}}} nhip={NHIP40} />;

// ======================================================================== cảnh 41: mẹ áp trán, con đừng gọi mẹ; Bảo gọi chị
// @@canh 41
export const NHIP41: Nhip[] = [
  canVat({neo: 'Mẹ nhìn Bảo', ten: 'mẹ nhìn mặt cô bé hai chỏm tóc: mặt hiền, hơi thiếu', nen: 'tren-do', phong: [1.06, 1.14],
    vat: [{loai: 'node', node: <MatBao kieu="que" />}]}),
  canVat({neo: 'Bảo nhìn mẹ bằng một niềm tin', ten: 'Bảo nhìn mẹ tin trọn; há miệng, môi chụm lại', nen: 'tren-do', phong: [1.12, 1.24], cang: true,
    vat: [{loai: 'node', node: <MatBao kieu="que" goi />}], them: [chu('m...', 2.6, 5.4, 1440, 320, 60, 3)]}),
  canMat({neo: 'Con, mẹ nói', ten: 'con, mẹ nói nhỏ xíu, nghẹn lại', ai: ME, phong: [2.2, 2.3],
    nguoi: {me: {bieu: 'khoc', nhin: 0.3, nhinY: 0.7, noi: ['Con, mẹ nói']}}, them: [TRANG]}),
  dungNoi({neo: 'Bà cúi xuống, áp trán vào trán Bảo', ten: 'áp trán vào trán Bảo: con đừng gọi mẹ', tam: {mat: ME}, phong: [1.8, 1.9], cang: true,
    nguoi: {me: {nhin: 0.4, nhinY: 0.9, bieu: 'khoc', cui: [[0, 0], [1.2, 0.5]], tayT: 90, tayP: 90, noi: ['Con đừng gọi mẹ']}},
    them: [TRANG, chu('CON ĐỪNG GỌI MẸ.', 3.8, 5.0, 960, 180, 64, -2)]}),
  canMat({neo: 'Bà dì Lục thét lên', ten: 'bà dì thét', ai: LUC, phong: [2.3, 2.4], cang: true,
    nguoi: {luc: {bieu: 'gian', nhin: -0.4}}, them: [chu('KHÔNG!', 0.0, 1.0, 960, 180, 110, 4)]}),
  canVat({neo: 'Bảo ngừng lại', ten: 'Bảo ngừng, quay đầu tìm tôi, mắt em Út', nen: 'tren-do', phong: [1.2, 1.36],
    vat: [{loai: 'node', node: <MatBao kieu="ut" quay={[0.6, 2.2]} />}]}),
  canVat({neo: 'Chị.', ten: 'Chị.', nen: 'tren-do', phong: [1.4, 1.5], cang: true,
    vat: [{loai: 'node', node: <MatBao kieu="ut" cuoi={0.1} />}], them: [chu('CHỊ.', 0.0, 0.8, 1440, 300, 130, 3)]}),
];
export const Canh41: React.FC = () => <CanhNhip dan={DAN39} nhip={NHIP41} />;

// ======================================================================== cảnh 42: mặt hồ vỡ, mặt bay về, bà dì lột mặt
// @@canh 42
export const NHIP42: Nhip[] = [
  canVat({neo: 'Mặt hồ vỡ tung', ten: 'mặt hồ vỡ tung, nước bắn bốn phía; luồng sáng xanh bắn ngược lên trời', nen: 'tren-do', phong: [1.0, 1.12], cang: true,
    vat: [{loai: 'node', node: <SongTron vo={1} />}], them: [XANH, domBay(960, 1000, 960, 0, 40), chu('ÀO!', 0.0, 1.2, 960, 200, 120, -4)]}),
  canVat({neo: 'Đó là những khuôn mặt', ten: 'những khuôn mặt người đang ngủ, mắt nhắm, môi khép', nen: 'tren-do', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <KeGuong trong={0.4} nha={0} />}], them: [XANH, domBay(960, 1000, 1500, 0, 30)]}),
  canVat({neo: 'Chân mày em Ba', ten: 'chân mày em Ba, mắt em Tư, mũi em Hai, tai em Út bay qua mặt hồ về phía làng', nen: 'tren-do', phong: [1.0, 1.1],
    vat: [{loai: 'node', node: <SongTron vo={0.6} />}],
    them: [XANH, domBay(400, 900, 1700, 150, 28), chu('EM BA', 0.0, 2.0, 500, 300, 50, -3), chu('EM TƯ', 0.7, 2.6, 860, 240, 50, 2), chu('EM HAI', 1.4, 3.4, 1220, 300, 50, -2), chu('EM ÚT', 2.2, 4.4, 1560, 240, 50, 3)]}),
  dungNoi({neo: 'Tôi nhìn thấy em Ba nhướng chân mày', ten: 'thấy em Ba nhướng mày, em Tư chớp mắt, em Hai thở, em Út mở mắt; tôi bật khóc', tam: {mat: NHA}, phong: [1.6, 1.7],
    nguoi: {nha: {nhin: 0.5, nhinY: 0.2, bieu: [[0, 'haHoc'], [9.0, 'khoc']], tayT: 40}}, them: [XANH, domBay(400, 900, 1700, 150, 20)]}),
  canMat({neo: 'Sau này nghĩ lại', ten: 'không chắc mặt về vì luật hay vì mẹ; có lẽ phải đủ cả hai', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'khoc', nhin: 0.2, vet: 1}}, them: [TRANG]}),
  dungNoi({neo: 'Phía sau tôi, bà dì Lục gào lên', ten: 'bà dì gào; tôi quay lại', tam: [NHA, LUC], phong: [1.15, 1.2], cang: true,
    doi: {nha: {tu: 'dung', y: Y}}, nguoi: {luc: {nhin: -1, bieu: 'gian'}, nha: {nhin: 1, bieu: 'so'}}, them: [TRANG, chu('AAAA...', 0.2, 2.6, 1300, 260, 70, 4)]}),
  dungNoi({neo: 'Khuôn mặt nhẵn bóng, trẻ trung', ten: 'mặt bà bong ra từng mảnh, bay khỏi bà; còn lại da trơn trắng nhẵn', tam: {mat: LUC}, phong: [1.7, 1.8], cang: true,
    nguoi: {luc: {nhin: -0.4, bieu: 'so', tron: [[0, 0], [2.0, 0.3], [7.0, 1]], run: true}}, them: [TRANG, domBay(1140, 500, 1900, 0, 26)]}),
  dungNoi({neo: 'Bà đưa hai tay lên sờ mặt mình', ten: 'hai tay sờ mặt, không thấy gì, rồi tan chảy thành bùn đen', tam: [LUC], phong: [1.4, 1.34],
    nguoi: {luc: {nhin: 0, tron: 1, tayT: 160, tayP: 160, run: true, tan: [2.1, 4.9, 62]}}, them: [TRANG]}),
];
export const Canh42: React.FC = () => <CanhNhip dan={DAN39} nhip={NHIP42} />;

// ======================================================================== cảnh 43: Bảo tan, các em về, mặt mẹ trống
// @@canh 43
export const NHIP43: Nhip[] = [
  dungNoi({neo: 'Mẹ buông Bảo', ten: 'mẹ buông Bảo; vẫn ôm, nhưng thứ bà ôm đã mềm như nước', tam: {mat: ME}, phong: [1.6, 1.7],
    doi: {luc: {an: true}}, nguoi: {me: {nhin: 0.4, nhinY: 0.8, bieu: 'khoc', tayT: 70, tayP: 70}}, them: [TRANG]}),
  canVat({neo: 'Gương mặt cô bé hai chỏm tóc', ten: 'mặt cô bé tan, mắt em Út vẫn mở, mỉm cười, rồi tan vào tay mẹ', nen: 'tren-do', phong: [1.04, 1.16],
    vat: [{loai: 'node', node: <MatTan />}]}),
  canMat({neo: 'Tôi khóc cho nó', ten: 'tôi khóc cho nó: đứa bé không chọn sinh ra', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'khoc', nhin: 0.4, vet: 1}}, them: [TRANG]}),
  canVat({neo: 'Bốn bóng nhỏ trên mặt nước chạy lại', ten: 'bốn bóng nhỏ chạy lại; em Hai bế em Út; tay lạnh như nước hồ', nen: 'tren-do', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <BonEmVe />}], them: [TRANG]}),
  canVat({neo: 'Em Ba cười, hai bím tóc', ten: 'em Ba cười; em Tư dụi mắt: chị Nha, em muốn ăn kẹo; tôi ôm cả bốn', nen: 'tren-do', phong: [1.08, 1.16],
    vat: [{loai: 'node', node: <BonEmVe />}], them: [TRANG, chu('CHỊ NHA, EM MUỐN ĂN KẸO', 1.8, 4.4, 960, 170, 54, -2)]}),
  canVat({neo: 'Rồi từng đứa mờ đi trong vòng tay', ten: 'từng đứa mờ đi trong vòng tay; các em về nhà trước tôi', nen: 'tren-do', phong: [1.16, 1.2],
    vat: [{loai: 'node', node: <BonEmVe mo={0.85} />}], them: [TRANG, domBay(960, 800, 1600, 100, 18)]}),
  dungNoi({neo: 'Rồi tôi ngẩng đầu nhìn mẹ', ten: 'ngẩng nhìn mẹ: hai tay còn khum như ôm', tam: [ME], phong: [1.3, 1.36],
    doi: {me: {cam: {T: null}}}, nguoi: {me: {nhin: 1, nhinY: 0.8, tayT: 70, tayP: 70}}, them: [TRANG]}),
  dungNoi({neo: 'Ánh trăng chiếu thẳng vào mặt bà', ten: 'trăng chiếu vào mặt bà: mặt trống trơn, bình yên', tam: {mat: ME}, phong: [1.8, 2.0], cang: true,
    nguoi: {me: {nhin: 0, tron: [[0, 0], [1.4, 1]], tayT: 70, tayP: 70}}, them: [TRANG], chuyen: {ra: 'den', dai: 1.2}}),
];
export const Canh43: React.FC = () => <CanhNhip dan={DAN39} nhip={NHIP43} />;
