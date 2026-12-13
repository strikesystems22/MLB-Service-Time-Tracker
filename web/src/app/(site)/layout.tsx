import { Header } from "@/components/header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden" aria-hidden="true">
        <div className="glow absolute -top-40 left-[12%] size-[420px] rounded-full bg-brand/15 blur-[110px] dark:bg-brand/10" />
        <div className="absolute -top-24 right-[8%] size-[360px] rounded-full bg-sky-400/10 blur-[110px] dark:bg-sky-500/5" />
      </div>
      <main className="page-in relative flex flex-1 flex-col">{children}</main>
    </>
  );
}
