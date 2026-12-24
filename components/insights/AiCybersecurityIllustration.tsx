import React from 'react';

interface AiCybersecurityIllustrationProps {
  className?: string;
  label?: string;
}

const AiCybersecurityIllustration: React.FC<AiCybersecurityIllustrationProps> = ({ className, label }) => (
  <svg
    viewBox="0 0 640 460"
    role="img"
    aria-label={label ? `Illustration: ${label}` : 'Cybersecurity guardrails illustration'}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>{label ?? 'AI and cybersecurity guardrails'}</title>
    <defs>
      <linearGradient id="ai-cyber-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#020617" />
        <stop offset="55%" stopColor="#0b1220" />
        <stop offset="100%" stopColor="#082f49" />
      </linearGradient>
      <linearGradient id="ai-cyber-shield" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#10b981" stopOpacity="0.12" />
      </linearGradient>
      <linearGradient id="ai-cyber-stroke" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#67e8f9" />
        <stop offset="100%" stopColor="#34d399" />
      </linearGradient>
      <linearGradient id="ai-cyber-trace" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.15" />
        <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#34d399" stopOpacity="0.15" />
      </linearGradient>
      <radialGradient id="ai-cyber-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
      </radialGradient>
      <pattern id="ai-cyber-grid" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M32 0H0V32" fill="none" stroke="#38bdf8" strokeOpacity="0.09" strokeWidth="1" />
      </pattern>
      <filter id="ai-cyber-soft-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <rect width="640" height="460" rx="28" fill="url(#ai-cyber-bg)" />
    <rect width="640" height="460" rx="28" fill="url(#ai-cyber-grid)" />
    <circle cx="480" cy="96" r="180" fill="url(#ai-cyber-glow)" />
    <circle cx="142" cy="374" r="150" fill="#10b981" opacity="0.08" />
    <circle cx="320" cy="238" r="188" fill="none" stroke="#22d3ee" strokeOpacity="0.16" strokeDasharray="2 12" />
    <circle cx="320" cy="238" r="222" fill="none" stroke="#34d399" strokeOpacity="0.1" strokeDasharray="2 18" />

    <g stroke="url(#ai-cyber-trace)" strokeWidth="2" fill="none">
      <path d="M218 238 H142 V154 H72" />
      <path d="M422 238 H498 V154 H568" />
      <path d="M320 392 V430" />
      <path d="M320 84 V36" />
      <path d="M238 178 L178 118 H110" />
      <path d="M402 178 L462 118 H530" />
      <path d="M238 300 L178 360 H110" />
      <path d="M402 300 L462 360 H530" />
    </g>

    <g fill="#22d3ee">
      <circle cx="72" cy="154" r="6" />
      <circle cx="568" cy="154" r="6" />
      <circle cx="320" cy="430" r="6" />
      <circle cx="320" cy="36" r="6" />
      <circle cx="110" cy="118" r="5" />
      <circle cx="530" cy="118" r="5" />
      <circle cx="110" cy="360" r="5" />
      <circle cx="530" cy="360" r="5" />
    </g>

    <g fill="#67e8f9" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="10" letterSpacing="2.2" opacity="0.9">
      <text x="28" y="142">GOVERN</text>
      <text x="520" y="142">IDENTITY</text>
      <text x="28" y="382">MONITOR</text>
      <text x="520" y="382">RESPOND</text>
    </g>

    <g transform="translate(320 238)">
      <path
        d="M0 -132 L102 -88 V6 C102 80 58 130 0 154 C-58 130 -102 80 -102 6 V-88 Z"
        fill="url(#ai-cyber-shield)"
        stroke="url(#ai-cyber-stroke)"
        strokeWidth="3"
      />
      <path
        d="M0 -112 L84 -76 V4 C84 66 48 108 0 128 C-48 108 -84 66 -84 4 V-76 Z"
        fill="#020617"
        opacity="0.62"
        stroke="#67e8f9"
        strokeOpacity="0.36"
        strokeWidth="1.5"
      />
      <path
        d="M-34 6 L-8 32 L42 -26"
        stroke="#a7f3d0"
        strokeWidth="10"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#ai-cyber-soft-glow)"
      />
      <g stroke="#22d3ee" strokeOpacity="0.4" strokeWidth="1.5" fill="none">
        <path d="M-64 -54 H-30 V-30 H-8" />
        <path d="M64 -54 H30 V-30 H8" />
        <path d="M-64 62 H-30 V38 H-8" />
        <path d="M64 62 H30 V38 H8" />
      </g>
      <g fill="#67e8f9">
        <circle cx="-64" cy="-54" r="4" />
        <circle cx="64" cy="-54" r="4" />
        <circle cx="-64" cy="62" r="4" />
        <circle cx="64" cy="62" r="4" />
      </g>
    </g>

    <g transform="translate(500 350)">
      <rect x="-24" y="-24" width="48" height="48" rx="12" fill="#0e7490" opacity="0.22" stroke="#22d3ee" strokeOpacity="0.5" />
      <text x="0" y="5" textAnchor="middle" fill="#a5f3fc" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="13" fontWeight="700" letterSpacing="1.5">
        AI
      </text>
    </g>

    <g transform="translate(140 350)">
      <rect x="-24" y="-24" width="48" height="48" rx="12" fill="#065f46" opacity="0.28" stroke="#34d399" strokeOpacity="0.5" />
      <path d="M-8 -4 h16 v12 h-16 Z" fill="none" stroke="#a7f3d0" strokeWidth="2" />
      <path d="M-4 -4 v-6 a4 4 0 0 1 8 0 v6" fill="none" stroke="#a7f3d0" strokeWidth="2" />
      <circle cx="0" cy="2" r="2" fill="#a7f3d0" />
    </g>

    <g opacity="0.55" fill="#67e8f9">
      <circle cx="74" cy="238" r="2.5" />
      <circle cx="96" cy="220" r="2" />
      <circle cx="552" cy="238" r="2.5" />
      <circle cx="536" cy="214" r="2" />
      <circle cx="320" cy="190" r="2" />
      <circle cx="320" cy="286" r="2" />
    </g>
  </svg>
);

export default AiCybersecurityIllustration;
