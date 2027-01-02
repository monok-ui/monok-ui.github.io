import { useSyncExternalStore } from 'react';
import { Select } from '@monok-ui/cozy-island/react';
import { platforms } from '../lib/platforms';
import { choosePlatform, readPlatform, readPlatformOnServer, subscribeToPlatform } from '../runtime/platform';

const options = platforms.map(({ id, name }) => ({ key: id, label: name }));

/** Header selector. Examples and tables follow it; styles on this site are for React. */
export default function PlatformSelect({ label }: { label?: string }) {
  const platform = useSyncExternalStore(subscribeToPlatform, readPlatform, readPlatformOnServer);

  return (
    <div className="platform-select mk-island">
      <Select
        aria-label={label ?? 'Platform'}
        options={options}
        value={platform}
        onChange={choosePlatform}
        placement="bottom"
      />
    </div>
  );
}
