`CountUp` animates from `start` (`0` by default) to `end` over `duration` seconds (`2` by default). `isCounting` defaults to `false`, so set it to `true` (or toggle it) to start; switching it to `false` pauses at the current value and switching it back to `true` resumes. Pass `duration={0}` to jump straight to the target.

Use `decimalPlaces`, `decimalSeparator`, and `thousandsSeparator` to format the number, or pass `formatter` to override them. `prefix` and `suffix` render before and after the number, and `easing` accepts a named curve or a custom function.

## Custom rendering and celebration

Pass a function as `children` to receive `{ value, reset }` and render the number yourself; keep focusable controls outside the plate. `celebrate={true}` plays rings and sparkles when counting finishes, and `celebrate={{ text: 'Goal!' }}` also pops a sticker. `onComplete` can return `{ shouldRepeat: true, delay, newStartAt }` to replay the count.

## Accessibility

- The outer element has `role="status"`.
- The visual number plate and celebration effects are `aria-hidden="true"`.
- A visually hidden span holds the formatted value only after counting settles, so screen readers announce the final value once rather than every frame. Its default text uses the numeric formatting, not `formatter`.
