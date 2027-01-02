import { useEffect, useMemo, useRef, useState } from 'react';
import {
  SearchField,
  Select,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from '@monok-ui/liquid-glass/react';

export interface SidebarGroupData {
  title: string;
  items: Array<{ slug: string; name: string; href: string }>;
}

interface GlassSidebarProps {
  groups: SidebarGroupData[];
  active: string;
  homeHref: string;
  styles: Array<{ id: string; name: string }>;
}

export function GlassSidebar({ groups, active, homeHref, styles }: GlassSidebarProps) {
  const [query, setQuery] = useState('');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    navRef.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'center' });
  }, [active]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return groups;
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.name.toLowerCase().includes(needle)),
      }))
      .filter((group) => group.items.length > 0);
  }, [groups, query]);

  const styleItems = useMemo(() => styles.map((style) => ({ value: style.id, label: style.name })), [styles]);

  const handleStyleChange = (next: string) => {
    if (next === 'island') {
      window.location.href = '/market/?design=island';
    }
  };

  return (
    <SidebarProvider shortcut={false} breakpoint={0} style={{ height: '100%', minHeight: 0 }}>
      <Sidebar ref={navRef} aria-label="Components" collapsible="none">
        <SidebarHeader>
          <div className="lg-rail-head">
            <Select
              aria-label="Style"
              value="glass"
              onValueChange={handleStyleChange}
              items={styleItems}
              style={{ width: '100%' }}
            />
            <SearchField
              aria-label="Find a component"
              placeholder="Find a component"
              value={query}
              onValueChange={setQuery}
            />
          </div>
        </SidebarHeader>
        <SidebarContent>
          {query.trim() ? null : (
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton render={<a href={homeHref} />}>
                      <span>Overview</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}
          {filtered.map((group) => (
            <SidebarGroup key={group.title}>
              <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.slug}>
                      <SidebarMenuButton isActive={item.slug === active} render={<a href={item.href} />}>
                        <span>{item.name}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
