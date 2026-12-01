import type { MetadataRoute } from "next"
import { getWorkSlugs } from "@/lib/work"

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const slugs = await getWorkSlugs()
    return [
        { url: `${base}/`, lastModified: new Date() },
        { url: `${base}/work`, lastModified: new Date() },
        ...slugs.map((slug) => ({ url: `${base}/work/${slug}`, lastModified: new Date() })),
    ];
}