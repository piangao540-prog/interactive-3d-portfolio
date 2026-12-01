"use client"
import { usePortfolioStore } from "@/stores/portfolio"
import type { WorkNodeData } from "@/data/nodes"

export function WorkNode({node}:{node:WorkNodeData}){
    const selected = usePortfolioStore((s) => s.selectedSlug === node.slug)
    const select = usePortfolioStore((s) => s.select)
    return (
        <mesh position={node.position} castShadow onClick={(e) => { e.stopPropagation(); select(node.slug); }}>
            <boxGeometry args={[0.4, 0.4, 0.4]} />
            <meshStandardMaterial color={selected ? "#ffd166" : "#7aa2ff"} />
        </mesh>
    );
}