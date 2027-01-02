Keep it to one or two words, or pass a number. Wrap another element in `children` to pin the badge to its corner, or leave `children` out for a standalone pill. `overflowCount` caps large numbers (default `99`), and `dot` shows a small dot without a number. `color` uses the same palette as [Tag](tag).

## Accessibility

Screen readers read the text and not the color: write "Failed", not only a red "3". Standalone badges without `children` have no accessible name of their own, so pair them with nearby text when they report a status.
