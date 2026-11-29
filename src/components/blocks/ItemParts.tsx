import { ArrowUpRight } from "lucide-react";
import type { Item } from "@/lib/content";

export function ItemLink({ link }: { link: NonNullable<Item["link"]> }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center min-h-11 gap-1 text-sm text-[var(--accent)] underline underline-offset-[6px] decoration-[var(--text-muted)] hover:decoration-[var(--accent)] transition-colors"
    >
      {link.label}
      <ArrowUpRight
        size={14}
        strokeWidth={1.5}
        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

export function ItemTags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return <p className="text-xs text-[var(--text-muted)]">{tags.join("  /  ")}</p>;
}

export function ItemMetrics({ metrics }: { metrics: Item["metrics"] }) {
  if (metrics.length === 0) return null;
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
      {metrics.map((m) => (
        <div key={m.label} className="flex gap-2">
          <dd className="text-[var(--accent)]">{m.value}</dd>
          <dt className="text-[var(--text-muted)]">{m.label}</dt>
        </div>
      ))}
    </dl>
  );
}

export function ItemBody({ html, className = "" }: { html: string; className?: string }) {
  if (!html.trim()) return null;
  return <div className={`item-body ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
