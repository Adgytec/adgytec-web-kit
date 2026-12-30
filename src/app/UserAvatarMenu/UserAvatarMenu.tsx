import {
    AppBarAvatar,
    Icon,
    Menu,
    MenuPopover,
    MenuTrigger,
} from "@adgytec/adgytec-web-ui-components";
import { UserRound } from "lucide-react";
import { type ReactNode, Suspense, useState } from "react";
import { SectionLoader } from "../PageLoader";
import { usePendingAction } from "../usePendingAction";

/** What the menu of the avatar needs to sign the user out. */
export interface SignOutState {
    isSigningOut: boolean;
    signOut: () => void;
}

export interface UserAvatarMenuProps {
    /** What the button is, for screen readers. English where none is given. */
    label?: string | undefined;
    name?: string | null | undefined;
    email?: string | null | undefined;
    /** The picture of the user. The initial of the name or email without one. */
    imageURL?: string | null | undefined;
    onSignOut: () => Promise<void>;
    /** Called when signing out fails. */
    onError: (error: unknown) => void;
    /** The menu, usually `AccountMenu`. It may load its texts when it opens. */
    children: (state: SignOutState) => ReactNode;
}

/** The avatar of the user in an app bar, which opens a menu. */
export function UserAvatarMenu({
    label = "Account menu",
    name,
    email,
    imageURL,
    onSignOut,
    onError,
    children,
}: UserAvatarMenuProps) {
    const [failedURL, setFailedURL] = useState<string | null>(null);
    const [isSigningOut, signOut] = usePendingAction(onSignOut, onError);

    const initial = (name?.trim() || email?.trim())?.[0]?.toUpperCase();

    return (
        <MenuTrigger color="vibrant">
            <AppBarAvatar aria-label={label}>
                {imageURL && imageURL !== failedURL ? (
                    <img
                        src={imageURL}
                        alt={name || email || ""}
                        onError={() => setFailedURL(imageURL)}
                    />
                ) : (
                    (initial ?? <Icon icon={UserRound} size={18} />)
                )}
            </AppBarAvatar>

            <MenuPopover placement="bottom end">
                {/* An empty menu holds the loader, so it sits on the menu's surface. */}
                <Suspense
                    fallback={
                        <Menu
                            aria-label={label}
                            renderEmptyState={() => <SectionLoader />}
                        >
                            {[]}
                        </Menu>
                    }
                >
                    {children({ isSigningOut, signOut })}
                </Suspense>
            </MenuPopover>
        </MenuTrigger>
    );
}
