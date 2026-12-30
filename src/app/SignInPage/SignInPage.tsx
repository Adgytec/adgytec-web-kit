import {
    AppBar,
    AppBarHeadline,
    AppBarState,
    Button,
    Divider,
    GridBackgroundDecorator,
    type GridBackgroundDecoratorProps,
    Icon,
    LoadingIndicator,
    RadialGlowDecorator,
    type RadialGlowDecoratorProps,
    Shape,
    type ShapeProps,
    typography,
} from "@adgytec/adgytec-web-ui-components";
import clsx from "clsx";
import { LogIn, type LucideIcon, ShieldCheck } from "lucide-react";
import { type ReactNode, Suspense, useId } from "react";
import { Heading } from "react-aria-components";
import mirrored from "../mirrored.module.css";
import { usePendingAction } from "../usePendingAction";
import styles from "./signInPage.module.css";

/** The texts that are the same in every app, in English where none is given. */
export interface SignInPageLabels {
    eyebrow?: string;
    /** Below the texts, next to the button. */
    note?: string;
    signIn?: string;
}

export interface SignInPageProps {
    appName: string;
    heading: string;
    description: string;
    /** What the app is for, in a few short lines. */
    highlights: readonly { icon: LucideIcon; label: string }[];
    labels?: SignInPageLabels | undefined;
    /** Usually the button that opens the settings. It may still be loading. */
    settings?: ReactNode;
    /** The look of the page, which sets one app apart from another. */
    grid?: Omit<GridBackgroundDecoratorProps, "zIndex"> | undefined;
    glow?: Omit<RadialGlowDecoratorProps, "zIndex"> | undefined;
    badgeShape?: ShapeProps["name"] | undefined;
    onSignIn: () => Promise<void>;
    /** Called when the sign-in page cannot be opened. */
    onError: (error: unknown) => void;
}

/** The page of an app for a user who is not signed in. */
export function SignInPage({
    appName,
    heading,
    description,
    highlights,
    labels = {},
    settings,
    grid = { variant: "dots" },
    glow = { variant: "aurora" },
    badgeShape = "flower",
    onSignIn,
    onError,
}: SignInPageProps) {
    const headingID = useId();
    const [isSigningIn, signIn] = usePendingAction(onSignIn, onError);

    return (
        <AppBarState>
            <div className={clsx(styles["shell"])}>
                <GridBackgroundDecorator {...grid} zIndex={0} />
                <RadialGlowDecorator {...glow} zIndex={1} />

                <AppBar
                    alignment="centered"
                    headline={<AppBarHeadline>{appName}</AppBarHeadline>}
                />

                <main className={clsx(styles["main"])}>
                    <section
                        aria-labelledby={headingID}
                        className={clsx(styles["card"])}
                    >
                        <div className={clsx(styles["hero"])}>
                            <div className={clsx(styles["hero-header"])}>
                                <div
                                    className={clsx(styles["badge-wrapper"])}
                                    aria-hidden="true"
                                >
                                    <Shape
                                        name={badgeShape}
                                        rotate
                                        rotateDuration={16}
                                        className={clsx(styles["badge-shape"])}
                                    >
                                        <div
                                            className={clsx(
                                                styles["badge-shape-inner"]
                                            )}
                                        />
                                    </Shape>
                                    <Icon
                                        icon={ShieldCheck}
                                        size={28}
                                        className={clsx(styles["badge-icon"])}
                                    />
                                </div>

                                <Suspense
                                    fallback={<LoadingIndicator size={24} />}
                                >
                                    {settings}
                                </Suspense>
                            </div>

                            <div className={clsx(styles["title-group"])}>
                                <span
                                    className={clsx(
                                        typography.labelLarge,
                                        styles["eyebrow"]
                                    )}
                                >
                                    {labels.eyebrow ??
                                        "Authentication required"}
                                </span>
                                <Heading
                                    id={headingID}
                                    level={1}
                                    className={clsx(
                                        typography.headlineLargeEmphasized
                                    )}
                                >
                                    {heading}
                                </Heading>
                                <p
                                    className={clsx(
                                        typography.bodyLarge,
                                        styles["description"]
                                    )}
                                >
                                    {description}
                                </p>
                            </div>
                        </div>

                        <Divider />

                        <ul className={clsx(styles["highlights"])}>
                            {highlights.map(({ icon, label }) => (
                                <li
                                    key={label}
                                    className={clsx(styles["highlight-item"])}
                                >
                                    <span
                                        className={clsx(
                                            styles["highlight-icon"]
                                        )}
                                        aria-hidden="true"
                                    >
                                        <Icon icon={icon} size={18} />
                                    </span>
                                    <span
                                        className={clsx(typography.bodyMedium)}
                                    >
                                        {label}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <Divider />

                        <div className={clsx(styles["actions"])}>
                            <span
                                className={clsx(
                                    typography.bodySmall,
                                    styles["action-note"]
                                )}
                            >
                                {labels.note ??
                                    "You will be redirected to secure sign-in."}
                            </span>
                            <Button
                                size="large"
                                className={clsx(mirrored["mirrored"])}
                                icon={LogIn}
                                isPending={isSigningIn}
                                onPress={signIn}
                            >
                                {labels.signIn ?? "Sign in"}
                            </Button>
                        </div>
                    </section>
                </main>
            </div>
        </AppBarState>
    );
}
