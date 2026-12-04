"use client"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Vector3 } from "three"
import Link from "next/link"
import { Billboard, CameraControls, ContactShadows, Float, type CameraControlsImpl } from "@react-three/drei";
import { Suspense, useRef, useEffect, useMemo } from "react"
import { usePortfolioStore } from "@/stores/portfolio"
import type { WorkMeta } from "@/lib/work"
import { buildNodes, WorkNodeData } from "@/data/nodes"
import { WorkNode } from "@/components/three/WorkNode"
import { qualityConfig, type Quality } from "@/lib/quality";

// 同步数据标签
function LabelSync({ nodes, labelRefs }: {
    nodes: WorkNodeData[]
    labelRefs: React.RefObject<(HTMLButtonElement | null)[]>
}) {
    const { camera, size } = useThree();
    const v = useRef(new Vector3());
    useFrame(() => {
        nodes.forEach((node, i) => {
            const el = labelRefs.current?.[i];
            if (!el) return;
            v.current.set(node.position[0], node.position[1] + 0.55, node.position[2]).project(camera);
            el.style.transform = `translate(${(v.current.x * 0.5 + 0.5) * size.width}px, ${(-v.current.y * 0.5 + 0.5) * size.height}px) translate(-50%, -50%)`;
            el.style.opacity = v.current.z > 1 ? "0" : "1";
        });
    });
    return null;
}

// 控制相机
function CameraRig({ nodes, controlsRef }: {
    nodes: WorkNodeData[]
    controlsRef: React.RefObject<CameraControlsImpl | null>
}) {
    const selectedSlug = usePortfolioStore((s) => s.selectedSlug);
    useEffect(() => {
        const c = controlsRef.current;
        if (!c) return;
        if (!selectedSlug) return void c.setLookAt(0, 3.5, 10, 0, 0, 0, true);
        const node = nodes.find((n) => n.slug === selectedSlug);
        if (!node) return;
        const [x, y, z] = node.position;
        const d = Math.hypot(x, z);
        c.setLookAt(x + (x / d) * 4, y + 1.6, z + (z / d) * 4, x, y, z, true);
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
    return (
        <aside
            className={`absolute bottom-4 left-4 right-4 rounded-xl border bg-white/90 p-5 shadow-lg backdrop-blur transition-all duration-300 sm:bottom-6 sm:right-6 sm:left-auto sm:w-80 ${work ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
                }`}
        >
            {work && (
                <>
                    <h2 className="text-lg font-semibold">{work.title}</h2>
                    <p className="mt-1 text-sm text-zinc-600">{work.summary}</p>
                    <p className="mt-2 text-xs text-zinc-500">{work.year} · {work.stack.join(" / ")}</p>
                    <Link href={`/work/${work.slug}`} className="mt-3 inline-block text-sm underline">查看详情</Link>
                </>
            )}
        </aside>
    );
}

// 场景首帧渲染后再通知外层淡入，避免闪白
function ReadySignal({ onReady }: { onReady?: () => void }) {
    const fired = useRef(false);
    useFrame(() => {
        if (fired.current) return;
        fired.current = true;
        onReady?.();
    });
    return null;
}

export default function Scene({ works, quality, onReady }: {
    works: WorkMeta[];
    quality: Exclude<Quality, "none">;
    onReady?: () => void;
}) {
    const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const nodes = useMemo(() => buildNodes(works), [works]);
    const slugs = useMemo(() => new Set(nodes.map((n) => n.slug)), [nodes]);
    const controlsRef = useRef<CameraControlsImpl>(null);
    const select = usePortfolioStore((s) => s.select)
    const selectedSlug = usePortfolioStore((s) => s.selectedSlug)
    const config = qualityConfig[quality];

    return (
        <>
            <UrlSync slugs={slugs} />
            <Canvas camera={{ position: [0, 3.5, 10], fov: 45 }}
                dpr={config.dpr} gl={{ antialias: config.antialias }}
                onPointerMissed={() => select(null)}>
                <Suspense fallback={null}>
                    <ambientLight intensity={0.6} />
                    <directionalLight position={[5, 8, 5]} intensity={1.2} />
                    <mesh position={[0, -0.03, 0]}>
                        <cylinderGeometry args={[2, 2, 0.06, config.segments]} />
                        <meshStandardMaterial color="#f4f4f5" roughness={0.55} metalness={0} />
                    </mesh>
                    {config.contactShadows && (
                        <ContactShadows position={[0, 0.01, 0]} opacity={0.22} scale={5} blur={3} far={1.2} frames={1} />
                    )}
                    {nodes.map((node) => (
                        <Float key={node.slug} position={node.position} speed={1.4} rotationIntensity={0} floatIntensity={0.35}>
                            <Billboard>
                                <WorkNode node={node} />
                            </Billboard>
                        </Float>
                    ))}
                    <LabelSync nodes={nodes} labelRefs={labelRefs} />
                    <CameraControls ref={controlsRef} />
                    <CameraRig nodes={nodes} controlsRef={controlsRef} />
                    <ReadySignal onReady={onReady} />
                </Suspense>
            </Canvas>
            <WorkCard works={works} />
            <div className="pointer-events-none absolute inset-0">
                {nodes.map((node, i) => (
                    <button
                        key={node.slug}
                        ref={(el) => { labelRefs.current[i] = el; }}
                        type="button"
                        onClick={() => select(node.slug)}
                        aria-pressed={selectedSlug === node.slug}
                        aria-label={`选中作品：${node.title}`}
                        style={{ opacity: 0 }}
                        className={`pointer-events-auto absolute left-0 top-0 cursor-pointer whitespace-nowrap rounded-sm bg-transparent p-0 text-left text-xs font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 ${selectedSlug === node.slug ? "text-violet-600" : "text-zinc-500"}`}>
                        {node.title}
                    </button>
                ))}
            </div>
        </>
    )
}
