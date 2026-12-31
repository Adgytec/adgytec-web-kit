import {
    ActionDialog,
    Button,
    LinearProgressIndicator,
    Modal,
    ModalOverlay,
    useSnackbarQueue,
} from "@adgytec/adgytec-web-ui-components";
import { ApplicationError, mediaCodes } from "@adgytec/adgytec-web-utils";
import clsx from "clsx";
import { ImagePlus, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { FileTrigger } from "react-aria-components";
import type z from "zod";
import { ProfileAvatar } from "../../app/ProfileAvatar";
import type { ActionErrors } from "../ErrorMessage";
import { handleErrors } from "../handleErrors";
import type { DEFAULT_LABELS } from "./labels";
import type { UploadPicture } from "./ProfilePictureCard";
import styles from "./profilePictureCard.module.css";

const MAX_PICTURE_BYTES = 10 * 1024 * 1024;

/** Chooses a photo, shows it, and saves it as the picture of the user. */
export function UploadPictureDialog<TError extends z.ZodType>({
    name,
    email,
    imageURL,
    isOpen,
    onClose,
    onUpload,
    uploadErrors,
    labels,
}: {
    name: string;
    email: string;
    imageURL: string | null | undefined;
    isOpen: boolean;
    onClose: () => void;
    onUpload: UploadPicture;
    uploadErrors: ActionErrors<TError> | undefined;
    labels: typeof DEFAULT_LABELS;
}) {
    const snackbarQueue = useSnackbarQueue();
    const [file, setFile] = useState<File | null>(null);
    const [previewURL, setPreviewURL] = useState<string | null>(null);
    /** `null` while nothing is uploaded. */
    const [progress, setProgress] = useState<number | null>(null);
    const isPending = progress !== null;

    const close = () => {
        setFile(null);
        onClose();
    };

    useEffect(() => {
        if (!file) {
            setPreviewURL(null);
            return;
        }

        const objectURL = URL.createObjectURL(file);
        setPreviewURL(objectURL);
        return () => URL.revokeObjectURL(objectURL);
    }, [file]);

    const save = async (chosen: File) => {
        setProgress(0);
        try {
            await onUpload(chosen, setProgress);
            snackbarQueue.add({ supportingText: labels.uploaded });
            close();
        } catch (error) {
            handleErrors(error, { snackbarQueue, actionErrors: uploadErrors });
        }
        setProgress(null);
    };

    const choose = (files: FileList | null) => {
        const chosen = files?.[0];
        if (!chosen) return;

        if (!chosen.type.startsWith("image/")) {
            snackbarQueue.add({ supportingText: labels.notAnImage });
            return;
        }
        if (chosen.size > MAX_PICTURE_BYTES) {
            handleErrors(
                new ApplicationError(mediaCodes.mediaTooLarge, {
                    size: chosen.size,
                    maxSupportedSize: MAX_PICTURE_BYTES,
                }),
                { snackbarQueue }
            );
            return;
        }
        setFile(chosen);
    };

    return (
        <ModalOverlay
            isDismissable={!isPending}
            isKeyboardDismissDisabled={isPending}
            isOpen={isOpen}
            onOpenChange={(open) => {
                if (!open && !isPending) close();
            }}
        >
            <Modal>
                <ActionDialog
                    icon={ImagePlus}
                    heading={labels.upload}
                    actions={[
                        <Button
                            key="cancel"
                            color="text"
                            isDisabled={isPending}
                            onPress={close}
                        >
                            {labels.cancel}
                        </Button>,
                        <Button
                            key="save"
                            color="filled"
                            icon={Save}
                            isDisabled={!file}
                            isPending={isPending}
                            onPress={() => {
                                if (file) void save(file);
                            }}
                        >
                            {labels.save}
                        </Button>,
                    ]}
                >
                    <div className={clsx(styles["dialog-picture"])}>
                        <div className={clsx(styles["picture-frame"])}>
                            <ProfileAvatar
                                name={name}
                                email={email}
                                imageURL={imageURL ?? null}
                                previewURL={previewURL}
                                shape="square"
                                rotate={false}
                            />
                        </div>

                        <div className={clsx(styles["dialog-control"])}>
                            {isPending ? (
                                <LinearProgressIndicator
                                    aria-label={labels.uploading}
                                    value={progress}
                                    isIndeterminate={progress === 0}
                                />
                            ) : (
                                <FileTrigger
                                    acceptedFileTypes={["image/*"]}
                                    onSelect={choose}
                                >
                                    <Button color="tonal" icon={ImagePlus}>
                                        {file ? labels.change : labels.choose}
                                    </Button>
                                </FileTrigger>
                            )}
                        </div>
                    </div>
                </ActionDialog>
            </Modal>
        </ModalOverlay>
    );
}
