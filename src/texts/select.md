Works best with roughly 4 to 15 options. Each option in `options` has `key` (the value stored and given to `onChange`) and `label` (what is shown). Control it with `value` and `onChange`, or start with `defaultValue`.

Set `showSearch` to let people filter options by typing, `allowClear` for a clear button, and `placement` (`'bottom'` or `'top'`) for where the panel opens. Name the field with `aria-label` when there is no visible label.

## Accessibility

- The trigger uses `role="combobox"` with `aria-expanded` and points to the listbox with `aria-controls`. Name it with `aria-label` or `aria-labelledby`.
- Arrow keys move through options and <kbd>Enter</kbd> or <kbd>Space</kbd> chooses one; <kbd>Esc</kbd> closes the list.
