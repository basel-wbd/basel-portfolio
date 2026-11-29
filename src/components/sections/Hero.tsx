import { ArrowUpRight, Download } from "lucide-react";
import { Marquee } from "@/components/story/Marquee";
import { meta, hero } from "../../../content/site";

const underline =
  "underline underline-offset-[6px] decoration-[var(--text-muted)] hover:decoration-[var(--accent)] hover:text-[var(--accent)] transition-colors";

export function Hero() {
  const focus = hero.facts.find((f) => f.label === "Focus")?.value.split(" · ") ?? [];
  const facts = hero.facts.filter((f) => f.label !== "Focus");

  return (
    <section id="hero" className="min-h-[calc(100svh-6rem)] flex flex-col justify-between">
      <div className="pt-10 md:pt-16">
        <h1 className="font-display text-[3.5rem] sm:text-8xl lg:text-[6rem] leading-[0.92] tracking-tight">
          <span className="block hero-in" style={{ animationDelay: "0ms" }}>
            Basel
          </span>
          <span className="block md:pl-[18%] hero-in" style={{ animationDelay: "140ms" }}>
            BaderEddin
          </span>
        </h1>

        <div className="hero-in mt-10 md:mt-12" style={{ animationDelay: "380ms" }}>
          <p className="text-sm text-[var(--text-muted)]">
            {hero.eyebrow} / {hero.proof.join(" / ")}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-8 text-sm">
            {meta.resumePdfPath && (
              <a href={meta.resumePdfPath} download className={`inline-flex items-center min-h-11 gap-2 ${underline}`}>
                <Download size={14} strokeWidth={1.5} />
                Download CV
              </a>
            )}
            <a href={`mailto:${meta.email}`} className={`inline-flex items-center min-h-11 gap-1 ${underline}`}>
              Email <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
            {meta.linkedin && (
              <a
                href={meta.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center min-h-11 gap-1 ${underline}`}
              >
                LinkedIn <ArrowUpRight size={14} strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="mt-14">
        <Marquee items={focus} />
      </div>

      <dl className="mt-2 grid sm:grid-cols-2 gap-6 text-sm">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mb-1.5">
              {f.label}
            </dt>
            <dd className="leading-relaxed">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
