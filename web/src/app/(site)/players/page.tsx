import type { Metadata } from "next";

import { PlayerListPage } from "@/components/player-list-page";
import { getView } from "@/lib/views";

export const metadata: Metadata = { title: "Every 40-man player" };

export default function PlayersPage() {
  return <PlayerListPage view={getView("all")!} />;
}
