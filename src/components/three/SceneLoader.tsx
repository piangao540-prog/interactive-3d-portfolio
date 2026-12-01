"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { getQuality, type Quality } from "@/lib/quality";
import type { WorkMeta } from "@/lib/work";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const subscribe = () => () => { };

export function SceneLoader({ works }: { works: WorkMeta[] }) {
    const quality = useSyncExternalStore(subscribe, getQuality, () => "mid" as Quality);
    if (quality === "none") return <StaticWorkList works={works} />;
    return <Scene works={works} quality={quality} />;
}

function StaticWorkList({ works }: { works: WorkMeta[] }) {
    return (
        <main className="mx-auto grid max-w-3xl gap-4 p-8">
            {works.map((w) => (
                <Link key={w.slug} href={`/work/${w.slug}`}
                    className="rounded-xl border p-6 transition hover:shadow-md">
                    <h2 className="text-xl font-semibold">{w.title}</h2>
                    <p className="mt-1 text-sm text-neutral-600">{w.summary}</p>
                </Link>
            ))}
        </main>
    );
}