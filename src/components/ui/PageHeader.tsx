import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { cx } from "@/lib/cx";
import { Eyebrow } from "./Eyebrow";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Extra content rendered below the description (e.g. meta, CTAs). */
  children?: ReactNode;
  className?: string;
};

/** Top-of-page intro used by inner pages. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}: PageHeaderProps) {
  return (
    <header className={cx("pt-section pb-10 md:pb-14", className)}>
      <Container>
        <Reveal when="enter">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-4 max-w-4xl text-h1 font-semibold">{title}</h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lead text-muted">{description}</p>
          )}
          {children}
        </Reveal>
      </Container>
    </header>
  );
}
