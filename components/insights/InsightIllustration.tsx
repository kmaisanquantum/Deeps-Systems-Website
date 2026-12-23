import React from 'react';
import type { InsightHeroKey } from '../../data/insights/types';

interface InsightIllustrationProps {
  hero: InsightHeroKey;
  className?: string;
  label?: string;
}

const palettes: Record<InsightHeroKey, { from: string; to: string; accent: string; ridge: string }> = {
  'justice-reach': { from: '#065f46', to: '#0ea5e9', accent: '#fbbf24', ridge: '#064e3b' },
  'legal-information': { from: '#0c4a6e', to: '#059669', accent: '#fde68a', ridge: '#082f49' },
  'referral-network': { from: '#0f766e', to: '#0284c7', accent: '#a7f3d0', ridge: '#134e4a' },
  'mobile-access': { from: '#065f46', to: '#0891b2', accent: '#fcd34d', ridge: '#064e3b' },
  'digital-records': { from: '#1e3a5f', to: '#047857', accent: '#bae6fd', ridge: '#0f2942' },
  connectivity: { from: '#1e1b4b', to: '#0ea5e9', accent: '#fde68a', ridge: '#172554' },
  'responsible-ai': { from: '#3b0764', to: '#047857', accent: '#c4b5fd', ridge: '#2e1065' },
  'digital-protection': { from: '#064e3b', to: '#0f766e', accent: '#fecdd3', ridge: '#022c22' },
  collaboration: { from: '#78350f', to: '#047857', accent: '#fde68a', ridge: '#451a03' },
  'inclusive-system': { from: '#065f46', to: '#1d4ed8', accent: '#fbbf24', ridge: '#064e3b' },
};

const Village: React.FC<{ x: number; y: number; scale?: number; color: string }> = ({ x, y, scale = 1, color }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} fill={color}>
    <path d="M0 18 L10 6 L20 18 Z" />
    <rect x="4" y="18" width="12" height="12" rx="1" />
    <path d="M26 18 L34 8 L42 18 Z" />
    <rect x="29" y="18" width="10" height="12" rx="1" />
  </g>
);

