import React from 'react';

interface WeJagLogoProps {
  className?: string;
  glow?: boolean;
}

export const WeJagLogo: React.FC<WeJagLogoProps> = ({
  className = 'w-44 h-16',
  glow = true,
}) => {
  return (
    <svg
      viewBox="0 0 260 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={
        glow
          ? { filter: 'drop-shadow(0 0 12px rgba(0, 229, 255, 0.55))' }
          : undefined
      }
      aria-label="WeJAG Technologies Logo"
    >
      <defs>
        <linearGradient id="wejagCyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#67F3FF" />
          <stop offset="50%" stopColor="#00E5FF" />
          <stop offset="100%" stopColor="#0091EA" />
        </linearGradient>
        <linearGradient id="wejagSilver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>

      {/* W / V stylized left wing */}
      <path
        d="M28 18 L52 70 L68 38 L84 70 L108 18"
        stroke="url(#wejagCyan)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 18 L68 62 L92 18"
        stroke="url(#wejagSilver)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />

      {/* A / J circuit bridge */}
      <path
        d="M114 70 L138 18 L162 70"
        stroke="url(#wejagCyan)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M124 52 H152"
        stroke="url(#wejagSilver)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* G circuit glyph */}
      <path
        d="M214 26 C206 18 192 17 182 23 C170 30 167 47 173 59 C179 70 194 73 206 67 C214 63 218 54 218 46 H196"
        stroke="url(#wejagSilver)"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Circuit traces & nodes */}
      <path
        d="M138 18 L158 10 H198"
        stroke="#00E5FF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="203" cy="10" r="4" fill="#00E5FF" />
      <circle cx="203" cy="10" r="2" fill="#FFFFFF" />

      <path
        d="M168 34 H188"
        stroke="#00E5FF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="192" cy="34" r="3" fill="#00E5FF" />

      <circle cx="28" cy="18" r="3.5" fill="#67F3FF" />
      <circle cx="108" cy="18" r="3.5" fill="#67F3FF" />
    </svg>
  );
};
