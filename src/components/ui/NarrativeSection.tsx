import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { cx } from "@/lib/cx";
import { Eyebrow } from "./Eyebrow";

type NarrativeSectionProps = {
  label: string;
  title: string;
  children: ReactNode;
  id?: string;
  className?: string;
};

/** Label left, heading and prose right. Used for case studies and long-form pages. */
export function NarrativeSection({
  label,
  title,
  children,
  id,
  className,
}: NarrativeSectionProps) {
  return (
    <section
      id={id}
      className={cx("scroll-mt-[4.25rem] border-t border-line py-12 md:py-16", className)}
    >
      <Container>
        <Reveal className="grid gap-6 md:grid-cols-12">
          <Eyebrow className="md:col-span-3">{label}</Eyebrow>
          <div className="md:col-span-8 lg:col-span-7">
            <h2 className="text-h3 font-semibold">{title}</h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
              {children}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
