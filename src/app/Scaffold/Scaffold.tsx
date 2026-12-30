import {
    AppBar,
    AppBarAction,
    AppBarHeadline,
    type AppBarProps,
    AppBarState,
    GridBackgroundDecorator,
    type GridBackgroundDecoratorProps,
    LoadingIndicator,
    ModalOverlay,
    NavigationState,
    RadialGlowDecorator,
    type RadialGlowDecoratorProps,
    SideSheetDialog,
    SideSheetModal,
    useAppBarState,
    type Variant,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { Menu } from "lucide-react";
import { type ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { DialogTrigger } from "react-aria-components";
import { useMediaQuery } from "usehooks-ts";
import { PanePortal } from "../Pane";
import styles from "./scaffold.module.css";

/** The texts of the scaffold, in English where none is given. */
export interface ScaffoldLabels {
    /** What the button of the navigation does, for screen readers. */
    openNavigation?: string;
    /** The tooltip of that button. */
    menu?: string;
}

/** What the `Navigation` of the app gets, which depends on the room there is. */
export interface ScaffoldNavigationProps {
    variant?: Variant;
    /** The name of the app, where the navigation covers the app bar. */
    label?: string;
}

export interface ScaffoldProps {
    appName: string;
    /**
     * The path of the page that shows. When it changes, the page starts at the
     * top and the navigation over it closes.
     */
    path: string | undefined;
    navigation: (props: ScaffoldNavigationProps) => ReactNode;
    /** At the end of the app bar, such as the settings and the avatar. */
    trailingActions?: AppBarProps["trailingActions"];
    labels?: ScaffoldLabels | undefined;
    /** The look that sets one app apart from another. */
    grid?: Omit<GridBackgroundDecoratorProps, "zIndex"> | undefined;
    glow?: Omit<RadialGlowDecoratorProps, "zIndex"> | undefined;
    children?: ReactNode;
}

/**
 * The frame of an app: its navigation, beside the page or over it where there
 * is little room, an app bar, the page, and room for a pane beside the page.
 */
export function Scaffold({
    appName,
    path,
    navigation,
    trailingActions,
    labels,
    grid = { variant: "dots" },
    glow = { variant: "aurora" },
    children,
}: ScaffoldProps) {
    // The medium and large breakpoints of Material 3. The expanded navigation
    // takes a lot of width, so it waits until there is room for it.
    const isDocked = useMediaQuery("(min-width: 37.5rem)");
    const isExpanded = useMediaQuery("(min-width: 75rem)");

    return (
        <NavigationState>
            <AppBarState>
                <GridBackgroundDecorator {...grid} zIndex={100} />
                <RadialGlowDecorator {...glow} zIndex={100} />

                <div
                    className={clsx(styles["scaffold"])}
                    data-navigation-docked={isDocked || undefined}
                >
                    {isDocked && (
                        <aside className={clsx(styles["nav"])}>
                            {navigation({
                                variant: isExpanded ? "expanded" : "collapsed",
                            })}
                        </aside>
                    )}

                    <div className={clsx(styles["pane"])}>
                        <AppBar
                            className={clsx(styles["app-bar"])}
                            alignment={isDocked ? "default" : "centered"}
                            leadingAction={
                                !isDocked && (
                                    <ModalNavigation
                                        path={path}
                                        labels={labels}
                                    >
                                        {navigation({ label: appName })}
                                    </ModalNavigation>
                                )
                            }
                            headline={
                                <AppBarHeadline>{appName}</AppBarHeadline>
                            }
                            trailingActions={trailingActions}
                        />

                        <PanePortal>
                            <Main path={path}>{children}</Main>
                        </PanePortal>
                    </div>
                </div>
            </AppBarState>
        </NavigationState>
    );
}

function ModalNavigation({
    path,
    labels = {},
    children,
}: Pick<ScaffoldProps, "path" | "labels" | "children">) {
    const [isOpen, setIsOpen] = useState(false);
    const [lastPath, setLastPath] = useState(path);

    if (path !== lastPath) {
        setLastPath(path);
        setIsOpen(false);
    }

    return (
        <DialogTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
            <AppBarAction
                icon={Menu}
                aria-label={labels.openNavigation ?? "Open navigation"}
                tooltip={labels.menu ?? "Menu"}
            />

            <ModalOverlay isDismissable>
                <SideSheetModal alignment="start">
                    <SideSheetDialog>{children}</SideSheetDialog>
                </SideSheetModal>
            </ModalOverlay>
        </DialogTrigger>
    );
}

function Main({ path, children }: Pick<ScaffoldProps, "path" | "children">) {
    const appBarState = useAppBarState();
    const mainRef = useRef<HTMLElement>(null);
    const shownPath = useRef(path);

    // Only another path, so a pane, which is a search param, keeps the page
    // where it was.
    useEffect(() => {
        if (path === shownPath.current) return;
        shownPath.current = path;
        mainRef.current?.scrollTo({ top: 0 });
        appBarState?.updateScrolling(false);
    }, [path, appBarState]);

    return (
        <main
            ref={mainRef}
            className={clsx(styles["main"])}
            onScroll={(event) => {
                appBarState?.updateScrolling(event.currentTarget.scrollTop > 0);
            }}
        >
            <Suspense
                fallback={
                    <div className={clsx(styles["pane-loader"])}>
                        <LoadingIndicator containment="contained" />
                    </div>
                }
            >
                {children}
            </Suspense>
        </main>
    );
}
