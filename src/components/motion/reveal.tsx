import type { CSSProperties, ReactNode } from "react";

/*
 * Scroll reveals are Server Components: they only render `data-reveal`
 * attributes. A single client-side IntersectionObserver (`RevealObserver`)
 * adds `.is-visible`, and the transition itself lives in globals.css.
 * That keeps ~60 animated wrappers out of the hydration cost entirely.
 */

type Vars = CSSProperties & Record<`--${string}`, string | number>;

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  const style: Vars = { "--reveal-delay": `${delay}s`, "--reveal-y": `${y}px` };
  return (
    <div data-reveal="" className={className} style={style}>
      {children}
    </div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  /** Seconds between children. */
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol";
}

/** Reveals its `RevealItem` descendants in sequence once the group enters the viewport. */
export function RevealGroup({ children, className, stagger = 0.08, delay = 0, as: Tag = "div" }: RevealGroupProps) {
  const style: Vars = { "--reveal-stagger": `${stagger}s`, "--reveal-delay": `${delay}s` };
  return (
    <Tag data-reveal-group="" className={className} style={style}>
      {children}
    </Tag>
  );
}

export function RevealItem({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return (
    <Tag data-reveal-item="" className={className}>
      {children}
    </Tag>
  );
}
