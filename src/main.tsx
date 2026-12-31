import { type ReactNode, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@adgytec/adgytec-web-ui-components/styles/core.css";
import {
    COLOR_ADGYTEC_YELLOW,
    LocaleProvider,
    SnackbarRegion,
    ThemeProvider,
    typography,
} from "@adgytec/adgytec-web-ui-components";
import { AppPreview } from "./preview/AppPreview";
import { FormsPreview } from "./preview/FormsPreview";
import { ListsPreview } from "./preview/ListsPreview";
import { Preview } from "./preview/Preview";
import { ProfilePreview } from "./preview/ProfilePreview";

const root = document.getElementById("root");
if (!root) throw new Error("missing root element");

document.body.classList.add(typography.bodyLarge);

const params = new URLSearchParams(location.search);

function page(): ReactNode {
    if (params.has("app")) return <AppPreview />;
    if (params.has("lists")) return <ListsPreview />;
    if (params.has("forms")) return <FormsPreview />;
    if (params.has("profile")) return <ProfilePreview />;
    return <Preview />;
}

createRoot(root).render(
    <StrictMode>
        <SnackbarRegion>
            <ThemeProvider
                themeOptions={{ defaultSourceColor: COLOR_ADGYTEC_YELLOW }}
            >
                <LocaleProvider locale={params.has("rtl") ? "ar" : "en"}>
                    {page()}
                </LocaleProvider>
            </ThemeProvider>
        </SnackbarRegion>
    </StrictMode>
);
