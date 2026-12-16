/**
 * Single source of truth for site-wide configuration.
 * Brand lockup: name + role. Referenced from here only.
 */
export const site = {
  name: "Callum Colley",
  role: "Freelance Web Developer",
  tagline: "Websites that actually pull their weight.",
  description:
    "Independent web developer building Shopify stores, e-commerce and business websites for UK small businesses. Built properly, no agency layers.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_GB",
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  cta: {
    primary: { label: "Start a project", href: "/contact" },
    secondary: { label: "See my work", href: "/work" },
  },
  /**
   * When false, homepage Selected work is blurred + “Coming soon”,
   * and /work is a locked fruit-slice holding screen. Flip to true when
   * real case studies replace the placeholders.
   */
  workLive: false as boolean,
} as const;

export type NavItem = (typeof site.nav)[number];
