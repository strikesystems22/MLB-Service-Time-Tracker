import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/page-intro";
import { Card } from "@/components/ui/card";
import { getClubs, getPlayers, getRules } from "@/lib/data";
import { clubPath, thresholds } from "@/lib/service-time";

export const metadata: Metadata = { title: "Clubs" };

export default function ClubsPage() {
  const rules = getRules();
  const t = thresholds(rules);
  const players = getPlayers().filter((p) => p.on40);
  const clubs = getClubs().map((c) => {
    const roster = players.filter((p) => p.team === c.name);
    return {
      ...c,
      roster: roster.length,
      arb: roster.filter((p) => p.superTwo || (p.days >= t.arbitration && p.days < t.freeAgency)).length,
      fa: roster.filter((p) => p.days >= t.freeAgency).length,
    };
  });
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageIntro eyebrow="Clubs" title="Every club's clocks">
        Pick a club to see its 40-man roster sorted by service time, and who is closest to the next line.
      </PageIntro>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {clubs.map((c) => (
          <li key={c.slug}>
            <Link href={clubPath(c.name)} className="group block">
              <Card className="gap-3 p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-foreground/25 group-hover:shadow-lg">
                <span className="font-semibold">{c.name}</span>
                <dl className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                  <div className="flex flex-col-reverse">
                    <dt>40-man</dt>
                    <dd className="font-mono text-base font-semibold text-foreground tabular">{c.roster}</dd>
                  </div>
                  <div className="flex flex-col-reverse">
                    <dt>Arbitration</dt>
                    <dd className="font-mono text-base font-semibold text-foreground tabular">{c.arb}</dd>
                  </div>
                  <div className="flex flex-col-reverse">
                    <dt>Past free agency</dt>
                    <dd className="font-mono text-base font-semibold text-foreground tabular">{c.fa}</dd>
                  </div>
                </dl>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
