import type { NextConfig } from "next";

// Every page is generated at build time from the JSON the Python pipeline
// writes into ../docs/data, so the site needs no server-side data access at
// request time. cacheComponents/partialPrefetching are left off on purpose:
// the classic generateStaticParams + dynamicParams=false model is all a
// fully static site needs.
const nextConfig: NextConfig = {
  // Old static-site URLs keep working: /p/<id>-<name>.html and friends.
  async redirects() {
    const moved: [string, string][] = [
      ["/index.html", "/"],
      ["/super-two.html", "/players/super-two"],
      ["/arbitration-eligible.html", "/players/arbitration"],
      ["/rookie-status.html", "/players/rookies"],
      ["/service-time.html", "/learn/service-time"],
      ["/lockout.html", "/lockout"],
      ["/about.html", "/about"],
    ];
    return [
      ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/p/:slug.html", destination: "/p/:slug", permanent: true },
      { source: "/t/:slug.html", destination: "/t/:slug", permanent: true },
      { source: "/alumni/:path*", destination: "/players/previous", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
