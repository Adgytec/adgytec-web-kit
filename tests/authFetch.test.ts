import assert from "node:assert/strict";
import { afterEach, describe, it, mock } from "node:test";
import { ApplicationError } from "@adgytec/adgytec-web-utils";
import { Amplify } from "aws-amplify";
import {
    authFetch,
    configureAPI,
    createEndpoint,
    getUserProfile,
    JSONHeader,
} from "../src/auth";

const PROFILE = {
    id: "0198b2f4-6a55-7cc0-9d0e-2f3b8f0f5a11",
    email: "ada@example.com",
    name: "Ada",
    about: null,
    dateOfBirth: null,
    createdAt: "2026-12-30T10:00:00+05:30",
    profile: null,
};

function signIn(isSignedIn: boolean) {
    const token = { toString: () => "token", payload: {} };
    Amplify.configure(
        {
            Auth: {
                Cognito: {
                    userPoolId: "ap-south-1_test",
                    userPoolClientId: "client",
                },
            },
        },
        {
            Auth: {
                tokenProvider: {
                    getTokens: async () =>
                        isSignedIn
                            ? { accessToken: token, idToken: token }
                            : null,
                },
            },
        }
    );
}

const answer = (status: number, body: unknown) =>
    mock.method(globalThis, "fetch", async () =>
        Response.json(body, { status })
    );

afterEach(() => mock.restoreAll());

describe("createEndpoint", () => {
    it("needs the address of the API", () => {
        assert.throws(() => createEndpoint("/users"), /configureAPI/);
    });

    it("joins with one slash, and stays at the API", () => {
        for (const endpoint of [
            "https://api.example.com/v1",
            "https://api.example.com/v1/",
        ]) {
            configureAPI({ endpoint });
            for (const path of ["users?limit=2", "/users?limit=2"]) {
                assert.equal(
                    createEndpoint(path),
                    "https://api.example.com/v1/users?limit=2"
                );
            }
        }
        assert.equal(
            new URL(createEndpoint("//evil.example/")).host,
            "api.example.com"
        );
    });
});

describe("authFetch", () => {
    it("sends the ID token with the headers it gets", async () => {
        signIn(true);
        const fetched = answer(200, {});
        await authFetch("/spaces", { method: "POST", headers: JSONHeader });

        const call = fetched.mock.calls[0];
        assert.ok(call);
        const [url, init] = call.arguments as unknown as [string, RequestInit];
        const headers = new Headers(init.headers);
        assert.equal(url, "https://api.example.com/v1/spaces");
        assert.equal(init.method, "POST");
        assert.equal(headers.get("Authorization"), "Bearer token");
        assert.equal(headers.get("Content-Type"), "application/json");
    });

    it("sends nothing when nobody is signed in", async () => {
        signIn(false);
        const fetched = answer(200, {});
        await assert.rejects(
            authFetch("/spaces"),
            (error) =>
                error instanceof ApplicationError &&
                error.code === "invalid-jwt"
        );
        assert.equal(fetched.mock.callCount(), 0);
    });
});

describe("getUserProfile", () => {
    it("returns the profile, or throws the error of the API", async () => {
        signIn(true);
        answer(200, PROFILE);
        assert.deepEqual(await getUserProfile(), PROFILE);

        mock.restoreAll();
        answer(404, { code: "user-not-found" });
        await assert.rejects(
            getUserProfile(),
            (error) =>
                error instanceof ApplicationError &&
                error.code === "user-not-found"
        );
    });
});
