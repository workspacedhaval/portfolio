"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { animate, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface ProjectSlide {
  id: string;
  title: string;
  /** Server-rendered card. */
  card: ReactNode;
}

/** Mouse travel (px) before a press counts as a drag instead of a click. */
const DRAG_THRESHOLD = 6;
/** Travel (px) or speed (px/ms) that moves on to the next slide when a drag ends. */
const SWIPE_DISTANCE = 70;
const SWIPE_SPEED = 0.35;

/** One slide. Its depth follows the scroll position directly, so it tracks a finger as well as the arrows. */
function Slide({
  slide,
  index,
  count,
  active,
  progress,
}: {
  slide: ProjectSlide;
  index: number;
  count: number;
  active: boolean;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  /** 0 when centred, 1 when a full slide away. */
  const away = useTransform(progress, (p) => Math.min(Math.abs(p * (count - 1) - index), 1));
  const opacity = useTransform(away, (d) => 1 - d * 0.6);
  const scale = useTransform(away, (d) => (reduce ? 1 : 1 - d * 0.07));

  return (
    <m.div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}: ${slide.title}`}
      data-slide={index}
      data-active={active}
      style={{ opacity, scale }}
      className="project-slide group/slide w-[var(--slide)] shrink-0 snap-center"
    >
      {slide.card}
    </m.div>
  );
}

/**
 * Horizontal project slider on a native scroll-snap track, so touch swiping,
 * trackpads and momentum are the browser's own. Motion drives the arrow, key
 * and mouse-drag transitions and the depth of neighbouring cards.
 */
export function ProjectSlider({ slides }: { slides: ProjectSlide[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<{ stop: () => void } | null>(null);
  /** Where a running transition is heading, so quick repeated presses add up. */
  const headingRef = useRef(0);
  const drag = useRef({ pressed: false, moved: false, startX: 0, startLeft: 0, startIndex: 0, lastX: 0, lastTime: 0, speed: 0 });
  const [active, setActive] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const reduce = useReducedMotion();

  const last = slides.length - 1;
  const { scrollXProgress } = useScroll({ container: trackRef });
  useMotionValueEvent(scrollXProgress, "change", (p) => setActive(Math.round(p * last)));

  /** Ends a running transition and gives scrolling back to the browser. */
  const release = () => {
    motionRef.current?.stop();
    motionRef.current = null;
    if (trackRef.current) trackRef.current.style.scrollSnapType = "";
  };
  const current = () => (motionRef.current ? headingRef.current : active);
  useEffect(() => () => motionRef.current?.stop(), []);

  const goTo = (target: number) => {
    const track = trackRef.current;
    if (!track || last < 1) return;
    const index = Math.min(Math.max(target, 0), last);
    const left = ((track.scrollWidth - track.clientWidth) * index) / last;
    release();
    headingRef.current = index;
    setAnnouncement(`${slides[index].title}, ${index + 1} of ${slides.length}`);
    if (reduce) {
      track.scrollLeft = left;
      return;
    }
    // Snapping would fight a scripted scroll, so it is off until the card has landed.
    track.style.scrollSnapType = "none";
    motionRef.current = animate(track.scrollLeft, left, {
      duration: 0.75,
      ease: EASE_PREMIUM,
      onUpdate: (value) => {
        track.scrollLeft = value;
      },
      onComplete: () => {
        motionRef.current = null;
        track.style.scrollSnapType = "";
      },
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const targets: Record<string, number> = { ArrowLeft: current() - 1, ArrowRight: current() + 1, Home: 0, End: last };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const index = Math.min(Math.max(targets[event.key], 0), last);
    // If a card link has focus, take it along, so Enter always opens the visible project.
    const track = trackRef.current;
    if (track?.contains(document.activeElement) && document.activeElement !== track) {
      track.querySelector<HTMLAnchorElement>(`[data-slide="${index}"] a`)?.focus({ preventScroll: true });
    }
    goTo(index);
  };

  // ── Mouse drag. Touch and pen use native scrolling. ──────────
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    release();
    drag.current.moved = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      pressed: true,
      moved: false,
      startX: event.clientX,
      startLeft: event.currentTarget.scrollLeft,
      startIndex: active,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      speed: 0,
    };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.pressed) return;
    const track = event.currentTarget;
    const travel = event.clientX - d.startX;
    if (!d.moved) {
      if (event.buttons === 0) {
        d.pressed = false; // released outside the track
        return;
      }
      if (Math.abs(travel) < DRAG_THRESHOLD) return;
      d.moved = true;
      track.setPointerCapture(event.pointerId);
      track.style.scrollSnapType = "none";
    }
    const elapsed = event.timeStamp - d.lastTime;
    if (elapsed > 0) d.speed = (event.clientX - d.lastX) / elapsed;
    d.lastX = event.clientX;
    d.lastTime = event.timeStamp;
    track.scrollLeft = d.startLeft - travel;
  };
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.pressed) return;
    d.pressed = false;
    if (!d.moved) return;
    const travel = event.clientX - d.startX;
    const speed = event.timeStamp - d.lastTime > 80 ? 0 : d.speed; // paused before letting go
    let index = active;
    if (index === d.startIndex && (Math.abs(travel) > SWIPE_DISTANCE || Math.abs(speed) > SWIPE_SPEED)) {
      index += travel < 0 ? 1 : -1;
    }
    goTo(index);
  };

  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (event.detail === 0) return; // keyboard activation always follows the link
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
      return;
    }
    // A click on a neighbour's edge brings it forward; a click on the centred card opens it.
    const slide = (event.target as HTMLElement).closest<HTMLElement>("[data-slide]");
    const index = Number(slide?.dataset.slide ?? active);
    if (index !== active) {
      event.preventDefault();
      event.stopPropagation();
      goTo(index);
    }
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Projects"
      onKeyDown={onKeyDown}
      className="project-slider"
    >
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onWheel={(event) => {
          if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) release();
        }}
        onDragStart={(event) => event.preventDefault()}
        className="project-track relative flex cursor-grab snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain py-10 select-none active:cursor-grabbing md:gap-5"
      >
        {slides.map((slide, index) => (
          <Slide
            key={slide.id}
            slide={slide}
            index={index}
            count={slides.length}
            active={index === active}
            progress={scrollXProgress}
          />
        ))}
      </div>

      {/* Controls line up with the centred card */}
      <div className="project-controls mx-auto flex items-center justify-between gap-3">
        <p aria-hidden className="hidden font-mono text-sm text-muted-foreground tabular-nums sm:block">
          <span className="text-foreground">{String(active + 1).padStart(2, "0")}</span> /{" "}
          {String(slides.length).padStart(2, "0")}
        </p>

        <div className="flex flex-1 sm:justify-center">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to ${slide.title}`}
              aria-current={index === active ? "true" : undefined}
              className="group/dot flex h-11 w-6 items-center px-0.5 sm:w-10 sm:px-1"
            >
              <span className="relative block h-0.5 w-full overflow-hidden bg-line-strong transition-colors group-hover/dot:bg-muted-foreground">
                <span
                  className={cn(
                    "absolute inset-0 origin-left bg-primary transition-transform duration-500 ease-[var(--ease-premium)]",
                    index === active ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </span>
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {[
            { label: "Previous project", step: -1, Icon: ArrowLeft, atEnd: active === 0 },
            { label: "Next project", step: 1, Icon: ArrowRight, atEnd: active === last },
          ].map(({ label, step, Icon, atEnd }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-disabled={atEnd}
              onClick={() => {
                if (!atEnd) goTo(current() + step);
              }}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 hover:border-primary hover:text-primary aria-disabled:cursor-default aria-disabled:border-line aria-disabled:text-muted-foreground/50"
            >
              <Icon aria-hidden className="size-4" />
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
