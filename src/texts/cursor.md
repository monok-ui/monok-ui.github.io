Use `Cursor` to wrap a section or page with a custom inline SVG cursor. It wraps its `children` in a `div` and falls back to the browser `default` cursor if needed.

Choose between `type="default"` (rounded pointer arrow) and `type="raindrop"` (blue droplet). With `type="default"`, text selection (`::selection`) inside the region also switches to a warm yellow highlight with dark text; `type="raindrop"` resets selection colors to system defaults.

## Force and scoped modes

By default, `forceAll` is `true`, so the custom cursor overrides all descendants including links and buttons. Set `forceAll={false}` to apply the custom cursor only to the container itself while restoring `auto` on regular descendants, `pointer` on interactive controls such as links and buttons, and `text` on text inputs.

## Accessibility

- Renders a plain `div` without adding roles or keyboard handlers.
- Setting `forceAll={false}` preserves standard pointer and text cursor cues on interactive elements and inputs.
