Use a slider when the rough value matters and the effect is visible right away. Control it with `value` and `onValueChange`, or start with `defaultValue`. `min`, `max` and `step` set the range and increments. Give it a width with `style` so it fits your layout.

## Keyboard

- <kbd>ArrowLeft</kbd> / <kbd>ArrowRight</kbd> and <kbd>ArrowUp</kbd> / <kbd>ArrowDown</kbd> move by one step; <kbd>Home</kbd> and <kbd>End</kbd> jump to `min` and `max`.

## Accessibility

- Built on a native range input underneath, with `aria-valuetext` supported if you want spoken values such as times instead of bare numbers.
