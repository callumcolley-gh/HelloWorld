/** Portfolio project / case study. Fields follow Docs/technical-spec.md §4. */
export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  title: string;
  slug: string;
  /** One or two sentences for cards and listings. */
  summary: string;
  /** e.g. "Shopify redesign", "Business website" */
  category: string;
  /** e.g. "Shopify", "Next.js" */
  platform: string;
  /** Longer overview shown at the top of the case study. */
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string[];
  images: ProjectImage[];
  /** Device-framed pair used on cards and as the case-study hero. */
  preview?: {
    desktop: ProjectImage;
    mobile: ProjectImage;
  };
  externalUrl?: string;
  /** Shown in "Selected work" on the homepage. */
  featured?: boolean;
};
