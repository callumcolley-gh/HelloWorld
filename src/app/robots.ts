import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { siteOrigin } from "@/lib/metadata";

/** Crawler rules. Case-study URLs stay blocked while the work is still placeholder. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: site.workLive ? ["/api/"] : ["/api/", "/work/"],
    },
    sitemap: new URL("/sitemap.xml", siteOrigin()).toString(),
  };
}
