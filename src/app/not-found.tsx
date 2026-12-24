import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

/** Next.js adds `noindex` to 404 responses itself. */
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist or has moved.",
};

export default function NotFound() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-6 text-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[36rem] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(62_230_208/0.14),transparent)]" />
      <div>
        <p className="meta text-primary">(404) Not found</p>
        <h1 className="mt-5 font-display text-5xl font-light tracking-[-0.04em] sm:text-7xl">
          Lost in <span className="accent-serif text-primary">orbit.</span>
        </h1>
        <p className="mt-4 text-muted-foreground">The link may be broken, or the page may have moved.</p>
        <Link
          href="/"
          className="mt-10 inline-flex h-12 items-center gap-3 rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
        >
          <ArrowLeft aria-hidden />
          Back home
        </Link>
      </div>
    </main>
  );
}
