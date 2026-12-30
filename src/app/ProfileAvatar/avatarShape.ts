import type { ShapeName } from "@adgytec/adgytec-web-ui-components";

/**
 * Curated expressive Material 3 shapes well suited for 1:1 user avatars.
 */
export const AVATAR_SHAPES = [
    "sunny",
    "very-sunny",
    "flower",
    "leaf-clover4",
    "leaf-clover8",
    "sided-cookie6",
    "sided-cookie7",
    "sided-cookie9",
    "sided-cookie12",
    "puffy",
    "puffy-diamond",
    "gem",
    "soft-boom",
    "burst",
] as const satisfies readonly ShapeName[];

export type AvatarShapeName = (typeof AVATAR_SHAPES)[number];

/**
 * Deterministically picks a Material 3 expressive shape for a user avatar
 * from `seed` (typically the user's UUID).
 */
export function getAvatarShape(seed?: string): AvatarShapeName {
    const normalized = seed?.trim();
    if (!normalized) {
        return AVATAR_SHAPES[0];
    }

    let hash = 2166136261;
    for (let i = 0; i < normalized.length; i += 1) {
        hash ^= normalized.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }

    return AVATAR_SHAPES[(hash >>> 0) % AVATAR_SHAPES.length];
}
