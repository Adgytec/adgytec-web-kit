import {
    Select,
    SelectItem,
    SelectList,
    SelectPopover,
    SelectTrigger,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import type { SettingsLabels } from "./labels";
import styles from "./settings.module.css";

export interface LanguageChoice {
    /** Languages to choose from, each with its translated name. */
    options: readonly { key: string; label: string }[];
    value: string | undefined;
    onChange: (key: string) => void;
}

/** The choice of the language of the app. */
export function Language({
    language: { options, value, onChange },
    labels,
}: {
    language: LanguageChoice;
    labels: Required<SettingsLabels>;
}) {
    return (
        <div className={clsx(styles["panel"])}>
            <p>{labels.languageDescription}</p>

            <Select
                aria-label={labels.language}
                selectionMode="single"
                allowsEmptyCollection={false}
                shouldCloseOnSelect={false}
                value={value}
                onChange={(key) => {
                    if (key) onChange(String(key));
                }}
            >
                <SelectTrigger />

                <SelectPopover>
                    <SelectList items={options} dependencies={[value, options]}>
                        {(option) => (
                            <SelectItem id={option.key} label={option.label} />
                        )}
                    </SelectList>
                </SelectPopover>
            </Select>
        </div>
    );
}
