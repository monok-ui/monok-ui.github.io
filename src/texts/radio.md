Use `Radio` when one choice should be picked from a short list that stays visible. For multiple selections, use [Checkbox](checkbox). For a collapsed list, use [Select](select).

Pass an `options` array with `label`, `value`, and optional `disabled`. Control the selection with `value` and `onChange`, or start with `defaultValue`.

## Layout and states

Set `direction` to `"horizontal"` (default) or `"vertical"`, and `size` to `"small"`, `"middle"`, or `"large"`. Set `disabled` on `Radio` to disable the whole group, or on an individual item in `options` to disable only that choice.

## Accessibility

- The container uses `role="radiogroup"` and each option wraps a native radio `input` inside a `label` sharing a generated `name`. Name the group with `aria-label` or `aria-labelledby`.
- Only the selected enabled option has `tabIndex` set to `0` (or the first enabled option when none is selected); other enabled options use `-1`.
- `ArrowRight` and `ArrowDown` select and focus the next enabled option, `ArrowLeft` and `ArrowUp` select the previous one, wrapping around and swapping left and right in right-to-left layout. `Home` selects the first enabled option and `End` selects the last.
