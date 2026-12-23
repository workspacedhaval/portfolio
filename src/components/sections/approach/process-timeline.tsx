"use client";

import { useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SystemDrawing } from "@/components/sections/approach/system-drawing";
import type { ApproachStep } from "@/types";

/**
 * The process as a scroll-driven timeline. The step crossing the reading line
 * (60% down the viewport) is active, and the drawing shows the system at that
 * stage. Wide screens pin one drawing beside the steps; smaller ones give each
 * step its own, which moves on from the previous stage as the step is reached.
 */
export function ProcessTimeline({ steps }: { steps: ApproachStep[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // Slightly below the reading line, so the fill meets each marker as its step lights up.
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 64%", "end 64%"] });

  useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
      },
      { rootMargin: "-60% 0px -40% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-14 md:mt-20 lg:grid lg:grid-cols-2 lg:gap-16 xl:gap-24">
      <div className="hidden lg:block">
        <div className="sticky top-24">
          <Reveal>
            <SystemDrawing stage={active} className="mx-auto max-w-[calc(100svh-9rem)]" />
          </Reveal>
        </div>
      </div>

      <div className="relative">
        <div ref={railRef} aria-hidden className="absolute inset-y-0 left-1.5 w-px bg-line-strong">
          <m.div
            style={{ scaleY: scrollYProgress }}
            className="absolute inset-y-0 -left-px w-[3px] origin-top bg-primary motion-reduce:transform-none!"
          />
        </div>

        <ol ref={listRef}>
          {steps.map((step, index) => (
            <li
              key={step.number}
              data-active={index === active}
              data-reached={index <= active}
              className="group/step relative pb-20 pl-11 last:pb-4 md:pb-28 md:pl-16 lg:min-h-[58svh] lg:last:min-h-[44svh]"
            >
              <span
                aria-hidden
                className="absolute top-6 left-0 size-[13px] rounded-full border border-muted-foreground bg-background transition-[background-color,border-color,scale] duration-500 ease-[var(--ease-premium)] group-data-[active=true]/step:scale-[1.35] group-data-[reached=true]/step:border-primary group-data-[reached=true]/step:bg-primary md:top-9"
              />
              <RevealGroup className="md:grid md:grid-cols-[1fr_15rem] md:gap-10 lg:block">
                <div>
                  <RevealItem>
                    <span
                      aria-hidden
                      className="block font-serif text-[5rem] leading-[0.8] text-muted-foreground/45 italic transition-colors duration-700 group-data-[active=true]/step:text-primary md:text-[8rem]"
                    >
                      {step.number}
                    </span>
                  </RevealItem>
                  <RevealItem className="mt-6 md:mt-8">
                    <h3 className="font-display text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.95] font-light tracking-[-0.045em] text-muted-foreground transition-[color,translate] duration-700 ease-[var(--ease-premium)] group-hover/step:text-foreground group-data-[active=true]/step:text-foreground motion-safe:group-hover/step:translate-x-1.5">
                      {step.title}
                    </h3>
                  </RevealItem>
                  <RevealItem className="mt-4 md:mt-5">
                    <p className="max-w-sm text-lg leading-relaxed text-pretty text-muted-foreground transition-colors duration-700 group-data-[active=true]/step:text-foreground/85">
                      {step.description}
                    </p>
                  </RevealItem>
                </div>
                <RevealItem className="mt-8 max-w-56 md:mt-0 md:max-w-none lg:hidden">
                  <SystemDrawing compact stage={index <= active ? index : Math.max(index - 1, 0)} />
                </RevealItem>
              </RevealGroup>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
