import { Button, typography } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Heading } from "react-aria-components";
import mirrored from "../mirrored.module.css";
import { NotFoundIllustration } from "./NotFoundIllustration";
import styles from "./notFoundPage.module.css";

/** The texts of the page, in English where none is given. */
export interface NotFoundPageLabels {
    title?: string;
    description?: string;
    home?: string;
    goBack?: string;
}

export interface NotFoundPageProps {
    /** Puts the label in a link of the router of the app. */
    home: (label: string) => ReactNode;
    /** Leave it out when there is no page of the app to go back to. */
    onGoBack?: (() => void) | undefined;
    labels?: NotFoundPageLabels | undefined;
}

/**
 * For an address without a page. It goes in the `Scaffold`, or in a `PageFrame`
 * for a user who is not signed in.
 */
export function NotFoundPage({
    home,
    onGoBack,
    labels = {},
}: NotFoundPageProps) {
    return (
        <div className={clsx(styles["page"])}>
            <NotFoundIllustration className={clsx(styles["illustration"])} />

            <div className={clsx(styles["texts"])}>
                <Heading level={1} className={clsx(typography.headlineMedium)}>
                    {labels.title ?? "We can't find this page"}
                </Heading>
                <p className={clsx(typography.bodyLarge, styles["muted"])}>
                    {labels.description ??
                        "The address may be wrong, or the page was moved or removed."}
                </p>
            </div>

            <div className={clsx(styles["actions"])}>
                {onGoBack && (
                    <Button
                        color="outlined"
                        icon={ArrowLeft}
                        className={clsx(mirrored["mirrored"])}
                        onPress={onGoBack}
                    >
                        {labels.goBack ?? "Go back"}
                    </Button>
                )}
                {home(labels.home ?? "Go to home")}
            </div>
        </div>
    );
}
