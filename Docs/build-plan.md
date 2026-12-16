# Build Plan

## Important Instruction

Do not immediately start implementing the entire website.

First inspect all project documentation and produce an implementation
plan.

The implementation plan should identify: - assumptions - missing
information - architectural decisions - required dependencies -
component structure - route structure - content/data structure - risks -
suggested build sequence

Wait for explicit approval before making substantial implementation
changes.

## Phase 0 --- Repository Inspection

Before coding: 1. Inspect the repository. 2. Identify existing files and
configuration. 3. Check whether a project already exists. 4. Identify
installed dependencies. 5. Review any existing README or documentation.
6. Do not destroy or replace existing work without explaining why.

## Phase 1 --- Project Foundation

After plan approval: 1. Initialise or cleanly configure the Next.js
application. 2. Configure TypeScript. 3. Configure Tailwind CSS. 4.
Configure animation tooling. 5. Establish global styles. 6. Establish
typography. 7. Establish design tokens. 8. Create the main layout.

## Phase 2 --- Global UI

Build: - header - navigation - mobile navigation - CTA button/link
system - footer - global page transitions if appropriate

## Phase 3 --- Homepage

Build in this order: 1. Hero 2. Selected work 3. Positioning/value
proposition 4. Services 5. Why work with me 6. Process 7. Final CTA 8.
Footer

Do not add sections that are not justified by the strategy.

## Phase 4 --- Portfolio

Build: - work index - reusable project card - case study route - case
study template - project data structure

Portfolio content should be easy to add or edit later.

## Phase 5 --- Services

Build the services overview.

Keep the first version concise. Individual service pages should only be
created when there is a clear reason.

## Phase 6 --- About

Build a short, high-quality About page.

Avoid turning it into a CV.

## Phase 7 --- Contact

Build: - enquiry form - validation - success state - error state - spam
protection - server-side handling where required

The form should be genuinely usable rather than a visual mock-up.

## Phase 8 --- Motion & Polish

After the core site works: 1. Add entrance animations. 2. Add hover
interactions. 3. Add project transitions. 4. Add subtle scroll
interactions where useful. 5. Test reduced-motion behaviour.

Do not polish animations before the core layout and functionality are
stable.

## Phase 9 --- Responsive QA

Test: - mobile - tablet - laptop - large desktop

Pay particular attention to: - navigation - typography - hero
composition - project imagery - buttons - forms - horizontal overflow -
animation performance

## Phase 10 --- SEO & Performance

Implement: - metadata - sitemap - robots - structured data where
appropriate - image optimisation - font optimisation - performance
improvements

## Phase 11 --- Final QA

Check: - all routes - all links - all buttons - contact form - keyboard
navigation - focus states - reduced motion - console errors - responsive
layout - metadata - page titles - images - accessibility -
build/deployment

## Coding Standards

-   Prefer small reusable components.
-   Avoid unnecessary abstraction.
-   Avoid duplicated content.
-   Keep components readable.
-   Use TypeScript properly.
-   Do not use `any` unless there is a strong reason.
-   Prefer server components where appropriate.
-   Use client components only when interactivity requires them.
-   Keep animations isolated and maintainable.
-   Do not add dependencies without justification.

## Design Standards

The finished site must not look like a generic template.

Avoid: - generic SaaS gradients - excessive glassmorphism - stock
photos - huge collections of cards - unnecessary rounded containers
everywhere - meaningless animations - template-like section repetition

The website should feel intentionally designed.

## Final Instruction

When implementation is complete, provide a concise summary of: - what
was built - important technical decisions - files/components created -
anything still requiring user input - anything that should be reviewed
manually
