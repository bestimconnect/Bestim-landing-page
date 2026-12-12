// A centred heading, used by every section.
export function SectionHeading({ title, body, className = "" }: { title: string; body?: string; className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="mx-auto max-w-[16em] text-balance text-[2rem] leading-[1.2] font-bold md:text-[3.25rem] rtl:leading-[1.4]">{title}</h2>
      {body && <p className="mx-auto mt-3 max-w-[30em] text-lg leading-8 text-muted">{body}</p>}
    </div>
  );
}
