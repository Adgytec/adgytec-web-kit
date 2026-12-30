import "aws-amplify/auth/enable-oauth-listener";
import { Amplify, createConfigurationBuilder } from "aws-amplify";
import {
    signInWithRedirect as amplifySignInWithRedirect,
    type SignInWithRedirectInput,
    type SignOutInput,
    signOut,
} from "aws-amplify/auth";
import { getCurrentReturnPath, keepReturnPath } from "./returnPath";

export interface AuthOptions {
    userPoolId: string;
    userPoolClientId: string;
    /** Domain of the Cognito sign-in page, without `https://`. */
    domain: string;
    redirectSignIn: string;
    redirectSignOut: string;
    /** Defaults to `openid` and `email`. */
    scopes?: string[];
    /** Language of the sign-in page. Defaults to the `lang` of the document. */
    getLanguage?: () => string | undefined;
}

let getLanguage: AuthOptions["getLanguage"];

/** Sets up Cognito. Call it once, before the app renders. */
export function configureAuth(options: AuthOptions): void {
    getLanguage = options.getLanguage;

    // before Amplify, which reads the address the sign-in page returns to
    keepReturnPath();

    Amplify.configure(
        createConfigurationBuilder()
            .auth({
                Cognito: {
                    userPoolId: options.userPoolId,
                    userPoolClientId: options.userPoolClientId,
                    loginWith: {
                        oauth: {
                            domain: options.domain,
                            scopes: options.scopes ?? ["openid", "email"],
                            redirectSignIn: [options.redirectSignIn],
                            redirectSignOut: [options.redirectSignOut],
                            responseType: "code",
                        },
                    },
                },
            })
            .build()
    );
}

function documentLanguage(): string | undefined {
    return typeof document === "undefined"
        ? undefined
        : document.documentElement.lang || undefined;
}

/** Opens the Cognito sign-in page, which returns the user to the same page. */
export async function signInWithRedirect(
    input?: SignInWithRedirectInput
): Promise<void> {
    await amplifySignInWithRedirect({
        ...input,
        customState: input?.customState ?? getCurrentReturnPath(),
        options: {
            ...input?.options,
            lang: input?.options?.lang ?? getLanguage?.() ?? documentLanguage(),
        },
    });
}

/** Signs the user out, by way of the Cognito sign-out page. */
export async function signOutWithRedirect(input?: SignOutInput): Promise<void> {
    await signOut(input);
}
