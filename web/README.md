# Big League Service Time: the Next.js site

The public site, built with Next.js (App Router), Tailwind CSS v4 and
shadcn/ui components (`src/components/ui/`, Radix based, new-york style).

Every page is static. At build time `src/lib/data.ts` reads the JSON the
Python pipeline writes into `../docs/data` (and `../docs/lockout-status.json`,
`../config/cba/`), so a data commit is all it takes to refresh the site.
Set `SITE_DATA_DIR` to build from another folder.

```
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm run build    # ~4,000 player pages, about a minute
```

Rules that carry over from the rest of the repo:

- No threshold literals. Day counts and year lines come from the `rules`
  block in index.json (`src/lib/service-time.ts`), Super Two details from
  `config/cba/<version>.json`.
- Players are keyed by id. Player URLs match the old site
  (`/p/<id>-<slug>`); old `.html` URLs redirect (`next.config.ts`).
- The site is an estimate and says so; no salary figures; never advice.
- No analytics or ad ids. Site URL comes from `NEXT_PUBLIC_SITE_URL`.

Layout:

```
src/app/page.tsx                 home (hero dial, stats, "read it", lockout)
src/app/(site)/players/          lists: all, arbitration, super-two, ...
src/app/(site)/p/[slug]/         player page
src/app/(site)/clubs, t/[slug]/  clubs
src/app/(site)/learn/, lockout/, about/
src/app/search.json/route.ts     search index for the ⌘K dialog
src/components/ui/               shadcn/ui primitives
src/lib/                         data loading, service-time helpers, nav
```
