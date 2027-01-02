import { useState } from 'react';
import { Button, Drawer } from '@monok-ui/cozy-island/react';
import type { Section } from '../lib/site';
import DesignSelect from './DesignSelect';
import PlatformSelect from './PlatformSelect';
import Search from './Search';

export default function MobileMenu({ sections, current }: { sections: Section[]; current: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="icon-button" aria-label="Open menu" onClick={() => setOpen(true)}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 8h14M4 14h14" />
        </svg>
      </button>
      <Drawer open={open} onClose={() => setOpen(false)} placement="right" title="Menu" pushBackground={false}>
        <nav className="menu-links" aria-label="All pages">
          <Search />
          <DesignSelect label="Design style" />
          <PlatformSelect label="Platform" />
          {sections.map((section) => (
            <div key={section.href}>
              <h3>{section.title}</h3>
              <ul>
                {section.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={item.href === current ? 'page' : undefined}
                      data-only={item.platforms?.join(' ')}
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Drawer>
    </>
  );
}
