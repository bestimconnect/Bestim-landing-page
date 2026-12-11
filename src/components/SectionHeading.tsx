// Eyebrow (a green dot + label) and a big heading, used by every home section.
export function SectionHeading({
  eyebrow,
  title,
  body,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 max-w-[15em] text-balance text-[2rem] leading-[1.2] font-extrabold md:text-[3.25rem] rtl:leading-[1.35]">
        {title}
      </h2>
      {body && <p className="mt-4 max-w-[30em] text-lg leading-8 text-muted md:text-xl">{body}</p>}
    </div>
  );
}

export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-2 text-sm font-bold">
      <span aria-hidden className="size-2 rounded-full bg-ok" />
      {children}
    </p>
  );
}
