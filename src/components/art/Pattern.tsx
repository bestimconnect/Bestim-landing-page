// Background patterns made of simple shapes. Absolute, decorative, sits behind the section content.
// Parent needs `relative` (and usually overflow-hidden). Colour comes from currentColor.
type Kind = "dots" | "grid" | "rings" | "ticks";

export function Pattern({ kind, className = "" }: { kind: Kind; className?: string }) {
  const id = `pat-${kind}`;
  return (
    <svg aria-hidden className={`pointer-events-none absolute inset-0 -z-10 size-full ${className}`}>
      <defs>
        {kind === "dots" && (
          <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.6" fill="currentColor" />
          </pattern>
        )}
        {kind === "grid" && (
          <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        )}
        {kind === "ticks" && (
          <pattern id={id} width="16" height="40" patternUnits="userSpaceOnUse">
            <path d="M2 40V28M10 40V34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </pattern>
        )}
        {kind === "rings" && (
          <pattern id={id} width="160" height="160" patternUnits="userSpaceOnUse">
            <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="80" cy="80" r="46" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="80" cy="80" r="22" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
