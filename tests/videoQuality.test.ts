import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { qualityChoices, qualityLabel } from "../src/utils/videoQuality.ts";

const rendition = (width: number, height: number, bitrate = 1) => ({
    width,
    height,
    bitrate,
});

describe("qualityLabel", () => {
    it("names a rendition after its short side", () => {
        assert.equal(qualityLabel(rendition(1280, 720)), "720p");
        assert.equal(qualityLabel(rendition(1080, 1920)), "1080p");
    });

    it("has no name for a rendition without a picture", () => {
        assert.equal(qualityLabel(rendition(0, 0)), null);
    });
});

describe("qualityChoices", () => {
    it("lists the highest first and keeps the index in the stream", () => {
        assert.deepEqual(
            qualityChoices([
                rendition(640, 360),
                rendition(1920, 1080),
                rendition(1280, 720),
            ]),
            [
                { level: 1, label: "1080p" },
                { level: 2, label: "720p" },
                { level: 0, label: "360p" },
            ]
        );
    });

    it("offers the highest bitrate of renditions with the same name", () => {
        assert.deepEqual(
            qualityChoices([
                rendition(1280, 720, 2),
                rendition(1280, 720, 5),
                rendition(0, 0, 9),
            ]),
            [{ level: 1, label: "720p" }]
        );
    });

    it("has no choices without renditions", () => {
        assert.deepEqual(qualityChoices([]), []);
    });
});
