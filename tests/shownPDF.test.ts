import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isShownPDF } from "../src/utils/shownPDF.ts";

describe("isShownPDF", () => {
    const limit = 20 * 1024 * 1024;

    it("takes a PDF of up to 20 MB, and no other file", () => {
        const pdf = { mimeType: "application/pdf", size: limit };
        assert.equal(isShownPDF(pdf), true);
        assert.equal(isShownPDF({ ...pdf, size: limit + 1 }), false);
        assert.equal(isShownPDF({ mimeType: "text/html", size: 1 }), false);
    });
});
