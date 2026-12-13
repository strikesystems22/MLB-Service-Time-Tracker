import Link from "next/link";

import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-start gap-5 px-4 py-24 sm:px-6 lg:px-8">
        <span className="font-mono text-sm text-brand-strong">404</span>
        <h1 className="text-4xl font-bold tracking-tight">This page is off the roster.</h1>
        <p className="text-muted-foreground">The page you asked for doesn&rsquo;t exist. Try a search, or start from the players list.</p>
        <div className="flex gap-2">
          <Button asChild>
            <Link href="/players">All players</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Home</Link>
          </Button>
        </div>
      </main>
    </>
  );
}
