import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";

export function StatCard({ label, value, note, mono }: { label: string; value: ReactNode; note?: ReactNode; mono?: boolean }) {
  return (
    <Card className="gap-1.5 p-5">
      <span className="text-[13px] font-medium text-muted-foreground">{label}</span>
      <span className={mono ? "font-mono text-3xl font-semibold tabular" : "text-xl leading-snug font-semibold"}>{value}</span>
      {note && <span className="text-xs leading-relaxed text-muted-foreground">{note}</span>}
    </Card>
  );
}
