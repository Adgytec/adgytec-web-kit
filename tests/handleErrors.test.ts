import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ApplicationError, formCodes } from "@adgytec/adgytec-web-utils";
import { createInstance } from "i18next";
import { createElement, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { z } from "zod";
import { handleErrors } from "../src/forms/handleErrors";

const i18n = createInstance();
await i18n.use(initReactI18next).init({
    lng: "en",
    resources: {
        en: {
            "common/errors/base": {
                "network-error": "No network.",
                "unexpected-error": "Something went wrong.",
            },
        },
    },
});

const actionErrors = {
    schema: z.object({ code: z.literal("name-taken"), name: z.string() }),
    render: ({ name }: { name: string }) => `${name} is taken.`,
};

/** The text of the only snackbar that the error shows. */
function snackbarOf(error: unknown): string {
    const texts: ReactNode[] = [];
    handleErrors(error, {
        actionErrors,
        snackbarQueue: {
            add: ({ supportingText }) => {
                texts.push(supportingText);
                return "key";
            },
        },
    });
    assert.equal(texts.length, 1);
    const html = renderToString(
        createElement(I18nextProvider, { i18n }, texts[0])
    );
    return html.replaceAll(/<!--.*?-->/g, "");
}

describe("handleErrors", () => {
    it("shows the errors of the endpoint, then the shared ones", () => {
        assert.equal(
            snackbarOf(new ApplicationError("name-taken", { name: "Ada" })),
            "Ada is taken."
        );
        assert.equal(
            snackbarOf(
                new ApplicationError("network-error", { debugMessage: "" })
            ),
            "No network."
        );
        assert.equal(snackbarOf(new Error("x")), "Something went wrong.");
        assert.equal(snackbarOf("x"), "Something went wrong.");
    });

    it("gives the errors of fields to the form, without a snackbar", () => {
        const fieldError = {
            code: "validation_required",
            debugMessage: "required",
        };
        const error = new ApplicationError(formCodes.formValidationFailed, {
            message: "invalid",
            details: [
                {
                    key: "user",
                    children: [{ key: "name", errors: [fieldError] }],
                },
            ],
        });
        let fields: unknown;
        handleErrors(error, {
            handleFormFieldErrors: (errors) => {
                fields = errors;
            },
            snackbarQueue: { add: () => assert.fail("a snackbar") },
        });
        assert.deepEqual(fields, { "user.name": [fieldError] });
    });
});
