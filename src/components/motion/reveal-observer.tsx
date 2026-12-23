"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal], [data-reveal-group], [data-reveal-words], [data-reveal-line]";

/**
 * One IntersectionObserver for every scroll reveal on the page. Marks each
 * target `.is-visible` once and stops watching it. Group children get an
 * `--i` index so CSS can stagger them.
 */
export function RevealObserver() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));

    const show = (el: HTMLElement) => {
      if (el.hasAttribute("data-reveal-group")) {
        el.querySelectorAll<HTMLElement>("[data-reveal-item]").forEach((item, index) => {
          item.style.setProperty("--i", String(index));
        });
      }
      el.classList.add("is-visible");
    };

    if (!("IntersectionObserver" in window)) {
      targets.forEach(show);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
