const MAX_SIZE = 20 * 1024 * 1024;

/** Whether a file is a PDF that is small enough to be read inside a page. */
export const isShownPDF = ({
    mimeType,
    size,
}: {
    mimeType: string;
    size: number;
}) => mimeType === "application/pdf" && size <= MAX_SIZE;
