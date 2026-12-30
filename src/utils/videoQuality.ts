/** A rendition of an HLS stream, as hls.js reports it. */
export interface Rendition {
    width: number;
    height: number;
    bitrate: number;
}

/** A choice of quality: the index of its rendition in the stream, and its name. */
export interface QualityChoice {
    level: number;
    label: string;
}

/** The name of a rendition, such as "720p". A portrait video is named after its width. */
export function qualityLabel({
    width,
    height,
}: Pick<Rendition, "width" | "height">): string | null {
    const size = Math.min(width, height);
    return size > 0 ? `${size}p` : null;
}

/**
 * The renditions a viewer can choose from, the highest first. Of those with the same
 * name only the one with the highest bitrate is offered.
 */
export function qualityChoices(renditions: Rendition[]): QualityChoice[] {
    const choices = new Map<string, QualityChoice>();

    const highestFirst = renditions
        .map((rendition, level) => ({ ...rendition, level }))
        .sort(
            (a, b) =>
                Math.min(b.width, b.height) - Math.min(a.width, a.height) ||
                b.bitrate - a.bitrate
        );

    for (const { level, ...rendition } of highestFirst) {
        const label = qualityLabel(rendition);
        if (label && !choices.has(label)) choices.set(label, { level, label });
    }

    return [...choices.values()];
}
