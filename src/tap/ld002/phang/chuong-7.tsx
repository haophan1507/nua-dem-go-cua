// Chương 7 ld002 (Hồn các em), 2026-12-14: cảnh 28–32 theo bang-canh.md 7.1–7.5.
// Từ cảnh 31 trở đi Nha có vet (vệt trắng thái dương); từ cuối chương 7 vet giữ 1.
import React from 'react';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi} from '../../../hoat-hinh/phang/khuon';
import {DayChan, KeGuong, MatBao, NhaGuong, chuTroi, nhangGoc, ngat} from './do-ld002-b';
import {chu, LUAT, XANH, Y} from './chung';

const NHA = 'nha', HAI = 'hai', BA = 'ba', TU = 'tu';
const W = 1920, H = 1080;

// Bốn bóng nhỏ quay lưng bên kệ (toàn khung)
const BonBong: React.FC<{quay?: boolean}> = ({quay}) => (
  <>
    <NhaGuong />
    {[['ld002-em-hai', 600, 1.15], ['ld002-em-ba', 880, 1.05], ['ld002-em-tu', 1140, 0.95], ['ld002-em-tu', 1360, 0.75]].map(([v, x, s], k) => (
      <NguoiPhang key={k} x={x as number} y={Y} s={s as number} vai={v as string} seed={`bong-${k}`} tron={1} ma={0.35} quay={quay && k === 0 ? 0 : 3.14} nhin={0} />
    ))}
  </>
);
// Vòng người không mặt khép dần (toàn khung), kéo cổ chân
const VongNguoi: React.FC<{hep?: number}> = ({hep = 0}) => {
  const vai = ['ld002-nguoi-ho', 'ld002-co-toc-tet', 'ld002-nguoi-ho', 'ld002-que-be'];
  return (
    <>
      <NhaGuong sang={0.5} />
      {Array.from({length: 9}, (_, k) => {
        const g = (k / 8) * Math.PI;
        const r = 820 - 260 * hep;
        return <NguoiPhang key={k} x={960 + r * Math.cos(g) * -1} y={Y - 140 * Math.sin(g)} s={0.8 + 0.3 * Math.sin(g)} vai={vai[k % 4]} seed={`vong-${k}`} tron={1} quay={0} nhin={0} />;
      })}
      <NguoiPhang x={960} y={Y + 30} s={1.3} vai="ld002-nha" seed="nha-vong" vet={1} quay={0} nhin={0} bieu={[[0, 'so']]} />
    </>
  );
};
const BayLen: React.FC = () => (
  <>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <rect width={W} height={H} fill="#05090b" />
      <path d="M 960 0 L 960 520" stroke="#c2382f" strokeWidth={12} />
      <ellipse cx={960} cy={1080} rx={500} ry={140} fill="#5fb2c0" opacity={0.25} />
    </svg>
    <NguoiPhang x={960} y={980} s={1.2} vai="ld002-nha" seed="nha-len" tu="treo" vet={1} quay={0} nhin={0} bieu={[[0, 'met']]} />
  </>
);

// ======================================================================== cảnh 28: bốn bóng nhỏ, em Hai quay lại
const DAN28: DanCanh = {
  nen: 'ho-sen', gio: 'dem', y: Y, s: 1.2, sau: <NhaGuong />,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 600, h: 1},
    hai: {vai: 'ld002-em-hai', x: 1000, h: -1, tron: 1, ma: 0.35},
    ba: {vai: 'ld002-em-ba', x: 1320, h: -1, tron: 1, ma: 0.35, an: true},
    tu: {vai: 'ld002-em-tu', x: 1640, h: -1, tron: 1, ma: 0.35, an: true},
  },
};

