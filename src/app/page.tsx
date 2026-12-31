import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { About } from "@/components/sections/about";
import { Approach } from "@/components/sections/approach/approach";
import { Contact } from "@/components/sections/contact/contact";
import { Experience } from "@/components/sections/experience/experience";
import { Hero } from "@/components/sections/hero/hero";
import { Projects } from "@/components/sections/projects/projects";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { siteConfig } from "@/config/site";
import { homeJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  type: "website",
  image: siteConfig.photo,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <ScrollProgress />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Approach />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
