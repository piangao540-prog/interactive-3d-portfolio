import { readdir } from "node:fs/promises"
import path from "node:path"
import { readFile } from "node:fs/promises";
import matter from "gray-matter";

export type WorkFrontmatter = {
    title: string;
    summary: string;
    year: number;
    role: string;
    stack: string[];
    cover: string;
    order?: number;
};

export type WorkMeta = {
    slug: string;
    title: string;
    summary: string;
    year: number;
    role: string;
    stack: string[];
    cover: string;
    order?: number;
};

const WORK_DIR = path.join(process.cwd(), "src", "content", "work")

export async function getWorkSlugs():Promise<string[]> {
    const files = await readdir(WORK_DIR)
    return files
        .filter((files) => files.endsWith(".mdx"))
        .map((files) => files.replace(/\.mdx$/,""))
}

export async function getWorkBySlug(slug: string) {
    if (!/^[a-z0-9-]+$/.test(slug)) return null;
    try {
        const raw = await readFile(path.join(WORK_DIR, `${slug}.mdx`), "utf8");
        const { data, content } = matter(raw);
        return { slug, frontmatter: data, content };
    } catch {
        return null;
    }
}

export async function getAllWorks() {
    const slugs = await getWorkSlugs();
    const works = await Promise.all(
        slugs.map(async (slug) => {
            const raw = await readFile(path.join(WORK_DIR, `${slug}.mdx`), "utf8");
            const { data } = matter(raw);
            return { slug, ...(data as Omit<WorkMeta, "slug">) };
        })
    );
    return works.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}