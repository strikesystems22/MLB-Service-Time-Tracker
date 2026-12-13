import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/page-intro";
import { Prose } from "@/components/prose";
import { getRules } from "@/lib/data";
import { formatServiceTime, thresholds } from "@/lib/service-time";

export const metadata: Metadata = { title: "What is service time?" };

export default function ServiceTimePage() {
  const rules = getRules();
  const t = thresholds(rules);
  const st = (d: number) => formatServiceTime(d, rules);
  const fy = rules.full_year_days;
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageIntro eyebrow="Learn" title="What is service time?">
        The count of days a player has spent in the majors. It decides when he can go to salary arbitration and when he
        can become a free agent.
      </PageIntro>
      <Prose>
        <h2>How a day counts</h2>
        <p>
          A player earns one day of service for each day of the regular season he spends on a major league active roster
          or injured list. Off days during the season count too. Offseason days never do, because no season is running
          for the clock to measure.
        </p>
        <p>
          <strong>{fy} days make a full year</strong>, and a player can earn at most one year per season, even though the
          season runs longer than that.
        </p>
        <h2>Reading the number</h2>
        <p>
          Service time is written as years, a dot, then days: <strong>{st(fy * 2 + 54)}</strong> means 2 full years and 54
          days toward the next one. The part after the dot is a day count, not a decimal, so {st(fy + 100)} is more than{" "}
          {st(fy + 99)} by exactly one day.
        </p>
        <h2>The lines that matter</h2>
        <p>
          <strong>{st(t.arbitration)}: arbitration.</strong> A player who reaches it can take his salary to a hearing if
          he and his club don&rsquo;t agree. A small group with between {st(t.superTwoMin)} and {st(t.arbitration)} gets there a
          year early as <Link href="/learn/super-two">Super Twos</Link>.
        </p>
        <p>
          <strong>{st(t.freeAgency)}: free agency.</strong> A player who reaches it can sign with any club once his
          contract ends. Many players sign extensions that run past this line, so reaching it does not mean he is a free
          agent.
        </p>
        <h2>Why these are estimates</h2>
        <p>
          The official count is kept by the league and the players&rsquo; union and is not published. This site rebuilds it
          from public roster transactions, so most totals land on the official figure, and a few drift by some days.{" "}
          <Link href="/about">How we count</Link> explains where the gaps come from.
        </p>
      </Prose>
    </div>
  );
}
