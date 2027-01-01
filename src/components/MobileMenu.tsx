import { Dialog } from '@monok-ui/sculpted-solid/react';
import type { Section } from '../lib/site';
import { SiteChrome } from '../runtime/stage';
import DesignSelect from './DesignSelect';
import PlatformSelect from './PlatformSelect';
import Search from './Search';

export default function MobileMenu({ sections, current }: { sections: Section[]; current: string }) {
  return (
    <SiteChrome>
      <Dialog
        presentation="sheet"
        title="Menu"
        trigger={
          <button type="button" className="icon-button" aria-label="Open menu">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 8h14M4 14h14" />
            </svg>
          </button>
        }
      >
        {({ close }) => (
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
                        onClick={close}
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        )}
      </Dialog>
    </SiteChrome>
  );
}
