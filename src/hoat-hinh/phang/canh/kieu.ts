// Kiểu một bối cảnh code. Tách riêng để các nhóm bối cảnh (bo/*.tsx) và ds-canh.tsx cùng dùng mà không vòng import.
import type React from 'react';

export type BoiCanh = {
  ten: string; // mô tả ngắn cho bảng duyệt
  trong: boolean; // trong nhà
  san: number; // y nơi tường (hoặc chân trời gần) gặp mặt đất; người đứng ở y 1030 mặc định
  Sau: React.FC; Quang?: React.FC; Truoc?: React.FC;
  diem?: Record<string, [number, number]>; // điểm đặt sẵn (x, y chân người)
};
