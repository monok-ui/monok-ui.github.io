Control visibility with `open` and `onOpenChange` (or `defaultOpen` to manage itself). `title` and `description` name and explain the dialog, `actions` holds the buttons along the bottom (put the primary or most likely button last), and `children` holds anything else in between.

Set `dismissible={false}` when the reader has to answer before going on: <kbd>Esc</kbd> and a press outside then do not close it. For a form with scrolling fields, [Modal](modal) or [Sheet](sheet) often fit better.

## Accessibility

- Uses a real `<dialog>` element with a proper title association, focus trapping and scroll locking through the shared overlay manager.
- Escape and outside presses close it only while `dismissible` is true.
