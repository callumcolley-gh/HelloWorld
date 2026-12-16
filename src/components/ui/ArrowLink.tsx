import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";
import { ArrowIcon, type ArrowDirection } from "./ArrowIcon";

type ArrowLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "className"> & {
  direction?: ArrowDirection;
  className?: string;
};

const hoverShift: Record<ArrowDirection, string> = {
  right: "group-hover:translate-x-0.5",
  down: "group-hover:translate-y-0.5",
  left: "group-hover:-translate-x-0.5",
};

/** Inline text link with a trailing arrow, e.g. "View case study →". */
export function ArrowLink({
  children,
  direction = "right",
  className,
  ...props
}: ArrowLinkProps) {
  return (
    <Link
      {...props}
      className={cx(
        "group inline-flex items-center gap-1.5 font-medium text-foreground transition-colors duration-200 hover:text-accent",
        className,
      )}
    >
      {direction === "left" && (
        <ArrowIcon
          direction="left"
          className={cx("transition-transform duration-200", hoverShift.left)}
        />
      )}
      <span>{children}</span>
      {direction !== "left" && (
        <ArrowIcon
          direction={direction}
          className={cx("transition-transform duration-200", hoverShift[direction])}
        />
      )}
    </Link>
  );
}
