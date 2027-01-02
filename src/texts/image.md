`Image` wraps an `img` in a styled frame and requires `src`. `variant` is `'default'` (large radius and strong shadow), `'bordered'` (soft shadow and small radius, with optional background `color`), or `'stamp'` (perforated stamp border with an optional `stampYear` in the top-right corner).

`preview` is `true` by default: clicking the frame opens a full-size overlay rendered in a portal. Set `preview={false}` to render a plain non-interactive frame. Set `lazy` to use native lazy loading, and pass `width` or `height` to size the frame.

## Loading and errors

Until loading finishes, the frame uses an unloaded style and adds a loaded class on `onLoad`. If loading fails, `Image` replaces itself with a fallback block showing an icon and the `imageFailed` message (`"Image could not be loaded"` by default). Changing `src` resets the failure state.

## Accessibility

- With `preview` enabled, the frame is a native `button type="button"` and supports Enter and Space.
- The preview overlay is `role="dialog"` with `aria-modal="true"` and `aria-label` from `viewImage(alt)`, plus a close button labeled `closePreview`.
- When `src` fails, the fallback has `role="img"` and `aria-label` set to `alt` or the `imageFailed` text.
