Pass it to `actions` of a [Message](message). Each button shows only when you pass what it needs: `text` to copy, `onRegenerate` to ask again, `onFeedbackChange` or `defaultFeedback` to rate, and `branch` when there are several answers to one question.

`disabled` rests what would change the conversation while an answer is being written. Copying and rating still work.

## Accessibility

- Every button has a name and a tooltip, and the chosen rating is a pressed button.
- Copying, and which answer is shown, are announced.