const motif = (hero: InsightHeroKey, accent: string, light: string) => {
  switch (hero) {
    case 'justice-reach':
      return (
        <g>
          <path d="M90 300 C170 290 210 330 280 320 C350 310 390 280 470 288" stroke={light} strokeWidth="3" strokeDasharray="2 10" fill="none" opacity="0.7" />
          <Village x={110} y={286} scale={1.1} color={accent} />
          <g transform="translate(452 246)" fill={light} opacity="0.95">
            <path d="M0 54 L34 18 L68 54 Z" opacity="0.5" />
            <rect x="6" y="46" width="56" height="10" rx="2" opacity="0.6" />
            <rect x="12" y="30" width="6" height="18" />
            <rect x="26" y="30" width="6" height="18" />
            <rect x="40" y="30" width="6" height="18" />
            <rect x="54" y="30" width="6" height="18" />
            <rect x="10" y="26" width="50" height="5" rx="1.5" />
          </g>
          <g stroke={accent} strokeWidth="2.5" fill="none" opacity="0.6">
            <path d="M486 224 q10 -14 0 -28" />
            <path d="M496 224 q18 -20 0 -40" />
          </g>
        </g>
      );
    case 'legal-information':
      return (
        <g transform="translate(200 190)">
          <g fill={light} opacity="0.95">
            <path d="M0 20 q40 -14 80 0 v86 q-40 -14 -80 0 Z" opacity="0.9" />
            <path d="M84 20 q40 -14 80 0 v86 q-40 -14 -80 0 Z" opacity="0.75" />
          </g>
          <g stroke={accent} strokeWidth="2.5" opacity="0.7">
            <path d="M14 42 h52 M14 56 h52 M14 70 h38 M98 42 h52 M98 56 h52 M98 70 h38" />
          </g>
          <rect x="150" y="24" width="42" height="74" rx="8" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.7" />
          <rect x="160" y="34" width="22" height="30" rx="3" fill={accent} opacity="0.3" />
        </g>
      );
    case 'referral-network':
      return (
        <g>
          <g stroke={light} strokeWidth="1.6" opacity="0.6" fill="none">
            <path d="M120 300 L210 220 L320 270 L410 190 L520 250" />
            <path d="M210 220 L320 170 L410 190" />
            <path d="M120 300 L210 340 L320 270" />
            <path d="M320 170 L320 270" />
          </g>
          {[
            [120, 300],
            [210, 220],
            [320, 170],
            [320, 270],
            [410, 190],
            [520, 250],
            [210, 340],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={i % 3 === 0 ? 16 : 11} fill={i % 3 === 0 ? accent : light} opacity="0.9" />
              <circle cx={cx} cy={cy} r={i % 3 === 0 ? 16 : 11} fill="none" stroke={light} strokeWidth="2" opacity="0.4" />
            </g>
          ))}
        </g>
      );
    case 'mobile-access':
      return (
        <g transform="translate(238 130)">
          <rect x="0" y="0" width="132" height="230" rx="22" fill={light} opacity="0.12" stroke={light} strokeWidth="3" />
          <rect x="10" y="26" width="112" height="178" rx="12" fill={light} opacity="0.08" />
          <rect x="52" y="10" width="28" height="6" rx="3" fill={light} opacity="0.5" />
          <g fill={accent} opacity="0.9">
            <rect x="22" y="44" width="78" height="30" rx="8" />
            <rect x="36" y="88" width="88" height="30" rx="8" opacity="0.7" />
            <rect x="22" y="132" width="60" height="30" rx="8" opacity="0.5" />
          </g>
          <g stroke={accent} strokeWidth="3" fill="none" opacity="0.7">
            <path d="M150 70 q22 -18 0 -36" />
            <path d="M162 78 q34 -28 0 -56" />
          </g>
        </g>
      );
    case 'digital-records':
      return (
        <g transform="translate(196 160)">
          <g fill={light}>
            <rect x="0" y="30" width="118" height="132" rx="10" opacity="0.35" transform="rotate(-8 59 96)" />
            <rect x="24" y="14" width="118" height="132" rx="10" opacity="0.6" transform="rotate(-3 83 80)" />
            <rect x="48" y="0" width="118" height="132" rx="10" opacity="0.9" />
          </g>
          <g stroke={accent} strokeWidth="2.5" opacity="0.7">
            <path d="M66 28 h82 M66 46 h82 M66 64 h60 M66 82 h74" />
          </g>
          <g transform="translate(160 78)">
            <path d="M34 0 L68 14 V46 C68 70 52 86 34 94 C16 86 0 70 0 46 V14 Z" fill={accent} opacity="0.9" />
            <path d="M20 46 l10 12 20 -24" stroke="#065f46" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      );
    case 'connectivity':
      return (
        <g>
          <g transform="translate(430 92)">
            <rect x="-18" y="-8" width="36" height="24" rx="4" fill={light} opacity="0.9" transform="rotate(-18)" />
            <rect x="-30" y="10" width="24" height="14" rx="2" fill={light} opacity="0.7" transform="rotate(-18)" />
            <rect x="8" y="10" width="24" height="14" rx="2" fill={light} opacity="0.7" transform="rotate(-18)" />
          </g>
          <g stroke={accent} strokeWidth="2.5" fill="none" opacity="0.6">
            <path d="M430 130 L300 250" strokeDasharray="3 8" />
            <path d="M430 130 L200 260" strokeDasharray="3 8" />
            <path d="M430 130 L380 300" strokeDasharray="3 8" />
          </g>
          <Village x={196} y={300} scale={1.2} color={accent} />
          <g transform="translate(390 286)">
            <path d="M0 30 L22 0 L44 30 Z" fill={light} opacity="0.7" />
            <rect x="8" y="30" width="28" height="18" rx="2" fill={light} opacity="0.5" />
          </g>
        </g>
      );
    case 'responsible-ai':
      return (
        <g transform="translate(320 240)">
          <g stroke={light} strokeWidth="2" opacity="0.55" fill="none">
            <path d="M-120 -60 H-60 V-20 H-20 M120 -60 H60 V-20 H20" />
            <path d="M-120 60 H-60 V20 H-20 M120 60 H60 V20 H20" />
            <path d="M0 -110 V-50 M0 110 V50" />
          </g>
          {[-120, -60, -20, 20, 60, 120].map((x, i) => (
            <circle key={i} cx={x} cy={i % 2 === 0 ? -60 : 60} r="6" fill={accent} opacity="0.8" />
          ))}
          <rect x="-64" y="-52" width="128" height="104" rx="18" fill={light} opacity="0.12" stroke={light} strokeWidth="2.5" />
          <g fill={accent} opacity="0.9">
            <circle cx="-24" cy="-16" r="8" />
            <circle cx="0" cy="-30" r="8" />
            <circle cx="24" cy="-16" r="8" />
            <circle cx="0" cy="4" r="8" />
            <circle cx="-24" cy="24" r="8" />
            <circle cx="24" cy="24" r="8" />
          </g>
          <g stroke={accent} strokeWidth="2" opacity="0.6">
            <path d="M-24 -16 L0 -30 L24 -16 L0 4 Z M-24 24 L0 4 L24 24" />
          </g>
        </g>
      );
    case 'digital-protection':
      return (
        <g transform="translate(320 250)">
          <path d="M0 -110 L92 -70 V10 C92 74 52 116 0 138 C-52 116 -92 74 -92 10 V-70 Z" fill={light} opacity="0.12" stroke={light} strokeWidth="3" />
          <g transform="translate(-34 -20)" fill={accent} opacity="0.95">
            <path d="M0 18 L17 0 L34 18 Z" />
            <rect x="6" y="18" width="22" height="20" rx="2" />
          </g>
          <g transform="translate(14 -26)">
            <rect x="0" y="16" width="44" height="36" rx="7" fill={accent} opacity="0.95" />
            <path d="M10 16 v-9 a12 12 0 0 1 24 0 v9" fill="none" stroke={accent} strokeWidth="6" />
            <circle cx="22" cy="32" r="5" fill="#065f46" />
            <rect x="20" y="34" width="4" height="9" rx="2" fill="#065f46" />
          </g>
          <g stroke={accent} strokeWidth="2" opacity="0.45" fill="none">
            <path d="M-120 0 q18 -14 0 -28 M120 0 q-18 -14 0 -28" />
          </g>
        </g>
      );
    case 'collaboration':
      return (
        <g transform="translate(320 240)">
          <circle cx="-42" cy="0" r="66" fill={light} opacity="0.18" stroke={light} strokeWidth="2.5" />
          <circle cx="42" cy="0" r="66" fill={accent} opacity="0.18" stroke={accent} strokeWidth="2.5" />
          <g stroke={light} strokeWidth="2.5" fill="none" opacity="0.7">
            <path d="M-42 -66 V66 M-108 0 H24" />
            <path d="M42 -66 V66 M-24 0 H108" />
          </g>
          <g fill={accent}>
            <circle cx="-42" cy="-66" r="8" />
            <circle cx="-42" cy="66" r="8" />
            <circle cx="42" cy="-66" r="8" />
            <circle cx="42" cy="66" r="8" />
          </g>
          <g transform="translate(-26 92)">
            <rect x="0" y="0" width="24" height="30" rx="3" fill={light} opacity="0.8" />
            <rect x="34" y="-12" width="30" height="42" rx="3" fill={accent} opacity="0.8" />
          </g>
        </g>
      );
    case 'inclusive-system':
    default:
      return (
        <g>
          <g stroke={light} strokeWidth="1.6" opacity="0.55" fill="none">
            <path d="M80 300 C160 240 240 320 320 250 C400 180 480 260 560 210" />
            <path d="M80 300 C180 330 260 270 320 250 C400 220 470 300 560 260" />
          </g>
          {[
            [80, 300],
            [180, 262],
            [320, 250],
            [420, 232],
            [560, 210],
            [470, 288],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={i === 2 ? 12 : 8} fill={i === 2 ? accent : light} opacity="0.9" />
          ))}
          <Village x={120} y={318} scale={1} color={accent} />
          <g transform="translate(440 300)" fill={light} opacity="0.75">
            <rect x="0" y="0" width="54" height="40" rx="3" />
            <rect x="6" y="8" width="10" height="10" fill={accent} opacity="0.6" />
            <rect x="22" y="8" width="10" height="10" fill={accent} opacity="0.6" />
            <rect x="38" y="8" width="10" height="10" fill={accent} opacity="0.6" />
          </g>
        </g>
      );
  }
};

