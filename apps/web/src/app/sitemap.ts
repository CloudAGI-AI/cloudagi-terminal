import { NOTES } from "@/lib/notes";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/work",
    "/notes",
    ...NOTES.map((n) => `/notes/${n.slug}`),
    "/join",
    "/contact",
    "/facts",
  ];
  return paths.map((p) => ({ url: `https://cloudagi.ai${p}` }));
}
