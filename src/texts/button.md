`Button` uses `onClick` like a native button. Give each view one `type="primary"` button; `default` is the everyday choice, `dashed`, `text` and `link` sit further back, and `ghost` removes the fill. `danger` marks an action that cannot be undone. `icon` puts an icon before the label, `block` stretches the button to the width of its container, and `htmlType` sets the native `type` (`button` by default, so use `htmlType="submit"` to submit a form).

## Loading

Pass `loading` while work runs, for example from your own state. The button shows a spinner and stops taking presses until `loading` is false again. It does not manage a promise for you.

## Accessibility

- A button with only an icon needs an `aria-label`.
- While `loading`, the button sets `aria-busy` and stays disabled.