const InsightIllustration: React.FC<InsightIllustrationProps> = ({ hero, className, label }) => {
  const palette = palettes[hero];
  const gradientId = `insight-grad-${hero}`;
  const glowId = `insight-glow-${hero}`;
  const light = '#f8fafc';

  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label={label ? `Illustration: ${label}` : 'Illustration for the Insights & Perspectives series'}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{label ?? 'Insights & Perspectives illustration'}</title>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.from} />
          <stop offset="100%" stopColor={palette.to} />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.accent} stopOpacity="0.55" />
          <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="460" rx="28" fill={`url(#${gradientId})`} />
      <circle cx="520" cy="96" r="150" fill={`url(#${glowId})`} />
      <circle cx="120" cy="400" r="140" fill={`url(#${glowId})`} opacity="0.6" />

      <circle cx="512" cy="96" r="38" fill={palette.accent} opacity="0.9" />

      <path d="M0 330 L110 236 L196 306 L280 220 L372 318 L458 248 L560 322 L640 268 V460 H0 Z" fill={palette.ridge} opacity="0.55" />
      <path d="M0 372 L96 318 L188 364 L286 300 L392 372 L492 316 L588 372 L640 340 V460 H0 Z" fill={palette.ridge} opacity="0.8" />

      <g opacity="0.5" stroke={light} strokeWidth="1.5">
        <path d="M0 414 q80 -10 160 0 t160 0 t160 0 t160 0" fill="none" />
        <path d="M0 430 q80 -10 160 0 t160 0 t160 0 t160 0" fill="none" />
      </g>

      {motif(hero, palette.accent, light)}

      <rect x="0" y="0" width="640" height="460" rx="28" fill="none" stroke={light} strokeOpacity="0.14" strokeWidth="2" />
    </svg>
  );
};

export default InsightIllustration;
