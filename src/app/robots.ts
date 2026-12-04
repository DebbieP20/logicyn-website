import type { MetadataRoute } from "next";
import { allowIndexing } from "@/lib/indexing";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
