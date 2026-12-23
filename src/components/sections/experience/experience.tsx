import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SplitWords } from "@/components/motion/split-words";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { TimelineTrack } from "@/components/sections/experience/timeline-track";
import { experiences } from "@/data/experience";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-28 md:py-44">
      <Container>
        <SectionLabel index="03" label="Experience" />
        <h2
          id="experience-title"
          className="mt-14 font-display text-[clamp(2.4rem,5.6vw,5rem)] leading-[0.98] font-light tracking-[-0.04em] md:mt-20"
        >
          <SplitWords segments={[{ text: "Where I've been" }, { text: "building.", accent: true }]} />
        </h2>

        <div className="relative mt-16 md:mt-24">
          <TimelineTrack className="left-0" />
          <ol className="space-y-20 md:space-y-32">
            {experiences.map((item) => {
              const current = item.end === null;
              const startYear = item.startIso.slice(0, 4);
              return (
                <li key={item.id} className="relative grid gap-10 pl-8 md:grid-cols-12 md:gap-8 md:pl-14">
                  {/* Node on the rail */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-3 left-0 size-2.5 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_14px_3px_var(--glow)] md:top-6",
                      current && "animate-pulse-dot"
                    )}
                  />

                  <Reveal className="md:col-span-5">
                    <p
                      aria-hidden
                      className={cn(
                        "font-display text-[clamp(4.5rem,11vw,9rem)] leading-[0.8] font-extralight tracking-[-0.06em]",
                        current ? "text-foreground" : "text-outline"
                      )}
                    >
                      {startYear}
                    </p>
                    <p className="meta mt-5 text-foreground/80">
                      <time dateTime={item.startIso}>{item.start}</time>
                      <span className="mx-2 text-primary">→</span>
                      {current ? (
                        <span className="text-primary">Present</span>
                      ) : (
                        <time dateTime={item.endIso ?? undefined}>{item.end}</time>
                      )}
                    </p>
                    <h3 className="mt-6 font-display text-[1.9rem] leading-tight font-normal tracking-[-0.025em]">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 text-muted-foreground">
                      <span className="text-foreground/90">{item.company}</span> · {item.location}
                    </p>
                  </Reveal>

                  <div className="md:col-span-7 md:pt-4">
                    {item.groups.map((group) => (
                      <div key={group.heading}>
                        <Reveal y={12}>
                          <h4 className="meta text-primary">{group.heading}</h4>
                        </Reveal>
                        <RevealGroup as="ul" stagger={0.05} className="mt-5 grid gap-x-10 sm:grid-cols-2">
                          {group.points.map((point, index) => (
                            <RevealItem
                              as="li"
                              key={point}
                              className="flex gap-4 border-t border-line py-4 text-[0.95rem] leading-relaxed text-foreground/85"
                            >
                              <span className="pt-1 font-mono text-[0.6rem] text-muted-foreground">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              {point}
                            </RevealItem>
                          ))}
                        </RevealGroup>
                      </div>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
