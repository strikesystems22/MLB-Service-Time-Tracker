"use client";

import * as React from "react";

import { formatServiceTime, type Rules } from "@/lib/service-time";

/** Rolls a service-time figure from its last value to the new one. */
export function ServiceTimeCountUp({ days, fullYearDays }: { days: number; fullYearDays: number }) {
  const [shown, setShown] = React.useState(days);
  const from = React.useRef(days);
  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = from.current;
    if (reduce || start === days) {
      setShown(days);
      from.current = days;
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const dur = 700;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      const v = Math.round(start + (days - start) * eased);
      setShown(v);
      from.current = v;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [days]);
  return <>{formatServiceTime(shown, { full_year_days: fullYearDays } as Rules)}</>;
}
