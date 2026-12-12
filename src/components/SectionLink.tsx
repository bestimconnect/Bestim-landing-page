import Link from "next/link";

// A plain underlined text link, used for "see more" lines.
export function SectionLink({ href, children, external }: { href: string; children: string; external?: boolean }) {
  const cls = "inline-block border-b-2 border-ink pb-0.5 text-lg font-bold transition-opacity hover:opacity-70";
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={cls}>{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}
