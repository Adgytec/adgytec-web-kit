import type { FlattenedErrors } from "@adgytec/adgytec-web-utils";
import { type ComponentPropsWithRef, Suspense, startTransition } from "react";
import { Form as AriaForm } from "react-aria-components";
import { useTranslation } from "react-i18next";
import { SectionLoader } from "../app/PageLoader";

export interface FormProps
    extends Omit<ComponentPropsWithRef<typeof AriaForm>, "validationErrors"> {
    /** The errors of the fields, by field name. */
    fieldValidationErrors?: FlattenedErrors | undefined;
}

function TranslatedForm({
    fieldValidationErrors = {},
    action,
    onSubmit,
    ...props
}: FormProps) {
    const { t } = useTranslation("common/errors/forms");

    const validationErrors = Object.fromEntries(
        Object.entries(fieldValidationErrors).map(([name, errors]) => [
            name,
            errors.map((error) => t(error.code, { ...error })),
        ])
    );

    return (
        <AriaForm
            {...props}
            validationErrors={validationErrors}
            action={typeof action === "string" ? action : undefined}
            onSubmit={(event) => {
                onSubmit?.(event);
                if (typeof action !== "function" || event.defaultPrevented) {
                    return;
                }

                event.preventDefault();
                const formData = new FormData(
                    event.currentTarget,
                    (event.nativeEvent as SubmitEvent).submitter
                );
                startTransition(async () => {
                    await action(formData);
                });
            }}
        />
    );
}

/**
 * A form that shows the errors of its fields in the language of the app.
 *
 * A function `action` is run on submit instead of being given to the form,
 * because React resets a form after its action, losing the input on errors.
 */
export function Form(props: FormProps) {
    return (
        <Suspense fallback={<SectionLoader />}>
            <TranslatedForm {...props} />
        </Suspense>
    );
}
