/**
 * The rich text document of `internal/richtext`. A missing prop means the
 * renderer uses its default.
 */
export type Align = "start" | "center" | "end";

export interface Alignment {
    horizontal?: Align;
    vertical?: Align;
}

export interface RichElement {
    type: string;
    layoutAlign?: Alignment;
    selfAlign?: Alignment;
    layoutStyle?: "stack" | "grid";
    width?: number;
    childWidth?: number;
    textAlign?: Align | "justify";
    text?: string;
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    strikethrough?: boolean;
    overline?: boolean;
    url?: string;
    level?: number;
    listType?: "ordered" | "unordered";
    source?: string;
    mediaId?: string;
    alt?: string;
    title?: string;
    caption?: string;
    dividerStyle?: "line" | "dots";
    code?: string;
    language?: string;
    children?: RichElement[];
    header?: RichElement;
    rows?: RichElement[];
}

export interface RichDocument {
    version: number;
    children: RichElement[];
}
