import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "@/content/process";

/** Remove uncertainty about working together. Five steps, kept simple. */
export function Process() {
  return (
    <Section divider>
      <SectionHeading
        eyebrow="Process"
        title="How it works"
        description="Five steps. No mysterious packages, no drawn-out process."
      />

      <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
        {process.map((step, index) => (
          <li
            key={step.number}
            className="border-t border-line sm:last:col-span-2 lg:last:col-span-1"
          >
            <Reveal delay={index * 0.05} className="pt-6">
              <span className="text-sm text-muted">{step.number}</span>
              <h3 className="mt-3 text-h3 font-semibold">{step.title}</h3>
              <p className="mt-3 text-muted">{step.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
