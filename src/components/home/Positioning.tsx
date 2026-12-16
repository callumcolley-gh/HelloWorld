import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";

/** Value proposition: between the template freelancer and the bloated agency (Docs/strategy.md §1). */
export function Positioning() {
  return (
    <Section divider>
      <Reveal className="grid gap-8 md:grid-cols-12">
        <Eyebrow className="md:col-span-3">The short version</Eyebrow>
        <div className="md:col-span-9 lg:col-span-8">
          <p className="text-h2 font-semibold">
            There&apos;s the freelancer who drops a template on you, and the
            agency that bills you for meetings. This is the third option.
          </p>
          <p className="mt-8 max-w-2xl text-lead text-muted">
            One experienced developer who designs and builds the whole thing,
            properly, and stays close enough to the work to make sure it
            actually performs. Serious websites for businesses that need them
            to do a job.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
