import React from 'react';
import { Season } from './types';

export type SeasonTheme = {
  id: Season;
  nameFa: string;
  motionType: 'fall' | 'fountain';
  bgGradient: string;
  badgeBg: string;
  badgeColor: string;
  cardBg: string;
  cardBorder: string;
  textColor: string;
  highlightColor: string;
  ambientColor: string;
};

export const SEASON_ORDER: Season[] = ['spring', 'summer', 'autumn', 'winter'];

export const SEASON_THEMES: Record<Season, SeasonTheme> = {
  spring: {
    id: 'spring',
    nameFa: 'فصل بهار 🌸',
    motionType: 'fall',
    bgGradient: 'radial-gradient(circle at 50% 25%, #065f46 0%, #064e3b 50%, #022c22 100%)',
    badgeBg: 'linear-gradient(135deg, #f9a8d4, #f472b6)',
    badgeColor: '#500724',
    cardBg: 'rgba(255, 241, 242, 0.95)',
    cardBorder: '#f472b6',
    textColor: '#1e293b',
    highlightColor: '#db2777',
    ambientColor: 'rgba(249, 168, 212, 0.35)',
  },
  summer: {
    id: 'summer',
    nameFa: 'فصل تابستان ☀️',
    motionType: 'fountain',
    bgGradient: 'radial-gradient(circle at 50% 20%, #0284c7 0%, #0369a1 50%, #0c4a6e 100%)',
    badgeBg: 'linear-gradient(135deg, #fde047, #f59e0b)',
    badgeColor: '#451a03',
    cardBg: 'rgba(254, 252, 232, 0.96)',
    cardBorder: '#f59e0b',
    textColor: '#1e293b',
    highlightColor: '#dc2626',
    ambientColor: 'rgba(253, 224, 71, 0.3)',
  },
  autumn: {
    id: 'autumn',
    nameFa: 'فصل پاییز 🍂',
    motionType: 'fall',
    bgGradient: 'radial-gradient(circle at 50% 25%, #7c2d12 0%, #451a03 55%, #270e02 100%)',
    badgeBg: 'linear-gradient(135deg, #fdba74, #ea580c)',
    badgeColor: '#ffffff',
    cardBg: 'rgba(255, 247, 237, 0.96)',
    cardBorder: '#f97316',
    textColor: '#292524',
    highlightColor: '#c2410c',
    ambientColor: 'rgba(251, 146, 60, 0.3)',
  },
  winter: {
    id: 'winter',
    nameFa: 'فصل زمستان ❄️',
    motionType: 'fall',
    bgGradient: 'radial-gradient(circle at 50% 20%, #1e3a8a 0%, #172554 55%, #090d24 100%)',
    badgeBg: 'linear-gradient(135deg, #bae6fd, #38bdf8)',
    badgeColor: '#082f49',
    cardBg: 'rgba(240, 249, 255, 0.96)',
    cardBorder: '#38bdf8',
    textColor: '#0f172a',
    highlightColor: '#0284c7',
    ambientColor: 'rgba(186, 230, 253, 0.35)',
  },
};

export const SeasonIcon: React.FC<{ season: Season; index: number }> = ({ season, index }) => {
  if (season === 'spring') {
    // Blossom flower
    return (
      <svg width={84} height={84} viewBox="0 0 64 64">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="32"
            cy="15"
            rx="9"
            ry="13"
            fill="#f9a8d4"
            stroke="#ec4899"
            strokeWidth="1.5"
            transform={`rotate(${deg} 32 32)`}
          />
        ))}
        <circle cx="32" cy="32" r="8" fill="#fde047" />
      </svg>
    );
  }

  if (season === 'autumn') {
    // Yellow/orange autumn leaf
    const leafColors = ['#facc15', '#fb923c', '#f59e0b', '#eab308'];
    const fill = leafColors[index % leafColors.length];
    return (
      <svg width={88} height={88} viewBox="0 0 64 64">
        <path
          d="M32 6 C46 14 54 28 48 42 C44 50 36 52 32 54 C28 52 20 50 16 42 C10 28 18 14 32 6 Z"
          fill={fill}
          stroke="#b45309"
          strokeWidth="2"
        />
        <line x1="32" y1="12" x2="32" y2="60" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="32" y1="28" x2="42" y2="22" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="32" y1="36" x2="22" y2="30" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (season === 'winter') {
    // Crisp snowflake
    return (
      <svg width={84} height={84} viewBox="0 0 64 64">
        {[0, 60, 120].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 32 32)`}>
            <line x1="32" y1="6" x2="32" y2="58" stroke="#bae6fd" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="25" y1="14" x2="32" y2="20" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="39" y1="14" x2="32" y2="20" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="25" y1="50" x2="32" y2="44" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="39" y1="50" x2="32" y2="44" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ))}
        <circle cx="32" cy="32" r="5" fill="#ffffff" />
      </svg>
    );
  }

  // Summer fruits (alternating watermelon, orange, cherry/apple)
  const fruitType = index % 3;
  if (fruitType === 0) {
    // Watermelon slice
    return (
      <svg width={88} height={88} viewBox="0 0 64 64">
        <path d="M8 22 A24 24 0 0 0 56 22 Z" fill="#16a34a" />
        <path d="M12 22 A20 20 0 0 0 52 22 Z" fill="#ef4444" />
        <circle cx="24" cy="29" r="2" fill="#1e293b" />
        <circle cx="32" cy="33" r="2" fill="#1e293b" />
        <circle cx="40" cy="29" r="2" fill="#1e293b" />
      </svg>
    );
  }
  if (fruitType === 1) {
    // Orange
    return (
      <svg width={84} height={84} viewBox="0 0 64 64">
        <circle cx="32" cy="36" r="20" fill="#f97316" stroke="#ea580c" strokeWidth="2" />
        <path d="M32 16 Q42 8 46 16 Q38 22 32 16 Z" fill="#22c55e" />
      </svg>
    );
  }
  // Red Apple / Peach
  return (
    <svg width={84} height={84} viewBox="0 0 64 64">
      <circle cx="32" cy="36" r="19" fill="#fb7185" stroke="#e11d48" strokeWidth="2" />
      <line x1="32" y1="17" x2="32" y2="10" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 14 Q42 8 44 15 Q37 20 32 14 Z" fill="#4ade80" />
    </svg>
  );
};
