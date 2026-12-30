import {
    AudioPlayer,
    LinkButton,
    typography,
    VideoPlayer,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { File as FileIcon } from "lucide-react";
import { createContext, type ReactNode, use } from "react";
import { languageName } from "../../utils/codeLanguages";
import { embeddedPage } from "../../utils/embeddedPage";
import type { ContentMediaMap } from "../../utils/media";
import type { RichDocument, RichElement } from "../../utils/richDocument";
import { groupLayoutOf, layoutOf } from "../../utils/richTextLayout";
import { safeURL } from "../../utils/safeURL";
import { isShownPDF } from "../../utils/shownPDF";
import { HlsVideo, type HlsVideoLabels } from "../HlsVideo";
import { ResponsiveImage } from "../ResponsiveImage";
import { HEADING_TYPES } from "./headingTypes";
import { PDFFrame } from "./PDFFrame";
import "./richTextLayout.css";
import styles from "./richText.module.css";

/** The texts of a document that it does not have itself, in English by default. */
export interface RichTextLabels {
    /** In place of a file that is still uploaded or processed. */
    fileNotReady?: string;
    /** The button of a file without a title. */
    openFile?: string;
    /** The texts of the audio and video players. */
    player?: HlsVideoLabels;
}

const LabelsContext = createContext<RichTextLabels>({});

/** The class of a document, for an editor to look like it. */
export const richTextClassName = clsx(
    styles["rich-text"],
    typography.bodyLarge
);

export interface RichTextProps {
    document: RichDocument;
    /** The files of the document, as the API returns them with it. */
    media: ContentMediaMap;
    labels?: RichTextLabels | undefined;
}

const NO_LABELS: RichTextLabels = {};

/** Shows a rich text document. Its headings start below the page title. */
export function RichText({
    document,
    media,
    labels = NO_LABELS,
}: RichTextProps) {
    return (
        <LabelsContext value={labels}>
            <div className={richTextClassName}>
                <Elements elements={document.children} media={media} />
            </div>
        </LabelsContext>
    );
}

function Elements({
    elements = [],
    media,
}: {
    elements?: RichElement[];
    media: ContentMediaMap;
}) {
    return elements.map((element, index) => (
        // the document does not change while it is shown
        // biome-ignore lint/suspicious/noArrayIndexKey: elements have no id
        <Element key={index} element={element} media={media} />
    ));
}

function Element({
    element,
    media,
}: {
    element: RichElement;
    media: ContentMediaMap;
}): ReactNode {
    const children = <Elements elements={element.children} media={media} />;
    const style = layoutOf(element);

    switch (element.type) {
        case "group":
            return (
                <div
                    data-group={element.layoutStyle ?? "stack"}
                    style={groupLayoutOf(element)}
                >
                    {children}
                </div>
            );
        case "text":
            return <p style={style}>{children}</p>;
        case "span":
            return <Span element={element} />;
        case "link": {
            const url = safeURL(element.url);
            return url ? (
                <a href={url} target="_blank" rel="noreferrer">
                    {children}
                </a>
            ) : (
                children
            );
        }
        case "heading": {
            const Tag = (["h2", "h3", "h4", "h5"] as const)[
                (element.level ?? 1) - 1
            ];
            const type = HEADING_TYPES[(element.level ?? 1) - 1];
            return Tag ? (
                <Tag className={clsx(type)} style={style}>
                    {children}
                </Tag>
            ) : null;
        }
        case "list": {
            const Tag = element.listType === "ordered" ? "ol" : "ul";
            return <Tag style={style}>{children}</Tag>;
        }
        case "list_item":
            return <li>{children}</li>;
        case "quote":
            return (
                <figure style={style}>
                    <blockquote>{children}</blockquote>
                    {element.source && (
                        <figcaption>— {element.source}</figcaption>
                    )}
                </figure>
            );
        case "divider":
            return element.dividerStyle === "dots" ? (
                <hr className={clsx(styles["dots"])} />
            ) : (
                <hr />
            );
        case "code_block":
            return (
                <figure style={style}>
                    {element.title && <figcaption>{element.title}</figcaption>}
                    <pre
                        data-language-name={
                            element.language && languageName(element.language)
                        }
                    >
                        <code data-language={element.language}>
                            {element.code}
                        </code>
                    </pre>
                </figure>
            );
        case "embed": {
            const page = embeddedPage(element.url);
            if (page) {
                return (
                    <figure
                        className={clsx(styles["media"])}
                        data-media="embed"
                        data-sized={element.width !== undefined || undefined}
                        style={style}
                    >
                        <iframe
                            src={page.src}
                            title={element.title ?? page.site}
                            loading="lazy"
                            allow="fullscreen; picture-in-picture; encrypted-media"
                            // YouTube plays only if it knows the site
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                        {element.caption && (
                            <figcaption>{element.caption}</figcaption>
                        )}
                    </figure>
                );
            }
            // other sites are shown as a link card
            const url = safeURL(element.url);
            return (
                <figure style={style}>
                    {url && (
                        <a
                            className={clsx(styles["card"])}
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {element.title ?? url}
                        </a>
                    )}
                    {element.caption && (
                        <figcaption>{element.caption}</figcaption>
                    )}
                </figure>
            );
        }
        case "table":
            return (
                <div className={clsx(styles["table-box"])} style={style}>
                    <table>
                        {element.caption && (
                            <caption>{element.caption}</caption>
                        )}
                        {element.header && (
                            <thead>
                                <Row
                                    row={element.header}
                                    cell="th"
                                    media={media}
                                />
                            </thead>
                        )}
                        <tbody>
                            {element.rows?.map((row, index) => (
                                <Row
                                    // biome-ignore lint/suspicious/noArrayIndexKey: rows have no id
                                    key={index}
                                    row={row}
                                    cell="td"
                                    media={media}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        case "image":
        case "video":
        case "audio":
        case "file":
            return <MediaElement element={element} media={media} />;
        default:
            // an element newer than this renderer
            return null;
    }
}

function Row({
    row,
    cell: Cell,
    media,
}: {
    row: RichElement;
    cell: "th" | "td";
    media: ContentMediaMap;
}) {
    return (
        <tr>
            {row.children?.map((cell, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: cells have no id
                <Cell key={index}>
                    <Elements elements={cell.children} media={media} />
                </Cell>
            ))}
        </tr>
    );
}

function Span({ element }: { element: RichElement }) {
    const lines = [
        element.underline && "underline",
        element.strikethrough && "line-through",
        element.overline && "overline",
    ].filter(Boolean);
    return (
        <span
            style={{
                fontWeight: element.bold ? "bold" : undefined,
                fontStyle: element.italic ? "italic" : undefined,
                textDecorationLine: lines.join(" ") || undefined,
            }}
        >
            {element.text}
        </span>
    );
}

function MediaElement({
    element,
    media,
}: {
    element: RichElement;
    media: ContentMediaMap;
}) {
    const {
        fileNotReady = "This file is not ready yet.",
        openFile = "Open file",
        player,
    } = use(LabelsContext);
    const file = element.mediaId ? media[element.mediaId] : undefined;
    const label = element.title ?? element.alt;

    let body: ReactNode;
    if (!file) {
        body = <p className={clsx(styles["card"])}>{fileNotReady}</p>;
    } else if (element.type === "image") {
        body = (
            <ResponsiveImage
                media={file}
                alt={element.alt ?? ""}
                // as wide as the page at most, and never wider than the large size
                sizes="(min-width: 1080px) 1080px, 100vw"
            />
        );
    } else if (element.type === "video") {
        body = file.video?.manifest ? (
            <HlsVideo
                manifest={file.video.manifest}
                poster={file.video.thumbnail}
                label={label}
                labels={player}
            />
        ) : (
            <VideoPlayer label={label} controlLabels={player}>
                {(ref) => (
                    <video
                        ref={ref}
                        src={file.url}
                        preload="metadata"
                        playsInline
                    />
                )}
            </VideoPlayer>
        );
    } else if (element.type === "audio") {
        body = (
            <AudioPlayer label={label} controlLabels={player}>
                {(ref) => <audio ref={ref} src={file.url} preload="metadata" />}
            </AudioPlayer>
        );
    } else {
        const title = element.title ?? openFile;
        body = (
            <>
                {isShownPDF(file) && <PDFFrame url={file.url} title={title} />}
                <div>
                    <LinkButton
                        href={file.url}
                        target="_blank"
                        rel="noreferrer"
                        color="tonal"
                        icon={FileIcon}
                    >
                        {title}
                    </LinkButton>
                </div>
            </>
        );
    }

    return (
        <figure
            className={clsx(styles["media"])}
            data-media={element.type}
            data-sized={element.width !== undefined || undefined}
            style={layoutOf(element)}
        >
            {body}
            {element.caption && <figcaption>{element.caption}</figcaption>}
        </figure>
    );
}
