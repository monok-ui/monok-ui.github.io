Use `Typewriter` to reveal short text progressively while keeping nested element structure, line breaks, and inline styles intact. It adds no outer wrapper element. [Modal](modal) uses it internally when its `typewriter` prop is enabled.

Adjust the delay per character in milliseconds with `speed` (default `90`). Change the `trigger` value to restart playback from the beginning, and pass `onDone` to run code when the full text has been shown. Set `autoPlay` to `false` to display all content immediately without animating.

## How text is counted

`Typewriter` walks `children` recursively, sums the lengths of string and number nodes, and clones React elements with truncated children until the counter reaches the end. Avoid wrapping interactive inputs inside an animated `Typewriter`, because nodes after the current character position are omitted until typing reaches them.

## Accessibility

- Renders no wrapper element, ARIA live region, or keyboard controls. Avoid using it for urgent announcements or content that readers must inspect immediately.
