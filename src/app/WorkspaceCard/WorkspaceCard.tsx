import { Card, Icon, typography } from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { Building2 } from "lucide-react";
import { type ComponentProps, type ReactNode, useState } from "react";
import styles from "./workspaceCard.module.css";

export interface WorkspaceCardContentProps {
    name: ReactNode;
    /** Cut off after two lines, as the name is. */
    description?: string | null | undefined;
    /** An icon shows without one, or if it does not load. */
    coverURL?: string | null | undefined;
    /** When it was created, in the words of the app. */
    created: ReactNode;
}

function WorkspaceCardContent({
    name,
    description,
    coverURL,
    created,
}: WorkspaceCardContentProps) {
    const [failedURL, setFailedURL] = useState<string | null>(null);

    return (
        <>
            <div className={clsx(styles["cover"])}>
                {coverURL && failedURL !== coverURL ? (
                    <img
                        src={coverURL}
                        alt=""
                        loading="lazy"
                        onError={() => setFailedURL(coverURL)}
                    />
                ) : (
                    <Icon icon={Building2} size={40} />
                )}
            </div>
            <div className={clsx(styles["texts"])}>
                <span className={clsx(typography.titleMedium, styles["name"])}>
                    {name}
                </span>
                {description && (
                    <span
                        className={clsx(
                            typography.bodyMedium,
                            styles["description"]
                        )}
                    >
                        {description}
                    </span>
                )}
                <span className={clsx(typography.bodySmall, styles["date"])}>
                    {created}
                </span>
            </div>
        </>
    );
}

export interface WorkspaceCardProps
    extends Omit<
            ComponentProps<typeof Card>,
            "children" | "className" | "variant" | "textValue"
        >,
        WorkspaceCardContentProps {
    name: string;
}

/** A workspace with its cover, for `WorkspaceGrid`. Give it an `href`, or make it a link of the app's router. */
export function WorkspaceCard({
    name,
    description,
    coverURL,
    created,
    ...props
}: WorkspaceCardProps) {
    return (
        <Card
            {...props}
            variant="outlined"
            textValue={name}
            className={clsx(styles["card"])}
        >
            <WorkspaceCardContent
                name={name}
                description={description}
                coverURL={coverURL}
                created={created}
            />
        </Card>
    );
}

/** The card as it will look in the grid, outside of one. */
export function WorkspaceCardPreview(props: WorkspaceCardContentProps) {
    return (
        <div className={clsx(styles["preview"])}>
            <WorkspaceCardContent {...props} />
        </div>
    );
}
