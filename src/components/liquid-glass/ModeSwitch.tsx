import { useSyncExternalStore } from 'react';
import { SegmentedControl } from '@monok-ui/liquid-glass/react';
import { readMode, subscribeToMode } from '../../runtime/design';

const items = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

/** Light or dark for the whole site. The choice is kept, like the one made in the header of the other pages. */
export function ModeSwitch() {
  const mode = useSyncExternalStore(subscribeToMode, readMode, () => 'light' as const);
  const choose = (next: string) => {
    document.documentElement.setAttribute('data-mk-mode', next);
    try {
      localStorage.setItem('monok-mode', next);
    } catch {
      // Private windows can block storage. The choice then lasts for this page.
    }
  };
  return <SegmentedControl aria-label="Appearance" items={items} value={mode} onValueChange={choose} />;
}
