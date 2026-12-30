import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
    addressInCode,
    embeddedPage,
    isShortMapLink,
} from "../src/utils/embeddedPage";

const pageOf = (url: string) => {
    const src = embeddedPage(url)?.src;
    return src && decodeURIComponent(src);
};

describe("embedded pages", () => {
    it("plays YouTube videos", () => {
        const player = "https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ";
        for (const url of [
            "https://www.youtube.com/watch?v=aqz-KE-bpKQ&list=abc",
            "https://m.youtube.com/watch?v=aqz-KE-bpKQ",
            "https://youtu.be/aqz-KE-bpKQ?si=abc",
            "https://www.youtube.com/shorts/aqz-KE-bpKQ",
            "https://www.youtube.com/embed/aqz-KE-bpKQ",
        ]) {
            assert.equal(pageOf(url), player, url);
        }
        assert.equal(
            pageOf("https://youtu.be/aqz-KE-bpKQ?t=1m30s"),
            `${player}?start=90`
        );
    });

    it("plays Vimeo videos", () => {
        const player = "https://player.vimeo.com/video/76979871";
        assert.equal(pageOf("https://vimeo.com/76979871"), `${player}?dnt=1`);
        assert.equal(
            pageOf("https://vimeo.com/channels/staffpicks/76979871"),
            `${player}?dnt=1`
        );
        assert.equal(
            pageOf("https://vimeo.com/76979871/ab12cd"),
            `${player}?h=ab12cd&dnt=1`
        );
    });

    it("shows Google maps", () => {
        const map = "https://www.google.com/maps";
        assert.equal(
            pageOf(
                "https://www.google.com/maps/place/Eiffel+Tower/@48.8583701,2.2944813,17z/data=!3m1!4b1"
            ),
            `${map}?q=Eiffel+Tower&ll=48.8583701,2.2944813&z=17&output=embed`
        );
        assert.equal(
            pageOf("https://www.google.co.in/maps/@28.6,77.2,12z"),
            `${map}?q=28.6,77.2&ll=28.6,77.2&z=12&output=embed`
        );
        assert.equal(
            pageOf("https://maps.google.com/?q=Paris"),
            `${map}?q=Paris&output=embed`
        );
        assert.equal(
            pageOf("https://www.google.com/maps/embed?pb=!1m18!1m12"),
            `${map}/embed?pb=!1m18!1m12`
        );
    });

    it("shows OpenStreetMap maps", () => {
        const page = new URL(
            pageOf(
                "https://www.openstreetmap.org/?mlat=48.85&mlon=2.29#map=15/48.85/2.29"
            ) ?? ""
        );
        assert.equal(page.pathname, "/export/embed.html");
        assert.equal(page.searchParams.get("marker"), "48.85,2.29");
        const [west = 0, south = 0, east = 0, north = 0] =
            page.searchParams.get("bbox")?.split(",").map(Number) ?? [];
        assert.ok(west < 2.29 && 2.29 < east);
        assert.ok(south < 48.85 && 48.85 < north);
    });

    it("leaves every other address a link", () => {
        for (const url of [
            "https://example.com/watch?v=aqz-KE-bpKQ",
            "https://youtube.com.example.com/watch?v=aqz-KE-bpKQ",
            "https://www.youtube.com/@channel",
            "https://www.youtube.com/watch?v=../../evil",
            "https://vimeo.com/about",
            "https://www.google.com/search?q=maps",
            "https://www.google.com/maps",
            "https://maps.app.goo.gl/abc",
            "https://www.openstreetmap.org/about",
            "mailto:a@youtube.com",
            "javascript:alert(1)",
            "",
        ]) {
            assert.equal(embeddedPage(url), undefined, url);
        }
    });

    it("reads the address in the code of a site", () => {
        assert.equal(
            addressInCode(
                '<iframe width="600" src="https://www.google.com/maps/embed?pb=1&amp;a=2" style="border:0;"></iframe>'
            ),
            "https://www.google.com/maps/embed?pb=1&a=2"
        );
        assert.equal(addressInCode("example.com"), "example.com");
    });

    it("knows short map links", () => {
        assert.ok(isShortMapLink("https://maps.app.goo.gl/abc"));
        assert.ok(isShortMapLink("https://goo.gl/maps/abc"));
        assert.ok(!isShortMapLink("https://www.google.com/maps/@1,2,3z"));
    });
});
