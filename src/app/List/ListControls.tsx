import {
    SearchField,
    Select,
    SelectItem,
    SelectList,
    SelectPopover,
    SelectTrigger,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { useEffect, useState } from "react";
import styles from "./searchControls.module.css";

/** Search box that reports its trimmed value after the user pauses typing. */
export function DebouncedSearchField({
    value,
    label,
    onSearch,
}: {
    value: string;
    label: string;
    onSearch: (value: string) => void;
}) {
    const [input, setInput] = useState(value);

    useEffect(() => {
        setInput(value);
    }, [value]);

    useEffect(() => {
        if (input.trim() === value) return;
        const timer = window.setTimeout(() => onSearch(input.trim()), 300);
        return () => window.clearTimeout(timer);
    }, [input, value, onSearch]);

    return (
        <SearchField
            className={clsx(styles["search-field"])}
            aria-label={label}
            placeholder={label}
            value={input}
            onChange={setInput}
            onSubmit={(submitted) => onSearch(submitted.trim())}
            onClear={() => {
                setInput("");
                onSearch("");
            }}
        />
    );
}

/** A select with one choice, which is always made. */
export function OptionSelect<T extends string>({
    label,
    value,
    options,
    onChange,
}: {
    label: string;
    value: T;
    options: Array<{ id: T; label: string }>;
    onChange: (value: T) => void;
}) {
    return (
        <Select
            aria-label={label}
            label={label}
            selectionMode="single"
            allowsEmptyCollection={false}
            value={value}
            onChange={(key) => {
                const option = options.find(({ id }) => id === key);
                if (option) onChange(option.id);
            }}
        >
            <SelectTrigger variant="outlined" />
            <SelectPopover>
                <SelectList items={options}>
                    {(item) => <SelectItem id={item.id} label={item.label} />}
                </SelectList>
            </SelectPopover>
        </Select>
    );
}
