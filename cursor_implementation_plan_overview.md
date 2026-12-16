# Implementation plan overview
_Exported on 12/16/2026 at 21:09:42 GMT from Cursor (3.19.19)_

---

**User**

Checkout the files in @Docs.

Give me a concise implementation plan based on the documentation, covering:
- architecture
- pages/routes
- main components
- dependencies
- build order
- anything you think needs clarification

Treat /docs as the source of truth. Don't invent unnecessary features or over-engineer the project.

---

**Cursor**

I'll start by reading the documentation in `Docs`.

The workspace contains only the `Docs` folder (no code yet, no git repo). Reading all six docs now.

**Two deferred decisions from the docs**

> **technical-spec.md leaves the contact form email provider open. Which approach should the plan use?**
> - Resend via a Next.js Route Handler (Recommended) - server-side validation, secrets stay in env vars, one small dependency ✔
> - Third-party form endpoint (Formspree / Web3Forms) - no server code, but less control over validation and spam
> - Build the form + validation + states now, leave the send step as a stubbed adapter to wire later

> **technical-spec.md leaves the analytics provider open. Which should the plan use?**
> - Vercel Analytics (Recommended) - zero-config on Vercel, tiny script, custom events for CTA clicks and form starts/submits ✔
> - Plausible - privacy-first, no cookie banner, but a paid account is needed
> - None in the first build - add an analytics adapter later

---

**User**

There are only a few things I'd tweak before we build:

Resend — good choice, but don't bother implementing the actual email integration until we've got the domain/email sorted. It can build the form/API structure and leave the env vars ready.
Vercel Analytics — fine, but I'd consider this optional for v1. It won't make or break the site.
3 placeholder projects — absolutely fine initially. We can replace them with your real work later.
Geist/Inter — I'd let the design phase decide the font rather than locking one in immediately.

---

**Cursor**

Applying your four tweaks to the plan file.

Plan updated with all four tweaks:

- **Resend**: not installed in v1. The route handler calls a `lib/send-enquiry.ts` adapter that logs and returns success; `.env.example` documents `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` so wiring Resend later is a one-file change. The plan notes the form should not be treated as live in production until then.
- **Vercel Analytics**: removed from v1 dependencies and moved to a "Deferred to after v1" section.
- **Placeholder projects**: unchanged — 3 clearly marked placeholders, replacement listed as a post-v1 task.
- **Font**: foundation phase only reserves a `--font-sans` slot via `next/font`; the typeface is chosen during the design/homepage phase.

The v1 dependency list is now just what `create-next-app` provides plus `motion` and `zod`.

One reminder before we start building: Node.js isn't installed in this container, so step 1 of the build will need to install Node LTS first. Say the word and I'll switch to agent mode and begin with the prerequisites.

---

**User**

Looks good. Proceed with Phase 1 only.

Before making changes, install/configure the required project foundation as described in the plan.

Keep the implementation simple and aligned with /docs. Do not move ahead into homepage implementation until the foundation is complete.

After Phase 1, stop and report what you changed.

---

**Cursor**

The workspace has moved to `/home/callum/Portfolio/Personal Website`. Let me re-inspect it and the toolchain before touching anything.

Good news: Node v24 / npm 11 are now available, git is initialised (no commits yet), and you've already added `.env.example` and `.gitignore`. Reading those so I don't overwrite your work.

All generated files are intact. Merging the scaffold into the workspace now — keeping your `.gitignore`, skipping the boilerplate README and demo SVGs — then installing dependencies.

Foundation files written. Verifying with a production build, lint, and typecheck.

Build, lint and typecheck all pass. One last check: serve the built site and confirm the metadata and token-driven CSS actually render.

Everything renders correctly. Final check of the tree and git state for the report.

Phase 1 is complete. Stopping here as requested.

## What changed

**Environment (Phase 0 re-check)**
- Node v24 / npm 11 were already installed via nvm in the new workspace, and git was initialised with your `.gitignore` and `.env.example`. I kept both untouched — they match the plan exactly.

