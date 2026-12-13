"use client";

import { Building2, User } from "lucide-react";

import { CommandEmpty, CommandGroup, CommandItem, CommandShortcut } from "@/components/ui/command";
import type { LoadedIndex, SearchHit } from "@/lib/search";

/** The result groups inside a cmdk list; shared by the dialog and the home search box. */
export function SearchResults({
  loaded,
  query,
  hits,
  onSelect,
  emptyHint = true,
}: {
  loaded: LoadedIndex | null;
  query: string;
  hits: SearchHit[];
  onSelect: (href: string) => void;
  emptyHint?: boolean;
}) {
  const clubs = hits.filter((h) => h.kind === "club");
  const players = hits.filter((h) => h.kind === "player");
  if (!loaded) return <div className="py-6 text-center text-sm text-muted-foreground">Loading players…</div>;
  if (!query.trim())
    return emptyHint ? (
      <div className="py-6 text-center text-sm text-muted-foreground">
        Type a name. {loaded.index.players.length.toLocaleString()} careers to search.
      </div>
    ) : null;
  return (
    <>
      <CommandEmpty>No player or club matches “{query}”.</CommandEmpty>
      {clubs.length > 0 && (
        <CommandGroup heading="Clubs">
          {clubs.map((c) => (
            <CommandItem key={c.href} value={c.href} onSelect={() => onSelect(c.href)}>
              <Building2 />
              {c.name}
            </CommandItem>
          ))}
        </CommandGroup>
      )}
      {players.length > 0 && (
        <CommandGroup heading="Players">
          {players.map((p) =>
            p.kind === "player" ? (
              <CommandItem key={p.id} value={String(p.id)} onSelect={() => onSelect(p.href)}>
                <User />
                <span className="truncate">{p.name}</span>
                <span className="truncate text-muted-foreground">{p.team || "No club"}</span>
                <CommandShortcut className="font-mono tracking-normal text-foreground tabular">{p.st}</CommandShortcut>
              </CommandItem>
            ) : null,
          )}
        </CommandGroup>
      )}
    </>
  );
}
