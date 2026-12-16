import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Project } from "@/types/project";

type CaseStudyHeaderProps = {
  project: Project;
};

/** Case study intro: title, summary and a compact meta strip. */
export function CaseStudyHeader({ project }: CaseStudyHeaderProps) {
  const meta: Array<{ label: string; value: string }> = [
    { label: "Platform", value: project.platform },
    { label: "Category", value: project.category },
    { label: "Technologies", value: project.technologies.join(", ") },
  ];

  return (
    <header className="pt-section pb-12 md:pb-16">
      <Container>
        <Reveal when="enter">
          <ArrowLink href="/work" direction="left" className="text-sm text-muted">
            All work
          </ArrowLink>

          <Eyebrow className="mt-10">
            {project.platform} &middot; {project.category}
          </Eyebrow>
          <h1 className="mt-4 max-w-4xl text-h1 font-semibold">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-lead text-muted">{project.summary}</p>
        </Reveal>

        <Reveal>
          <dl className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="mt-1 font-medium">{item.value}</dd>
              </div>
            ))}
            {project.externalUrl && (
              <div>
                <dt className="text-sm text-muted">Live site</dt>
                <dd className="mt-1">
                  <ArrowLink
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit site
                  </ArrowLink>
                </dd>
              </div>
            )}
          </dl>
        </Reveal>
      </Container>
    </header>
  );
}