// @@canh 28
export const NHIP28: Nhip[] = [
  dungNoi({neo: 'Tôi lùi một bước khỏi cái hốc', ten: 'lùi khỏi cái hốc mang tên tôi', tam: [NHA], phong: [1.2, 1.26], an: [HAI],
    nguoi: {nha: {nhin: -1, bieu: 'so', di: {x: 520, tu: 0.4}}}, them: [XANH], chuyen: {vao: 'den', dai: 0.5}}),
  canVat({neo: 'Bên cạnh kệ, bốn bóng nhỏ', ten: 'bốn bóng nhỏ quay lưng: phần hồn các em', nen: 'ho-sen', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <BonBong />}], them: [XANH]}),
  canVat({neo: 'Mặt các em nằm trên kệ', ten: 'mặt trên kệ nên hồn đứng quay lưng, không có gì để quay về phía ai', nen: 'ho-sen', phong: [1.08, 1.14],
    vat: [{loai: 'node', node: <BonBong />}], them: [XANH]}),
  dungNoi({neo: 'Em Hai quay lại', ten: 'em Hai quay lại: không mắt, không mũi, không miệng', tam: {mat: HAI}, phong: [1.8, 1.95], cang: true,
    nguoi: {hai: {nhin: -0.5}}, them: [XANH]}),
  dungNoi({neo: 'Nhưng giọng em vẫn là giọng em', ten: 'giọng em vẫn là giọng em: chị đến rồi', tam: [NHA, HAI], phong: [1.2, 1.26],
    nguoi: {hai: {nhin: -1, noi: ['Chị đến rồi, em Hai nói', 'Chị đến rồi', 'Em đã bảo tụi nhỏ']}, nha: {nhin: 1, bieu: 'khoc'}}, them: [XANH]}),
  dungNoi({neo: 'Tôi quỳ xuống, ôm lấy em', ten: 'quỳ xuống ôm em: lạnh như nước; ba em kia ôm chân', tam: [NHA, HAI, BA], phong: [1.1, 1.16],
    doi: {nha: {tu: 'quy', x: 700}, ba: {an: false, x: 1300}, tu: {an: false, x: 1600}}, nguoi: {nha: {nhin: 1, bieu: 'khoc', tayT: 70, tayP: 70}, hai: {nhin: -1}}, them: [XANH]}),
  dungNoi({neo: 'Hồ cho chị mượn hơi', ten: 'hồ cho chị mượn hơi phải không? chị không có nhiều thời gian', tam: [NHA, HAI], phong: [1.25, 1.3],
    nguoi: {hai: {nhin: -1, noi: ['Hồ cho chị mượn hơi', 'Vậy chị không có nhiều thời gian', 'Chị nghe em nói cho kỹ']}, nha: {nhin: 1, bieu: 'lo'}}, them: [XANH]}),
];
export const Canh28: React.FC = () => <CanhNhip dan={DAN28} nhip={NHIP28} />;

// ======================================================================== cảnh 29: đêm rằm đủ ba tháng, luật, kế hoạch
// @@canh 29
export const NHIP29: Nhip[] = [
  dungNoi({neo: 'Thằng Bảo mỗi đêm lớn một tháng', ten: 'mỗi đêm lớn một tháng; đêm rằm đủ ba tháng, biết gọi', tam: [NHA, HAI], phong: [1.2, 1.26],
    nguoi: {hai: {nhin: -1, noi: ['Thằng Bảo mỗi đêm', 'Đêm đầu nó một tháng', 'Đêm nay nó hai tháng', 'Đêm mai, đêm rằm', 'Ba tháng là nó biết gọi']}, nha: {nhin: 1, bieu: 'so'}},
    them: [XANH, chu('1 THÁNG', 1.9, 2.8, 400, 220, 56, -3), chu('2 THÁNG', 2.8, 3.7, 960, 220, 56, 2), chu('RẰM: 3 THÁNG', 3.7, 7.0, 1500, 220, 60, -2)]}),
  dungNoi({neo: 'Mặt mượn của ai, phải trả', ten: 'luật: trả trước khi đứa trẻ biết gọi mẹ; chị nhớ nguyên văn', tam: [NHA, HAI], phong: [1.25, 1.3], cang: true,
    nguoi: {nha: {nhin: 1, bieu: 'dutKhoat'}, hai: {nhin: -1, noi: ['Dạ, em Hai nói', 'Chị cứ nhớ nguyên văn']}},
    them: [XANH, LUAT(['Mặt mượn của ai,', 'trả cho người ấy', 'trước khi đứa trẻ biết gọi mẹ.'], undefined, 0.2, 1.0)]}),
  canVat({neo: 'Nó mà gọi mẹ một tiếng', ten: 'nó gọi mẹ một tiếng thì mặt tụi em ở lại mãi, như mấy chị ngoài kia', nen: 'ho-sen', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <BonBong />}], them: [XANH, chu('MẸ...', 0.4, 2.2, 960, 200, 90, -2)]}),
  dungNoi({neo: 'Vậy chị phải làm sao', ten: 'vậy chị phải làm sao? đêm mai bà Lục đưa nó ra giữa hồ', tam: [NHA, HAI], phong: [1.2, 1.26],
    nguoi: {nha: {nhin: 1, bieu: 'lo', noi: ['Vậy chị phải làm sao']}, hai: {nhin: -1, noi: ['Đêm mai bà Lục', 'Chị phải có mặt ở đó']}}, them: [XANH]}),
  dungNoi({neo: 'Chị đứng giữa đò, giơ cái gương', ten: 'giơ gương đồng của mẹ lên trăng, đọc luật; chị chưa mất mặt nên nước nghe', tam: {mat: HAI}, phong: [1.6, 1.7],
    nguoi: {hai: {nhin: -0.6, tayP: [[0, 20], [1.4, 150]], noi: ['Chị đứng giữa đò', 'Chị chưa mất mặt']}}, them: [XANH, chu('GƯƠNG · TRĂNG · LUẬT', 1.6, 6.0, 960, 190, 56, -2)]}),
  canMat({neo: 'Tôi nghe từng chữ', ten: 'có thứ gì đứng thẳng lại trong tôi', ai: NHA, phong: [2.0, 2.15],
    nguoi: {nha: {bieu: [[0, 'lo'], [2.0, 'dutKhoat']], nhin: 0.4}}, them: [XANH]}),
  canMat({neo: 'Bây giờ tôi đã thấy mặt các em', ten: 'đã thấy mặt các em; đêm mai tôi sẽ đứng giữa đò ấy', ai: NHA, phong: [2.15, 2.3],
    nguoi: {nha: {bieu: 'dutKhoat', nhin: 0.2}}, them: [XANH]}),
];
export const Canh29: React.FC = () => <CanhNhip dan={DAN28} nhip={NHIP29} />;

