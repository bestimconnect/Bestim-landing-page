// An odometer scale drawn as a divider: long tick every fifth. Pure SVG, scales with width.
export function Ticks({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 600 24" preserveAspectRatio="none" className={`h-5 w-full ${className}`}>
      {Array.from({ length: 61 }, (_, i) => (
        <line key={i} x1={i * 10} x2={i * 10} y1={24} y2={i % 5 ? 16 : 4} stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
