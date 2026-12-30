import {
    decodeAPIResponse,
    MediaResponseSchema,
} from "@adgytec/adgytec-web-utils";
import { z } from "zod";
import { authFetch } from "./api";

/** The profile of a user, as the API returns it. */
export const UserProfileSchema = z.object({
    id: z.uuid(),
    email: z.email(),
    name: z.string(),
    about: z.string().nullable(),
    dateOfBirth: z.iso.date().nullable(),
    createdAt: z.iso.datetime({ offset: true }),
    profile: MediaResponseSchema.nullable(),
    platformUser: z.boolean().nullish(),
});

export type UserProfile = z.infer<typeof UserProfileSchema>;

/** Checks the error of {@link getUserProfile} that only it has. */
export const userProfileErrorsSchema = z.object({
    code: z.literal("user-not-found"),
});

/** Loads the profile of the signed-in user. */
export async function getUserProfile(
    signal?: AbortSignal
): Promise<UserProfile> {
    const response = await authFetch("/users/profile", {
        signal: signal ?? null,
    });
    return decodeAPIResponse(response, UserProfileSchema);
}
