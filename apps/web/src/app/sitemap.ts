import { site } from "@/content/site";
import { pages } from "@/lib/about";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: site.url + p.path, lastModified: p.changed }));
}
