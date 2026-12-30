# Adgytec Web Kit

What Adgytec apps and websites share. The main import shows content as the Adgytec API returns it: blogs, videos and images.

- [`RichText`](src/components/RichText/rich-text.md): the content of a blog.
- [`HlsVideo`](src/components/HlsVideo/hls-video.md): a processed video, with a choice of quality.
- [`ResponsiveImage`](src/components/ResponsiveImage/responsive-image.md): an image in the size that fits.

The rest has imports of its own, so that a website that only shows content needs none of their libraries:

| Import                            | What it has                                                                         | Libraries to install                                                       |
| --------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| [`/app`](src/app/app.md)          | Scaffold, panes, lists, dialogs, sign-in page, settings, avatar menu, loaders       | None                                                                       |
| [`/auth`](src/auth/auth.md)       | Signing in with Cognito, and requests to the API                                    | `aws-amplify`, `zod`, `@adgytec/adgytec-web-utils`                         |
| [`/forms`](src/forms/forms.md)    | Forms and error messages                                                            | `react-i18next`, `zod`, `@adgytec/adgytec-web-utils`                       |
| [`/i18n`](src/i18n/i18n.md)       | The shared translations, as the labels of the components                            | `react-i18next`                                                            |
| [`/upload`](src/upload/upload.md) | Uploads to S3                                                                       | `@aws-sdk/client-s3`, `@aws-sdk/lib-storage`, `@adgytec/adgytec-web-utils` |
| `/utils`                          | The helpers and types of blog content without the components, for tests and servers | None                                                                       |

Generic Material 3 components are in `@adgytec/adgytec-web-ui-components`, and schemas and helpers without React in `@adgytec/adgytec-web-utils`.

## Install

```sh
npm install @adgytec/adgytec-web-kit @adgytec/adgytec-web-ui-components
```

Set up `@adgytec/adgytec-web-ui-components` first, with its `styles/core.css` and `ThemeProvider`: the design comes from there.

## Develop

`npm run dev` opens the preview page, `/?app` and `/?lists` the parts of `/app`, and `/?forms` those of `/forms`. Add `&rtl` to see a page from right to left. `npm run build` checks and builds, and `npm test` runs the tests.
