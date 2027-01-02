import { Scrollbar } from '@monok-ui/cozy-island/react';

const ITEMS = [
  'Apples',
  'Blueberries',
  'Carrots',
  'Dates',
  'Fennel',
  'Ginger',
  'Hazelnuts',
  'Kale',
  'Lemons',
  'Oats',
  'Pears',
  'Squash',
];

export default function Example() {
  return (
    <Scrollbar
      height={160}
      showTrack
      aria-label="Grocery list"
      role="region"
      style={{ width: '100%', maxWidth: 300, padding: '8px 12px' }}
    >
      <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8 }}>
        {ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Scrollbar>
  );
}
