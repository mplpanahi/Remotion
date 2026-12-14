import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

interface IntroSceneProps {
  title: string;
  subtitle: string;
  designerName: string;
}

const TOPICS = [
  { label: 'انیمیشن فیزیکی (Spring)', color: '#f87171' },
  { label: 'محور اعداد SVG', color: '#38bdf8' },
  { label: 'چیدمان مستطیلی پویا', color: '#fbbf24' },
  { label: 'ترنزیشن بین صحنه‌ها', color: '#34d399' },
];

export const IntroScene: React.FC<IntroSceneProps> = ({ title, subtitle, designerName }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeScale = spring({ frame: frame - 5, fps, config: { damping: 12 } });
  const titleSpring = spring({ frame: frame - 15, fps, config: { damping: 14, stiffness: 100 } });
  const titleY = interpolate(titleSpring, [0, 1], [40, 0]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        direction: 'rtl',
        padding: 80,
      }}
    >
      {/* Voiceover */}
      <Sequence from={10}>
        <Audio src={staticFile('audio/01 معرفی.wav')} volume={1} />
      </Sequence>

      {/* Pop SFX for pills */}
      {TOPICS.map((_, idx) => (
        <Sequence key={`sfx-${idx}`} from={32 + idx * 8}>
          <Audio src={staticFile('audio/sfx-pop.wav')} volume={0.35} />
        </Sequence>
      ))}
      {/* Top Badge */}
      <div
        style={{
          transform: `scale(${badgeScale})`,
          background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
          color: '#0f172a',
          padding: '10px 32px',
          borderRadius: 999,
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 28,
          boxShadow: '0 8px 24px rgba(56, 189, 248, 0.35)',
        }}
      >
        {subtitle}
      </div>

      {/* Main Title */}
      <h1
        style={{
          margin: 0,
          fontSize: 96,
          fontWeight: 900,
          color: '#ffffff',
          textShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          opacity: titleSpring,
          transform: `translateY(${titleY}px)`,
        }}
      >
        {title}
      </h1>

      {/* Feature Pills */}
      <div
        style={{
          display: 'flex',
          gap: 20,
          marginTop: 52,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {TOPICS.map((topic, idx) => {
          const pillSpring = spring({
            frame: frame - (32 + idx * 8),
            fps,
            config: { damping: 12, stiffness: 140 },
          });

          return (
            <div
              key={topic.label}
              style={{
                transform: `scale(${pillSpring})`,
                opacity: pillSpring,
                backgroundColor: topic.color,
                color: '#0f172a',
                padding: '12px 28px',
                borderRadius: 999,
                fontSize: 26,
                fontWeight: 700,
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
              }}
            >
              {topic.label}
            </div>
          );
        })}
      </div>

      {/* Footer credit */}
      <div
        style={{
          position: 'absolute',
          bottom: 70,
          fontSize: 28,
          color: '#cbd5e1',
          opacity: interpolate(frame, [55, 75], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        {designerName}
      </div>
    </AbsoluteFill>
  );
};
