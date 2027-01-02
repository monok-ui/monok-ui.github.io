`Upload` renders a hidden file input and a trigger button (or drop zone with `drag`). Control the files with `fileList` and `onChange`, or use `defaultFileList` for uncontrolled state. `listType` chooses `'text'` (default), `'picture'`, or `'picture-card'`, and `progress` enables a progress bar or background fill for uploading items.

By default the file list item shows simulated progress when neither `action` nor `customRequest` is provided. Pass `action` (a URL string or a function returning one) to upload with `XMLHttpRequest`, using `method`, `headers`, `data`, `name`, and `withCredentials`. Passing `customRequest` overrides `action` and gives you `file`, `onProgress`, `onSuccess`, and `onError` callbacks.

## Limits and validation

`accept` filters selectable file types, `multiple` allows selecting several files, `maxCount` caps how many files are kept (`1` replaces the current file), and `directory` lets users pick a folder. `beforeUpload` can return `false` to skip a file or a new `File` to transform it. `onExceed` fires when extra files are dropped over `maxCount`, and `onRemove` can return `false` to prevent removal.

## Accessibility

- The hidden file input has `tabIndex={-1}`; users interact with the trigger button or `role="button"` drop zone instead.
- Triggers have an `aria-label` built from the upload and click/drop messages unless you pass `aria-label`.
- The trigger and drop zone activate on Enter and Space; image previews open a `role="dialog"` modal with `aria-modal="true"`.
