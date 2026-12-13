import Link from "next/link";

import { cn } from "@/lib/utils";

const TABS = [
  { slug: "all", label: "All", href: "/players" },
  { slug: "pre-arb", label: "Pre-arb", href: "/players/pre-arb" },
  { slug: "super-two", label: "Super Two", href: "/players/super-two" },
  { slug: "arbitration", label: "Arbitration", href: "/players/arbitration" },
  { slug: "free-agency", label: "Free agency", href: "/players/free-agency" },
  { slug: "rookies", label: "Rookies", href: "/players/rookies" },
  { slug: "previous", label: "Off a roster", href: "/players/previous" },
];

export function ViewTabs({ current }: { current: string }) {
  return (
    <nav aria-label="Player lists" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
      <div className="inline-flex h-9 items-center rounded-lg bg-muted p-[3px]">
        {TABS.map((t) => (
          <Link
            key={t.slug}
            href={t.href}
            aria-current={t.slug === current ? "page" : undefined}
            className={cn(
              "inline-flex h-full items-center rounded-md px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground",
              t.slug === current && "bg-background text-foreground shadow-sm",
            )}
          >
            {t.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
