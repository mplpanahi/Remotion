import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { wipe } from '@remotion/transitions/wipe';
import { slide } from '@remotion/transitions/slide';
import { Background } from './components/Background';
import { IntroScene } from './scenes/IntroScene';
import { GridScene } from './scenes/GridScene';
import { NumberLineScene } from './scenes/NumberLineScene';
import { OutroScene } from './scenes/OutroScene';

export type MathShowcaseProps = {
  title: string;
  subtitle: string;
  factorA: number;
  factorB: number;
  designerName: string;
};

export const MathShowcase: React.FC<MathShowcaseProps> = ({
  title,
  subtitle,
  factorA,
  factorB,
  designerName,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progressPercent = (frame / durationInFrames) * 100;

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'Vazirmatn, Tahoma, "Segoe UI", sans-serif',
      }}
    >
      <Background />

      {/* Soft Ambient Background Music */}
      <Audio src={staticFile('audio/bgm-ambient.wav')} volume={0.18} loop />

      {/* Transition Whoosh SFX */}
      <Sequence from={132}>
        <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={419}>
        <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={666}>
        <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
      </Sequence>

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={150}>
          <IntroScene title={title} subtitle={subtitle} designerName={designerName} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-left' })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={305}>
          <GridScene factorA={factorA} factorB={factorB} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={265}>
          <NumberLineScene factorA={factorA} factorB={factorB} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={150}>
          <OutroScene factorA={factorA} factorB={factorB} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Top Progress Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: 'rgba(255, 255, 255, 0.15)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPercent}%`,
            background: 'linear-gradient(90deg, #38bdf8, #34d399, #fbbf24)',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
