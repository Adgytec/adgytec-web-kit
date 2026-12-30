import { z } from "zod";
import { authErrorCodes } from "./errorCodes";

/** Checks the error that {@link normalizeAuthError} makes of a Cognito error. */
export const authErrorsSchema = z.object({ code: z.enum(authErrorCodes) });

export type AuthErrors = z.infer<typeof authErrorsSchema>;
