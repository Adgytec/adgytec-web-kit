import { useTranslation } from "react-i18next";
import type {
    AccountMenuLabels,
    LanguageChoice,
    NotFoundPageLabels,
    ScaffoldLabels,
    SettingsLabels,
    SignInPageLabels,
    SortOrderLabels,
} from "../app";
import { readLabels } from "./readLabels";

/** Words that are used all over an app. */
export function useCommonLabels() {
    const { t } = useTranslation("common/labels");
    return readLabels(t, {
        back: "back",
        cancel: "cancel",
        close: "close",
        moreActions: "moreActions",
        retry: "retry",
        save: "save",
    });
}

/** For `Scaffold`, and the `label` of `Breadcrumbs` and `UserAvatarMenu`. */
export function useScaffoldLabels(): ScaffoldLabels & {
    breadcrumbs?: string;
    accountMenu?: string;
} {
    const { t } = useTranslation("common/app");
    return readLabels(t, {
        openNavigation: "navigation.open",
        menu: "navigation.menu",
        breadcrumbs: "navigation.breadcrumbs",
        accountMenu: "account.menu",
    });
}

/** For `AccountMenu`. */
export function useAccountMenuLabels(): AccountMenuLabels {
    const { t } = useTranslation(["common/app", "common/labels"]);
    return readLabels(t, {
        accountProfile: "account.profile",
        signOut: "common/labels:signout",
    });
}

/** For `SignInPage`. */
export function useSignInPageLabels(): SignInPageLabels {
    const { t } = useTranslation("common/app");
    return readLabels(t, {
        eyebrow: "signIn.eyebrow",
        note: "signIn.note",
        signIn: "signIn.button",
    });
}

/** For `NotFoundPage`. */
export function useNotFoundPageLabels(): NotFoundPageLabels {
    const { t } = useTranslation("common/app");
    return readLabels(t, {
        title: "notFound.title",
        description: "notFound.description",
        home: "notFound.home",
        goBack: "notFound.goBack",
    });
}

/** For `SearchControls`. */
export function useSortOrderLabels(): SortOrderLabels {
    const { t } = useTranslation("common/app");
    return readLabels(t, {
        order: "sortOrder.label",
        newest: "sortOrder.newest",
        oldest: "sortOrder.oldest",
        az: "sortOrder.az",
        za: "sortOrder.za",
    });
}

/** For `SettingsTabs`. Its `heading` is also the headline of `SettingsSheet`. */
export function useSettingsLabels(): SettingsLabels {
    const { t } = useTranslation("common/settings");
    return readLabels(t, {
        heading: "heading",
        theme: "theme.heading",
        themeDescription: "theme.description",
        mode: "theme.mode.heading",
        system: "theme.mode.system",
        light: "theme.mode.light",
        dark: "theme.mode.dark",
        variant: "theme.variant",
        colors: "theme.colors",
        customColor: "theme.customColor",
        contrast: "theme.contrast",
        language: "language.heading",
        languageDescription: "language.description",
    });
}

/**
 * For the `language` of `SettingsTabs`: the languages of the app with their
 * names, and the one i18next uses, which it changes.
 */
export function useLanguageChoice(
    languages: readonly string[]
): LanguageChoice {
    const { t, i18n } = useTranslation("common/settings");
    return {
        options: languages.map((key) => ({
            key,
            label: t(`language.selection.${key}`, { defaultValue: key }),
        })),
        value: i18n.resolvedLanguage,
        onChange: (key) => void i18n.changeLanguage(key),
    };
}
