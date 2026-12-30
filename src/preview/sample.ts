import type { ContentMediaMap, RichDocument, RichElement } from "../utils";

const span = (text: string, more: Partial<RichElement> = {}): RichElement => ({
    type: "span",
    text,
    ...more,
});
const text = (...children: RichElement[]): RichElement => ({
    type: "text",
    children,
});
const row = (...cells: string[]): RichElement => ({
    type: "table_row",
    children: cells.map((cell) => ({
        type: "table_cell",
        children: [text(span(cell))],
    })),
});

/** An image drawn here, as wide as its size, which it says. */
const drawn = (width: number, color: string) =>
    `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${width / 2}"><rect width="100%" height="100%" fill="${color}"/><text x="50%" y="55%" font-size="${width / 8}" text-anchor="middle" fill="white">${width}px</text></svg>`
    )}`;

const image = (color: string) => ({
    size: 1000,
    mimeType: "image/png",
    url: drawn(3000, color),
    image: {
        extraSmall: drawn(120, color),
        small: drawn(360, color),
        medium: drawn(720, color),
        large: drawn(1080, color),
        extraLarge: drawn(1920, color),
    },
});

/** A PDF of one empty page. */
const PDF = `data:application/pdf;base64,${btoa(
    "%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 400]>>endobj\ntrailer<</Root 1 0 R>>"
)}`;

export const SAMPLE_MEDIA: ContentMediaMap = {
    blue: image("steelblue"),
    green: image("seagreen"),
    video: {
        size: 1000,
        mimeType: "video/mp4",
        url: "",
        video: {
            manifest: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
            thumbnail: drawn(720, "indigo"),
        },
    },
    pdf: { size: 1000, mimeType: "application/pdf", url: PDF },
    text: { size: 1000, mimeType: "text/plain", url: "data:text/plain,Hello" },
};

export const SAMPLE_DOCUMENT: RichDocument = {
    version: 1,
    children: [
        { type: "heading", level: 1, children: [span("Text")] },
        text(
            span("Bold", { bold: true }),
            span(", "),
            span("italic", { italic: true }),
            span(", "),
            span("underlined", { underline: true }),
            span(" and "),
            {
                type: "link",
                url: "https://adgytec.in",
                children: [span("a link")],
            },
            span(".")
        ),
        {
            type: "list",
            listType: "ordered",
            children: [
                { type: "list_item", children: [text(span("First"))] },
                { type: "list_item", children: [text(span("Second"))] },
            ],
        },
        {
            type: "quote",
            source: "Ada",
            children: [text(span("Words of someone else."))],
        },
        { type: "divider", dividerStyle: "dots" },
        {
            type: "code_block",
            language: "typescript",
            code: "const answer = 42;",
        },
        {
            type: "table",
            caption: "A table",
            header: row("Name", "Role"),
            rows: [row("Ada", "Author"), row("Alan", "Editor")],
        },
        { type: "heading", level: 1, children: [span("Media")] },
        { type: "image", mediaId: "blue", alt: "Blue", caption: "An image" },
        {
            type: "group",
            layoutStyle: "grid",
            childWidth: 50,
            children: [
                { type: "image", mediaId: "blue", alt: "Blue" },
                {
                    type: "image",
                    mediaId: "green",
                    alt: "Green",
                    caption: "Beside another",
                },
            ],
        },
        { type: "video", mediaId: "video", title: "A video" },
        { type: "file", mediaId: "pdf", title: "A document.pdf" },
        { type: "file", mediaId: "text" },
        { type: "image", mediaId: "missing" },
    ],
};
