// Phụ kiện thân của nhân vật nét phẳng (2026-12-11): túi đeo chéo, ba lô, đồng hồ, vòng tay, khăn quàng, thắt lưng,
// dây chuyền, thẻ đeo cổ, băng tang, huy hiệu. Khai trong VaiPhang.phuThan; màu dây, túi, băng là VaiPhang.mauPhu.
// Mỗi món thuộc một lớp: sau (sau lưng, vẽ trước thân), trong (trên áo, bị cắt theo thân), tren (đè lên mép áo, vẽ sau thân),
// hoặc nằm trên tay (đồng hồ, vòng, băng tang: vẽ trong TayAo).
import React from 'react';
import type {HinhHoc} from './ao';
import type {KieuPhuThan, VaiPhang} from './vai';
import {VIEN} from './toc';

export const PHU_THAN: KieuPhuThan[] = ['tuiCheo', 'balo', 'dongHo', 'vongTay', 'khanQuang', 'thatLung', 'dayChuyen', 'theDeo', 'bangTang', 'huyHieu', 'ongTay', 'chumChia', 'chumChiaBoc', 'vaKhuyu', 'chiaDeoCo', 'congTay', 'chuTho', 'butTui', 'chuHieu', 'vongPhai', 'khoacMo'];

export type LopPhu = {sau?: React.ReactNode; trong?: React.ReactNode; tren?: React.ReactNode};

const MAC_DINH: Record<KieuPhuThan, string> = {
  tuiCheo: '#6b4a2f', balo: '#3f5a7a', dongHo: '#d6d6dc', vongTay: '#d9b43a', khanQuang: '#b83a3a',
  thatLung: '#3a2a20', dayChuyen: '#d9b43a', theDeo: '#2f6fa8', bangTang: '#161616', huyHieu: '#d9b43a',
  ongTay: '#4f78a8', chumChia: '#b9a05a', chumChiaBoc: '#4f78a8', vaKhuyu: '#c98a4a', chiaDeoCo: '#c9923a', congTay: '#b9bcc2', chuTho: '#d9b43a', butTui: '#b9bcc2', chuHieu: '#f4f1ea', vongPhai: '#d0262e', khoacMo: '#d8413c',
};

// Chữ VIP to, uốn theo bụng: mỗi nét là đa giác trong hệ (u, v) với u, v thuộc [-1, 1]; chiều cao giãn theo u
// nên giữa phồng, hai đầu thấp. Cạnh chia nhỏ để đường cong mượt.
const NET_VIP: [number, number][][] = [
  [[-1, -1], [-0.73, -1], [-0.6, 0.3], [-0.47, -1], [-0.2, -1], [-0.45, 1], [-0.75, 1]], // V
  [[-0.11, -1], [0.17, -1], [0.17, 1], [-0.11, 1]], // I
  [[0.27, -1], [0.74, -1], [0.93, -0.84], [1, -0.4], [0.92, 0.04], [0.74, 0.2], [0.54, 0.2], [0.54, 1], [0.27, 1]], // P
  [[0.54, -0.6], [0.7, -0.6], [0.76, -0.4], [0.7, -0.2], [0.54, -0.2]], // lỗ của P
];
const chuVip = (rong: number, cao: number) => NET_VIP.map((net) => net.map(([u0, v0], i) => {
  const [u1, v1] = net[(i + 1) % net.length];
  return Array.from({length: 10}, (_, j) => {
    const u = u0 + ((u1 - u0) * j) / 10, v = v0 + ((v1 - v0) * j) / 10;
    return `${(u * rong).toFixed(1)} ${(v * cao * (1 - 0.46 * u * u)).toFixed(1)}`;
  }).join(' L ');
}).join(' L ')).map((d) => `M ${d} Z`).join(' ');

