Liquid Glass builds a sidebar from composable parts inside `SidebarProvider`, rather than one props object. `SidebarProvider` holds whether the panel is open (`open`, `defaultOpen`, `onOpenChange`), the keyboard `shortcut` (held with ⌘ or Ctrl) and the `breakpoint` in pixels below which the sidebar floats over the content instead of sitting beside it.

Put `Sidebar` (with `value` and `onValueChange` for the selected row) beside your page content — `SidebarInset` or your own element. Inside `Sidebar`, use `SidebarHeader`, `SidebarTrigger`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupContent`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton` and `SidebarMenuAction`.

## Accessibility

- Use `SidebarMenuButton` with a `value` so the open row is announced as current, and keep a `SidebarTrigger` reachable for keyboard and screen reader users.
- Name the navigation landmark on `Sidebar` with `aria-label`.
