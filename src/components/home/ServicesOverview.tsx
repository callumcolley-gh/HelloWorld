import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/services";

/** Capability: what can be built. Editorial rows rather than a card grid. */
export function ServicesOverview() {
  return (
    <Section divider>
      <SectionHeading
        eyebrow="Services"
        title="What I build"
        action={<ArrowLink href="/services">All services</ArrowLink>}
      />

      <ul className="mt-14 border-t border-line">
        {services.map((service, index) => (
          <li key={service.id} className="border-b border-line">
            <Reveal
              delay={index * 0.04}
              className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8"
            >
            <span className="text-sm text-muted md:col-span-1">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-h3 font-semibold transition-colors duration-200 group-hover:text-accent md:col-span-4">
              {service.title}
            </h3>
            <p className="text-muted md:col-span-6">{service.description}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
