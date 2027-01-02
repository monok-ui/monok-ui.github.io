`BackTop` renders a rocket button that scrolls a page or scrollable container back to the top. It becomes visible only after the scroll position passes `visibilityHeight` pixels (`400` by default).

By default it listens to `window` scrolling. For a scrolling panel, pass `target={() => element}` returning that element and make sure the panel has its own overflow scrolling.

## Animation and timing

`duration` sets the scroll animation length in milliseconds (`300` by default). Scrolling uses a quadratic ease-in-out curve driven by `requestAnimationFrame`.

## Accessibility

- It has `role="button"`. While it is hidden, neither Tab nor a screen reader reaches it.
- It has `aria-label` from the `backToTop` message (`"Back to top"` by default), replaceable with `messages`.
- Enter and Space activate it when focused.
