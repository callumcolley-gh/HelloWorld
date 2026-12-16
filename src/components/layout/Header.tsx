import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { Wordmark } from "./Wordmark";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background">
      <Container className="flex h-[4.25rem] items-center justify-between gap-6">
        <Link
          href="/"
          className="relative z-50"
          aria-label={`${site.name}, ${site.role}`}
        >
          <Wordmark priority />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            <NavLinks
              className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
              activeClassName="text-foreground"
            />
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button href={site.cta.primary.href} size="sm" className="relative z-50">
            {site.cta.primary.label}
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
