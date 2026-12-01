"use client"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Vector3 } from "three"
import Link from "next/link"
import { CameraControls } from "@react-three/drei";
import { useRef, useEffect, useMemo } from "react"
import { usePortfolioStore } from "@/stores/portfolio"
import type { WorkMeta } from "@/lib/work"
import { buildNodes, WorkNodeData } from "@/data/nodes"
import { WorkNode } from "@/components/three/WorkNode"
import { qualityConfig, type Quality } from "@/lib/quality";

// 同步数据标签
function LabelSync({ nodes, labelRefs }: {
    nodes: WorkNodeData[]
    labelRefs: React.RefObject<(HTMLDivElement | null)[]>
}) {
    const { camera, size } = useThree();
    const v = useRef(new Vector3());
    useFrame(() => {
        nodes.forEach((node, i) => {
            const el = labelRefs.current?.[i];
            if (!el) return;
            v.current.set(node.position[0], node.position[1] + 0.5, node.position[2]).project(camera);
            el.style.transform = `translate(${(v.current.x * 0.5 + 0.5) * size.width}px, ${(-v.current.y * 0.5 + 0.5) * size.height}px) translate(-50%, -50%)`;
            el.style.opacity = v.current.z > 1 ? "0" : "1";
        });
    });
    return null;
}

// 控制相机
function CameraRig({ nodes, controlsRef }: {
    nodes: WorkNodeData[]
    controlsRef: React.RefObject<any>
}) {
    const selectedSlug = usePortfolioStore((s) => s.selectedSlug);
    useEffect(() => {
        const c = controlsRef.current;
        if (!c) return;
        if (!selectedSlug) return void c.setLookAt(0, 3, 8, 0, 0, 0, true);
        const node = nodes.find((n) => n.slug === selectedSlug);
        if (!node) return;
        const [x, y, z] = node.position;
        const d = Math.hypot(x, z);
        c.setLookAt(x + (x / d) * 2.5, y + 1.2, z + (z / d) * 2.5, x, y, z, true);
    }, [selectedSlug, controlsRef, nodes]);
    return null;
}

function UrlSync({ slugs }: { slugs: Set<string> }) {
    const selectedSlug = usePortfolioStore((s) => s.selectedSlug)
    const select = usePortfolioStore((s) => s.select)
    const inited = useRef(false)

    useEffect(() => {
        const onPop = () => {
            const slug = new URLSearchParams(window.location.search).get("project");
            select(slug && slugs.has(slug) ? slug : null);
        };
        window.addEventListener("popstate", onPop);
        return () => window.removeEventListener("popstate", onPop);
    }, [select, slugs]);

    useEffect(() => {
        if (!inited.current) {
            inited.current = true;
            const slug = new URLSearchParams(window.location.search).get("project");
            select(slug && slugs.has(slug) ? slug : null);
            return;
        }
        const url = new URL(window.location.href);
        if (selectedSlug) url.searchParams.set("project", selectedSlug);
        else url.searchParams.delete("project");
        window.history.replaceState(null, "", url.pathname + url.search);
    }, [selectedSlug, select, slugs]);

    return null
}

// 选中卡片
function WorkCard({ works }: { works: WorkMeta[] }) {
    const selectedSlug = usePortfolioStore((s) => s.selectedSlug);
    const work = works.find((w) => w.slug === selectedSlug);
    if (!work) return null;
    return (
        <aside className="absolute bottom-6 left-6 w-80 rounded-xl border bg-white/90 p-5 shadow-lg backdrop-blur">
            <h2 className="text-lg font-semibold">{work.title}</h2>
            <p className="mt-1 text-sm text-neutral-600">{work.summary}</p>
            <p className="mt-2 text-xs text-neutral-500">{work.year} · {work.stack.join(" / ")}</p>
            <Link href={`/work/${work.slug}`} className="mt-3 inline-block text-sm underline">查看详情</Link>
        </aside>
    );
}


export default function Scene({ works, quality }: { works: WorkMeta[]; quality: Exclude<Quality, "none"> }) {
    const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
    const nodes = useMemo(() => buildNodes(works), [works]);
    const slugs = useMemo(() => new Set(nodes.map((n) => n.slug)), [nodes]);
    const controlsRef = useRef<any>(null);
    const select = usePortfolioStore((s) => s.select)
    const config = qualityConfig[quality];



    return (
        <div className="relative h-screen">
            <UrlSync slugs={slugs} />
            <Canvas camera={{ position: [0, 3, 8], fov: 45 }} 
            dpr={config.dpr} gl={{ antialias: config.antialias }} shadows={config.shadows}
            className='h-screen' 
            onPointerMissed={() => select(null)}>
                <ambientLight intensity={0.6} />
                <directionalLight
                    castShadow={config.shadows}
                    shadow-mapSize={[1024, 1024]}
                    position={[5, 8, 5]}
                    intensity={1.2}
                />
                <mesh receiveShadow>
                    <cylinderGeometry args={[2, 2, 0.6, config.segments]} />
                    <meshStandardMaterial color="#444444" />
                </mesh>
                {nodes.map((node) => (
                    <WorkNode key={node.slug} node={node} />
                ))}
                <LabelSync nodes={nodes} labelRefs={labelRefs} />
                <CameraControls ref={controlsRef} />
                <CameraRig nodes={nodes} controlsRef={controlsRef} />
            </Canvas>
            <WorkCard works={works}/>
            <div className="pointer-events-none absolute inset-0">
                {nodes.map((node, i) => (
                    <div
                        key={node.slug}
                        ref={(el) => { labelRefs.current[i] = el; }}
                        onClick={() => select(node.slug)}
                        style={{ opacity: 0 }}
                        className="pointer-events-auto absolute left-0 top-0 cursor-pointer whitespace-nowrap text-sm font-medium text-neutral-900">
                        {node.title}
                    </div>
                ))}
            </div>
        </div>
    )
}