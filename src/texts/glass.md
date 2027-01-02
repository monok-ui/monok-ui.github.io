Use `Glass` for custom surfaces that float above the content, not for the content itself. Other Liquid Glass controls already use glass, so do not wrap them in `Glass`. Its shape follows its CSS `border-radius`.

Set `interactive` so the surface lights up under the pointer, grows on press, and flexes after a drag. Pass a CSS color to `tint` to color the glass.

## Variants

Leave `variant` unset for the default glass that other Liquid Glass controls use. Set `variant="regular"` to frost what is behind it so text stays readable over any background. Set `variant="clear"` over pictures or video with bold content on top, so what sits behind it shows through with light softening and bending at the rim.

## Pictures behind it

Mark pictures or media containers behind the glass with `data-mk-glass-backdrop` so they bend in every browser. Without the mark, only Chromium bends the live page, and other browsers frost it instead. Set `data-mk-glass-refraction="off"` on any ancestor to turn bending off.

## Accessibility

- `Glass` renders a plain `div` with no built-in role, accessible name, or keyboard action.
- `interactive` adds press feedback only; it does not make the element focusable or clickable on its own.
- If the surface acts as a button or link, place a native control inside it or add the right role, focus handling, and label yourself.
