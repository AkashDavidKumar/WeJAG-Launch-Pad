import React from 'react';

export const FestiveFraming: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none">
      {/* TOP-LEFT: Hanging Gold Star, Snowflake Ornament, & Warm Bokeh Fairy Lights */}
      <div className="absolute left-0 top-0 h-64 w-56 sm:h-80 sm:w-72">
        {/* Warm bokeh lights */}
        <div
          className="absolute left-6 top-6 h-10 w-10 rounded-full blur-md opacity-60"
          style={{ background: 'radial-gradient(circle, #FFE082, transparent 70%)' }}
        />
        <div
          className="absolute left-24 top-12 h-8 w-8 rounded-full blur-md opacity-45"
          style={{ background: 'radial-gradient(circle, #FFB300, transparent 70%)' }}
        />
        <div
          className="absolute left-12 top-32 h-12 w-12 rounded-full blur-lg opacity-40"
          style={{ background: 'radial-gradient(circle, #FFD54F, transparent 70%)' }}
        />

        {/* Hanging Snowflake */}
        <svg
          viewBox="0 0 80 180"
          className="absolute left-8 sm:left-14 top-0 h-36 sm:h-44 w-16 sm:w-20"
          style={{ filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.75))' }}
        >
          <line x1="40" y1="0" x2="40" y2="75" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
          <g transform="translate(40, 105)" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round">
            <line x1="0" y1="-26" x2="0" y2="26" />
            <line x1="-22.5" y1="-13" x2="22.5" y2="13" />
            <line x1="-22.5" y1="13" x2="22.5" y2="-13" />
            {/* Branches */}
            <path d="M-6 -18 L0 -12 L6 -18 M-6 18 L0 12 L6 18" fill="none" strokeWidth="1.8" />
            <path d="M-19 -6 L-12 -7 L-14 -14 M19 6 L12 7 L14 14" fill="none" strokeWidth="1.8" />
            <path d="M-19 6 L-12 7 L-14 14 M19 -6 L12 -7 L14 -14" fill="none" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="3.5" fill="#E0F7FA" stroke="none" />
          </g>
        </svg>

        {/* Hanging Glowing Gold Star */}
        <svg
          viewBox="0 0 80 230"
          className="absolute left-1 sm:left-4 top-0 h-48 sm:h-60 w-16 sm:w-20"
          style={{ filter: 'drop-shadow(0 0 14px rgba(255, 213, 79, 0.9))' }}
        >
          <line x1="40" y1="0" x2="40" y2="138" stroke="rgba(255,213,79,0.65)" strokeWidth="1.2" />
          <polygon
            points="40,136 46,154 65,154 50,165 55,183 40,172 25,183 30,165 15,154 34,154"
            fill="#FFF8E1"
            stroke="#FFB300"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* TOP-RIGHT: Pine Branches, Fairy Lights, Pinecone, Gold Star, & Red Bauble */}
      <div className="absolute right-0 top-0 h-64 w-64 sm:h-80 sm:w-80">
        <svg viewBox="0 0 320 260" className="h-full w-full overflow-visible">
          <defs>
            <radialGradient id="redBauble" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FF8A80" />
              <stop offset="35%" stopColor="#D50000" />
              <stop offset="100%" stopColor="#6E0000" />
            </radialGradient>
            <linearGradient id="pineGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B5E20" />
              <stop offset="100%" stopColor="#092E14" />
            </linearGradient>
          </defs>

          {/* Pine branch clusters */}
          <g fill="url(#pineGrad)">
            <path d="M90 0 C130 28 195 36 320 22 L320 0 Z" />
            <path d="M140 10 C180 48 245 62 320 48 L320 12 Z" opacity="0.92" />
            <path d="M210 25 C240 65 275 86 320 82 L320 30 Z" opacity="0.85" />
          </g>

          {/* Pine needles detail strokes */}
          <g stroke="#2E7D32" strokeWidth="1.6" strokeLinecap="round" opacity="0.75">
            <line x1="120" y1="8" x2="105" y2="26" />
            <line x1="145" y1="14" x2="132" y2="34" />
            <line x1="175" y1="22" x2="164" y2="44" />
            <line x1="205" y1="28" x2="195" y2="52" />
            <line x1="235" y1="36" x2="225" y2="62" />
            <line x1="265" y1="45" x2="255" y2="74" />
            <line x1="295" y1="54" x2="285" y2="85" />
          </g>

          {/* Hanging Pinecone */}
          <line x1="258" y1="38" x2="258" y2="70" stroke="#FFD54F" strokeWidth="1.2" opacity="0.7" />
          <g transform="translate(258, 86)">
            <ellipse cx="0" cy="0" rx="12" ry="17" fill="#6D4C41" />
            <path d="M-10 -6 Q0 -1 10 -6 M-11 2 Q0 7 11 2 M-8 9 Q0 14 8 9" stroke="#3E2723" strokeWidth="2.2" fill="none" />
          </g>

          {/* Hanging Gold Star */}
          <line x1="226" y1="30" x2="226" y2="92" stroke="#FFD54F" strokeWidth="1.2" opacity="0.75" />
          <polygon
            points="226,90 231,103 245,103 234,111 238,125 226,117 214,125 218,111 207,103 221,103"
            fill="#FFF8E1"
            stroke="#FFB300"
            strokeWidth="2"
            style={{ filter: 'drop-shadow(0 0 10px rgba(255, 213, 79, 0.9))' }}
          />

          {/* Glossy Red Christmas Bauble */}
          <line x1="286" y1="48" x2="286" y2="122" stroke="#FFD54F" strokeWidth="1.3" opacity="0.8" />
          <rect x="280" y="120" width="12" height="6" rx="2" fill="#FFD54F" />
          <circle
            cx="286"
            cy="146"
            r="22"
            fill="url(#redBauble)"
            style={{ filter: 'drop-shadow(0 4px 12px rgba(213, 0, 0, 0.55))' }}
          />
          <ellipse cx="278" cy="138" rx="5" ry="3" transform="rotate(-30 278 138)" fill="rgba(255,255,255,0.6)" />

          {/* Twinkling Warm Fairy Lights along pine branch */}
          {[
            { x: 132, y: 18, r: 4.5, d: '2.1s' },
            { x: 170, y: 27, r: 5.5, d: '2.8s' },
            { x: 205, y: 36, r: 4.2, d: '1.9s' },
            { x: 245, y: 42, r: 5.2, d: '2.5s' },
            { x: 282, y: 58, r: 4.8, d: '3.1s' },
          ].map((b, i) => (
            <g key={i}>
              <circle
                cx={b.x}
                cy={b.y}
                r={b.r * 2.5}
                fill="rgba(255, 213, 79, 0.35)"
                style={{ animation: `twinkle ${b.d} ease-in-out infinite` }}
              />
              <circle cx={b.x} cy={b.y} r={b.r} fill="#FFFDE7" />
            </g>
          ))}
        </svg>
      </div>

      {/* BOTTOM-LEFT: Snow-dusted Christmas Tree & Gift Boxes */}
      <div className="hidden sm:block absolute bottom-6 left-0 h-64 w-52 md:h-76 md:w-64">
        <svg viewBox="0 0 220 260" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="treeGreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2E7D32" />
              <stop offset="100%" stopColor="#0A2E16" />
            </linearGradient>
          </defs>

          {/* Tree layers */}
          <polygon points="62,22 28,84 96,84" fill="url(#treeGreen)" />
          <polygon points="62,56 18,128 106,128" fill="url(#treeGreen)" />
          <polygon points="62,92 8,176 116,176" fill="url(#treeGreen)" />
          <polygon points="62,130 0,224 126,224" fill="url(#treeGreen)" />

          {/* Snow caps on branches */}
          <path d="M62 22 L45 52 Q62 58 79 52 Z" fill="#E2F1FF" opacity="0.9" />
          <path d="M35 84 Q62 94 90 84 L82 72 Q62 80 42 72 Z" fill="#E2F1FF" opacity="0.85" />
          <path d="M22 128 Q62 140 102 128 L92 115 Q62 124 32 115 Z" fill="#E2F1FF" opacity="0.85" />
          <path d="M12 176 Q62 190 112 176 L102 162 Q62 172 22 162 Z" fill="#E2F1FF" opacity="0.82" />

          {/* Tree Star */}
          <polygon
            points="62,6 65,15 74,15 67,20 70,29 62,24 54,29 57,20 50,15 59,15"
            fill="#FFD54F"
            style={{ filter: 'drop-shadow(0 0 8px rgba(255,213,79,0.95))' }}
          />

          {/* Red ornaments & warm twinkling lights */}
          <circle cx="52" cy="70" r="4" fill="#D50000" />
          <circle cx="76" cy="110" r="4.5" fill="#D50000" />
          <circle cx="42" cy="150" r="4.5" fill="#D50000" />
          <circle cx="88" cy="195" r="5" fill="#D50000" />

          {[
            { x: 64, y: 62 },
            { x: 46, y: 102 },
            { x: 78, y: 144 },
            { x: 54, y: 186 },
            { x: 32, y: 204 },
          ].map((l, idx) => (
            <circle
              key={idx}
              cx={l.x}
              cy={l.y}
              r="3.2"
              fill="#FFF8E1"
              style={{
                filter: 'drop-shadow(0 0 6px #FFB300)',
                animation: `twinkle ${2 + idx * 0.4}s ease-in-out infinite`,
              }}
            />
          ))}

          {/* Gift Box 1 (Larger White Box with Red Ribbon) */}
          <g transform="translate(12, 198)">
            <rect x="0" y="10" width="44" height="36" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="-2" y="4" width="48" height="9" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="18" y="4" width="8" height="42" fill="#D50000" />
            <path d="M22 4 C14 -6 6 2 18 4 C30 2 30 -6 22 4 Z" fill="#C61A1A" />
          </g>

          {/* Gift Box 2 */}
          <g transform="translate(62, 212)">
            <rect x="0" y="8" width="34" height="28" rx="3" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="-2" y="3" width="38" height="7" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="14" y="3" width="6" height="33" fill="#C61A1A" />
            <path d="M17 3 C10 -5 4 1 14 3 C24 1 24 -5 17 3 Z" fill="#D50000" />
          </g>
        </svg>
      </div>

      {/* BOTTOM FOREGROUND: Soft Rolling Snowbanks */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-24 sm:h-32 w-full"
      >
        <defs>
          <linearGradient id="snowBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CBE4FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#09244A" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="snowFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F0F7FF" stopOpacity="0.95" />
            <stop offset="32%" stopColor="#4676A8" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#041229" stopOpacity="0.99" />
          </linearGradient>
        </defs>
        <path
          d="M0,70 C240,18 420,95 720,68 C1020,40 1240,12 1440,56 L1440,160 L0,160 Z"
          fill="url(#snowBack)"
        />
        <path
          d="M0,48 C180,10 350,92 680,104 C980,114 1220,38 1440,28 L1440,160 L0,160 Z"
          fill="url(#snowFront)"
        />
      </svg>
    </div>
  );
};
