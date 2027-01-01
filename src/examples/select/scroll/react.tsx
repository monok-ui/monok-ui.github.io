import { Select } from '@monok-ui/sculpted-solid/react';

const zones = ['Auckland', 'Berlin', 'Chicago', 'Dubai', 'Lima', 'Lagos', 'Oslo', 'Seoul', 'Tokyo'].map(
  (city) => ({ value: city.toLowerCase(), label: city })
);

export default function SelectScroll() {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Scrolling panel"
      style={{ height: 130, overflow: 'auto', padding: 16, border: '1px dashed gray' }}
    >
      <Select label="Time zone" items={zones} />
      <p style={{ height: 160, marginTop: 16 }}>Scroll this panel while the list is open.</p>
    </div>
  );
}
