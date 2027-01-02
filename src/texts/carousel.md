Each direct child of `Carousel` is one slide. Use `defaultActiveIndex` for uncontrolled use, or `activeIndex` together with `onChange` to control the current slide. `loop` (default `true`) wraps from the last slide to the first, and `showArrows` and `showDots` (both `true`) toggle the navigation controls. Arrows and dots only render when there is more than one slide.

Set `autoplay` to advance automatically every `interval` milliseconds (`3000` by default). Hovering pauses autoplay when `pauseOnHover` is true, and keyboard focus inside always pauses it until focus leaves. A Play/Pause button appears whenever `autoplay` is on.

## Accessibility

- The container is a `section` with `role="region"`, `aria-roledescription="carousel"`, and `tabIndex={0}`, labeled by `aria-label` or the default carousel message.
- ArrowLeft and ArrowRight move to the previous or next slide; Home and End jump to the first and last slide.
- Each slide is a `role="group"` with `aria-roledescription="slide"` and a label like `Slide 1 of 3`; inactive slides get `aria-hidden="true"`.
- Previous/next buttons and dot buttons have descriptive `aria-label` text, and the active dot has `aria-current="true"`. The rotation button announces Play or Pause through its label.
