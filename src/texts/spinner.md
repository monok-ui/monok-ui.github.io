Use it for short waits. `size` is `'sm'` (16 px), `'md'` (20 px, the default) or `'lg'` (32 px). While a whole panel loads, prefer skeleton-style placeholders or dimming the panel so its layout does not jump.

## Accessibility

- Pass `role="status"` and a `aria-label` (or `aria-label` on the surrounding status region) so screen readers announce the wait. The motion respects reduced-motion settings.
