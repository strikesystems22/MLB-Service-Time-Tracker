"use client";

// One player/club search for the whole site: the header button, the home
// page search box and the ⌘K shortcut all open the same command dialog.
// The index (/search.json) is fetched the first time the dialog opens.

import * as React from "react";
import { useRouter } from "next/navigation";
import { Building2, User } from "lucide-react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import { Command } from "@/components/ui/command";

export type SearchIndex = {
  st: string[]; // service time per player, preformatted
  players: [number, string, string][]; // id, name, team
  paths: string[];
  clubs: [string, string][]; // name, path
};

type Ctx = { open: (query?: string) => void };
const SearchContext = React.createContext<Ctx>({ open: () => {} });

export function useSearch() {
  return React.useContext(SearchContext);
}

function fold(s: string) {
  return s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isOpen, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [loaded, setLoaded] = React.useState<{ index: SearchIndex; folded: string[] } | null>(null);
  const index = loaded?.index ?? null;

  const open = React.useCallback((q?: string) => {
    setQuery(q ?? "");
    setOpen(true);
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    if (!isOpen || index) return;
    fetch("/search.json")
      .then((r) => r.json())
      .then((data: SearchIndex) => setLoaded({ index: data, folded: data.players.map((p) => fold(p[1])) }))
      .catch(() => {});
  }, [isOpen, index]);

  const results = React.useMemo(() => {
    if (!loaded) return { players: [] as number[], clubs: [] as [string, string][] };
    const { index, folded } = loaded;
    const q = fold(query.trim());
    if (!q) return { players: [], clubs: [] };
    const starts: number[] = [];
    const contains: number[] = [];
    folded.forEach((name, i) => {
      if (name.startsWith(q) || name.includes(" " + q)) starts.push(i);
      else if (name.includes(q)) contains.push(i);
    });
    const clubs = index.clubs.filter(([n]) => fold(n).includes(q)).slice(0, 5);
    return { players: [...starts, ...contains].slice(0, 30), clubs };
  }, [loaded, query]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <SearchContext.Provider value={{ open }}>
      {children}
      <CommandDialog open={isOpen} onOpenChange={setOpen} title="Search" description="Find a player or a club">
        <Command shouldFilter={false}>
          <CommandInput placeholder="Search any player or club" value={query} onValueChange={setQuery} />
          <CommandList>
            {!index && <div className="py-6 text-center text-sm text-muted-foreground">Loading players…</div>}
            {index && !query.trim() && (
              <div className="py-6 text-center text-sm text-muted-foreground">
                Type a name. {index.players.length.toLocaleString()} careers to search.
              </div>
            )}
            {index && query.trim() && <CommandEmpty>No player or club matches “{query}”.</CommandEmpty>}
            {results.clubs.length > 0 && (
              <CommandGroup heading="Clubs">
                {results.clubs.map(([name, href]) => (
                  <CommandItem key={href} value={href} onSelect={() => go(href)}>
                    <Building2 />
                    {name}
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {index && results.players.length > 0 && (
              <CommandGroup heading="Players">
                {results.players.map((i) => {
                  const [id, name, team] = index.players[i];
                  return (
                    <CommandItem key={id} value={String(id)} onSelect={() => go(index.paths[i])}>
                      <User />
                      <span className="truncate">{name}</span>
                      <span className="truncate text-muted-foreground">{team || "No club"}</span>
                      <CommandShortcut className="font-mono tracking-normal tabular text-foreground">
                        {index.st[i]}
                      </CommandShortcut>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </SearchContext.Provider>
  );
}
