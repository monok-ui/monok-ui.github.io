`Checkbox` in Cozy Island is a **group of checkboxes**: pass `options` and the chosen values in `value` (or `defaultValue`), and read changes in `onChange`, which gets the new array. Use [Switch](switch) for a single setting that applies right away.

Set `direction="vertical"` for a column, `size` for the box size, and `disabled` on one option or the whole group. Name the group with `aria-label`.

## Accessibility

- Every option is a real checkbox inside its `<label>`, so clicking the text toggles it and <kbd>Space</kbd> toggles it from the keyboard.
- The group container is a `div`. Give it `role="group"` and `aria-label` when you want it announced as a named group.
