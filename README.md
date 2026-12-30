# Dhaval Parmar — Portfolio

Premium dark portfolio for a Full Stack Developer. Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Motion.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values you want shown
npm run dev                  # http://localhost:3000
```

| Command                   | What it does                         |
| ------------------------- | ------------------------------------ |
| `npm run dev`             | Development server                   |
| `npm run build`           | Production build (fully prerendered) |
| `npm start`               | Serve the production build           |
| `npm run lint`            | ESLint (Next.js core-web-vitals + TS) |
| `npm test`                | Consent, analytics and contact form tests (Vitest) |
| `npx tsc --noEmit`        | Type-check                           |

## Configuration

All personal values live in one place: `src/config/site.ts`, fed by environment variables (see `.env.example`).
Anything left empty is **not rendered**: no placeholder or broken links.

| Variable                    | Used for                                                   |
| --------------------------- | ---------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Canonical URL, Open Graph, sitemap, robots, JSON-LD. Defaults to the live domain in `site.ts` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact links                                               |
| `NEXT_PUBLIC_GITHUB_URL`    | Contact section, footer, JSON-LD `sameAs`                   |
| `NEXT_PUBLIC_LINKEDIN_URL`  | Contact section, footer, JSON-LD `sameAs`                   |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 (`G-…`). Empty: no tracking, no cookie banner. Set it for production only |
| `NEXT_PUBLIC_API_BASE_URL`  | Contact form API base, `/api` by default                    |
| `MONGODB_URL`               | Server only. Stores contact messages                       |
| `EMAIL_USER`, `EMAIL_PASS`  | Server only. Gmail address and app password for sending    |
| `ADMIN_EMAIL`               | Server only. Receives the notifications                    |

Content is data-driven:

- `src/data/projects.ts`: projects. Add real `links.live` / `links.repo` URLs and the case study page shows them. Add a real
  `screenshot` (file in `public/`, plus alt text) and it replaces the abstract visual in the slider and case study.
- `src/data/experience.ts`, `skills.ts`, `services.ts`, `approach.ts`, `about.ts`, `navigation.ts`

## SEO

- `src/lib/seo.ts` builds page metadata (`pageMetadata`) and JSON-LD: WebSite, ProfilePage and Person on the home page;
  CreativeWork and BreadcrumbList on case studies.
- Site title, description and keywords are in `src/config/site.ts`. Each project has its own `seo` text in `src/data/projects.ts`.
- Set `updatedAt` (in the same two files) when content changes: it is the sitemap's `lastmod`.
- Social cards share one design, `src/lib/og-card.tsx`, and are generated at build time.
- `noindex: true` on a project keeps its page and card on the site, but out of search results and the sitemap.
- `NEXT_PUBLIC_SITE_URL` is read at build time, so rebuild after changing it.

## Analytics

Google Analytics 4 through `@next/third-parties` (pinned to the installed Next.js version; upgrade them together).

- **Consent first.** Google's script is not requested and no analytics cookie is set until the visitor accepts. The choice is
  kept in `localStorage` for about six months (`src/lib/consent.ts`) and can be changed from "Cookie settings" in the footer.
  Rejecting later turns tracking off at once and deletes the `_ga` cookies. On phones the question appears after the hero.
- **Privacy policy** (`/privacy`, `src/app/privacy/page.tsx`) describes exactly what this code does. Update it, and its date,
  whenever tracking, the contact form or a service behind them changes.
- **Page views** come from GA4 itself, client-side navigation included. In GA4, turn on Enhanced measurement →
  "Page changes based on browser history events", and do not send page views from code.
- **`contact_form_submit`** is sent after the API confirms a message was saved. Events are listed in `src/lib/analytics.ts` and
  take no parameters, so names, emails and messages cannot reach Google.
- **Link clicks**: `email_click`, `email_copy`, `linkedin_click`, `github_click`, `project_live_click` and
  `project_source_click`. Links in server components use `TrackedLink` (`src/components/analytics/tracked-link.tsx`). The
  project is read from the page the event was sent on. Mark the ones that matter as key events in GA4. Also turn off "Form interactions" in Enhanced
  measurement, and leave "User-provided data collection" off.

## Contact form

The form (`contact-form.tsx`) validates with Yup and posts with Axios to `POST /api/contact`, which validates again with
the same schema (`src/lib/contact.ts`), saves to MongoDB with Mongoose, then emails `ADMIN_EMAIL` through Nodemailer.

| Status | Meaning                                                              |
| ------ | -------------------------------------------------------------------- |
| 201    | Saved. The email is sent afterwards; if that fails, it is only logged |
| 400    | Invalid fields (listed in `errors`) or unreadable JSON               |
| 409    | This email address has already sent a message                         |
| 413, 415 | Body too large, or not JSON                                        |
| 429    | More than 5 requests in 10 minutes from one address                  |
| 503    | The database is unavailable or not configured                        |

The line above the fields (`connection.tsx`) shows progress: it starts from the name being typed, moves closer with each correct
field, and connects once the message is sent.

The rate limit is kept in memory per server instance. Email addresses are unique, so each visitor can send one message.

## Architecture

```
src/
  app/            layout (fonts, metadata, JSON-LD), page, OG image, icon, robots, sitemap, manifest, 404
  config/site.ts  name, role, URLs, contact (env-driven)
  data/           all section content
  types/          shared types
  proxy.ts        returns a 404 status for unknown project URLs
  lib/            utils (cn), contact schema + API client, motion tokens, `models/` (Mongoose), `server/` (database, email, rate limit)
  hooks/          useActiveSection, useScrolled
  components/
    layout/       navbar, footer, brand, scroll progress
    sections/     hero, about, skills, experience, projects, services, approach, contact
    motion/       server-rendered Reveal/SplitWords + RevealObserver, CardReveal, Stagger, Parallax, MotionProvider
    ui/           shadcn primitives (button, input, textarea, label), container, section label, tech icons