**Scaffold**
- `create-next-app` refuses non-empty directories (`Docs/`, `.env.example`), so I scaffolded in `/tmp` with `--skip-install` and merged in only what's needed. Skipped the boilerplate README, `CLAUDE.md` and demo SVGs.
- Versions: Next 16.3.4 (Turbopack), React 19.2.8, Tailwind 4, TypeScript 5, ESLint 9. Plus `motion` 13.2 (the spec's animation library). Nothing else added; `zod` waits for Phase 7.
- Config files: `package.json` (named `personal-website`), `tsconfig.json` (strict, `@/*` alias), `next.config.ts`, `eslint.config.mjs`, `postcss.config.mjs`, `AGENTS.md` (Next 16 generates this; committing it keeps the tree clean).

**Foundation code**
- `src/app/globals.css` — design tokens via Tailwind `@theme`: `background`, `foreground`, `muted`, `line`, `accent`; fluid type scale (`text-display`, `text-h1/h2/h3`, `text-lead`) with baked-in line-height and tracking; layout tokens `max-w-content`, `px-gutter`, `py-section`. Default Tailwind palette is disabled so only these tokens exist (design-system §4: no rainbow). Base styles: dark colour scheme, accent focus ring, selection colour, `prefers-reduced-motion` handling.
- `src/app/fonts.ts` — font slot only. Nothing is loaded; the system stack is used until the design phase picks a typeface. Adopting one is a single edit here that exposes `--font-primary`.
- `src/content/site.ts` — single source for name, tagline, description, URL, locale, nav and the two CTAs.
- `src/lib/metadata.ts` — `baseMetadata` (metadataBase, title template, OG/Twitter, canonical, robots) and a `pageMetadata()` helper for later routes.
- `src/app/layout.tsx` — root layout, `lang="en-GB"`, viewport/theme colour, metadata wired in.
- `src/app/page.tsx` — minimal placeholder exercising the tokens; not the homepage.

**Verification**
- `next build`, `eslint` and `tsc --noEmit` all pass clean.
- Served the build and confirmed the rendered `<head>` (title, OG, canonical, theme-color), `lang="en-GB"`, and that the compiled CSS contains the token utilities.

## Needs your input / review
- **Brand name placeholder** is `"Working Title"` in `site.ts`. Change it once, everywhere follows.
- **Accent colour** defaults to `#f06b3f` (warm orange, 6.7:1 on the background). It's one token; treat it as a design-phase decision like the font.
- **No git commit made** — there's no `user.name`/`user.email` configured on this machine. Everything is staged as untracked and ready for your initial commit.
- Note `AGENTS.md` and `next-env.d.ts` are regenerated by Next on `dev`/`build`; `next-env.d.ts` is already gitignored.

Ready for Phase 2 (header, nav, mobile nav, footer, button/link system) when you say so.

---

**User**

Proceed with phase 2

---

**Cursor**

Phase 2 scope from the plan: header, navigation, mobile navigation, CTA button/link system, footer, skip link. Page transitions are deferred to Phase 8. Let me confirm the current state of the two files I'll be touching before adding components.

State unchanged since Phase 1. Building the UI primitives first (a tiny class-joining helper, `Button`, `ArrowIcon`, `ArrowLink`, `Container`), then the layout components.

That empty output is just `grep` exiting non-zero because `tsc` printed nothing (i.e. passed). Rerunning without the chain dependency.

Transient sandbox error; retrying.

Phase 2 is complete. Stopping here.

## What changed

**UI primitives** (`src/components/ui/`)
- `Button.tsx` — the CTA system. Renders a `next/link` when given `href`, otherwise a `<button>`. Variants `primary` (accent fill), `secondary` (outline), `ghost` (text only); sizes `sm`/`md`/`lg`. Pill shape, used only for buttons. Focus ring comes from the global `:focus-visible` rule so it's consistent everywhere.
- `ArrowLink.tsx` — inline text link with a trailing arrow for "View case study →" / "See my work ↓" patterns; arrow nudges on hover.
- `ArrowIcon.tsx` — one inline SVG arrow (`right`/`down`), `aria-hidden`. No icon library.

**Layout** (`src/components/layout/`)
- `Container.tsx` — `max-w-content` + fluid `px-gutter` wrapper, polymorphic `as` prop.
- `Header.tsx` — Server Component. Sticky, solid background with a hairline border (no blur/glass). Wordmark from `site.name`, desktop nav, `sm` "Start a project" CTA visible at all breakpoints, hamburger on mobile.
- `NavLinks.tsx` — small client component; sets `aria-current="page"` and an active class based on `usePathname` (matches nested routes like `/work/slug`). Shared by desktop and mobile nav.
- `MobileNav.tsx` — client component. Full-screen panel with oversized (`text-h2`) links and a full-width CTA. Accessible toggle (`aria-expanded`, `aria-controls`, dynamic label), focuses the first link on open, closes on Escape (returning focus to the toggle), on link/CTA click, and on route change (browser back/forward). Body scroll is locked while open.
- `Footer.tsx` — Server Component. Wordmark, tagline, "Start a project" arrow link, footer nav, copyright line. All content driven by `site.ts`.

**Root layout** (`src/app/layout.tsx`)
- Added skip link (visually hidden until focused), `<Header />`, `<main id="main" className="flex-1">` wrapping page content so the footer sits at the bottom on short pages, and `<Footer />`. `page.tsx` updated to drop its own `<main>`.

**Helper**: `src/lib/cx.ts` — 3-line class joiner instead of adding `clsx`.

**Verification**
- `tsc`, `eslint`, `next build` all clean. The build surfaced two real issues I fixed: a wrong ref element type, and the new React `set-state-in-effect` lint rule; route-change closing now uses the React-recommended adjust-state-during-render pattern.
- Served the build and confirmed: skip link, `header`/`nav[aria-label]`/`main#main`/`footer` landmarks, nav links, mobile toggle attributes, panel rendered with `hidden` (and confirmed Tailwind's preflight makes `[hidden]` win over the panel's `flex` class).

## Notes / for your review
- No browser is installed in this container, so I couldn't screenshot. Worth a quick `npm run dev` look, particularly the mobile panel at ~360px and the header with wordmark + CTA + hamburger together.
- Decisions I made that are easy to flip: pill-shaped buttons, solid (not blurred) sticky header, CTA kept visible in the mobile header.
- Page transitions deliberately not added (plan puts all motion in Phase 8).
- Still no git commit — git identity isn't configured on this machine.

Ready for Phase 3 (homepage) when you say so.

---

**User**

I've enabled browser, can you try previewing it to me

---

**Cursor**

I'll start the dev server in the background and open it in the Cursor browser.

The dev server is running inside the sandbox's isolated network namespace, so the browser on the host can't reach it. I'll stop it and restart outside the sandbox.

Server is up on the real network interface now. Loading it in the browser.

The site renders. One thing looks off: at this apparent width the desktop nav should be visible instead of the hamburger. Let me check the real viewport width and also test the mobile menu.

The viewport is 767px (one pixel under the `md` breakpoint), so the mobile layout is correct. Let me open the mobile menu, then emulate a desktop and a phone-sized viewport.

Mobile menu works: X icon, `aria-expanded`, first link focused, full-width CTA at the bottom. Now closing it with Escape and emulating a 1440px desktop viewport.

The desktop header looks right (nav visible, hamburger gone). But this is a different tab showing a 404 with Next's default white background — let me check what URL it landed on.

Desktop at 1440px looks as intended. Now a phone-sized viewport (390px) to check the header doesn't crowd.

All breakpoints behave. Resetting the emulation, closing the extra tab, and checking the dev server log for warnings.

That selector matched the nav "Contact" link rather than the CTA. Querying the button itself:

---

**User**

proceed with phase 3

---

**Cursor**

Starting with the content data files (all copy derived from `Docs/content.md` and `Docs/strategy.md`) and the project type.

Now the seven homepage sections, each a Server Component.

Clean. The dev server is still running, so let me preview at desktop width.

The accessibility tree shows a clean heading hierarchy (one h1, h2 per section, h3 for items). Now the visual check.

The screenshot tool crops to 1024px, so I'll emulate a 1024px-wide viewport so the capture shows the whole layout.

Before judging the clipped right edge, let me check whether it's real horizontal overflow or a screenshot scaling artefact.

No overflow — content ends at 970px inside a 1009px client area; the screenshot is just scaled ~6% and cropped. I'll use a 960px viewport so the capture fits.

`fullPage` is only giving me the viewport at the current scroll position. I'll capture the full page via CDP instead and decode it to an image file.

The CDP full-page capture is unreliable with a sticky header (it repeated the top). I'll step through the page in taller viewport chunks instead.

The emulated viewport (1300px) is taller than the capture area, so "bottom" is off-screen. Matching the height to the capture area and re-taking.

Mobile stacks cleanly with no horizontal overflow. Clearing the emulation and running the final checks.

Phase 3 is complete. Stopping here.

## What changed

**Homepage** (`src/app/page.tsx`) now composes seven sections in the order from `Docs/sitemap.md`, all Server Components in `src/components/home/`:

- `Hero` — eyebrow, oversized `text-display` headline (`site.tagline`), supporting line, primary "Start a project →" button and "See my work ↓" anchor to `#work`.
- `SelectedWork` — heading with "All work →", first project at full width (16:9), the other two in a half-width pair. Asymmetric by design rather than three equal cards.
- `Positioning` — 3/9 split: small label left, big `text-h2` statement right ("There's the freelancer who drops a template on you, and the agency that bills you for meetings. This is the third option.").
- `ServicesOverview` — five numbered editorial rows with hairline dividers (no card grid), linking to `/services`.
- `WhyMe` — heading in a 4-col sidebar, six reasons in a 2-col list with dividers.
- `Process` — 01–05 steps, 5 columns on desktop, 2 on tablet (last step spans full width so it doesn't orphan), stacked on mobile.
- `FinalCta` — "Got something that needs building?" + large button.

**Content data** (`src/content/`): `projects.ts` (3 fictional placeholders, clearly commented as such, plus `getFeaturedProjects`/`getProjectBySlug`), `services.ts`, `process.ts`, `why.ts`. All copy is derived from `content.md`/`strategy.md` and marked provisional.

**Type**: `src/types/project.ts` with the full case-study shape from the spec, ready for Phase 4.

**Shared UI**: `Section` (rhythm + optional divider), `SectionHeading` (eyebrow/title/description/right-aligned action), `Eyebrow`, and `work/ProjectCard` (uses `next/image` when a cover exists; flat placeholder panel otherwise).

**Token tweak**: `--spacing-section` reduced to `clamp(3.5rem, 2rem + 4vw, 6.5rem)` since sections now stack and padding doubles at each boundary.

**Verification**: `tsc`, `eslint`, `next build` clean. Previewed in the browser at 960px and 390px: correct heading hierarchy (one h1, h2 per section, h3 items), no horizontal overflow on mobile, all sections render as intended.

## For your review
- Copy is a first draft in the brand voice — worth a read, especially the Positioning statement and the six "Why" points.
- Hero eyebrow reads "Independent web development, UK" — placeholder until the brand name/positioning is final.
- Project cards link to `/work/[slug]`, which 404s (styled) until Phase 4.
- Placeholder project panels are flat dark rectangles; they'll only look right once real screenshots exist.

Ready for Phase 4 (work index and case study template) when you say so.

---

**User**

Proceed with phase 4

---

**Cursor**

Phase 4 scope: work index, case study route and template (project data and `ProjectCard` already exist from Phase 3). Let me check the Next 16 conventions for dynamic routes and typed page props first.

Now the work index and the case study template components.

One refinement: rather than hacking the back link with an `[&_svg]` selector, I'll add a proper `left` direction to `ArrowIcon`/`ArrowLink`.

Build passes: `/work` is static and all three case studies are prerendered via `generateStaticParams`. Previewing the work index and a case study.

The case study reads well. Checking that an unknown slug 404s with the styled page (via `dynamicParams = false`), then final checks.

Phase 4 is complete. Stopping here.

## What changed

**Routes**
- `src/app/work/page.tsx` — portfolio index. `PageHeader` intro, then the same featured + pairs grid as the homepage, then the CTA block. Static metadata via `pageMetadata()` (title, description, canonical `/work`).
- `src/app/work/[slug]/page.tsx` — case study template. `generateStaticParams` from `projects.ts`, `generateMetadata` per project (unique title/description/canonical, as the spec requires), `dynamicParams = false` so unknown slugs hit the styled 404. Typed with Next 16's global `PageProps<"/work/[slug]">`. Structure follows `sitemap.md`: header → visuals → Overview → Challenge → Solution → Outcome → CTA.

**Case study components** (`src/components/work/`)
- `CaseStudyHeader` — "← All work" back link, platform · category eyebrow, `h1`, summary, and a `<dl>` meta strip (Platform, Category, Technologies, optional "Live site" link with `rel="noopener noreferrer"`).
- `CaseStudySection` — label-left / heading-and-prose-right narrative block with hairline dividers.
- `CaseStudyGallery` — first image full width (`priority`), remaining in pairs, all via `next/image` with explicit dimensions; flat placeholder panel when a project has no images.
- `ProjectCard` — added a `headingLevel` prop so the index uses `h2` under its `h1` while the homepage keeps `h3` under the section `h2`.

**Shared UI**
- `PageHeader` — reusable inner-page intro (eyebrow, `h1`, description). Will serve Services, About and Contact too.
- `CtaBlock` — the homepage `FinalCta` promoted to `components/ui/` with optional title/description overrides; used on home, work index and case studies (case studies say "Got a similar problem?"). `home/FinalCta.tsx` removed.
- `ArrowIcon`/`ArrowLink` — added a proper `left` direction (icon leads the text, hover nudges left) instead of a selector hack for the back link.

**Verification**
- `next build`: `/work` static, all three `/work/[slug]` pages prerendered (SSG). `eslint` clean.
- Browser: index and case study render correctly; nav shows "Work" as current on both; headings are `h1 → h2` throughout; `/work/does-not-exist` returns HTTP 404 with the styled not-found page.

## For your review
- Section headings in the template ("The client and the problem", "What was getting in the way", "What was built", "What changed") are fixed template copy — easy to change in one place.
- Adding a real project = one new entry in `src/content/projects.ts` plus images in `public/`; the page, metadata and static params come for free.
- Still no git commit (no identity configured).

Ready for Phase 5 (Services) and 6 (About) when you say so.

---

**User**

proceed

---

**Cursor**

Proceeding with Phase 5 (Services) and Phase 6 (About) together, as offered. First, I'll generalise the label/heading/prose block from the case study so About can reuse it, and extend the services data with example scopes taken from `strategy.md` §3.

Updating the case study page to the renamed component, then writing the Services page.

Now the About page. Personal facts (name, location, years) aren't in the docs, so they're bracketed placeholders in a single content file.

Clean. Previewing both pages.

Both pages render correctly with clean outlines. Clearing emulation and running the final build.

Phases 5 and 6 are complete. Stopping here.

## What changed

**Services** (`src/app/services/page.tsx`)
- `PageHeader` with a line that does the qualifying work: "Every project is quoted on scope, not on a package list" (from `strategy.md` §4/§5; no prices published).
- Five numbered service blocks in an `<ol>`, each with an `id` anchor (`#shopify`, `#ecommerce`, …) for future deep-links, `h2` title, outcome-led description, and a "Typically includes" list.
- `src/content/services.ts` extended with an `includes` array per service, populated from the service lists in `strategy.md` §3. Homepage still uses only title/description.
- Closing `CtaBlock`: "Not sure which of these you need?"
- No individual service pages, per the build plan.

**About** (`src/app/about/page.tsx`)
- `PageHeader` with a statement headline and first-person intro, a full-width portrait placeholder (no stock imagery — needs a real photo), then three `NarrativeSection`s: Background, Strengths (list), Approach ("Plainly. Directly. Properly."), and a CtaBlock. Deliberately not a CV.
- `src/content/about.ts` holds all copy. Facts the docs don't provide — name, location, years, career shape — are in `[square brackets]` with a header comment saying so.

**Refactor**
- `CaseStudySection` → `components/ui/NarrativeSection` (added optional `id`/`className`), since About needed the identical layout. Case study page updated.

**Verification**: `tsc`, `eslint`, `next build` clean — `/about` and `/services` prerender statically. Both previewed in the browser: correct current-nav state, `h1 → h2 → h3` outline, layout as intended.

## For your review
- `src/content/about.ts`: fill in `[Name]`, `[Location]`, `[X] years` and the career sentence. Everything else on that page is a voice draft you may want to edit.
- A real photo for the About placeholder panel (aspect ~21:7 on desktop, 16:7 on mobile).
- Landing pages "includes" items (campaign/launch/lead capture) are my inference — strategy.md only names the category.

Next is Phase 7 (contact form, validation, states, honeypot, route handler with stubbed send). Say the word.

---

**User**

Go ahead

---

**Cursor**

Phase 7: contact form. Installing `zod` (the one planned dependency for shared client/server validation) and checking its API version before writing the schema.

Zod 4.6 with `z.email()` and `z.flattenError()`. Writing the shared schema, the stubbed send adapter and the route handler.

Now the form UI: a single `Field` primitive (label, control, error wiring) and the `ContactForm` client component.

Clean. Now testing the route handler's server-side paths directly against the dev server (bad JSON, honeypot, too-fast, validation errors, valid), then the form in the browser.

All six server paths behave as designed. Checking the dev log shows the stub logged the valid enquiry, then testing the form in the browser.

The form renders with correct labels, `(optional)` markers and select options. Now testing client-side validation by submitting empty.

Client-side validation works: four fields flagged `invalid`, each with a `role="alert"` message, and focus moved to the first invalid field (Name). Screenshot, then fill in a valid submission.

Fields accept input. Submitting the valid form (well past the 3-second minimum).

The pending state ("Sending…", button disabled, errors cleared) was captured mid-flight. Checking the result.

Now a quick mobile check of the form and the final build.

Mobile stacks to a single column with no overflow and large tap targets. Clearing emulation and running the final build/lint.

Phase 7 is done. `/contact` now has a working enquiry form with validation, all four states, spam protection and a route handler — everything except the actual email send, which is stubbed as agreed.

## What changed

**One new dependency:** `zod` 4.6 (shared client/server validation).

**New files**

- `src/lib/contact-schema.ts` — single zod schema used by both the browser and the API. Fields per `Docs/content.md` §9: name, email, company, website, project type, budget, timeline, message. Name/email/project type/message are required; the rest optional so it qualifies without being annoying. Budget options are the exact ranges from the docs. Also exports the option lists, a `fieldErrors()` helper (one message per field) and the request/response types.
- `src/lib/send-enquiry.ts` — the **stub**. Logs the enquiry server-side and resolves. Header comment lists the three steps to wire Resend later (install, set the three env vars already in `.env.example`, replace the function body). Nothing else will need to change.
- `src/app/api/contact/route.ts` — `POST` only. Parses JSON (400 on garbage), re-validates with zod (400 + per-field errors), calls `sendEnquiry()` (500 with a friendly message on failure), returns `{ ok: true }`. Spam handling: a filled honeypot or a submission under 3 seconds returns a *fake* 200 so bots learn nothing.
- `src/components/contact/Field.tsx` — one small primitive for text/email/url/textarea/select. Underline-style inputs on the dark palette; label, optional marker, hint and error wired with `aria-describedby`, `aria-invalid`, `aria-required`.
- `src/components/contact/ContactForm.tsx` (client) — uncontrolled form, validated on submit with the shared schema; errors shown inline (`role="alert"`) with focus moved to the first invalid field; a field's error clears as soon as it's edited. States: idle → "Sending…" (button disabled) → success (replaces the form, focus moves to the confirmation) or error (message + retry). Honeypot is a visually hidden "Fax" input; the mount timestamp is recorded in an effect (no hydration mismatch) and sent with the body.
- `src/app/contact/page.tsx` — `PageHeader` + 4/8 grid: short "What happens next" / "Not ready for a form?" aside, form on the right; single column on mobile. Metadata title "Start a project".

## Verified

- Route handler via curl: bad JSON → 400; honeypot filled → fake 200; too fast → fake 200; invalid fields → 400 with four field messages; valid → 200 and the stub logged the enquiry in the dev server output; GET → 405.
- Browser at 960px: empty submit flags the four required fields with inline messages and focuses Name; filling and submitting shows the pending then success state.
- Browser at 390px: single column, no horizontal overflow.
- `tsc`, `eslint`, `npm run build` all clean. `/contact` is static; `/api/contact` is the one dynamic route.

## Notes

- Nothing is emailed yet, by design. Enquiries currently appear in the server log only.
- Copy on the page and success message is mine and easy to change (`contact/page.tsx`, `ContactForm.tsx`). Project-type and timeline options live in `contact-schema.ts` if you want different wording.

Next is Phase 8 (motion and polish: reveal wrappers using the `motion` library, hover/CTA interactions, reduced-motion support). Say the word.

---

**User**

Let'sproceed with the next phase

---

**Cursor**

Phase 8 is motion and polish. I’ll read the build/design docs and current components first so reveals and hover work stay aligned with the spec and don’t invent extras.

I’ll inspect the current UI components and the Motion API so reveals stay isolated, subtle, and skip cleanly when reduced motion is on.

Motion stays isolated in two wrappers: a `Reveal` for entrance/scroll, and a light `Magnetic` pull on the main CTAs. Both will no-op when reduced motion is on.

Typecheck and lint are clean. Next I’ll verify the hero entrance, scroll reveals, CTA hover, and reduced-motion behavior in the browser.

Reduced-motion users were getting stuck at `opacity: 0` — Motion skipped the fade-up and left the initial hidden styles. I’ll detect the preference with `matchMedia` and force those wrappers visible in CSS.

Phase 8 is done. Motion is in, kept small, and it now respects reduced motion instead of hiding content.

## What changed

All animation lives in `src/components/motion/`. Pages stay Server Components and just wrap content.

**New files**
- `Reveal.tsx` — fade-up, 500ms. `when="enter"` for hero/page headers; `when="scroll"` for blocks as they come into view. Scroll reveals stay visible through SSR/hydration so nothing is hidden without JS.
- `Magnetic.tsx` — light cursor pull on the large primary CTAs only (hero + closing CTA). Off for reduced motion and for touch, so tap targets do not move.
- `usePrefersReducedMotion.ts` — reads `prefers-reduced-motion` via `matchMedia`.

**Where it is used**
- Hero: staggered entrance + magnetic CTA
- `PageHeader` / case study header: page entrance
- Section headings, project cards, services rows, process steps, narrative sections, gallery, contact columns, form success
- Hover: project cards lift slightly, service titles go accent, buttons nudge their arrow and press in a little

**Reduced motion**
Motion can skip a JS animation and leave `opacity: 0` in place. That happened in preview: with reduced motion on, the hero was in the DOM but invisible.

Fix: wrappers get `data-reveal`, and `globals.css` forces those visible under `prefers-reduced-motion`. CSS transitions were already shortened. Re-checked home, `/work`, and a case study — content is immediately visible, no overflow.

## Verified

- Browser: hero fades in, selected work / cards reveal on scroll, CTAs and cards keep their hover treatment
- Reduced motion: no stuck hidden content
- `tsc`, `eslint`, `npm run build` all clean

No new dependencies. `motion` was already installed.

Next is Phase 9 (responsive QA across mobile, tablet, laptop, and large desktop). Say the word.

---

**User**

<timestamp>Friday, Sep 11, 2026, 10:36 PM (UTC+1)</timestamp>
<system_notification>
The following task has finished. If you were already aware, ignore this notification and do not restate prior responses.

<task>
kind: shell
status: aborted
task_id: 29950
title: Start dev server outside sandbox so browser can reach it
tool_call_id: toolu_01KkWj6S33iknfgFEanhqgsb
output_path: /home/callum/.cursor/projects/home-callum-Portfolio-Personal-Website/terminals/29950.txt
</task>
</system_notification>
<user_query>Briefly inform the user about the task result and perform any follow-up actions (if needed). If there's no follow-ups needed, don't explicitly say that.</user_query>

---

**Cursor**

The local preview server on port 3000 has stopped — it was the long-running `next dev` process used for browser checks, not a build failure.

Phase 8 is still complete. I can start the server again if you want to keep previewing, or move on to Phase 9.

---

**User**

How many phases left?

---

**Cursor**

Three phases left:

- **Phase 9** — Responsive QA (mobile, tablet, laptop, large desktop)
- **Phase 10** — SEO and performance (sitemap, robots, OG image, JSON-LD)
- **Phase 11** — Final QA, GitHub, and Vercel deploy

Phase 8 (motion) is the last one that’s done.

---

**User**

restart the local preview

---

**Cursor**

I’ll check that port 3000 is free, then start the preview server again.

The preview is back up at [http://localhost:3000](http://localhost:3000).

---

**User**

We'll pause on the other phases for right now. I want to modify how my previous work is displayed on my site. You know like on Shopify's admin, on the theme page, there's a preview of the theme and it's displayed with a picture of a laptop and a mobile. Is this possible to accomplish?

---

**Cursor**

That’s doable, and it actually matches the design docs (device compositions over generic cards). I’ll check how work is shown now so I can say what would change.

Yes. That Shopify Themes-style preview — a laptop (or desktop) frame with a phone overlapping it — is just CSS plus two screenshots. Nothing in the stack gets in the way.

Your docs already point this way: `design-system.md` prefers “browser/device compositions” over stock photos. Right now each project card is a flat 16:9 panel, and every project still has `images: []`, so you only see a grey block with the platform name.

A simple version would be a `DevicePreview` used by `ProjectCard`:

- **Desktop frame** — thin bezel, optional notch/camera, screenshot inside
- **Phone frame** — smaller, overlapping the bottom-right (or sitting beside it on the featured card)
- **Two images per project** — `desktop` and `mobile` on the existing `Project` type

It can look like a preview of the live site, not a photo of a MacBook. That keeps it on-brand and avoids the generic “laptop PNG from a mockup kit” look.

Two constraints:

1. **You need screenshots.** Without them the frames are empty chrome. Placeholders can hold the layout until the real captures exist.
2. **Keep it light.** One composition per card is enough. Animating a live iframe inside the devices would be slower and messier than stills.

If you want to go ahead, I can add the frames and wire desktop/mobile image slots, with tasteful placeholders until you have captures. Have you got screenshots yet, or should the layout come first?

---

**User**

I can get screenshots, what sizes do you need for the desktop and mobile?

---

**Cursor**

Capture the **first screen only** — the viewport, not a full-page scroll. Same page and same moment on both devices, with no browser chrome (no address bar, no DevTools). The frames will supply the laptop/phone bezel.

**Desktop:** `1440 × 900`  
That’s a 16:10 laptop viewport. In Chrome, set the device toolbar to that size, then screenshot. If your tool only offers 1920×1080, crop to the top `1440 × 900` (or the full width at 16:10).

**Mobile:** `390 × 844`  
That’s a current iPhone viewport. Same method: device toolbar, then screenshot.

If you can export at **2×** (`2880 × 1800` and `780 × 1688`), do that — they’ll stay sharp on retina screens. `next/image` will shrink them.

A couple of practical notes:

- One pair per project is enough for the card. Extra shots can go into the case study later.
- PNG or high-quality JPEG is fine.
- Drop them somewhere like `public/work/<slug>/desktop.png` and `public/work/<slug>/mobile.png` when you have them.

If a site is unusually wide or tall above the fold, don’t force it — keep those two sizes and let the frame crop. Consistency across cards matters more than showing every pixel.

---

**User**

What folder do you want me to put the screenshots in?

---

**Cursor**

Put them in `public/work/`, one folder per project slug:

```
public/work/<slug>/desktop.png
public/work/<slug>/mobile.png
```

For the three that are already on the site:

```
public/work/northshore-coffee-roasters/desktop.png
public/work/northshore-coffee-roasters/mobile.png

public/work/hale-and-co-solicitors/desktop.png
public/work/hale-and-co-solicitors/mobile.png

public/work/fieldstone-garden-supplies/desktop.png
public/work/fieldstone-garden-supplies/mobile.png
```

JPEG is fine too (`.jpg`). Same names, just change the extension. Once they’re in, I can wire them into the cards.

---

**User**

@desktop.png @mobile.png I've added these two screenshots. They're not related to the current "Work" placeholders but let's use them for all projects for now to see how it looks.

---

**Cursor**

I’ll find the two screenshots, then use them on every project card so we can judge the laptop/phone preview.

Found them in `public/work/lift/` (2760×1730 desktop, 805×1743 mobile). I’ll add a laptop/phone preview and use these shots on every project card so we can see the layout.

They’re in. I used your Lift shots from `public/work/lift/` on every project for now.

Each card is now a laptop + phone pair, same idea as Shopify’s theme preview: CSS frames, screenshots inside, no stock device photos. Same treatment on the homepage, `/work`, and the case-study hero.

Have a look at [http://localhost:3000](http://localhost:3000) and [http://localhost:3000/work](http://localhost:3000/work). All three projects will show Lift until you drop real `desktop.png` / `mobile.png` into each project folder and we point `preview` at them.

If you want the phone more overlapping, the frames thinner, or a lighter stage behind the devices, say how you’d like it to feel.

---

**User**

This looks good for now. However, when I click on the project and land on the page, I want to change how the project site is displayed. @Browser Open this web page https://themes.shopify.com/themes/enterprise/presets/enterprise and review how Shopify showcase themes. Specifically, they have a desktop mode, mobile mode and full screen mode. Also when the preview is selected, it loads the site within the site so it's seemless and doesn't take the potential customer off the page. Is this possible?

---

**Cursor**

I’ll look at how Shopify’s theme page handles desktop, mobile, and in-page preview, then compare that to your case-study template so I can say what’s realistic.

Yes. The desktop / mobile / fullscreen chrome is straightforward. The “site inside the site” part is also doable, but it only works if the live project allows itself to be embedded.

On [Shopify’s Enterprise theme page](https://themes.shopify.com/themes/enterprise/presets/enterprise), the listing is mostly screenshots and copy. **View demo** opens a preview shell: a toolbar (desktop / mobile / full screen) and the real demo store loaded **in an iframe**. You stay on Shopify; the store is framed underneath. Shopify can do that reliably because they own both the chrome and the demo shops, so they allow the embedding.

Your case-study page is still static: header, then `DevicePreview` (the laptop/phone screenshots), then the written sections. `externalUrl` exists on the project type but is only used as a “Visit site” link, and the placeholders don’t set one yet.

**What would map across**

1. Keep the case-study copy as it is.
2. Replace (or sit above) the screenshot hero with a preview stage:
   - **Desktop** — wide iframe (~1280px)
   - **Mobile** — same iframe in a phone-width frame (~390px)
   - **Full screen** — overlay that fills the viewport, still on your URL
3. Load `project.externalUrl` in one iframe, lazy, ideally after a “Preview site” click so the case study stays fast.

**The catch: framing**

An iframe is blank if the target site sends `X-Frame-Options: DENY` / `SAMEORIGIN` or a CSP `frame-ancestors` that excludes your domain. A lot of Shopify stores and Next.js sites do this by default.

So this is seamless only when:

- you built the site and can allow your portfolio domain, or
- it’s a demo you control (same as Shopify’s theme demos)

For a client store you don’t control, you’ll often need a fallback: keep the screenshots, and “Open live site” in a new tab.

**Practical recommendation**

- Listing cards (`/` and `/work`): keep the laptop/phone stills. Don’t iframe there.
- Case study: interactive preview when `externalUrl` is set and embeddable; screenshots otherwise.
- One iframe, not three. Viewport modes are just CSS.
- Sandbox the iframe so it can’t navigate your tab away.

I can’t build it in Ask mode. Switch to Agent mode if you want that preview shell on the case-study page. You’ll also need a live URL per project (or we can point all three at Lift for now, the same way we reused those screenshots).

---

**User**

Ok let's build that. Here's the target URL for the iframe https://callumcolley.github.io/project-LIFT/

---

**Cursor**

I’ll add a case-study preview shell (desktop / mobile / full screen) and point every project at the Lift URL for now. First I’ll check whether that site allows embedding.

GitHub Pages isn’t blocking embeds, so the iframe should load. Building the preview shell and pointing every case study at the Lift URL.

Full screen is stuck inside the motion wrapper because `transform` creates a containing block. I’ll take the live preview out of that wrapper so it can cover the viewport.

The case-study page now has a live in-page preview, same idea as Shopify’s theme demo: you stay on your site, and Lift loads inside it.

Open any project, for example [http://localhost:3000/work/northshore-coffee-roasters](http://localhost:3000/work/northshore-coffee-roasters).

**What’s there**
- **Desktop** — wide iframe
- **Mobile** — same iframe in a phone frame (no reload)
- **Full screen** — covers the viewport; Escape or the same control exits
- **Open in new tab** / **Visit site** if someone wants the real URL

GitHub Pages isn’t blocking embeds, so Lift loaded cleanly. Listing cards on `/` and `/work` are still the laptop/phone stills.

All three placeholder projects point at `https://callumcolley.github.io/project-LIFT/` for now. Swap `externalUrl` per project when you have real sites. If a future site blocks iframes, the preview shows a short message and the new-tab link.

---

**User**

It's time to replace "working title" with my name. I've decided to go with Callum Colley as the name, this is my name so it makes sense. So Callum Colley will be the main name and beneath it will be like a small line reading Freelance Web Developer. I want this all done as code and no images. 

---

**Cursor**

I’ll swap the temporary “Working Title” wordmark for a code-based lockup: **Callum Colley** with **Freelance Web Developer** underneath, and trace every place the old name is used.

I’ll put the name in `site.ts`, add a small text-only wordmark (name + role), and use it in the header and footer so metadata and copyright update with it.

“Working Title” is gone. The lockup is now **Callum Colley** with **Freelance Web Developer** underneath, all text — no image.

It’s driven from `site.ts` (`name` + `role`) and rendered by a `Wordmark` component in the header and footer. Page titles and copyright use the same name. The hero line is still “Websites that actually pull their weight.” I also swapped the About intro from `[Name]` to Callum.

Have a look at [http://localhost:3000](http://localhost:3000). If you want that subtitle smaller, uppercase, or tighter in the header, say how you’d like it to feel.

---

**User**

Remove the margin top from the freelance web Developer

---

**Cursor**

Removed. **Freelance Web Developer** now sits directly under the name, with no top margin.

---

**User**

On the left side of the site name we just added, I want to add a circular profile imahe of myself here @assets @me.jpeg 

---

**Cursor**

I’ll add your photo as a circular image to the left of the name lockup, using the JPEG in `assets`.

I’ll import the photo into the wordmark and crop it to a circle beside the name, keeping the face in frame.

---

**User**

I'm almost ready to do the final phases for deployment but I haven't completed my "Work" page or uploaded recent project. I'm thinking we can park that for now until after we go live. I will add those in after. For now though, can we come up with a solution to (not completely) hide the "work" but to add a page overlay with opacity and have an animation that says "I'm cooking this up" or something funny along those lines? In addition, you remeber that game Fruit Ninja? I want to add that on the page as a distraction and as like a cool little easter egg for the site. Tell me the plan for achieving the above points.

---

**Cursor**

I’ll check how Work is wired through the site, then outline an overlay plus a fruit-slicing easter egg that doesn’t fully remove the page.

**Work overlay scope**

> **The Work nav item and /work page are easy to overlay. Homepage “Selected work” and case-study URLs (/work/northshore-...) still show the placeholder projects. What should we cover until real work is ready?**
> - Only /work — leave the homepage cards and case-study URLs as they are
> - /work and the homepage Selected work section, but leave case-study URLs reachable if someone has the link ✔
> - Every Work surface: /work, homepage Selected work, and case-study pages

---

**User**

Implement the plan as specified, it is attached for your reference. Do NOT edit the plan file itself.

To-do's from the plan have already been created. Do not create them again. Mark them as in_progress as you work, starting with the first one. Don't stop until you have completed all the to-dos.

---

**Cursor**

I’ll start with the `workLive` flag and overlay, then add the fruit-slicing canvas inside it.

I’ll add the flag and overlay first, then drop the canvas game in so slicing works on `/work` and the homepage section.

I’ll block pointer and keyboard access on the dimmed cards, and let swipes pass through the overlay copy to the canvas.

TypeScript isn’t carrying the null checks into nested functions, so I’ll capture canvas, context, and parent after the guards.

---

**User**

Not what I had in mind. I don't want the game on the homepage. On the homepage, let's blur the preview images so they're unviewable and have an overlay on that section with a message in the middle saying "Coming soon...". On the "Work" page itself, scroll should be disabled and the overlay should have the message to say I'm uploading my work soon or something.... I want the fruit game to be exactly like the one seen in this websites footer here @Browser https://www.palmo.co.in/ Can this be replicated on my work page exactly with the score tallying and the way the fruit trajectory works and the cursor interaction too, I don't want to hold click to interact.

---

**Cursor**

I’ll look at Palmo’s footer game and the current overlay, then change the homepage to a blurred “Coming soon” treatment and match the Work page game to Palmo’s cursor-follow slicing.

I’ll inspect Palmo’s footer game so we can match the hover slice, fruit arcs, and score — without copying their branding.

Palmo slices on pointer movement (no click-hold) and tosses fruit almost straight up. I’ll match that on `/work`, and keep the homepage as a blurred “Coming soon” overlay only.

