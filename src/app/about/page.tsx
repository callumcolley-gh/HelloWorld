import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { NarrativeSection } from "@/components/ui/NarrativeSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { about } from "@/content/about";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Independent UK web developer building Shopify stores, e-commerce and business websites. Direct communication, development-first, no agency layers.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title={about.title} description={about.intro} />

      {/* Portrait placeholder: replace with a real photo (no stock imagery). */}
      <Container className="pb-12 md:pb-16">
        <Reveal>
          <div
            aria-hidden="true"
            className="aspect-[16/7] w-full bg-line md:aspect-[21/7]"
          />
        </Reveal>
      </Container>

      <NarrativeSection label="Background" title={about.background.title}>
        {about.background.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </NarrativeSection>

      <NarrativeSection label="Strengths" title={about.strengths.title}>
        <ul className="space-y-3">
          {about.strengths.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-[0.75em] size-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </NarrativeSection>

      <NarrativeSection label="Approach" title={about.approach.title}>
        {about.approach.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </NarrativeSection>

      <CtaBlock
        title="Want to work directly with the person building it?"
        description="Tell me what you're working on. If it's a good fit, we'll figure out the rest."
      />
    </>
  );
}
