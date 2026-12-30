import {
    Button,
    IconButton,
    LinkButton,
    Navigation,
    NavigationLink,
    NavigationSection,
} from "@adgytec/adgytec-web-ui-components";
import { FileText, House, SettingsIcon, ShieldCheck } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { Link } from "react-aria-components";
import {
    AccountMenu,
    Breadcrumbs,
    NotFoundPage,
    PaneHost,
    Scaffold,
    SettingsSheet,
    SettingsTabs,
    SidePane,
    SignInPage,
    UserAvatarMenu,
} from "../app";

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 1000));
const fail = () =>
    wait().then(() => {
        throw new Error("preview");
    });

const LANGUAGES = [
    { key: "en", label: "English" },
    { key: "fr", label: "French" },
];

function Settings() {
    const [language, setLanguage] = useState("en");

    return (
        <SettingsSheet
            trigger={
                <IconButton
                    icon={SettingsIcon}
                    color="tonal"
                    aria-label="Settings"
                />
            }
            headline="Settings"
        >
            <SettingsTabs
                language={{
                    options: LANGUAGES,
                    value: language,
                    onChange: setLanguage,
                }}
            />
        </SettingsSheet>
    );
}

function onHashChange(listener: () => void) {
    window.addEventListener("hashchange", listener);
    return () => window.removeEventListener("hashchange", listener);
}

/** The parts shared by the apps, whose sign-in and sign-out only wait. */
export function AppPreview() {
    const [isSignedIn, setIsSignedIn] = useState(false);
    const [error, setError] = useState("");
    const [pane, setPane] = useState<string>();
    const path = useSyncExternalStore(
        onHashChange,
        () => location.hash || "#home"
    );
    const showError = (reason: unknown) => setError(String(reason));

    if (!isSignedIn) {
        return (
            <SignInPage
                appName="Adgytec Preview"
                heading="Sign in to Adgytec Preview"
                description="Sign in with your Adgytec account."
                highlights={[
                    { icon: ShieldCheck, label: "One account for every app" },
                    { icon: FileText, label: "Manage spaces and blogs" },
                ]}
                settings={<Settings />}
                onSignIn={() => wait().then(() => setIsSignedIn(true))}
                onError={showError}
            />
        );
    }

    const isKnown = path === "#home" || path === "#blogs";

    return (
        <Scaffold
            appName="Adgytec Preview"
            path={path}
            navigation={(props) => (
                <Navigation aria-label="Primary" {...props}>
                    <NavigationSection>
                        <NavigationLink
                            label="Home"
                            icon={House}
                            href="#home"
                            isActive={path === "#home"}
                        />
                        <NavigationLink
                            label="Blogs"
                            icon={FileText}
                            href="#blogs"
                            isActive={path === "#blogs"}
                        />
                    </NavigationSection>
                </Navigation>
            )}
            trailingActions={[
                <Settings key="settings" />,
                <UserAvatarMenu
                    key="user"
                    name="Ada Lovelace"
                    email="ada@example.com"
                    onSignOut={fail}
                    onError={showError}
                >
                    {(state) => (
                        <AccountMenu
                            email="ada@example.com"
                            profileHref="#profile"
                            {...state}
                        />
                    )}
                </UserAvatarMenu>,
            ]}
        >
            {isKnown ? (
                <>
                    <Breadcrumbs
                        steps={[
                            {
                                id: "home",
                                label: "Home",
                                link: (label) => (
                                    <Link href="#home">{label}</Link>
                                ),
                            },
                            { id: "space", label: "A step without a page" },
                            { id: "page", label: path },
                        ]}
                    />
                    <p role="status">{error}</p>
                    <Button onPress={() => setPane("first")}>Open pane</Button>
                    <div style={{ blockSize: 2000 }} />
                </>
            ) : (
                <NotFoundPage
                    home={(label) => (
                        <LinkButton href="#home">{label}</LinkButton>
                    )}
                    onGoBack={() => history.back()}
                />
            )}
            <PaneHost value={pane} onClose={() => setPane(undefined)}>
                {(value) => (
                    <SidePane
                        title={`The ${value} pane`}
                        actions={
                            <Button onPress={() => setPane("second")}>
                                Next
                            </Button>
                        }
                    >
                        The content of the {value} pane.
                    </SidePane>
                )}
            </PaneHost>
        </Scaffold>
    );
}
