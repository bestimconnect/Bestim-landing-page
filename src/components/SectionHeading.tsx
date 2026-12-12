// A pill label and a centred heading, used by every section.
export function SectionHeading({ eyebrow, title, body, className = "" }: { eyebrow?: string; title: string; body?: string; className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mx-auto mt-5 max-w-[16em] text-balance text-[2rem] leading-[1.2] font-bold md:text-[3.25rem] rtl:leading-[1.4]">{title}</h2>
      {body && <p className="mx-auto mt-3 max-w-[30em] text-lg leading-8 text-muted">{body}</p>}
    </div>
  );
}

export function Eyebrow({ children }: { children: string }) {
  return <p className="inline-block rounded-full border border-line bg-card px-4 py-1.5 text-sm font-medium text-muted shadow-float">{children}</p>;
}
