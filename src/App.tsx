import { motion } from 'framer-motion';
import {
  MousePointerClick,
  BellRing,
  Calendar,
  Users,
  Sparkles,
  Clock,
} from 'lucide-react';
import { FireworksCanvas } from './components/FireworksCanvas';
import { SnowfallCanvas } from './components/SnowfallCanvas';
import { useCountdown } from './hooks/useCountdown';

// Top-level configuration constants
const TARGET_SITE_URL = 'https://wejag.com';
const IS_LAUNCHED = true;

function getGoogleCalendarUrl(): string {
  const year = new Date().getFullYear();
  // Dec 25, 12:00 AM IST (+05:30) = Dec 24, 18:30:00 UTC
  const startUtc = `${year}1224T183000Z`;
  const endUtc = `${year}1224T193000Z`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'WeJAG Technologies — Christmas Night Launch (12:00 AM IST)',
    dates: `${startUtc}/${endUtc}`,
    details:
      'We Launch Our Company on Xmas Night! A New Chapter Begins with WeJAG Technologies.',
    location: TARGET_SITE_URL,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function App() {
  const countdown = useCountdown(false);
  const canEnterSite = IS_LAUNCHED || countdown.isLive;

  const handleLaunchClick = () => {
    if (!canEnterSite) return;
    window.open(TARGET_SITE_URL, '_self');
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-[#040D1E] flex flex-col justify-between">
      {/* 1. Ambient Full-Bleed Backdrop + 100% Fully Visible Poster Image */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Soft blurred ambient side-fill so widescreen monitors blend seamlessly */}
        <img
          src="/assets/launch-bg.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover scale-110 blur-2xl opacity-40 select-none"
        />
        <div className="absolute inset-0 bg-[#040D1E]/45" />
      </div>

      {/* 2. Silent Animated Canvas Overlays */}
      <FireworksCanvas />
      <SnowfallCanvas />

      {/* 3. Fully Visible Poster Stage (Top/Center) */}
      <div className="relative z-10 flex w-full flex-1 items-center justify-center px-2 pt-2 sm:px-6 sm:pt-4">
        <img
          src="/assets/launch-bg.jpg"
          alt="WeJAG Technologies — Christmas Night Launch Pad"
          className="max-h-[58vh] sm:max-h-[64vh] w-auto max-w-full object-contain rounded-2xl shadow-[0_0_55px_rgba(0,0,0,0.75)] select-none"
        />
      </div>

      {/* 4. Coded Bottom Section (Countdown, Branded Launch Button, Reminder, Professional 3-Col Strip) */}
      <main className="relative z-30 mx-auto flex w-full max-w-5xl flex-col items-center px-4 pb-5 pt-3 sm:pb-6">
        {/* Live Countdown Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-3 flex items-center gap-3 rounded-full border border-[#FFD54F]/45 bg-[#061530]/85 px-5 py-1.5 backdrop-blur-md shadow-[0_0_20px_rgba(255,213,79,0.2)]"
        >
          <Clock className="h-4 w-4 text-[#FFD54F]" />
          {countdown.isLive ? (
            <span className="font-tech text-sm sm:text-base font-bold tracking-widest text-[#00E5FF] uppercase">
              WE ARE LIVE!
            </span>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-[10px] sm:text-xs font-bold tracking-widest text-slate-300 uppercase">
                Launch Countdown
              </span>
              <div className="font-tech flex items-center gap-1.5 text-base sm:text-lg font-bold tracking-wider text-[#FFD54F]">
                <span className="rounded bg-white/10 px-1.5 py-0.5">{countdown.hours}h</span>
                <span className="text-white/50">:</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5">{countdown.minutes}m</span>
                <span className="text-white/50">:</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5">{countdown.seconds}s</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* A. Primary Launch Button with WeJAG Logo & Name Banner */}
        <motion.button
          type="button"
          onClick={handleLaunchClick}
          disabled={!canEnterSite}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className={`group relative flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 sm:gap-4 overflow-hidden rounded-full border-2 border-[#FFD54F] px-4 py-2.5 sm:px-7 sm:py-3 shadow-[0_0_25px_rgba(255,160,0,0.65)] transition-transform duration-200 ${
            canEnterSite
              ? 'hover:scale-[1.03] active:scale-[0.99] cursor-pointer'
              : 'opacity-90 cursor-not-allowed'
          }`}
          style={{
            background: 'linear-gradient(180deg, #D32F2F 0%, #B71C1C 100%)',
          }}
        >
          {/* Shimmering Light Sweep */}
          {canEnterSite && (
            <span
              aria-hidden="true"
              className="animate-shine-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
          )}

          {/* Left: Company Logo & Name Banner */}
          <div className="flex items-center rounded-full bg-white px-3 py-1 shadow-sm">
            <img
              src="/assets/wejag-brand-banner.jpg"
              alt="WeJAG Technologies"
              className="h-7 sm:h-9 w-auto object-contain"
            />
          </div>

          <span className="hidden sm:inline-block h-8 w-[1.5px] bg-white/35" aria-hidden="true" />

          {/* Center: Stacked Bold Text */}
          <div className="flex flex-col items-center leading-none">
            <span className="text-[10px] sm:text-xs font-extrabold italic tracking-wider text-white uppercase">
              JOIN THE LAUNCH
            </span>
            <span className="mt-0.5 text-xl sm:text-2xl font-black italic tracking-wide text-[#FFD54F] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
              NOW!
            </span>
          </div>

          {/* Right: Subtle Animated Click Indicator */}
          {canEnterSite && (
            <motion.div
              animate={{ x: [0, -3, 0], y: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <MousePointerClick className="h-5 w-5 sm:h-6 sm:w-6 text-white drop-shadow" />
            </motion.div>
          )}
        </motion.button>

        {/* B. Yellow Reminder Strip */}
        <motion.a
          href={getGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mt-2.5 inline-flex items-center gap-2 rounded-md bg-[#FFD54F] px-5 py-1.5 shadow-[0_4px_16px_rgba(255,213,79,0.4)] transition hover:scale-[1.03] hover:bg-[#FFE082]"
        >
          <motion.span
            animate={{ rotate: [-10, 10, -8, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 2.5 }}
            className="flex items-center justify-center"
          >
            <BellRing className="h-4 w-4 text-[#D32F2F] fill-[#D32F2F]" />
          </motion.span>
          <span className="text-xs sm:text-sm font-black italic tracking-wider text-[#040D1E] uppercase">
            SET YOUR REMINDER NOW
          </span>
        </motion.a>

        {/* C. Professional 3-Column Feature Strip */}
        <motion.footer
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3.5 grid w-full max-w-4xl grid-cols-1 sm:grid-cols-3 items-stretch gap-3 sm:gap-0 rounded-2xl border border-white/15 bg-[#051229]/85 px-4 py-3.5 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
        >
          {/* Column 1 */}
          <div className="flex items-center justify-start sm:justify-center gap-3.5 sm:border-r sm:border-white/15 px-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD54F]/12 border border-[#FFD54F]/30">
              <Calendar className="h-5 w-5 text-[#FFD54F]" />
            </div>
            <div className="text-left leading-snug">
              <p className="text-xs sm:text-sm font-bold tracking-wide text-white">
                Mark Your Calendar
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-slate-300">
                December 25 • 12:00 AM IST
              </p>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex items-center justify-start sm:justify-center gap-3.5 sm:border-r sm:border-white/15 px-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD54F]/12 border border-[#FFD54F]/30">
              <Users className="h-5 w-5 text-[#FFD54F]" />
            </div>
            <div className="text-left leading-snug">
              <p className="text-xs sm:text-sm font-bold tracking-wide text-white">
                Be Part of the Journey
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-slate-300">
                Join Our Founding Launch
              </p>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex items-center justify-start sm:justify-center gap-3.5 px-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD54F]/12 border border-[#FFD54F]/30">
              <Sparkles className="h-5 w-5 text-[#FFD54F]" />
            </div>
            <div className="text-left leading-snug">
              <p className="text-xs sm:text-sm font-bold tracking-wide text-white">
                Experience the New Chapter
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-slate-300">
                Innovating What&apos;s Next
              </p>
            </div>
          </div>
        </motion.footer>
      </main>
    </div>
  );
}

export default App;
