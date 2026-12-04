import type { MetadataRoute } from "next"
import { getWorkSlugs } from "@/lib/work"
import { getSiteUrl } from "@/lib/site-url"

const base = getSiteUrl()

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const slugs = await getWorkSlugs()
    return [
        { url: `${base}/`, lastModified: new Date() },
        { url: `${base}/work`, lastModified: new Date() },
        ...slugs.map((slug) => ({ url: `${base}/work/${slug}`, lastModified: new Date() })),
    ];
}