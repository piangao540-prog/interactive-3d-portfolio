import type { WorkMeta } from "@/lib/work"

export type WorkNodeData = WorkMeta & { position: [number, number, number] };


export function buildNodes(works: WorkMeta[]): WorkNodeData[] {
    return works.map((work, i) => ({
        ...work,
        position: [
            Math.cos((i / works.length) * Math.PI * 2) * 2.6,
            0.8,
            Math.sin((i / works.length) * Math.PI * 2) * 2.6,
        ],
    }));
}