// ======================================================================== cảnh 30: dây giật, điều em Hai chưa nói
// @@canh 30
export const NHIP30: Nhip[] = [
  canVat({neo: 'Sợi dây đỏ ở cổ chân tôi giật mạnh', ten: 'dây đỏ giật: một, hai, ba; nhang sắp tàn', nen: 'ho-sen', phong: [1.0, 1.06], cang: true,
    vat: [{loai: 'node', node: <DayChan nuoc giat={[0.3, 1.8, 2.3, 2.8]} />}],
    them: [chu('MỘT', 1.6, 2.6, 1400, 260, 70, -3), chu('HAI', 2.1, 3.0, 1400, 400, 70, 2), chu('BA', 2.6, 3.6, 1400, 540, 70, -2), nhangGoc([0.15, 0.1])]}),
  dungNoi({neo: 'Ánh xanh trong nhà gương nhạt đi', ten: 'ánh xanh nhạt đi; chị lên đi... nhưng còn một điều', tam: [NHA, HAI], phong: [1.2, 1.26],
    doi: {nha: {tu: 'dung', x: 640}, ba: {an: true}, tu: {an: true}},
    nguoi: {hai: {nhin: -1, noi: ['Chị lên đi, em Hai nói', 'Rồi em ngập ngừng', 'Nhưng còn một điều nữa']}, nha: {nhin: 1, bieu: 'lo'}}}),
  canMat({neo: 'Lúc ấy con đang nghe gì cũng phải bỏ', ten: 'lời bà Bạch: đang nghe gì cũng phải bỏ; nhìn dây, rồi nhìn em', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'nghiNgo', nhin: 0.4, nhinY: [[0, 0.3], [2.6, 0.9], [3.6, 0.2]]}}, them: [chuTroi('đừng ngoái lại...', 'rgba(255,220,180,0.6)', 2)]}),
  dungNoi({neo: 'Nói đi, tôi nói', ten: 'nói đi, chị nghe; em nghe bà Lục nói với cái nôi', tam: [NHA, HAI], phong: [1.25, 1.3],
    nguoi: {nha: {nhin: 1, bieu: 'dutKhoat', noi: ['Nói đi, tôi nói', 'Chị nghe']}, hai: {nhin: -1, noi: ['Tụi em nghe được hết', 'Em nghe bà Lục nói với cái nôi']}}}),
  canMat({neo: 'Bà nói: mày không phải con người', ten: 'mày không phải con người, mày là cái khuôn', ai: HAI, phong: [2.0, 2.2], cang: true,
    nguoi: {hai: {nhin: -0.4, noi: ['Bà nói', 'Cái khuôn thì không cần biết mặt']}}, them: [chu('CÁI KHUÔN.', 1.0, 4.0, 960, 190, 80, -3)]}),
  canVat({neo: 'Sợi dây lại giật, lần này giật liền', ten: 'dây giật liền liền; tôi không nhúc nhích', nen: 'ho-sen', phong: [1.04, 1.1], cang: true,
    vat: [{loai: 'node', node: <DayChan nuoc giat={[0.2, 0.5, 0.8, 1.1, 1.4, 1.7, 2.0]} />}], them: [nhangGoc([0.08, 0.05])]}),
  dungNoi({neo: 'Chưa bao giờ có thằng Bảo nào hết', ten: 'chưa bao giờ có thằng Bảo nào; mẹ chưa từng mang con trai', tam: {mat: HAI}, phong: [1.6, 1.7], cang: true,
    nguoi: {hai: {nhin: -0.6, noi: ['Chưa bao giờ có thằng Bảo', 'Mẹ chưa từng mang con trai', 'Bà Lục biết từ lâu']}}, them: [chu('KHÔNG CÓ BẢO.', 0.4, 3.0, 960, 190, 70, -2)]}),
  canVat({neo: 'Cái thứ chị trông trong nôi là nước hồ', ten: 'thứ trong nôi là nước hồ, đắp mặt tụi em lên', nen: 'ho-sen', phong: [1.0, 1.1],
    vat: [{loai: 'node', node: <MatBao kieu="doi" />}], them: [XANH, chu('NƯỚC HỒ', 0.4, 2.0, 960, 160, 64, -2)]}),
  canVat({neo: 'Mặt thật của tụi em vẫn nằm trên kệ', ten: 'mặt thật vẫn nằm trên kệ', nen: 'ho-sen', phong: [1.3, 1.45], tam: [520, 860],
    vat: [{loai: 'node', node: <KeGuong moi nha={0.3} />}]}),
  canMat({neo: 'Tôi nhớ lại đôi mắt nâu', ten: 'nhớ đôi mắt nâu, nốt ruồi, nó nhìn tôi như đã biết từ lâu', ai: NHA, phong: [2.0, 2.15],
    nguoi: {nha: {bieu: 'so', nhin: 0.3}}, them: [XANH]}),
];
export const Canh30: React.FC = () => <CanhNhip dan={DAN28} nhip={NHIP30} />;

