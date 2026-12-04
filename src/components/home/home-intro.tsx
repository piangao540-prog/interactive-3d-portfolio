import Link from "next/link";

export function HomeIntro() {
  return (
    <section className="relative z-10 flex w-full flex-col px-6 pb-6 pt-24 lg:w-[46%] lg:shrink-0 lg:overflow-y-auto lg:px-16 lg:pb-8 lg:pt-24">
      <div className="flex flex-1 flex-col justify-center py-12 lg:py-0">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          嗨，我是偏高
        </h1>
        <p className="mt-2 text-4xl font-bold tracking-tight text-violet-600 sm:text-5xl lg:text-6xl">
          前端开发者
        </p>
        <p className="mt-6 max-w-md text-base text-zinc-500 sm:text-lg">
          我用 Next.js 和 React Three Fiber 把作品放进可以走进去的空间。
        </p>
        <div className="mt-8 flex gap-3">
          <Link
            href="/work"
            className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-700"
          >
            查看作品
          </Link>
          <Link
            href="/contact"
            className="rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
          >
            打个招呼
          </Link>
        </div>
        <p className="mt-10 text-xs text-zinc-400">
          点击节点查看作品 · 拖动旋转展台
        </p>
      </div>
    </section>
  );
}
