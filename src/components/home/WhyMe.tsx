import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasons } from "@/content/why";

/** Differentiation: why this is not a typical agency or freelancer. */
export function WhyMe() {
  return (
    <Section divider>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Why work with me"
            title="No layers. No jargon. Just someone who knows how websites work."
          />
        </div>

        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
          {reasons.map((reason) => (
            <li key={reason.title} className="border-t border-line">
              <Reveal className="py-6">
                <h3 className="font-semibold">{reason.title}</h3>
                <p className="mt-2 text-muted">{reason.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
