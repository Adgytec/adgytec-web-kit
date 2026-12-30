import {
    type FetchAuthSessionOptions,
    type FetchUserAttributesOutput,
    fetchAuthSession,
    fetchUserAttributes,
} from "aws-amplify/auth";

/** The ID token of the user, or `undefined` when nobody is signed in. */
export async function getIdToken(
    options?: FetchAuthSessionOptions
): Promise<string | undefined> {
    const session = await fetchAuthSession(options);
    return session.tokens?.idToken?.toString();
}

/** The access token of the user, or `undefined` when nobody is signed in. */
export async function getAccessToken(
    options?: FetchAuthSessionOptions
): Promise<string | undefined> {
    const session = await fetchAuthSession(options);
    return session.tokens?.accessToken?.toString();
}

/** Whether somebody is signed in. A session that cannot be read counts as none. */
export async function isAuthenticated(): Promise<boolean> {
    try {
        return Boolean(await getAccessToken());
    } catch {
        return false;
    }
}

/** The attributes of the user in Cognito, such as `email`. */
export function getAuthUserAttributes(): Promise<FetchUserAttributesOutput> {
    return fetchUserAttributes();
}
