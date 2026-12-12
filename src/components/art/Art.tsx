// Placeholder for an illustration the founder is drawing. Replace the body with
// <Image src={`/art/${name}.svg`} .../> once public/art/<name>.svg exists (names: hero, p1..p6, fleets).
export function Art({ name, className = "" }: { name: string; className?: string }) {
  return (
    <div aria-hidden className={`grid place-items-center rounded-item border-2 border-dashed border-ink/30 text-sm font-semibold text-muted ${className}`}>
      <span dir="ltr">art/{name}.svg</span>
    </div>
  );
}
