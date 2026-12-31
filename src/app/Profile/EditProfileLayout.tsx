import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./profile.module.css";

/**
 * Where a profile is edited: the `ProfilePictureCard` and the
 * `ProfileDetailsCard` of `/forms`, side by side where there is room.
 */
export function EditProfileLayout({ children }: { children: ReactNode }) {
    return (
        <div className={clsx(styles["layout"])}>
            <div className={clsx(styles["sections"])}>{children}</div>
        </div>
    );
}
