import Link from "next/link";
import type { WorkMeta } from "@/lib/work";

export function HomeWorkList({ works }: { works: WorkMeta[] }) {
  return (
    <div className="flex h-full flex-col justify-center gap-5 overflow-y-auto px-6 pb-10 pt-24 lg:px-12">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
        作品
      </p>

      <ul className="grid gap-3">
        {works.map((work, i) => (
          <li key={work.slug}>
            <Link
              href={`/work/${work.slug}`}
              className="group flex items-start gap-4 rounded-xl border border-border/70 bg-white/80 p-4 backdrop-blur transition-colors hover:border-violet-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
            >
              <span className="mt-0.5 text-xs tabular-nums text-zinc-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-zinc-900 transition-colors group-hover:text-violet-600">
                    {work.title}
                  </span>
                  <span className="shrink-0 text-xs text-zinc-400">
                    {work.year}
                  </span>
                </span>
                <span className="mt-1 block truncate text-sm text-zinc-500">
                  {work.summary}
                </span>
                <span className="mt-2 flex flex-wrap gap-1.5">
                  {work.stack.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-500"
                    >
                      {item}
                    </span>
                  ))}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="text-xs text-zinc-400">也可以直接浏览作品详情。</p>
    </div>
  );
}
