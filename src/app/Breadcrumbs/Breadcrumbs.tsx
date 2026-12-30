import { Icon, typography } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import { type ReactNode, Suspense } from "react";
import {
    Breadcrumbs as AriaBreadcrumbs,
    Breadcrumb,
    Link as TextLink,
} from "react-aria-components";
import styles from "./breadcrumbs.module.css";

export interface BreadcrumbStep {
    /** Unique in the trail. */
    id: string;
    /** It may still be loading. */
    label: ReactNode;
    /**
     * Puts the label in a link of the router of the app. Leave it out for a
     * step that has no page of its own.
     */
    link?: ((label: ReactNode) => ReactNode) | undefined;
}

function StepContent({
    step,
    isCurrent,
}: {
    step: BreadcrumbStep;
    isCurrent: boolean;
}) {
    // Only the label waits for its translations or data.
    const label = <Suspense fallback={null}>{step.label}</Suspense>;

    if (isCurrent) return <TextLink>{label}</TextLink>;
    return step.link ? step.link(label) : <span>{label}</span>;
}

/** The way to a page. The last step is the page itself, and is not a link. */
export function Breadcrumbs({
    steps,
    label = "Breadcrumbs",
}: {
    steps: readonly BreadcrumbStep[];
    /** What this is, for screen readers. English where none is given. */
    label?: string | undefined;
}) {
    return (
        <nav className={clsx(styles["nav"])} aria-label={label}>
            <AriaBreadcrumbs className={clsx(styles["breadcrumbs"])}>
                {steps.map((step) => (
                    <Breadcrumb
                        key={step.id}
                        id={step.id}
                        className={clsx(
                            styles["breadcrumb"],
                            typography.bodyMedium
                        )}
                    >
                        {({ isCurrent }) => (
                            <>
                                <StepContent
                                    step={step}
                                    isCurrent={isCurrent}
                                />
                                {!isCurrent && (
                                    <Icon
                                        icon={ChevronRight}
                                        size={16}
                                        className={clsx(styles["separator"])}
                                    />
                                )}
                            </>
                        )}
                    </Breadcrumb>
                ))}
            </AriaBreadcrumbs>
        </nav>
    );
}
