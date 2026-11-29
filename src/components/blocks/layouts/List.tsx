import { ScrollReveal } from "@/components/ScrollReveal";
import type { Item } from "@/lib/content";
import { ItemBody, ItemLink, ItemTags } from "../ItemParts";

export function List({ items }: { items: Item[] }) {
  return (
    <ul className="border-t border-[var(--border)]">
      {items.map((item) => (
        <li key={item.slug} className="border-b border-[var(--border)]">
          <ScrollReveal className="grid md:grid-cols-12 gap-3 md:gap-12 py-8">
            <div className="md:col-span-4">
              <h3 className="text-lg font-medium tracking-tight">{item.title}</h3>
              {(item.subtitle || item.date) && (
                <p className="text-sm text-[var(--text-muted)] mt-2">
                  {item.subtitle ?? item.date}
                </p>
              )}
            </div>
            <div className="md:col-span-8 space-y-4">
              <ItemBody html={item.html} className="text-[var(--text-muted)]" />
              <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
                <ItemTags tags={item.tags} />
                {item.link && <ItemLink link={item.link} />}
              </div>
            </div>
          </ScrollReveal>
        </li>
      ))}
    </ul>
  );
}
