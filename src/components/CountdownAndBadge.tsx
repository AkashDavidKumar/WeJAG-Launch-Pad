import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, AlarmClock } from 'lucide-react';
import type { CountdownState } from '../hooks/useCountdown';

interface CountdownPillProps {
  countdown: CountdownState;
}

export const CountdownPill: React.FC<CountdownPillProps> = ({ countdown }) => {
  const [showLiveTimer, setShowLiveTimer] = useState(true);

  return (
    <div className="flex flex-col items-center gap-2.5">
      {/* Glowing Gold-Bordered Rounded Pill Flanked by Animated Golden Sparkle Dashes */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-4">
        {/* Left Sparkle Dashes */}
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden xs:flex flex-col items-end gap-1.5"
          aria-hidden="true"
        >
          <span className="h-[3px] w-4 rotate-[25deg] rounded-full bg-[#FFD54F] shadow-[0_0_8px_#FFA000]" />
          <span className="h-[3px] w-5 rounded-full bg-[#FFD54F] shadow-[0_0_8px_#FFA000]" />
          <span className="h-[3px] w-4 -rotate-[25deg] rounded-full bg-[#FFD54F] shadow-[0_0_8px_#FFA000]" />
        </motion.div>

        {/* Pill Container */}
        <button
          type="button"
          onClick={() => setShowLiveTimer((prev) => !prev)}
          title="Click to toggle between 12:00 AM and live countdown"
          className="group relative flex items-center gap-3 rounded-full border-2 border-[#FFD54F] bg-[#041229]/75 px-5 py-2 sm:px-7 sm:py-2.5 backdrop-blur-md transition hover:scale-[1.02] cursor-pointer"
          style={{
            boxShadow:
              '0 0 22px rgba(255, 213, 79, 0.45), inset 0 0 14px rgba(255, 160, 0, 0.25)',
          }}
        >
          <Clock className="h-6 w-6 sm:h-7 sm:w-7 text-[#FFD54F] drop-shadow-[0_0_8px_rgba(255,213,79,0.75)]" />

          {countdown.isLive ? (
            <span className="font-tech text-xl sm:text-3xl font-bold tracking-wider text-[#00E5FF] drop-shadow-[0_0_10px_rgba(0,229,255,0.8)]">
              LIVE NOW
            </span>
          ) : showLiveTimer ? (
            <div className="flex items-baseline gap-2.5">
              <span className="font-tech text-2xl sm:text-[2rem] font-bold tracking-wider text-[#FFD54F] drop-shadow-[0_0_10px_rgba(255,160,0,0.6)]">
                {countdown.hours} : {countdown.minutes} : {countdown.seconds}
              </span>
              <span className="hidden sm:inline-block rounded-full bg-[#FFD54F]/15 px-2 py-0.5 text-[10px] font-bold tracking-widest text-[#FFE082] uppercase">
                IST • 12:00 AM
              </span>
            </div>
          ) : (
            <span className="font-tech text-2xl sm:text-[2.1rem] font-bold tracking-wider text-[#FFD54F] drop-shadow-[0_0_10px_rgba(255,160,0,0.6)]">
              12:00 AM
            </span>
          )}
        </button>

        {/* Right Sparkle Dashes */}
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="hidden xs:flex flex-col items-start gap-1.5"
          aria-hidden="true"
        >
          <span className="h-[3px] w-4 -rotate-[25deg] rounded-full bg-[#FFD54F] shadow-[0_0_8px_#FFA000]" />
          <span className="h-[3px] w-5 rounded-full bg-[#FFD54F] shadow-[0_0_8px_#FFA000]" />
          <span className="h-[3px] w-4 rotate-[25deg] rounded-full bg-[#FFD54F] shadow-[0_0_8px_#FFA000]" />
        </motion.div>
      </div>

      {/* Sub-tagline */}
      <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold tracking-[0.26em] text-white/95 uppercase">
        <span className="h-[1.5px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#FFD54F]" />
        <span>A NEW CHAPTER BEGINS!</span>
        <span className="h-[1.5px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#FFD54F]" />
      </div>
    </div>
  );
};

interface UrgencyBadgeProps {
  label: CountdownState['urgencyLabel'];
  isLive: boolean;
}

export const UrgencyBadge: React.FC<UrgencyBadgeProps> = ({ label, isLive }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.35, duration: 0.5 }}
      className="relative flex flex-col items-center select-none"
    >
      {/* Gently Ringing/Tilting Yellow Alarm Clock Icon */}
      <motion.div
        animate={{ rotate: [-8, 8, -6, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
        className="relative z-10 -mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#071E3D]/90 border border-[#FFD54F]/60 shadow-[0_0_16px_rgba(255,213,79,0.65)]"
      >
        <AlarmClock className="h-6 w-6 text-[#FFD54F]" />
      </motion.div>

      {/* Red Circular Badge with Glowing Dashed Border */}
      <div
        className="flex h-28 w-28 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-full p-3 text-center"
        style={{
          background: isLive
            ? 'radial-gradient(circle at 30% 30%, #00B0FF 0%, #006064 100%)'
            : 'radial-gradient(circle at 30% 30%, #E52222 0%, #8E0B0B 100%)',
          border: '3px dashed rgba(255, 224, 130, 0.9)',
          boxShadow: isLive
            ? '0 0 28px rgba(0, 229, 255, 0.65), inset 0 0 14px rgba(0, 0, 0, 0.35)'
            : '0 0 28px rgba(213, 0, 0, 0.65), inset 0 0 14px rgba(0, 0, 0, 0.35)',
        }}
      >
        <span className="font-display text-[11px] sm:text-xs font-black italic leading-tight tracking-wide text-white drop-shadow">
          {label === 'ONLY A FEW HOURS LEFT!' ? (
            <>
              <span className="block text-[#FFD54F]">ONLY A FEW</span>
              <span className="block text-sm sm:text-base">HOURS</span>
              <span className="block text-[#FFD54F]">LEFT!</span>
            </>
          ) : (
            <span className="text-sm font-black text-[#FFD54F]">{label}</span>
          )}
        </span>
      </div>
    </motion.div>
  );
};
