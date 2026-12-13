import Link from "next/link";

import { MilestoneTrack } from "@/components/milestone-track";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";

export function ReadIt({
  example,
  fullYearDays,
  labels,
}: {
  example: { st: string; years: number; days: number; frac: number; summary: string };
  fullYearDays: number;
  labels: { start: string; middle: string; end: string };
}) {
  const [whole, extra] = example.st.split(".");
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pt-20 pb-10 sm:px-6 lg:px-8">
      <Reveal className="flex max-w-2xl flex-col gap-2.5">
        <span className="font-mono text-xs tracking-widest text-brand-strong uppercase">Read it in five seconds</span>
        <h2 className="text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-[44px]">
          One number tells you where a career stands
        </h2>
      </Reveal>
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
        <Card className="h-full gap-7 rounded-2xl p-8 transition-transform duration-300 hover:-translate-y-1 sm:p-9">
          <span className="text-[13px] font-semibold text-muted-foreground">1. Split the number at the dot</span>
          <div className="flex items-end justify-center gap-1 font-mono text-[88px] leading-[0.9] font-bold tracking-tighter tabular sm:text-[112px]">
            <span>{whole}</span>
            <span className="text-muted-foreground/40">.</span>
            <span className="text-brand">{extra}</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1 border-t-[3px] border-foreground pt-3">
              <span className="font-bold">
                {example.years} full {example.years === 1 ? "year" : "years"}
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground">
                Each year is {fullYearDays} days on a big league roster or injured list.
              </span>
            </div>
            <div className="flex flex-col gap-1 border-t-[3px] border-brand pt-3">
              <span className="font-bold">{example.days} extra days</span>
              <span className="text-sm leading-relaxed text-muted-foreground">
                Days toward the next year. It is not a decimal.
              </span>
            </div>
          </div>
        </Card>
        </Reveal>
        <Reveal delay={120}>
        <Card className="h-full gap-7 rounded-2xl p-8 transition-transform duration-300 hover:-translate-y-1 sm:p-9">
          <span className="text-[13px] font-semibold text-muted-foreground">2. See which line it has crossed</span>
          <MilestoneTrack frac={example.frac} labels={labels} className="mx-1.5 mt-2" />
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1">
              <span className="font-bold">Debut</span>
              <span className="text-sm leading-relaxed text-muted-foreground">The clock starts on his first day in the majors.</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bold">Arbitration</span>
              <span className="text-sm leading-relaxed text-muted-foreground">
                He can go to a hearing over his salary. Super Twos get there a year early.
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bold">Free agency</span>
              <span className="text-sm leading-relaxed text-muted-foreground">He can sign with any club once his contract ends.</span>
            </div>
          </div>
        </Card>
        </Reveal>
      </div>
      <p className="text-base text-muted-foreground">
        So <strong className="font-mono text-foreground">{example.st}</strong> {example.summary}{" "}
        <Link href="/learn/service-time" className="font-semibold text-foreground underline underline-offset-4">
          More on how service time works
        </Link>
      </p>
    </section>
  );
}
