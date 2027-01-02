Use it to filter a list or run a search. It is built on Liquid Glass's [Input](input) with a search icon and a clear button that appears once there is text.

Pass `value` and `onChange` (or `defaultValue`) and handle the form's `onSubmit` or `onChange` for your search. Name it with `aria-label`.

## Accessibility

- Uses `type="search"`, which browsers expose as a search box.
- The clear button has its own accessible label.
