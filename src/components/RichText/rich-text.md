# RichText

Shows the content of a blog. It has hooks, so in Next.js it goes into a client component.

```tsx
<RichText document={blog.content} media={blog.media} />;
```

| Prop       | Type              | Description                                            |
| ---------- | ----------------- | ------------------------------------------------------ |
| `document` | `RichDocument`    | The content of the blog.                               |
| `media`    | `ContentMediaMap` | The files of the blog, by id, as the API returns them. |
| `labels`   | `RichTextLabels`  | Texts it adds itself. English where none is given.     |

## Labels

| Label          | Default                                       |
| -------------- | --------------------------------------------- |
| `fileNotReady` | "This file is not ready yet."                 |
| `openFile`     | "Open file"                                   |
| `player`       | The texts of the players, as `HlsVideoLabels` |

## What it does

- Headings start at `h2`, below the title of the page.
- PDFs of up to 20 MB are shown in the page, and loaded once they are near. Phones and tablets get the button only.
- YouTube, Vimeo and maps are shown in the page. Other embeds are links.
- Elements it does not know are left out, so newer content does not break an older version.

`richTextClassName`, `HEADING_TYPES`, `layoutOf` and `groupLayoutOf` are for an editor to look the same.
