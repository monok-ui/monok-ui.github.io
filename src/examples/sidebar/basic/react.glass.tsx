import { useState } from 'react';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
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
  return (
    <div style={{ height: 360, width: '100%', maxWidth: 640, overflow: 'hidden', borderRadius: 14, border: '1px solid color-mix(in srgb, currentColor 14%, transparent)' }}>
      <SidebarProvider breakpoint={480} shortcut={false} style={{ height: '100%', minHeight: 0 }}>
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
        <SidebarInset style={{ padding: 24 }}>
          <p style={{ margin: 0 }}>Showing {rows.find((row) => row.value === page)?.label ?? 'Home'}.</p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
