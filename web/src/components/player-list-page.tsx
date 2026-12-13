import { PageIntro } from "@/components/page-intro";
import { PlayersTable } from "@/components/players-table";
import { ViewTabs } from "@/components/view-tabs";
import { getRules } from "@/lib/data";
import { toRow, type View } from "@/lib/views";

export function PlayerListPage({ view }: { view: View }) {
  const rules = getRules();
  const rows = view.players().map((p) => toRow(p, rules));
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <PageIntro eyebrow={view.eyebrow} title={view.title}>
        {view.intro}
      </PageIntro>
      <ViewTabs current={view.slug} />
      <PlayersTable rows={rows} />
    </div>
  );
}
