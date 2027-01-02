Pass `percent` from `0` to `100` for a determinate bar. `wave` animates a wave fill, `size` sets the thickness, and `tone` colors the fill from the palette (`'pink'`, `'blue'`, `'green'` and so on). `infoFormat` replaces the percentage text at the end of the bar.

## Accessibility

- Pass `aria-label` or `aria-labelledby` so screen readers know what is progressing.
- Use a custom `infoFormat` when the raw percentage is not what people care about.
