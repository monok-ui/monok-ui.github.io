import { Time } from '@monok-ui/cozy-island/react';

export default function Example() {
  return (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
      <Time aria-label="Local time" />
      <Time variant="stacked" weekdayFormat="ddd" aria-label="Local time, stacked" />
    </div>
  );
}
