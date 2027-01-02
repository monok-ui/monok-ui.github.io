Use `Footer` to render a single copyright line at the bottom of a page or section. You can pair it with a [Divider](divider) above it.

Pass `text` to replace the default `"All Rights Reserved."` label, and pass `year` to set the displayed year. When `year` is omitted, it falls back to `new Date().getFullYear()`.

## Accessibility

- Renders a semantic `footer` landmark element containing the copyright text.