// ======================================================================== cảnh 31: hết hơi mượn, vệt trắng, vòng người, giọng mẹ
// @@canh 31
export const NHIP31: Nhip[] = [
  canMat({neo: 'Rồi tôi hít vào, và hơi thở bỗng bỏng', ten: 'hơi thở bỏng rát, vị sen biến mất; nước thật tràn vào phổi', ai: NHA, phong: [2.0, 2.2], cang: true,
    nguoi: {nha: {bieu: 'so', run: true, nhin: 0}}, them: [ngat(0, 5.0), chu('HẾT MƯỢN.', 4.6, 6.4, 960, 190, 70, -3)]}),
  canMat({neo: 'Tôi quay sang bức tường gương', ten: 'trong gương đuôi lông mày trái nhạt dần; vệt trắng bò từ thái dương', ai: NHA, phong: [2.3, 2.5], cang: true,
    nguoi: {nha: {bieu: 'so', nhin: -0.3, vet: [[0, 0], [1.4, 0.2], [6.0, 0.8], [8.0, 1]]}}, them: [ngat(0, 1)]}),
  canMat({neo: 'Mặt tôi bắt đầu ở lại', ten: 'mặt tôi bắt đầu ở lại', ai: NHA, phong: [2.5, 2.6], cang: true,
    nguoi: {nha: {bieu: 'so', nhin: 0, vet: 1}}, them: [chu('Ở LẠI.', 0.1, 1.2, 960, 190, 90, -3)]}),
  canVat({neo: 'Những người phụ nữ không mặt đã đứng sát', ten: 'vòng người không mặt cứ hẹp dần, không ai bước', nen: 'ho-sen', phong: [1.0, 1.12], cang: true,
    vat: [{loai: 'node', node: <VongNguoi hep={0.5} />}], them: [ngat(0, 2)]}),
  canVat({neo: 'Tiếng thì thầm gọi tên tôi to lên', ten: 'tiếng thì thầm thành giọng mẹ: Nha ơi, ở lại với mẹ', nen: 'ho-sen', phong: [1.1, 1.2],
    vat: [{loai: 'node', node: <VongNguoi hep={0.7} />}], them: [chuTroi('Nha ơi...', 'rgba(255,200,200,0.8)', 6), chu('CON Ở LẠI ĐÂY VỚI MẸ.', 4.4, 7.0, 960, 160, 54, -2)]}),
  canMat({neo: 'Chữ dạ đã lên tới đầu lưỡi', ten: 'chữ dạ lên tới đầu lưỡi; mười năm mẹ gọi thì dạ', ai: NHA, phong: [2.2, 2.4], cang: true,
    nguoi: {nha: {bieu: 'khoc', nhin: 0.2, vet: 1}}, them: [chu('dạ...', 0.6, 4.6, 1400, 520, 60, 4)]}),
  canMat({neo: 'Tôi cắn mạnh vào lưỡi', ten: 'cắn lưỡi, vị tanh; không phải mẹ đâu, chị chạy đi!', ai: NHA, phong: [2.4, 2.5], cang: true,
    nguoi: {nha: {bieu: 'ngui', nhin: 0, vet: 1}}, them: [chu('KHÔNG PHẢI MẸ ĐÂU!', 3.2, 5.4, 960, 190, 64, -3)]}),
  canVat({neo: 'Những bàn tay lạnh nắm lấy cổ chân', ten: 'những bàn tay lạnh kéo rất nhẹ về phía cái hốc', nen: 'ho-sen', phong: [1.12, 1.3], cang: true,
    vat: [{loai: 'node', node: <VongNguoi hep={1} />}], them: [ngat(0, 6)]}),
  canMat({neo: 'Tôi đạp, tôi giãy', ten: 'đạp, giãy, nước đầy phổi; giá lúc ấy...', ai: NHA, phong: [2.2, 2.3],
    nguoi: {nha: {bieu: 'met', run: true, nhin: 0, vet: 1}}, them: [ngat(0, 3)]}),
];
export const Canh31: React.FC = () => <CanhNhip dan={DAN28} nhip={NHIP31} />;

