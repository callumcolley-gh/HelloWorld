import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Origin used for canonical files such as the sitemap.
 * Prefers the configured public URL, then the Vercel production host,
 * so a missing env var does not publish localhost.
 */
export function siteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (configured && !configured.includes("localhost")) return configured;

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return `https://${production}`;

  return site.url.replace(/\/$/, "");
}

/** Site-wide defaults, applied in the root layout. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "/",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

type PageMetadataInput = {
  title: string;
  description: string;
  /** Route path, e.g. "/work/some-project". Used for canonical and OG URLs. */
  path: string;
};

/** Per-page metadata. Title is passed through the root template. */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
    twitter: { title, description },
  };
}
