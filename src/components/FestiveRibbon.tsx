import React from 'react';

export const FestiveRibbon: React.FC = () => {
  return (
    <div className="relative mx-auto flex w-full max-w-[440px] sm:max-w-[500px] items-center justify-center select-none">
      {/* Holly Leaf & Red Berries Emblem centered at top */}
      <div className="absolute -top-6 z-20 flex items-center justify-center">
        <svg viewBox="0 0 90 50" className="h-11 w-20 drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]">
          {/* Left Holly Leaf */}
          <path
            d="M44 26 C32 10 18 12 8 22 C16 26 20 34 32 34 Z"
            fill="#1B5E20"
            stroke="#4CAF50"
            strokeWidth="1.2"
          />
          {/* Right Holly Leaf */}
          <path
            d="M46 26 C58 10 72 12 82 22 C74 26 70 34 58 34 Z"
            fill="#1B5E20"
            stroke="#4CAF50"
            strokeWidth="1.2"
          />
          {/* Red Berries */}
          <circle cx="45" cy="24" r="5.5" fill="#D50000" stroke="#FF8A80" strokeWidth="1" />
          <circle cx="38" cy="30" r="4.8" fill="#C61A1A" stroke="#FF8A80" strokeWidth="0.8" />
          <circle cx="52" cy="30" r="4.8" fill="#C61A1A" stroke="#FF8A80" strokeWidth="0.8" />
          <circle cx="43.5" cy="22.5" r="1.5" fill="#FFFFFF" opacity="0.7" />
        </svg>
      </div>

      {/* 3D Curved Crimson Ribbon with Gold Trim & Snow Caps */}
      <div className="relative w-full">
        <svg
          viewBox="0 0 520 112"
          className="w-full h-auto drop-shadow-[0_12px_25px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ribbonCrimson" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8E0B0B" />
              <stop offset="18%" stopColor="#C61A1A" />
              <stop offset="50%" stopColor="#E52222" />
              <stop offset="82%" stopColor="#C61A1A" />
              <stop offset="100%" stopColor="#8E0B0B" />
            </linearGradient>
            <linearGradient id="ribbonGold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFA000" />
              <stop offset="50%" stopColor="#FFE082" />
              <stop offset="100%" stopColor="#FFA000" />
            </linearGradient>
          </defs>

          {/* Left Ribbon Tail */}
          <path
            d="M14 34 L72 34 L72 86 L14 86 L34 60 Z"
            fill="#7B0808"
            stroke="url(#ribbonGold)"
            strokeWidth="2.5"
          />
          {/* Right Ribbon Tail */}
          <path
            d="M506 34 L448 34 L448 86 L506 86 L486 60 Z"
            fill="#7B0808"
            stroke="url(#ribbonGold)"
            strokeWidth="2.5"
          />

          {/* Main Curved Ribbon Body */}
          <path
            d="M64 24 Q260 4 456 24 L456 88 Q260 72 64 88 Z"
            fill="url(#ribbonCrimson)"
            stroke="url(#ribbonGold)"
            strokeWidth="3"
          />

          {/* Soft White Snow Caps on Top Left & Right */}
          <path
            d="M62 24 Q118 4 176 16 Q165 30 138 28 Q106 34 62 28 Z"
            fill="#F8FAFC"
            opacity="0.95"
          />
          <path
            d="M458 24 Q402 4 344 16 Q355 30 382 28 Q414 34 458 28 Z"
            fill="#F8FAFC"
            opacity="0.95"
          />
        </svg>

        {/* Crisp Script Text inside Ribbon */}
        <div className="absolute inset-0 flex items-center justify-center pt-1">
          <span className="font-script text-4xl sm:text-5xl md:text-[3.3rem] tracking-wide drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)]">
            <span className="text-white">Xmas</span>{' '}
            <span className="text-[#FFD54F]">Night</span>
          </span>
        </div>
      </div>
    </div>
  );
};
