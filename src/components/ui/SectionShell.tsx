// A chapter: registration marks, a large title, then the content full width.
export function SectionShell({
  id,
  title,
  offset = false,
  children,
}: {
  id: string;
  title: string;
  offset?: boolean; // indent the title to vary the rhythm between chapters
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="chapter relative border-t border-[var(--border)] pt-10 md:pt-14">
      <h2
        className={`font-display text-[3.25rem] sm:text-7xl lg:text-[6rem] leading-[0.95] tracking-tight ${
          offset ? "md:pl-[18%]" : ""
        }`}
      >
        {title}
      </h2>
      <div className="mt-12 md:mt-20">{children}</div>
    </section>
  );
}
