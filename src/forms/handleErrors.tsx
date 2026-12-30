import type { useSnackbarQueue } from "@adgytec/adgytec-web-ui-components";
import {
    type FlattenedErrors,
    flattenFieldNodes,
    formCodes,
    parseError,
} from "@adgytec/adgytec-web-utils";
import type z from "zod";
import { type ActionErrors, ErrorMessage } from "./ErrorMessage";

export interface HandleErrorsOptions<TSchema extends z.ZodType = z.ZodType> {
    /** Gets the errors that belong to fields, which then show in no snackbar. */
    handleFormFieldErrors?: ((errors: FlattenedErrors) => void) | undefined;
    snackbarQueue?:
        | Pick<ReturnType<typeof useSnackbarQueue>, "add">
        | undefined;
    actionErrors?: ActionErrors<TSchema> | undefined;
}

/** Shows an error under the fields it is about, or else in a snackbar. */
export function handleErrors<TSchema extends z.ZodType = z.ZodType>(
    error: unknown,
    {
        handleFormFieldErrors,
        snackbarQueue,
        actionErrors,
    }: HandleErrorsOptions<TSchema> = {}
): void {
    const details = parseError(error);

    if (
        details.code === formCodes.formValidationFailed &&
        handleFormFieldErrors
    ) {
        handleFormFieldErrors(flattenFieldNodes(details.details));
        return;
    }

    snackbarQueue?.add({
        supportingText: (
            <ErrorMessage error={error} actionErrors={actionErrors} />
        ),
    });
}
