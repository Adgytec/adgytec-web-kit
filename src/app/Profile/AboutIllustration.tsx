import clsx from "clsx";
import styles from "./aboutIllustration.module.css";

/** A profile being written, with a speech bubble and a pencil. Only decoration. */
export function AboutIllustration({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 240 144"
            aria-hidden="true"
            focusable="false"
        >
            <g transform="rotate(-5 86 80)">
                <rect
                    className={clsx(styles["page"])}
                    x="24"
                    y="28"
                    width="124"
                    height="100"
                    rx="16"
                />
                <circle
                    className={clsx(styles["person"])}
                    cx="52"
                    cy="56"
                    r="14"
                />
                <g className={clsx(styles["page-line"])}>
                    <rect x="76" y="46" width="44" height="7" rx="3.5" />
                    <rect x="76" y="60" width="28" height="7" rx="3.5" />
                    <rect x="38" y="84" width="94" height="7" rx="3.5" />
                    <rect x="38" y="99" width="62" height="7" rx="3.5" />
                </g>
            </g>

            <path
                className={clsx(styles["bubble"])}
                d="M136 12h64a18 18 0 0 1 18 18v28a18 18 0 0 1-18 18h-38l-18 16V76h-8a18 18 0 0 1-18-18V30a18 18 0 0 1 18-18z"
            />
            <g className={clsx(styles["bubble-line"])}>
                <rect x="136" y="30" width="64" height="7" rx="3.5" />
                <rect x="136" y="48" width="42" height="7" rx="3.5" />
            </g>

            <g transform="translate(130 126) rotate(-38)">
                <path className={clsx(styles["pencil-tip"])} d="M0 0 18-9V9z" />
                <rect
                    className={clsx(styles["pencil"])}
                    x="18"
                    y="-9"
                    width="56"
                    height="18"
                />
                <path
                    className={clsx(styles["pencil-end"])}
                    d="M74-9h8a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6h-8z"
                />
            </g>
        </svg>
    );
}
