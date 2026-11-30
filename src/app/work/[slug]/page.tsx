import { getWorkBySlug, getWorkSlugs } from "@/lib/work"
import { notFound } from "next/navigation"
import {MDXRemote} from 'next-mdx-remote/rsc'

export const dynamicParams = false

export async function generateStaticParams() {
    const slugs = await getWorkSlugs()
    return slugs.map((slugs) => ({slugs}))
}

export default async function Page(props:PageProps<"/work/[slug]">) {
    const {slug} = await props.params
    const work = await getWorkBySlug(slug)
    if(!work) notFound()
    return <article className="mx-auto max-w-2xl p-8">
        <h1 className="text-3xl font-bold">{work.frontmatter.title}</h1>
        <MDXRemote source={work.content} />
    </article>;
}