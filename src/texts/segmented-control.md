Use `SegmentedControl` for a few short options placed side by side. For main navigation, use [TabBar](tab-bar).

Pass an array of `items` with `value` and `label`. Control the selection with `value` and `onValueChange`, or start with `defaultValue`; `null` means no option is selected. Holding or dragging the selected thumb lifts it into a lens over the labels.

## Sizes

Set `size` to `"sm"` (28 px), `"md"` (32 px), or `"lg"` (40 px). Without `size`, it uses its default height, or inherits the `size` of a surrounding `Modal`.

## Accessibility

- The container uses `role="radiogroup"` and each option is a button with `role="radio"` and `aria-checked`. Name the group with `aria-label` or `aria-labelledby`.
- Only the selected option is in the tab order (or the first option when none is selected); the other options have `tabIndex` set to `-1`.
- ArrowLeft and ArrowRight select and focus the previous or next option, wrapping around and reversing in right-to-left text. Home selects the first option and End selects the last.
- The glass track, thumb, lens, and duplicate label layers are hidden with `aria-hidden`.
