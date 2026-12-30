import { ResponsiveImage } from "../components/ResponsiveImage";
import { RichText } from "../components/RichText";
import { SAMPLE_DOCUMENT, SAMPLE_MEDIA } from "./sample";

export function Preview() {
    return (
        <main style={{ maxInlineSize: 760, margin: "32px auto", padding: 16 }}>
            <div style={{ display: "flex", gap: 16, marginBlockEnd: 32 }}>
                <ResponsiveImage
                    media={SAMPLE_MEDIA["blue"]}
                    alt="40 pixels wide"
                    sizes="40px"
                    width={40}
                />
                <ResponsiveImage
                    media={SAMPLE_MEDIA["blue"]}
                    alt="300 pixels wide"
                    sizes="300px"
                    width={300}
                />
                <ResponsiveImage
                    media={null}
                    alt=""
                    sizes="40px"
                    fallback="No image"
                />
            </div>
            <RichText document={SAMPLE_DOCUMENT} media={SAMPLE_MEDIA} />
        </main>
    );
}
