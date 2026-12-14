import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SeasonTheme } from './themes';
import { SpellingWord } from './types';
import { WordCarrier } from './WordCarrier';

interface SeasonSceneProps {
  theme: SeasonTheme;
  words: SpellingWord[];
  lessonTitle: string;
}

const AMBIENT_PARTICLES = Array.from({ length: 18 }).map((_, i) => ({
  x: (i * 113) % 1920,
  speed: 3 + (i % 4) * 1.4,
  size: 10 + (i % 3) * 6,
  offset: (i * 29) % 100,
}));

export const SeasonScene: React.FC<SeasonSceneProps> = ({ theme, words, lessonTitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({ frame: frame - 4, fps, config: { damping: 13 } });
  const wordStagger = 48;
  const wordDuration = 115;

  return (
    <AbsoluteFill style={{ background: theme.bgGradient, overflow: 'hidden' }}>
      {/* Ambient Background Particles */}
      {AMBIENT_PARTICLES.map((p, idx) => {
        const py =
          theme.motionType === 'fountain'
            ? 1120 - ((frame * p.speed + p.offset * 12) % 1200)
            : -40 + ((frame * p.speed + p.offset * 12) % 1200);
        const px = p.x + Math.sin(frame * 0.04 + idx) * 24;

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: px,
              top: py,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: theme.ambientColor,
              filter: 'blur(2px)',
            }}
          />
        );
      })}

      {/* Header: Lesson Title & Season Pill */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          direction: 'rtl',
          zIndex: 50,
        }}
      >
        <div
          style={{
            transform: `scale(${badgeSpring})`,
            background: theme.badgeBg,
            color: theme.badgeColor,
            padding: '12px 36px',
            borderRadius: 999,
            fontSize: 36,
            fontWeight: 900,
            boxShadow: '0 10px 26px rgba(0, 0, 0, 0.25)',
          }}
        >
          {theme.nameFa}
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.14)',
            backdropFilter: 'blur(10px)',
            border: '1.5px solid rgba(255, 255, 255, 0.25)',
            color: '#ffffff',
            padding: '12px 32px',
            borderRadius: 999,
            fontSize: 30,
            fontWeight: 700,
            opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          {lessonTitle} • {theme.motionType === 'fountain' ? 'پرتاب میوه‌های تابستانی' : 'بارش کلمات'}
        </div>
      </div>

      {/* Words in this season */}
      {words.map((item, idx) => (
        <WordCarrier
          key={`${theme.id}-${idx}-${item.word}`}
          item={item}
          index={idx}
          startFrame={20 + idx * wordStagger}
          durationFrames={wordDuration}
          theme={theme}
        />
      ))}
    </AbsoluteFill>
  );
};
