import { getAllWorks, getWorkSlugs } from "@/lib/work";
import Link from "next/link";

export default async function WorkPage() {
    const works = await getAllWorks()
    return (
        <main className="mx-auto max-w-2xl p-8">
            <h1 className="text-3xl font-bold">Works</h1>
            <ul className="mt-6 space-y-4">
                {works.map((w) => (
                    <li key={w.slug}>
                        <Link href={`/work/${w.slug}`} className="text-xl underline">{w.title}</Link>
                        <p className="text-sm text-neutral-500">{w.summary}</p>
                    </li>
                ))}
            </ul>
        </main>
    );
}