"use client";

import Link from "next/link";
import * as React from "react";
import { ArrowRight, Search } from "lucide-react";

import { ServiceTimeCountUp } from "@/components/count-up";
import { ServiceDial } from "@/components/home/service-dial";
import { useSearch } from "@/components/search-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type HeroPick = {
  id: number;
  name: string;
  team: string;
  st: string;
  days: number;
  note: string;
  frac: number;
  href: string;
};

export function Hero({
  picks,
  tracked,
  updatedLabel,
  dialLabels,
  fullYearDays,
}: {
  fullYearDays: number;
  picks: HeroPick[];
  tracked: number;
  updatedLabel: string;
  dialLabels: { start: string; arbitration: string; freeAgency: string };
}) {
  const [picked, setPicked] = React.useState(0);
  const [q, setQ] = React.useState("");
  const { open } = useSearch();
  const cur = picks[picked];
  const [mounted, setMounted] = React.useState(false);
  const [auto, setAuto] = React.useState(true);

  React.useEffect(() => {
    // Next frame, so the dial animates from empty to its value.
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Walk through the four players on its own until the reader takes over.
  React.useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setPicked((i) => (i + 1) % picks.length), 4500);
    return () => window.clearInterval(id);
  }, [auto, picks.length]);

  const choose = (i: number) => {
    setAuto(false);
    setPicked(i);
  };

  return (
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-16 sm:px-6 md:pt-14 md:pb-20 lg:grid-cols-[1fr_420px] lg:px-8">
      <div className="page-in flex flex-col gap-6">
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-300">
          <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          {tracked.toLocaleString()} careers tracked · updated {updatedLabel}
        </span>
        <h1 className="text-5xl leading-[0.95] font-extrabold tracking-[-0.04em] text-balance sm:text-6xl lg:text-[76px]">
          Every player is on the clock.
        </h1>
        <p className="max-w-[500px] text-lg leading-relaxed text-zinc-400 sm:text-[19px]">
          Arbitration, Super Two, free agency. See exactly where any big leaguer stands, down to the day.
        </p>
        <form
          role="search"
          className="flex max-w-[520px] flex-col gap-2 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            open(q);
          }}
        >
          <label htmlFor="hero-q" className="sr-only">
            Search any player or club
          </label>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
            <input
              id="hero-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search any player or club"
              autoComplete="off"
              className="h-13 w-full rounded-lg border border-zinc-700 bg-zinc-900 pr-4 pl-11 text-base text-zinc-50 outline-none placeholder:text-zinc-500 focus-visible:border-zinc-500 focus-visible:ring-[3px] focus-visible:ring-zinc-500/40"
            />
          </div>
          <Button type="submit" variant="brand" size="xl" className="h-13">
            Check the clock
          </Button>
        </form>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[13px] text-zinc-500">Popular</span>
          {picks.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={i === picked}
              onClick={() => choose(i)}
              className={cn(
                "relative h-[34px] overflow-hidden rounded-full border px-3 text-[13px] font-medium transition-all duration-300 active:scale-95",
                i === picked
                  ? "border-zinc-50 bg-zinc-50 text-zinc-950"
                  : "border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-zinc-50",
              )}
            >
              {p.name}
              {auto && i === picked && (
                <span key={picked} className="absolute inset-x-0 bottom-0 h-0.5 origin-left animate-[pick-progress_4.5s_linear] bg-brand" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex flex-col items-center gap-5" onMouseEnter={() => setAuto(false)}>
        <div className="glow pointer-events-none absolute top-1/2 left-1/2 -z-0 size-[360px] -translate-x-1/2 -translate-y-[58%] rounded-full bg-brand/25 blur-[90px]" aria-hidden="true" />
        <div className="glass-dark relative w-full max-w-[440px] rounded-[2rem] p-5 sm:p-6">
        <ServiceDial frac={mounted ? cur.frac : 0} labels={dialLabels}>
          <span key={cur.id} className="animate-in fade-in text-[13px] text-zinc-400 duration-500">{cur.name} · {cur.team || "No club"}</span>
          <span className="font-mono text-6xl leading-none font-bold tracking-tight tabular sm:text-[76px]" aria-label={cur.st}>
            <ServiceTimeCountUp days={cur.days} fullYearDays={fullYearDays} />
          </span>
          <span key={`n${cur.id}`} className="max-w-[220px] animate-in fade-in slide-in-from-bottom-1 text-[15px] font-semibold text-brand-soft duration-500">{cur.note}</span>
        </ServiceDial>
        </div>
        <Link
          href={cur.href}
          className="group relative inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 underline-offset-4 hover:text-zinc-50 hover:underline"
        >
          {cur.name}&rsquo;s full clock <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
