import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { DevicePreview } from "@/components/work/DevicePreview";
import { cx } from "@/lib/cx";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  /** Larger treatment, e.g. the first item in a grid. */
  featured?: boolean;
  /** Match the surrounding document outline (h3 under a section h2, h2 on the index). */
  headingLevel?: "h2" | "h3";
  /** Soft-hide screenshots while work is still cooking. */
  blurPreview?: boolean;
  className?: string;
};

export function ProjectCard({
  project,
  featured = false,
  headingLevel: Heading = "h3",
  blurPreview = false,
  className,
}: ProjectCardProps) {
  const preview = project.preview;

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cx("group block", className)}
      aria-label={`${project.title}: view case study`}
    >
      {preview ? (
        <DevicePreview
          desktop={{
            ...preview.desktop,
            alt: `${project.title} on desktop`,
          }}
          mobile={{
            ...preview.mobile,
            alt: `${project.title} on mobile`,
          }}
          featured={featured}
          priority={featured}
          decorative
          blurred={blurPreview}
        />
      ) : (
        <div
          className={cx(
            "relative w-full overflow-hidden bg-line",
            featured ? "aspect-[16/9]" : "aspect-[16/10]",
          )}
        >
          <span className="absolute bottom-4 left-4 text-xs text-muted">
            {project.platform}
          </span>
        </div>
      )}

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <Heading className={cx("font-semibold", featured ? "text-h3" : "text-lg")}>
            {project.title}
          </Heading>
          <p className="mt-2 max-w-xl text-muted">{project.summary}</p>
          <p className="mt-3 text-sm text-muted">
            {project.platform} &middot; {project.category}
          </p>
        </div>
        <span className="mt-1 hidden shrink-0 items-center gap-1.5 text-sm font-medium transition-colors group-hover:text-accent sm:inline-flex">
          View case study
          <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
