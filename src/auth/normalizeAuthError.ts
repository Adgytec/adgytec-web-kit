import { ApplicationError, miscCodes } from "@adgytec/adgytec-web-utils";
import { AuthError } from "aws-amplify/auth";
import { authErrorCodes } from "./errorCodes";
import type { AuthErrors } from "./errorSchema";

const COGNITO_ERROR_CODE_MAP: Record<string, AuthErrors["code"]> = {
    AliasExistsException: authErrorCodes.aliasExists,
    CodeDeliveryFailureException: authErrorCodes.codeDeliveryFailed,
    CodeMismatchException: authErrorCodes.codeMismatch,
    EnableSoftwareTokenMFAException: authErrorCodes.totpEnableFailed,
    ExpiredCodeException: authErrorCodes.codeExpired,
    ForbiddenException: authErrorCodes.forbidden,
    InvalidParameterException: authErrorCodes.invalidParameter,
    InvalidPasswordException: authErrorCodes.invalidPassword,
    LimitExceededException: authErrorCodes.authLimitExceeded,
    NotAuthorizedException: authErrorCodes.notAuthorized,
    PasswordResetRequiredException: authErrorCodes.passwordResetRequired,
    SoftwareTokenMFANotFoundException: authErrorCodes.totpNotConfigured,
    TooManyFailedAttemptsException: authErrorCodes.tooManyFailedAttempts,
    TooManyRequestsException: authErrorCodes.authLimitExceeded,
    UserNotConfirmedException: authErrorCodes.userNotConfirmed,
    NotAllowedError: authErrorCodes.passkeyCancelled,
    AbortError: authErrorCodes.passkeyCancelled,
    NotSupportedError: authErrorCodes.passkeyNotSupported,
};

function isAmplifyAuthError(
    error: unknown
): error is Error & { recoverySuggestion?: string } {
    return (
        error instanceof AuthError ||
        (error instanceof Error && "recoverySuggestion" in error)
    );
}

function resolveMappedCode(error: Error): AuthErrors["code"] | undefined {
    const direct = COGNITO_ERROR_CODE_MAP[error.name];
    if (direct) {
        return direct;
    }

    if ("underlyingError" in error && error.underlyingError instanceof Error) {
        return resolveMappedCode(error.underlyingError);
    }

    if (error.cause instanceof Error) {
        return resolveMappedCode(error.cause);
    }

    return undefined;
}

/**
 * Normalizes Amplify `AuthError`, WebAuthn `PasskeyError`, and `DOMException` instances
 * into structured {@link ApplicationError} payloads handled by `handleErrors` and `LoaderErrorMessage`.
 * Non-auth errors are returned unchanged so `parseError` preserves network and HTTP errors.
 */
export function normalizeAuthError(error: unknown): unknown {
    if (error instanceof ApplicationError) {
        return error;
    }

    if (error instanceof Error) {
        const mappedCode = resolveMappedCode(error);
        if (mappedCode) {
            return new ApplicationError(mappedCode);
        }

        if (isAmplifyAuthError(error)) {
            return new ApplicationError(miscCodes.unexpectedError);
        }
    }

    return error;
}
