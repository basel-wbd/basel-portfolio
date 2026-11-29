import { ScrollReveal } from "@/components/ScrollReveal";
import type { Item } from "@/lib/content";
import { ItemBody, ItemLink, ItemMetrics, ItemTags } from "../ItemParts";

// An archive plate: the year as a catalogue mark on the left, the entry on the right.
export function Feature({ items }: { items: Item[] }) {
  return (
    <div>
      {items.map((item) => (
        <ScrollReveal key={item.slug}>
          <article className="grid md:grid-cols-12 gap-6 md:gap-12 border-t border-[var(--border)] py-12 md:py-20">
            <div className="md:col-span-3">
              {item.date && (
                <p className="font-display text-4xl md:text-5xl text-[var(--text-muted)] tabular-nums">
                  {item.date}
                </p>
              )}
              <div className="mt-4">
                <ItemTags tags={item.tags} />
              </div>
            </div>

            <div className="md:col-span-9 lg:col-span-8">
              <h3 className="font-display text-[2rem] md:text-5xl leading-[1.08] tracking-tight text-balance">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="text-sm text-[var(--text-muted)] mt-4">{item.subtitle}</p>
              )}
              <div className="mt-6">
                <ItemMetrics metrics={item.metrics} />
              </div>
              <ItemBody html={item.html} className="mt-10 max-w-[65ch]" />
              {item.link && (
                <div className="mt-6">
                  <ItemLink link={item.link} />
                </div>
              )}
            </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}
