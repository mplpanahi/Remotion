import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface SubtitleBarProps {
  text: string;
  delay?: number;
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({ text, delay = 10 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const translateY = interpolate(progress, [0, 1], [30, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 64,
        left: '50%',
        transform: `translate(-50%, ${translateY}px)`,
        opacity,
        background: 'rgba(255, 255, 255, 0.12)',
        backdropFilter: 'blur(12px)',
        border: '1.5px solid rgba(255, 255, 255, 0.25)',
        borderRadius: 999,
        padding: '16px 48px',
        color: '#ffffff',
        fontSize: 34,
        fontWeight: 600,
        direction: 'rtl',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  );
};
