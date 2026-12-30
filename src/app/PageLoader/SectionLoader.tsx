import { LoadingIndicator } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import styles from "./sectionLoader.module.css";

/** Suspense fallback centred in whatever space its container gives it. */
export const SectionLoader: React.FC = () => (
    <div className={clsx(styles["loader"])}>
        <LoadingIndicator />
    </div>
);
