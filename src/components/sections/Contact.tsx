import { ArrowUpRight } from "lucide-react";
import { SectionShell } from "@/components/ui/SectionShell";
import { meta, contact } from "../../../content/site";

const linkClass =
  "group inline-flex items-center min-h-11 gap-1 text-sm underline underline-offset-[6px] decoration-[var(--text-muted)] hover:decoration-[var(--accent)] hover:text-[var(--accent)] transition-colors";

const Arrow = () => (
  <ArrowUpRight
    size={14}
    strokeWidth={1.5}
    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
  />
);

export function Contact({ offset = false }: { offset?: boolean }) {
  return (
    <SectionShell id="contact" title={contact.heading} offset={offset}>
      <div className="md:ml-[25%]">
        <p className="text-lg text-[var(--text-muted)] leading-relaxed max-w-[52ch] mb-10">
          {contact.body}
        </p>

        <a
          href={`mailto:${meta.email}`}
          className="inline-block font-light text-[1.75rem] sm:text-5xl tracking-tight underline underline-offset-[10px] decoration-[var(--text-muted)] hover:decoration-[var(--accent)] transition-colors mb-12 break-all"
        >
          {meta.email}
        </a>

        <div className="flex flex-wrap gap-x-8">
          {meta.linkedin && (
            <a href={meta.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn <Arrow />
            </a>
          )}
          {meta.github && (
            <a href={meta.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
              GitHub <Arrow />
            </a>
          )}
          {meta.resumePdfPath && (
            <a href={meta.resumePdfPath} download className={linkClass}>
              Download CV <Arrow />
            </a>
          )}
        </div>
      </div>
    </SectionShell>
  );
}
