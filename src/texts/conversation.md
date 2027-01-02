Put [Message](message) elements inside and a [Composer](composer) in `footer`. It fills the height it is given, so its parent needs one.

It stays at the end while an answer grows. As soon as the reader scrolls up it lets go, and a button leads back to the latest message.

Nothing here knows a model. Keep the messages in your own state, add to the last one as text arrives, and set `busy` until it is complete.

## Accessibility

- The messages are a `log`. With `busy`, screen readers wait for the whole answer before they read it out.
- The list takes the focus, so the keyboard can scroll it.
- With reduced motion it jumps to the end and does not glide there.
