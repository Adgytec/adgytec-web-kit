import { Button, useSnackbarQueue } from "@adgytec/adgytec-web-ui-components";
import { validateAndGetFormDataValues } from "@adgytec/adgytec-web-utils";
import clsx from "clsx";
import { type ReactNode, useId } from "react";
import type z from "zod";
import { SidePane, useClosePane } from "../app/Pane";
import type { ActionErrors } from "./ErrorMessage";
import { Form } from "./Form";
import styles from "./formPane.module.css";
import { handleErrors } from "./handleErrors";
import { useFormFieldError } from "./useFormFieldError";

export interface FormPaneProps<
    TSchema extends z.ZodType,
    TError extends z.ZodType,
> {
    title: string;
    /** Label of the close button. English where none is given. */
    closeLabel?: string | undefined;
    submitLabel: ReactNode;
    /** Shows in a snackbar once the form is submitted. */
    successMessage: string | ((data: z.infer<TSchema>) => string);
    /** Checks the fields before they are submitted. */
    schema: TSchema;
    isPending: boolean;
    onSubmit: (data: z.infer<TSchema>) => Promise<unknown>;
    actionErrors?: ActionErrors<TError> | undefined;
    /** Shown at the other end of the bar with the submit button, such as a button to delete. */
    secondaryAction?: ReactNode;
    children: ReactNode;
}

/** Side pane holding one validated form. Closes once it submits. */
export function FormPane<TSchema extends z.ZodType, TError extends z.ZodType>({
    title,
    closeLabel,
    submitLabel,
    successMessage,
    schema,
    isPending,
    onSubmit,
    actionErrors,
    secondaryAction,
    children,
}: FormPaneProps<TSchema, TError>) {
    const snackbarQueue = useSnackbarQueue();
    const close = useClosePane();
    const formId = useId();
    const { formFieldError, addFormFieldError, clearFormFieldError } =
        useFormFieldError();

    const submit = async (formData: FormData) => {
        clearFormFieldError();
        const result = validateAndGetFormDataValues(formData, schema);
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

        snackbarQueue.add(
            {
                supportingText:
                    typeof successMessage === "string"
                        ? successMessage
                        : successMessage(result.data),
            },
            { timeout: 4000 }
        );
        close();
    };

    return (
        <SidePane
            title={title}
            closeLabel={closeLabel}
            actions={
                <>
                    <Button
                        type="submit"
                        form={formId}
                        color="filled"
                        isPending={isPending}
                    >
                        {submitLabel}
                    </Button>
                    {secondaryAction && (
                        <div className={clsx(styles["secondary-action"])}>
                            {secondaryAction}
                        </div>
                    )}
                </>
            }
        >
            <Form
                id={formId}
                className={clsx(styles["form"])}
                action={submit}
                fieldValidationErrors={formFieldError}
            >
                {children}
            </Form>
        </SidePane>
    );
}
