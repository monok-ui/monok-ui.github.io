`from` is `user` or `assistant`. The content is up to you: plain text, a [Markdown](markdown), a [Reasoning](reasoning), a [ToolCall](tool-call), or several of them.

Use `pending` until the first words arrive. `error` keeps what had arrived and says what went wrong below it, and `onRetry` adds a button to try again. With `onEdit` the reader can change a question; pass `text` too when the message holds more than text.

## Accessibility

- Each message is an `article` with the name of who wrote it.
- While a message is edited, Enter saves it and Escape gives up. Enter that confirms a word of an input method does neither.
