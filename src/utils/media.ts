/** The addresses of an image in each of its sizes. */
export interface ImageSizes {
    extraSmall: string;
    small: string;
    medium: string;
    large: string;
    extraLarge: string;
}

/** A file as the API returns it. Its `image` and `video` are set once processed. */
export interface ContentMedia {
    size: number;
    mimeType: string;
    /** The file as it was uploaded. */
    url: string;
    image?: ImageSizes | null | undefined;
    video?: { manifest: string; thumbnail: string } | null | undefined;
}

/** The files of a document, by their id. */
export type ContentMediaMap = Record<string, ContentMedia | null | undefined>;

/** How wide each size is, as the image processing makes them. */
const WIDTHS = {
    extraSmall: 120,
    small: 360,
    medium: 720,
    large: 1080,
    extraLarge: 1920,
} as const satisfies Record<keyof ImageSizes, number>;

/** The `srcset` a browser picks a size of an image from. */
export const srcSetOf = (image: ImageSizes) =>
    Object.entries(WIDTHS)
        .map(([size, width]) => `${image[size as keyof ImageSizes]} ${width}w`)
        .join(", ");
