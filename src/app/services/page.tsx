import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Shopify development, e-commerce, business websites, landing pages and website improvements for UK small businesses. Built properly, quoted on scope.",
  path: "/services",
});

/** Services overview. One concise block per category; no individual service pages yet. */
export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Websites and stores with a job to do."
        description="Five things I do well. Every project is quoted on scope, not on a package list, so if you're not sure which of these you need, just describe the problem."
      />

      <Container className="pb-section">
        <ol className="border-t border-line">
          {services.map((service, index) => (
            <li
              key={service.id}
              id={service.id}
              className="scroll-mt-[4.25rem] border-b border-line"
            >
              <Reveal
                delay={index * 0.05}
                className="grid gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-14"
              >
              <span className="text-sm text-muted md:col-span-1">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="md:col-span-5">
                <h2 className="text-h2 font-semibold">{service.title}</h2>
                <p className="mt-4 max-w-md text-lead text-muted">
                  {service.description}
                </p>
              </div>

              <div className="md:col-span-5 md:col-start-8">
                <h3 className="text-sm text-muted">Typically includes</h3>
                <ul className="mt-3 space-y-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>

      <CtaBlock
        title="Not sure which of these you need?"
        description="That's normal. Tell me what's going on with your site or store and I'll tell you what I'd do about it."
      />
    </>
  );
}
