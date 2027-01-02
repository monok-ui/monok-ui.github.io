Use `RadioGroup` for two to six options that people should compare. For a longer list, use [Select](select).

Pass `items` with `value` and `label`, and control the selection with `value` and `onValueChange`, or start with `defaultValue`. `orientation` lays the choices out vertically (default) or horizontally, `disabled` disables the whole group, and `name` puts its value in form data.

## Keyboard

- <kbd>ArrowDown</kbd> / <kbd>ArrowRight</kbd> and <kbd>ArrowUp</kbd> / <kbd>ArrowLeft</kbd> move to the next or previous choice.

## Accessibility

- Uses `role="radiogroup"` and `role="radio"` with `aria-checked`. Name the group with `aria-label` or `aria-labelledby`.
