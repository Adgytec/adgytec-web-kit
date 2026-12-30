import {
    AppBar,
    AppBarAction,
    AppBarHeadline,
    AppBarState,
    IconButton,
    typography,
    useAppBarState,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { type ReactNode, useEffect } from "react";
import { useLocale } from "react-aria";
import { Heading } from "react-aria-components";
import { useClosePane } from "./hostContext";
import styles from "./paneFrame.module.css";
import { usePanePortal } from "./portalContext";

/** The pane's scrolling area, which drives the app bar when full page. */
function Body({ children }: { children: ReactNode }) {
    const appBarState = useAppBarState();

    // New content starts at the top.
    useEffect(() => {
        appBarState?.updateScrolling(false);
    }, [appBarState]);

    return (
        <div
            className={clsx(styles["body"])}
            onScroll={(event) => {
                if (event.target !== event.currentTarget) return;
                appBarState?.updateScrolling(event.currentTarget.scrollTop > 0);
            }}
        >
            {children}
        </div>
    );
}

/**
 * Content of a `PaneHost`: a Material 3 standard side sheet beside the page,
 * or, without room for that, a full page with its own app bar.
 */
export function SidePane({
    title,
    closeLabel = "Close",
    actions,
    children,
}: {
    title: string;
    /** Label of the close button. English where none is given. */
    closeLabel?: string | undefined;
    actions?: ReactNode;
    children: ReactNode;
}) {
    const { isCompact } = usePanePortal();
    const close = useClosePane();
    const isRTL = useLocale().direction === "rtl";

    return (
        <AppBarState>
            {isCompact ? (
                <AppBar
                    className={clsx(styles["app-bar"])}
                    leadingAction={
                        <AppBarAction
                            icon={isRTL ? ArrowRight : ArrowLeft}
                            aria-label={closeLabel}
                            onPress={close}
                        />
                    }
                    headline={
                        <AppBarHeadline slot="title">{title}</AppBarHeadline>
                    }
                />
            ) : (
                <header className={clsx(styles["header"])}>
                    <Heading
                        slot="title"
                        level={2}
                        className={clsx(typography.titleLarge)}
                    >
                        {title}
                    </Heading>
                    <IconButton slot="close" icon={X} aria-label={closeLabel} />
                </header>
            )}
            <Body>{children}</Body>
            {actions && (
                <footer className={clsx(styles["actions"])}>{actions}</footer>
            )}
        </AppBarState>
    );
}