export const phuThanLop = (vai: VaiPhang, g: HinhHoc, lat?: boolean): LopPhu => {
  const ds = vai.phuThan;
  if (!ds || !ds.length) return {};
  const mau = (k: KieuPhuThan) => vai.mauPhu ?? MAC_DINH[k];
  const {sY, bY, sw, hw} = g;
  const sau: React.ReactNode[] = [], trong: React.ReactNode[] = [], tren: React.ReactNode[] = [];
  ds.forEach((k) => {
    const m = mau(k);
    switch (k) {
      case 'balo': {
        const top = sY - 6, bot = bY + 8, wx = hw + 26;
        sau.push(
          <g key={k}>
            <rect x={-wx} y={top} width={wx * 2} height={bot - top} rx={26} fill={m} stroke={VIEN} strokeWidth={5} />
            <path d={`M ${-wx + 14} ${top + 30} L ${wx - 14} ${top + 30}`} stroke={VIEN} strokeWidth={3} opacity={0.45} />
            <path d={`M -14 ${top - 4} Q 0 ${top - 18} 14 ${top - 4}`} fill="none" stroke={VIEN} strokeWidth={6} strokeLinecap="round" />
          </g>,
        );
        trong.push(
          <g key={k}>
            {[-1, 1].map((b) => (
              <g key={b}>
                <path d={`M ${b * 32} ${sY - 2} Q ${b * (sw - 4)} ${sY + 50} ${b * (sw + 2)} ${bY - 34}`} fill="none" stroke={VIEN} strokeWidth={13} strokeLinecap="round" />
                <path d={`M ${b * 32} ${sY - 2} Q ${b * (sw - 4)} ${sY + 50} ${b * (sw + 2)} ${bY - 34}`} fill="none" stroke={m} strokeWidth={7} strokeLinecap="round" />
                <rect x={b * (sw - 6) - 6} y={sY + 62} width={12} height={9} rx={2} fill="#cfcfd2" stroke={VIEN} strokeWidth={2.5} />
              </g>
            ))}
          </g>,
        );
        break;
      }
      case 'tuiCheo': {
        const x0 = -hw - 2, y0 = bY - 54;
        trong.push(<path key={k} d={`M 40 ${sY - 2} L ${x0 + 8} ${y0 + 12}`} fill="none" stroke={VIEN} strokeWidth={12} strokeLinecap="round" />);
        trong.push(<path key={`${k}b`} d={`M 40 ${sY - 2} L ${x0 + 8} ${y0 + 12}`} fill="none" stroke={m} strokeWidth={6} strokeLinecap="round" />);
        tren.push(
          <g key={k}>
            <rect x={x0 - 22} y={y0} width={50} height={40} rx={7} fill={m} stroke={VIEN} strokeWidth={5} />
            <path d={`M ${x0 - 22} ${y0 + 14} Q ${x0 + 3} ${y0 + 24} ${x0 + 28} ${y0 + 14}`} fill="none" stroke={VIEN} strokeWidth={3.5} opacity={0.6} />
            <circle cx={x0 + 3} cy={y0 + 22} r={3.5} fill="#d9b43a" stroke={VIEN} strokeWidth={1.5} />
          </g>,
        );
        break;
      }
      case 'khanQuang': {
        tren.push(
          <g key={k}>
            <path d={`M 12 ${sY + 36} L 36 ${sY + 40} L 42 ${sY + 96} L 22 ${sY + 92} Z`} fill={m} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
            <path d={`M -48 ${sY + 6} Q 0 ${sY + 46} 48 ${sY + 6} L 50 ${sY + 28} Q 0 ${sY + 66} -50 ${sY + 28} Z`} fill={m} stroke={VIEN} strokeWidth={4.5} strokeLinejoin="round" />
            <path d={`M -24 ${sY + 22} Q 0 ${sY + 36} 24 ${sY + 22}`} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.4} />
          </g>,
        );
        break;
      }
      case 'chumChia':
      case 'chumChiaBoc': {
        // vòng sắt móc ở hông phải màn hình, bốn chiếc chìa xòe; bản bọc: túm vải che thân, chỉ thò đầu chìa
        const x0 = hw - 12, y0 = bY - 20;
        tren.push(
          <g key={k} transform={`translate(${x0} ${y0})`}>
            {[-34, -12, 12, 34].map((goc, i) => (
              <g key={goc} transform={`translate(0 14) rotate(${goc})`}>
                <path d="M 0 6 V 40 M 0 32 H 8 M 0 40 H 8" stroke={VIEN} strokeWidth={9} strokeLinecap="round" fill="none" />
                <path d="M 0 6 V 40 M 0 32 H 8 M 0 40 H 8" stroke={i % 2 ? '#c9a24a' : '#b9bcc2'} strokeWidth={4.5} strokeLinecap="round" fill="none" />
              </g>
            ))}
            {k === 'chumChiaBoc' ? (
              <g>
                <path d="M -13 8 Q 0 0 13 8 L 24 34 Q 0 46 -24 34 Z" fill={MAC_DINH.chumChiaBoc} stroke={VIEN} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M -17 30 Q 0 38 17 30" fill="none" stroke="#dfe7ef" strokeWidth={2.2} strokeDasharray="5 4" />
              </g>
            ) : null}
            <circle cx={0} cy={6} r={11} fill="none" stroke={VIEN} strokeWidth={8} />
            <circle cx={0} cy={6} r={11} fill="none" stroke="#b9bcc2" strokeWidth={3.5} />
          </g>,
        );
        break;
      }
      case 'thatLung': {
        trong.push(
          <g key={k}>
            <rect x={-hw - 4} y={bY - 30} width={hw * 2 + 8} height={16} fill={m} stroke={VIEN} strokeWidth={4} />
            <rect x={-10} y={bY - 33} width={20} height={22} rx={3} fill="#d9b43a" stroke={VIEN} strokeWidth={3} />
            <rect x={-4} y={bY - 27} width={8} height={10} fill="none" stroke={VIEN} strokeWidth={2.5} />
          </g>,
        );
        break;
      }
      case 'dayChuyen': {
        trong.push(
          <g key={k}>
            <path d={`M -26 ${sY + 8} Q 0 ${sY + 58} 26 ${sY + 8}`} fill="none" stroke={VIEN} strokeWidth={5} strokeLinecap="round" />
            <path d={`M -26 ${sY + 8} Q 0 ${sY + 58} 26 ${sY + 8}`} fill="none" stroke={m} strokeWidth={2.5} strokeLinecap="round" />
            <circle cx={0} cy={sY + 44} r={7} fill={m} stroke={VIEN} strokeWidth={3} />
          </g>,
        );
        break;
      }
      case 'chuTho': {
        // hoa văn tròn thêu vàng trên áo thọ, thấy cả trước lẫn sau lưng
        const c = MAC_DINH.chuTho;
        trong.push(
          <g key={k} fill="none" stroke={c} strokeLinecap="round">
            {[[0, sY + 34], [-22, sY + 74], [22, sY + 74], [0, sY + 114]].map(([x, y]) => (
              <g key={`${x}${y}`}><circle cx={x} cy={y} r={13} strokeWidth={2.6} /><path d={`M ${x - 7} ${y - 5} h 14 M ${x} ${y - 9} v 18 M ${x - 7} ${y} h 14 M ${x - 5} ${y + 5} h 10`} strokeWidth={2} /></g>
            ))}
          </g>,
        );
        break;
      }
      case 'khoacMo': {
        // áo khoác mở phanh, lộ áo thun bên trong (màu mauPhu); đặt trước chuHieu trong danh sách
        const d = `M ${-46} ${sY + 3} Q 0 ${sY + 16} 46 ${sY + 3} L 62 ${bY - 3} Q 0 ${bY + 10} -62 ${bY - 3} Z`;
        trong.push(<path key={k} d={d} fill={m} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />);
        break;
      }
      case 'chuHieu': {
        // chữ hiệu in to giữa ngực (hm001: áo thun của Khang); lật người thì lật lại để chữ vẫn đọc xuôi
        trong.push(
          <path key={k} d={chuVip(58, 40)} transform={`translate(-7 ${g.sY + 60})${lat ? ' scale(-1 1)' : ''}`} fill={m} fillRule="evenodd" />,
        );
        break;
      }
      case 'butTui': {
        trong.push(<g key={k}><path d={`M 14 ${sY + 40} H 34 V ${sY + 58} H 14 Z`} fill="none" stroke={VIEN} strokeWidth={2.5} /><path d={`M 24 ${sY + 30} V ${sY + 48}`} stroke={VIEN} strokeWidth={8} strokeLinecap="round" /><path d={`M 24 ${sY + 30} V ${sY + 48}`} stroke={MAC_DINH.butTui} strokeWidth={4} strokeLinecap="round" /></g>);
        break;
      }
      case 'chiaDeoCo': {
        const d = `M -24 ${sY + 6} Q -14 ${sY + 30} 0 ${sY + 36} Q 14 ${sY + 30} 24 ${sY + 6}`;
        tren.push(
          <g key={k}>
            <path d={d} fill="none" stroke="#7a2d2d" strokeWidth={3} strokeLinecap="round" />
            {[[VIEN, 11], [MAC_DINH.chiaDeoCo, 5.5]].map(([c, w]) => (
              <g key={c} transform={`translate(0 ${sY + 43})`} fill="none" stroke={c as string} strokeWidth={w as number} strokeLinecap="round">
                <circle cx={0} cy={0} r={7} /><path d="M 0 8 V 30 M 0 22 H 8 M 0 30 H 8" />
              </g>
            ))}
          </g>,
        );
        break;
      }
      case 'theDeo': {
        trong.push(
          <g key={k}>
            <path d={`M -26 ${sY + 4} L -9 ${sY + 62} M 26 ${sY + 4} L 9 ${sY + 62}`} fill="none" stroke={VIEN} strokeWidth={6} strokeLinecap="round" />
            <path d={`M -26 ${sY + 4} L -9 ${sY + 62} M 26 ${sY + 4} L 9 ${sY + 62}`} fill="none" stroke={m} strokeWidth={3} strokeLinecap="round" />
            <rect x={-16} y={sY + 62} width={32} height={42} rx={4} fill="#f4f1ea" stroke={VIEN} strokeWidth={3.5} />
            <rect x={-16} y={sY + 62} width={32} height={11} rx={3} fill={m} stroke={VIEN} strokeWidth={3} />
            <circle cx={0} cy={sY + 84} r={7} fill="#c9a98d" opacity={0.9} />
            <path d={`M -10 ${sY + 96} L 10 ${sY + 96}`} stroke={VIEN} strokeWidth={2.5} opacity={0.5} />
          </g>,
        );
        break;
      }
      case 'huyHieu': {
        trong.push(
          <g key={k}>
            <circle cx={-30} cy={sY + 48} r={9} fill={m} stroke={VIEN} strokeWidth={3} />
            <circle cx={-30} cy={sY + 48} r={4} fill="#b3262b" />
          </g>,
        );
        break;
      }
      default: break; // dongHo, vongTay, bangTang: nằm trên tay (PhuTay)
    }
  });
  return {sau: sau.length ? <>{sau}</> : undefined, trong: trong.length ? <>{trong}</> : undefined, tren: tren.length ? <>{tren}</> : undefined};
};

