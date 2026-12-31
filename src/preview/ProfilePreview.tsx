import { UserRound } from "lucide-react";
import { useState } from "react";
import {
    EditProfileLayout,
    ProfileCard,
    ProfileHero,
    ProfileLayout,
    ProfileRow,
    ProfileRows,
} from "../app";
import { ProfileDetailsCard, ProfilePictureCard } from "../forms";
import { SAMPLE_MEDIA } from "./sample";

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 500));

/** A profile and the cards to edit it, whose saving only waits. */
export function ProfilePreview() {
    const [profile, setProfile] = useState({
        name: "Ada Lovelace",
        about: "Writes about engines." as string | null,
        dateOfBirth: "1990-12-10" as string | null,
    });
    const [hasPicture, setHasPicture] = useState(false);
    const picture = hasPicture ? SAMPLE_MEDIA["blue"] : null;

    return (
        <main style={{ display: "grid", gap: 24, padding: 16 }}>
            <ProfileLayout
                hero={<ProfileHero {...profile} picture={picture} />}
            >
                <ProfileCard icon={UserRound} title="Personal details">
                    <ProfileRows>
                        <ProfileRow label="E-mail">ada@example.com</ProfileRow>
                    </ProfileRows>
                </ProfileCard>
            </ProfileLayout>
            <EditProfileLayout>
                <ProfilePictureCard
                    name={profile.name}
                    email="ada@example.com"
                    picture={picture}
                    onUpload={async (file, onProgress) => {
                        await wait();
                        onProgress(50);
                        await wait();
                        if (file.name.startsWith("broken")) {
                            throw new Error("preview");
                        }
                        setHasPicture(true);
                    }}
                    onRemove={() => wait().then(() => setHasPicture(false))}
                />
                <ProfileDetailsCard
                    profile={profile}
                    isPending={false}
                    onSubmit={(details) =>
                        wait().then(() =>
                            setProfile({
                                ...details,
                                dateOfBirth:
                                    details.dateOfBirth ?? profile.dateOfBirth,
                            })
                        )
                    }
                />
            </EditProfileLayout>
        </main>
    );
}
