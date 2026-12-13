// Matching for the site search. Pure, so the dialog and the home search box
// rank results the same way.

export type SearchIndex = {
  st: string[]; // service time per player, preformatted
  players: [number, string, string][]; // id, name, team
  paths: string[];
  clubs: [string, string][]; // name, path
};

export type LoadedIndex = { index: SearchIndex; folded: string[]; foldedClubs: string[] };

export type SearchHit =
  | { kind: "club"; name: string; href: string }
  | { kind: "player"; id: number; name: string; team: string; st: string; href: string };

export function fold(s: string) {
  return s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function prepare(index: SearchIndex): LoadedIndex {
  return { index, folded: index.players.map((p) => fold(p[1])), foldedClubs: index.clubs.map((c) => fold(c[0])) };
}

/** Name starts, then word starts, then anywhere; the index is pre-sorted by roster status and service time. */
export function search(loaded: LoadedIndex | null, query: string, limit = 30): SearchHit[] {
  const q = fold(query.trim());
  if (!loaded || !q) return [];
  const { index, folded, foldedClubs } = loaded;
  const first: number[] = [];
  const word: number[] = [];
  const inside: number[] = [];
  folded.forEach((name, i) => {
    if (name.startsWith(q)) first.push(i);
    else if (name.includes(" " + q)) word.push(i);
    else if (name.includes(q)) inside.push(i);
  });
  const clubs: SearchHit[] = index.clubs
    .filter((_, i) => foldedClubs[i].includes(q))
    .slice(0, 4)
    .map(([name, href]) => ({ kind: "club", name, href }));
  const players: SearchHit[] = [...first, ...word, ...inside].slice(0, limit).map((i) => {
    const [id, name, team] = index.players[i];
    return { kind: "player", id, name, team, st: index.st[i], href: index.paths[i] };
  });
  return [...clubs, ...players];
}
