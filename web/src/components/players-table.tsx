"use client";

import Link from "next/link";
import * as React from "react";
import { ArrowDown, ArrowUp, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Milestone } from "@/lib/service-time";
import { cn } from "@/lib/utils";

export type PlayerRow = {
  id: number;
  name: string;
  team: string;
  pos: string;
  days: number;
  st: string;
  milestone: Milestone;
  milestoneLabel: string;
  next: string;
  href: string | null;
};

type SortKey = "days" | "name" | "team";
const PAGE = 50;

const TONE: Record<Milestone, string> = {
  "pre-arb": "border-border bg-transparent text-muted-foreground",
  "super-two": "border-transparent bg-brand/15 text-brand-strong",
  arbitration: "border-transparent bg-foreground text-background",
  "free-agency": "border-foreground/30 bg-transparent text-foreground",
};

function SortIcon({ sort, k }: { sort: { key: SortKey; dir: 1 | -1 }; k: SortKey }) {
  if (sort.key !== k) return null;
  return sort.dir === 1 ? <ArrowUp className="size-3.5" /> : <ArrowDown className="size-3.5" />;
}

export function PlayersTable({ rows, showTeam = true }: { rows: PlayerRow[]; showTeam?: boolean }) {
  const [q, setQ] = React.useState("");
  const [pos, setPos] = React.useState("All");
  const [sort, setSort] = React.useState<{ key: SortKey; dir: 1 | -1 }>({ key: "days", dir: -1 });
  const [page, setPage] = React.useState(0);

  const positions = React.useMemo(() => ["All", ...Array.from(new Set(rows.map((r) => r.pos).filter(Boolean))).sort()], [rows]);

  const filtered = React.useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = rows.filter(
      (r) =>
        (pos === "All" || r.pos === pos) &&
        (!needle || r.name.toLowerCase().includes(needle) || r.team.toLowerCase().includes(needle)),
    );
    const { key, dir } = sort;
    out.sort((a, b) => {
      const v = key === "days" ? a.days - b.days : a[key].localeCompare(b[key]);
      return v * dir || a.name.localeCompare(b.name);
    });
    return out;
  }, [rows, q, pos, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const shown = filtered.slice(page * PAGE, page * PAGE + PAGE);

  const sortBy = (key: SortKey) => {
    setPage(0);
    setSort((s) => (s.key === key ? { key, dir: (s.dir * -1) as 1 | -1 } : { key, dir: key === "days" ? -1 : 1 }));
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(0);
            }}
            placeholder={showTeam ? "Filter by player or club" : "Filter by player"}
            aria-label="Filter players"
            className="bg-background pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Position">
          {positions.map((p) => (
            <Button
              key={p}
              size="sm"
              variant={pos === p ? "default" : "ghost"}
              aria-pressed={pos === p}
              onClick={() => {
                setPos(p);
                setPage(0);
              }}
              className="h-7 px-2.5 text-xs"
            >
              {p}
            </Button>
          ))}
        </div>
        <span className="text-sm text-muted-foreground sm:ml-auto">{filtered.length.toLocaleString()} players</span>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>
                <button className="inline-flex items-center gap-1" onClick={() => sortBy("name")}>
                  Player <SortIcon sort={sort} k="name" />
                </button>
              </TableHead>
              {showTeam && (
                <TableHead className="hidden md:table-cell">
                  <button className="inline-flex items-center gap-1" onClick={() => sortBy("team")}>
                    Club <SortIcon sort={sort} k="team" />
                  </button>
                </TableHead>
              )}
              <TableHead className="hidden sm:table-cell">Pos</TableHead>
              <TableHead className="text-right">
                <button className="ml-auto inline-flex items-center gap-1" onClick={() => sortBy("days")}>
                  Service time <SortIcon sort={sort} k="days" />
                </button>
              </TableHead>
              <TableHead className="hidden lg:table-cell">Status</TableHead>
              <TableHead className="hidden lg:table-cell">Next line</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">
                  {r.href ? (
                    <Link href={r.href} className="hover:underline hover:underline-offset-4">
                      {r.name}
                    </Link>
                  ) : (
                    r.name
                  )}
                </TableCell>
                {showTeam && <TableCell className="hidden text-muted-foreground md:table-cell">{r.team || "—"}</TableCell>}
                <TableCell className="hidden text-muted-foreground sm:table-cell">{r.pos}</TableCell>
                <TableCell className="text-right font-mono font-semibold tabular">{r.st}</TableCell>
                <TableCell className="hidden lg:table-cell">
                  <Badge className={cn(TONE[r.milestone])}>{r.milestoneLabel}</Badge>
                </TableCell>
                <TableCell className="hidden text-muted-foreground lg:table-cell">{r.next}</TableCell>
              </TableRow>
            ))}
            {shown.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  No players match.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>
            Page {page + 1} of {pages}
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)}>
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
