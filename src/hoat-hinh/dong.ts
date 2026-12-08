// Đường cong và mốc chuyển động dùng chung (edit-yeu-cau.md, Chuyển động: không tuyến tính, luôn clamp).
import {Easing, interpolate} from 'remotion';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.45, 0, 0.25, 1);

// Giá trị theo các mốc [khung hình, giá trị], nội suy mềm. Mốc phải tăng dần; trước mốc đầu và sau mốc cuối giữ nguyên.
export type Moc = [number, number][];
export const theoMoc = (frame: number, moc: Moc, easing = ease) => {
  if (moc.length === 1) return moc[0][1];
  for (let k = 1; k < moc.length; k++) if (frame <= moc[k][0]) {
    const [f0, a] = moc[k - 1], [f1, b] = moc[k];
    if (f1 <= f0) return frame < f1 ? a : b;
    return interpolate(frame, [f0, f1], [a, b], {...clamp, easing});
  }
  return moc[moc.length - 1][1];
};

// Nhún giật mình: xuống nhanh, nảy lên nhẹ, tắt dần (0 khi không có)
export const giatMinh = (frame: number, cac: number[]) =>
  cac.reduce((a, g) => a + interpolate(frame, [g, g + 3, g + 9, g + 24], [0, 1, -0.35, 0], {...clamp, easing: ease}), 0);
