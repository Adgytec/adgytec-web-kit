import {
    Button,
    GridListBox,
    GridListItem,
} from "@adgytec/adgytec-web-ui-components";
import { Newspaper, Trash2 } from "lucide-react";
import { useState } from "react";
import { GridListLoadMoreItem } from "react-aria-components";
import {
    ConfirmSheet,
    type ListSearch,
    loadMoreProps,
    OptionSelect,
    ProfileAvatar,
    QueryList,
    queryListClassName,
    SearchControls,
    WorkspaceCard,
    WorkspaceCardPreview,
    WorkspaceGrid,
} from "../app";

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 800));

const STATES = ["list", "loading", "error"] as const;
type State = (typeof STATES)[number];

const NAMES = Array.from({ length: 90 }, (_, index) => `Blog ${index + 1}`);
const PAGE = 30;

/** Lists, whose pages only wait. */
export function ListsPreview() {
    const [state, setState] = useState<State>("list");
    const [search, setSearch] = useState<ListSearch>({});
    const [shown, setShown] = useState(PAGE);
    const [isFetching, setIsFetching] = useState(false);
    const [isConfirming, setIsConfirming] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const found = NAMES.filter((name) => name.includes(search.q ?? ""));
    if (search.order === "asc") found.reverse();
    const names = found.slice(0, shown);

    const fetch = (then: () => void) => {
        setIsFetching(true);
        wait().then(() => {
            setIsFetching(false);
            then();
        });
    };

    const query = {
        isPending: state === "loading",
        isError: state === "error",
        error: "Something went wrong.",
        isFetching,
        hasNextPage: shown < found.length,
        isFetchingNextPage: isFetching,
        refetch: () => fetch(() => setState("list")),
        fetchNextPage: () => fetch(() => setShown((count) => count + PAGE)),
    };

    return (
        <main style={{ display: "grid", gap: 16, padding: 16 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                <ProfileAvatar userID="1" name="Ada Lovelace" />
                <ProfileAvatar userID="2" email="alan@example.com" />
                <ProfileAvatar imageURL="/missing.png" shape="soft-burst" />
                <Button icon={Trash2} onPress={() => setIsConfirming(true)}>
                    Delete
                </Button>
            </div>

            <WorkspaceGrid
                label="Workspaces"
                query={{ ...query, hasNextPage: false }}
            >
                {["Acme", "Northwind Traders", "Blue Harbor Studio"].map(
                    (name, index) => (
                        <WorkspaceCard
                            key={name}
                            id={name}
                            href={`#${index}`}
                            name={name}
                            description={index ? null : "Everything we build."}
                            created="Created Oct 20, 2026"
                        />
                    )
                )}
            </WorkspaceGrid>
            <WorkspaceCardPreview
                name="New workspace"
                created="Created today"
            />

            <SearchControls
                search={search}
                label="Search blogs"
                onChange={(next) => setSearch({ ...search, ...next })}
            >
                <OptionSelect
                    label="State"
                    value={state}
                    options={STATES.map((id) => ({ id, label: id }))}
                    onChange={setState}
                />
            </SearchControls>

            <QueryList
                query={query}
                isEmpty={names.length === 0}
                emptyIcon={Newspaper}
                emptyTitle="No blogs found"
                loadingLabel="Loading blogs..."
                renderError={String}
            >
                <GridListBox
                    className={queryListClassName}
                    aria-label="Blogs"
                    selectionMode="none"
                    style={{ blockSize: 400, overflow: "auto" }}
                >
                    {names.map((name) => (
                        <GridListItem key={name} id={name} label={name} />
                    ))}
                    {(query.hasNextPage || query.isFetchingNextPage) && (
                        <GridListLoadMoreItem {...loadMoreProps(query)} />
                    )}
                </GridListBox>
            </QueryList>

            <ConfirmSheet
                isOpen={isConfirming}
                isPending={isDeleting}
                icon={Trash2}
                heading="Delete the blog?"
                body="It cannot be restored."
                confirmLabel="Delete"
                onConfirm={() => {
                    setIsDeleting(true);
                    wait().then(() => {
                        setIsDeleting(false);
                        setIsConfirming(false);
                    });
                }}
                onClose={() => setIsConfirming(false)}
            />
        </main>
    );
}
