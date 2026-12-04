"use client";

import { useState, type ReactNode } from "react";
import { SceneLoader } from "@/components/three/SceneLoader";
import type { WorkMeta } from "@/lib/work";

/**
 * 3D 舞台：静态作品列表作为 SSR 内容先出现，
 * 场景加载完成后淡出列表、淡入 Canvas。
 * 无 WebGL 时 SceneLoader 不渲染，列表就是最终形态。
 */
export function HomeStage({
  works,
  children,
}: {
  works: WorkMeta[];
  children: ReactNode;
}) {
  const [sceneReady, setSceneReady] = useState(false);

  return (
    <div className="relative h-[55vh] w-full min-w-0 overflow-hidden lg:h-screen lg:flex-1">
      <div
        className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${sceneReady ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        inert={sceneReady || undefined}
        aria-hidden={sceneReady || undefined}
      >
        {children}
      </div>

      <SceneLoader works={works} onReady={() => setSceneReady(true)} />
    </div>
  );
}
