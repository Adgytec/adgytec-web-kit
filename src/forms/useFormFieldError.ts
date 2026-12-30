import type { FlattenedErrors } from "@adgytec/adgytec-web-utils";
import { useState } from "react";

/** Keeps the errors of the fields of a form, for `Form` to show. */
export function useFormFieldError() {
    const [formFieldError, setFormFieldError] = useState<FlattenedErrors>();

    return {
        formFieldError,
        addFormFieldError: (errors: FlattenedErrors) =>
            setFormFieldError(errors),
        clearFormFieldError: () => setFormFieldError(undefined),
    };
}
