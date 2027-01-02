`status` says where it is: `preparing`, `approval`, `running`, `done`, `error` or `denied`. `input` and `output` can be any value and are shown as JSON. Pass `children` to show the result your own way.

With `approval`, `onApprove` and `onDeny` the reader decides. What the tool will get is always shown then, because nobody should allow what they cannot see. Run the tool only after `onApprove`.

## Accessibility

- The status is always a word, never only a color.
- A question to the reader and an error are announced.
- After a decision the focus moves to the heading and is not lost.
