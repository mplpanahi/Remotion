import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

interface OutroSceneProps {
  factorA: number;
  factorB: number;
}

const CONFETTI = Array.from({ length: 28 }).map((_, i) => ({
  x: (i * 73) % 100,
  delay: (i * 3) % 20,
  speed: 6 + (i % 5) * 2,
  color: ['#f87171', '#fbbf24', '#34d399', '#38bdf8', '#a78bfa'][i % 5],
  size: 14 + (i % 3) * 6,
}));

export const OutroScene: React.FC<OutroSceneProps> = ({ factorA, factorB }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame: frame - 8, fps, config: { damping: 12 } });
  const scale = interpolate(cardSpring, [0, 1], [0.7, 1]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        direction: 'rtl',
        overflow: 'hidden',
      }}
    >
      <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.5} />
      <Sequence from={10}>
        <Audio src={staticFile('audio/04 پایان.wav')} volume={1} />
      </Sequence>

      {/* Falling Confetti */}
      {CONFETTI.map((c, idx) => {
        const y = -40 + Math.max(0, frame - c.delay) * c.speed * 1.4;
        const rot = frame * (idx % 2 === 0 ? 5 : -5);

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${c.x}%`,
              top: y,
              width: c.size,
              height: c.size * 0.6,
              backgroundColor: c.color,
              borderRadius: 3,
              transform: `rotate(${rot}deg)`,
            }}
          />
        );
      })}

      <div
        style={{
          transform: `scale(${scale})`,
          opacity: cardSpring,
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(16px)',
          border: '2px solid rgba(255, 255, 255, 0.2)',
          borderRadius: 40,
          padding: '60px 96px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.4)',
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 900, color: '#fbbf24', marginBottom: 20 }}>
          آفرین! 🎉
        </div>
        <div style={{ fontSize: 42, fontWeight: 700, color: '#ffffff', marginBottom: 24 }}>
          ضرب {factorA} × {factorB} = {factorA * factorB} را یاد گرفتی
        </div>
        <div style={{ fontSize: 28, color: '#cbd5e1' }}>
          می‌توانید در Remotion Studio مقادیر factorA و factorB را تغییر دهید و نتیجه را زنده ببینید!
        </div>
      </div>
    </AbsoluteFill>
  );
};
