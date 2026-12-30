# ResponsiveImage

Shows an image the API returned, in the size that fits. Processed images have five sizes (120, 360, 720, 1080 and 1920 pixels wide), and the browser picks one by `sizes` and by how sharp the screen is.

```tsx
<ResponsiveImage media={user.picture} alt="" sizes="40px" width={40} fallback={<Icon icon={User} />} />
<ResponsiveImage media={blog.cover} alt="" sizes="(min-width: 1080px) 1080px, 100vw" />
```

| Prop       | Type                   | Description                                            |
| ---------- | ---------------------- | ------------------------------------------------------ |
| `media`    | `ContentMedia \| null` | The file as the API returns it.                        |
| `alt`      | `string`               | What the image shows, or `""` for a decoration.        |
| `sizes`    | `string`               | How wide it is shown, as the `sizes` of an `img`.      |
| `fallback` | `ReactNode`            | Shown where there is no image, or it cannot be loaded. |

The other props are those of an `img`. Without a width of its own in CSS, a processed image is as wide as `sizes` says. An image that is not processed is shown as it was uploaded.
