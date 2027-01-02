Use `Collapse` for a single expandable question-and-answer card. For switching between sibling panels where only one is active, use [Tabs](tabs).

Pass `question` for the button heading and `answer` for the body content. State is uncontrolled: use `defaultExpanded` (default `false`) to start open, and `disabled` to prevent toggling.

## Accessibility

- The header is a native `button` with `type="button"`, `aria-expanded`, and `aria-controls` pointing to the answer panel.
- The answer panel uses `role="region"` and `aria-labelledby` pointing back to the header button.
- A folded answer is out of reach for Tab and screen readers.
- The expand indicator and trailing icon are hidden from assistive technology with `aria-hidden`.
