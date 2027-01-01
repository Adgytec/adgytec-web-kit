import {
    BottomSheet,
    BottomSheetModal,
    Button,
    Divider,
    Icon,
    ModalOverlay,
    SnackbarQueueContext,
    typography,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import { type ReactNode, useContext, useEffect } from "react";
import { Heading } from "react-aria-components";
import styles from "./confirmSheet.module.css";

/** Detached bottom sheet asking the user to confirm an action that is hard to undo. */
export function ConfirmSheet({
    isOpen,
    isPending,
    icon,
    isDestructive = true,
    heading,
    body,
    children,
    confirmLabel,
    cancelLabel = "Cancel",
    onConfirm,
    onClose,
}: {
    isOpen: boolean;
    isPending: boolean;
    icon: LucideIcon;
    /** Shows the icon as a warning. */
    isDestructive?: boolean;
    heading: string;
    body: string;
    /** More about the action, below the body. */
    children?: ReactNode;
    confirmLabel: string;
    /** English where none is given. */
    cancelLabel?: string | undefined;
    onConfirm: () => void;
    onClose: () => void;
}) {
    const snackbarQueue = useContext(SnackbarQueueContext);

    // a snackbar would cover the buttons of the sheet
    useEffect(() => {
        if (isOpen) snackbarQueue?.clear();
    }, [isOpen, snackbarQueue]);

    return (
        <ModalOverlay
            isDismissable={!isPending}
            isKeyboardDismissDisabled={isPending}
            isOpen={isOpen}
            onOpenChange={(open) => {
                if (!open && !isPending) onClose();
            }}
        >
            <BottomSheetModal layout="detached">
                <BottomSheet role="alertdialog">
                    <div className={clsx(styles["sheet-content"])}>
                        <div className={clsx(styles["sheet-header"])}>
                            <span
                                className={clsx(styles["sheet-icon"])}
                                data-destructive={isDestructive || undefined}
                                aria-hidden="true"
                            >
                                <Icon icon={icon} size={20} />
                            </span>
                            <Heading
                                slot="title"
                                level={2}
                                className={clsx(typography.titleLarge)}
                            >
                                {heading}
                            </Heading>
                        </div>

                        <p className={clsx(typography.bodyMedium)}>{body}</p>
                        {children}

                        <Divider />

                        <div className={clsx(styles["sheet-actions"])}>
                            <Button
                                color="text"
                                isDisabled={isPending}
                                onPress={onClose}
                            >
                                {cancelLabel}
                            </Button>
                            <Button
                                color="filled"
                                isPending={isPending}
                                onPress={onConfirm}
                            >
                                {confirmLabel}
                            </Button>
                        </div>
                    </div>
                </BottomSheet>
            </BottomSheetModal>
        </ModalOverlay>
    );
}
