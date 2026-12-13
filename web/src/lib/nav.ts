// The header menus. Every href here must be a page this app builds.

export type NavItem = { title: string; description: string; href: string };
export type NavMenu = { label: string; items: NavItem[] };

export const NAV_MENUS: NavMenu[] = [
  {
    label: "Players",
    items: [
      { title: "All players", description: "Every 40-man player, sorted by service time.", href: "/players" },
      { title: "Rookies", description: "Players who made their debut this past season.", href: "/players/rookies" },
      { title: "Off a 40-man roster", description: "Unsigned, released and retired careers.", href: "/players/previous" },
      { title: "By club", description: "Each club's 40-man roster and its clocks.", href: "/clubs" },
    ],
  },
  {
    label: "Milestones",
    items: [
      { title: "Arbitration", description: "Who can take his salary to a hearing.", href: "/players/arbitration" },
      { title: "Super Two", description: "The early arbitration class and its cutoff.", href: "/players/super-two" },
      { title: "Free agency", description: "Players past the free agency line.", href: "/players/free-agency" },
      { title: "Pre-arbitration", description: "Players still short of arbitration.", href: "/players/pre-arb" },
    ],
  },
  {
    label: "Learn",
    items: [
      { title: "What is service time?", description: "How a day on the roster turns into years.", href: "/learn/service-time" },
      { title: "Super Two", description: "Why some players reach arbitration a year early.", href: "/learn/super-two" },
      { title: "The lockout", description: "What the work stoppage means for the clock.", href: "/lockout" },
      { title: "How we count", description: "Where the numbers come from, and their limits.", href: "/about" },
    ],
  },
];
