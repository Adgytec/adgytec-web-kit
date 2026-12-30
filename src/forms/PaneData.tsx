import { SearchX } from "lucide-react";
import type { ReactNode } from "react";
import type z from "zod";
import { ListEmptyState, ListErrorState, ListLoadingState } from "../app/List";
import { SidePane } from "../app/Pane";
import { type ActionErrors, ErrorMessage } from "./ErrorMessage";

/** The parts of a query of TanStack Query that a pane uses. */
export interface PaneQuery<TData> {
    data: TData | null | undefined;
    isPending: boolean;
    isError: boolean;
    error: unknown;
    isFetching: boolean;
    refetch: () => unknown;
}

/** The texts of a pane without data, in English by default. */
export interface PaneDataLabels {
    close?: string;
    retry?: string;
    notFound?: string;
}

const NO_LABELS: PaneDataLabels = {};

/**
 * Loads what a pane edits before rendering it, showing loading, error and
 * not-found states in a pane of their own.
 */
export function PaneData<TData, TError extends z.ZodType = z.ZodType>({
    title,
    loadingLabel,
    actionErrors,
    query,
    labels = NO_LABELS,
    children,
}: {
    title: string;
    loadingLabel: string;
    actionErrors?: ActionErrors<TError> | undefined;
    query: PaneQuery<TData>;
    labels?: PaneDataLabels | undefined;
    children: (data: TData) => ReactNode;
}) {
    if (query.data) return <>{children(query.data)}</>;

    return (
        <SidePane title={title} closeLabel={labels.close}>
            {query.isPending ? (
                <ListLoadingState label={loadingLabel} />
            ) : query.isError ? (
                <ListErrorState
                    message={
                        <ErrorMessage
                            error={query.error}
                            actionErrors={actionErrors}
                        />
                    }
                    isRetrying={query.isFetching}
                    retryLabel={labels.retry}
                    onRetry={() => {
                        void query.refetch();
                    }}
                />
            ) : (
                <ListEmptyState
                    icon={SearchX}
                    title={labels.notFound ?? "Not found"}
                />
            )}
        </SidePane>
    );
}
