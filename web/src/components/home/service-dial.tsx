import type { ReactNode } from "react";

const R = 160;
const C = 2 * Math.PI * R;

/** A ring from debut (top) round to free agency (back at the top). */
export function ServiceDial({
  frac,
  labels,
  children,
}: {
  frac: number;
  labels: { start: string; arbitration: string; freeAgency: string };
  children: ReactNode;
}) {
  const on = Math.max(0.002, Math.min(1, frac)) * C;
  return (
    <div className="relative aspect-square w-full max-w-[400px]">
      <svg viewBox="0 0 400 400" className="size-full" role="img" aria-label={`Service time dial, ${Math.round(frac * 100)}% of the way to free agency`}>
        <circle cx="200" cy="200" r={R} fill="none" stroke="#27272a" strokeWidth="22" />
        <circle
          cx="200"
          cy="200"
          r={R}
          fill="none"
          stroke="var(--brand)"
          strokeWidth="22"
          strokeLinecap="round"
          strokeDasharray={`${on.toFixed(1)} ${C.toFixed(1)}`}
          transform="rotate(-90 200 200)"
          className="transition-[stroke-dasharray] duration-700 ease-out"
        />
        <line x1="200" y1="349" x2="200" y2="383" stroke="#fafafa" strokeWidth="3" />
        <line x1="200" y1="17" x2="200" y2="51" stroke="#fafafa" strokeWidth="3" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-center">{children}</div>
      <span className="absolute -top-2 left-[53%] font-mono text-[11px] whitespace-nowrap text-zinc-300 sm:text-xs">
        {labels.start} · {labels.freeAgency}
      </span>
      <span className="absolute -bottom-2 left-[53%] font-mono text-[11px] whitespace-nowrap text-zinc-300 sm:text-xs">{labels.arbitration} arbitration</span>
    </div>
  );
}
