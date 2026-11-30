export default async function Page({searchParams}:{searchParams: Promise<{q?: string}>}) {
    const {q} = await searchParams
    return <main className="p-8 text-2xl">q={q ?? "空"}</main>
}