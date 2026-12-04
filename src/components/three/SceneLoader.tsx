"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";
import { getQuality, type Quality } from "@/lib/quality";
import type { WorkMeta } from "@/lib/work";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const subscribe = () => () => {};
const getServerQuality = () => null;

/**
 * 只在客户端探测 WebGL 能力并加载 3D。
 * 服务端和首次 hydration 都返回 null，静态内容不受影响。
 */
export function SceneLoader({
  works,
  onReady,
}: {
  works: WorkMeta[];
  onReady?: () => void;
}) {
  const quality = useSyncExternalStore<Quality | null>(
    subscribe,
    getQuality,
    getServerQuality,
  );
  const [ready, setReady] = useState(false);

  if (quality === null || quality === "none") return null;

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
        ready ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <Scene
        works={works}
        quality={quality}
        onReady={() => {
          setReady(true);
          onReady?.();
        }}
      />
    </div>
  );
}
