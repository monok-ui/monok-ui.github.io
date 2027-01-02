`Tag` shows a short label such as a category or status. Use `color` for the palette and `variant` for `'soft'` (default), `'solid'`, `'outlined'`, or `'dashed'`. Sizes are `'small'`, `'medium'` (default), and `'large'`.

Set `closable` to render a close button and handle `onClose` to remove the tag. Passing `onClick` turns the tag into a clickable control; `disabled` blocks both clicking and closing.

## Close and click events

Clicking the close button calls `stopPropagation()`, so it does not trigger the tag's own `onClick`. If you keep a list of tags in state, remove the matching item in `onClose`.

## Accessibility

- A closable tag renders a real `button` with `aria-label` from the `close` message (`"Close"` by default) and an `aria-hidden` icon.
- A tag with `onClick` (and not `disabled`) gets `role="button"` and `tabIndex={0}`, and responds to Enter and Space.
- Built-in text can be replaced with the `messages` prop.
