import clsx from "clsx";
import type { ReactNode } from "react";
import { DebouncedSearchField, OptionSelect } from "./ListControls";
import styles from "./searchControls.module.css";

export type ListOrder = "asc" | "desc";

export interface ListSearch {
    q?: string;
    order?: ListOrder;
}

/** The texts of the sort order, in English where none is given. */
export interface SortOrderLabels {
    order?: string;
    newest?: string;
    oldest?: string;
    /** For search results, which are ordered by name. */
    az?: string;
    za?: string;
}

/** Search box and sort order shared by the lists. */
export function SearchControls({
    search,
    label,
    labels = {},
    onChange,
    children,
}: {
    search: ListSearch;
    /** What the search box searches. */
    label: string;
    labels?: SortOrderLabels | undefined;
    onChange: (next: ListSearch) => void;
    /** More controls, between the search box and the sort order. */
    children?: ReactNode;
}) {
    const { q = "", order = "desc" } = search;

    return (
        <div className={clsx(styles["controls-container"])}>
            <div className={clsx(styles["controls"])}>
                <DebouncedSearchField
                    value={q}
                    label={label}
                    onSearch={(value) => {
                        if (value !== q) onChange({ q: value || undefined });
                    }}
                />
                {children}
                <OptionSelect
                    label={labels.order ?? "Sort order"}
                    value={order}
                    options={[
                        {
                            id: "desc",
                            // Search results are ordered by name instead.
                            label: q
                                ? (labels.za ?? "Z–A")
                                : (labels.newest ?? "Newest first"),
                        },
                        {
                            id: "asc",
                            label: q
                                ? (labels.az ?? "A–Z")
                                : (labels.oldest ?? "Oldest first"),
                        },
                    ]}
                    onChange={(key) =>
                        onChange({ order: key === "desc" ? undefined : key })
                    }
                />
            </div>
        </div>
    );
}
