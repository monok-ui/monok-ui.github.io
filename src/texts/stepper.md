In Liquid Glass, `Stepper` is a numeric **stepper** with minus and plus buttons, not a progress tracker for steps in a wizard. Use it for quantities such as guests or copies.

Control it with `value` and `onValueChange`, or start with `defaultValue`. `min`, `max` and `step` bound it, `disabled` turns it off, and `decreaseLabel` / `increaseLabel` replace the button names.

## Accessibility

- Both buttons are real buttons with accessible names and disable themselves at `min` and `max`.
