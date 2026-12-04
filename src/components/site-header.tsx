import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="flex h-16 w-full items-center justify-between px-6 lg:px-16">
        <Link href="/" className="text-lg font-bold tracking-tight">
          偏高<span className="text-violet-600">.</span>
        </Link>
        <nav className="flex gap-6 text-sm text-zinc-600">
          <Link href="/" className="transition-colors hover:text-violet-600">首页</Link>
          <Link href="/work" className="transition-colors hover:text-violet-600">作品</Link>
          <Link href="/contact" className="transition-colors hover:text-violet-600">联系</Link>
        </nav>
      </div>
    </header>
  );
}
