Pass `columns` and `dataSource`, and give each record a key field named by `rowKey` (`'key'` by default). In each column, `dataIndex` names the field to read and `render` draws a custom cell, such as a [Tag](tag).

`striped` tints every second row, `showHeader={false}` hides the header, `pagination` sets page size options or `false` to turn paging off, and `scroll` bounds a wide or tall table. `onRow` returns handlers for a row.

## Accessibility

- `Table` renders a real `<table>` with header cells.
- Wide tables scroll inside their own area, so the page itself does not move sideways.
