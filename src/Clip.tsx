import {AbsoluteFill, Sequence, staticFile, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {Story} from './Story';
import {Captions} from './Captions';
import {fontFamily} from './ui';
import {brand} from './brand';
import {BRIDGE_PAUSE, bridgeSpan, partRange, type EpisodeProps} from './types';

// Một phần TikTok: [lời vào + nghỉ] [truyện từ startSec đến endSec] [nghỉ + lời ra].
// Footage chạy liền từ mốc startSec qua cả lời chuyển, như đường ffmpeg (scripts/lib/ffmpeg-render.mjs).
export const Clip = (p: EpisodeProps) => {
  const {fps, durationInFrames} = useVideoConfig();
  const {startSec, endSec} = partRange(p);
  const {lead} = bridgeSpan(p.bridge);
  const f0 = Math.round(startSec * fps);
  const leadFrames = Math.round(lead * fps);
  const storyFrames = Math.round((endSec - startSec) * fps);
  const outFrom = Math.round((lead + endSec - startSec + BRIDGE_PAUSE) * fps);
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Sequence trimBefore={f0}>
        <Story {...p} noAudio minFrames={f0 + durationInFrames} corner={brand.partLabel(p.part, p.parts.length)} />
      </Sequence>
      <Sequence from={leadFrames} durationInFrames={storyFrames}>
        <Sequence trimBefore={f0}>
          <Captions captions={p.captions} />
          <Audio src={staticFile(p.audioSrc)} />
        </Sequence>
      </Sequence>
      {p.bridge?.inSrc && (
        <Sequence durationInFrames={leadFrames}>
          <Audio src={staticFile(p.bridge.inSrc)} />
        </Sequence>
      )}
      {p.bridge?.outSrc && (
        <Sequence from={outFrom}>
          <Audio src={staticFile(p.bridge.outSrc)} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
