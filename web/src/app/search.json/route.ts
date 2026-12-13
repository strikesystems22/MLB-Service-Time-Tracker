import { getClubs, getPlayers, getRules } from "@/lib/data";
import { clubPath, formatServiceTime, playerPath } from "@/lib/service-time";

export const dynamic = "force-static";

// The site-wide search index: every player with a page, plus the clubs.
export function GET() {
  const rules = getRules();
  const players = getPlayers()
    .filter((p) => p.hasPage)
    .sort((a, b) => Number(b.on40) - Number(a.on40) || b.days - a.days);
  return Response.json({
    players: players.map((p) => [p.id, p.name, p.team]),
    st: players.map((p) => formatServiceTime(p.days, rules)),
    paths: players.map((p) => playerPath(p)),
    clubs: getClubs().map((c) => [c.name, clubPath(c.name)]),
  });
}
