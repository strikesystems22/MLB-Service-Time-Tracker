"use client";

import Link from "next/link";
import * as React from "react";

import { lockoutState, type LockoutInput } from "@/lib/lockout";
import { cn } from "@/lib/utils";

/** Today's lockout day, worked out in the reader's browser so it never goes stale. */
export function useLockoutDay(data: LockoutInput | null, buildDay: number | null) {
  const [day, setDay] = React.useState(buildDay);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => {
      const s = lockoutState(data);
      setDay(s.kind === "none" ? null : s.day);
    });
    return () => cancelAnimationFrame(id);
  }, [data]);
  return day;
}

export function LockoutDay({ data, buildDay }: { data: LockoutInput | null; buildDay: number | null }) {
  const day = useLockoutDay(data, buildDay);
  return <>{day ?? "–"}</>;
}

export function LockoutBadge({
  data,
  buildDay,
  className,
}: {
  data: LockoutInput | null;
  buildDay: number | null;
  className?: string;
}) {
  const day = useLockoutDay(data, buildDay);
  if (day === null) return null;
  return (
    <Link
      href="/lockout"
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-full border px-3 text-[13px] font-medium whitespace-nowrap transition-colors hover:bg-accent",
        className,
      )}
    >
      <span className="size-[7px] animate-pulse rounded-full bg-brand" aria-hidden="true" />
      Lockout · Day {day}
    </Link>
  );
}
