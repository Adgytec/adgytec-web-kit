import {
    Icon,
    Shape,
    type ShapeName,
    typography,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { UserRound } from "lucide-react";
import { useState } from "react";
import { getAvatarShape } from "./avatarShape";
import styles from "./profileAvatar.module.css";

export interface ProfileAvatarProps {
    /** The user keeps the shape that is chosen by it. */
    userID?: string;
    name?: string;
    email?: string;
    imageURL?: string | null;
    /** A picture that was just chosen, shown instead of the other. */
    previewURL?: string | null;
    /** Chosen for the user when none is given. */
    shape?: ShapeName;
    /** Whether the shape slowly turns. */
    rotate?: boolean;
}

/**
 * Renders a user's profile avatar (local preview, CDN photo, initial letter,
 * or default user icon) inside a Material 3 expressive shape.
 */
export function ProfileAvatar({
    userID,
    name,
    email,
    imageURL,
    previewURL,
    shape,
    rotate = true,
}: ProfileAvatarProps) {
    const [failedURL, setFailedURL] = useState<string | null>(null);
    const activeURL =
        previewURL || (imageURL && failedURL !== imageURL ? imageURL : null);

    const initialSource = name?.trim() || email?.trim();
    const fallbackInitial = initialSource
        ? initialSource[0].toUpperCase()
        : undefined;
    const resolvedShape = shape ?? getAvatarShape(userID ?? email ?? name);

    return (
        <Shape
            name={resolvedShape}
            rotate={rotate}
            rotateDuration={24}
            className={clsx(styles["avatar-shape"])}
        >
            {activeURL ? (
                <img
                    src={activeURL}
                    alt={name || email || ""}
                    className={clsx(styles["avatar-image"])}
                    onError={() => {
                        if (!previewURL && imageURL) {
                            setFailedURL(imageURL);
                        }
                    }}
                />
            ) : (
                <span className={clsx(styles["avatar-fallback"])}>
                    {fallbackInitial ? (
                        <span className={clsx(typography.headlineLarge)}>
                            {fallbackInitial}
                        </span>
                    ) : (
                        <Icon icon={UserRound} size={36} />
                    )}
                </span>
            )}
        </Shape>
    );
}
