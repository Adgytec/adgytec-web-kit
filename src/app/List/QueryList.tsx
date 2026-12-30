import { LoadingIndicator } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ListLayout, Virtualizer } from "react-aria-components";
import { ListEmptyState, ListErrorState, ListLoadingState } from "./ListState";
import styles from "./queryList.module.css";

/** The parts of an infinite query of TanStack Query that a list uses. */
export interface PagedQuery {
    isPending: boolean;
    isError: boolean;
    error: unknown;
    isFetching: boolean;
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    refetch: () => unknown;
    fetchNextPage: () => unknown;
}

/** For the list itself. It keeps the focus ring of an item above the next one. */
export const queryListClassName = clsx(styles["list"]);

/** Props for the list's load-more row. */
export function loadMoreProps(query: PagedQuery) {
    return {
        className: clsx(styles["load-more-indicator"]),
        isLoading: query.isFetchingNextPage,
        onLoadMore: () => {
            if (query.hasNextPage && !query.isFetchingNextPage) {
                void query.fetchNextPage();
            }
        },
        children: <LoadingIndicator size={24} />,
    };
}

/** Loading, error and empty states around a virtualized paginated list. */
export function QueryList({
    query,
    isEmpty,
    emptyTitle,
    emptyIcon,
    loadingLabel,
    renderError,
    retryLabel,
    children,
}: {
    query: PagedQuery;
    isEmpty: boolean;
    emptyTitle: string;
    emptyIcon: LucideIcon;
    loadingLabel: string;
    /** Says what went wrong, in the words of the app. */
    renderError: (error: unknown) => ReactNode;
    /** English where none is given. */
    retryLabel?: string | undefined;
    children: ReactNode;
}) {
    if (query.isPending) return <ListLoadingState label={loadingLabel} />;

    if (query.isError) {
        return (
            <ListErrorState
                message={renderError(query.error)}
                isRetrying={query.isFetching}
                retryLabel={retryLabel}
                onRetry={() => {
                    void query.refetch();
                }}
            />
        );
    }

    if (isEmpty) return <ListEmptyState icon={emptyIcon} title={emptyTitle} />;

    return (
        <Virtualizer
            layout={ListLayout}
            layoutOptions={{ estimatedRowSize: 72, gap: 2 }}
        >
            {children}
        </Virtualizer>
    );
}
