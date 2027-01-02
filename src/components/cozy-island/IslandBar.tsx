import { useState, useSyncExternalStore } from 'react';
import { MenuIcon, MoonIcon, SunIcon } from 'lucide-react';
import { Button, Drawer, Select, Switch } from '@monok-ui/cozy-island/react';
import { chooseMode, readMode, subscribeToMode } from '../../runtime/mode';

interface Link {
  title: string;
  href: string;
}

interface IslandBarProps {
  home: string;
  links: Link[];
  groups: Array<{ title: string; items: Link[] }>;
  /** The address of this page. */
  current: string;
}

/** Day turns into night once the picture of the night is there. */
async function turn(next: 'light' | 'dark') {
  const scene = document.querySelector<HTMLImageElement>(`.ci-scene .ci-${next}`);
  if (scene) {
    scene.loading = 'eager';
    await Promise.race([scene.decode().catch(() => {}), new Promise((done) => setTimeout(done, 700))]);
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !document.startViewTransition) chooseMode(next);
  else document.startViewTransition(() => chooseMode(next));
}

/** The bar over the scene: where to go, a component to find, and day or night. */
export function IslandBar({ home, links, groups, current }: IslandBarProps) {
  const [open, setOpen] = useState(false);
  const mode = useSyncExternalStore(subscribeToMode, readMode, () => 'light' as const);
  const options = groups.flatMap(({ items }) => items.map(({ title, href }) => ({ key: href, label: title })));
  const go = (href: string) => {
    if (href) window.location.assign(href);
  };

  return (
    <header className="ci-bar">
      <a className="ci-home" href={home}>
        Cozy Island
      </a>
      <nav className="ci-links" aria-label="Site">
        {links.map(({ title, href }) => (
          <a key={href} href={href}>
            {title}
          </a>
        ))}
      </nav>
      <div className="ci-find">
        <Select showSearch aria-label="Find a component" placeholder="Find a component" notFoundContent="Nothing matches" options={options} value="" onChange={go} />
      </div>
      <Switch
        aria-label="Daylight"
        checked={mode === 'light'}
        onChange={(day) => void turn(day ? 'light' : 'dark')}
        checkedChildren={<SunIcon size={13} aria-hidden />}
        unCheckedChildren={<MoonIcon size={13} aria-hidden />}
      />
      <div className="ci-menu">
        <Button aria-label="Open menu" icon={<MenuIcon size={18} aria-hidden />} onClick={() => setOpen(true)} />
        <Drawer open={open} onClose={() => setOpen(false)} placement="right" title="Cozy Island" width="min(340px, 100vw)" pushBackground={false}>
          <nav className="ci-menu-links" aria-label="All pages">
            {[{ title: 'Site', items: [{ title: 'All components', href: home }, ...links] }, ...groups].map(({ title, items }) => (
              <section key={title}>
                <h3>{title}</h3>
                {items.map((item) => (
                  <a key={item.href} href={item.href} aria-current={item.href === current ? 'page' : undefined}>
                    {item.title}
                  </a>
                ))}
              </section>
            ))}
          </nav>
        </Drawer>
      </div>
    </header>
  );
}
