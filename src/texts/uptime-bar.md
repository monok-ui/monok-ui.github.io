`UptimeBar` draws a row of bars from `items`, the oldest first. Each item needs `status` (`'operational'`, `'degraded'`, `'outage'`, `'maintenance'`, or `'unknown'`) and can include `key`, `label`, `description`, `color`, `tooltip`, or `ariaLabel`.

Set `startLabel`, `endLabel`, and `summary` for the row below the bars (for example `90 days ago`, `today`, and `99.92% uptime`). Tooltips appear on hover or focus when `tooltip` is true (the default); customize them with `tooltipRender` or per-item `tooltip`, or rename statuses with `statusLabels`. Use `onItemClick` for click or keyboard activation and `onActiveChange` to track the highlighted slot. Pass `emptyText` for what to show when `items` is empty.

## Keyboard navigation

Each status bar is a button. Only one bar is in the tab order at a time (roving tabindex). ArrowLeft and ArrowRight move focus between bars, Home and End jump to the ends, and Escape dismisses the active tooltip.

## Accessibility

- The root is `role="group"` with `aria-label` defaulting to `statusHistory` (`"Status history"`), or linked via `aria-labelledby`.
- Each bar's `aria-label` is composed from its label, status text, and description unless `item.ariaLabel` is set, and the active bar links to its tooltip with `aria-describedby`.
- Built-in status and empty labels come from `messages` and can be overridden.
