import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SubtitleBar } from '../components/SubtitleBar';

interface NumberLineSceneProps {
  factorA: number;
  factorB: number;
}

const toPersianDigits = (n: number): string =>
  n.toString().replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export const NumberLineScene: React.FC<NumberLineSceneProps> = ({ factorA, factorB }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const total = factorA * factorB;
  const lineStartX = 180;
  const lineEndX = 1740;
  const lineY = 560;
  const stepWidth = (lineEndX - lineStartX) / total;

  // Each jump takes 36 frames, starting at frame 45
  const jumpDuration = 36;
  const startFrame = 45;
  const elapsed = Math.max(0, frame - startFrame);
  const currentJumpIdx = Math.min(factorA - 1, Math.floor(elapsed / jumpDuration));
  const jumpProgress =
    elapsed >= factorA * jumpDuration
      ? 1
      : (elapsed % jumpDuration) / jumpDuration;

  const currentValue =
    elapsed >= factorA * jumpDuration
      ? total
      : (currentJumpIdx + jumpProgress) * factorB;

  const ballX = lineStartX + currentValue * stepWidth;
  const ballY = lineY - Math.sin(jumpProgress * Math.PI) * 170;

  const lineDraw = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const doneSpring = spring({
    frame: frame - (startFrame + factorA * jumpDuration),
    fps,
    config: { damping: 10 },
  });

  return (
    <AbsoluteFill style={{ direction: 'rtl' }}>
      {/* Voiceover */}
      <Sequence from={12}>
        <Audio src={staticFile('audio/03 محور اعداد.wav')} volume={1} />
      </Sequence>

      {/* Jump SFX */}
      {Array.from({ length: factorA }).map((_, jIdx) => (
        <Sequence key={`jump-${jIdx}`} from={startFrame + jIdx * jumpDuration}>
          <Audio src={staticFile('audio/sfx-jump.wav')} volume={0.4} />
        </Sequence>
      ))}

      {/* Completion Chime SFX */}
      <Sequence from={startFrame + factorA * jumpDuration}>
        <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.5} />
      </Sequence>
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
        روش دوم: پرش روی محور اعداد (SVG + ریاضیات فریم)
      </div>

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {/* Main Axis */}
        <line
          x1={lineStartX}
          y1={lineY}
          x2={lineStartX + (lineEndX - lineStartX) * lineDraw}
          y2={lineY}
          stroke="#e2e8f0"
          strokeWidth={6}
          strokeLinecap="round"
        />

        {/* Ticks and Numbers */}
        {Array.from({ length: total + 1 }).map((_, num) => {
          const x = lineStartX + num * stepWidth;
          const isMilestone = num % factorB === 0 && num > 0;
          const reached = currentValue >= num - 0.05;

          return (
            <g key={num} opacity={lineDraw}>
              <line
                x1={x}
                y1={lineY - 14}
                x2={x}
                y2={lineY + 14}
                stroke={isMilestone && reached ? '#fbbf24' : '#94a3b8'}
                strokeWidth={isMilestone ? 5 : 3}
              />
              <text
                x={x}
                y={lineY + 56}
                textAnchor="middle"
                fill={isMilestone && reached ? '#fbbf24' : '#cbd5e1'}
                fontSize={isMilestone ? 34 : 26}
                fontWeight={isMilestone ? 800 : 500}
              >
                {toPersianDigits(num)}
              </text>
            </g>
          );
        })}

        {/* Completed & Active Jump Arcs */}
        {Array.from({ length: factorA }).map((_, jIdx) => {
          if (elapsed < jIdx * jumpDuration) return null;
          const x1 = lineStartX + jIdx * factorB * stepWidth;
          const x2 = lineStartX + (jIdx + 1) * factorB * stepWidth;
          const midX = (x1 + x2) / 2;
          const arcColor = ['#f87171', '#fbbf24', '#34d399', '#38bdf8'][jIdx % 4];
          const pathD = `M ${x1} ${lineY} Q ${midX} ${lineY - 340} ${x2} ${lineY}`;

          const localProgress =
            elapsed >= (jIdx + 1) * jumpDuration
              ? 1
              : (elapsed - jIdx * jumpDuration) / jumpDuration;

          return (
            <g key={jIdx}>
              <path
                d={pathD}
                fill="none"
                stroke={arcColor}
                strokeWidth={6}
                strokeDasharray={1000}
                strokeDashoffset={1000 * (1 - localProgress)}
                strokeLinecap="round"
              />
              {localProgress > 0.45 && (
                <g transform={`translate(${midX}, ${lineY - 210})`}>
                  <rect x={-48} y={-24} width={96} height={48} rx={24} fill={arcColor} />
                  <text
                    x={0}
                    y={9}
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize={28}
                    fontWeight={800}
                  >
                    +{toPersianDigits(factorB)}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Jumping Character */}
        <g transform={`translate(${ballX}, ${ballY - 26})`}>
          <circle r={30} fill="#34d399" stroke="#ffffff" strokeWidth={4} />
          <circle cx={-10} cy={-8} r={5} fill="#0f172a" />
          <circle cx={10} cy={-8} r={5} fill="#0f172a" />
          <path d="M -10 8 Q 0 18 10 8" fill="none" stroke="#0f172a" strokeWidth={3.5} strokeLinecap="round" />
        </g>
      </svg>

      {elapsed >= factorA * jumpDuration && (
        <div
          style={{
            position: 'absolute',
            top: 210,
            left: '50%',
            transform: `translateX(-50%) scale(${doneSpring})`,
            fontSize: 56,
            fontWeight: 900,
            color: '#fbbf24',
          }}
        >
          {toPersianDigits(factorA)} پرش {toPersianDigits(factorB)}تایی = {toPersianDigits(total)}
        </div>
      )}

      <SubtitleBar
        text={`روی محور از صفر شروع می‌کنیم و ${toPersianDigits(factorA)} بار، ${toPersianDigits(factorB)} واحد جلو می‌پریم`}
      />
    </AbsoluteFill>
  );
};
