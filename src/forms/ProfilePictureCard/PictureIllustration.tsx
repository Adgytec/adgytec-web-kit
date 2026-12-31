import clsx from "clsx";
import { useId } from "react";
import styles from "./pictureIllustration.module.css";

/**
 * Where the photos lie: next to each other, or one above the other for places
 * that are taller than wide.
 */
const arrangements = {
    horizontal: {
        viewBox: "0 0 240 120",
        landscape: "translate(24 24) rotate(-6 58 40)",
        portrait: "translate(128 12) rotate(5 40 48)",
    },
    vertical: {
        viewBox: "0 0 128 200",
        landscape: "translate(4 14) rotate(-6 58 40)",
        portrait: "translate(36 90) rotate(5 40 48)",
    },
};

/** Two photos, a landscape and a portrait. Only decoration. */
export function PictureIllustration({
    arrangement,
    className,
}: {
    arrangement: keyof typeof arrangements;
    className?: string | undefined;
}) {
    const id = useId();
    const landscapeClip = `${id}-landscape`;
    const portraitClip = `${id}-portrait`;
    const { viewBox, landscape, portrait } = arrangements[arrangement];

    return (
        <svg
            className={className}
            viewBox={viewBox}
            aria-hidden="true"
            focusable="false"
        >
            <defs>
                <clipPath id={landscapeClip}>
                    <rect width="116" height="80" rx="14" />
                </clipPath>
                <clipPath id={portraitClip}>
                    <rect width="80" height="96" rx="16" />
                </clipPath>
            </defs>

            <g transform={landscape}>
                <g clipPath={`url(#${landscapeClip})`}>
                    <rect
                        className={clsx(styles["sky"])}
                        width="116"
                        height="80"
                    />
                    <circle
                        className={clsx(styles["sun"])}
                        cx="28"
                        cy="24"
                        r="9"
                    />
                    <path
                        className={clsx(styles["hill-back"])}
                        d="M20 80 60 34q4-4 8 0l48 50v10H16z"
                    />
                    <path
                        className={clsx(styles["hill-front"])}
                        d="M-4 86V64l20-16q4-3 8 0l46 38z"
                    />
                </g>
            </g>

            <g transform={portrait}>
                <rect
                    className={clsx(styles["edge"])}
                    x="-4"
                    y="-4"
                    width="88"
                    height="104"
                    rx="20"
                />
                <g clipPath={`url(#${portraitClip})`}>
                    <rect
                        className={clsx(styles["wall"])}
                        width="80"
                        height="96"
                    />
                    <circle
                        className={clsx(styles["person"])}
                        cx="40"
                        cy="38"
                        r="17"
                    />
                    <path
                        className={clsx(styles["person"])}
                        d="M6 100c0-22 15-36 34-36s34 14 34 36z"
                    />
                </g>
            </g>
        </svg>
    );
}
