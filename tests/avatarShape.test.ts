import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
    AVATAR_SHAPES,
    getAvatarShape,
} from "../src/app/ProfileAvatar/avatarShape";

describe("getAvatarShape", () => {
    it("returns a deterministic shape from AVATAR_SHAPES for a seed", () => {
        const shapeA = getAvatarShape("5712fe28-8dde-55f9-bcef-01e895cee64a");
        const shapeB = getAvatarShape("5712fe28-8dde-55f9-bcef-01e895cee64a");

        assert.equal(shapeA, shapeB);
        assert.equal(AVATAR_SHAPES.includes(shapeA), true);
    });

    it("produces distinct shapes across different user IDs", () => {
        const shapes = new Set([
            getAvatarShape("5712fe28-8dde-55f9-bcef-01e895cee64a"),
            getAvatarShape("0d62a764-1721-5047-9d3e-923797a0e87e"),
            getAvatarShape("d0931ef5-4f28-5a64-8f4d-5ce0fe76ae81"),
            getAvatarShape("11111111-1111-4111-8111-111111111111"),
        ]);

        assert.equal(shapes.size > 1, true);
    });

    it("falls back to the first shape when seed is empty", () => {
        assert.equal(getAvatarShape(), AVATAR_SHAPES[0]);
        assert.equal(getAvatarShape("   "), AVATAR_SHAPES[0]);
    });
});
