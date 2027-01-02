Use `Rate` to pick a numeric score or display a read-only star rating. For general completion bars, use [Progress](progress).

Control the value with `value` and `onChange`, or start with `defaultValue`. Set `count` to change the number of stars (default `5`), and `size` to `"small"`, `"middle"`, or `"large"`. Fractional or out-of-range values are rounded and clamped to whole stars in the range `0` to `count`.

## Clearing and read-only mode

With `allowClear` (enabled by default), clicking the currently selected star again clears the rating and calls `onChange(0)`. Hovering previews the score before clicking, and increasing the rating plays a short pop animation. Set `readonly` to show a non-interactive score.

## Accessibility

- The container uses `role="radiogroup"` with `aria-label` defaulting to `messages.rating` (`"Rating"`). You can override it with `aria-label` because extra `div` attributes are forwarded.
- Each star is a native radio `input` labeled with `messages.stars(n)` (for example `"1 star"` or `"3 stars"`). When `readonly` is true, `aria-readonly` is set on the group and the inputs are `disabled`.
- When interactive, only the selected star (or the first star when the rating is `0`) has `tabIndex` set to `0`. `ArrowRight` and `ArrowUp` increase by one, `ArrowLeft` and `ArrowDown` decrease by one (minimum `1`, swapping left and right in right-to-left layout), `Home` selects `1`, and `End` selects `count`.
