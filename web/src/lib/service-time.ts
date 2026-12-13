// Pure service-time helpers, safe to import from client and server code.
//
// Every threshold comes from the `rules` block the Python pipeline stamps
// into index.json (itself read from config/cba/). Nothing here may declare a
// day count or a year threshold as a literal: a new agreement changes the
// JSON, and this file follows.

export type Rules = {
  version: string;
  full_year_days: number;
  free_agency_years: number;
  arbitration_years: number;
  super_two_min_years: number;
  super_two_max_years: number;
  super_two_min_days: number;
};

export type Player = {
  id: number;
  name: string;
  team: string; // "" when not on a club
  position: string;
  days: number;
  on40: boolean;
  missingSeasons: number;
  superTwo: boolean;
  hasPage: boolean;
  birthYear: number | null;
};

export type Milestone = "pre-arb" | "super-two" | "arbitration" | "free-agency";

/** "3.118": whole years, a dot, then extra days padded to three digits. */
export function formatServiceTime(days: number, rules: Rules): string {
  const fy = rules.full_year_days;
  const years = Math.floor(days / fy);
  const rem = days - years * fy;
  return `${years}.${String(rem).padStart(3, "0")}`;
}

export function splitServiceTime(days: number, rules: Rules) {
  const fy = rules.full_year_days;
  const years = Math.floor(days / fy);
  return { years, days: days - years * fy };
}

export function thresholds(rules: Rules) {
  const fy = rules.full_year_days;
  return {
    arbitration: Math.round(rules.arbitration_years * fy),
    freeAgency: Math.round(rules.free_agency_years * fy),
    superTwoMin: Math.round(rules.super_two_min_years * fy),
  };
}

export function milestone(p: Pick<Player, "days" | "superTwo">, rules: Rules): Milestone {
  const t = thresholds(rules);
  if (p.days >= t.freeAgency) return "free-agency";
  if (p.days >= t.arbitration) return "arbitration";
  if (p.superTwo) return "super-two";
  return "pre-arb";
}

export const MILESTONE_LABEL: Record<Milestone, string> = {
  "pre-arb": "Pre-arbitration",
  "super-two": "Super Two",
  arbitration: "Arbitration eligible",
  "free-agency": "Free agency eligible",
};

/** A short, factual line about where a player stands. Never advice. */
export function standingNote(p: Pick<Player, "days" | "superTwo">, rules: Rules): string {
  const t = thresholds(rules);
  const m = milestone(p, rules);
  if (m === "free-agency") {
    const { years } = splitServiceTime(p.days, rules);
    return `Past ${formatServiceTime(t.freeAgency, rules)}, ${years} years in`;
  }
  if (m === "arbitration") {
    if (p.days === t.arbitration) return "Just reached arbitration";
    return `${formatServiceTime(t.freeAgency - p.days, rules)} short of free agency`;
  }
  if (m === "super-two") return "Arbitration a year early, as a Super Two";
  return `${formatServiceTime(t.arbitration - p.days, rules)} short of arbitration`;
}

/** Years and days, spelled out: "2 years, 54 days". */
export function spellServiceTime(days: number, rules: Rules): string {
  const s = splitServiceTime(days, rules);
  const y = `${s.years} ${s.years === 1 ? "year" : "years"}`;
  const d = `${s.days} ${s.days === 1 ? "day" : "days"}`;
  if (s.years === 0) return d;
  if (s.days === 0) return y;
  return `${y}, ${d}`;
}

// Mirrors scripts/write_player_pages.py slug(): accents transliterated, not
// dropped, so URLs match the pages the old site already published.
const TRANSLITERATE: Record<string, string> = {
  "ø": "o", "Ø": "O", "ł": "l", "Ł": "L", "æ": "ae",
  "Æ": "AE", "ß": "ss", "đ": "d", "Đ": "D", "þ": "th", "Þ": "Th",
};

export function slug(name: string): string {
  const swapped = (name || "").replace(/[øØłŁæÆßđĐþÞ]/g, (c) => TRANSLITERATE[c] ?? c);
  const ascii = swapped.normalize("NFKD").replace(/[̀-ͯ]/g, "");
  const s = ascii.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return s || "player";
}

export function playerPath(p: Pick<Player, "id" | "name">): string {
  return `/p/${p.id}-${slug(p.name)}`;
}

export function clubPath(team: string): string {
  return `/t/${slug(team)}`;
}

/** Share of the road from debut to free agency, 0..1. */
export function progressToFreeAgency(days: number, rules: Rules): number {
  const t = thresholds(rules);
  return Math.max(0, Math.min(1, days / t.freeAgency));
}
