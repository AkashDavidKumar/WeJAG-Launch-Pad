import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Rocket, CheckCircle2, Sparkles } from 'lucide-react';

interface JoinLaunchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (name: string) => void;
}

export const JoinLaunchModal: React.FC<JoinLaunchModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
    onSuccess(name.trim());
  };

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setContact('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020B1F]/75 p-4 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', duration: 0.45 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#00E5FF]/35 bg-[#061836]/90 p-6 sm:p-8 text-white shadow-[0_0_50px_rgba(0,229,255,0.28)]"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D50000] to-[#FF6D00] shadow-[0_0_20px_rgba(255,109,0,0.5)]">
                    <Rocket className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold tracking-tight text-white">
                      Join the WeJAG Launch
                    </h2>
                    <p className="text-xs text-[#00E5FF] font-medium">
                      Dec 25 • 12:00 AM IST • Xmas Night
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Reserve your front-row pass for our Christmas Night unveil and get notified the
                  moment WeJAG Technologies goes live.
                </p>

                <div className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="launch-name"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="launch-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Johnson"
                      className="w-full rounded-xl border border-white/15 bg-[#030E22]/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00E5FF] focus:ring-2 focus:ring-[#00E5FF]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="launch-contact"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Email or WhatsApp Number
                    </label>
                    <input
                      id="launch-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="alex@example.com or +91 98765 43210"
                      className="w-full rounded-xl border border-white/15 bg-[#030E22]/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00E5FF] focus:ring-2 focus:ring-[#00E5FF]/25"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-[#D50000] via-[#EF4444] to-[#FF6D00] py-3 text-sm font-black tracking-wider text-white uppercase shadow-[0_0_25px_rgba(255,109,0,0.55)] transition hover:scale-[1.02] cursor-pointer"
                >
                  Notify Me at 12:00 AM
                </button>
              </form>
            ) : (
              <div className="flex flex-col items-center py-4 text-center space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00E5FF]/15 border border-[#00E5FF]/40 shadow-[0_0_25px_rgba(0,229,255,0.4)]">
                  <CheckCircle2 className="h-9 w-9 text-[#00E5FF]" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">
                  You&apos;re on the Launch List!
                </h3>
                <p className="text-sm text-slate-300 max-w-xs">
                  Thank you, <span className="font-bold text-[#FFD54F]">{name}</span>! We&apos;ll
                  ping you at <span className="font-semibold text-white">{contact}</span> right at
                  12:00 AM IST on Xmas Night.
                </p>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD54F]/15 px-3.5 py-1 text-xs font-semibold text-[#FFD54F]">
                  <Sparkles className="h-3.5 w-3.5" />A New Chapter Begins!
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-2 rounded-full border border-white/20 bg-white/10 px-6 py-2 text-xs font-bold tracking-wider uppercase transition hover:bg-white/20 cursor-pointer"
                >
                  Back to Launch Pad
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
