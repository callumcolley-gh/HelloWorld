import type { Project, ProjectImage } from "@/types/project";

/**
 * Temporary shared screenshots so the device frames can be reviewed.
 * Replace per project once real captures exist.
 */
const placeholderPreview = {
  desktop: {
    src: "/work/lift/desktop.png",
    alt: "Desktop website preview",
    width: 2760,
    height: 1730,
  },
  mobile: {
    src: "/work/lift/mobile.png",
    alt: "Mobile website preview",
    width: 805,
    height: 1743,
  },
} as const satisfies { desktop: ProjectImage; mobile: ProjectImage };

/** Temporary shared live preview. Replace per project once real URLs exist. */
const placeholderUrl = "https://callumcolley.github.io/project-LIFT/";

/**
 * PLACEHOLDER CONTENT.
 * These three projects are fictional stand-ins so the layout can be built and
 * reviewed. Replace them with real case studies and screenshots before launch.
 * Order here is the display order on /work and the homepage.
 */
export const projects: Project[] = [
  {
    title: "Northshore Coffee Roasters",
    slug: "northshore-coffee-roasters",
    summary:
      "Shopify redesign for a specialty roaster whose store looked great on desktop and fell apart on phones, where most of its orders came from.",
    category: "Store redesign",
    platform: "Shopify",
    description:
      "Northshore sells single-origin coffee and subscriptions direct to consumers. The existing theme had been heavily modified over four years by three different people and had become slow, fragile and awkward to update.",
    challenge:
      "Mobile conversion was roughly half of desktop. Page speed scores were poor, subscription options were buried below the fold and the team had stopped touching the theme for fear of breaking it.",
    solution:
      "Rebuilt the storefront on a clean Online Store 2.0 theme with a mobile-first product page, a simplified subscription selector and structured sections the team can edit themselves. Removed six redundant apps and replaced them with lightweight native functionality.",
    outcome:
      "Mobile conversion rate up, load time cut by more than half, and the team now manages seasonal campaigns without a developer.",
    technologies: ["Shopify", "Liquid", "Online Store 2.0", "Shopify Subscriptions"],
    images: [],
    preview: placeholderPreview,
    externalUrl: placeholderUrl,
    featured: true,
  },
  {
    title: "Hale & Co. Solicitors",
    slug: "hale-and-co-solicitors",
    summary:
      "A credible, fast business website for a regional law firm replacing a decade-old site that undersold the practice.",
    category: "Business website",
    platform: "Next.js",
    description:
      "Hale & Co. is a five-partner firm competing with larger practices for commercial and private clients. Their website was the first thing prospective clients saw and it was doing them no favours.",
    challenge:
      "The old site was slow, not mobile-friendly and made it hard to find the right person to contact. Enquiries mostly arrived by phone because the online forms did not inspire confidence.",
    solution:
      "Designed and built a focused site around practice areas and people, with clear routes to the right contact. Static rendering, optimised imagery and a properly validated enquiry form.",
    outcome:
      "Web enquiries became a meaningful channel for the first time, and the firm now looks like the practice it actually is.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    images: [],
    preview: placeholderPreview,
    externalUrl: placeholderUrl,
    featured: true,
  },
  {
    title: "Fieldstone Garden Supplies",
    slug: "fieldstone-garden-supplies",
    summary:
      "Website rescue for a garden centre whose e-commerce site was broken in ways nobody could diagnose, fixed without a rebuild.",
    category: "Website improvements",
    platform: "Shopify",
    description:
      "Fieldstone had a working store with a real customer base, but a string of small problems was costing sales: broken filters, a checkout error on certain postcodes and a layout that collapsed on tablets.",
    challenge:
      "The business could not justify a full rebuild, and previous developers had recommended exactly that. They needed the existing site to work properly and to stop losing orders.",
    solution:
      "Audited the theme and apps, fixed the root causes rather than the symptoms, tidied the layout and added a delivery-area check so customers found out early rather than at checkout.",
    outcome:
      "Checkout errors eliminated, a stable site the owners trust again, and a fraction of the cost of starting over.",
    technologies: ["Shopify", "Liquid", "JavaScript"],
    images: [],
    preview: placeholderPreview,
    externalUrl: placeholderUrl,
    featured: true,
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
