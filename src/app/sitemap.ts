import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { paths } from "@/content/navigation";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return siteConfig.indexable
    ? paths.map((path) => ({ url: new URL(path, siteConfig.url).href }))
    : [];
}
