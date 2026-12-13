import { cn } from "@/lib/utils";

/** Days credited each season; a full bar is a full year. */
export function SeasonBars({
  seasons,
  fullYearDays,
}: {
  seasons: { y: number; d: number; total: string }[];
  fullYearDays: number;
}) {
  return (
    <div className="overflow-x-auto">
      <ol
        className="grid min-w-full items-end gap-3 border-b pb-0 sm:gap-5"
        style={{ gridTemplateColumns: `repeat(${seasons.length}, minmax(44px, 1fr))` }}
      >
        {seasons.map((s, i) => {
          const h = Math.max(2, Math.round((s.d / fullYearDays) * 140));
          const full = s.d >= fullYearDays;
          return (
            <li key={s.y} className="flex h-[176px] flex-col items-center justify-end gap-1.5">
              <span className="font-mono text-xs font-semibold tabular">{s.d}</span>
              <div
                className={cn("grow-y w-full max-w-14 rounded-t-md transition-colors hover:bg-brand", full ? "bg-foreground" : "bg-foreground/45")}
                style={{ height: h, transitionDelay: `${i * 60}ms` }}
                aria-hidden="true"
              />
            </li>
          );
        })}
      </ol>
      <ol
        className="mt-2 grid gap-3 text-center text-xs text-muted-foreground sm:gap-5"
        style={{ gridTemplateColumns: `repeat(${seasons.length}, minmax(44px, 1fr))` }}
      >
        {seasons.map((s) => (
          <li key={s.y} className="flex flex-col">
            <span className="font-medium text-foreground">{s.y}</span>
            <span className="font-mono tabular">{s.total}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
