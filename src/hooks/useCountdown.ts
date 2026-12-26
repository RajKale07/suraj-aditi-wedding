import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateRemaining(targetMs: number): CountdownState {
  const diff = targetMs - Date.now();
  if (diff <= 0 || Number.isNaN(diff)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

export function useCountdown(targetIso: string): CountdownState {
  const targetMs = Date.parse(targetIso);
  const [remaining, setRemaining] = useState<CountdownState>(() => calculateRemaining(targetMs));

  useEffect(() => {
    setRemaining(calculateRemaining(targetMs));

    const timer = window.setInterval(() => {
      const next = calculateRemaining(targetMs);
      setRemaining(next);
      if (next.isComplete) {
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetMs]);

  return remaining;
}
