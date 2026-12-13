import { Header } from "@/components/header";
import { Hero, type HeroPick } from "@/components/home/hero";
import { LockoutBanner } from "@/components/home/lockout-banner";
import { ReadIt } from "@/components/home/read-it";
import { StatsBand } from "@/components/home/stats-band";
import { getGeneratedAt, getHomeStats, getLockoutStatus, getPlayer, getRules } from "@/lib/data";
import { lockoutState } from "@/lib/lockout";
import {
  MILESTONE_LABEL,
  formatServiceTime,
  milestone,
  playerPath,
  progressToFreeAgency,
  spellServiceTime,
  splitServiceTime,
  standingNote,
  thresholds,
} from "@/lib/service-time";

// Four well-known players, one at each stage of the clock. Ids, not names:
// duplicate names exist. Their figures come from the data at build time.
const POPULAR_IDS = [694973, 682829, 677951, 592450]; // Skenes, De La Cruz, Witt Jr., Judge
const EXAMPLE_ID = 682829;

export default function HomePage() {
  const rules = getRules();
  const t = thresholds(rules);
  const stats = getHomeStats();
  const lockout = getLockoutStatus();
  const lock = lockoutState(lockout);

  const picks: HeroPick[] = POPULAR_IDS.map((id) => getPlayer(id))
    .filter((p) => p !== undefined)
    .map((p) => ({
      id: p.id,
      name: p.name,
      team: p.team,
      st: formatServiceTime(p.days, rules),
      days: p.days,
      note: standingNote(p, rules),
      frac: progressToFreeAgency(p.days, rules),
      href: playerPath(p),
    }));

  const ex = getPlayer(EXAMPLE_ID) ?? getPlayer(POPULAR_IDS[0])!;
  const exSplit = splitServiceTime(ex.days, rules);
  const exMilestone = milestone(ex, rules);
  const summary =
    exMilestone === "arbitration"
      ? `means arbitration eligible, with ${spellServiceTime(t.freeAgency - ex.days, rules)} to go until free agency.`
      : exMilestone === "free-agency"
        ? "means past the free agency line."
        : `means ${MILESTONE_LABEL[exMilestone].toLowerCase()}, with ${spellServiceTime(t.arbitration - ex.days, rules)} to go until arbitration.`;

  const updatedLabel = new Date(getGeneratedAt()).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "America/New_York",
  });
  const lines = {
    start: formatServiceTime(0, rules),
    middle: formatServiceTime(t.arbitration, rules),
    end: formatServiceTime(t.freeAgency, rules),
  };

  return (
    <>
      <Header tone="hero" />
      <section className="relative isolate bg-zinc-950 text-zinc-50">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(249,115,22,0.10),transparent_60%),linear-gradient(to_bottom,transparent,rgba(9,9,11,1))]" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        </div>
        <Hero
          picks={picks}
          tracked={stats.tracked}
          updatedLabel={updatedLabel}
          dialLabels={{ start: lines.start, arbitration: lines.middle, freeAgency: lines.end }}
          fullYearDays={rules.full_year_days}
        />
        <StatsBand
          stats={[
            { value: stats.rostered.toLocaleString(), label: "on 40-man rosters" },
            { value: stats.arbitrationEligible.toLocaleString(), label: "arbitration eligible" },
            {
              value: stats.superTwoLine,
              label: stats.superTwoSeason ? `${stats.superTwoSeason} Super Two line` : "Super Two line",
              accent: true,
            },
            { value: stats.unsignedFreeAgents.toLocaleString(), label: "unsigned free agents" },
          ]}
        />
      </section>
      <main className="flex flex-col">
        <ReadIt
          example={{
            st: formatServiceTime(ex.days, rules),
            years: exSplit.years,
            days: exSplit.days,
            frac: progressToFreeAgency(ex.days, rules),
            summary,
          }}
          fullYearDays={rules.full_year_days}
          labels={lines}
        />
        <LockoutBanner data={lockout} buildDay={lock.kind === "none" ? null : lock.day} />
      </main>
    </>
  );
}
