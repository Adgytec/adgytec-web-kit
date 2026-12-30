import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ApplicationError, miscCodes } from "@adgytec/adgytec-web-utils";
import { AuthError } from "aws-amplify/auth";
import { authErrorCodes } from "../src/auth/errorCodes";
import { authErrorsSchema } from "../src/auth/errorSchema";
import { normalizeAuthError } from "../src/auth/normalizeAuthError";

describe("normalizeAuthError", () => {
    it("maps known Amplify AuthError names into schema-valid ApplicationError payloads", () => {
        const cases = [
            ["CodeMismatchException", authErrorCodes.codeMismatch],
            ["ExpiredCodeException", authErrorCodes.codeExpired],
            ["LimitExceededException", authErrorCodes.authLimitExceeded],
            ["TooManyRequestsException", authErrorCodes.authLimitExceeded],
            ["InvalidPasswordException", authErrorCodes.invalidPassword],
            ["NotAuthorizedException", authErrorCodes.notAuthorized],
            [
                "EnableSoftwareTokenMFAException",
                authErrorCodes.totpEnableFailed,
            ],
            [
                "SoftwareTokenMFANotFoundException",
                authErrorCodes.totpNotConfigured,
            ],
        ] as const;

        for (const [name, expectedCode] of cases) {
            const authError = new AuthError({
                name,
                message: `Cognito ${name}`,
            });
            const normalized = normalizeAuthError(authError);

            assert.ok(normalized instanceof ApplicationError);
            assert.equal(normalized.code, expectedCode);

            const parsed = authErrorsSchema.safeParse(normalized.details);
            assert.equal(parsed.success, true);
        }
    });

    it("maps WebAuthn DOMException names into passkey ApplicationError codes", () => {
        const cancelled = normalizeAuthError(
            new DOMException("User cancelled", "NotAllowedError")
        );
        assert.ok(cancelled instanceof ApplicationError);
        assert.equal(cancelled.code, authErrorCodes.passkeyCancelled);

        const unsupported = normalizeAuthError(
            new DOMException("Not supported", "NotSupportedError")
        );
        assert.ok(unsupported instanceof ApplicationError);
        assert.equal(unsupported.code, authErrorCodes.passkeyNotSupported);
    });

    it("normalizes unmapped Amplify AuthError instances to unexpected-error instead of raw strings", () => {
        const unmapped = normalizeAuthError(
            new AuthError({
                name: "UnknownAuthFailure",
                message: "Raw English message",
            })
        );

        assert.ok(unmapped instanceof ApplicationError);
        assert.equal(unmapped.code, miscCodes.unexpectedError);
    });

    it("preserves non-auth errors and existing ApplicationError instances", () => {
        const existing = new ApplicationError(authErrorCodes.codeMismatch);
        assert.equal(normalizeAuthError(existing), existing);

        const typeError = new TypeError("Failed to fetch");
        assert.equal(normalizeAuthError(typeError), typeError);
    });
});
