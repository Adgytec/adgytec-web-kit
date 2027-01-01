import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./floatingAction.module.css";

/**
 * A floating button in the bottom corner of a page, shown only where the page
 * is narrower than 30rem. Goes last in the page, as it also keeps room there to
 * scroll the last row clear of the button.
 */
export function FloatingAction({ children }: { children: ReactNode }) {
    return (
        <div className={clsx(styles["container"])}>
            <div className={clsx(styles["space"])}>
                <div className={clsx(styles["action"])}>{children}</div>
            </div>
        </div>
    );
}
