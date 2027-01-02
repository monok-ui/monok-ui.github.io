Put the image URL in `src` and describe the person in `alt`. Until the picture loads, and when it fails, Cozy Island shows `icon` (a user icon by default) or the text in `children`, so there is never an empty circle. Use `shape` for a circle or rounded square, and `size` for a preset (`'small'`, `'middle'`, `'large'`) or a pixel number.

Group avatars with `AvatarGroup`: extra ones collapse into `+N`, set by `maxCount`.

## Accessibility

- Pass `alt` on image avatars so screen readers name the person.
- `onError` runs when the picture fails; return `false` to stop the fallback from replacing it.
