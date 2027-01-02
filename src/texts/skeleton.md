Wrap content in `Skeleton` with `loading` set while it loads; when `loading` is false, `children` render directly. `variant` picks the shape (`text`, `paragraph`, `circle`, `rect`, `button` and input-like presets), `rows` and `rowWidths` shape paragraphs, and `width` / `height` (or `widthValue` / `heightValue`) size single shapes. `active` turns the shimmer on.

Cozy Island also exports `Skeleton.Button` and `Skeleton.Input` for matching common controls.

## Accessibility

- Skeletons are decorative. Put `aria-busy="true"` on the container that is loading so screen readers know content is on the way.
