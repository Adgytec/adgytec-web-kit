import { Hub } from "aws-amplify/utils";

let pendingReturnPath: string | undefined;
let isListening = false;

/**
 * Validates that a post-OAuth redirect path is a safe same-origin relative path
 * (starts with a single `/` and cannot redirect externally via `//` or `/\`).
 */
export function isSafeRedirectPath(path: unknown): path is string {
    if (
        typeof path !== "string" ||
        !path.startsWith("/") ||
        path.startsWith("//") ||
        path.startsWith("/\\")
    ) {
        return false;
    }

    const baseOrigin =
        typeof window !== "undefined" && window.location?.origin
            ? window.location.origin
            : "https://self.invalid";

    try {
        const parsed = new URL(path, baseOrigin);
        return parsed.origin === baseOrigin;
    } catch {
        return false;
    }
}

/**
 * Captures the current browser pathname, search, and hash for post-redirect return navigation.
 */
export function getCurrentReturnPath(): string | undefined {
    if (typeof window === "undefined") {
        return undefined;
    }

    const { pathname, search, hash } = window.location;
    const path = `${pathname}${search}${hash}`;
    return isSafeRedirectPath(path) ? path : undefined;
}

/**
 * Registers an early `Hub` listener before Amplify's OAuth listener runs so any
 * `customOAuthState` dispatched prior to React mounting is preserved.
 */
export function keepReturnPath(): void {
    if (isListening) {
        return;
    }

    isListening = true;
    Hub.listen("auth", ({ payload }) => {
        if (
            payload.event === "customOAuthState" &&
            isSafeRedirectPath(payload.data)
        ) {
            pendingReturnPath = payload.data;
        }
    });
}

/**
 * Returns and clears any buffered OAuth return path captured before React mounted.
 */
export function takeReturnPath(): string | undefined {
    const path = pendingReturnPath;
    pendingReturnPath = undefined;
    return path;
}
