Use `Modal` for forms and longer content that may need to scroll beneath a header. For a single question or confirmation, use [Dialog](dialog).

Control it with `open` and `onOpenChange`, or let it manage itself with `defaultOpen`. The `title`, `action`, and `footer` props build the top bar and bottom row; `closeButton` shows the close button unless set to `false`, and `closeLabel` names it (default `"Close"`). Set `size` to `"sm"` (28 px), `"md"` (32 px), or `"lg"` (40 px) to size every `Button`, `Input`, `Select`, `Stepper`, `SegmentedControl`, and `Combobox` inside that does not set its own `size`.

## Building from parts

Instead of using `title`, `action`, and `footer`, you can compose the modal with `ModalHeader`, `ModalTitle`, `ModalAction`, `ModalClose`, `ModalBody`, and `ModalFooter`. Passing `ModalHeader`, `ModalBody`, or `ModalFooter` as a child replaces the section that the props would create.

`ModalClose` renders the corner close cross when empty, or a labeled button when given children or an `icon`. Clicking it closes the modal unless `event.preventDefault()` is called.

## Accessibility

- While open, the modal renders a `dialog` element with `aria-modal="true"` at the end of `document.body`, carrying over the surrounding `data-theme` and text direction.
- `title` or `ModalTitle` names the modal through `aria-labelledby`, unless you pass `aria-label`.
- Focus moves to an element with `autofocus`, or to the first enabled focusable control inside the modal (otherwise the `dialog` itself). Focus stays inside and the page behind it cannot scroll.
- Escape and a press outside ask to close when `dismissible` is `true` (the default). The close button always asks to close.
