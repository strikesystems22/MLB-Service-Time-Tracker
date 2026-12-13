import Link from "next/link";
import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  children,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  crumbs?: { href?: string; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      {crumbs && (
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[13px] text-muted-foreground">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {c.href ? (
                <Link href={c.href} className="hover:text-foreground">
                  {c.label}
                </Link>
              ) : (
                <span className="text-foreground">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}
      {eyebrow && <span className="font-mono text-xs tracking-widest text-brand-strong uppercase">{eyebrow}</span>}
      <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h1>
      {children && <div className="max-w-2xl text-base leading-relaxed text-muted-foreground">{children}</div>}
    </div>
  );
}
