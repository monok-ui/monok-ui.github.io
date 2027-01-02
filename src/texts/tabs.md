Each entry in `items` has a `key`, a `label` for the tab and `children` for the panel. `defaultActiveKey` sets the first open tab, or control it with `activeKey` and `onChange`. `shadow` adds a small shadow under the active tab.

## Accessibility

- The list uses tab semantics and links each tab to its panel.
- Pass `aria-label` when the tablist needs its own name.
