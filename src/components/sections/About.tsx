import { SectionShell } from "@/components/ui/SectionShell";
import { about, education } from "../../../content/site";

export function About({ offset = false }: { offset?: boolean }) {
  return (
    <SectionShell id="about" title="Background." offset={offset}>
      <div className="md:ml-[25%]">
        <div className="space-y-6 max-w-[65ch]">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-xl font-medium tracking-tight">{education.degree}</h3>
          <p className="text-sm text-[var(--text-muted)] mt-2">
            {education.institution} · {education.period}
          </p>

          <dl className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)] max-w-md">
            {education.facts.map((f) => (
              <div key={f.label} className="flex justify-between gap-6 py-3.5 text-sm">
                <dt className="text-[var(--text-muted)]">{f.label}</dt>
                <dd className="text-right tabular-nums">{f.value}</dd>
              </div>
            ))}
          </dl>

          <p className="text-sm text-[var(--text-muted)] leading-relaxed mt-6 max-w-[65ch]">
            <span className="text-[var(--text)]">Coursework: </span>
            {education.coursework.join(", ")}
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
