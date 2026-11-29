import { ScrollReveal } from "@/components/ScrollReveal";
import type { Item } from "@/lib/content";
import { ItemBody, ItemLink, ItemTags } from "../ItemParts";

export function Grid({ items }: { items: Item[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] border-t border-[var(--border)]">
      {items.map((item, i) => (
        <ScrollReveal key={item.slug} delay={(i % 4) * 70}>
          <div className="h-full py-8 sm:pr-8 lg:border-r lg:border-[var(--border)] lg:last:border-r-0">
            {item.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.image} alt={item.alt ?? ""} className="w-full aspect-[4/5] object-cover mb-6" />
            )}
            <h3 className="text-lg font-medium tracking-tight">{item.title}</h3>
            {item.subtitle && (
              <p className="text-sm text-[var(--text-muted)] mt-2">{item.subtitle}</p>
            )}
            <ItemBody html={item.html} className="mt-5 text-[var(--text-muted)]" />
            <div className="mt-5 space-y-3">
              <ItemTags tags={item.tags} />
              {item.link && <ItemLink link={item.link} />}
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
