import {
    Button,
    TextField,
    typography,
} from "@adgytec/adgytec-web-ui-components";
import { ApplicationError, formCodes } from "@adgytec/adgytec-web-utils";
import i18n from "i18next";
import { useState, useSyncExternalStore } from "react";
import { initReactI18next } from "react-i18next";
import { z } from "zod";
import { PaneHost, PanePortal } from "../app";
import { FormPane, PaneData, type PaneQuery } from "../forms";

void i18n.use(initReactI18next).init({
    lng: "en",
    resources: {
        en: {
            "common/errors/base": {
                "network-error": "A network error occurred. Please try again.",
                "unexpected-error": "Something went wrong.",
            },
            "common/errors/forms": {
                string_too_short:
                    "Must contain at least {{minimum}} characters.",
                validation_match_invalid: "Must be in a valid format.",
            },
        },
    },
    interpolation: { escapeValue: false },
});

const nameSchema = z.object({ name: z.string().trim().min(3) });

const nameErrors = {
    schema: z.object({ code: z.literal("name-taken"), name: z.string() }),
    render: ({ name }: { name: string }) => `${name} is taken.`,
};

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 500));

// Like a mutation of TanStack Query, this is no state of React, which would only
// change once the action of the form has ended.
let isSaving = false;
let onSavingChange = () => {};

function setIsSaving(value: boolean) {
    isSaving = value;
    onSavingChange();
}

function subscribe(listener: () => void) {
    onSavingChange = listener;
    return () => {
        onSavingChange = () => {};
    };
}

async function save(name: string) {
    await wait();
    if (name === "taken") throw new ApplicationError("name-taken", { name });
    if (name === "refused") {
        throw new ApplicationError(formCodes.formValidationFailed, {
            message: "refused",
            details: [
                {
                    key: "name",
                    errors: [
                        { code: "validation_match_invalid", debugMessage: "" },
                    ],
                },
            ],
        });
    }
    if (name === "broken") throw new Error("preview");
}

function NamePane({ title, name = "" }: { title: string; name?: string }) {
    const isPending = useSyncExternalStore(subscribe, () => isSaving);

    return (
        <FormPane
            title={title}
            submitLabel="Save"
            successMessage={(data) => `${data.name} is saved.`}
            schema={nameSchema}
            isPending={isPending}
            onSubmit={(data) => {
                setIsSaving(true);
                return save(data.name).finally(() => setIsSaving(false));
            }}
            actionErrors={nameErrors}
        >
            <TextField
                name="name"
                label="Name"
                defaultValue={name}
                description="Try taken, refused or broken"
            />
        </FormPane>
    );
}

const PANES = ["new", "edit", "loading", "error", "missing"] as const;

function EditPane({ state }: { state: string }) {
    const [isLoaded, setIsLoaded] = useState(false);
    const query: PaneQuery<string> = {
        data: state === "edit" || isLoaded ? "Ada" : null,
        isPending: state === "loading",
        isError: state === "error",
        error: new ApplicationError("network-error", { debugMessage: "" }),
        isFetching: false,
        refetch: () => setIsLoaded(true),
    };

    return (
        <PaneData
            title="Edit name"
            loadingLabel="Loading name..."
            query={query}
        >
            {(name) => <NamePane title="Edit name" name={name} />}
        </PaneData>
    );
}

/** The form in a pane, whose saving only waits. */
export function FormsPreview() {
    const [pane, setPane] = useState<string>();

    return (
        <PanePortal>
            <main style={{ display: "flex", gap: 8, padding: 16 }}>
                <h1 className={typography.titleLarge}>Forms</h1>
                {PANES.map((name) => (
                    <Button key={name} onPress={() => setPane(name)}>
                        {name}
                    </Button>
                ))}
                <PaneHost value={pane} onClose={() => setPane(undefined)}>
                    {(value) =>
                        value === "new" ? (
                            <NamePane title="New name" />
                        ) : (
                            <EditPane key={value} state={value} />
                        )
                    }
                </PaneHost>
            </main>
        </PanePortal>
    );
}
