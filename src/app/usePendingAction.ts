import { useState } from "react";

/** Runs an action, and tells whether it is still running. */
export function usePendingAction(
    action: () => Promise<void>,
    onError: (error: unknown) => void
): [isPending: boolean, run: () => void] {
    const [isPending, setIsPending] = useState(false);

    const run = () => {
        setIsPending(true);
        action()
            .catch(onError)
            .finally(() => setIsPending(false));
    };

    return [isPending, run];
}
