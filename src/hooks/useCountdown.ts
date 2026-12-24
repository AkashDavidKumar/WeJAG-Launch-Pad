import { useEffect, useState } from 'react';

export interface CountdownState {
  hours: string;
  minutes: string;
  seconds: string;
  totalSeconds: number;
  isLive: boolean;
  urgencyLabel: 'ONLY A FEW HOURS LEFT!' | 'LAUNCHING SOON!' | 'WE ARE LIVE!';
}

function getTargetTimestamp(): number {
  const now = new Date();
  const year = now.getFullYear();
  // Target: December 25, 12:00 AM IST (+05:30)
  return new Date(`${year}-12-25T00:00:00+05:30`).getTime();
}

function computeState(targetMs: number): CountdownState {
  const diffMs = targetMs - Date.now();
  if (diffMs <= 0) {
    return {
      hours: '00',
      minutes: '00',
      seconds: '00',
      totalSeconds: 0,
      isLive: true,
      urgencyLabel: 'WE ARE LIVE!',
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const hoursNum = Math.floor(totalSeconds / 3600);
  const minutesNum = Math.floor((totalSeconds % 3600) / 60);
  const secondsNum = totalSeconds % 60;

  return {
    hours: String(hoursNum).padStart(2, '0'),
    minutes: String(minutesNum).padStart(2, '0'),
    seconds: String(secondsNum).padStart(2, '0'),
    totalSeconds,
    isLive: false,
    urgencyLabel: hoursNum < 1 ? 'LAUNCHING SOON!' : 'ONLY A FEW HOURS LEFT!',
  };
}

export function useCountdown(forceLive: boolean = false): CountdownState {
  const [targetMs] = useState<number>(() => getTargetTimestamp());
  const [state, setState] = useState<CountdownState>(() => computeState(targetMs));

  useEffect(() => {
    const id = window.setInterval(() => {
      setState(computeState(targetMs));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  if (forceLive) {
    return {
      hours: '00',
      minutes: '00',
      seconds: '00',
      totalSeconds: 0,
      isLive: true,
      urgencyLabel: 'WE ARE LIVE!',
    };
  }

  return state;
}
