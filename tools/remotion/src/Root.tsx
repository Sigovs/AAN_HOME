import {Composition} from 'remotion';
import {SpiderCut, SPIDER_CUT_FRAMES} from './SpiderCut';

// AAN case-page films. Render:
// npx remotion render SpiderCut out/spider-cut.mp4 --crf=18 --pixel-format=yuv420p --color-space=bt709
// then: ffmpeg -i out/spider-cut.mp4 -c copy -an -movflags +faststart <kit>/fcom-spider-cut.mp4
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="SpiderCut" component={SpiderCut} durationInFrames={SPIDER_CUT_FRAMES} fps={30} width={1920} height={1080} />
    </>
  );
};
