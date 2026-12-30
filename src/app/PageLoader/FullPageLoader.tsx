import { LoadingIndicator } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import styles from "./fullPageLoader.module.css";

/**
 * Full-viewport or container-centered loading indicator.
 */
export const FullPageLoader: React.FC<{ isContained?: boolean }> = ({
    isContained = false,
}) => {
    return (
        <div className={clsx(styles["loader"])}>
            <LoadingIndicator
                containment={isContained ? "contained" : "default"}
            />
        </div>
    );
};
