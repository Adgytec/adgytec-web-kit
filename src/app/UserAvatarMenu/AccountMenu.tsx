import {
    Menu,
    MenuItem,
    MenuSection,
    MenuSectionHeader,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { LogOut, UserRound } from "lucide-react";
import mirrored from "../mirrored.module.css";
import type { SignOutState } from "./UserAvatarMenu";

/** The texts of the menu, in English where none is given. */
export interface AccountMenuLabels {
    accountProfile?: string;
    signOut?: string;
}

export interface AccountMenuProps extends SignOutState {
    email?: string | null | undefined;
    /** Where the profile of the user is. The menu leaves it out without one. */
    profileHref?: string | undefined;
    labels?: AccountMenuLabels | undefined;
}

/** The email of the user, a link to the profile, and signing out. */
export function AccountMenu({
    email,
    profileHref,
    labels = {},
    isSigningOut,
    signOut,
}: AccountMenuProps) {
    return (
        <Menu>
            <MenuSection>
                {email && <MenuSectionHeader>{email}</MenuSectionHeader>}

                {profileHref && (
                    <MenuItem
                        id="account-profile"
                        href={profileHref}
                        label={labels.accountProfile ?? "Account profile"}
                        leadingIcon={UserRound}
                    />
                )}

                <MenuItem
                    id="signout"
                    label={labels.signOut ?? "Sign Out"}
                    className={clsx(mirrored["mirrored"])}
                    leadingIcon={LogOut}
                    isDisabled={isSigningOut}
                    onAction={signOut}
                />
            </MenuSection>
        </Menu>
    );
}
