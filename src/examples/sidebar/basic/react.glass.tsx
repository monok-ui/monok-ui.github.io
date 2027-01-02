import { useState } from 'react';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarProvider, SidebarTrigger,
} from '@monok-ui/liquid-glass/react';
import { Clock, Disc3, Home, Radio } from 'lucide-react';

const rows = [
  { value: 'home', label: 'Home', icon: <Home size={16} aria-hidden /> },
  { value: 'radio', label: 'Radio', icon: <Radio size={16} aria-hidden /> },
  { value: 'recent', label: 'Recently Added', icon: <Clock size={16} aria-hidden /> },
  { value: 'albums', label: 'Albums', icon: <Disc3 size={16} aria-hidden /> },
];

export default function Example() {
  const [page, setPage] = useState<string | null>('home');
  const [open, setOpen] = useState(true);
  return (
    <div style={{ height: 360, width: '100%', maxWidth: 640, overflow: 'hidden', borderRadius: 14, border: '1px solid color-mix(in srgb, currentColor 14%, transparent)' }}>
      <SidebarProvider open={open} onOpenChange={setOpen} breakpoint={360} shortcut={false} style={{ height: '100%', minHeight: 0 }}>
        <Sidebar aria-label="Music" value={page} onValueChange={setPage}>
          <SidebarHeader>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Library</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {rows.map((row) => (
                    <SidebarMenuItem key={row.value}>
                      <SidebarMenuButton value={row.value}>
                        {row.icon}
                        <span>{row.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        {/* The panel floats over the page, so the page keeps its text clear of it. */}
        <div style={{ flex: 1, padding: 24, paddingInlineStart: open ? 268 : 64, transition: 'padding 0.35s' }}>
          <p style={{ margin: 0 }}>Showing {rows.find((row) => row.value === page)?.label ?? 'Home'}.</p>
        </div>
      </SidebarProvider>
    </div>
  );
}
