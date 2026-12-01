import { getWorkBySlug, getWorkSlugs } from "@/lib/work"
import { notFound } from "next/navigation"
import {MDXRemote} from 'next-mdx-remote/rsc'
import Link from "next/link"
import type { Metadata } from "next"

export const dynamicParams = false

export async function generateStaticParams() {
    const slugs = await getWorkSlugs()
    return slugs.map((slug) => ({slug}))
}


export default async function Page(props:PageProps<"/work/[slug]">) {
    const {slug} = await props.params
    const work = await getWorkBySlug(slug)
    if(!work) notFound()
    return <article className="prose prose-neutral mx-auto max-w-2xl px-6 py-12">
        <Link href="/work" className="not-prose text-sm text-neutral-500 hover:underline">
            ← 返回作品
        </Link>
        <h1>{work.frontmatter.title}</h1>
        <p>{work.frontmatter.summary}</p>
        <p className="text-sm text-neutral-500">
            {work.frontmatter.year} · {work.frontmatter.stack?.join(" / ")}
        </p>
        <MDXRemote source={work.content} />
    </article>
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
    const { slug } = await props.params;
    const work = await getWorkBySlug(slug);
    if (!work) return {};
    const { title, summary, cover } = work.frontmatter;
    return {
        title,
        description: summary,
        openGraph: {
            title,
            description: summary,
            type: "article",
            images: cover ? [cover] : [],
        },
    };
}