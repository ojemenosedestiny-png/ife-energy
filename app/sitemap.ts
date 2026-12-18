import type { MetadataRoute } from "next";
import { articles, nav, products, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = nav.map((n) => ({ url: `${site.url}${n.href === "/" ? "" : n.href}`, changeFrequency: "weekly" as const, priority: n.href === "/" ? 1 : 0.7 }));
  return [
    ...pages,
    ...products.map((p) => ({ url: `${site.url}/shop/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...articles.map((a) => ({ url: `${site.url}/blog/${a.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
