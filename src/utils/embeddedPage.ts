import { safeURL } from "./safeURL.ts";

export interface EmbeddedPage {
    /** The page of the site that is made to be shown inside another. */
    src: string;
    /** The name of the site. */
    site: string;
}

const YOUTUBE_HOST = /^(?:(?:www|m|music)\.)?youtube(?:-nocookie)?\.com$/;
const VIMEO_HOST = /^(?:(?:www|player)\.)?vimeo\.com$/;
const GOOGLE_HOST = /^(?:www\.|maps\.)?google\.(?:com?\.)?[a-z]{2,3}$/;
const OSM_HOST = /^(?:www\.)?openstreetmap\.org$/;

const withParams = (
    page: string,
    params: Record<string, string | null | undefined>
) => {
    const url = new URL(page);
    for (const [name, value] of Object.entries(params)) {
        if (value) url.searchParams.set(name, value);
    }
    return url.href;
};

/** The seconds of a time as in `90`, `90s` or `1h2m3s`. */
function secondsOf(time: string | null) {
    const parts = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(time ?? "");
    if (!parts) return undefined;
    const [hours = 0, minutes = 0, seconds = 0] = parts
        .slice(1)
        .map((part) => Number(part ?? 0));
    const total = hours * 3600 + minutes * 60 + seconds;
    return total > 0 ? String(total) : undefined;
}

function youtubeOf({ hostname, pathname, searchParams }: URL) {
    const id =
        hostname === "youtu.be"
            ? pathname.slice(1)
            : (/^\/(?:embed|shorts|live|v)\/([^/]+)/.exec(pathname)?.[1] ??
              (pathname === "/watch" ? searchParams.get("v") : null));
    if (!id || !/^[\w-]{11}$/.test(id)) return undefined;
    // sets no cookies until the video is played
    return withParams(`https://www.youtube-nocookie.com/embed/${id}`, {
        start: secondsOf(searchParams.get("t") ?? searchParams.get("start")),
    });
}

function vimeoOf({ pathname, searchParams }: URL) {
    const [, id, key] =
        /^\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/)?(\d+)(?:\/([\da-f]+))?\/?$/.exec(
            pathname
        ) ?? [];
    if (!id) return undefined;
    return withParams(`https://player.vimeo.com/video/${id}`, {
        // of a video that only those with its link can see
        h: key ?? searchParams.get("h"),
        dnt: "1",
    });
}

function decoded(text: string) {
    try {
        return decodeURIComponent(text.replaceAll("+", " "));
    } catch {
        return undefined;
    }
}

function googleMapOf({ hostname, pathname, searchParams }: URL) {
    if (!hostname.startsWith("maps.") && !/^\/maps(?:\/|$)/.test(pathname)) {
        return undefined;
    }
    if (pathname === "/maps/embed") {
        const pb = searchParams.get("pb");
        return pb
            ? withParams("https://www.google.com/maps/embed", { pb })
            : undefined;
    }
    if (/^\/maps\/d\//.test(pathname)) {
        const mid = searchParams.get("mid");
        return mid
            ? withParams("https://www.google.com/maps/d/embed", { mid })
            : undefined;
    }
    const named = /^\/maps\/(?:place|search)\/([^/@][^/]*)/.exec(pathname)?.[1];
    const [, center, zoom] =
        /\/@(-?[\d.]+,-?[\d.]+)(?:,([\d.]+)z)?/.exec(pathname) ?? [];
    const q =
        (named && decoded(named)) ??
        searchParams.get("q") ??
        searchParams.get("query") ??
        center;
    if (!q) return undefined;
    return withParams("https://www.google.com/maps", {
        q,
        // which of the places with this name
        ll: center ?? searchParams.get("ll"),
        z: zoom ? String(Math.round(Number(zoom))) : searchParams.get("z"),
        output: "embed",
    });
}

function openStreetMapOf({ hash, pathname, searchParams }: URL) {
    const page = "https://www.openstreetmap.org/export/embed.html";
    if (pathname === "/export/embed.html") {
        const bbox = searchParams.get("bbox");
        return bbox
            ? withParams(page, {
                  bbox,
                  layer: searchParams.get("layer"),
                  marker: searchParams.get("marker"),
              })
            : undefined;
    }
    const [, zoom, lat, lon] =
        /map=([\d.]+)\/(-?[\d.]+)\/(-?[\d.]+)/.exec(hash)?.map(Number) ?? [];
    if (zoom === undefined || lat === undefined || lon === undefined) {
        return undefined;
    }
    // half of what a map about 640 by 360 shows, with tiles of 256
    const across = Math.min((360 / 2 ** zoom) * 1.25, 180);
    const down = across * 0.5625 * Math.cos((lat * Math.PI) / 180);
    const markerLat = searchParams.get("mlat");
    const markerLon = searchParams.get("mlon");
    return withParams(page, {
        bbox: [lon - across, lat - down, lon + across, lat + down]
            .map((degrees) => degrees.toFixed(5))
            .join(","),
        layer: "mapnik",
        marker: markerLat && markerLon ? `${markerLat},${markerLon}` : null,
    });
}

const SITES = [
    ["YouTube", /^youtu\.be$/, youtubeOf],
    ["YouTube", YOUTUBE_HOST, youtubeOf],
    ["Vimeo", VIMEO_HOST, vimeoOf],
    ["Google Maps", GOOGLE_HOST, googleMapOf],
    ["OpenStreetMap", OSM_HOST, openStreetMapOf],
] as const;

/**
 * How to show a video or map in the page. Undefined for any other address,
 * which is shown as a link. Only pages made up here are framed.
 */
export function embeddedPage(
    address: string | undefined
): EmbeddedPage | undefined {
    const safe = safeURL(address);
    if (!safe) return undefined;
    const url = new URL(safe);
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    for (const [site, host, pageOf] of SITES) {
        if (!host.test(url.hostname)) continue;
        const src = pageOf(url);
        if (src) return { src, site };
    }
    return undefined;
}

/** The address in the code that sites give to embed a page, or the text. */
export function addressInCode(text: string) {
    const src = /<iframe\b[^>]*?\ssrc=["']([^"']+)["']/i.exec(text)?.[1];
    return src?.replaceAll("&amp;", "&") ?? text;
}

/** Whether it is a short link to a map, which does not say what it shows. */
export const isShortMapLink = (address: string) =>
    /^https?:\/\/(?:maps\.app\.goo\.gl|goo\.gl\/maps)\//i.test(address);
