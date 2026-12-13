import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";

import { MilestoneTrack } from "@/components/milestone-track";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { SeasonBars } from "@/components/season-bars";
import { StatCard } from "@/components/stat-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPlayers, getProfile, getRules, getSuperTwoCutoff } from "@/lib/data";
import {
  MILESTONE_LABEL,
  clubPath,
  formatServiceTime,
  milestone,
  progressToFreeAgency,
  slug as slugify,
  spellServiceTime,
  thresholds,
} from "@/lib/service-time";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPlayers()
    .filter((p) => p.hasPage)
    .map((p) => ({ slug: `${p.id}-${slugify(p.name)}` }));
}

function load(slug: string) {
  const id = Number(slug.split("-")[0]);
  const player = getPlayers().find((p) => p.id === id);
  return player ? { player, profile: getProfile(id) } : null;
}

export async function generateMetadata({ params }: PageProps<"/p/[slug]">): Promise<Metadata> {
  const found = load((await params).slug);
  if (!found) return {};
  const st = formatServiceTime(found.player.days, getRules());
  return {
    title: `${found.player.name} service time: ${st}`,
    description: `${found.player.name} has an estimated ${st} years of major league service time. See his road to arbitration and free agency.`,
  };
}

function fmtDate(iso: string | null | undefined) {
  if (!iso) return null;
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default async function PlayerPage({ params }: PageProps<"/p/[slug]">) {
  const found = load((await params).slug);
  if (!found) notFound();
  const { player: p, profile } = found;
  const rules = getRules();
  const t = thresholds(rules);
  const st = (d: number) => formatServiceTime(d, rules);
  const m = milestone(p, rules);
  const cutoff = getSuperTwoCutoff();
  const currentSeason = cutoff?.season ?? new Date().getFullYear();

  const credited = (profile?.seasons ?? []).filter((s) => s.d > 0);
  const seasons = credited.map((s, i) => ({
    y: s.y,
    d: s.d,
    total: st(credited.slice(0, i + 1).reduce((sum, x) => sum + x.d, 0)),
  }));

  const toFA = Math.max(0, t.freeAgency - p.days);
  const seasonsToFA = Math.ceil(toFA / rules.full_year_days);
  const arbValue =
    m === "pre-arb" ? `${st(t.arbitration - p.days)} to go` : m === "super-two" ? "Eligible early, as a Super Two" : "Reached";
  const arbNote =
    m === "pre-arb"
      ? `Arbitration starts at ${st(t.arbitration)}, or earlier for a Super Two.`
      : m === "super-two" && cutoff
        ? `Above the ${cutoff.season} Super Two line of ${cutoff.cutoff}.`
        : `Crossed ${st(t.arbitration)}.`;
  const faValue = toFA === 0 ? "Reached" : p.on40 ? `After the ${currentSeason + seasonsToFA} season` : `${st(toFA)} to go`;
  const faNote =
    toFA === 0
      ? `Past ${st(t.freeAgency)}. He can become a free agent when his contract ends.`
      : p.on40
        ? `Estimate: ${st(toFA)} to go, assuming full seasons from here.`
        : `Free agency comes at ${st(t.freeAgency)}.`;

  const marks =
    m === "pre-arb" && cutoff
      ? [{ at: cutoff.cutoff_days / t.freeAgency, label: `Super Two line ${cutoff.cutoff}` }]
      : [];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageIntro
        title={p.name}
        crumbs={[
          { href: "/players", label: "Players" },
          ...(p.team ? [{ href: clubPath(p.team), label: p.team }] : []),
          { label: p.name },
        ]}
      />
      <div className="-mt-2 flex flex-wrap items-center gap-2">
        {p.position && <Badge variant="outline">{p.position}</Badge>}
        {p.team ? (
          <Badge variant="outline" asChild>
            <Link href={clubPath(p.team)}>{p.team}</Link>
          </Badge>
        ) : (
          <Badge variant="outline">Not on a 40-man roster</Badge>
        )}
        <Badge variant={m === "super-two" ? "brand" : "default"}>{MILESTONE_LABEL[m]}</Badge>
        {profile?.mlb_debut && <span className="text-[13px] text-muted-foreground">Debut {fmtDate(profile.mlb_debut)}</span>}
      </div>

      <Reveal className="grid gap-4 md:grid-cols-3">
        <StatCard label="Service time" mono value={st(p.days)} note={`${spellServiceTime(p.days, rules)} · ${p.days.toLocaleString()} days credited`} />
        <StatCard label="Arbitration" value={arbValue} note={arbNote} />
        <StatCard label="Free agency" value={faValue} note={faNote} />
      </Reveal>

      <Reveal>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Road to free agency</CardTitle>
          <CardDescription>
            From debut to arbitration at {st(t.arbitration)} and free agency at {st(t.freeAgency)}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MilestoneTrack
            frac={progressToFreeAgency(p.days, rules)}
            labels={{ start: "Debut", middle: `${st(t.arbitration)} arbitration`, end: `${st(t.freeAgency)} free agency` }}
            marks={marks}
          />
        </CardContent>
      </Card>
      </Reveal>

      {seasons.length > 0 && (
        <Reveal>
        <Card>
          <CardHeader className="flex flex-wrap items-baseline justify-between gap-2">
            <CardTitle className="text-lg">Days credited by season</CardTitle>
            <CardDescription>A full bar is a full year of {rules.full_year_days} days</CardDescription>
          </CardHeader>
          <CardContent>
            <SeasonBars seasons={seasons} fullYearDays={rules.full_year_days} />
          </CardContent>
        </Card>
        </Reveal>
      )}

      {p.missingSeasons > 0 && (
        <div className="flex gap-3 rounded-xl border bg-muted/40 p-4 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            The public transaction feed starts after {p.missingSeasons === 1 ? "his first season" : `his first ${p.missingSeasons} seasons`}, so{" "}
            {p.missingSeasons === 1 ? "that season is" : "those seasons are"} presumed from his debut rather than counted day by day.
            Treat this total as a rougher estimate than usual.
          </p>
        </div>
      )}

      <p className="border-t pt-5 text-[13px] text-muted-foreground">
        Estimate built from public transaction data. Not an official MLB or MLBPA figure.{" "}
        <Link href="/about" className="underline underline-offset-4 hover:text-foreground">
          How we count
        </Link>
      </p>
    </div>
  );
}
