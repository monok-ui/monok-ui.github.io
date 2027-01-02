import { useSyncExternalStore } from 'react';
import { Select } from '@monok-ui/cozy-island/react';
import { designs } from '../lib/designs';
import { chooseDesign, readDesign, readDesignOnServer, subscribeToDesign } from '../runtime/design';

const options = designs.map(({ id, name }) => ({ key: id, label: name }));

/** Header style selector. Every live demo on the site follows it. */
export default function DesignSelect({ label }: { label?: string }) {
  const design = useSyncExternalStore(subscribeToDesign, readDesign, readDesignOnServer);

  return (
    <div className="design-select mk-island">
      <Select
        aria-label={label ?? 'Design style'}
        options={options}
        value={design}
        onChange={chooseDesign}
        placement="bottom"
      />
    </div>
  );
}
