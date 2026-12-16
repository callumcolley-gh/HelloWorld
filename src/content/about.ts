/**
 * About page content. Short and personality-driven, not a CV (Docs/build-plan.md Phase 6).
 *
 * PLACEHOLDERS: anything in [square brackets] is a fact the docs don't provide.
 * Replace with real details before launch.
 */
export const about = {
  title: "One developer. No layers. Websites that do what they're supposed to.",
  intro:
    "I'm Callum, an independent web developer based in [Location], UK. I design and build websites and Shopify stores for small businesses that need them to work, not just exist.",

  background: {
    title: "Where this comes from",
    paragraphs: [
      "I've spent [X] years building for the web, [most of it on e-commerce and Shopify / including time at agencies and in-house teams]. I've seen what happens when a business pays agency prices for a templated site, and what happens when a cheap build falls over the first time it matters.",
      "This business exists to be the option in between: someone who can design, build and ship the whole thing to a high standard, and who you can actually talk to.",
    ],
  },

  strengths: {
    title: "What I'm good at",
    items: [
      "Shopify theme development, Liquid, Online Store 2.0, Shopify Plus and B2B",
      "Modern front-end builds with Next.js, React and TypeScript",
      "Performance, accessibility and SEO foundations done as standard",
      "Diagnosing and fixing existing sites rather than defaulting to a rebuild",
      "Integrations between a website or store and the systems behind it",
    ],
  },

  approach: {
    title: "How I work",
    paragraphs: [
      "Plainly. You'll get an honest view of what your site needs, what it doesn't, and roughly what it will take. If a fix will do the job, I'll say so rather than sell you a rebuild.",
      "Directly. There's no account manager between us. The person you brief is the person doing the work, which means fewer misunderstandings and faster decisions.",
      "Properly. Fast, accessible and easy to maintain are not extras. They're what a website built by someone who understands how websites work should look like.",
    ],
  },
} as const;
