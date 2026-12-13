import Link from "next/link";

import { LockoutDay } from "@/components/lockout-badge";
import { Reveal } from "@/components/reveal";
import type { LockoutInput } from "@/lib/lockout";

export function LockoutBanner({ data, buildDay }: { data: LockoutInput | null; buildDay: number | null }) {
  if (buildDay === null) return null;
  return (
    <Reveal as="section" className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
      <Link
        href="/lockout"
        className="group relative isolate flex flex-col gap-6 overflow-hidden rounded-2xl bg-zinc-950 p-8 transition-shadow duration-300 hover:shadow-[0_20px_60px_-20px_rgba(249,115,22,0.45)] text-zinc-50 ring-1 ring-zinc-800 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-9"
      >
        <div className="glow pointer-events-none absolute -top-24 -left-16 -z-10 size-72 rounded-full bg-brand/20 blur-[80px]" aria-hidden="true" />
        <div className="flex items-center gap-7">
          <div className="flex flex-col items-center">
            <span className="font-mono text-6xl leading-none font-bold text-brand tabular">
              <LockoutDay data={data} buildDay={buildDay} />
            </span>
            <span className="text-xs tracking-widest text-zinc-400 uppercase">days</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-2xl font-bold tracking-tight">The lockout, and what it means for the clock</span>
            <span className="text-[15px] text-zinc-400">Why a work stoppage can cost players service time, and where things stand.</span>
          </div>
        </div>
        <span className="inline-flex h-11 shrink-0 items-center self-start rounded-lg bg-zinc-50 px-5 text-sm font-bold text-zinc-950 transition-all group-hover:gap-2 group-hover:bg-white sm:self-auto">
          Follow the lockout →
        </span>
      </Link>
    </Reveal>
  );
}
