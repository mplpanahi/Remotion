import React from 'react';
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { SeasonIcon, SeasonTheme } from './themes';
import { SpellingWord } from './types';

interface WordCarrierProps {
  item: SpellingWord;
  index: number;
  startFrame: number;
  durationFrames: number;
  theme: SeasonTheme;
}

const LANES_X = [320, 740, 1180, 1600];

export const WordCarrier: React.FC<WordCarrierProps> = ({
  item,
  index,
  startFrame,
  durationFrames,
  theme,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame > durationFrames) {
    return null;
  }

  const progress = localFrame / durationFrames;
  const baseX = LANES_X[index % LANES_X.length];

  let x = baseX;
  let y = 0;
  let rotate = 0;
  let scale = 1;

  if (theme.motionType === 'fountain') {
    // Summer: launch from bottom up to apex and fall back down
    const arc = 4 * progress * (1 - progress);
    const peakHeight = 820 + (index % 2) * 70;
    y = 1220 - arc * peakHeight;
    x = baseX + (progress - 0.5) * (index % 2 === 0 ? 120 : -120);
    rotate = (progress - 0.5) * (index % 2 === 0 ? 16 : -16);
    scale = 0.85 + arc * 0.25;
  } else {
    // Spring, Autumn, Winter: fall from top like rain/leaves/snowflakes with gentle sway
    y = interpolate(progress, [0, 1], [-180, 1240]);
    x = baseX + Math.sin(localFrame * 0.07 + index * 1.7) * 42;
    rotate = Math.sin(localFrame * 0.05 + index) * 8;
    // Slight spotlight zoom near the center of the screen
    const centerProximity = Math.max(0, 1 - Math.abs(y - 520) / 400);
    scale = 0.92 + centerProximity * 0.16;
  }

  const chars = Array.from(item.word);

  return (
    <>
      <Sequence from={startFrame} durationInFrames={30}>
        <Audio
          src={staticFile(theme.motionType === 'fountain' ? 'audio/sfx-jump.wav' : 'audio/sfx-pop.wav')}
          volume={0.35}
        />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          zIndex: 10 + index,
        }}
      >
        <div
          style={{
            filter: 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.3))',
          }}
        >
          <SeasonIcon season={theme.id} index={index} />
        </div>

        <div
          style={{
            background: theme.cardBg,
            border: `3.5px solid ${theme.cardBorder}`,
            borderRadius: 24,
            padding: '12px 34px',
            boxShadow: '0 14px 32px rgba(0, 0, 0, 0.32)',
            direction: 'rtl',
            fontSize: 54,
            fontWeight: 900,
            color: theme.textColor,
            whiteSpace: 'nowrap',
          }}
        >
          {chars.map((ch, charIdx) => {
            const isHighlighted = item.highlightIndex === charIdx;
            return (
              <span
                key={charIdx}
                style={{
                  color: isHighlighted ? theme.highlightColor : theme.textColor,
                  textDecoration: isHighlighted ? 'underline' : 'none',
                  textUnderlineOffset: '8px',
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      </div>
    </>
  );
};
