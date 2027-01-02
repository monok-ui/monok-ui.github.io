`Input` is a styled text field. Its value and change handler follow native inputs: `value` and `onChange(event)`, with `defaultValue` for uncontrolled use. `prefix` and `suffix` put an icon or unit inside the field, and `allowClear` adds a clear button that runs `onClear`.

Show validation feedback with `status="error"` or `status="warning"`, and write the explanation next to the field yourself so screen readers and sighted readers both get it.

## Accessibility

- `Input` does not draw a label. Pass `aria-label` or `aria-labelledby`, or wrap it in a `<label>` as Cozy Island's [Form](form) does.
- Pressing <kbd>Esc</kbd> or clicking the clear button empties the field and calls `onChange` and `onClear`.
