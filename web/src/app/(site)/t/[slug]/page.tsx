import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageIntro } from "@/components/page-intro";
import { PlayersTable } from "@/components/players-table";
import { StatCard } from "@/components/stat-card";
import { getClubs, getPlayers, getRules } from "@/lib/data";
import { formatServiceTime, thresholds } from "@/lib/service-time";
import { toRow } from "@/lib/views";

export const dynamicParams = false;

export function generateStaticParams() {
  return getClubs().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/t/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const club = getClubs().find((c) => c.slug === slug);
  return club ? { title: `${club.name} service time` } : {};
}

export default async function ClubPage({ params }: PageProps<"/t/[slug]">) {
  const { slug } = await params;
  const club = getClubs().find((c) => c.slug === slug);
  if (!club) notFound();
  const rules = getRules();
  const t = thresholds(rules);
  const roster = getPlayers().filter((p) => p.on40 && p.team === club.name);
  const arb = roster.filter((p) => p.superTwo || (p.days >= t.arbitration && p.days < t.freeAgency));
  const fa = roster.filter((p) => p.days >= t.freeAgency);
  const median = [...roster].sort((a, b) => a.days - b.days)[Math.floor(roster.length / 2)];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <PageIntro title={club.name} crumbs={[{ href: "/clubs", label: "Clubs" }, { label: club.name }]}>
        The {club.name} 40-man roster, sorted by estimated service time.
      </PageIntro>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="On the 40-man" mono value={roster.length} />
        <StatCard label="Arbitration eligible" mono value={arb.length} note="Including Super Twos" />
        <StatCard
          label="Median service time"
          mono
          value={median ? formatServiceTime(median.days, rules) : "—"}
          note={`${fa.length} past ${formatServiceTime(t.freeAgency, rules)}`}
        />
      </div>
      <PlayersTable rows={roster.map((p) => toRow(p, rules))} showTeam={false} />
    </div>
  );
}
