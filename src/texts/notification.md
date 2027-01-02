`Notification` shows a message at the edge of the screen and leaves on its own. Call `Notification.success(...)`, `Notification.error(...)`, `Notification.info(...)` or `Notification.warning(...)` with `{ message, description }` from any event handler, or `useNotification()` to get an API tied to your own position.

Pass `duration` in seconds (default `4.5`); `duration: 0` keeps the notification on screen until someone closes it. `position` picks a corner such as `topRight` or `bottomLeft`.

## Accessibility

- Keep messages short enough to read before they leave, or set `duration: 0` for anything important.
