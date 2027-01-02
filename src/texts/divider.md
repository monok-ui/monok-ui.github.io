Use `Divider` to visually separate sections, cards, or items in a vertical stack. For grouping content inside a bordered box, use [Card](card).

Choose a line style with `type`: `"dashed-brown"` (default), `"thin"`, `"hairline"`, `"wave-yellow"`, `"squiggle"`, or `"ocean-wave"`. When `type` is `"ocean-wave"`, `animated` (default `true`) controls the wave motion; the animation runs only while the divider is inside the viewport and the page is visible.

## Repeating icon divider

Pass any node to `icon` to draw a repeating row of icons joined by short connecting lines. `icon` takes priority over `type`. Use `iconSize` (default `24`) and `iconGap` (default `8`) to control the spacing in pixels; a `ResizeObserver` recalculates how many cycles fit the container width.

## Accessibility

- When `icon` is set, the container has `aria-hidden="true"` so the decorative row is ignored by screen readers.
- For `type="ocean-wave"`, the wave layer is marked `aria-hidden="true"`.
- The line styles are a plain `div`. Add `role` around it when the separation matters to screen readers.
