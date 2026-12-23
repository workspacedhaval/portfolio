import { SplitWords } from "@/components/motion/split-words";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { ProcessTimeline } from "@/components/sections/approach/process-timeline";
import { approachSteps } from "@/data/approach";

export function Approach() {
  return (
    // `clip`, not `hidden`: a hidden overflow would stop the drawing from sticking.
    <section id="approach" aria-labelledby="approach-title" className="relative overflow-x-clip py-28 md:py-40">
      <Container>
        <SectionLabel index="06" label="Process" />
        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-12 md:items-end">
          <h2
            id="approach-title"
            className="font-display text-[clamp(2.4rem,5.6vw,5rem)] leading-[0.98] font-light tracking-[-0.04em] md:col-span-7"
          >
            <SplitWords segments={[{ text: "How I" }, { text: "work.", accent: true }]} />
          </h2>
          <p className="max-w-sm leading-relaxed text-muted-foreground md:col-span-4 md:col-start-9">
            Five stages, from the first conversation to running in production.
          </p>
        </div>
        <ProcessTimeline steps={approachSteps} />
      </Container>
    </section>
  );
}
