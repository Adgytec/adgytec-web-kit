import { ApplicationError, authCodes } from "@adgytec/adgytec-web-utils";
import { getIdToken } from "./session";

let apiEndpoint: string | undefined;

/** Sets the address of the Adgytec API. Call it once, before the first request. */
export function configureAPI(options: { endpoint: string }): void {
    apiEndpoint = options.endpoint.replace(/\/+$/, "");
}

/** The full address of a path of the API. */
export function createEndpoint(path: string): string {
    if (!apiEndpoint) {
        throw new Error("Call configureAPI before a request to the API.");
    }
    return `${apiEndpoint}/${path.replace(/^\/+/, "")}`;
}

/** Header of a request with a JSON body. */
export const JSONHeader = { "Content-Type": "application/json" } as const;

/** An endpoint of the API, whose path may need params. */
export interface Endpoint<TPathParams = void> {
    path: TPathParams extends void ? string : (params: TPathParams) => string;
    method: string;
}

/** Describes an endpoint, with the type of its path params. */
export function endpointPath<TPathParams = void>(
    endpoint: Endpoint<TPathParams>
): Endpoint<TPathParams> {
    return endpoint;
}

/**
 * Sends a request to the API as the signed-in user.
 *
 * @throws {ApplicationError} `invalid-jwt` when nobody is signed in.
 */
export async function authFetch(
    path: string,
    init?: RequestInit
): Promise<Response> {
    const idToken = await getIdToken();
    if (!idToken) throw new ApplicationError(authCodes.invalidJWT);

    const headers = new Headers(init?.headers);
    headers.set("Authorization", `Bearer ${idToken}`);

    return fetch(createEndpoint(path), { ...init, headers });
}
