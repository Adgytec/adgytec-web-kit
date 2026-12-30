import type { TFunction } from "i18next";

/**
 * Reads labels from their translation keys. It leaves out those without a
 * translation, for which the components have English texts.
 */
export function readLabels<TName extends string>(
    t: TFunction,
    keys: Record<TName, string>
): Partial<Record<TName, string>> {
    const labels: Partial<Record<TName, string>> = {};
    for (const name in keys) {
        const text = t(keys[name], { defaultValue: "" });
        if (text) labels[name] = text;
    }
    return labels;
}
