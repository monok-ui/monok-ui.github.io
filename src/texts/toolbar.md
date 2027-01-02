Use `Toolbar` for the actions of a page or window. `items` is an array of groups; each group is an array of buttons (`{ label, icon?, onSelect?, href?, target?, disabled?, pressed? }`), React elements of your own (such as `ToolbarTitle` or a [SearchField](search-field)), or the string `'spacer'` to push groups apart.

Set `pressed` to `true` or `false` on a button to make it a toggle that shows whether it is on. Wrap the whole bar in a `Glass` surface or give it a `className` for placement.

## Accessibility

- Give the bar `aria-label` so screen readers announce it as a toolbar.
- Toggle buttons expose `pressed` to assistive technology.
