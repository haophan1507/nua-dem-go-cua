// Thiết lập render theo máy. Đo 2026-12-12 trên laptop Windows (i9-13900H, RTX A1000 6 GB, có thêm card Intel):
// - gl 'angle' trên Windows rơi vào card Intel (D3D11): 9,6 khung/giây; 'vulkan' chạy trên card NVIDIA: 26 khung/giây, hình như nhau (PSNR 50 dB).
// - vulkan: 4–10 luồng như nhau (khoảng 26 khung/giây), 14 luồng 20, 20 luồng 15: card đồ họa đã chạy hết sức, thêm luồng chỉ tốn RAM.
// Mac giữ nguyên như trước (angle, số luồng bằng số nhân).
import os from 'node:os';

const WIN = process.platform === 'win32';
export const GL_MAC_DINH = WIN ? 'vulkan' : 'angle';
export const LUONG_MAC_DINH = WIN ? 6 : os.cpus().length;
