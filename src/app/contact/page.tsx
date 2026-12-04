import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "打个招呼" };

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="relative flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.16),_transparent_60%)]" />
        <div className="relative mx-auto grid w-full max-w-5xl gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-sm font-medium text-violet-600">联系</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight lg:text-5xl">
              打个招呼
            </h1>
            <p className="mt-4 max-w-md text-zinc-500">
              只是想说声你好，也欢迎。不用写得很正式。
            </p>

            <div className="mt-10 space-y-5 text-sm">
              <div>
                <p className="text-zinc-400">邮箱</p>
                <a
                  href="mailto:hello@example.com"
                  className="mt-1 inline-block text-zinc-700 transition-colors hover:text-violet-600"
                >
                  431858074@qq.com
                </a>
              </div>
              <div>
                <p className="text-zinc-400">GitHub</p>
                <a
                  href="https://github.com/piangao540-prog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-zinc-700 transition-colors hover:text-violet-600"
                >
                  github.com/piangao540-prog
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
            <ContactForm />
          </div>
        </div>
      </main>
    </div>
  );
}
