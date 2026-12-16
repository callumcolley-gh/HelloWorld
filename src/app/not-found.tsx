import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container className="py-section">
      <p className="text-sm text-muted">404</p>
      <h1 className="mt-4 text-h1 font-semibold">That page doesn&apos;t exist.</h1>
      <p className="mt-6 max-w-xl text-lead text-muted">
        Either the link is wrong or the page has moved. The rest of the site is
        still where it should be.
      </p>
      <div className="mt-10 flex flex-wrap gap-6">
        <ArrowLink href="/">Back to home</ArrowLink>
        <ArrowLink href={site.cta.primary.href}>{site.cta.primary.label}</ArrowLink>
      </div>
    </Container>
  );
}
