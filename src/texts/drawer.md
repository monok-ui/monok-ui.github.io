Use `Drawer` for side panels, filters, or sheets that slide over the current page. For centered dialogs and short confirmations, use [Modal](modal).

Control visibility with `open` and `onClose`. Choose the edge with `placement` (`"left"`, `"right"`, `"top"`, or `"bottom"`, defaulting to `"right"`). Horizontal drawers use `width` (default `378`); vertical drawers use `height` (default `300`). Set `maskClosable` to `false` to prevent closing when clicking the backdrop, and pass `footer` to add an action bar at the bottom (omit or pass `null` to hide it). When `title` is set, a header bar with a close button is rendered.

## Background push effect

When `pushBackground` is `true` (the default), opening the drawer scales down non-fixed direct children of `document.body` to create a recessed depth effect. It skips elements marked with `data-mk-island-drawer-ignore` or `data-mk-overlay-exempt`, elements containing `[aria-modal="true"]`, and users with `prefers-reduced-motion: reduce`.

## Accessibility

- Renders the panel with `role="dialog"`, `aria-modal="true"`, and `tabIndex={-1}`. When `title` is provided, `aria-labelledby` points to the title element.
- Registers on the shared `OverlayManager` while open to move and restore focus, trap Tab inside the panel, lock page scrolling, and call `onClose` on Escape when on top of the stack.
- While closed, sets `aria-hidden="true"` on the mask and panel and applies `inert` to the mask so Tab skips it.
- The header close button uses the built-in `close` message as its `aria-label` (replaceable via `messages`), and its icon is hidden with `aria-hidden`. No close button is rendered when `title` is omitted.
