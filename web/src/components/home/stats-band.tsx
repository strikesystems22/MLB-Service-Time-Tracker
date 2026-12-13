type Stat = { value: string; label: string; accent?: boolean };

export function StatsBand({ stats }: { stats: Stat[] }) {
  return (
    <div className="border-t border-zinc-800">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={
              "group flex flex-col-reverse gap-0.5 py-5 transition-colors hover:bg-white/[0.02] " +
              (i % 2 === 1 ? "border-l border-zinc-800 pl-6 " : "") +
              (i === 2 ? "md:border-l md:border-zinc-800 md:pl-6 " : "") +
              (i >= 2 ? "border-t border-zinc-800 md:border-t-0" : "")
            }
          >
            <dt className="text-[13px] text-zinc-400">{s.label}</dt>
            <dd className={"font-mono text-[26px] font-bold tabular " + (s.accent ? "text-brand-soft" : "")}>{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
