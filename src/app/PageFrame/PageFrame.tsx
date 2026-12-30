import {
    AppBar,
    AppBarHeadline,
    AppBarState,
    GridBackgroundDecorator,
    type GridBackgroundDecoratorProps,
    RadialGlowDecorator,
    type RadialGlowDecoratorProps,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./pageFrame.module.css";

export interface PageFrameProps {
    appName: string;
    /** The look of the page, which sets one app apart from another. */
    grid?: Omit<GridBackgroundDecoratorProps, "zIndex"> | undefined;
    glow?: Omit<RadialGlowDecoratorProps, "zIndex"> | undefined;
    children?: ReactNode;
}

/**
 * A page without navigation, for a user who is not signed in: the name of the
 * app, and the content in the middle.
 */
export function PageFrame({
    appName,
    grid = { variant: "dots" },
    glow = { variant: "aurora" },
    children,
}: PageFrameProps) {
    return (
        <AppBarState>
            <div className={clsx(styles["shell"])}>
                <GridBackgroundDecorator {...grid} zIndex={0} />
                <RadialGlowDecorator {...glow} zIndex={1} />

                <AppBar
                    alignment="centered"
                    headline={<AppBarHeadline>{appName}</AppBarHeadline>}
                />

                <main className={clsx(styles["main"])}>{children}</main>
            </div>
        </AppBarState>
    );
}
