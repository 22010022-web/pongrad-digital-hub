"use client";

import { useEffect, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  durationMs?: number;
  formatLocale?: boolean;
}

export function AnimatedCounter({
  value,
  durationMs = 900,
  formatLocale = false,
}: AnimatedCounterProps) {
  const [display, setDisplay] = useState<number>(value);

  useEffect(() => {
    let frameId = 0;
    const startVal = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startVal + (value - startVal) * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, durationMs]);

  return <>{formatLocale ? display.toLocaleString("th-TH") : display}</>;
}
