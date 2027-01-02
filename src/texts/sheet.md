A sheet slides up from the bottom of the screen and can be dragged between heights. Use it for filters, sharing or settings that stay close to the page behind them.

Control visibility with `open` and `onOpenChange` (or `defaultOpen`). `snapPoints` lists the heights it can rest at (fractions of the screen such as `0.5`, or pixel numbers), and `activeSnapPoint` / `setActiveSnapPoint` control which one is showing. `handle` shows the grabber bar, `title` puts a title in a bar at the top, and `fadeFromIndex` sets from which snap point the page behind starts dimming.

## Accessibility

- Renders a dialog with focus management and page scroll locking through the shared overlay manager.
- Drags have buttons and keyboard equivalents through `snapPoints`, and <kbd>Esc</kbd> closes a `dismissible` sheet.
