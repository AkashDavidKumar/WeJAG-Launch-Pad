import React from 'react';

interface BackdropSceneProps {
  skyFlashOpacity?: number;
}

const STARS = [
  { x: 6, y: 8, s: 1.5, d: '2.8s' },
  { x: 14, y: 15, s: 2, d: '3.6s' },
  { x: 22, y: 6, s: 1.2, d: '4.1s' },
  { x: 29, y: 19, s: 1.8, d: '2.5s' },
  { x: 37, y: 10, s: 1.4, d: '3.9s' },
  { x: 45, y: 5, s: 2.1, d: '3.1s' },
  { x: 54, y: 9, s: 1.3, d: '4.4s' },
  { x: 63, y: 14, s: 1.9, d: '2.7s' },
  { x: 71, y: 7, s: 1.5, d: '3.4s' },
  { x: 79, y: 18, s: 2.2, d: '4.0s' },
  { x: 87, y: 11, s: 1.4, d: '2.9s' },
  { x: 94, y: 6, s: 1.8, d: '3.7s' },
  { x: 10, y: 28, s: 1.3, d: '3.3s' },
  { x: 19, y: 34, s: 1.6, d: '4.2s' },
  { x: 82, y: 29, s: 1.7, d: '3.0s' },
  { x: 91, y: 24, s: 1.4, d: '3.8s' },
  { x: 75, y: 36, s: 1.2, d: '4.5s' },
  { x: 26, y: 40, s: 1.2, d: '3.5s' },
];

export const BackdropScene: React.FC<BackdropSceneProps> = ({ skyFlashOpacity = 0 }) => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {/* 1. Deep Midnight Sky to Sunrise Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #020B1F 0%, #051633 24%, #071E3D 44%, #0C356A 60%, #164878 68%, #0A2547 100%)',
        }}
      />

      {/* 2. Starry Midnight Sky */}
      <div className="absolute inset-x-0 top-0 h-[55%]">
        {STARS.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.s}px`,
              height: `${star.s}px`,
              boxShadow: '0 0 6px rgba(255, 255, 255, 0.85)',
              animation: `twinkle ${star.d} ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* 3. Horizon Sunrise Glow (Left-Horizon Golden Amber Sun) */}
      <div
        className="absolute left-[10%] top-[46%] h-[340px] w-[540px] -translate-x-1/4 -translate-y-1/3 rounded-full blur-3xl opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(255,213,79,0.75) 0%, rgba(255,179,0,0.52) 28%, rgba(255,122,0,0.28) 55%, transparent 75%)',
        }}
      />
      {/* Bright Sun Core on Left Horizon */}
      <div
        className="absolute left-[16%] top-[62%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md opacity-90"
        style={{
          background:
            'radial-gradient(circle, #FFFDE7 0%, #FFD54F 35%, #FF8F00 70%, transparent 100%)',
        }}
      />

      {/* 4. Soft Horizon Clouds Illuminated by Sun & Cyan */}
      <div
        className="absolute left-[-5%] top-[52%] h-36 w-[55%] rounded-full blur-2xl opacity-55"
        style={{
          background:
            'radial-gradient(ellipse at 35% 60%, rgba(255, 193, 7, 0.45), rgba(255, 122, 0, 0.22) 45%, transparent 75%)',
        }}
      />
      <div
        className="absolute right-[-5%] top-[50%] h-40 w-[50%] rounded-full blur-2xl opacity-50"
        style={{
          background:
            'radial-gradient(ellipse at 60% 60%, rgba(56, 189, 248, 0.35), rgba(12, 53, 106, 0.4) 50%, transparent 78%)',
        }}
      />

      {/* Subtle Firework Ambient Flash on Sky/Clouds */}
      <div
        className="absolute inset-x-0 top-0 h-[66%] transition-opacity duration-150"
        style={{
          opacity: skyFlashOpacity,
          background:
            'radial-gradient(circle at 50% 25%, rgba(0, 229, 255, 0.22), rgba(255, 213, 79, 0.14) 45%, transparent 75%)',
        }}
      />

      {/* 5. Calm Reflective Ocean Horizon (Lower-Middle Background) */}
      <div
        className="absolute inset-x-0 top-[63%] bottom-0"
        style={{
          background:
            'linear-gradient(180deg, #0D3B66 0%, #0A2E52 18%, #071F3B 45%, #041328 100%)',
        }}
      >
        {/* Golden Sun Reflection Path on Water */}
        <div
          className="absolute left-[16%] top-0 h-44 w-48 -translate-x-1/2 opacity-70 blur-xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,213,79,0.75) 0%, rgba(255,143,0,0.35) 55%, transparent 100%)',
          }}
        />
        {/* Cyan Stage Reflection on Water */}
        <div
          className="absolute left-1/2 top-0 h-44 w-[420px] -translate-x-1/2 opacity-55 blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at 50% 10%, rgba(0, 229, 255, 0.48), transparent 72%)',
          }}
        />
        {/* Crisp Horizon Line */}
        <div
          className="absolute inset-x-0 top-0 h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,179,0,0.4) 0%, rgba(255,213,79,0.85) 18%, rgba(0,229,255,0.65) 50%, rgba(56,189,248,0.4) 85%, rgba(12,53,106,0.3) 100%)',
          }}
        />
        {/* Subtle Horizontal Water Shimmer Lines */}
        <div className="absolute inset-x-0 top-3 h-24 opacity-25 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.22)_0px,rgba(255,255,255,0.22)_1px,transparent_1px,transparent_6px)]" />
      </div>

      {/* 6. Large Pulsing Electric Cyan Neon Halo Ring */}
      <div
        className="animate-pulse-ring absolute left-1/2 top-[48%] h-[410px] w-[410px] sm:h-[520px] sm:w-[520px] md:h-[620px] md:w-[620px] rounded-full"
        style={{
          border: '3.5px solid rgba(0, 229, 255, 0.92)',
          boxShadow:
            '0 0 30px rgba(0, 229, 255, 0.75), inset 0 0 30px rgba(0, 229, 255, 0.42), 0 0 85px rgba(0, 229, 255, 0.3)',
        }}
      />

      {/* 7. Subtle Dark Radial Vignette behind Center Text for 100% Legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 34%, rgba(2, 11, 31, 0.56) 0%, rgba(2, 11, 31, 0.28) 38%, transparent 72%)',
        }}
      />
    </div>
  );
};
