`NoData` fills empty areas such as tables or search results. `variant` is `'default'`, `'search'` (uses the built-in no-results message and artwork), or `'simple'`. `size` is `'small'`, `'medium'`, or `'large'`, and `bordered` adds a cream background with a dashed border.

If you omit `title`, it uses the built-in empty or no-results text; pass `title={null}` to hide it. `description` is hidden unless provided. Put a button or link in `extra` (which takes priority over `children`) to give the user a next step.

## Custom artwork

Pass your own node to `icon` to replace the built-in illustration, or `icon={null}` to hide artwork entirely. Built-in text such as `noData` and `noResults` can be overridden with the `messages` prop.

## Accessibility

- The artwork wrapper is marked `aria-hidden="true"` because it is decorative.
- The heading, description, and action area are plain `div` elements, so screen readers read the visible text in order.
