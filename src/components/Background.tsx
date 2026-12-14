import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

const BOKEH_CIRCLES = [
  { x: 15, y: 20, size: 180, color: 'rgba(139, 92, 246, 0.22)', speed: 0.02 },
  { x: 82, y: 25, size: 240, color: 'rgba(56, 189, 248, 0.18)', speed: 0.015 },
  { x: 25, y: 78, size: 200, color: 'rgba(244, 114, 182, 0.16)', speed: 0.025 },
  { x: 75, y: 75, size: 160, color: 'rgba(52, 211, 153, 0.18)', speed: 0.018 },
  { x: 50, y: 45, size: 320, color: 'rgba(99, 102, 241, 0.14)', speed: 0.012 },
];

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 30% 30%, #2e2a6e 0%, #1b1847 55%, #110f30 100%)',
        overflow: 'hidden',
      }}
    >
      {BOKEH_CIRCLES.map((circle, idx) => {
        const offsetY = Math.sin(frame * circle.speed + idx) * 28;
        const offsetX = Math.cos(frame * circle.speed * 0.8 + idx) * 20;

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${circle.x}%`,
              top: `${circle.y}%`,
              width: circle.size,
              height: circle.size,
              borderRadius: '50%',
              background: circle.color,
              filter: 'blur(24px)',
              transform: `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
