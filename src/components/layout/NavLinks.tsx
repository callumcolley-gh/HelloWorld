"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { cx } from "@/lib/cx";

type NavLinksProps = {
  /** Class applied to each link. Active links also get `activeClassName`. */
  className?: string;
  activeClassName?: string;
  onNavigate?: () => void;
};

export function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Primary navigation links with aria-current on the active route. */
export function NavLinks({
  className,
  activeClassName,
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <>
      {site.nav.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              className={cx(className, active && activeClassName)}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}
