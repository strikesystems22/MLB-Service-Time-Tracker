import { cn } from "@/lib/utils";

/**
 * The road from debut to free agency as a bar, with arbitration halfway
 * marked. `marks` adds extra ticks, e.g. the Super Two line.
 */
export function MilestoneTrack({
  frac,
  labels,
  marks = [],
  className,
}: {
  frac: number;
  labels: { start: string; middle: string; end: string };
  marks?: { at: number; label: string }[];
  className?: string;
}) {
  const pct = `${(Math.max(0, Math.min(1, frac)) * 100).toFixed(1)}%`;
  return (
    <div className={cn("relative h-[76px]", className)}>
      <div className="absolute top-0 left-0 font-mono text-[13px] font-bold">{labels.start}</div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 font-mono text-[13px] font-bold">{labels.middle}</div>
      <div className="absolute top-0 right-0 font-mono text-[13px] font-bold">{labels.end}</div>
      <div className="absolute inset-x-0 top-[30px] h-2.5 rounded-full bg-muted" />
      <div className="grow-x absolute top-[30px] left-0 h-2.5 rounded-full bg-foreground" style={{ width: pct }} />
      <div className="absolute top-[26px] left-1/2 h-[18px] w-0.5 bg-muted-foreground/60" />
      {marks.map((m) => (
        <div key={m.label} className="absolute top-[24px]" style={{ left: `${(m.at * 100).toFixed(1)}%` }}>
          <div className="h-[22px] w-0.5 bg-brand-strong" />
          <div className="mt-1 -translate-x-1/2 text-xs whitespace-nowrap text-brand-strong">{m.label}</div>
        </div>
      ))}
      <div
        className="slide-x absolute top-[22px] -ml-[13px] size-[26px] rounded-full border-4 border-brand bg-background shadow-[0_0_0_6px_color-mix(in_oklab,var(--brand)_18%,transparent)]"
        style={{ left: pct }}
        aria-hidden="true"
      />
    </div>
  );
}
