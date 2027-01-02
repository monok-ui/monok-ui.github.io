Use `Calendar` to display a full 6-week month grid with events. For a compact form field that opens in a floating panel, use [DatePicker](date-picker).

Control the selected date with `value` and `onChange`, or start with `defaultValue`. Control the visible month with `panelValue` and `onPanelChange` (or `defaultPanelValue`). Month, year, and `Today` controls sit in the header.

## Events and scaling

Pass `events` as objects with `title`, `start`, optional `end`, optional `color` (`"teal"`, `"amber"`, `"coral"`, `"green"`, or `"purple"`), and optional `showTime`. Multi-day events split across weeks and collapse past two rows per cell into a `+N` counter. Pass a new array whenever events change.

Set `draggableEvents` to let users drag across dates with the primary mouse button and handle the range in `onEventCreate`. The grid scales row heights and event bar offsets from `width` or the container width measured with `ResizeObserver`, clamped between 0.6 and 2 times the 750 px baseline.

## Accessibility

- The calendar grid uses a `table` with `role="grid"`, `role="columnheader"` weekday headers, and `role="gridcell"` day cells. Name it with `aria-label` or `aria-labelledby`.
- Each cell sets `aria-selected` when selected and starts its `aria-label` with the visible day number followed by the date and event titles. Header navigation buttons are labeled for previous and next year and month.
- Only one cell has `tabIndex` set to `0` (roving tabindex). `ArrowLeft` and `ArrowRight` move by a day (swapping in right-to-left layout), `ArrowUp` and `ArrowDown` move by a week, `PageUp` and `PageDown` change months, and `Enter` or `Space` selects the focused cell.
