Pass an array of `items` to build the menu. Each entry is either an object with `label` and optional `icon`, `onSelect`, `destructive`, and `disabled`, or the string `"separator"` to draw a dividing line. When any item has an `icon`, every row keeps the icon column so labels line up.

The trigger uses an ellipsis icon by default; pass `icon` to replace it. Set `align` to `"start"` or `"end"` (the default) to choose which edge of the trigger the menu lines up with. In right-to-left text, `"end"` is the left edge.

## Placement

The menu opens in place rather than in a portal, so an ancestor with `overflow: hidden` cuts it off. If there is little room below the trigger and more room above it, the menu opens upward instead.

## Accessibility

- `aria-label` is required and names both the trigger button (`aria-haspopup="menu"`, `aria-expanded`) and the menu (`role="menu"`).
- Action rows use `role="menuitem"`, separators use `role="separator"`, and icons are hidden with `aria-hidden`.
- Opening the menu focuses the first enabled item. ArrowDown, ArrowUp, Home, and End move between enabled items and wrap around; typing a name jumps to the matching row, and repeating one letter cycles through matches.
- Escape closes the menu and returns focus to the trigger, while Tab closes it without returning focus. Choosing an item closes the menu, returns focus to the trigger, and calls `onSelect`.
