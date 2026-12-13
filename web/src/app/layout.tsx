import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import { SearchProvider } from "@/components/search-provider";
import { SiteFooter } from "@/components/site-footer";
import { ThemeProvider } from "@/components/theme-provider";
import { getGeneratedAt } from "@/lib/data";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: where every big leaguer stands`, template: `%s · ${SITE_NAME}` },
  description:
    "Service time estimates for every major league player: arbitration, Super Two and free agency, down to the day. Not an official MLB or MLBPA figure.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}>
      <body className="relative flex min-h-full flex-col font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SearchProvider>
            {children}
            <SiteFooter generatedAt={getGeneratedAt()} />
          </SearchProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
