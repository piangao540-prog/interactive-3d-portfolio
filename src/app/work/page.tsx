import { getAllWorks } from "@/lib/work";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "作品",
  description: "3D 交互、AI 工具链和全栈应用的项目合集。",
};

export default async function WorkPage() {
  const works = await getAllWorks();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <div className="max-w-xl">
        <h1 className="text-4xl font-bold tracking-tight">作品</h1>
        <p className="mt-3 text-zinc-500">
          从零做起的项目，覆盖 3D 交互、AI 工具链和全栈应用。
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {works.map((work, i) => (
          <Link
            key={work.slug}
            href={`/work/${work.slug}`}
            className="group flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md"
          >
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <span>{work.year}</span>
            </div>

            <h2 className="mt-4 text-xl font-semibold transition-colors group-hover:text-violet-600">
              {work.title}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-500">
              {work.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {work.stack?.slice(0, 4).map((item: string) => (
                <span key={item} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-zinc-600">
                  {item}
                </span>
              ))}
            </div>

            <span className="mt-5 text-sm font-medium text-violet-600">
              查看详情 →
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
