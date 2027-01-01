import {
    ActionDialog,
    AppBar,
    AppBarAction,
    AppBarHeadline,
    AppBarState,
    Button,
    IconButton,
    SideSheet,
    typography,
    useAppBarState,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Fragment, type ReactNode, use, useEffect } from "react";
import { useLocale } from "react-aria";
import { Heading } from "react-aria-components";
import { PaneHostContext } from "./hostContext";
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
 * or, without room for that, a full page with its own app bar. In a
 * `DialogHost` it is a centered dialog or a detached side sheet.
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
    const { close, frame } = use(PaneHostContext);
    const isRTL = useLocale().direction === "rtl";

    if (frame === "side") {
        return (
            <SideSheet
                headline={title}
                closeAriaLabel={closeLabel}
                actions={
                    actions
                        ? [<Fragment key="actions">{actions}</Fragment>]
                        : undefined
                }
            >
                {children}
            </SideSheet>
        );
    }

    if (frame === "center") {
        return (
            <ActionDialog
                // up to the largest width of a dialog; a class would replace the library's own
                style={{ inlineSize: "100%" }}
                heading={title}
                actions={[
                    <Button key="close" color="text" onPress={close}>
                        {closeLabel}
                    </Button>,
                    <Fragment key="actions">{actions}</Fragment>,
                ]}
            >
                {children}
            </ActionDialog>
        );
    }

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
