/**
 * Chappe's prompt: a chevron jointed like the telegraph's arms, and a cursor
 * that carries the signal colour.
 */
export function Logo({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3.5"
      aria-hidden="true"
      className="logo"
    >
      <path d="M4.5 5.75 11 11.75l-6.5 6" stroke="currentColor" />
      <path d="M13 18.25h6.5" stroke="var(--signal)" />
    </svg>
  );
}
