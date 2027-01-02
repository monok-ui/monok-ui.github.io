Use `TimePicker` to pick a clock time in `HH:mm:ss` format. To choose a calendar date, use [DatePicker](date-picker).

Control the value with `value` and `onChange`, or start with `defaultValue`; `null` means cleared. Invalid strings are rejected using strict `dayjs` parsing against a fixed anchor date.

## Format and steps

Pass `format` using `dayjs` time tokens such as `HH`, `mm`, `ss`, `h`, and `A`. The seconds column appears only when `format` contains unescaped `ss`. Set `hourStep`, `minuteStep`, or `secondStep` to limit selectable increments, and `allowClear` to add a clear button.

Clicking an option or `Now` updates a pending preview in the trigger; click `OK` or press `Enter` on the trigger to commit the value. Use `size`, `status`, `open`, `onOpenChange`, and `messages` for sizing, validation feedback, controlled panel state, and built-in text.

## Accessibility

- The trigger uses `role="combobox"` with `aria-expanded`, `aria-haspopup="dialog"`, `aria-controls`, and `aria-disabled` when disabled. Name it with `aria-label` or `aria-labelledby`.
- The floating panel uses `role="dialog"` with an accessible name from `messages.chooseTime` (`"Choose a time"`). Column buttons are labeled with hours, minutes, or seconds, and the clear button is labeled `"Clear time"`.
- On the closed trigger, `Enter`, `Space`, `ArrowDown`, and `ArrowUp` open the panel. While open, `Enter` on the trigger commits the pending time, `Escape` closes the panel and returns focus to the trigger, and `Tab` steps through the trigger and enabled panel buttons.
