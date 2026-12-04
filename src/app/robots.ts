import type { MetadataRoute } from "next"
import { getSiteUrl } from "@/lib/site-url"

const base = getSiteUrl()

export default async function robots(): Promise<MetadataRoute.Robots>{
    return {
        rules: {userAgent: "*", allow: "/"},
        sitemap: `${base}/sitemap.xml`
    }
}