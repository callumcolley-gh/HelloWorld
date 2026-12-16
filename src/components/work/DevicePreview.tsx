import Image from "next/image";
import { cx } from "@/lib/cx";
import type { ProjectImage } from "@/types/project";

type DevicePreviewProps = {
  desktop: ProjectImage;
  mobile: ProjectImage;
  /** Larger composition for the lead card or case-study hero. */
  featured?: boolean;
  priority?: boolean;
  /** Hide screenshot names when the parent link already labels the project. */
  decorative?: boolean;
  /** Blur screenshots so they cannot be read while work is unpublished. */
  blurred?: boolean;
  className?: string;
};

/**
 * Laptop + phone frames, in the spirit of Shopify's theme preview.
 * Chrome is CSS, not a stock mockup photo. Screenshots sit inside the screens.
 */
export function DevicePreview({
  desktop,
  mobile,
  featured = false,
  priority = false,
  decorative = false,
  blurred = false,
  className,
}: DevicePreviewProps) {
  return (
    <div
      className={cx(
        "relative w-full overflow-hidden bg-line",
        "aspect-[16/10]",
        className,
      )}
    >
      {/* Laptop */}
      <div
        className={cx(
          "absolute top-[12%] left-[5%] flex flex-col",
          featured ? "w-[72%] sm:w-[70%]" : "w-[74%]",
        )}
      >
        <div className="rounded-[0.65rem] bg-background p-[3px] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)] ring-1 ring-foreground/10 sm:rounded-[0.85rem] sm:p-1">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.4rem] bg-background sm:rounded-[0.5rem]">
            <Image
              src={desktop.src}
              alt={decorative ? "" : desktop.alt}
              fill
              sizes={
                featured
                  ? "(min-width: 1280px) 900px, 90vw"
                  : "(min-width: 768px) 40vw, 90vw"
              }
              priority={priority}
              className={cx(
                "object-cover object-top",
                blurred && "scale-110 blur-2xl",
              )}
            />
          </div>
        </div>
        <div className="mx-auto h-1.5 w-[38%] rounded-b-sm bg-background ring-1 ring-foreground/10" />
      </div>

      {/* Phone */}
      <div
        className={cx(
          "absolute right-[5%] bottom-[7%] w-[26%] max-w-36 min-w-[4.5rem] sm:right-[7%] sm:w-[22%] sm:max-w-none",
          featured && "sm:bottom-[8%] sm:w-[20%]",
        )}
      >
        <div className="rounded-[1rem] bg-background p-[3px] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.9)] ring-1 ring-foreground/12 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 sm:rounded-[1.15rem] sm:p-1">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[0.8rem] bg-background sm:rounded-[0.9rem]">
            <span
              aria-hidden="true"
              className="absolute top-1.5 left-1/2 z-10 h-1 w-8 -translate-x-1/2 rounded-full bg-background/80 sm:top-2 sm:h-1.5 sm:w-10"
            />
            <Image
              src={mobile.src}
              alt={decorative ? "" : mobile.alt}
              fill
              sizes="(min-width: 768px) 180px, 28vw"
              priority={priority}
              className={cx(
                "object-cover object-top",
                blurred && "scale-110 blur-2xl",
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
