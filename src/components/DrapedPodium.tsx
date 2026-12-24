import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ExternalLink } from 'lucide-react';
import { WeJagLogo } from './WeJagLogo';

interface DrapedPodiumProps {
  isLive: boolean;
  onEnterWebsite: () => void;
}

export const DrapedPodium: React.FC<DrapedPodiumProps> = ({ isLive, onEnterWebsite }) => {
  return (
    <div className="relative mx-auto flex w-full max-w-[460px] flex-col items-center justify-end pt-3 pb-1 select-none">
      {/* Soft Light Beam Rising from Behind the Podium */}
      <div
        className="pointer-events-none absolute -top-10 left-1/2 h-44 w-72 -translate-x-1/2 blur-2xl opacity-65"
        style={{
          background: isLive
            ? 'radial-gradient(ellipse at 50% 80%, rgba(255,213,79,0.65), rgba(0,229,255,0.45) 45%, transparent 75%)'
            : 'radial-gradient(ellipse at 50% 80%, rgba(0,229,255,0.5), rgba(255,213,79,0.22) 50%, transparent 75%)',
        }}
      />

      {/* Draped Cloth OR Live Reveal */}
      <div className="relative z-10 flex h-36 sm:h-44 w-full items-end justify-center">
        <AnimatePresence mode="wait">
          {!isLive ? (
            <motion.div
              key="draped-cloth"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -60, scale: 0.92 }}
              transition={{ duration: 0.75, ease: 'easeInOut' }}
              className="animate-cloth-breathe relative flex items-end justify-center"
            >
              <svg
                viewBox="0 0 360 170"
                className="h-36 sm:h-44 w-auto drop-shadow-[0_14px_22px_rgba(0,0,0,0.75)]"
                aria-label="Draped Launch Centerpiece"
              >
                <defs>
                  <linearGradient id="velvetNavy" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#12305A" />
                    <stop offset="45%" stopColor="#081C3A" />
                    <stop offset="100%" stopColor="#040D1F" />
                  </linearGradient>
                  <linearGradient id="clothFold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E4B85" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#030A18" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="cyanAccent" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#0091EA" />
                  </linearGradient>
                </defs>

                {/* Main Draped Velvet Cloth Silhouette */}
                <path
                  d="M110 14 Q180 6 250 14 C272 48 310 112 344 152 C308 162 246 164 180 162 C114 164 52 162 16 152 C50 112 88 48 110 14 Z"
                  fill="url(#velvetNavy)"
                  stroke="rgba(103, 243, 255, 0.25)"
                  strokeWidth="1.2"
                />

                {/* Vertical Velvet Drape Folds */}
                <path
                  d="M114 22 C100 72 78 122 48 154 C74 156 96 150 114 118 Z"
                  fill="url(#clothFold)"
                  opacity="0.7"
                />
                <path
                  d="M246 22 C260 72 282 122 312 154 C286 156 264 150 246 118 Z"
                  fill="url(#clothFold)"
                  opacity="0.7"
                />

                {/* Flowing Cyan & White Accent Stripes */}
                <path
                  d="M32 153 C88 126 142 114 186 122 C150 132 108 144 68 156 Z"
                  fill="url(#cyanAccent)"
                  opacity="0.92"
                />
                <path
                  d="M138 148 C196 120 264 120 330 153 C286 161 214 162 138 148 Z"
                  fill="#F1F5F9"
                  opacity="0.92"
                />
              </svg>

              {/* WeJAG Logo Centered on the Draped Cloth */}
              <div className="pointer-events-none absolute top-[22%] left-1/2 -translate-x-1/2">
                <WeJagLogo className="h-12 sm:h-14 w-32 sm:w-36" glow />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="live-reveal"
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, type: 'spring', bounce: 0.35 }}
              className="flex flex-col items-center justify-center gap-3 pb-4 text-center"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/50 bg-[#04142E]/85 px-4 py-1 text-xs font-bold tracking-widest text-[#00E5FF] uppercase shadow-[0_0_24px_rgba(0,229,255,0.4)]">
                <Sparkles className="h-3.5 w-3.5 text-[#FFD54F]" />
                Unveiled &amp; Official
              </div>
              <WeJagLogo className="h-16 sm:h-20 w-44 sm:w-52" glow />
              <button
                type="button"
                onClick={onEnterWebsite}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#0091EA] px-6 py-2.5 text-sm font-extrabold tracking-wide text-[#020B1F] shadow-[0_0_28px_rgba(0,229,255,0.75)] transition hover:scale-105 cursor-pointer"
              >
                <span>WeJAG IS LIVE! — Enter Website</span>
                <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sleek Dark Metallic Circular Podium with Cyan Rim Lighting */}
      <div className="relative -mt-3 h-8 sm:h-10 w-[86%] max-w-[390px]">
        {/* Top Rim */}
        <div
          className="h-5 w-full rounded-[100%]"
          style={{
            background: 'linear-gradient(180deg, #1E3A5F 0%, #091830 100%)',
            borderTop: '2px solid rgba(0, 229, 255, 0.85)',
            boxShadow:
              '0 -4px 18px rgba(0, 229, 255, 0.55), inset 0 2px 6px rgba(255,255,255,0.2)',
          }}
        />
        {/* Metallic Base */}
        <div
          className="mx-auto -mt-2.5 h-5 w-[97%] rounded-b-[100%]"
          style={{
            background: 'linear-gradient(180deg, #0E2342 0%, #040D1E 100%)',
            borderBottom: '1.5px solid rgba(0, 229, 255, 0.4)',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.85)',
          }}
        />
      </div>
    </div>
  );
};
