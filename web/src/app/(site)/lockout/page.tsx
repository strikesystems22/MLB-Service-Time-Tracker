import type { Metadata } from "next";

import { LockoutDay } from "@/components/lockout-badge";
import { PageIntro } from "@/components/page-intro";
import { Prose } from "@/components/prose";
import { Card } from "@/components/ui/card";
import { getLockoutStatus, getRules } from "@/lib/data";
import { lockoutState } from "@/lib/lockout";
import { formatServiceTime, thresholds } from "@/lib/service-time";

export const metadata: Metadata = { title: "The lockout and service time" };

function fmt(iso: string | null) {
  if (!iso) return null;
  return new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default function LockoutPage() {
  const data = getLockoutStatus();
  const s = lockoutState(data);
  const rules = getRules();
  const t = thresholds(rules);
  const st = (d: number) => formatServiceTime(d, rules);
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageIntro eyebrow="Learn" title="The lockout and service time">
        Where the work stoppage stands, and what it does and does not do to a player&rsquo;s clock.
      </PageIntro>
      {data && (
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="gap-1 bg-zinc-950 p-6 text-zinc-50 ring-1 ring-zinc-800">
            <span className="text-[13px] text-zinc-400">{s.kind === "lockout_ended" ? "Lockout lasted" : "Lockout"}</span>
            <span className="font-mono text-5xl font-bold text-brand tabular">
              {s.kind === "none" ? "—" : <>Day <LockoutDay data={data} buildDay={s.day} /></>}
            </span>
          </Card>
          <Card className="gap-1 p-6">
            <span className="text-[13px] text-muted-foreground">Agreement expired</span>
            <span className="text-xl font-semibold">{fmt(data.cba_expires)}</span>
          </Card>
          <Card className="gap-1 p-6">
            <span className="text-[13px] text-muted-foreground">{data.lockout_end ? "Lockout ended" : "Lockout began"}</span>
            <span className="text-xl font-semibold">{fmt(data.lockout_end ?? data.lockout_start) ?? "Not yet"}</span>
          </Card>
        </div>
      )}
      <Prose>
        <h2>Does an offseason lockout cost service time?</h2>
        <p>
          No. Service time only accrues during the regular season, while a player is on a major league active roster or
          injured list. Offseason days do not count anyway, so a lockout in the winter does not take a day from anyone.
        </p>
        <h2>What if it reaches the regular season?</h2>
        <p>
          Then the cancelled regular-season days are at stake, and the settlement decides whether they count. In 2022 the
          lockout pushed Opening Day back a week; the settlement restored the games and service time followed the normal
          rule on that calendar. A later settlement could treat lost games differently.
        </p>
        <h2>Arbitration and free agency</h2>
        <p>
          Arbitration still comes at {st(t.arbitration)} and free agency at {st(t.freeAgency)}. A winter lockout does not move
          either line for anyone, but it freezes the business around them: free agents cannot sign major league contracts
          while it lasts.
        </p>
      </Prose>
    </div>
  );
}
