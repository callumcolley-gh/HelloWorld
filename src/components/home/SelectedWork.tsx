import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ComingSoonOverlay } from "@/components/work/WorkPreviewOverlay";
import { getFeaturedProjects } from "@/content/projects";
import { site } from "@/content/site";

/** Proof: show real work as early as possible. */
export function SelectedWork() {
  const [first, ...rest] = getFeaturedProjects();

  if (!first) return null;

  return (
    <Section id="work" className="scroll-mt-[4.25rem]">
      <div className="relative">
        <div {...(!site.workLive ? { inert: true } : {})}>
          <SectionHeading
            eyebrow="Selected work"
            title="Recent projects"
            description="Outcomes and interesting problems, not just a list of technologies."
            action={<ArrowLink href="/work">All work</ArrowLink>}
          />

          <div className="mt-14 grid gap-14 md:gap-16">
            <Reveal>
              <ProjectCard project={first} featured blurPreview={!site.workLive} />
            </Reveal>

            {rest.length > 0 && (
              <div className="grid gap-14 md:grid-cols-2 md:gap-10">
                {rest.map((project, index) => (
                  <Reveal key={project.slug} delay={index * 0.06}>
                    <ProjectCard
                      project={project}
                      blurPreview={!site.workLive}
                    />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
        {!site.workLive && <ComingSoonOverlay />}
      </div>
    </Section>
  );
}
