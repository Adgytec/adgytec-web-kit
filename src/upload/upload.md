# Upload

Import from `@adgytec/adgytec-web-kit/upload`. Uploads files to S3 with the upload details the Adgytec API returns. Needs `@aws-sdk/client-s3` and `@aws-sdk/lib-storage`, and `@adgytec/adgytec-web-utils` for its types.

- `uploadToS3({ details, file })` uploads one file.
- `uploadManyToS3({ details, files })` uploads several, three at a time unless `concurrency` says otherwise. It returns how each went, so one failure does not stop the others.

Both take `signal` to cancel and `onProgress`.
