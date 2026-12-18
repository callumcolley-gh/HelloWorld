import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { ArrowLink } from "@/components/ui/ArrowLink";
import mark from "../../../assets/cc-mark.png";
import { Container } from "./Container";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <Container className="grid gap-12 py-16 md:grid-cols-[1fr_auto] md:gap-24">
        <div className="max-w-md">
          <Link href="/" aria-label={`${site.name}, ${site.role}`}>
            <Wordmark />
          </Link>
          <p className="mt-4 text-muted">{site.tagline}</p>
          <ArrowLink href={site.cta.primary.href} className="mt-6">
            {site.cta.primary.label}
          </ArrowLink>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-col gap-3">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-line">
        <Container className="flex items-center justify-between gap-6 py-6">
          <p className="text-sm text-muted">
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <Image src={mark} alt="" className="h-8 w-auto" />
        </Container>
      </div>
    </footer>
  );
}
