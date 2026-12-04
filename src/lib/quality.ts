export type Quality = "high" | "mid" | "low" | "none";

let cached: Quality | undefined;

export function getQuality(): Quality {
    return (cached ??= detectQuality());
}

export function detectQuality(): Quality {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!gl) return "none";

    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = (navigator as { deviceMemory?: number }).deviceMemory ?? 8;
    if (cores <= 4 || memory <= 4) return "low";
    if (cores >= 8 && memory >= 8) return "high";
    return "mid";
}

export type QualityConfig = {
    dpr: [number, number];
    antialias: boolean;
    segments: number;
    contactShadows: boolean;
};

export const qualityConfig: Record<Exclude<Quality, "none">, QualityConfig> = {
    high: { dpr: [1, 2], antialias: true, segments: 64, contactShadows: true },
    mid: { dpr: [1, 1.5], antialias: true, segments: 32, contactShadows: true },
    low: { dpr: [1, 1], antialias: false, segments: 16, contactShadows: false },
};