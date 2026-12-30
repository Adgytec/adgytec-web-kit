/**
 * Codes of the errors of Cognito and passkeys. They are the keys of the
 * `accounts/auth-action-errors` translations.
 */
export const authErrorCodes = {
    authLimitExceeded: "auth-limit-exceeded",
    codeMismatch: "code-mismatch",
    codeExpired: "code-expired",
    userAlreadyConfirmed: "user-already-confirmed",
    invalidPassword: "invalid-password",
    notAuthorized: "not-authorized",
    passwordResetRequired: "password-reset-required",
    userNotConfirmed: "user-not-confirmed",
    codeDeliveryFailed: "code-delivery-failed",
    totpEnableFailed: "totp-enable-failed",
    totpNotConfigured: "totp-not-configured",
    aliasExists: "alias-exists",
    invalidParameter: "invalid-parameter",
    forbidden: "forbidden",
    tooManyFailedAttempts: "too-many-failed-attempts",
    passkeyCancelled: "passkey-cancelled",
    passkeyNotSupported: "passkey-not-supported",
} as const;
