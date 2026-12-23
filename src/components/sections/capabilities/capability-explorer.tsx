"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { StaggerItem, StaggerList } from "@/components/motion/stagger";
import { StackDiagram } from "@/components/sections/capabilities/stack-diagram";

export interface CapabilityPanel {
  id: string;
  /** Server-rendered content. It reacts to `group/capability` and `data-active`. */
  content: ReactNode;
}

/**
 * Heading and stack diagram on one side, capabilities on the other. Pointing at
 * or tabbing to a capability makes it active; on touch screens it is the one
 * nearest the middle of the screen. The first is active to begin with.
 */
export function CapabilityExplorer({ heading, panels }: { heading: ReactNode; panels: CapabilityPanel[] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(panels[0]?.id ?? "");

  useEffect(() => {
    const list = listRef.current;
    if (!list || !window.matchMedia("(hover: none)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.capability;
          if (entry.isIntersecting && id) setActive(id);
        }
      },
      { rootMargin: "-45% 0px -55% 0px" }
    );
    list.querySelectorAll("[data-capability]").forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <div className="grid items-center gap-10 sm:grid-cols-2 lg:sticky lg:top-24 lg:block">
          {heading}
          <StackDiagram
            service={active}
            className="mx-auto h-auto max-h-[26rem] w-full max-w-64 sm:max-w-72 lg:mt-10 lg:mr-auto lg:ml-0 lg:h-[clamp(14rem,calc(100svh-25rem),30rem)] lg:max-h-none lg:w-auto lg:max-w-full"
          />
        </div>
      </div>

      <div ref={listRef} className="lg:col-span-7">
        <StaggerList className="grid gap-2.5 md:gap-3">
          {panels.map((panel) => (
            <StaggerItem key={panel.id}>
              <div
                data-capability={panel.id}
                data-active={panel.id === active}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(panel.id);
                }}
                onFocus={() => setActive(panel.id)}
                className="group/capability"
              >
                {panel.content}
              </div>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </div>
  );
}
