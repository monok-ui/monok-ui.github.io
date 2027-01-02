import { useSyncExternalStore, type CSSProperties, type ReactElement } from 'react';
import { PlusIcon } from 'lucide-react';
import * as island from '@monok-ui/cozy-island/react';
import * as glass from '@monok-ui/liquid-glass/react';
import type { DesignStyle } from '../../lib/designs';
import { readMode, subscribeToMode } from '../../runtime/mode';

const big = { '--mk-glass-control-size': '58px', '--mk-glass-control-font': '21px', '--mk-glass-control-pad': '28px' } as CSSProperties;

/** What stands on the poster of each style. All of it can be used. */
const posters: Record<DesignStyle['id'], (mode: 'light' | 'dark') => ReactElement> = {
  glass: (mode) => (
    <div className="mk-live" data-theme={mode}>
      <div className="mk-row">
        <glass.Button style={big}>Cancel</glass.Button>
        <glass.Button variant="filled" style={big}>Continue</glass.Button>
        <glass.Button aria-label="Add" icon={<PlusIcon aria-hidden />} style={big} />
      </div>
      <div className="mk-slider"><glass.Slider aria-label="Volume" defaultValue={62} /></div>
      <glass.Composer className="mk-wide" attachable defaultValue="Plan a walk on the beach" />
    </div>
  ),
  island: () => (
    <div className="mk-live">
      <div className="mk-row">
        <island.Button type="primary" size="large">Set sail</island.Button>
        <island.Button size="large">Stay a while</island.Button>
        <island.Switch defaultChecked aria-label="Sunny" />
      </div>
      <island.Composer className="mk-wide" attachable placeholder="Ask about the sea" />
    </div>
  ),
};

export function Poster({ id }: { id: DesignStyle['id'] }) {
  const mode = useSyncExternalStore(subscribeToMode, readMode, () => 'light' as const);
  return posters[id](mode);
}
