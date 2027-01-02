Use `Scrollbar` to wrap overflowing content with styled native scrollbars while preserving inertia, keyboard, and touch scrolling. It works well inside [Card](card), [Modal](modal), and [Drawer](drawer).

Constrain the container with `height`, `maxHeight`, `width`, or `maxWidth` (numbers are treated as pixels). Set `direction` to `"vertical"` (default), `"horizontal"`, or `"both"`; the inactive axis is clipped. Customize the thumb with `thumbColor` and `thumbSize` (default `8` px; `0` or negative values hide the scrollbar while keeping scrolling enabled). Set `showTrack` to `true` to show the track background.

## Accessibility

- Sets `tabIndex={0}` on the scroll container so keyboard users can focus it and scroll with arrow keys.
- Pass an `aria-label` (and an appropriate `role`, such as `"region"`) when the scrollable area needs an accessible name.
