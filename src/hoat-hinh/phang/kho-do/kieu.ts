// Một món đạo cụ code. Quy ước vẽ: xem đầu file ../dao-cu.tsx (gốc ở điểm cầm, cỡ người lớn s = 1, viền VIEN dày 5, màu phẳng).
import type React from 'react';

export type MonDo = {
  C: React.FC; // bản mặc định để bảng duyệt và nhịp gọi bằng tên
  nhan: string; // tên tiếng Việt hiện dưới ô bảng duyệt
  khung: [number, number, number, number]; // khung bao ở s = 1: [trái, phải, trên, dưới] so với gốc
  nhom: string; // nhóm, để lọc bảng duyệt
};
