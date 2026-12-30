import {
    ModalOverlay,
    SideSheet,
    SideSheetModal,
} from "@adgytec/adgytec-web-ui-components";
import { type ReactNode, Suspense } from "react";
import { DialogTrigger } from "react-aria-components";
import { SectionLoader } from "../PageLoader";

export interface SettingsSheetProps {
    /** The button that opens the sheet. */
    trigger: ReactNode;
    headline: ReactNode;
    /** The settings, usually `SettingsTabs`. */
    children: ReactNode;
}

/**
 * The side sheet of the settings. It opens at once: a headline or content that
 * still loads its texts shows a loader inside it.
 */
export function SettingsSheet({
    trigger,
    headline,
    children,
}: SettingsSheetProps) {
    return (
        <DialogTrigger>
            {trigger}
            <ModalOverlay isDismissable>
                <SideSheetModal alignment="end" layout="detached">
                    <SideSheet
                        headline={
                            <Suspense fallback={null}>{headline}</Suspense>
                        }
                    >
                        <Suspense fallback={<SectionLoader />}>
                            {children}
                        </Suspense>
                    </SideSheet>
                </SideSheetModal>
            </ModalOverlay>
        </DialogTrigger>
    );
}
