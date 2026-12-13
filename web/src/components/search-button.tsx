"use client";

import { Search } from "lucide-react";

import { useSearch } from "@/components/search-provider";
import { cn } from "@/lib/utils";

export function SearchButton({ className }: { className?: string }) {
  const { open } = useSearch();
  return (
    <button
      type="button"
      onClick={() => open()}
      className={cn(
        "flex h-9 items-center gap-2 rounded-md border px-3 text-sm text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
    >
      <Search className="size-4" aria-hidden="true" />
      <span className="hidden lg:inline">Search players</span>
      <span className="sr-only lg:hidden">Search players</span>
      <kbd className="ml-auto hidden rounded border px-1.5 font-mono text-[11px] lg:inline">⌘K</kbd>
    </button>
  );
}
