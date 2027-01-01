# App

Import from `@adgytec/adgytec-web-kit/app`. The parts every Adgytec app has. They load no translations: the app passes its texts, and English shows where a label is not given.

None of them needs a router, so they work with TanStack Router and Next.js alike.

The direction follows the `LocaleProvider` of `@adgytec/adgytec-web-ui-components`: from right to left for languages such as Arabic.

## Scaffold

The frame of the app: navigation, app bar and page, with room for a pane.

```tsx
<Scaffold
    appName="Adgytec Studio"
    path={path}
    navigation={(props) => <AppNavigation {...props} />}
    trailingActions={[<AppSettings key="settings" />, <AppAvatar key="user" />]}
>
    <Outlet />
</Scaffold>;
```

`navigation` renders a `Navigation` with the props it gets. `path` is the path of the page that shows: when it changes, the page starts at the top and the navigation over it closes. With TanStack Router, take it when the page has loaded:

```ts
const path = useRouterState({
    select: (state) => state.resolvedLocation?.pathname,
});
```

With Next.js it is `usePathname()`.

## Breadcrumbs

```tsx
<Breadcrumbs
    steps={[
        {
            id: "home",
            label: "Home",
            link: (label) => <Link to="/">{label}</Link>,
        },
        { id: "blogs", label: "Blogs" },
    ]}
/>;
```

`link` puts the label in a link of the app's router. The last step is the page itself, and is never a link.

## PaneHost and SidePane

A pane beside the page, or a full page where there is no room. The app keeps what opens it, usually in a search param.

```tsx
<PaneHost value={search.edit} onClose={closePane}>
    {(id) => (
        <SidePane title="Edit blog" actions={<SaveButton />}>
            <EditBlog id={id} />
        </SidePane>
    )}
</PaneHost>;
```

`useClosePane` closes the pane from inside it. `Scaffold` has the `PanePortal` that panes need. Without a scaffold, put one around the page. `Pane` is the pane without a look.

### DialogHost

`DialogHost` takes the place of `PaneHost` where the page should keep its width, such as beside a grid of cards. The content stays the same and shows in a centered dialog, with the close button beside the actions, or with `frame="side"` in a detached side sheet at the end of the window. `isDismissable` lets a press outside close it; leave it out where input would be lost.

## SignInPage

The page for a user who is not signed in.

```tsx
<SignInPage
    appName="Adgytec Studio"
    heading="Sign in to Adgytec Studio"
    description="Manage spaces, collections, and datasets."
    highlights={[{ icon: ShieldCheck, label: "One account for every app" }]}
    settings={<AppSettings />}
    onSignIn={() => signInWithRedirect()}
    onError={showError}
/>;
```

`grid`, `glow` and `badgeShape` set the look that tells one app from another.

## NotFoundPage

For an address that has no page. It fills the `Scaffold`, so the navigation stays.

```tsx
<NotFoundPage
    home={(label) => <LinkButton to="/">{label}</LinkButton>}
    onGoBack={canGoBack ? () => router.history.back() : undefined}
/>;
```

`home` puts the label in a link of the app's router. Leave `onGoBack` out when there is no page of the app to go back to.

With TanStack Router, give it a route for every other address, `_authenticated/$.tsx`, so that the layout of the app shows around it.

## PageFrame

The name of the app with the content in the middle, for a user who is not signed in. `SignInPage` has it already; put it around `NotFoundPage`.

## SettingsSheet and SettingsTabs

The side sheet with the theme and the language.

```tsx
<SettingsSheet trigger={<SettingsButton />} headline={<Headline />}>
    <AppSettingsTabs />
</SettingsSheet>;
```

`AppSettingsTabs` is a component of the app that reads its translations and renders `SettingsTabs` with `labels` and `language`. The sheet opens at once and shows a loader while they load.

## UserAvatarMenu and AccountMenu

The avatar in the app bar, and the menu it opens.

```tsx
<UserAvatarMenu
    name={profile.name}
    email={profile.email}
    imageURL={profile.image}
    onSignOut={() => signOutWithRedirect()}
    onError={showError}
>
    {(state) => <AppAccountMenu {...state} />}
</UserAvatarMenu>;
```

`AppAccountMenu` renders `AccountMenu` with its `labels`, and may load them when the menu opens. Without a `profileHref` the menu has no link to the profile.

## FullPageLoader and SectionLoader

A loader in the middle of the page, and one in the middle of its container.

## Lists

```tsx
<SearchControls search={search} label="Search blogs" onChange={updateSearch} />

<QueryList
    query={query}
    isEmpty={blogs.length === 0}
    emptyIcon={Newspaper}
    emptyTitle="No blogs yet"
    loadingLabel="Loading blogs..."
    renderError={(error) => <LoaderErrorMessage error={error} />}
>
    <GridListBox className={queryListClassName} aria-label="Blogs">
        {blogs.map((blog) => <GridListItem key={blog.id} />)}
        {query.hasNextPage && <GridListLoadMoreItem {...loadMoreProps(query)} />}
    </GridListBox>
</QueryList>;
```

- `QueryList` shows a list, or that it loads, failed or is empty. `query` is an infinite query of TanStack Query, or anything with the same fields.
- `ListLoadingState`, `ListErrorState` and `ListEmptyState` are those three on their own.
- `SearchControls` is a search box with a sort order. `DebouncedSearchField` and `OptionSelect` are its parts.

## WorkspaceGrid and WorkspaceCard

The workspaces as cards, in as many columns as fit in the width they are given.

```tsx
const WorkspaceCardLink = createLink(WorkspaceCard);

<WorkspaceGrid query={query} label="Workspaces">
    {workspaces.map(({ id, name, description, cover, createdAt }) => (
        <WorkspaceCardLink
            key={id}
            id={id}
            to="/workspaces/$workspaceID"
            params={{ workspaceID: id }}
            name={name}
            description={description}
            coverURL={cover?.image?.medium ?? cover?.url}
            created={formatDate(createdAt)}
        />
    ))}
</WorkspaceGrid>;
```

`createLink` is the one of TanStack Router; with another router, pass an `href`. `query` is the one of `QueryList`, and loads more while the page scrolls. `WorkspaceCardPreview` shows a card outside of a grid, such as beside the form that creates the workspace.

## FloatingAction

A floating button in the bottom corner of a page, shown only where the page is narrower than 30rem. It goes last in the page.

```tsx
<FloatingAction>
    <FloatingActionButton icon={Plus} size="small" tooltip="New space" />
</FloatingAction>;
```

The same action is a button beside the title where the page is wider.

## ConfirmSheet

Asks before an action that is hard to undo. It stays open while `isPending`. Snackbars are cleared when it opens, as they would cover its buttons.

## ProfileAvatar

The picture of a user in a Material 3 shape, or the initial of the name or email. Every user has a shape of their own, from `userID`, unless `shape` is given.

## Profile

What a user is shown with, on a page or in a pane. It follows the width it is given: the picture is above the text, or beside it from 600px.

```tsx
<ProfileLayout
    hero={
        <ProfileHero
            name={user.name}
            picture={user.profile}
            about={user.about}
            headingLevel={3}
        />
    }
>
    <ProfileCard icon={UserRound} title="Personal details" headingLevel={3}>
        <ProfileRows>
            <ProfileRow label="E-mail">{user.email}</ProfileRow>
        </ProfileRows>
    </ProfileCard>
</ProfileLayout>;
```

`emptyAbout` of `ProfileHero` shows where there is no text, such as a button to add it.

To edit it, `EditProfileLayout` holds the `ProfilePictureCard` and the `ProfileDetailsCard` of `/forms`, side by side from 750px.
