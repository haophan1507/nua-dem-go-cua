import {AbsoluteFill, staticFile, useVideoConfig} from 'remotion';
import {Backdrop} from './Thumbnail';
import {Audio} from '@remotion/media';
import {FootageTrack} from './FootageTrack';
import {Captions} from './Captions';
import {fontFamily, Watermark} from './ui';
import type {EpisodeProps} from './types';

// noAudio: chỉ hình (Clip tự đặt audio và phụ đề để chèn lời chuyển phần). minFrames: kéo dài kế hoạch footage
// khi phần cuối có lời kết chạy quá hết truyện.
export const Story = (p: EpisodeProps & {corner?: string; noAudio?: boolean; minFrames?: number}) => {
  const {fps, width, height} = useVideoConfig();
  const totalFrames = Math.max(Math.ceil(p.audioSec * fps) + fps, p.minFrames ?? 0);
  return (
    <AbsoluteFill style={{backgroundColor: '#000', fontFamily}}>
      <Backdrop portrait={height > width} />
      <FootageTrack footage={p.footage} totalFrames={totalFrames} offset={p.footageOffset} dim={p.dim} />
      <Watermark label={p.corner} />
      {!p.noAudio && <Captions captions={p.introSec > 0 ? p.captions.filter((c) => c.startMs >= p.introSec * 1000 - 50) : p.captions} />}
      {!p.noAudio && <Audio src={staticFile(p.audioSrc)} />}
    </AbsoluteFill>
  );
};
