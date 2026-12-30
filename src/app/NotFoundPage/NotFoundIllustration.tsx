import clsx from "clsx";
import styles from "./notFoundIllustration.module.css";

/** A page, and a magnifying glass that finds nothing on it. Only decoration. */
export function NotFoundIllustration({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 240 180"
            aria-hidden="true"
            focusable="false"
            className={className}
        >
            <g transform="rotate(-6 100 90)">
                <path
                    className={clsx(styles["page"])}
                    d="M52 14h72l34 34v104q0 12-12 12H52q-12 0-12-12V26q0-12 12-12z"
                />
                <path
                    className={clsx(styles["fold"])}
                    d="M124 14l34 34h-24q-10 0-10-10z"
                />
                <path
                    className={clsx(styles["lines"])}
                    d="M62 50h36M62 74h28M62 98h22M62 122h28"
                />
            </g>
            <path className={clsx(styles["handle"])} d="m180 138 26 26" />
            <circle className={clsx(styles["lens"])} cx="148" cy="106" r="42" />
            <path
                className={clsx(styles["mark"])}
                d="M135 95a13 13 0 1 1 20 11q-7 4-7 10"
            />
            <circle className={clsx(styles["dot"])} cx="148" cy="129" r="4" />
        </svg>
    );
}
