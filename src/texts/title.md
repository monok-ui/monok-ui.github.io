Use `Title` to give a short section heading a ribbon, layered paper, or folded-tab backdrop. To match a container below it, choose the same `color` on [Card](card).

Set `variant` to `"ribbon"` (default), `"layer"`, or `"tab"`. Set `size` to `"small"` (14 px), `"middle"` (20 px), or `"large"` (28 px).

## Colors

The `color` prop accepts `"default"` or any named palette value shared with `Card`: `"app-pink"`, `"purple"`, `"app-blue"`, `"app-yellow"`, `"app-orange"`, `"app-teal"`, `"app-green"`, `"app-red"`, `"lime-green"`, `"yellow-green"`, `"brown"`, and `"warm-peach-pink"`.

## Accessibility

- `Title` renders nested `span` elements rather than a heading tag. Wrap it inside a semantic heading such as `h2` or `h3` when it marks a document section.
- Decorative ribbon back and fold elements are marked with `aria-hidden`.
