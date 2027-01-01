import {
    Modal,
    ModalOverlay,
    SideSheetModal,
} from "@adgytec/adgytec-web-ui-components";
import { type ReactNode, useMemo, useState } from "react";
import { type DialogFrame, PaneHostContext } from "./hostContext";

/**
 * Like `PaneHost`, but shows its content in a dialog over the page, for a
 * page that should not change its width. The content is the same: a `SidePane`, or what
 * is made of one, such as a `FormPane`.
 */
export function DialogHost<TValue>({
    value,
    onClose,
    frame = "center",
    isDismissable = false,
    children,
}: {
    /** What to show, or `undefined` while closed. */
    value: TValue | undefined;
    /** Clears what opens the dialog. */
    onClose: () => void;
    /** A centered dialog, or a detached sheet at the end of the window. */
    frame?: DialogFrame | ((value: TValue) => DialogFrame);
    /** A press outside closes the dialog. Leave it out where input would be lost. */
    isDismissable?: boolean | ((value: TValue) => boolean);
    children: (value: TValue) => ReactNode;
}) {
    // The value is gone while the dialog fades out, so the last one is kept.
    const [held, setHeld] = useState(value);
    if (value !== undefined && JSON.stringify(value) !== JSON.stringify(held)) {
        setHeld(value);
    }
    const shownFrame =
        typeof frame !== "function"
            ? frame
            : held === undefined
              ? "center"
              : frame(held);
    const context = useMemo(
        () => ({ close: onClose, frame: shownFrame }),
        [onClose, shownFrame]
    );
    const content = (
        <PaneHostContext value={context}>
            {held !== undefined && children(held)}
        </PaneHostContext>
    );

    return (
        <ModalOverlay
            isOpen={value !== undefined}
            onOpenChange={(isOpen) => {
                if (!isOpen) onClose();
            }}
            isDismissable={
                typeof isDismissable === "function"
                    ? held !== undefined && isDismissable(held)
                    : isDismissable
            }
        >
            {shownFrame === "side" ? (
                <SideSheetModal alignment="end" layout="detached">
                    {content}
                </SideSheetModal>
            ) : (
                <Modal>{content}</Modal>
            )}
        </ModalOverlay>
    );
}
