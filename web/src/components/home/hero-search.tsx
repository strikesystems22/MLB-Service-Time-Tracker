"use client";

// The home page search box: suggestions appear under it as you type.
// Arrow keys move through them, Enter opens the highlighted one, Escape
// closes the list.

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command as CommandPrimitive } from "cmdk";
import { Search } from "lucide-react";

import { useSearch } from "@/components/search-provider";
import { SearchResults } from "@/components/search-results";
import { Button } from "@/components/ui/button";
import { Command, CommandList } from "@/components/ui/command";
import { search } from "@/lib/search";

export function HeroSearch() {
  const router = useRouter();
  const { warm, loaded, open } = useSearch();
  const [q, setQ] = React.useState("");
  const [focused, setFocused] = React.useState(false);
  const hits = React.useMemo(() => search(loaded, q, 8), [loaded, q]);
  const showList = focused && q.trim().length > 0;

  const go = (href: string) => {
    setFocused(false);
    router.push(href);
  };

  return (
    <Command
      shouldFilter={false}
      loop
      label="Search any player or club"
      className="relative max-w-[520px] overflow-visible bg-transparent text-zinc-50"
      onKeyDown={(e) => {
        if (e.key === "Escape") setFocused(false);
      }}
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
          <CommandPrimitive.Input
            data-hero-search=""
            value={q}
            onValueChange={(v) => {
              setQ(v);
              setFocused(true);
            }}
            onFocus={() => {
              warm();
              setFocused(true);
            }}
            onBlur={() => window.setTimeout(() => setFocused(false), 150)}
            placeholder="Search any player or club"
            autoComplete="off"
            className="h-13 w-full rounded-lg border border-zinc-700 bg-zinc-900 pr-4 pl-11 text-base text-zinc-50 outline-none placeholder:text-zinc-500 focus-visible:border-zinc-500 focus-visible:ring-[3px] focus-visible:ring-zinc-500/40"
          />
        </div>
        <Button
          type="button"
          variant="brand"
          size="xl"
          className="h-13"
          onClick={() => (hits[0] ? go(hits[0].href) : open(q))}
        >
          Check the clock
        </Button>
      </div>
      <CommandList
        className={
          "absolute top-full right-0 left-0 z-50 mt-2 bg-popover max-h-[340px] rounded-xl border p-1 text-popover-foreground shadow-2xl transition-[opacity,transform] duration-150 sm:right-auto sm:w-full " +
          (showList ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0")
        }
      >
        {showList && <SearchResults loaded={loaded} query={q} hits={hits} onSelect={go} emptyHint={false} />}
      </CommandList>
    </Command>
  );
}
