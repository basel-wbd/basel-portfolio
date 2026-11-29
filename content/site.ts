// ─────────────────────────────────────────────────────────────
//  site.ts — one-off page content (meta, hero, about, contact).
//  Collections (projects, skills, ...) live in content/<section>/*.md
//  and are ordered by content/sections.config.ts.
// ─────────────────────────────────────────────────────────────

// ── Meta ──────────────────────────────────────────────────────
export const meta = {
	name: "Basel BaderEddin",
	title: "Industrial Engineering · RIT Dubai",
	tagline:
		"Industrial engineering student working at the intersection of operations, finance, and systems.",
	location: "Dubai, UAE",
	email: "bb4541@rit.edu",
	linkedin: "https://www.linkedin.com/in/basel-bader-eddin-a9bb02219/",
	github: "https://github.com/basel-wbd", // leave empty to hide
	resumePdfPath: "/Basel_BaderEddin_CV.pdf", // file lives in /public
	siteUrl: "https://baselbadereddin.vercel.app", // for OG tags
};

// ── Hero ──────────────────────────────────────────────────────
export const hero = {
	eyebrow: "Industrial Engineering · RIT Dubai",
	// The story is this sentence, one beat per line. Beats with an href link to a chapter.
	story: [
		{ text: "I turn ambiguous problems into structured systems —" },
		{ text: "managing real budgets,", href: "#leadership" },
		{ text: "winning case competitions,", href: "#engineering" },
		{ text: "and shipping work for paying clients.", href: "#web" },
	] as { text: string; href?: string }[],
	proof: ["CGPA 3.79", "Dean's List", "SAT 1550"],
	facts: [
		{ label: "Focus", value: "Operations research · Quantitative finance · Systems engineering · Consulting" },
		{ label: "Currently", value: "Finance Director, RIT Dubai Student Government" },
		{ label: "Based in", value: "Dubai, UAE" },
	],
};

// ── About ─────────────────────────────────────────────────────
export const about = {
	paragraphs: [
		"I'm a second-year Industrial Engineering student at RIT Dubai. The five-year B.S. includes a mandatory co-op year and an economics immersion — a combination of systems modelling, statistics, and economics that points directly at the work I want to do: operations research, quantitative finance, systems engineering, and consulting.",
		"Outside the classroom I manage money and people. Alongside student government, I'm Finance Coordinator for RITMUN, and I've trained 100+ Model UN delegates, chaired the ILO committee at RITMUN 2025 and AUDMUN 2026, and won Best Delegate three times.",
	],
};

// ── Education ─────────────────────────────────────────────────
export const education = {
	degree: "B.S. Industrial Engineering",
	institution: "Rochester Institute of Technology — Dubai",
	period: "Expected May 2030",
	facts: [
		{ label: "CGPA", value: "3.79 / 4.0" },
		{ label: "Dean's List", value: "2025 – present" },
		{ label: "SAT", value: "1550" },
		{ label: "A-Levels", value: "3 A grades" },
		{ label: "High school GPA", value: "4.0" },
	],
	coursework: [
		"Engineering Design",
		"Calculus III",
		"Probability & Statistics",
		"Engineering Economy",
		"Programming",
	],
};

// ── Contact ───────────────────────────────────────────────────
export const contact = {
	heading: "Let's talk.",
	body: "I'm open to co-op and internship conversations in operations, finance, systems engineering, and consulting. Email is the fastest way to reach me.",
};
