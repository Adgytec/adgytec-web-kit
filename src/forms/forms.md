# Forms

Import from `@adgytec/adgytec-web-kit/forms`. Forms that show their errors in the language of the app. Needs `react-i18next`, which the app sets up with the shared translations, `zod` and `@adgytec/adgytec-web-utils`.

## FormPane

A `SidePane` with one form. It checks the fields, submits them, shows a snackbar and closes. When something is wrong it stays open and keeps the input.

```tsx
<FormPane
    title="New collection"
    submitLabel="Create"
    successMessage="Collection created"
    schema={newCollectionSchema}
    isPending={mutation.isPending}
    onSubmit={(data) => mutation.mutateAsync(data)}
    actionErrors={collectionActionErrors}
>
    <TextField name="name" label="Name" />
</FormPane>;
```

`isPending` is that of a mutation of TanStack Query. A `useState` that `onSubmit` sets does not work, because React changes it only after the action.

It belongs in a `PaneHost`, under the `SnackbarRegion` of `@adgytec/adgytec-web-ui-components`.

## PaneData

Loads what a pane edits first, and shows in the pane that it loads, failed or was not found.

```tsx
<PaneData title="Edit collection" loadingLabel="Loading..." query={query}>
    {(collection) => <EditCollection collection={collection} />}
</PaneData>;
```

`query` is a query of TanStack Query, or anything with the same fields.

## ProfilePictureCard

The picture of a user, with a dialog to upload another one and a question before it is removed. Belongs in an `EditProfileLayout` of `/app`. The app saves it: `onUpload(file, onProgress)` and `onRemove()` return a promise, and when it fails the error shows in a snackbar. Without `onUpload` a picture can only be removed. Pictures can be up to 10 MB.

## ProfileDetailsCard

The name, date of birth and bio of a user, to edit. It checks them as the API does, saves with `onSubmit` and shows the errors. `onCancel` shows a button to cancel in place of the one that discards the changes, for a pane, and `onSaved` is called after it is saved.

```tsx
<EditProfileLayout>
    <ProfilePictureCard
        name={user.name}
        email={user.email}
        picture={user.profile}
        onUpload={uploadPicture}
        onRemove={removePicture}
    />
    <ProfileDetailsCard
        profile={user}
        isPending={mutation.isPending}
        onSubmit={(details) => mutation.mutateAsync(details)}
    />
</EditProfileLayout>;
```

## Form

The form on its own. `action` gets the `FormData`, and `fieldValidationErrors` show under the fields with those names. `useFormFieldError` keeps them. The texts are those of `common/errors/forms`.

## Errors

- `handleErrors(error, { handleFormFieldErrors, snackbarQueue, actionErrors })` shows an error under the fields it is about, or else in a snackbar.
- `<ErrorMessage error={error} actionErrors={actionErrors} />` is the text of an error, for example for the `renderError` of a `QueryList`.

`actionErrors` are the errors that only an endpoint has: their `schema`, and `render` for their text. All others have a text in `common/errors/base`.

`permission-denied` and `limit-reached` show the readable label of the permission or constraint beside its key: the label comes from `common/permissions` or `common/constraints` by its code, and the text is the one with the `_labelled` context. Without a label only the key is shown.
