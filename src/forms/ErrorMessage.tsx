import {
    ApplicationError,
    type ErrorDetailsNormalized,
    normalizeError,
    parseError,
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
            <CommonErrorText error={normalizeError(parseError(error))} />
        </Suspense>
    );
}
