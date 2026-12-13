"use client";

// One player/club search for the whole site. The header button and ⌘K open
// the command dialog; the home page search box suggests names inline. Both
// share the index (/search.json), fetched once, the first time either is used.

import * as React from "react";
import { useRouter } from "next/navigation";

import { SearchResults } from "@/components/search-results";
import { Command, CommandDialog, CommandInput, CommandList } from "@/components/ui/command";
import { prepare, search, type LoadedIndex, type SearchIndex } from "@/lib/search";

type Ctx = {
  open: (query?: string) => void;
  /** Start loading the index (e.g. when a search box gets focus). */
  warm: () => void;
  loaded: LoadedIndex | null;
};
const SearchContext = React.createContext<Ctx>({ open: () => {}, warm: () => {}, loaded: null });

export function useSearch() {
  return React.useContext(SearchContext);
}

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isOpen, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [loaded, setLoaded] = React.useState<LoadedIndex | null>(null);
  const fetching = React.useRef(false);

  const warm = React.useCallback(() => {
    if (fetching.current) return;
    fetching.current = true;
    fetch("/search.json")
      .then((r) => r.json())
      .then((data: SearchIndex) => setLoaded(prepare(data)))
      .catch(() => {
        fetching.current = false;
      });
  }, []);

  const open = React.useCallback(
    (q?: string) => {
      warm();
      setQuery(q ?? "");
      setOpen(true);
    },
    [warm],
  );

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        warm();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [warm]);

  const hits = React.useMemo(() => search(loaded, query), [loaded, query]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <SearchContext.Provider value={{ open, warm, loaded }}>
      {children}
      <CommandDialog open={isOpen} onOpenChange={setOpen} title="Search" description="Find a player or a club">
        <Command shouldFilter={false}>
          <CommandInput placeholder="Search any player or club" value={query} onValueChange={setQuery} />
          <CommandList>
            <SearchResults loaded={loaded} query={query} hits={hits} onSelect={go} />
          </CommandList>
        </Command>
      </CommandDialog>
    </SearchContext.Provider>
  );
}
