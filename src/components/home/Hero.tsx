import { Container } from "@/components/layout/Container";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/content/site";

/** Above the fold: what is offered + primary CTA. Copy is provisional (Docs/content.md §3). */
export function Hero() {
  return (
    <section className="pt-section pb-section md:pt-[calc(var(--spacing-section)*1.5)]">
      <Container>
        <Reveal when="enter">
          <Eyebrow>Independent web development, UK</Eyebrow>
        </Reveal>

        <Reveal when="enter" delay={0.06}>
          <h1 className="mt-6 max-w-5xl text-display font-semibold">
            {site.tagline}
          </h1>
        </Reveal>

        <Reveal
          when="enter"
          delay={0.12}
          className="mt-10 grid gap-10 md:grid-cols-12 md:items-end"
        >
          <p className="max-w-xl text-lead text-muted md:col-span-7">
            Shopify stores, e-commerce and business websites built properly,
            without the agency bullshit.
          </p>

          <div className="flex flex-wrap items-center gap-6 md:col-span-5 md:justify-end">
            <Magnetic>
              <Button href={site.cta.primary.href} size="lg">
                {site.cta.primary.label}
                <ArrowIcon />
              </Button>
            </Magnetic>
            <ArrowLink href="#work" direction="down">
              {site.cta.secondary.label}
            </ArrowLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
