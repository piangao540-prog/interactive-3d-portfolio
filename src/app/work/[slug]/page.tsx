import { getWorkBySlug, getWorkSlugs } from "@/lib/work"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import Link from "next/link"
import type { Metadata } from "next"

export const dynamicParams = false

export async function generateStaticParams() {
    const slugs = await getWorkSlugs()
    return slugs.map((slug) => ({ slug }))
}

export default async function Page(props: PageProps<"/work/[slug]">) {
    const { slug } = await props.params
    const work = await getWorkBySlug(slug)
    if (!work) notFound()

    const { title, summary, year, role, stack } = work.frontmatter

    return (
        <article className="mx-auto w-full max-w-2xl px-6 py-12">
            <div className="flex items-center justify-between text-sm">
                <Link href="/work" className="text-zinc-500 transition-colors hover:text-violet-600">
                    ← 返回作品
                </Link>
                <Link href="/" className="text-zinc-500 transition-colors hover:text-violet-600">
                    首页
                </Link>
            </div>

            <header className="mt-8 border-b border-border/60 pb-8">
                <p className="text-sm text-zinc-400">
                    {year} · {role}
                </p>
                <h1 className="mt-2 text-4xl font-bold tracking-tight">{title}</h1>
                <p className="mt-3 text-lg text-zinc-500">{summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                    {stack?.map((item: string) => (
                        <span key={item} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-zinc-600">
                            {item}
                        </span>
                    ))}
                </div>
            </header>

            <div className="prose prose-neutral mt-8 max-w-none">
                <MDXRemote source={work.content} />
            </div>

            <footer className="mt-12 flex items-center justify-between border-t border-border/60 pt-6 text-sm">
                <Link href="/work" className="text-zinc-500 transition-colors hover:text-violet-600">
                    ← 返回作品
                </Link>
                <Link href="/" className="text-zinc-500 transition-colors hover:text-violet-600">
                    回到首页
                </Link>
            </footer>
        </article>
    )
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
    const { slug } = await props.params
    const work = await getWorkBySlug(slug)
    if (!work) return {}
    const { title, summary, cover } = work.frontmatter
    return {
        title,
        description: summary,
        openGraph: {
            title,
            description: summary,
            type: "article",
            images: cover ? [cover] : [],
        },
    }
}
