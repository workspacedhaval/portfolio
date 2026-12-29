import { ArrowDownRight, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { StackOrrery } from "@/components/sections/hero/stack-orrery";

/** Staggered CSS entrance: no JS needed, so the LCP heading paints immediately. */
const rise = (step: number): CSSProperties => ({ animationDelay: `${0.15 + step * 0.09}s` });

const ringWord = "text-foreground transition-colors duration-300 hover:text-primary";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate min-h-[100svh] overflow-hidden">
      {/* Atmosphere: vignette + floor fade. The orrery provides all the light. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_80%_75%_at_74%_47%,#071413_0%,#040506_62%)] max-md:bg-[radial-gradient(ellipse_120%_60%_at_50%_28%,#071413_0%,#040506_65%)]"
      />
      {/* From tablets up the rings fade out as they pass behind the headline */}
      <StackOrrery className="absolute inset-0 -z-10 h-full w-full md:[mask-image:linear-gradient(to_right,transparent_34%,black_68%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent to-background" />

      <Container className="relative flex min-h-[100svh] flex-col justify-end pt-28 pb-14 md:pb-16">
        <div className="pt-[38svh] md:pt-0">
          <p className="meta flex animate-rise items-center gap-3 text-[0.65rem] text-primary" style={rise(0)}>
            <span className="size-1.5 animate-pulse-dot rounded-full bg-primary" />
            Available for exciting opportunities
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(2.75rem,6.2vw,5.6rem)] leading-[0.92] font-light tracking-[-0.045em] text-balance"
          >
            {/* Name and role lead the page's main heading for search engines; styled as a kicker so the headline keeps its weight. */}
            <span
              className="meta mb-5 block animate-rise text-[0.72rem] leading-relaxed font-normal text-pretty md:mb-6"
              style={rise(1)}
            >
              <span className="text-foreground">{siteConfig.name}</span>{" "}
              <span aria-hidden className="text-primary">
                /
              </span>{" "}
              Full Stack, React &amp; Next.js Developer
            </span>{" "}
            <span className="block animate-rise" style={rise(2)}>
              Building <span className="accent-serif text-primary">digital</span>
            </span>{" "}
            <span className="block animate-rise" style={rise(3)}>
              experiences that
            </span>{" "}
            <span className="block animate-rise" style={rise(4)}>
              make an <span className="accent-serif text-primary">impact.</span>
            </span>
          </h1>

          <p
            className="mt-8 max-w-md animate-rise text-lg leading-relaxed text-pretty text-muted-foreground"
            style={rise(5)}
          >
            I&apos;m Dhaval Parmar, a Full Stack Developer in Surat, India. I build web and mobile products end to end, with the{" "}
            {/* Pointing at a word lights up its ring in the orbit */}
            <span data-rings="0" className={ringWord}>
              frontend
            </span>
            ,{" "}
            <span data-rings="1" className={ringWord}>
              backend
            </span>{" "}
            and{" "}
            <span data-rings="2" className={ringWord}>
              data
            </span>{" "}
            working as one.
          </p>

          <div className="mt-9 flex animate-rise flex-wrap items-center gap-x-8 gap-y-4" style={rise(6)}>
            <a
              href="#projects"
              className="group inline-flex h-12 items-center gap-3 rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-[background-color,gap] duration-500 hover:gap-5 hover:bg-accent"
            >
              Explore my work
              <ArrowRight aria-hidden className="size-4" />
            </a>
            <a href="#contact" className="link-draw inline-flex min-h-11 items-center text-sm text-foreground">
              Let&apos;s connect
            </a>
          </div>
        </div>

        <a
          href="#about"
          className="meta group mt-14 hidden w-fit items-center gap-3 transition-colors hover:text-foreground md:inline-flex"
        >
          <span className="relative block h-px w-12 overflow-hidden bg-line-strong">
            <span className="absolute inset-0 -translate-x-full bg-primary transition-transform duration-700 group-hover:translate-x-0" />
          </span>
          Scroll to explore
          <ArrowDownRight aria-hidden className="size-3.5" />
        </a>
      </Container>
    </section>
  );
}
