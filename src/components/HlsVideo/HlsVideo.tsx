import {
    type MediaControlLabels,
    VideoPlayer,
    type VideoQuality,
} from "@adgytec/adgytec-web-ui-components";
import type Hls from "hls.js";
import { useRef, useState } from "react";
import {
    qualityChoices,
    qualityLabel,
    type Rendition,
} from "../../utils/videoQuality";
import { HlsSource } from "./HlsSource";

/** The level that lets hls.js choose the rendition by the speed of the connection. */
const AUTO = -1;

/** The texts of the player, in English where none is given. */
export interface HlsVideoLabels extends MediaControlLabels {
    /** The choice that follows the speed of the connection. */
    auto?: string;
    /** The same choice, with the quality it plays now, such as "Auto (720p)". */
    autoQuality?: (quality: string) => string;
}

export interface HlsVideoProps {
    /** The address of the HLS manifest, as `media.video.manifest`. */
    manifest: string;
    /** An image to show until the video plays. */
    poster?: string | undefined;
    /** What the video is, for screen readers. */
    label?: string | undefined;
    labels?: HlsVideoLabels | undefined;
}

/** A video player for an HLS manifest, with a choice of quality. */
export function HlsVideo(props: HlsVideoProps) {
    // A new manifest is a new stream, whose choices start over.
    return <HlsPlayer key={props.manifest} {...props} />;
}

function HlsPlayer({ manifest, poster, label, labels = {} }: HlsVideoProps) {
    const {
        auto = "Auto",
        autoQuality = (quality) => `Auto (${quality})`,
        ...controlLabels
    } = labels;
    const hlsRef = useRef<Hls | null>(null);
    const [renditions, setRenditions] = useState<Rendition[]>([]);
    const [playingLevel, setPlayingLevel] = useState(AUTO);
    const [chosenLevel, setChosenLevel] = useState(AUTO);

    const choices = qualityChoices(renditions);
    const playing = renditions[playingLevel];
    const playingLabel = playing && qualityLabel(playing);

    const quality: VideoQuality = {
        options: [
            {
                id: String(AUTO),
                label:
                    chosenLevel === AUTO && playingLabel
                        ? autoQuality(playingLabel)
                        : auto,
            },
            ...choices.map(({ level, label }) => ({
                id: String(level),
                label,
            })),
        ],
        value: String(chosenLevel),
        onChange: (id) => {
            const level = Number(id);
            setChosenLevel(level);
            const hls = hlsRef.current;
            if (!hls) return;
            // Auto switches with the next segment, so that the playback goes on. A chosen
            // quality drops what is loaded, or its segment would still play in the old one.
            if (level === AUTO) hls.nextLevel = level;
            else hls.currentLevel = level;
        },
    };

    return (
        <VideoPlayer
            label={label}
            controlLabels={{
                settings: "Settings",
                playbackRate: "Playback speed",
                quality: "Quality",
                ...controlLabels,
            }}
            // With a single rendition there is nothing to choose.
            quality={choices.length > 1 ? quality : undefined}
        >
            {(ref) => (
                <HlsSource
                    videoRef={ref}
                    hlsRef={hlsRef}
                    manifest={manifest}
                    poster={poster}
                    onRenditions={setRenditions}
                    onPlayingLevel={setPlayingLevel}
                />
            )}
        </VideoPlayer>
    );
}
