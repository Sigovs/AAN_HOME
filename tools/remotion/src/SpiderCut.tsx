import {Video} from '@remotion/media';
import {Series} from 'remotion';
import {AbsoluteFill, staticFile} from 'remotion';

/* The Ferrari of Puerto Rico case page, the Amalfi Spider window: a cut of Ferrari S.p.A.'s own films (ferrari.com).
   Straight cuts only, the way Ferrari cuts its own films: no transitions, no added camera moves, no effects on the footage
   (Alex, 2026-12-27: added video effects were "1/10, kak v detskom sadu"). Rhythm: a still opening, two short details, the
   car from above, the long roof shot, the coast road; the loop point is simply one more cut (road -> pool). */

export const FPS = 30;

const Shot: React.FC<{readonly src: string; readonly from: number}> = ({src, from}) => (
  <AbsoluteFill style={{backgroundColor: '#181818'}}>
    <Video src={staticFile(src)} trimBefore={from} muted objectFit="cover" style={{width: '100%', height: '100%'}} />
  </AbsoluteFill>
);

export const SpiderCut: React.FC = () => (
  <Series>
    <Series.Sequence name="Pool, still" durationInFrames={60}>
      <Shot src="fcom/spider-roof.mp4" from={3} />
    </Series.Sequence>
    <Series.Sequence name="Tail light" durationInFrames={37}>
      <Shot src="fcom/spider-hero.mp4" from={2} />
    </Series.Sequence>
    <Series.Sequence name="Horse on the headrest" durationInFrames={42}>
      <Shot src="fcom/spider-interior.mp4" from={77} />
    </Series.Sequence>
    <Series.Sequence name="From above" durationInFrames={42}>
      <Shot src="fcom/spider-above.mp4" from={2} />
    </Series.Sequence>
    <Series.Sequence name="Roof folding" durationInFrames={108}>
      <Shot src="fcom/spider-roof.mp4" from={90} />
    </Series.Sequence>
    <Series.Sequence name="Coast road" durationInFrames={46}>
      <Shot src="fcom/spider-hero.mp4" from={168} />
    </Series.Sequence>
  </Series>
);

// 60 + 37 + 42 + 42 + 108 + 46
export const SPIDER_CUT_FRAMES = 335;
