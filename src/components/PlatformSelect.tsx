import { useSyncExternalStore } from 'react';
import { Select } from '@monok-ui/sculpted-solid/react';
import { platforms } from '../lib/platforms';
import { choosePlatform, readPlatform, readPlatformOnServer, subscribeToPlatform } from '../runtime/platform';
import { SiteChrome } from '../runtime/stage';

const items = platforms.map(({ id, name }) => ({ value: id, label: name }));

/** Header selector. Every example, table and paragraph on the site follows it. */
export default function PlatformSelect({ label }: { label?: string }) {
  const platform = useSyncExternalStore(subscribeToPlatform, readPlatform, readPlatformOnServer);

  return (
    <SiteChrome>
      <Select
        className="platform-select"
        label={label}
        aria-label={label ? undefined : 'Platform'}
        align="end"
        items={items}
        value={platform}
        onValueChange={choosePlatform}
      />
    </SiteChrome>
  );
}
