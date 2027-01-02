`Countdown` counts down to `value`, a timestamp in milliseconds or a `Date`. `format` defaults to `'HH:mm:ss'` and supports the `DD`, `HH`, `mm`, and `ss` tokens; other characters render as separators. Use `prefix` to put text or an icon before the timer.

`reminder={true}` turns digits and borders orange at 60 seconds and red at 10 seconds; pass an array of `{ seconds, color }` rules to set your own thresholds (the smallest matching threshold wins). `shake` enables shake reminders: pass `true` or a number of seconds remaining when shaking should start.

## Completion and callbacks

`onChange` receives remaining milliseconds as they update, and `onFinish` runs once when the countdown reaches zero. Because a `Date` recreated on every render would reset internal tracking, pass a stable timestamp or memoized `Date` for a fixed deadline.

## Accessibility

- The root has `role="timer"` and `aria-live="off"`, so updates are not announced continuously.
- The rolling digit display is `aria-hidden="true"`, while a visually hidden span exposes a plain text reading of the remaining time (such as `00:01:30`).
- Before mounting on the client, a placeholder matching the format length is shown to avoid hydration mismatches.
