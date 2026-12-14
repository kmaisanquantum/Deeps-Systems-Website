import React from 'react';

const WasManMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 74" className={className} role="img" aria-label="WasMan shield">
    <path d="M32 2 60 12v22c0 18-12 30-28 36C16 64 4 52 4 34V12L32 2Z" fill="#0b3a6f" />
    <path d="M32 8 54 16v18c0 14-9 24-22 29C19 58 10 48 10 34V16L32 8Z" fill="#1e6bb8" />
    <path d="M8 44 Q30 36 56 20" fill="none" stroke="#f5c542" strokeWidth="4" strokeLinecap="round" />
    <text x="32" y="45" textAnchor="middle" fontSize="28" fontWeight="800" fill="#ffffff" fontFamily="Montserrat, sans-serif">W</text>
  </svg>
);

export default WasManMark;
