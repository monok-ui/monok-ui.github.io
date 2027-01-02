Use `TabBar` for the main places of an app. Three to five items fit well. Pass `items` with `value`, `label` and an optional `icon` drawn above the label.

Control the current tab with `value` and `onValueChange`, or start with `defaultValue`. Give an item `href` to render it as a link (`link` swaps in a router's Link component such as Next.js's `Link`).

## Accessibility

- The current tab is marked with `aria-current` when using `href`, and exposed through selection state otherwise.
- Name the bar with `aria-label`, such as `"Main"`.
