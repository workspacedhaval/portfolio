import { ArrowDown } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SplitWords } from "@/components/motion/split-words";
import { StaggerItem, StaggerList } from "@/components/motion/stagger";
import { Untangle } from "@/components/sections/untangle";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { siteConfig } from "@/config/site";
import { aboutStory, principles } from "@/data/about";
import { experiences } from "@/data/experience";

export function About() {
  const [lead, ...rest] = aboutStory;

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-x-clip py-28 md:py-36">
      <Container>
        <SectionLabel index="01" label="Profile" />

        <h2
          id="about-title"
          className="mt-14 max-w-4xl font-display text-[clamp(2.4rem,5.6vw,5rem)] leading-[0.98] font-light tracking-[-0.04em] text-balance md:mt-20"
        >
          <SplitWords segments={[{ text: "I enjoy problems that need some" }, { text: "untangling.", accent: true }]} />
        </h2>

        <Untangle className="mt-12 md:mt-16" />

        <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-8">
          {/* The story */}
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-display text-[clamp(1.5rem,2.5vw,2.1rem)] leading-[1.3] font-light tracking-[-0.02em] text-pretty">
                {lead}
              </p>
            </Reveal>
            {rest.map((paragraph) => (
              <Reveal key={paragraph} delay={0.1}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          {/* The career in brief; the Experience section has the detail */}
          <div className="md:col-span-4 md:col-start-9">
            <RevealGroup as="ul" stagger={0.1} className="border-l border-line-strong pl-6 md:pl-8">
              {experiences.map((item) => (
                <RevealItem as="li" key={item.id} className="relative pb-8">
                  <span
                    aria-hidden
                    className={`absolute top-2 -left-6 size-[9px] -translate-x-1/2 rounded-full border border-primary md:-left-8 ${item.end ? "bg-background" : "bg-primary"}`}
                  />
                  <p className="text-sm text-muted-foreground">
                    {item.end ? `${item.start} to ${item.end}` : `Since ${item.start}`}
                  </p>
                  <p className="mt-1.5 font-display text-xl leading-tight tracking-[-0.02em]">{item.role}</p>
                  <p className="mt-1 text-muted-foreground">{item.company}</p>
                </RevealItem>
              ))}
              <RevealItem as="li" className="text-muted-foreground">
                <p>Based in {siteConfig.location}</p>
                <a
                  href="#experience"
                  className="link-draw mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-foreground"
                >
                  See my experience
                  <ArrowDown aria-hidden className="size-3.5 text-primary" />
                </a>
              </RevealItem>
            </RevealGroup>
          </div>
        </div>

        {/* Principles: the three threads, now straight */}
        <StaggerList label="What I care about" className="mt-20 grid gap-12 md:mt-28 md:grid-cols-3 md:gap-8">
          {principles.map((principle) => (
            <StaggerItem key={principle.title} className="group">
              <span aria-hidden className="relative block h-px bg-line-strong">
                <span className="absolute inset-0 origin-left scale-x-[0.12] bg-primary transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-x-100" />
              </span>
              <h3 className="mt-6 font-display text-[1.65rem] leading-[1.1] font-light tracking-[-0.03em] text-balance md:text-[clamp(1.5rem,2.3vw,2rem)]">
                {principle.title}
              </h3>
              <p className="mt-4 max-w-sm leading-relaxed text-pretty text-muted-foreground">{principle.description}</p>
            </StaggerItem>
          ))}
        </StaggerList>
      </Container>
    </section>
  );
}
