import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { CaseStudyGallery } from "@/components/work/CaseStudyGallery";
import { CaseStudyHeader } from "@/components/work/CaseStudyHeader";
import { NarrativeSection } from "@/components/ui/NarrativeSection";
import { getProjectBySlug, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

/** Only slugs from the data file exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

/** Case study template. Structure follows Docs/sitemap.md §1. */
export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article>
      <CaseStudyHeader project={project} />
      <CaseStudyGallery project={project} />

      <NarrativeSection label="Overview" title="The client and the problem">
        <p>{project.description}</p>
      </NarrativeSection>

      <NarrativeSection label="Challenge" title="What was getting in the way">
        <p>{project.challenge}</p>
      </NarrativeSection>

      <NarrativeSection label="Solution" title="What was built">
        <p>{project.solution}</p>
      </NarrativeSection>

      <NarrativeSection label="Outcome" title="What changed">
        <p>{project.outcome}</p>
      </NarrativeSection>

      <CtaBlock
        title="Got a similar problem?"
        description="Tell me what's going on with your site or store. If it's a good fit, we'll figure out the rest."
      />
    </article>
  );
}
