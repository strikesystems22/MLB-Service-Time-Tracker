// Build-time reader for the JSON the Python pipeline publishes in docs/data.
// Server only: it uses node:fs. Pages are generated statically, so these
// reads happen once per build, never per request.
//
// SITE_DATA_DIR lets a later data source (e.g. a Blob download step) point the
// build somewhere else without touching any page.

import fs from "node:fs";
import path from "node:path";

import type { Player, Rules } from "./service-time";
import { formatServiceTime, slug, thresholds } from "./service-time";

const DOCS_DIR = path.resolve(process.cwd(), "..", "docs");
const DATA_DIR = process.env.SITE_DATA_DIR ?? path.join(DOCS_DIR, "data");

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

type RawIndex = {
  generated_at: string;
  player_count: number;
  teams: string[];
  team_ids: (number | null)[];
  positions: string[];
  rules: Rules;
  fields: string[];
  players: (string | number)[][];
  super_two_cutoff: { season: number; cutoff_days: number; cutoff: string; official: boolean };
  super_two_published?: { low: string; high: string; seasons: [number, number] };
};

type Census = {
  tracked: number;
  rostered: number;
  previous: number;
  unsigned_free_agents: number;
};

export type SeasonRow = { y: number; d: number; t?: number[] };

export type Profile = {
  id: number;
  name: string;
  team: string;
  position: string;
  mlb_debut: string | null;
  last_played: string | null;
  service_time: string;
  days: number;
  on_40_man: boolean;
  missing_seasons: number;
  seasons: SeasonRow[];
};

export type LockoutStatus = {
  cba_expires: string;
  cba_expires_at: string;
  lockout_start: string | null;
  lockout_end: string | null;
};

let indexCache: { raw: RawIndex; players: Player[] } | null = null;

function loadIndex() {
  if (indexCache) return indexCache;
  const raw = readJson<RawIndex>(path.join(DATA_DIR, "index.json"));
  const f = Object.fromEntries(raw.fields.map((name, i) => [name, i]));
  const players: Player[] = raw.players.map((r) => ({
    id: Number(r[f.id]),
    name: String(r[f.name]),
    team: raw.teams[Number(r[f.team])] ?? "",
    position: raw.positions[Number(r[f.position])] ?? "",
    days: Number(r[f.days]),
    on40: Number(r[f.on_40_man]) === 1,
    missingSeasons: Number(r[f.missing_seasons]),
    superTwo: Number(r[f.super_two]) === 1,
    hasPage: Number(r[f.has_page]) === 1,
    birthYear: r[f.birth_year] ? Number(r[f.birth_year]) : null,
  }));
  indexCache = { raw, players };
  return indexCache;
}

export function getRules(): Rules {
  return loadIndex().raw.rules;
}

export function getPlayers(): Player[] {
  return loadIndex().players;
}

export function getPlayer(id: number): Player | undefined {
  return getPlayers().find((p) => p.id === id);
}

export function getGeneratedAt(): string {
  return loadIndex().raw.generated_at;
}

export function getSuperTwoCutoff() {
  return loadIndex().raw.super_two_cutoff;
}

/** Super Two details from the agreement file itself (config/cba/<version>.json). */
export function getSuperTwoRule(): { topPercentile: number; maxArbYears: number } | null {
  const file = path.resolve(process.cwd(), "..", "config", "cba", `${getRules().version}.json`);
  if (!fs.existsSync(file)) return null;
  const cba = readJson<{ arbitration: { super_two: { top_percentile: number }; max_arb_years_super_two: number } }>(file);
  return { topPercentile: cba.arbitration.super_two.top_percentile, maxArbYears: cba.arbitration.max_arb_years_super_two };
}

export function getSuperTwoPublished() {
  return loadIndex().raw.super_two_published ?? null;
}

export function getClubs(): { name: string; slug: string; id: number | null }[] {
  const { raw } = loadIndex();
  return raw.teams
    .map((name, i) => ({ name, slug: slug(name), id: raw.team_ids[i] }))
    .filter((c) => c.name !== "");
}

export function getCensus(): Census {
  return readJson<{ census: Census }>(path.join(DATA_DIR, "home.json")).census;
}

export function getLockoutStatus(): LockoutStatus | null {
  const file = path.join(DOCS_DIR, "lockout-status.json");
  return fs.existsSync(file) ? readJson<LockoutStatus>(file) : null;
}

const shardCache = new Map<number, Record<string, Profile>>();

export function getProfile(id: number): Profile | undefined {
  const shard = id % 64;
  if (!shardCache.has(shard)) {
    const file = path.join(DATA_DIR, "profiles", `${String(shard).padStart(2, "0")}.json`);
    shardCache.set(shard, fs.existsSync(file) ? readJson<{ players: Record<string, Profile> }>(file).players : {});
  }
  return shardCache.get(shard)?.[String(id)];
}

/** Players who debuted in the latest season the data covers. */
export function getRookies(): Player[] {
  const players = getPlayers().filter((p) => p.on40 && p.hasPage);
  const debuts = players.map((p) => ({ p, debut: getProfile(p.id)?.mlb_debut ?? null }));
  const latest = Math.max(...debuts.map((d) => (d.debut ? Number(d.debut.slice(0, 4)) : 0)));
  return debuts.filter((d) => d.debut && Number(d.debut.slice(0, 4)) === latest).map((d) => d.p);
}

/** Headline numbers for the home page, all computed from the data. */
export function getHomeStats() {
  const rules = getRules();
  const t = thresholds(rules);
  const rostered = getPlayers().filter((p) => p.on40);
  const census = getCensus();
  const cutoff = getSuperTwoCutoff();
  return {
    tracked: census.tracked,
    rostered: census.rostered,
    arbitrationEligible: rostered.filter((p) => (p.days >= t.arbitration && p.days < t.freeAgency) || p.superTwo).length,
    superTwoLine: cutoff?.cutoff ?? formatServiceTime(t.superTwoMin, rules),
    superTwoSeason: cutoff?.season ?? null,
    unsignedFreeAgents: census.unsigned_free_agents,
  };
}
