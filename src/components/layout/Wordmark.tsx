import Image from "next/image";
import portrait from "../../../assets/me.jpeg";
import { site } from "@/content/site";
import { cx } from "@/lib/cx";

type WordmarkProps = {
  className?: string;
  /** Load the portrait immediately (header). */
  priority?: boolean;
};

/**
 * Text lockup with circular portrait: name on top, role underneath.
 */
export function Wordmark({ className, priority = false }: WordmarkProps) {
  return (
    <span className={cx("flex items-center gap-2.5", className)}>
      <span
        className="relative size-10 shrink-0 overflow-hidden bg-line"
        style={{
          border: "1px solid #f06b3f",
          borderRadius: "50%",
        }}
      >
        <Image
          src={portrait}
          alt=""
          fill
          sizes="100px"
          priority={priority}
          className="object-cover object-[center_18%]"
        />
      </span>
      <span className="flex flex-col items-start leading-none">
        <span className="text-base font-semibold tracking-tight text-foreground">
          {site.name}
        </span>
        <span className="text-[0.6875rem] tracking-wide text-muted">
          {site.role}
        </span>
      </span>
    </span>
  );
}
