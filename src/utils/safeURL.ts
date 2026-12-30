const LINK_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

/** The address, only if it is safe to link to and the API takes it. */
export function safeURL(url: string | undefined) {
    if (!url) return undefined;
    try {
        const { protocol, host, pathname } = new URL(url);
        if (!LINK_PROTOCOLS.has(protocol)) return undefined;
        const isWeb = protocol === "http:" || protocol === "https:";
        return (isWeb ? host : pathname) ? url : undefined;
    } catch {
        return undefined;
    }
}

/** The address one typed, with its https added if it was left out. */
export const typedURL = (text: string) =>
    safeURL(text) ??
    (/^[^\s:]+\.[^\s:]+$/.test(text) ? safeURL(`https://${text}`) : undefined);