// ======================================================================== cảnh 32: bốn bóng cứu chị, dây kéo lên, tắt
// @@canh 32
export const NHIP32: Nhip[] = [
  dungNoi({neo: 'Bốn bóng nhỏ lao vào giữa vòng người', ten: 'bốn bóng nhỏ lao vào: gỡ ngón tay, ôm sợi dây, chắn hốc gương', tam: [NHA, HAI, BA, TU], phong: [1.0, 1.06], cang: true,
    doi: {nha: {tu: 'nga', x: 560, vet: 1}, hai: {x: 1000}, ba: {an: false, x: 1320}, tu: {an: false, x: 1640}},
    nguoi: {hai: {nhin: -1, tayT: 150, tayP: 150}, ba: {nhin: -1, tayT: 80}, tu: {nhin: -1, tayP: 80}}, them: [ngat(0, 1)]}),
  canVat({neo: 'Sợi dây đỏ căng phựt', ten: 'dây căng phựt, giật cổ chân lên; tay lạnh tuột từng cái', nen: 'ho-sen', phong: [1.0, 1.1], cang: true,
    vat: [{loai: 'node', node: <DayChan nuoc giat={[0.3, 0.5, 0.7, 0.9]} />}], them: [chu('PHỰT.', 0.2, 1.4, 1400, 240, 100, -3)]}),
  canVat({neo: 'Tôi bay ngược lên qua bóng tối', ten: 'bay ngược lên qua bóng tối', nen: 'ho-sen', phong: [1.0, 1.3],
    vat: [{loai: 'node', node: <BayLen />}]}),
  canVat({neo: 'Cái cuối cùng tôi nhìn thấy', ten: 'bốn bóng nhỏ đứng quay lưng; hốc gương bên cạnh chậm khép', nen: 'ho-sen', phong: [1.1, 0.9],
    vat: [{loai: 'node', node: <BonBong />}], them: [XANH, ngat(1.0, 5.0)]}),
  canVat({neo: 'Rồi mọi thứ tắt', ten: 'mọi thứ tắt', nen: 'ho-sen', phong: [1.0, 1.0],
    vat: [{loai: 'node', node: <svg width={W} height={H} style={{position: 'absolute'}}><rect width={W} height={H} fill="#000" /></svg>}], chuyen: {ra: 'den', dai: 0.3}}),
];
export const Canh32: React.FC = () => <CanhNhip dan={DAN28} nhip={NHIP32} />;
