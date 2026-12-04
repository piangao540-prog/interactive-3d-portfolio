"use client"
import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { RoundedBox, useTexture } from "@react-three/drei"
import { MathUtils, Shape, ShapeGeometry, type Group } from "three"
import { usePortfolioStore } from "@/stores/portfolio"
import type { WorkNodeData } from "@/data/nodes"

const W = 1.1
const H = 0.64
const R = 0.05

function usePanelGeometry() {
    return useMemo(() => {
        const shape = new Shape()
        shape.moveTo(-W / 2 + R, -H / 2)
        shape.lineTo(W / 2 - R, -H / 2)
        shape.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + R)
        shape.lineTo(W / 2, H / 2 - R)
        shape.quadraticCurveTo(W / 2, H / 2, W / 2 - R, H / 2)
        shape.lineTo(-W / 2 + R, H / 2)
        shape.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - R)
        shape.lineTo(-W / 2, -H / 2 + R)
        shape.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + R, -H / 2)

        const geometry = new ShapeGeometry(shape)
        const position = geometry.attributes.position
        const uv = geometry.attributes.uv
        for (let i = 0; i < position.count; i++) {
            uv.setXY(
                i,
                (position.getX(i) + W / 2) / W,
                (position.getY(i) + H / 2) / H
            )
        }
        uv.needsUpdate = true
        return geometry
    }, [])
}

export function WorkNode({ node }: { node: WorkNodeData }) {
    const selected = usePortfolioStore((s) => s.selectedSlug === node.slug)
    const select = usePortfolioStore((s) => s.select)
    const groupRef = useRef<Group>(null)
    const texture = useTexture("/images/R.png")
    const panelGeometry = usePanelGeometry()

    useFrame((_, delta) => {
        const group = groupRef.current
        if (!group) return
        const target = selected ? 1.15 : 1
        group.scale.setScalar(MathUtils.damp(group.scale.x, target, 8, delta))
    })

    return (
        <group ref={groupRef} onClick={(e) => { e.stopPropagation(); select(node.slug); }}>
            <RoundedBox args={[W, H, 0.1]} radius={R} smoothness={4} castShadow>
                <meshStandardMaterial
                    color="#f4f4f5"
                    roughness={0.4}
                    metalness={0.05}
                    emissive={selected ? "#7c3aed" : "#000000"}
                    emissiveIntensity={selected ? 0.1 : 0}
                />
            </RoundedBox>
            <mesh geometry={panelGeometry} position={[0, 0, 0.051]}>
                <meshBasicMaterial map={texture} toneMapped={false} />
            </mesh>
        </group>
    )
}
