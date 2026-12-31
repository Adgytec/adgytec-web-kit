import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import type { HlsVideoLabels } from "../components/HlsVideo";
import type { RichTextLabels } from "../components/RichText";
import { readLabels } from "./readLabels";

function playerLabels(t: TFunction): HlsVideoLabels {
    const labels: HlsVideoLabels = readLabels(t, {
        play: "player.play",
        pause: "player.pause",
        replay: "player.replay",
        retry: "player.retry",
        mute: "player.mute",
        unmute: "player.unmute",
        seek: "player.seek",
        elapsed: "player.elapsed",
        duration: "player.duration",
        volume: "player.volume",
        loading: "player.loading",
        error: "player.error",
        fullScreen: "player.fullScreen",
        settings: "player.settings",
        playbackRate: "player.speed",
        quality: "player.quality",
        auto: "player.auto",
    });
    if (t("player.autoQuality", { defaultValue: "" })) {
        labels.autoQuality = (quality) => t("player.autoQuality", { quality });
    }
    return labels;
}

/** For `HlsVideo`, and the `controlLabels` of `AudioPlayer` and `VideoPlayer`. */
export function useHlsVideoLabels(): HlsVideoLabels {
    const { t } = useTranslation("common/content");
    return playerLabels(t);
}

/** For `RichText`, with those of its players. */
export function useRichTextLabels(): RichTextLabels {
    const { t } = useTranslation("common/content");
    return {
        ...readLabels(t, {
            fileNotReady: "fileNotReady",
            openFile: "openFile",
        }),
        player: playerLabels(t),
    };
}
