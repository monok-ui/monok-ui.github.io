`onSend` gets the text and the files, and the field is cleared. While `busy`, the next message can be typed but not sent, and the button stops the answer when `onStop` is set.

`attachable` lets the reader choose, drop and paste files. `accept`, `maxFiles` and `maxFileSize` turn others away with a reason. Nothing is uploaded: what happens to a file is up to you.

The field grows with its text up to `maxRows` lines. `tools` and `trailing` take your own controls, such as a choice of models.

## Accessibility

- Enter sends and Shift with Enter starts a new line. `submitKey="mod-enter"` sends with Ctrl or Command and Enter.
- Enter that confirms a word of an input method never sends.
- Escape stops an answer while it is being written.
