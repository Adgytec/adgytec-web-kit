import { Hub } from "aws-amplify/utils";
import {
    getCurrentReturnPath,
    isSafeRedirectPath,
    takeReturnPath,
} from "./returnPath";

export interface AuthListener {
    onSignedIn?: () => void;
    onSignedOut?: () => void;
    /** Goes to the page the user signed in from, replacing the current one. */
    onReturn?: (path: string) => void;
}

/**
 * Follows the user signing in and out.
 *
 * @returns Stops following.
 */
export function listenToAuth({
    onSignedIn,
    onSignedOut,
    onReturn,
}: AuthListener): () => void {
    const returnTo = (path: unknown) => {
        if (isSafeRedirectPath(path) && path !== getCurrentReturnPath()) {
            onReturn?.(path);
        }
    };

    // the user may have returned before this was called
    returnTo(takeReturnPath());

    return Hub.listen("auth", ({ payload }) => {
        switch (payload.event) {
            case "signedIn":
                onSignedIn?.();
                break;
            case "signedOut":
                onSignedOut?.();
                break;
            case "customOAuthState":
                takeReturnPath();
                returnTo(payload.data);
                break;
        }
    });
}
