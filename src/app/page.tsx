import Link from "next/link";
import { getAllWorks } from "@/lib/work";
import { HomeIntro } from "@/components/home/home-intro";
import { HomeStage } from "@/components/home/home-stage";
import { HomeWorkList } from "@/components/home/home-work-list";

export default async function Page() {
  const works = await getAllWorks();

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden lg:h-screen lg:flex-row">
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-10 py-5 lg:px-16">
        <Link
          href="/"
          className="pointer-events-auto text-lg font-bold tracking-tight"
        >
          偏高<span className="text-violet-600">.</span>
        </Link>
        <nav className="pointer-events-auto flex gap-6 text-sm text-zinc-600">
          <Link
            href="/work"
            className="transition-colors hover:text-violet-600"
          >
            作品
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:text-violet-600"
          >
            联系
          </Link>
        </nav>
      </header>

      <HomeIntro />

      <HomeStage works={works}>
        <HomeWorkList works={works} />
      </HomeStage>
    </div>
  );
}
