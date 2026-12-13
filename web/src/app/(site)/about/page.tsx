import type { Metadata } from "next";

import { PageIntro } from "@/components/page-intro";
import { Prose } from "@/components/prose";

export const metadata: Metadata = { title: "How we count" };

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageIntro eyebrow="About" title="How we count">
        Every figure on this site is an estimate. Here is where it comes from and where it can be off.
      </PageIntro>
      <Prose>
        <h2>The source</h2>
        <p>
          Rosters and transactions come from the public MLB Stats API. For each player, the count follows his moves day by
          day through every season: call-ups, options, injured list stints, trades and releases. The rules for turning
          those days into service time come from the collective bargaining agreement in force.
        </p>
        <h2>Where it can drift</h2>
        <p>
          Public transaction records get thinner the further back a career goes, and some moves are never published. For
          those seasons the count presumes a player stayed where he last was, and the player page says so. Most totals land
          on the official figure; a few are off by some days.
        </p>
        <h2>What this is not</h2>
        <p>
          This is not an official MLB or MLBPA figure, and the site is not affiliated with either. It shows no salaries
          beyond what the agreement itself sets, and it never tells anyone what to decide.
        </p>
      </Prose>
    </div>
  );
}
