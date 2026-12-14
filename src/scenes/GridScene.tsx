import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SubtitleBar } from '../components/SubtitleBar';

interface GridSceneProps {
  factorA: number;
  factorB: number;
}

const ROW_COLORS = ['#f87171', '#fbbf24', '#34d399', '#38bdf8', '#a78bfa'];

const toPersianDigits = (n: number): string =>
  n.toString().replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export const GridScene: React.FC<GridSceneProps> = ({ factorA, factorB }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const total = factorA * factorB;
  const cellsPerFrameDelay = 10;
  const startDelay = 30;

  const badgeScale = spring({ frame: frame - 4, fps, config: { damping: 13 } });
  const isFinished = frame >= startDelay + total * cellsPerFrameDelay;
  const resultScale = spring({
    frame: frame - (startDelay + total * cellsPerFrameDelay),
    fps,
    config: { damping: 10, stiffness: 160 },
  });

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', direction: 'rtl' }}>
      {/* Voiceover */}
      <Sequence from={12}>
        <Audio src={staticFile('audio/02 مستطیل پویا.wav')} volume={1} />
      </Sequence>

      {/* Cell Pop SFX */}
      {Array.from({ length: total }).map((_, cellIndex) => (
        <Sequence key={`pop-${cellIndex}`} from={startDelay + cellIndex * cellsPerFrameDelay}>
          <Audio src={staticFile('audio/sfx-pop.wav')} volume={0.3} />
        </Sequence>
      ))}

      {/* Completion Chime SFX */}
      <Sequence from={startDelay + total * cellsPerFrameDelay}>
        <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.5} />
      </Sequence>
      {/* Top Equation Pill */}
      <div
        style={{
          position: 'absolute',
          top: 64,
          left: 80,
          transform: `scale(${badgeScale})`,
          background: 'rgba(255, 255, 255, 0.94)',
          color: '#1e1b4b',
          padding: '14px 36px',
          borderRadius: 999,
          fontSize: 42,
          fontWeight: 900,
          direction: 'ltr',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        }}
      >
        {toPersianDigits(factorA)} × {toPersianDigits(factorB)} ={' '}
        <span style={{ color: isFinished ? '#059669' : '#6366f1' }}>
          {isFinished ? toPersianDigits(total) : '؟'}
        </span>
      </div>

      {/* Scene Label */}
      <div
        style={{
          position: 'absolute',
          top: 64,
          right: 80,
          color: '#ffffff',
          fontSize: 40,
          fontWeight: 800,
        }}
      >
        روش اول: مستطیل پویا ({toPersianDigits(factorA)} ردیف × {toPersianDigits(factorB)} ستون)
      </div>

      {/* Dynamic Grid */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          padding: 32,
          borderRadius: 28,
          background: 'rgba(255, 255, 255, 0.06)',
          border: '2px solid rgba(255, 255, 255, 0.14)',
        }}
      >
        {Array.from({ length: factorA }).map((_, rowIdx) => (
          <div key={rowIdx} style={{ display: 'flex', gap: 16, direction: 'ltr' }}>
            {Array.from({ length: factorB }).map((__, colIdx) => {
              const cellIndex = rowIdx * factorB + colIdx;
              const cellSpring = spring({
                frame: frame - (startDelay + cellIndex * cellsPerFrameDelay),
                fps,
                config: { damping: 11, stiffness: 180 },
              });

              return (
                <div
                  key={colIdx}
                  style={{
                    width: 110,
                    height: 110,
                    borderRadius: 22,
                    backgroundColor: ROW_COLORS[rowIdx % ROW_COLORS.length],
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: 44,
                    fontWeight: 900,
                    color: '#0f172a',
                    transform: `scale(${cellSpring})`,
                    opacity: interpolate(cellSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
                    boxShadow: '0 10px 20px rgba(0, 0, 0, 0.25)',
                  }}
                >
                  {toPersianDigits(cellIndex + 1)}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Final Count Callout */}
      {isFinished && (
        <div
          style={{
            marginTop: 28,
            fontSize: 48,
            fontWeight: 900,
            color: '#34d399',
            transform: `scale(${resultScale})`,
          }}
        >
          مجموع خانه‌ها: {toPersianDigits(total)}
        </div>
      )}

      <SubtitleBar
        text={`یک مستطیل با ${toPersianDigits(factorA)} ردیف و ${toPersianDigits(factorB)} ستون می‌سازیم`}
      />
    </AbsoluteFill>
  );
};
