// The lockout day count, in Eastern time, following docs/lockout.js on the
// old site: day 1 is lockout_start itself, and the count stops at lockout_end.
// Zero and negative counts are never shown.

export type LockoutInput = {
  cba_expires: string;
  cba_expires_at: string;
  lockout_start: string | null;
  lockout_end: string | null;
};

export type LockoutState =
  | { kind: "lockout"; day: number }
  | { kind: "lockout_ended"; day: number }
  | { kind: "none" };

function etDate(now: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  return parts; // en-CA formats as YYYY-MM-DD
}

function daysBetween(a: string, b: string): number {
  const toUTC = (s: string) => Date.UTC(Number(s.slice(0, 4)), Number(s.slice(5, 7)) - 1, Number(s.slice(8, 10)));
  return Math.round((toUTC(b) - toUTC(a)) / 86400000);
}

export function lockoutState(data: LockoutInput | null, now: Date = new Date()): LockoutState {
  if (!data?.lockout_start) return { kind: "none" };
  const today = etDate(now);
  if (data.lockout_start > today) return { kind: "none" };
  if (data.lockout_end && today > data.lockout_end) {
    return { kind: "lockout_ended", day: daysBetween(data.lockout_start, data.lockout_end) + 1 };
  }
  let day = daysBetween(data.lockout_start, today) + 1;
  if (data.lockout_end) day = Math.min(day, daysBetween(data.lockout_start, data.lockout_end) + 1);
  return day >= 1 ? { kind: "lockout", day } : { kind: "none" };
}
