import { createContext, use } from "react";

/** Where a `DialogHost` shows its content: in the center, or in a detached sheet at the end. */
export type DialogFrame = "center" | "side";

export const PaneHostContext = createContext<{
    close: () => void;
    /** The host is a dialog instead of a pane. */
    frame?: DialogFrame;
}>({
    close: () => undefined,
});

/** Closes the pane or dialog the caller is in, by clearing what opens it. */
export function useClosePane() {
    return use(PaneHostContext).close;
}
