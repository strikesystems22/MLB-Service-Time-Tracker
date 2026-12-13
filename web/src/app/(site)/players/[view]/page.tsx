import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PlayerListPage } from "@/components/player-list-page";
import { getView, getViews } from "@/lib/views";

export const dynamicParams = false;

export function generateStaticParams() {
  return getViews()
    .filter((v) => v.slug !== "all")
    .map((v) => ({ view: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/players/[view]">): Promise<Metadata> {
  const { view } = await params;
  return { title: getView(view)?.title };
}

export default async function PlayerViewPage({ params }: PageProps<"/players/[view]">) {
  const { view } = await params;
  const v = getView(view);
  if (!v || v.slug === "all") notFound();
  return <PlayerListPage view={v} />;
}
