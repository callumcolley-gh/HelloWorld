import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectCard } from "@/components/work/ProjectCard";
import { WorkPlayground } from "@/components/work/WorkPreviewOverlay";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Selected Shopify, e-commerce and business website projects: what the problem was, what changed and why it mattered.",
  path: "/work",
});

export default function WorkPage() {
  if (!site.workLive) {
    return <WorkPlayground />;
  }

  const [first, ...rest] = projects;

  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Projects that had a job to do."
        description="A selection of recent work. Each one focuses on the problem, what was built and what changed as a result, rather than a list of technologies."
      />

      <Container className="pb-section">
        {first && (
          <div className="grid gap-14 md:gap-16">
            <Reveal>
              <ProjectCard project={first} featured headingLevel="h2" />
            </Reveal>
            {rest.length > 0 && (
              <div className="grid gap-14 md:grid-cols-2 md:gap-10">
                {rest.map((project, index) => (
                  <Reveal key={project.slug} delay={index * 0.06}>
                    <ProjectCard project={project} headingLevel="h2" />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        )}
      </Container>

      <CtaBlock />
    </>
  );
}
