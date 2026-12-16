import type { ComponentPropsWithoutRef } from "react";
import { Container } from "@/components/layout/Container";
import { cx } from "@/lib/cx";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  /** Draw a hairline above the section. */
  divider?: boolean;
};

/** Full-width page section with vertical rhythm and an inner Container. */
export function Section({
  divider = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cx("py-section", divider && "border-t border-line", className)}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}
