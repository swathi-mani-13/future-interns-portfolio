import { useRevealOnce } from '../hooks/useRevealOnce';

export function FourPointStar({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 text-[var(--ink)] ${className}`}
    >
      <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
    </svg>
  );
}

export function SectionHeading({ children }) {
  const headingRef = useRevealOnce();

  return (
    <div className="flex items-center gap-3">
      <FourPointStar className="h-4 w-4" />
      <h2
        ref={headingRef}
        className="reveal-heading font-display text-2xl font-medium tracking-tight text-[var(--ink)] uppercase sm:text-3xl"
      >
        {children}
      </h2>
      <div className="h-[1px] flex-1 bg-[var(--rule-strong)]" />
    </div>
  );
}
