import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";
import { tools } from "@/content/tools";
import { useCases } from "@/content/usecases";
import { guides } from "@/content/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const e = (path: string, priority: number) => ({ url: `${SITE_URL}${path}`, lastModified: now, priority });
  return [
    e("/", 1), e("/qr-code-generator", 0.8), e("/use-cases", 0.8), e("/guides", 0.8), e("/sri-lanka", 0.9), e("/3d-printed-qr-code-stand", 0.9),
    ...tools.map((t) => e(`/qr-code-generator/${t.slug}`, 0.9)),
    ...useCases.map((t) => e(`/use-cases/${t.slug}`, 0.7)),
    ...guides.map((g) => ({ url: `${SITE_URL}/guides/${g.slug}`, lastModified: new Date(g.date), priority: 0.7 })),
  ];
}
