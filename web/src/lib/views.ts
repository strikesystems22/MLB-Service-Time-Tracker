// The player lists behind /players and /players/[view]. Server only.

import type { PlayerRow } from "@/components/players-table";
import { getPlayers, getRookies, getRules, getSuperTwoCutoff } from "./data";
import {
  MILESTONE_LABEL,
  formatServiceTime,
  milestone,
  playerPath,
  thresholds,
  type Player,
  type Rules,
} from "./service-time";

export function nextLine(days: number, rules: Rules): string {
  const t = thresholds(rules);
  if (days < t.arbitration) return `${formatServiceTime(t.arbitration - days, rules)} to ${formatServiceTime(t.arbitration, rules)}`;
  if (days < t.freeAgency) return `${formatServiceTime(t.freeAgency - days, rules)} to ${formatServiceTime(t.freeAgency, rules)}`;
  return "Past every line";
}

export function toRow(p: Player, rules: Rules): PlayerRow {
  const m = milestone(p, rules);
  return {
    id: p.id,
    name: p.name,
    team: p.team,
    pos: p.position,
    days: p.days,
    st: formatServiceTime(p.days, rules),
    milestone: m,
    milestoneLabel: MILESTONE_LABEL[m],
    next: nextLine(p.days, rules),
    href: p.hasPage ? playerPath(p) : null,
  };
}

export type View = {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  players: () => Player[];
};

export function getViews(): View[] {
  const rules = getRules();
  const t = thresholds(rules);
  const st = (d: number) => formatServiceTime(d, rules);
  const cutoff = getSuperTwoCutoff();
  const rostered = () => getPlayers().filter((p) => p.on40);
  return [
    {
      slug: "all",
      title: "Every 40-man player",
      eyebrow: "Players",
      intro: "Every player on a 40-man roster today, with his service time and the next line he is heading for.",
      players: rostered,
    },
    {
      slug: "arbitration",
      title: "Arbitration eligible",
      eyebrow: "Milestones",
      intro: `Players between ${st(t.arbitration)} and ${st(t.freeAgency)}, plus this year's Super Twos. They can take their salary to a hearing if they and their club don't agree.`,
      players: () => rostered().filter((p) => p.superTwo || (p.days >= t.arbitration && p.days < t.freeAgency)),
    },
    {
      slug: "super-two",
      title: "The Super Two class",
      eyebrow: "Milestones",
      intro: cutoff
        ? `Players short of ${st(t.arbitration)} who still reach arbitration early. The ${cutoff.season} line is ${cutoff.cutoff}${cutoff.official ? ", as publicly reported" : ", an estimate"}.`
        : `Players short of ${st(t.arbitration)} who still reach arbitration early.`,
      players: () => getPlayers().filter((p) => p.superTwo),
    },
    {
      slug: "free-agency",
      title: "Past the free agency line",
      eyebrow: "Milestones",
      intro: `Rostered players with ${st(t.freeAgency)} or more. Reaching it means a player can become a free agent when his contract ends; many are signed well beyond it.`,
      players: () => rostered().filter((p) => p.days >= t.freeAgency),
    },
    {
      slug: "pre-arb",
      title: "Pre-arbitration",
      eyebrow: "Milestones",
      intro: `Rostered players still short of ${st(t.arbitration)} who are not Super Twos.`,
      players: () => rostered().filter((p) => p.days < t.arbitration && !p.superTwo),
    },
    {
      slug: "rookies",
      title: "Rookies",
      eyebrow: "Players",
      intro: "Rostered players who made their major league debut in the latest season.",
      players: getRookies,
    },
    {
      slug: "previous",
      title: "Off a 40-man roster",
      eyebrow: "Players",
      intro: "Players with major league service who are not on a 40-man roster today: unsigned free agents, released players and finished careers.",
      players: () => getPlayers().filter((p) => !p.on40 && p.hasPage),
    },
  ];
}

export function getView(slug: string): View | undefined {
  return getViews().find((v) => v.slug === slug);
}
