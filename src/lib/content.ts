import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { sectionsConfig, type SectionConfig } from "../../content/sections.config";

export interface Metric {
	value: string;
	label: string;
}

export interface Item {
	slug: string;
	title: string;
	subtitle?: string;
	date?: string;
	order?: number;
	featured?: boolean;
	tags: string[];
	metrics: Metric[];
	image?: string;
	alt?: string; // required when image is set
	link?: { label: string; href: string };
	html: string; // rendered markdown body
}

export interface LoadedSection {
	config: SectionConfig;
	items: Item[];
}

const CONTENT_DIR = path.join(process.cwd(), "content");
const KNOWN = new Set([
	"title", "subtitle", "date", "order", "featured",
	"tags", "metrics", "image", "alt", "link", "draft",
]);

function toDateString(v: unknown): string | undefined {
	if (v == null) return undefined;
	if (v instanceof Date) return v.toISOString().slice(0, 10);
	return String(v);
}

// Item titles are h3, so body headings start at h4 to keep the outline in order.
function shiftHeadings(html: string): string {
	return html.replace(/<(\/?)h([1-4])(?=[\s>])/g, (_, slash, n) => `<${slash}h${Number(n) + 2}`);
}

function parseItem(file: string, folder: string): Item | null {
	const rel = `content/${folder}/${file}`;
	const { data, content } = matter(fs.readFileSync(path.join(CONTENT_DIR, folder, file), "utf8"));

	if (data.draft === true) return null;
	if (typeof data.title !== "string" || !data.title.trim()) {
		console.warn(`[content] ${rel}: missing "title", skipped`);
		return null;
	}
	if (data.image && !data.alt) console.warn(`[content] ${rel}: "image" without "alt" text`);
	for (const key of Object.keys(data)) {
		if (!KNOWN.has(key)) console.warn(`[content] ${rel}: unknown field "${key}"`);
	}

	return {
		slug: file.replace(/\.md$/, ""),
		title: data.title,
		subtitle: data.subtitle,
		date: toDateString(data.date),
		order: typeof data.order === "number" ? data.order : undefined,
		featured: data.featured === true,
		tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
		metrics: Array.isArray(data.metrics) ? data.metrics : [],
		image: data.image,
		alt: data.alt,
		link: data.link,
		html: shiftHeadings(marked.parse(content, { async: false }) as string),
	};
}

// Manual `order` first (ascending), then newest `date`, then filename.
function compare(a: Item, b: Item): number {
	if (a.order != null || b.order != null) {
		return (a.order ?? Infinity) - (b.order ?? Infinity);
	}
	if (a.date && b.date && a.date !== b.date) return a.date < b.date ? 1 : -1;
	return a.slug.localeCompare(b.slug);
}

export function loadSection(config: SectionConfig): LoadedSection {
	const dir = path.join(CONTENT_DIR, config.folder);
	const files = fs.existsSync(dir)
		? fs.readdirSync(dir).filter((f) => f.endsWith(".md"))
		: [];
	const items = files
		.map((f) => parseItem(f, config.folder))
		.filter((i): i is Item => i !== null)
		.sort(compare);
	return { config, items };
}

/** Configured sections that are visible and non-empty, in config order. */
export function loadSections(): LoadedSection[] {
	return sectionsConfig
		.filter((c) => !c.hidden)
		.map(loadSection)
		.filter((s) => s.items.length > 0);
}
