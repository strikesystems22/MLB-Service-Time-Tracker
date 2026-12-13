export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="13.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M8 6c3.4 3 5 6.3 5 10s-1.6 7-5 10M24 6c-3.4 3-5 6.3-5 10s1.6 7 5 10"
        fill="none"
        stroke="var(--brand)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
