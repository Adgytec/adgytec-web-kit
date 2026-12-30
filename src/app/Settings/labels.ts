/** The texts of the settings, in English where none is given. */
export interface SettingsLabels {
    heading?: string;
    theme?: string;
    themeDescription?: string;
    mode?: string;
    system?: string;
    light?: string;
    dark?: string;
    variant?: string;
    colors?: string;
    customColor?: string;
    contrast?: string;
    language?: string;
    languageDescription?: string;
}

export const DEFAULT_SETTINGS_LABELS: Required<SettingsLabels> = {
    heading: "Settings",
    theme: "Theme",
    themeDescription: "Adjust the app's overall color scheme.",
    mode: "Mode",
    system: "System",
    light: "Light",
    dark: "Dark",
    variant: "Variant",
    colors: "Colors",
    customColor: "Custom Color",
    contrast: "Contrast",
    language: "Language",
    languageDescription:
        "This only affects the app interface — not your content.",
};
