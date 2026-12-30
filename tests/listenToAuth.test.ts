import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Amplify } from "aws-amplify";
import { Hub } from "aws-amplify/utils";
import { configureAuth, isSafeRedirectPath, listenToAuth } from "../src/auth";

const OPTIONS = {
    userPoolId: "ap-south-1_test",
    userPoolClientId: "client",
    domain: "auth.example.com",
    redirectSignIn: "https://app.example.com/",
    redirectSignOut: "https://app.example.com/",
};

const returnWith = (data: string) =>
    Hub.dispatch("auth", { event: "customOAuthState", data });

describe("isSafeRedirectPath", () => {
    it("takes only paths of the same site", () => {
        for (const path of ["/", "/auth", "/auth?tab=mfa#totp"]) {
            assert.equal(isSafeRedirectPath(path), true, path);
        }
        for (const path of [
            undefined,
            null,
            "",
            "auth",
            "https://evil.example/auth",
            "//evil.example/auth",
            "/\\evil.example/auth",
        ]) {
            assert.equal(isSafeRedirectPath(path), false, String(path));
        }
    });
});

describe("configureAuth", () => {
    it("passes the settings to Amplify, with the default scopes", () => {
        configureAuth(OPTIONS);

        const cognito = Amplify.getConfig().Auth?.Cognito;
        assert.equal(cognito?.userPoolId, OPTIONS.userPoolId);
        assert.deepEqual(cognito?.loginWith?.oauth?.scopes, [
            "openid",
            "email",
        ]);
        assert.deepEqual(cognito?.loginWith?.oauth?.redirectSignIn, [
            OPTIONS.redirectSignIn,
        ]);
    });
});

describe("listenToAuth", () => {
    it("returns the user to the page, also from before it was called", () => {
        configureAuth(OPTIONS);
        const paths: string[] = [];
        returnWith("/before");

        const stop = listenToAuth({ onReturn: (path) => paths.push(path) });
        returnWith("/after");
        returnWith("https://evil.example/");
        stop();
        returnWith("/stopped");

        assert.deepEqual(paths, ["/before", "/after"]);
        // the one from after it stopped waits for the next listener
        listenToAuth({ onReturn: (path) => paths.push(path) })();
        listenToAuth({ onReturn: (path) => paths.push(path) })();
        assert.deepEqual(paths, ["/before", "/after", "/stopped"]);
    });

    it("tells of signing in and out", () => {
        const events: string[] = [];
        const stop = listenToAuth({
            onSignedIn: () => events.push("in"),
            onSignedOut: () => events.push("out"),
        });
        Hub.dispatch("auth", {
            event: "signedIn",
            data: { username: "a", userId: "a" },
        });
        Hub.dispatch("auth", { event: "signedOut" });
        stop();

        assert.deepEqual(events, ["in", "out"]);
    });
});
