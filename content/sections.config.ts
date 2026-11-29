// The only registry of collection sections.
// Array order = page order = nav order.
// Add a section: one entry here + a folder content/<folder>/ with .md files.
// A section with no (non-draft) items hides itself everywhere.

export type Layout = "feature" | "grid" | "list";

export interface SectionConfig {
	id: string; // anchor id, e.g. #engineering
	title: string; // heading and nav label
	folder: string; // directory under content/
	layout: Layout;
	hidden?: boolean; // force-hide without deleting files
}

export const sectionsConfig: SectionConfig[] = [
	{ id: "leadership", title: "Leadership", folder: "leadership", layout: "feature" },
	{ id: "engineering", title: "Engineering", folder: "engineering", layout: "feature" },
	{ id: "web", title: "Web", folder: "web", layout: "feature" },
	{ id: "mun", title: "Model UN & Speaking", folder: "mun", layout: "list" },
	{ id: "writing", title: "Writing", folder: "writing", layout: "list" },
	{ id: "music", title: "Music", folder: "music", layout: "grid" },
	{ id: "books", title: "Books", folder: "books", layout: "grid" },
	{ id: "skills", title: "Skills", folder: "skills", layout: "grid" },
];
