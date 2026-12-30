import {
    Tab,
    TabList,
    TabPanel,
    TabPanels,
    Tabs,
} from "@adgytec/adgytec-web-ui-components";
import { Languages, SwatchBook } from "lucide-react";
import { Language, type LanguageChoice } from "./Language";
import { DEFAULT_SETTINGS_LABELS, type SettingsLabels } from "./labels";
import { Theme } from "./Theme";

const THEME_TAB = "theme";
const LANGUAGE_TAB = "language";

/** The theme and language settings, as the content of a {@link SettingsSheet}. */
export function SettingsTabs({
    language,
    labels,
}: {
    language: LanguageChoice;
    labels?: SettingsLabels | undefined;
}) {
    const texts = { ...DEFAULT_SETTINGS_LABELS, ...labels };

    return (
        <Tabs>
            <TabList
                aria-label={texts.heading}
                style={{ scrollbarWidth: "none" }}
            >
                <Tab id={THEME_TAB} label={texts.theme} icon={SwatchBook} />
                <Tab
                    id={LANGUAGE_TAB}
                    label={texts.language}
                    icon={Languages}
                />
            </TabList>

            <TabPanels>
                <TabPanel id={THEME_TAB}>
                    <Theme labels={texts} />
                </TabPanel>
                <TabPanel id={LANGUAGE_TAB}>
                    <Language language={language} labels={texts} />
                </TabPanel>
            </TabPanels>
        </Tabs>
    );
}
