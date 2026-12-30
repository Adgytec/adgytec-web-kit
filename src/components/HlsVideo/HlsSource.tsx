import type Hls from "hls.js";
import { type RefObject, useEffect } from "react";
import type { Rendition } from "../../utils/videoQuality";

export interface HlsSourceProps {
    videoRef: RefObject<HTMLVideoElement | null>;
    /** The running hls.js instance, or `null` while the browser plays the stream itself. */
    hlsRef: RefObject<Hls | null>;
    manifest: string;
    poster?: string | undefined;
    /** Called with the renditions of the stream, and with none once it is gone. */
    onRenditions: (renditions: Rendition[]) => void;
    /** Called with the index of the rendition being played. */
    onPlayingLevel: (level: number) => void;
}

/**
 * The video element, fed an HLS manifest by hls.js. Where hls.js can't run, the browser
 * plays the manifest itself, without a choice of quality.
 */
export function HlsSource({
    videoRef,
    hlsRef,
    manifest,
    poster,
    onRenditions,
    onPlayingLevel,
}: HlsSourceProps) {
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // Aborted when the video is gone, to remove what is still listening.
        const controller = new AbortController();
        const { signal } = controller;

        const stop = () => {
            hlsRef.current?.destroy();
            hlsRef.current = null;
            onRenditions([]);
            onPlayingLevel(-1);
        };

        const playNatively = () => {
            video.src = manifest;
        };

        const start = async (startPosition: number) => {
            // hls.js is large and only videos need it.
            const { default: Hls } = await import("hls.js");
            if (signal.aborted) return;
            if (!Hls.isSupported()) return playNatively();

            const hls = new Hls({ startPosition });
            hlsRef.current = hls;
            let recovered = false;

            hls.on(Hls.Events.MANIFEST_PARSED, () => onRenditions(hls.levels));
            // A rendition that keeps failing is taken out.
            hls.on(Hls.Events.LEVELS_UPDATED, () => onRenditions(hls.levels));
            hls.on(Hls.Events.LEVEL_SWITCHED, (_, { level }) =>
                onPlayingLevel(level)
            );
            hls.on(Hls.Events.ERROR, (_, { fatal, type }) => {
                if (!fatal) return;

                if (type === Hls.ErrorTypes.MEDIA_ERROR && !recovered) {
                    recovered = true;
                    hls.recoverMediaError();
                    return;
                }

                // The player shows the errors of the video element only, so the element
                // is given the manifest: it plays it, or fails with an error.
                const position = video.currentTime;
                stop();
                video.addEventListener(
                    "error",
                    () => {
                        // Retrying empties the element, and hls.js takes over again.
                        video.addEventListener(
                            "emptied",
                            () => void start(position),
                            { once: true, signal }
                        );
                    },
                    { once: true, signal }
                );
                playNatively();
            });

            hls.loadSource(manifest);
            hls.attachMedia(video);
        };

        start(-1).catch(() => {
            if (!signal.aborted) playNatively();
        });

        return () => {
            controller.abort();
            stop();
            video.removeAttribute("src");
            video.load();
        };
    }, [videoRef, hlsRef, manifest, onRenditions, onPlayingLevel]);

    return (
        <video ref={videoRef} poster={poster} preload="metadata" playsInline />
    );
}
