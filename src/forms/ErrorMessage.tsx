import {
    ApplicationError,
    constraintsCodes,
    type ErrorDetailsNormalized,
    normalizeError,
    parseError,
    permissionCodes,
} from "@adgytec/adgytec-web-utils";
import { type ReactNode, Suspense } from "react";
import { useTranslation } from "react-i18next";
import type z from "zod";

/** How the errors of an endpoint are shown: their schema and how to render them. */
export interface ActionErrors<TSchema extends z.ZodType = z.ZodType> {
    schema: TSchema;
    render: (error: z.infer<TSchema>) => ReactNode;
}

function CommonErrorText({ error }: { error: ErrorDetailsNormalized }) {
    const { t } = useTranslation("common/errors/base");
    return <>{t(error.code, { ...error })}</>;
}

/**
 * The text of an error about a permission or a constraint, with its readable
 * label beside the key. A code without a label shows only the key.
 */
function LabelledErrorText({
    error,
    namespace,
    code,
}: {
    error: ErrorDetailsNormalized;
    /** Has the labels, by code. */
    namespace: "common/permissions" | "common/constraints";
    code: string;
}) {
    const { t } = useTranslation("common/errors/base");
    const { t: tLabels } = useTranslation(namespace);
    const label = tLabels(code, { defaultValue: "" });

    return (
        <>
            {t(error.code, {
                ...error,
                // i18next falls back to the text without a label
                ...(label && { label, context: "labelled" }),
            })}
        </>
    );
}

function SharedErrorText({ error }: { error: ErrorDetailsNormalized }) {
    if (error.code === permissionCodes.permissionDenied) {
        return (
            <LabelledErrorText
                error={error}
                namespace="common/permissions"
                code={error.permissionCode}
            />
        );
    }
    if (error.code === constraintsCodes.limitReached) {
        return (
            <LabelledErrorText
                error={error}
                namespace="common/constraints"
                code={error.constraintCode}
            />
        );
    }
    return <CommonErrorText error={error} />;
}

/** Says what went wrong. The texts of `actionErrors` go before the shared ones. */
export function ErrorMessage<TSchema extends z.ZodType = z.ZodType>({
    error,
    actionErrors,
}: {
    /** Whatever was thrown. */
    error: unknown;
    actionErrors?: ActionErrors<TSchema> | undefined;
}) {
    if (actionErrors && error instanceof ApplicationError) {
        const result = actionErrors.schema.safeParse(error.details);
        if (result.success) return <>{actionErrors.render(result.data)}</>;
    }

    // only the text waits for its translations
    return (
        <Suspense fallback={null}>
            <SharedErrorText error={normalizeError(parseError(error))} />
        </Suspense>
    );
}
