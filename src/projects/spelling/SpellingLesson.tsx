import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { wipe } from '@remotion/transitions/wipe';
import { SeasonScene } from './SeasonScene';
import { SEASON_ORDER, SEASON_THEMES } from './themes';
import { SpellingLessonProps, SpellingWord } from './types';

export const TRANSITION_FRAMES = 18;
export const WORD_STAGGER = 48;
export const WORD_DURATION = 115;

export const getSeasonDuration = (wordCount: number): number => {
  if (wordCount <= 0) return 90;
  return 20 + (wordCount - 1) * WORD_STAGGER + WORD_DURATION + 20;
};

export const splitWordsIntoSeasons = (words: SpellingWord[]): SpellingWord[][] => {
  const chunkSize = Math.max(1, Math.ceil(words.length / 4));
  return SEASON_ORDER.map((_, idx) => words.slice(idx * chunkSize, (idx + 1) * chunkSize));
};

export const SpellingLesson: React.FC<SpellingLessonProps> = ({ lessonTitle, words }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const chunks = splitWordsIntoSeasons(words);
  const seasonDurations = chunks.map((chunk) => getSeasonDuration(chunk.length));

  // Compute frame offsets for transition whoosh SFX
  const transitionFrames: number[] = [];
  let cursor = 0;
  for (let i = 0; i < seasonDurations.length - 1; i++) {
    cursor += seasonDurations[i] - TRANSITION_FRAMES;
    transitionFrames.push(cursor);
  }

  const progressPercent = (frame / durationInFrames) * 100;

  return (
    <AbsoluteFill style={{ fontFamily: 'Vazirmatn, Tahoma, "Segoe UI", sans-serif' }}>
      {/* Soft Ambient BGM */}
      <Audio src={staticFile('audio/bgm-ambient.wav')} volume={0.16} loop />

      {/* Whoosh SFX on season changes */}
      {transitionFrames.map((tFrame, idx) => (
        <Sequence key={`whoosh-${idx}`} from={tFrame} durationInFrames={24}>
          <Audio src={staticFile('audio/sfx-whoosh.wav')} volume={0.35} />
        </Sequence>
      ))}

      <TransitionSeries>
        {SEASON_ORDER.map((seasonId, idx) => {
          const chunk = chunks[idx];
          const duration = seasonDurations[idx];

          return (
            <React.Fragment key={seasonId}>
              <TransitionSeries.Sequence durationInFrames={duration}>
                <SeasonScene
                  theme={SEASON_THEMES[seasonId]}
                  words={chunk}
                  lessonTitle={lessonTitle}
                />
              </TransitionSeries.Sequence>

              {idx < SEASON_ORDER.length - 1 && (
                <TransitionSeries.Transition
                  presentation={wipe({ direction: idx % 2 === 0 ? 'from-left' : 'from-right' })}
                  timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      {/* Top Progress Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: 'rgba(255, 255, 255, 0.18)',
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPercent}%`,
            background: 'linear-gradient(90deg, #f472b6, #fbbf24, #fb923c, #38bdf8)',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
