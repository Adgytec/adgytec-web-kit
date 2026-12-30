import { type ComponentProps, type ReactNode, useState } from "react";
import { type ContentMedia, srcSetOf } from "../../utils/media";

export interface ResponsiveImageProps
    extends Omit<ComponentProps<"img">, "src" | "srcSet" | "sizes" | "alt"> {
    /** The file as the API returns it. */
    media: ContentMedia | null | undefined;
    /** What the image shows, or an empty text for a decoration. */
    alt: string;
    /**
     * How wide the image is shown, such as `40px` or `(min-width: 600px) 50vw, 100vw`.
     * The browser picks the size to load by it, and by how sharp the screen is.
     */
    sizes: string;
    /** Shown instead where there is no image, or it cannot be loaded. */
    fallback?: ReactNode;
}

/**
 * An image in the size that fits where it is shown. One that is not processed, as small
 * ones are not, is shown as it was uploaded.
 */
export function ResponsiveImage({
    media,
    sizes,
    alt,
    fallback = null,
    onError,
    ...props
}: ResponsiveImageProps) {
    // by its address, so that another image is tried again
    const [failedURL, setFailedURL] = useState<string>();
    if (!media || media.url === failedURL) return fallback;

    const { url, image } = media;
    return (
        <img
            decoding="async"
            {...props}
            alt={alt}
            // `sizes` and `srcSet` go before `src`, or some browsers load that too
            sizes={image ? sizes : undefined}
            srcSet={image ? srcSetOf(image) : undefined}
            src={image?.large ?? url}
            onError={(event) => {
                setFailedURL(url);
                onError?.(event);
            }}
        />
    );
}
