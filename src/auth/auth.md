# Auth

Import from `@adgytec/adgytec-web-kit/auth`. Signing in and out with Cognito. Needs `aws-amplify`, `zod` and `@adgytec/adgytec-web-utils`.

```ts
// once, before the app renders
configureAuth({
    userPoolId,
    userPoolClientId,
    domain,
    redirectSignIn,
    redirectSignOut,
    getLanguage: () => i18n.resolvedLanguage,
});
```

- `signInWithRedirect` opens the sign-in page, and the user comes back to the page they were on. `signOutWithRedirect` signs out.
- `isAuthenticated`, `getIdToken`, `getAccessToken` and `getAuthUserAttributes` read the session.
- `normalizeAuthError` turns an error of Cognito or a passkey into an `ApplicationError` with one of `authErrorCodes`, which `authErrorsSchema` checks. The app has the texts.

`listenToAuth` follows the user, and returns a function that stops it:

```tsx
useEffect(
    () =>
        listenToAuth({
            onSignedIn: refresh,
            onSignedOut: refresh,
            onReturn: (path) => router.navigate({ href: path, replace: true }),
        }),
    []
);
```

## Requests to the API

```ts
// once, before the first request
configureAPI({ endpoint: "https://api.example.com" });

const response = await authFetch("/spaces", {
    method: "POST",
    headers: JSONHeader,
    body: JSON.stringify(space),
});
```

- `authFetch` sends the ID token, and throws `invalid-jwt` when nobody is signed in. `createEndpoint` gives the full address of a path, for a request without a user.
- `endpointPath` describes an endpoint with the type of its path params.
- `getUserProfile(signal)` loads the profile of the signed-in user, a `UserProfile`. `userProfileErrorsSchema` checks the error that only it has.
