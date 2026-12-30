import {
    CenteredSlider,
    ColorField,
    ColorSwatch,
    ColorSwatchPicker,
    ColorSwatchPickerItem,
    ConnectedButton,
    ConnectedButtonGroup,
    FieldNode,
    Select,
    SelectItem,
    SelectList,
    SelectPopover,
    SelectTrigger,
    typography,
    useTheme,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { Heading as AriaHeading, ColorPicker } from "react-aria-components";
import type { TernaryDarkMode } from "usehooks-ts";
import type { SettingsLabels } from "./labels";
import styles from "./settings.module.css";
import { colors, isVariant, schemes, themes } from "./themeOptions";

const Heading: React.FC<React.ComponentPropsWithRef<typeof AriaHeading>> = ({
    level = 3,
    className,
    ...props
}) => {
    return (
        <AriaHeading
            {...props}
            level={level}
            className={clsx(typography.titleMedium, className)}
        />
    );
};

/**
 * Theme customization panel exposing mode, Material 3 scheme variant, source color,
 * and contrast level controls via `useTheme`.
 */
export const Theme: React.FC<{ labels: Required<SettingsLabels> }> = ({
    labels,
}) => {
    const {
        sourceColor: { setValue: setColor, value: color },
        contrast: { setValue: setContrast, value: contrast },
        scheme: { setValue: setVariant, value: variant },
        ternaryDarkMode: { ternaryDarkMode, setTernaryDarkMode },
    } = useTheme();

    return (
        <div className={clsx(styles["panel"])}>
            <p>{labels.themeDescription}</p>

            <div className={clsx(styles["item"])}>
                <Heading>{labels.mode}</Heading>

                <ConnectedButtonGroup
                    aria-label={labels.mode}
                    selectionMode="single"
                    color="tonal"
                    selectedKeys={new Set([ternaryDarkMode])}
                    onSelectionChange={(keys) => {
                        if (keys.size > 0) {
                            setTernaryDarkMode([...keys][0] as TernaryDarkMode);
                        }
                    }}
                >
                    {themes.map((theme) => (
                        <ConnectedButton key={theme.value} id={theme.value}>
                            {labels[theme.value]}
                        </ConnectedButton>
                    ))}
                </ConnectedButtonGroup>
            </div>

            <div className={clsx(styles["item"])}>
                <Heading>{labels.variant}</Heading>

                <Select
                    aria-label={labels.variant}
                    shouldCloseOnSelect={false}
                    value={variant}
                    onChange={(key) => {
                        if (key === null || !isVariant(key)) return;
                        setVariant(key);
                    }}
                >
                    <SelectTrigger variant="outlined" />
                    <SelectPopover>
                        <SelectList items={schemes}>
                            {(scheme) => (
                                <SelectItem
                                    key={scheme.value}
                                    id={scheme.value}
                                    label={scheme.label}
                                />
                            )}
                        </SelectList>
                    </SelectPopover>
                </Select>
            </div>

            <div className={clsx(styles["item"])}>
                <Heading>{labels.colors}</Heading>

                <ColorPicker
                    value={color}
                    onChange={(newColor) => setColor(newColor.toString("hex"))}
                >
                    <ColorSwatchPicker
                        size="medium"
                        shape="round"
                        aria-label={labels.colors}
                        style={{ flexWrap: "wrap", justifyContent: "center" }}
                    >
                        {colors.map((c) => (
                            <ColorSwatchPickerItem
                                key={c.value}
                                color={c.value}
                                aria-label={c.label}
                            />
                        ))}
                    </ColorSwatchPicker>

                    <ColorField
                        variant="outlined"
                        aria-label={labels.customColor}
                        leading={
                            <FieldNode>
                                <ColorSwatch shape="square" />
                            </FieldNode>
                        }
                    />
                </ColorPicker>
            </div>

            <div className={clsx(styles["item"])}>
                <Heading>{labels.contrast}</Heading>

                <CenteredSlider
                    aria-label={labels.contrast}
                    value={contrast}
                    onChange={setContrast}
                    minValue={-1}
                    maxValue={1}
                    step={0.5}
                    size="extra-small"
                    showInBetweenSteps
                />
            </div>
        </div>
    );
};
