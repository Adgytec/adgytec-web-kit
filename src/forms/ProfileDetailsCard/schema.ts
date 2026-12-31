import { z } from "zod";

/** Checks the fields of `ProfileDetailsCard`, as the API does. */
export const profileDetailsSchema = z.object({
    name: z.string().trim().min(2).max(128),
    about: z
        .string()
        .trim()
        .transform((value) => (value === "" ? null : value))
        .pipe(z.string().max(1024).nullable()),
    // the API cannot take a date away again, so an empty one is left out
    dateOfBirth: z
        .union([z.literal(""), z.iso.date()])
        .transform((value) => (value === "" ? undefined : value)),
});

export type ProfileDetails = z.infer<typeof profileDetailsSchema>;
