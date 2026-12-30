import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { srcSetOf } from "../src/utils/media.ts";

describe("srcSetOf", () => {
    it("names every size with its width", () => {
        const sizes = {
            extraSmall: "xs",
            small: "s",
            medium: "md",
            large: "lg",
            extraLarge: "xl",
        };
        assert.equal(
            srcSetOf(sizes),
            "xs 120w, s 360w, md 720w, lg 1080w, xl 1920w"
        );
    });
});
