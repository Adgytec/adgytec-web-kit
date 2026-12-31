import {
    Button,
    Calendar,
    DatePicker,
    DatePickerPopover,
    TextAreaField,
    TextField,
    useSnackbarQueue,
} from "@adgytec/adgytec-web-ui-components";
import { validateAndGetFormDataValues } from "@adgytec/adgytec-web-utils";
import {
    type CalendarDate,
    getLocalTimeZone,
    parseDate,
    today,
} from "@internationalized/date";
import clsx from "clsx";
import { Save, Undo2, UserRound } from "lucide-react";
import { useState } from "react";
import type z from "zod";
import { ProfileCard } from "../../app/Profile";
import type { ActionErrors } from "../ErrorMessage";
import { Form } from "../Form";
import { handleErrors } from "../handleErrors";
import { useFormFieldError } from "../useFormFieldError";
import styles from "./profileDetailsCard.module.css";
import { type ProfileDetails, profileDetailsSchema } from "./schema";

const MIN_AGE = 13;

const DEFAULT_LABELS = {
    title: "Profile details",
    name: "Name",
    namePlaceholder: "Enter full name",
    dateOfBirth: "Date of birth",
    tooYoung: "Must be at least 13 years old.",
    about: "About",
    aboutPlaceholder: "",
    discard: "Discard",
    cancel: "Cancel",
    save: "Save changes",
    saved: "Profile updated.",
};

/** The texts of `ProfileDetailsCard`, in English by default. */
export type ProfileDetailsLabels = Partial<typeof DEFAULT_LABELS>;

export interface ProfileDetailsCardProps<TError extends z.ZodType> {
    /** What is saved now. */
    profile: {
        name: string;
        about: string | null;
        dateOfBirth: string | null;
    };
    onSubmit: (details: ProfileDetails) => Promise<unknown>;
    /** That of a mutation of TanStack Query, see `FormPane`. */
    isPending: boolean;
    actionErrors?: ActionErrors<TError> | undefined;
    /** After it is saved, for example to go back. */
    onSaved?: (() => void) | undefined;
    /** Shows a button to cancel, in place of the one that discards the changes. */
    onCancel?: (() => void) | undefined;
    /** 3 in a pane, whose title has level 2. */
    headingLevel?: number;
    labels?: ProfileDetailsLabels | undefined;
}

/**
 * The name, date of birth and bio of a user, to edit. Belongs in an
 * `EditProfileLayout`. Starts over when what is saved changes.
 */
export function ProfileDetailsCard<TError extends z.ZodType>(
    props: ProfileDetailsCardProps<TError>
) {
    const { name, about, dateOfBirth } = props.profile;

    return (
        <DetailsCard
            key={JSON.stringify([name, about, dateOfBirth])}
            {...props}
        />
    );
}

function DetailsCard<TError extends z.ZodType>({
    profile,
    onSubmit,
    isPending,
    actionErrors,
    onSaved,
    onCancel,
    headingLevel = 2,
    labels: givenLabels,
}: ProfileDetailsCardProps<TError>) {
    const labels = { ...DEFAULT_LABELS, ...givenLabels };
    const snackbarQueue = useSnackbarQueue();

    const savedAbout = profile.about ?? "";
    const savedDateOfBirth = profile.dateOfBirth
        ? parseDate(profile.dateOfBirth)
        : null;

    const [name, setName] = useState(profile.name);
    const [about, setAbout] = useState(savedAbout);
    const [dateOfBirth, setDateOfBirth] = useState<CalendarDate | null>(
        savedDateOfBirth
    );
    const [discardCount, setDiscardCount] = useState(0);
    const { formFieldError, clearFormFieldError, addFormFieldError } =
        useFormFieldError();

    // spaces around the text are not saved, so they are not a change
    const hasChanges =
        name.trim() !== profile.name ||
        about.trim() !== savedAbout ||
        (dateOfBirth?.toString() ?? null) !== profile.dateOfBirth;

    const discardChanges = () => {
        setName(profile.name);
        setAbout(savedAbout);
        setDateOfBirth(savedDateOfBirth);
        setDiscardCount(discardCount + 1);
        clearFormFieldError();
    };

    const submit = async (formData: FormData) => {
        clearFormFieldError();
        const result = validateAndGetFormDataValues(
            formData,
            profileDetailsSchema
        );
        if (!result.success) {
            addFormFieldError(result.errors);
            return;
        }

        try {
            await onSubmit(result.data);
        } catch (error) {
            handleErrors(error, {
                handleFormFieldErrors: addFormFieldError,
                snackbarQueue,
                actionErrors,
            });
            return;
        }

        snackbarQueue.add({ supportingText: labels.saved }, { timeout: 4000 });
        onSaved?.();
    };

    return (
        <ProfileCard
            icon={UserRound}
            title={labels.title}
            headingLevel={headingLevel}
        >
            <Form
                className={clsx(styles["form"])}
                fieldValidationErrors={formFieldError}
                action={submit}
            >
                {/* the fields keep their own errors, so discarding starts them anew */}
                <div
                    key={discardCount}
                    className={clsx(styles["name-and-date"])}
                >
                    <TextField
                        className={clsx(styles["name-field"])}
                        name="name"
                        variant="outlined"
                        label={labels.name}
                        placeholder={labels.namePlaceholder}
                        maxLength={128}
                        showCharacterCount
                        value={name}
                        onChange={(value) => {
                            setName(value);
                            clearFormFieldError();
                        }}
                        isRequired
                    />

                    <DatePicker
                        className={clsx(styles["date-field"])}
                        name="dateOfBirth"
                        variant="outlined"
                        label={labels.dateOfBirth}
                        errorMessage={({
                            validationDetails,
                            validationErrors,
                        }) =>
                            validationDetails.rangeOverflow
                                ? labels.tooYoung
                                : validationErrors.join(" ")
                        }
                        maxValue={today(getLocalTimeZone()).subtract({
                            years: MIN_AGE,
                        })}
                        value={dateOfBirth}
                        onChange={(value) => {
                            setDateOfBirth(value);
                            clearFormFieldError();
                        }}
                        isRequired={Boolean(profile.dateOfBirth)}
                    >
                        <DatePickerPopover>
                            <Calendar />
                        </DatePickerPopover>
                    </DatePicker>
                </div>

                <TextAreaField
                    name="about"
                    variant="outlined"
                    label={labels.about}
                    placeholder={labels.aboutPlaceholder}
                    rows={4}
                    maxRows={8}
                    maxLength={1024}
                    showCharacterCount
                    value={about}
                    onChange={(value) => {
                        setAbout(value);
                        clearFormFieldError();
                    }}
                />

                <div className={clsx(styles["form-actions"])}>
                    {onCancel ? (
                        <Button
                            color="text"
                            isDisabled={isPending}
                            onPress={onCancel}
                        >
                            {labels.cancel}
                        </Button>
                    ) : (
                        hasChanges && (
                            <Button
                                color="text"
                                icon={Undo2}
                                isDisabled={isPending}
                                onPress={discardChanges}
                            >
                                {labels.discard}
                            </Button>
                        )
                    )}
                    <Button
                        type="submit"
                        color="filled"
                        icon={Save}
                        isDisabled={!hasChanges}
                        isPending={isPending}
                    >
                        {labels.save}
                    </Button>
                </div>
            </Form>
        </ProfileCard>
    );
}
