import { Icon, typography } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Heading } from "react-aria-components";
import styles from "./profile.module.css";

/** A card of a profile, with an icon and a heading. */
export function ProfileCard({
    icon,
    title,
    headingLevel = 2,
    className,
    children,
}: {
    icon: LucideIcon;
    title: string;
    /** 3 in a pane, whose title has level 2. */
    headingLevel?: number;
    className?: string | undefined;
    children: ReactNode;
}) {
    return (
        <section className={clsx(styles["card"], className)}>
            <div className={clsx(styles["card-header"])}>
                <span className={clsx(styles["card-icon"])} aria-hidden="true">
                    <Icon icon={icon} size={20} />
                </span>
                <Heading
                    level={headingLevel}
                    className={clsx(typography.titleLarge)}
                >
                    {title}
                </Heading>
            </div>
            {children}
        </section>
    );
}

/** The `ProfileRow`s of a card. */
export function ProfileRows({ children }: { children: ReactNode }) {
    return <dl className={clsx(styles["rows"])}>{children}</dl>;
}

/** One detail of a user: its name, and the value beside it or below it. */
export function ProfileRow({
    label,
    children,
}: {
    label: string;
    children: ReactNode;
}) {
    return (
        <div className={clsx(styles["row"])}>
            <dt className={clsx(typography.bodyMedium, styles["row-label"])}>
                {label}
            </dt>
            <dd className={clsx(typography.bodyLarge, styles["row-value"])}>
                {children}
            </dd>
        </div>
    );
}
