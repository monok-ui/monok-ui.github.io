`Time` displays the current local hours and minutes together with the weekday and date, updating every second. `variant="default"` puts the weekday and the date in a small label below the clock. `variant="stacked"` draws a line under the clock and sets the date larger.

`weekdayFormat` (default `'dddd'`) and `dateFormat` (default `'MMM D'`) use dayjs format tokens, and `locale` changes the language of day and month names (`'en'` by default).

## Client-side clock start

To avoid server and client hydration mismatches, `Time` renders `--:--` until its effect runs on the client. There is no prop for a fixed time value; use [Countdown](countdown) for a deadline.

## Accessibility

- The root has `role="timer"` and `aria-live="off"`, so minute changes do not interrupt screen readers.
- The separator dot in the default layout and the divider line in `stacked` are `aria-hidden="true"`.
