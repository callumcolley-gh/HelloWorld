import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Start a project",
  description:
    "Tell me about your website or Shopify project. A short enquiry form, read personally, with an honest reply about whether it's a good fit.",
  path: "/contact",
});

const inlineLink =
  "text-foreground underline underline-offset-4 transition-colors hover:text-accent";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell me what you're working on."
        description="A few details are enough to start. If it's a good fit, we'll figure out the rest."
      />

      <Container className="grid gap-14 pb-section lg:grid-cols-12 lg:gap-16">
        <aside className="lg:col-span-4">
          <Reveal>
          <div className="border-t border-line pt-6">
            <h2 className="text-sm text-muted">What happens next</h2>
            <p className="mt-3 text-lg text-muted">
              I read every enquiry personally and reply with an honest view of
              whether I can help and what I&apos;d suggest. No sales call unless
              you want one.
            </p>
          </div>
          <div className="mt-8 border-t border-line pt-6">
            <h2 className="text-sm text-muted">Not ready for a form?</h2>
            <p className="mt-3 text-lg text-muted">
              Have a look at the{" "}
              <Link href="/work" className={inlineLink}>
                work
              </Link>{" "}
              and{" "}
              <Link href="/services" className={inlineLink}>
                services
              </Link>{" "}
              first and come back when you&apos;re ready.
            </p>
          </div>
          </Reveal>
        </aside>

        <div className="lg:col-span-8">
          <Reveal delay={0.06}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </>
  );
}
