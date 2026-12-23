"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Brand } from "@/components/layout/brand";
import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

const SECTION_IDS = navItems.map((item) => item.id);
const LINKS = navItems.filter((item) => item.id !== "home");

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Lock page scroll and allow Escape to close while the menu is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className={cn(
          "relative z-10 border-b transition-[background-color,border-color] duration-700",
          scrolled && !open ? "border-line bg-background/80 backdrop-blur-md" : "border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Brand onClick={close} />

          <ul className="hidden items-center gap-7 md:flex">
            {LINKS.map((item, index) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "group inline-flex min-h-11 items-center gap-1.5 text-[0.8rem] transition-colors duration-300",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[0.6rem] transition-colors duration-300",
                        isActive ? "text-primary" : "text-muted-foreground/60 group-hover:text-primary"
                      )}
                    >
                      0{index + 1}
                    </span>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-5">
            <Link
              href="/#contact"
              className="link-draw hidden min-h-11 items-center gap-1.5 text-[0.8rem] text-foreground sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight aria-hidden className="size-3.5 text-primary" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={menuId}
              className="meta inline-flex min-h-11 min-w-11 items-center justify-end gap-2 text-foreground md:hidden"
            >
              <span aria-hidden className="relative block h-2 w-5">
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 h-px bg-foreground transition-transform duration-500",
                    open && "translate-y-1 rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-px bg-foreground transition-transform duration-500",
                    open && "-translate-y-1 -rotate-45"
                  )}
                />
              </span>
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <m.div
            id={menuId}
            key="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE_PREMIUM }}
            className="fixed inset-0 flex flex-col bg-background px-5 pt-24 pb-10 sm:px-8 md:hidden"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/3 -right-24 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(62_230_208/0.18),transparent)]"
            />
            <m.ul
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
              className="flex flex-col border-t border-line"
            >
              {navItems.map((item, index) => (
                <m.li
                  key={item.id}
                  className="overflow-hidden border-b border-line"
                  variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.6, ease: EASE_PREMIUM }}
                >
                  <a
                    href={`/#${item.id}`}
                    onClick={close}
                    aria-current={active === item.id ? "true" : undefined}
                    className="flex min-h-16 items-baseline justify-between py-3"
                  >
                    <span
                      className={cn(
                        "font-display text-[2.1rem] leading-none font-light tracking-[-0.03em]",
                        active === item.id ? "text-primary" : "text-foreground"
                      )}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">0{index}</span>
                  </a>
                </m.li>
              ))}
            </m.ul>
            <m.a
              href="/#contact"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-primary text-sm font-medium text-primary-foreground"
            >
              Let&apos;s talk
              <ArrowUpRight aria-hidden className="size-4" />
            </m.a>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