```

**Visual direction.** Editorial and cinematic, not card-based. The site uses a near-black canvas, one turquoise
accent, hairline rules instead of boxes, large display type (Bricolage Grotesque) with Instrument Serif italic
accents, and mono meta labels. Each section has its own layout: a drawing that untangles as you scroll, a wall of technology tiles, a timeline with
outline years, a project slider, an interactive list beside a diagram of the stack, a process timeline with a drawing that develops as you scroll, and a closing CTA.

**Rendering model.** Every section is a Server Component. Client code is limited to small islands: the navbar,
the scroll-progress bar, the experience rail, the hero orrery, the About drawing, the project slider, the capability list, the copy-email button, the process timeline, one shared
reveal observer, and the contact form, which is lazy-loaded when it nears the viewport.

**Hero orrery** (`sections/hero/stack-orrery.tsx`). A Canvas 2D scene of one product and its layers: three tilted
orbits (frontend, backend, data) around a glowing core, with organic particles, dust and particle threads. The pointer
tilts the system, pushes particles and beams hovered nodes to the core. The entrance is choreographed: core,
then rings, then labels. It starts only once the main thread is idle, and pauses when off-screen or in a
hidden tab. It caps DPR, lowers particle density on small screens and draws one static frame for reduced motion.
Only the rings are named. Technologies are listed once, in Skills, so the two sections do not repeat each other. Words in
the introduction carry `data-rings`, which lights up the matching ring on hover.

**About** (`sections/about.tsx`). Story, career in brief (from `data/experience.ts`) and principles; capabilities are left
to Services and Skills. `untangle.tsx` ties its drawing to the scroll position with Motion.

**Skills** (`sections/skills.tsx`). Tiles tinted with each technology's brand colour, grouped by category from
`data/skills.ts`. Rendered on the server; only the staggered entrance (`motion/stagger.tsx`) is client code.

**Capabilities** (`sections/services.tsx`, `capabilities/`). Panels are rendered on the server; the explorer only tracks which
one is active and lights the matching layers in `stack-diagram.tsx`. Content is in `data/services.ts`.

**Motion strategy.**

- **Hero heading:** CSS keyframes, so the LCP heading paints before hydration.
- **Scroll reveals:** CSS transitions toggled by a single IntersectionObserver. This covers sections,
  staggered lists, word-by-word headings, hairlines and SVG stroke drawing in the project motifs.
- **Motion for React:** used for scroll-linked and interactive motion: the page progress bar, the
  experience rail, the project slider, the progress line of the process timeline
  and the full-screen mobile menu (`LazyMotion` + `domAnimation`, `MotionConfig reducedMotion="user"`).
- **Reduced motion:** honoured everywhere.
- **GSAP:** not used, because nothing here needs it.

**Third-party UI.** shadcn/ui primitives only. The Aceternity spotlight and React Bits-style spotlight cards
were removed in the redesign: they were the main source of the generic template look. Brand icons come from
Simple Icons, imported individually.

**Project visuals.** Each case study has its own accent and an abstract SVG motif (charge rings, a migration
path, a refactor, facets, a broadcast globe, a booking matrix). Each visual is captioned "Abstract visual · not
a product screenshot".

**Projects.** One horizontal slider, `project-slider.tsx`, holds every project in `data/projects.ts` order. It runs on
native scroll snapping, so touch swiping is the browser's own; Motion drives the arrows, arrow keys, mouse drag and the
depth of neighbouring cards. `project-card.tsx` is rendered on the server, and the centred card's artwork fills with the
project's `accent`.

**Process.** `process-timeline.tsx` marks the step crossing the reading line as active with one IntersectionObserver.
`system-drawing.tsx` is a single SVG with five cumulative stages, animated by CSS transitions: pinned beside the steps
from 1024px, one small drawing per step below that. The drawing has exactly five stages, so adding or removing a step in
`data/approach.ts` means changing it too.
