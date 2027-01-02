`Loading` covers the whole window while work runs. The default `type` is `'snow'`. `type="circle"` closes a circle around a small sailboat, or around nothing when `showBoat` is `false`. Set `active` to `false` to fade it out, and `tip` to show a message in the middle.

`delay` (milliseconds, default `0`) postpones showing the overlay so fast loads do not flash it. `fadeDuration` (seconds, default `0.6`) controls how long the exit fade or circular reveal takes.

## Overlay placement and stacking

The overlay is fixed to the viewport and uses `zIndex` `100` by default, above dialogs and notifications. It blocks the pointer while it is shown, so end it from your own state.

## Accessibility

- The overlay root has `role="status"`.
- Without a `tip`, it includes a visually hidden label from the `loading` message (`"Loading"` by default).
- The snowflakes, vignette, and sailboat scene are decorative and marked `aria-hidden`.
