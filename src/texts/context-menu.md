Wrap any area in `ContextMenu` and give it `items`. An item is `{ label, onSelect?, disabled?, destructive? }`, or `'separator'` for a divider. `aria-label` names the menu and is required.

People often do not discover a right-click menu. Offer the same actions somewhere visible too, for example in a [Menu](menu) or [Toolbar](toolbar).

## Accessibility

- Right-clicking opens the menu at the pointer; pressing <kbd>Shift</kbd> + <kbd>F10</kbd> on a focused area opens it from the keyboard.
- <kbd>Esc</kbd> closes it and returns focus to the area.
