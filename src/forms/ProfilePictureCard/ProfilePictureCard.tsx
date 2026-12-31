import {
    Button,
    Menu,
    MenuItem,
    MenuPopover,
    MenuTrigger,
    useSnackbarQueue,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { Camera, ImagePlus, Trash2 } from "lucide-react";
import { useState } from "react";
import type z from "zod";
import { ConfirmSheet } from "../../app/ConfirmSheet";
import { ProfileCard } from "../../app/Profile";
import { ProfileAvatar } from "../../app/ProfileAvatar";
import type { ContentMedia } from "../../utils/media";
import type { ActionErrors } from "../ErrorMessage";
import { handleErrors } from "../handleErrors";
import { DEFAULT_LABELS, type ProfilePictureLabels } from "./labels";
import { PictureIllustration } from "./PictureIllustration";
import styles from "./profilePictureCard.module.css";
import { UploadPictureDialog } from "./UploadPictureDialog";

/** Saves a picture, and tells how much of it is uploaded. */
export type UploadPicture = (
    file: File,
    onProgress: (percent: number) => void
) => Promise<unknown>;

export interface ProfilePictureCardProps<
    TUploadError extends z.ZodType,
    TRemoveError extends z.ZodType,
> {
    name: string;
    email: string;
    /** As the API returns it. */
    picture: ContentMedia | null | undefined;
    /**
     * Saves a new picture. `onProgress` takes how much is uploaded, from 0 to 100.
     * Leave it out where a picture can only be removed.
     */
    onUpload?: UploadPicture | undefined;
    onRemove: () => Promise<unknown>;
    uploadErrors?: ActionErrors<TUploadError> | undefined;
    removeErrors?: ActionErrors<TRemoveError> | undefined;
    /** 3 in a pane, whose title has level 2. */
    headingLevel?: number;
    labels?: ProfilePictureLabels | undefined;
}

/**
 * The picture of a user, with a button to upload another one or to remove it, or
 * only to remove it without `onUpload`.
 * Belongs in an `EditProfileLayout`, whose width it follows.
 */
export function ProfilePictureCard<
    TUploadError extends z.ZodType,
    TRemoveError extends z.ZodType,
>({
    name,
    email,
    picture,
    onUpload,
    onRemove,
    uploadErrors,
    removeErrors,
    headingLevel = 2,
    labels: givenLabels,
}: ProfilePictureCardProps<TUploadError, TRemoveError>) {
    const labels = { ...DEFAULT_LABELS, ...givenLabels };
    const snackbarQueue = useSnackbarQueue();
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [isRemoveOpen, setIsRemoveOpen] = useState(false);
    const [isRemoving, setIsRemoving] = useState(false);

    const imageURL =
        picture?.image?.medium ?? picture?.image?.small ?? picture?.url;

    const remove = async () => {
        setIsRemoving(true);
        try {
            await onRemove();
            snackbarQueue.add({ supportingText: labels.removed });
        } catch (error) {
            handleErrors(error, { snackbarQueue, actionErrors: removeErrors });
        }
        setIsRemoving(false);
        // also when it failed: the snackbar would cover the buttons
        setIsRemoveOpen(false);
    };

    const openUpload = () => setIsUploadOpen(true);

    return (
        <ProfileCard
            icon={ImagePlus}
            title={labels.title}
            headingLevel={headingLevel}
            className={clsx(styles["picture-card"])}
        >
            <div className={clsx(styles["picture-body"])}>
                <div className={clsx(styles["picture"])}>
                    <div className={clsx(styles["picture-frame"])}>
                        <ProfileAvatar
                            name={name}
                            email={email}
                            imageURL={imageURL ?? null}
                            shape="square"
                            rotate={false}
                        />
                    </div>

                    {imageURL && onUpload && (
                        <MenuTrigger>
                            <Button color="tonal" icon={Camera}>
                                {labels.edit}
                            </Button>
                            <MenuPopover placement="bottom start">
                                <Menu>
                                    <MenuItem
                                        label={labels.upload}
                                        leadingIcon={ImagePlus}
                                        onAction={openUpload}
                                    />
                                    <MenuItem
                                        label={labels.remove}
                                        leadingIcon={Trash2}
                                        onAction={() => setIsRemoveOpen(true)}
                                    />
                                </Menu>
                            </MenuPopover>
                        </MenuTrigger>
                    )}
                    {!imageURL && onUpload && (
                        <Button
                            color="tonal"
                            icon={Camera}
                            onPress={openUpload}
                        >
                            {labels.upload}
                        </Button>
                    )}
                    {imageURL && !onUpload && (
                        <Button
                            color="tonal"
                            icon={Trash2}
                            onPress={() => setIsRemoveOpen(true)}
                        >
                            {labels.remove}
                        </Button>
                    )}
                </div>

                <div className={clsx(styles["picture-illustration"])}>
                    <PictureIllustration
                        arrangement="vertical"
                        className={styles["illustration-vertical"]}
                    />
                    <PictureIllustration
                        arrangement="horizontal"
                        className={styles["illustration-horizontal"]}
                    />
                </div>
            </div>

            {onUpload && (
                <UploadPictureDialog
                    name={name}
                    email={email}
                    imageURL={imageURL}
                    isOpen={isUploadOpen}
                    onClose={() => setIsUploadOpen(false)}
                    onUpload={onUpload}
                    uploadErrors={uploadErrors}
                    labels={labels}
                />
            )}

            <ConfirmSheet
                icon={Trash2}
                heading={labels.confirmTitle}
                body={labels.confirmBody}
                confirmLabel={labels.confirmRemove}
                cancelLabel={labels.cancel}
                isOpen={isRemoveOpen}
                isPending={isRemoving}
                onConfirm={() => void remove()}
                onClose={() => setIsRemoveOpen(false)}
            />
        </ProfileCard>
    );
}
