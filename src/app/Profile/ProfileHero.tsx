import { typography } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import type { ReactNode } from "react";
import { Heading } from "react-aria-components";
import { ResponsiveImage } from "../../components/ResponsiveImage";
import type { ContentMedia } from "../../utils/media";
import { AboutIllustration } from "./AboutIllustration";
import { ProfileAbout } from "./ProfileAbout";
import styles from "./profileHero.module.css";

/** The texts of `ProfileHero`, in English by default. */
export interface ProfileHeroLabels {
    about?: string;
    showMore?: string;
    showLess?: string;
}

const NO_LABELS: ProfileHeroLabels = {};

/** Who a user is: their picture with their name on it, and what they say about themselves. */
export function ProfileHero({
    name,
    picture,
    about,
    emptyAbout,
    headingLevel = 1,
    labels = NO_LABELS,
}: {
    name: string;
    /** As the API returns it. Without one the initial of the name shows. */
    picture: ContentMedia | null | undefined;
    about: string | null | undefined;
    /** Shows where there is no `about`, such as a button to add it. */
    emptyAbout?: ReactNode;
    /** 3 in a pane, whose title has level 2. */
    headingLevel?: number;
    labels?: ProfileHeroLabels | undefined;
}) {
    return (
        <section className={clsx(styles["hero"])}>
            <div className={clsx(styles["picture"])}>
                <ResponsiveImage
                    media={picture}
                    alt=""
                    sizes="(min-width: 840px) 400px, 100vw"
                    className={clsx(styles["photo"])}
                    fallback={
                        <span
                            className={clsx(
                                typography.displayLarge,
                                styles["initial"]
                            )}
                            aria-hidden="true"
                        >
                            {name.trim().charAt(0).toUpperCase()}
                        </span>
                    }
                />
                <Heading
                    level={headingLevel}
                    className={clsx(typography.headlineMedium, styles["name"])}
                >
                    <span className={clsx(styles["name-text"])}>{name}</span>
                </Heading>
            </div>

            {about ? (
                <div className={clsx(styles["about"])}>
                    <Heading
                        level={headingLevel + 1}
                        className={clsx(typography.titleLarge)}
                    >
                        {labels.about ?? "About"}
                    </Heading>
                    <ProfileAbout about={about} labels={labels} />
                    <div className={clsx(styles["about-rest"])}>
                        <AboutIllustration />
                    </div>
                </div>
            ) : (
                <div
                    className={clsx(styles["about"], styles["about-empty"])}
                    data-only-decoration={!emptyAbout || undefined}
                >
                    <AboutIllustration
                        className={clsx(styles["illustration"])}
                    />
                    {emptyAbout}
                </div>
            )}
        </section>
    );
}
