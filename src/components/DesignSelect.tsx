import { useSyncExternalStore } from 'react';
import { Select } from '@monok-ui/sculpted-solid/react';
import { designs } from '../lib/designs';
import { chooseDesign, readDesign, readDesignOnServer, subscribeToDesign } from '../runtime/design';
import { SiteChrome } from '../runtime/stage';

const items = designs.map(({ id, name }) => ({ value: id, label: name }));

/** Header style selector. Every live demo on the site follows it. */
export default function DesignSelect({ label }: { label?: string }) {
  const design = useSyncExternalStore(subscribeToDesign, readDesign, readDesignOnServer);

  return (
    <SiteChrome>
      <Select
        className="design-select"
        label={label}
        aria-label={label ? undefined : 'Design style'}
        align="end"
        items={items}
        value={design}
        onValueChange={chooseDesign}
      />
    </SiteChrome>
  );
}
