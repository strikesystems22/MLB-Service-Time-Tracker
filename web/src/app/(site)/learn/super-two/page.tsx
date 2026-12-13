import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/page-intro";
import { Prose } from "@/components/prose";
import { getRules, getSuperTwoCutoff, getSuperTwoPublished, getSuperTwoRule } from "@/lib/data";
import { formatServiceTime, thresholds } from "@/lib/service-time";

export const metadata: Metadata = { title: "Super Two explained" };

export default function SuperTwoPage() {
  const rules = getRules();
  const t = thresholds(rules);
  const st = (d: number) => formatServiceTime(d, rules);
  const cutoff = getSuperTwoCutoff();
  const published = getSuperTwoPublished();
  const rule = getSuperTwoRule();
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <PageIntro eyebrow="Learn" title="Super Two">
        How some players reach salary arbitration a year before {st(t.arbitration)}.
      </PageIntro>
      <Prose>
        <h2>Who qualifies</h2>
        <p>
          Take every player with at least {st(t.superTwoMin)} but less than {st(t.arbitration)} of service who spent at
          least {rules.super_two_min_days} days on a major league roster or injured list in the season just ended. Rank
          them by service time. The top {rule ? `${rule.topPercentile}%` : "share set by the agreement"} are that year&rsquo;s
          Super Twos, and they are arbitration eligible a year early
          {rule && `, which gives them up to ${rule.maxArbYears} arbitration years`}.
        </p>
        <h2>Why the line moves</h2>
        <p>
          Because the class is a share of a group, the cutoff depends on who is in the group that year.
          {published && ` Publicly reported lines from ${published.seasons[0]} to ${published.seasons[1]} ran from ${published.low} to ${published.high}.`}
          {cutoff && (
            <>
              {" "}
              The {cutoff.season} line is <strong>{cutoff.cutoff}</strong>
              {cutoff.official ? ", as publicly reported." : ", an estimate from this site's own count."}
            </>
          )}
        </p>
        <p>
          <Link href="/players/super-two">See the current Super Two class</Link>
        </p>
      </Prose>
    </div>
  );
}
