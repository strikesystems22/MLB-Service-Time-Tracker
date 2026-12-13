import Link from "next/link";

import { Logo } from "@/components/logo";

export function SiteFooter({ generatedAt }: { generatedAt: string }) {
  const updated = new Date(generatedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  });
  return (
    <footer className="mt-auto border-t bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-md flex-col gap-3">
          <Link href="/" className="flex items-center gap-2 text-sm font-bold">
            <Logo className="size-5" />
            Big League Service Time
          </Link>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Estimates built from public data. Not an official figure, and not affiliated with MLB or the MLBPA.
          </p>
          <p className="text-xs text-muted-foreground">Data last rebuilt {updated}.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm sm:grid-cols-3">
          <Link className="text-muted-foreground hover:text-foreground" href="/players">Players</Link>
          <Link className="text-muted-foreground hover:text-foreground" href="/clubs">Clubs</Link>
          <Link className="text-muted-foreground hover:text-foreground" href="/players/super-two">Super Two</Link>
          <Link className="text-muted-foreground hover:text-foreground" href="/learn/service-time">Service time</Link>
          <Link className="text-muted-foreground hover:text-foreground" href="/lockout">Lockout</Link>
          <Link className="text-muted-foreground hover:text-foreground" href="/about">About</Link>
        </nav>
      </div>
    </footer>
  );
}
