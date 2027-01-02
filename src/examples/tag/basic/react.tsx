import { useState } from 'react';
import { Tag } from '@monok-ui/cozy-island/react';

const INITIAL = ['Design', 'Research', 'Priority'];

export default function Example() {
  const [labels, setLabels] = useState(INITIAL);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      <Tag color="app-green">Done</Tag>
      <Tag variant="solid" color="app-blue" size="small">
        v2.4
      </Tag>
      <Tag variant="outlined" color="app-orange">
        Draft
      </Tag>
      {labels.map((label) => (
        <Tag
          key={label}
          variant="dashed"
          color="app-pink"
          closable
          onClose={() => setLabels(labels.filter((item) => item !== label))}
        >
          {label}
        </Tag>
      ))}
    </div>
  );
}
