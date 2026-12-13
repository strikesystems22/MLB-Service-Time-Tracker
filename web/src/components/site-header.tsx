"use client";

import Link from "next/link";
import * as React from "react";
import { Menu } from "lucide-react";

import { Logo } from "@/components/logo";
import { LockoutBadge } from "@/components/lockout-badge";
import { SearchButton } from "@/components/search-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import type { LockoutInput } from "@/lib/lockout";
import { NAV_MENUS } from "@/lib/nav";
import { cn } from "@/lib/utils";

type Props = {
  /** "hero" sits on the dark home band in both themes. */
  tone?: "hero" | "default";
  lockout: LockoutInput | null;
  lockoutBuildDay: number | null;
};

export function SiteHeader({ tone = "default", lockout, lockoutBuildDay }: Props) {
  const hero = tone === "hero";
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const chrome = hero
    ? "border-zinc-700 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-50"
    : "bg-muted/50";
  const trigger = hero
    ? "text-zinc-300 hover:bg-zinc-800 hover:text-zinc-50 focus:bg-zinc-800 focus:text-zinc-50 data-[state=open]:bg-zinc-800 data-[state=open]:text-zinc-50"
    : "";

  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b transition-[background-color,border-color,box-shadow] duration-300",
        hero
          ? cn(
              "text-zinc-50",
              scrolled
                ? "border-white/10 bg-zinc-950/70 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl backdrop-saturate-150"
                : "border-transparent bg-zinc-950",
            )
          : cn(
              "bg-background/70 backdrop-blur-xl backdrop-saturate-150",
              scrolled ? "border-border shadow-[0_8px_30px_rgba(0,0,0,0.06)]" : "border-transparent",
            ),
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-[15px] font-bold tracking-tight">
          <Logo className="size-[22px]" />
          <span className="hidden sm:inline">Big League Service Time</span>
          <span className="sm:hidden">Service Time</span>
        </Link>

        <NavigationMenu viewport={false} className="ml-2 hidden md:flex">
          <NavigationMenuList>
            {NAV_MENUS.map((menu) => (
              <NavigationMenuItem key={menu.label}>
                <NavigationMenuTrigger className={trigger}>{menu.label}</NavigationMenuTrigger>
                <NavigationMenuContent className="glass-strong z-50 mt-2 md:top-full rounded-xl border p-2 text-popover-foreground shadow-2xl">
                  <ul className="grid w-[520px] grid-cols-2 gap-1">
                    {menu.items.map((item) => (
                      <li key={item.href}>
                        <NavigationMenuLink asChild>
                          <Link href={item.href} className="group/item">
                            <span className="flex items-center gap-1 font-semibold">
                              {item.title}
                              <span aria-hidden="true" className="-translate-x-1 text-brand opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100">→</span>
                            </span>
                            <span className="leading-snug text-muted-foreground">{item.description}</span>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ))}
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), trigger)}>
                <Link href="/clubs">Clubs</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="ml-auto flex items-center gap-2">
          <LockoutBadge
            data={lockout}
            buildDay={lockoutBuildDay}
            className={cn("hidden lg:inline-flex", hero && "border-zinc-700 hover:bg-zinc-800")}
          />
          <SearchButton className={cn("lg:w-52", chrome)} />
          <ThemeToggle className={hero ? "border-zinc-700 text-zinc-50 hover:bg-zinc-800 hover:text-zinc-50" : ""} />
          <MobileNav hero={hero} />
        </div>
      </div>
    </header>
  );
}

function MobileNav({ hero }: { hero: boolean }) {
  const [open, setOpen] = React.useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className={cn("bg-transparent md:hidden", hero && "border-zinc-700 text-zinc-50 hover:bg-zinc-800 hover:text-zinc-50")}
          aria-label="Open menu"
        >
          <Menu className="size-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="top-4 max-h-[calc(100dvh-2rem)] translate-y-0 overflow-y-auto">
        <DialogTitle>Menu</DialogTitle>
        <nav aria-label="Main" className="grid gap-5">
          {NAV_MENUS.map((menu) => (
            <div key={menu.label} className="grid gap-1">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{menu.label}</p>
              {menu.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-2 text-sm font-medium hover:bg-accent"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </DialogContent>
    </Dialog>
  );
}
