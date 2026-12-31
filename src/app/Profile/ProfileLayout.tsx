import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./profile.module.css";

/**
 * The profile of a user: a `ProfileHero` above any number of `ProfileCard`s,
 * which are side by side where they fit. It follows the width it is given, so
 * it works on a page as well as in a pane.
 */
export function ProfileLayout({
    hero,
    children,
}: {
    hero: ReactNode;
    children?: ReactNode;
}) {
    return (
        <div className={clsx(styles["layout"])}>
            {hero}
            <div className={clsx(styles["cards"])}>{children}</div>
        </div>
    );
}
