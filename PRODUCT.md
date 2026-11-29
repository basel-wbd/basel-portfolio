# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: recruiters and hiring managers** screening for co-op and internship roles in operations, finance, systems engineering, and consulting. Short first-pass attention; they need credible proof fast and a clear way to act.
- **Faculty and scholarship committees** evaluating academic standing and trajectory.
- **Creatively interested individuals** (creative direction and adjacent fields) who would respond to the creative side of the work.

## Product Purpose

Personal portfolio of Basel BaderEddin, a second-year B.S. Industrial Engineering student at RIT Dubai (expected May 2030, five-year program with a mandatory co-op year). It exists to win co-op and internship conversations and to serve as a living record of applied work as it grows. Success: a visitor finishes the page convinced of the owner's capability and either emails or downloads the CV.

## Positioning

A systems thinker and operator across domains: someone who runs real budgets, leads teams, and ships for paying clients, not only coursework. Quantitative ability and a creative-thinker side are supporting identities. The creative side is intended to become its own distinct area of the site, secondary to the systems-thinker/operator core.

## Operating Context

Evaluated on first pass by people comparing many candidates. Reached via the CV and LinkedIn. Content is expected to evolve as projects accrue.

## Capabilities and Constraints

- Next.js 14 (App Router), TypeScript, Tailwind CSS, deployed on Vercel.
- **All content lives in `content/siteData.ts`**, with per-section toggles. Content edits never require touching components.
- **Primary CTAs: CV PDF download (`/Basel_BaderEddin_CV.pdf`) and email.** LinkedIn and GitHub are secondary.
- Current sections: hero, highlights (case studies), skills, about, contact.
- Open decision: the creative area is not yet built and has no content. Its form and name are undecided.

## Brand Commitments

Name: Basel BaderEddin. Voice is first-person, plain, and outcome-focused.

## Evidence on Hand

Real and in `siteData.ts`: CGPA 3.79, Dean's List (both first-year semesters), SAT 1550; Finance Director of RIT Dubai Student Government managing a six-figure AED budget across ~30 clubs; Finance Coordinator for RITMUN; ILO committee chair (2025); Lucky Holiday Tourism freelance site (live, luckyholidaytourism.com); 1st place of six teams at the Odoo ERP/CRM case competition (Fall 2025); implied volatility surface plotter (Python, independent project).

Absent: testimonials, client quotes, and creative work samples. Do not fabricate them.

## Product Principles

1. Proof before claims: lead with concrete outcomes and real numbers.
2. A recruiter should reach the CV or email within seconds, from anywhere on the page.
3. Systems thinker and operator is the spine; every other identity (quant, creative) supports or sits alongside it, never competes with it.
4. Content is data: the site stays editable from one file.
5. Depth over volume: add work only when it is real.

## Accessibility & Inclusion

No product-specific requirement established. Default to WCAG 2.1 AA.
