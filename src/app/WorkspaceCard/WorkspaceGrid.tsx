import clsx from "clsx";
import type { ReactNode } from "react";
import {
    GridLayout,
    GridList,
    GridListLoadMoreItem,
    Size,
    Virtualizer,
} from "react-aria-components";
import { loadMoreProps, type PagedQuery } from "../List";
import styles from "./workspaceGrid.module.css";

/** With the space beside a card. */
const CARD_MIN_SIZE = new Size(296, 260);
const CARD_SPACE = new Size(0, 16);

/**
 * `WorkspaceCard`s in as many columns as fit in its width, whatever the size of
 * the window. Loads more while the page scrolls.
 */
export function WorkspaceGrid({
    query,
    label,
    children,
}: {
    query: PagedQuery;
    label: string;
    children: ReactNode;
}) {
    return (
        <Virtualizer
            layout={GridLayout}
            layoutOptions={{
                minItemSize: CARD_MIN_SIZE,
                minSpace: CARD_SPACE,
            }}
            shouldObserveItemSize
        >
            <GridList
                className={clsx(styles["grid"])}
                aria-label={label}
                layout="grid"
                selectionMode="none"
            >
                {children}
                {(query.hasNextPage || query.isFetchingNextPage) && (
                    <GridListLoadMoreItem {...loadMoreProps(query)} />
                )}
            </GridList>
        </Virtualizer>
    );
}