// Phụ kiện trên tay, vẽ trong hệ tọa độ tay (gốc ở vai, y dương xuống cổ tay). La: độ dài tay.
// Đồng hồ và băng tang ở tay trái màn hình (ben = -1), vòng tay ở tay phải (ben = 1).
export const PhuTay: React.FC<{vai: VaiPhang; ben: 1 | -1; La: number; rong: boolean}> = ({vai, ben, La, rong}) => {
  const ds = vai.phuThan;
  if (!ds || !ds.length) return null;
  const mau = (k: KieuPhuThan) => vai.mauPhu ?? MAC_DINH[k];
  const wy = La - 30;
  return (
    <g>
      {ben === -1 && ds.includes('bangTang') ? (
        <g>
          <rect x={-17} y={22} width={34} height={17} rx={3} fill={mau('bangTang')} stroke={VIEN} strokeWidth={3.5} />
          <path d="M -12 26 L 12 26" stroke="#e9e6dc" strokeWidth={2.5} strokeLinecap="round" opacity={0.85} />
        </g>
      ) : null}
      {ben === -1 && ds.includes('dongHo') && !rong ? (
        <g>
          <rect x={-14} y={wy} width={28} height={9} rx={3} fill="#3a2f28" stroke={VIEN} strokeWidth={3} />
          <circle cx={0} cy={wy + 4.5} r={9} fill="#e8e6dc" stroke={VIEN} strokeWidth={3} />
          <path d={`M 0 ${wy + 4.5} L 0 ${wy - 0.5} M 0 ${wy + 4.5} L 4 ${wy + 6.5}`} stroke={VIEN} strokeWidth={2} strokeLinecap="round" />
        </g>
      ) : null}
      {ds.includes('ongTay') && !rong ? (
        <g>
          <path d={`M -17 ${wy - 34} L 17 ${wy - 34} L 15 ${wy + 12} L -15 ${wy + 12} Z`} fill={MAC_DINH.ongTay} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M -11 ${wy - 27} H 11 M -10 ${wy + 5} H 10`} stroke={VIEN} strokeWidth={2} opacity={0.5} strokeLinecap="round" />
        </g>
      ) : null}
      {ds.includes('congTay') ? (
        <g>
          {[[VIEN, 11], [MAC_DINH.congTay, 5.5]].map(([c, w]) => <path key={c} d={`M -14 ${wy + 6} H 14`} stroke={c as string} strokeWidth={w as number} strokeLinecap="round" />)}
          {[0, 1, 2].map((i) => <ellipse key={i} cx={-ben * (18 + i * 9)} cy={wy + 9 + i * 5} rx={6} ry={4} fill="none" stroke={i % 2 ? '#8a8d94' : VIEN} strokeWidth={3} />)}
        </g>
      ) : null}
      {ben === -1 && ds.includes('vaKhuyu') ? (
        <g>
          <rect x={-10} y={La * 0.42} width={20} height={20} rx={4} fill={MAC_DINH.vaKhuyu} stroke={VIEN} strokeWidth={2.5} />
          <rect x={-7} y={La * 0.42 + 3} width={14} height={14} rx={2} fill="none" stroke="#f3e4c8" strokeWidth={1.8} strokeDasharray="3 3" />
        </g>
      ) : null}
      {ben === -1 && ds.includes('vongPhai') && !rong ? (
        <rect x={-15} y={wy + 4} width={30} height={10} rx={5} fill={MAC_DINH.vongPhai} stroke={VIEN} strokeWidth={3} />
      ) : null}
      {ben === 1 && ds.includes('vongTay') && !rong ? (
        <g>
          <rect x={-14} y={wy} width={28} height={6} rx={3} fill={mau('vongTay')} stroke={VIEN} strokeWidth={2.5} />
          <rect x={-14} y={wy + 8} width={28} height={6} rx={3} fill={mau('vongTay')} stroke={VIEN} strokeWidth={2.5} />
        </g>
      ) : null}
    </g>
  );
};
