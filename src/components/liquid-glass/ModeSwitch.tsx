import { useSyncExternalStore } from 'react';
import { SegmentedControl } from '@monok-ui/liquid-glass/react';
import { chooseMode, readMode, subscribeToMode } from '../../runtime/mode';

const items = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

/** Light or dark for the whole site. The choice is kept, like the one made in the header of the other pages. */
export function ModeSwitch() {
  const mode = useSyncExternalStore(subscribeToMode, readMode, () => 'light' as const);
  return <SegmentedControl aria-label="Appearance" items={items} value={mode} onValueChange={(next) => chooseMode(next as 'light' | 'dark')} />;
}
