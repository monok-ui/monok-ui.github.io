Use `ScrollArea` when content scrolls behind bars placed over the top or bottom edges. `className` and `style` apply to the outer wrapper to size the area; every other attribute and `ref` go to the scrolling `div` inside.

## Edge depths

Set `bar` to the depth of what lies over the top edge, as a pixel number or CSS length string. Content starts below that depth and blurs and fades as it scrolls behind it; without `bar`, it softens at the top edge alone. Set `foot` to the depth of what lies over the bottom edge so content ends above it and softens as it scrolls down behind it.

## Accessibility

- The edge fade overlays and the separate scrollbar element are hidden from assistive technology with `aria-hidden`, and keyboard focus skips the separate scrollbar.
- When nothing inside can be focused, pass `tabIndex={0}` with `role="region"` and an `aria-label`, so that the keyboard can scroll it. These attributes go to the scrolling `div`.
