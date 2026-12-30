# HlsVideo

Plays a processed video, from the HLS manifest the API returns as `media.video.manifest`. It is the `VideoPlayer` of `@adgytec/adgytec-web-ui-components` with a choice of quality.

```tsx
<HlsVideo
    manifest={media.video.manifest}
    poster={media.video.thumbnail}
    label="Tour of the office"
/>;
```

| Prop       | Type             | Description                                       |
| ---------- | ---------------- | ------------------------------------------------- |
| `manifest` | `string`         | Address of the HLS manifest.                      |
| `poster`   | `string`         | Image to show until the video plays.              |
| `label`    | `string`         | What the video is, for screen readers.            |
| `labels`   | `HlsVideoLabels` | Texts of the player. English where none is given. |

- hls.js is loaded only when a video is shown. Where it cannot run, the browser plays the manifest itself, without a choice of quality.
- "Auto" follows the speed of the connection, and switches with the next segment.
- A chosen quality replaces what is loaded. Chromium browsers may still show the old quality until the next segment.
