import type { CSSProperties } from "react";
import type { Align, RichElement } from "./richDocument";

type LayoutProps = Pick<
    RichElement,
    | "width"
    | "childWidth"
    | "textAlign"
    | "layoutAlign"
    | "layoutStyle"
    | "selfAlign"
>;

// a map, so that a value from elsewhere never reaches the style
const POSITIONS: Record<Align, string> = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
};

const percent = (value: unknown) =>
    typeof value === "number" ? `${value}%` : undefined;

/**
 * Where an element sits and how it places what it holds. What depends on the
 * parent is left to `richTextLayout.css`.
 */
export function layoutOf(element: LayoutProps): CSSProperties {
    const { textAlign, layoutAlign, selfAlign } = element;
    const width = percent(element.width);
    const side = selfAlign?.horizontal;
    const across = layoutAlign?.horizontal && POSITIONS[layoutAlign.horizontal];
    const down = layoutAlign?.vertical && POSITIONS[layoutAlign.vertical];
    const isGrid = element.layoutStyle === "grid";
    return {
        // never narrower than is readable
        inlineSize:
            width && `min(100%, max(${width}, calc(200 * var(--dp, 1px))))`,
        textAlign: textAlign ?? undefined,
        // margins win over the alignment of the parent, in any container
        marginInlineStart: side && side !== "start" ? "auto" : undefined,
        marginInlineEnd: side && side !== "end" ? "auto" : undefined,
        alignItems: isGrid ? down : across,
        justifyItems: isGrid ? across : undefined,
        justifyContent: isGrid ? undefined : down,
        ...(selfAlign?.vertical
            ? { "--self-vertical": POSITIONS[selfAlign.vertical] }
            : {}),
    };
}

/** The layout of a group, which its children read the child width from. */
export function groupLayoutOf(element: LayoutProps): CSSProperties {
    return {
        ...layoutOf(element),
        // set even without one, as a group inside takes that of the outer one
        ...{ "--child-width": percent(element.childWidth) ?? "initial" },
    };
}
