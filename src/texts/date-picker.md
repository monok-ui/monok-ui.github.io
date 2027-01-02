Values are plain strings in `YYYY-MM-DD` (`YYYY-MM` when `picker="month"`), so a day never shifts across time zones. Control the value with `value` and `onChange`, or start with `defaultValue`. `range` switches to a start and end date.

Set `min` and `max` to bound the range, and `allowClear` to add a clear button. `status` shows `error` or `warning` feedback next to the field.

## Accessibility

- The trigger is a combobox-like control. Name it with `aria-label` or `aria-labelledby`.
- Built-in panel text can be replaced with `messages`.
