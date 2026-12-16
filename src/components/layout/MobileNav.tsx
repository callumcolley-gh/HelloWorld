"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content/site";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import { NavLinks } from "./NavLinks";

/**
 * Mobile navigation: a toggle button in the header and a full-screen panel.
 * Closes on route change and Escape; locks body scroll while open.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Close whenever the route changes (e.g. browser back/forward while open).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    listRef.current?.querySelector("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="relative z-50 -mr-2 flex size-10 items-center justify-center text-foreground md:hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="size-6"
        >
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col bg-background px-gutter pt-24 pb-10 md:hidden"
      >
        <nav aria-label="Mobile">
          <ul ref={listRef} className="flex flex-col gap-2">
            <NavLinks
              className="block py-2 text-h2 font-semibold text-muted transition-colors hover:text-foreground"
              activeClassName="text-foreground"
              onNavigate={() => setOpen(false)}
            />
          </ul>
        </nav>

        <div className="mt-auto">
          <Button
            href={site.cta.primary.href}
            size="lg"
            className="w-full"
            onClick={() => setOpen(false)}
          >
            {site.cta.primary.label}
            <ArrowIcon />
          </Button>
        </div>
      </div>
    </>
  );
}
