import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createInstance, type Resource } from "i18next";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { I18nextProvider, initReactI18next } from "react-i18next";
import {
    useAccountMenuLabels,
    useCommonLabels,
    useLanguageChoice,
    useRichTextLabels,
    useScaffoldLabels,
} from "../src/i18n";

/** What a hook returns with these translations, in French. */
async function call<T>(hook: () => T, fr: Resource[string]): Promise<T> {
    const i18n = createInstance();
    await i18n.use(initReactI18next).init({
        lng: "fr",
        fallbackLng: "fr",
        resources: { fr },
        ns: Object.keys(fr),
        interpolation: { escapeValue: false },
    });

    const results: T[] = [];
    const read = () => results.push(hook());
    renderToString(
        createElement(
            I18nextProvider,
            { i18n },
            createElement(Reader, { read })
        )
    );
    return results[0] as T;
}

function Reader({ read }: { read: () => void }) {
    read();
    return null;
}

describe("label hooks", () => {
    it("leave out what has no translation", async () => {
        const labels = await call(useScaffoldLabels, {
            "common/app": { navigation: { menu: "Menu" } },
        });
        assert.deepEqual(labels, { menu: "Menu" });
        assert.deepEqual(
            await call(useCommonLabels, { "common/labels": {} }),
            {}
        );
    });

    it("read from more than one namespace", async () => {
        const labels = await call(useAccountMenuLabels, {
            "common/app": { account: { profile: "Profil du compte" } },
            "common/labels": { signout: "Se déconnecter" },
        });
        assert.deepEqual(labels, {
            accountProfile: "Profil du compte",
            signOut: "Se déconnecter",
        });
    });

    it("give the player its texts and its quality", async () => {
        const { player } = await call(useRichTextLabels, {
            "common/content": {
                player: {
                    unmute: "Réactiver le son",
                    auto: "Auto",
                    autoQuality: "Auto ({{quality}})",
                },
            },
        });
        assert.equal(player?.unmute, "Réactiver le son");
        assert.equal(player?.auto, "Auto");
        assert.equal(player?.autoQuality?.("720p"), "Auto (720p)");

        const without = await call(useRichTextLabels, { "common/content": {} });
        assert.deepEqual(without, { player: {} });
    });

    it("name the languages, and fall back to their key", async () => {
        const choice = await call(() => useLanguageChoice(["en", "ar"]), {
            "common/settings": { language: { selection: { en: "Anglais" } } },
        });
        assert.deepEqual(choice.options, [
            { key: "en", label: "Anglais" },
            { key: "ar", label: "ar" },
        ]);
        assert.equal(choice.value, "fr");
    });
});
