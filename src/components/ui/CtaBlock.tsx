import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/content/site";
import { ArrowIcon } from "./ArrowIcon";
import { Button } from "./Button";
import { Section } from "./Section";

type CtaBlockProps = {
  title?: string;
  description?: string;
};

/** Closing call to action used on the homepage and inner pages (Docs/content.md §8). */
export function CtaBlock({
  title = "Got something that needs building?",
  description = "Tell me what you're working on. If it's a good fit, we'll figure out the rest.",
}: CtaBlockProps) {
  return (
    <Section divider className="md:py-[calc(var(--spacing-section)*1.5)]">
      <Reveal className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <h2 className="text-h1 font-semibold">{title}</h2>
          <p className="mt-6 max-w-xl text-lead text-muted">{description}</p>
        </div>
        <div className="md:col-span-4 md:flex md:justify-end">
          <Magnetic>
            <Button href={site.cta.primary.href} size="lg">
              {site.cta.primary.label}
              <ArrowIcon />
            </Button>
          </Magnetic>
        </div>
      </Reveal>
    </Section>
  );
}
