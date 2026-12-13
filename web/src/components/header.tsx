import { SiteHeader } from "@/components/site-header";
import { getLockoutStatus } from "@/lib/data";
import { lockoutState } from "@/lib/lockout";

export function Header({ tone = "default" }: { tone?: "hero" | "default" }) {
  const lockout = getLockoutStatus();
  const s = lockoutState(lockout);
  return <SiteHeader tone={tone} lockout={lockout} lockoutBuildDay={s.kind === "none" ? null : s.day} />;
}
