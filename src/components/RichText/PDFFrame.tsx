import { useMediaQuery } from "usehooks-ts";

/**
 * A PDF in the viewer of the browser, loaded once it is about to be seen. Shows nothing
 * where there is no viewer, and on phones and tablets, whose viewers do not work in a page.
 */
export function PDFFrame({ url, title }: { url: string; title: string }) {
    const hasMouse = useMediaQuery("(pointer: fine)", {
        // a server does not know, and the first render has to be as its
        initializeWithValue: false,
    });
    if (!hasMouse || !navigator.pdfViewerEnabled) return null;
    return <iframe src={url} title={title} loading="lazy" data-pdf />;
}
