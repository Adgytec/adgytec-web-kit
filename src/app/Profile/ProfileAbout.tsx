import { Button, typography } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import type { ProfileHeroLabels } from "./ProfileHero";
import styles from "./profileAbout.module.css";

// scroll positions can be a fraction of a pixel off
const startShows = (element: HTMLElement) => element.scrollTop <= 1;
const endShows = (element: HTMLElement) =>
    element.scrollTop + element.clientHeight >= element.scrollHeight - 1;

/** Moves to the nearest whole line, so that none is left cut in half. */
const settleOnLine = (element: HTMLElement) => {
    const lineHeight = Number.parseFloat(getComputedStyle(element).lineHeight);
    const top = Math.round(element.scrollTop / lineHeight) * lineHeight;
    // also false where the line height is not a length
    if (Math.abs(top - element.scrollTop) > 1) {
        element.scrollTo({ top, behavior: "smooth" });
    }
};

/**
 * What a user says about themselves. Next to the picture a long text scrolls,
 * so that the card keeps its height; below it, the first lines show, and the
 * rest on request.
 */
export function ProfileAbout({
    about,
    labels,
}: {
    about: string;
    labels: ProfileHeroLabels;
}) {
    const textRef = useRef<HTMLParagraphElement>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isCut, setIsCut] = useState(false);
    const [canScroll, setCanScroll] = useState(false);
    const [isAtStart, setIsAtStart] = useState(true);
    const [isAtEnd, setIsAtEnd] = useState(true);

    useEffect(() => {
        const element = textRef.current;
        if (!element) {
            return;
        }

        const observer = new ResizeObserver(() => {
            const scrolls = getComputedStyle(element).overflowY === "auto";
            setCanScroll(scrolls);
            if (!scrolls) {
                // it may have been scrolled while it was next to the picture
                element.scrollTop = 0;
            }
            setIsAtStart(startShows(element));
            setIsAtEnd(endShows(element));
            // expanded text is never cut, so what was measured before still counts
            if (!isExpanded) {
                setIsCut(element.scrollHeight > element.clientHeight);
            }
        });
        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [isExpanded]);

    const isScrollable = canScroll && !(isAtStart && isAtEnd);

    return (
        <div className={clsx(styles["about"])}>
            <p
                ref={textRef}
                className={clsx(
                    typography.bodyLarge,
                    styles["about-text"],
                    !isExpanded && styles["about-text-short"]
                )}
                data-more-before={!isAtStart || undefined}
                data-more-after={!isAtEnd || undefined}
                onScroll={(event) => {
                    setIsAtStart(startShows(event.currentTarget));
                    setIsAtEnd(endShows(event.currentTarget));
                }}
                onScrollEnd={(event) => {
                    settleOnLine(event.currentTarget);
                }}
                // lets the keyboard scroll it
                {...(isScrollable && {
                    tabIndex: 0,
                    role: "region",
                    "aria-label": labels.about ?? "About",
                })}
            >
                {about}
            </p>
            {isCut && !canScroll && (
                <Button
                    color="text"
                    size="extra-small"
                    className={clsx(styles["about-action"])}
                    aria-expanded={isExpanded}
                    onPress={() => setIsExpanded(!isExpanded)}
                >
                    {isExpanded
                        ? (labels.showLess ?? "Show less")
                        : (labels.showMore ?? "Show more")}
                </Button>
            )}
        </div>
    );
}
