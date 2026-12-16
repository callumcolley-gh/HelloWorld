import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";

/** Small muted label placed above headings. */
export function Eyebrow({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className={cx("text-sm font-medium tracking-wide text-muted", className)}
      {...props}
    />
  );
}
