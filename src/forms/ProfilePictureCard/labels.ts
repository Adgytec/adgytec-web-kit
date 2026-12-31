/** The texts of `ProfilePictureCard`, in English by default. */
export const DEFAULT_LABELS = {
    title: "Profile picture",
    edit: "Edit photo",
    upload: "Upload photo",
    choose: "Choose photo",
    change: "Change photo",
    save: "Save photo",
    remove: "Remove photo",
    cancel: "Cancel",
    uploading: "Uploading profile picture",
    uploaded: "Profile picture uploaded. Processing may take a moment.",
    removed: "Profile picture removed.",
    notAnImage: "Please select an image file.",
    confirmTitle: "Remove profile picture?",
    confirmBody: "Are you sure you want to remove this profile picture?",
    confirmRemove: "Remove",
};

export type ProfilePictureLabels = Partial<typeof DEFAULT_LABELS>;
