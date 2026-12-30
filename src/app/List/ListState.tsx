import {
    Button,
    Icon,
    LoadingIndicator,
    typography,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Heading } from "react-aria-components";
import styles from "./listState.module.css";

/**
 * Loading callout shown while a list or a page loads.
 */
export function ListLoadingState({ label }: { label: string }) {
    return (
        <div className={clsx(styles["state-box"])} role="status">
            <div className={clsx(styles["loading-row"])}>
                <LoadingIndicator size={24} />
                <span className={clsx(typography.bodyMedium)}>{label}</span>
            </div>
        </div>
    );
}

/** Says what went wrong, with a button to try again. */
export function ListErrorState({
    message,
    onRetry,
    isRetrying,
    retryLabel = "Retry",
}: {
    message: ReactNode;
    onRetry: () => void;
    isRetrying?: boolean | undefined;
    /** English where none is given. */
    retryLabel?: string | undefined;
}) {
    return (
        <div className={clsx(styles["state-box"])} role="alert">
            <div className={clsx(typography.bodyMedium)}>{message}</div>
            <div>
                <Button
                    color="outlined"
                    size="small"
                    isPending={isRetrying}
                    onPress={onRetry}
                >
                    {retryLabel}
                </Button>
            </div>
        </div>
    );
}

/**
 * Empty state card for a list.
 */
export function ListEmptyState({
    icon,
    title,
    description,
}: {
    icon: LucideIcon;
    title: string;
    description?: string;
}) {
    return (
        <div className={clsx(styles["empty-state"])}>
            <div className={clsx(styles["empty-header"])}>
                <span className={clsx(styles["empty-icon"])} aria-hidden="true">
                    <Icon icon={icon} size={20} />
                </span>
                <Heading level={2} className={clsx(typography.titleMedium)}>
                    {title}
                </Heading>
            </div>
            {description && (
                <p
                    className={clsx(
                        typography.bodyMedium,
                        styles["muted-text"]
                    )}
                >
                    {description}
                </p>
            )}
        </div>
    );
}
