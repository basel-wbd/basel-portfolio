import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Prologue } from "@/components/story/Prologue";
import { Section } from "@/components/blocks/Section";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { loadSections } from "@/lib/content";
import { hero } from "../../content/site";

export default function Home() {
  const sections = loadSections();
  const navLinks = [
    ...sections.map((s) => ({ label: s.config.title, href: `#${s.config.id}` })),
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only fixed top-3 left-3 z-[60] bg-[var(--text)] text-[var(--bg)] px-4 py-2 text-sm"
      >
        Skip to content
      </a>
      <Navbar links={navLinks} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Container className="pt-24">
          <Hero />
        </Container>
        <Container>
          <Prologue beats={hero.story} />
        </Container>
        <Container className="pb-32 space-y-32 md:space-y-48">
          {sections.map((s, i) => (
            <Section key={s.config.id} section={s} index={i} />
          ))}
          <ScrollReveal>
            <About offset={sections.length % 2 === 1} />
          </ScrollReveal>
          <ScrollReveal>
            <Contact offset={(sections.length + 1) % 2 === 1} />
          </ScrollReveal>
        </Container>
      </main>
      <Footer />
    </>
  );
}
