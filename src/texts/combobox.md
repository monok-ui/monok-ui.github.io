Works best with longer lists where people would rather type than scroll. Each entry in `items` has `value` and an optional `label` (defaults to `value`). Control the chosen value with `value` and `onValueChange`, or start with `defaultValue`.

By default the list filters by label holding what is typed, ignoring case. Pass `filter` for your own matching, or control `inputValue` and `onInputValueChange` to fetch options from a server. `empty` replaces the text shown when nothing matches.

## Keyboard

- Typing filters the list and opens it; <kbd>ArrowDown</kbd> and <kbd>ArrowUp</kbd> move through it.
- <kbd>Enter</kbd> chooses the highlighted item; <kbd>Esc</kbd> closes the list without choosing.

## Accessibility

- The field has `role="combobox"` and `aria-haspopup="listbox"`. Pass `aria-label` or a `<label>` to name it.
