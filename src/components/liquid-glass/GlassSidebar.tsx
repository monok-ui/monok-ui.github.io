import { useLayoutEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import {
  SearchField,
  Select,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from '@monok-ui/liquid-glass/react';
import { ModeSwitch } from './ModeSwitch';
import { getSearchQuery, RAIL_SCROLL_KEY, readScroll, saveScroll, setSearchQuery, subscribeSearchQuery } from './state';

export interface SidebarGroupData {
  title: string;
  items: Array<{ slug: string; name: string; href: string }>;
}

interface GlassSidebarProps {
  groups: SidebarGroupData[];
  /** Component slug, or empty string on the overview page. */
  active: string;
  homeHref: string;
  styles: Array<{ id: string; name: string; home: string }>;
}

export function GlassSidebar({ groups, active, homeHref, styles }: GlassSidebarProps) {
  const query = useSyncExternalStore(subscribeSearchQuery, getSearchQuery, () => '');
  const navRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const scroller = navRef.current?.querySelector<HTMLElement>('.mk-glass-sidebar-content');
    if (!scroller) return;

    const saved = readScroll(RAIL_SCROLL_KEY);
    if (saved !== null) {
      scroller.scrollTop = saved;
    }

    // Ensure the active row is visible after restoring the saved sidebar scroll position.
    const current = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (current) {
      const sBox = scroller.getBoundingClientRect();
      const cBox = current.getBoundingClientRect();
      if (cBox.top < sBox.top || cBox.bottom > sBox.bottom) {
        current.scrollIntoView({ block: 'nearest' });
      }
    }

    const keep = () => saveScroll(RAIL_SCROLL_KEY, scroller.scrollTop);
    scroller.addEventListener('scroll', keep, { passive: true });
    return () => scroller.removeEventListener('scroll', keep);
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
    const home = styles.find((style) => style.id === next)?.home;
    if (home && next !== 'glass') window.location.href = home;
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
              onValueChange={setSearchQuery}
            />
          </div>
        </SidebarHeader>
        <SidebarContent>
          {query.trim() ? null : (
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive={!active} render={<a href={homeHref} />}>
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
        <SidebarFooter>
          <div className="lg-rail-foot">
            <ModeSwitch />
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}
