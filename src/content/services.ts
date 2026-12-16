/**
 * Service categories. Descriptions follow Docs/content.md §5 (outcome-led);
 * example scopes come from Docs/strategy.md §3.
 */
export type Service = {
  id: string;
  title: string;
  description: string;
  /** Typical things this covers. Shown on /services only. */
  includes: string[];
};

export const services: Service[] = [
  {
    id: "shopify",
    title: "Shopify",
    description:
      "Custom Shopify development, theme work and e-commerce functionality, including Shopify Plus and B2B.",
    includes: [
      "Store setup and migrations",
      "Theme customisation and upgrades",
      "Shopify Plus and B2B implementation",
      "Custom functionality, integrations and apps",
      "Performance and conversion improvements",
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    description:
      "Online stores designed and built around usability, performance and conversion.",
    includes: [
      "New store builds and redesigns",
      "Product and catalogue implementation",
      "Checkout and conversion improvements",
      "UX improvements",
      "Integrations with the systems you already use",
    ],
  },
  {
    id: "business-websites",
    title: "Business websites",
    description:
      "Modern websites that make small businesses look credible and make it easy for customers to take action.",
    includes: [
      "Brochure and service-business websites",
      "Professional company websites",
      "Portfolio websites",
      "SEO foundations and fast, mobile-first builds",
    ],
  },
  {
    id: "landing-pages",
    title: "Landing pages",
    description: "Focused pages built around one goal.",
    includes: [
      "Campaign and product launch pages",
      "Lead capture pages",
      "Fast, measurable and easy to iterate on",
    ],
  },
  {
    id: "website-improvements",
    title: "Website improvements",
    description:
      "Fix, improve or modernise an existing website without necessarily starting from scratch.",
    includes: [
      "Fixing broken layouts and functionality",
      "Mobile UX and speed improvements",
      "SEO foundations",
      "Making an existing site look more professional",
      "Adding a feature without rebuilding everything",
    ],
  },
];
