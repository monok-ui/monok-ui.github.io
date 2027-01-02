Give it `total` items and `pageSize`, and it works out the pages. It does not cut your list, so show the right slice of data yourself. Control the page with `current` and `onChange(page, pageSize)`, or start with `defaultCurrent`.

`showSizeChanger` lets readers change how many items a page holds, `showTotal` shows the count, and `size="small"` makes a compact bar.

## Accessibility

- Current page is marked with `aria-current`.
- Keep the bar in a `<nav aria-label="Pagination">` when it is the main paging control of a page.
