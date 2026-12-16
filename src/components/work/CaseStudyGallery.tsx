import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { DevicePreview } from "@/components/work/DevicePreview";
import { SitePreview } from "@/components/work/SitePreview";
import type { Project } from "@/types/project";

type CaseStudyGalleryProps = {
  project: Project;
};

/**
 * Project visuals. A live in-page preview when a URL exists; otherwise
 * screenshots or the device-frame composition.
 */
export function CaseStudyGallery({ project }: CaseStudyGalleryProps) {
  const [cover, ...rest] = project.images;

  return (
    <Container className="pb-12 md:pb-16">
      {project.externalUrl ? (
        <SitePreview title={project.title} url={project.externalUrl} />
      ) : (
      <Reveal>
        {cover ? (
          <div className="grid gap-6 md:gap-8">
            <Image
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              sizes="(min-width: 1280px) 1280px, 100vw"
              priority
              className="w-full bg-line"
            />
            {rest.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2 md:gap-8">
                {rest.map((image) => (
                  <Image
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="w-full bg-line"
                  />
                ))}
              </div>
            )}
          </div>
        ) : project.preview ? (
          <DevicePreview
            desktop={{
              ...project.preview.desktop,
              alt: `${project.title} on desktop`,
            }}
            mobile={{
              ...project.preview.mobile,
              alt: `${project.title} on mobile`,
            }}
            featured
            priority
          />
        ) : (
          <div
            aria-hidden="true"
            className="relative aspect-[16/9] w-full bg-line"
          >
            <span className="absolute bottom-4 left-4 text-xs text-muted">
              {project.platform}
            </span>
          </div>
        )}
      </Reveal>
      )}

      {project.externalUrl && cover && (
        <div className="mt-10 grid gap-6 md:gap-8">
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="w-full bg-line"
          />
          {rest.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 md:gap-8">
              {rest.map((image) => (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="w-full bg-line"
                />
              ))}
            </div>
          )}
        </div>
      )}
    </Container>
  );
}
